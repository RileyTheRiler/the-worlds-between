from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
URL=(ROOT/'dist/common-dream.html').as_uri()
ART=ROOT/'dist'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    errors=[]
    def page(premise='charter',mobile=False):
        context=browser.new_context(viewport={'width':390,'height':844} if mobile else {'width':1440,'height':1000},offline=True,accept_downloads=True)
        p=context.new_page();p.on('pageerror',lambda e:errors.append(str(e)));p.set_content((ART/'common-dream.html').read_text());p.locator(f'[data-premise={premise}]').click();return p
    def click(p,text):p.get_by_role('button',name=text,exact=True).click()
    def wait(p,n=1):
        for _ in range(n):p.locator('#advance').click()
    def check(p,selector,text):assert text in p.locator(selector).inner_text(),p.locator(selector).inner_text()
    p=page();p.get_by_role('button',name='Ask Alex to lend the flask at dusk (return by day 2 dusk)',exact=True).click();wait(p);check(p,'#loan','on loan');check(p,'#inventory','with you');p.screenshot(path=str(ART/'desktop.png'),full_page=True);wait(p,3);click(p,'Return flask to Alex');check(p,'#loan','on time');check(p,'#inventory','with Alex');wait(p,4);check(p,'#ending','second morning');p.context.close();print('PASS desktop: proposal, loan, timely return, ending')
    p=page('wedding',True);click(p,'Ask Alex to lend the flask at dusk (return by day 2 dusk)');click(p,'Ask Miriam about flask');check(p,'#loan','Miriam has asked');wait(p);check(p,'#loan','did not honor');check(p,'#inventory','Miriam');assert p.evaluate('document.documentElement.scrollWidth <= innerWidth');p.screenshot(path=str(ART/'mobile.png'),full_page=True);wait(p,7);check(p,'#ending','second morning');p.context.close();print('PASS mobile: competing request, NPC breach, no horizontal overflow, ending')
    p=page();click(p,'Ask Alex to lend the flask at dusk (return by day 2 dusk)');wait(p);click(p,'Offer Flask to Miriam');wait(p,3);click(p,'Take Dry cloth');wait(p);check(p,'#loan','deadline passed');click(p,'Offer Dry cloth to Alex');check(p,'#message','not making another arrangement');check(p,'#inventory','Dry cloth: You');wait(p,3);check(p,'#ending','second morning');p.context.close();print('PASS player breach: material refusal and ending')
    p=page();click(p,'Ask Adrian about the trip');check(p,'#loan','Alex offers');click(p,'Decline Alex’s loan offer');check(p,'#loan','declined');wait(p);check(p,'#inventory','with Alex');p.context.close();print('PASS NPC offer and refusal')
    p=page();click(p,'Take Dry cloth');click(p,'Offer dry cloth for Alex’s flask');check(p,'#inventory','with you');check(p,'#inventory','Dry cloth: Alex');p.context.close();print('PASS immediate flask trade')
    p=page();click(p,'Take Dry cloth');p.get_by_role('button',name='Offer dry cloth for Adrian’s claim to',exact=False).click();check(p,'#inventory','Dry cloth: Adrian');check(p,'#stage','reserved for You');p.context.close();print('PASS immediate chair trade')
    p=page();click(p,'Ask Alex to lend the flask at dusk (return by day 2 dusk)');with_download=p.expect_download();
    with with_download as d:click(p,'Export save')
    path=ART/'test-save.json';d.value.save_as(path);p.context.close();p=page();p.locator('#load').set_input_files(str(path));p.wait_for_function("document.getElementById('loan').innerText.includes('agreed')");wait(p);check(p,'#loan','on loan');p.context.close();path.unlink();print('PASS exported save resumes pending loan offline')
    for route in ('trade', 'keep', 'claim only', 'claim and sit'):
        p = page()
        click(p, 'Take Dry cloth')
        if route == 'trade':
            click(p, 'Offer dry cloth for Alex’s flask')
        else:
            click(p, 'Ask Alex to lend the flask at dusk (return by day 2 dusk)')
            if route.startswith('claim'):
                click(p, 'Offer dry cloth for Adrian’s claim to Chair 1')
        if not route.startswith('claim'):
            wait(p)
        wait(p, 3)  # First dusk through the start of day two.
        if route != 'trade':
            click(p, 'Return flask to Alex')
        if route == 'claim and sit':
            click(p, 'Sit on Chair 1')
        wait(p, 4)
        check(p, '#ending', 'Your chair claim: ' + ('Chair 1' if route.startswith('claim') else 'none'))
        check(p, '#ending', 'Dry cloth: ' + {'trade':'Alex', 'keep':'You'}.get(route, 'Adrian'))
        check(p, '#ending', 'Flask: ' + ('You' if route == 'trade' else 'Alex'))
        adrian_chair = 'Chair 2' if route.startswith('claim') else 'Chair 1'
        seated = ('You (Chair 1), ' if route == 'claim and sit' else '') + f'Adrian ({adrian_chair}), Alex (Chair 3)'
        standing = 'Miriam' if route == 'claim and sit' else 'You, Miriam'
        check(p, '#ending', f'Seated: {seated}. Standing: {standing}.')
        p.context.close()
        print('PASS second morning:', route)
    for accept in (True, False):
        p = page()
        click(p, 'Wait one turn')
        check(p, '#clock', '2 actions left')
        check(p, '#loan', 'Alex offers')
        click(p, 'Accept Alex’s loan offer: return by day 2 dusk' if accept else 'Decline Alex’s loan offer')
        click(p, 'Wait one turn')
        check(p, '#clock', 'Dusk')
        check(p, '#inventory', 'with you' if accept else 'with Alex')
        wait(p)
        assert not p.get_by_role('button', name='Wait one turn').is_visible()
        p.context.close()

    for premise in ('charter','wedding'):
        p=page(premise,mobile=(premise=='wedding'))
        click(p,'Take Chair 2')
        click(p,'Place Chair 2 at quiet')
        check(p,'#stage','Chair 2 · Miriam')
        click(p,'Post assigned seating rule')
        check(p,'#clock','Dusk')
        check(p,'#rules','Current: assigned')
        check(p,'#rules','ratified')
        check(p,'#stage','Chair 2 · Miriam · reserved for Miriam')
        click(p,'Wait one turn')
        check(p,'#stage','Chair 2 · Miriam · reserved for Miriam')
        assert not p.get_by_role('button',name='Take Chair 2',exact=True).count()
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        p.screenshot(path=str(ART/('assigned-'+premise+'.png')),full_page=True)
        click(p,'Wait one turn')
        check(p,'#variant','divider')
        check(p,'#stage','Chair 2 · Miriam · reserved for Miriam')
        wait(p,6)
        check(p,'#ending','second morning')
        p.context.close()
        print('PASS assigned seating and quiet reservation:',premise)
    p=page()
    click(p,'Post assigned seating rule')
    click(p,'Wait one turn')
    check(p,'#rules','Current: no enacted rule')
    check(p,'#rules','rejected')
    p.context.close()
    print('PASS assigned proposal rejected without quiet place')
    assert not errors,errors
    browser.close()
