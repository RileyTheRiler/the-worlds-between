const {test}=require('node:test');const assert=require('node:assert/strict');const C=require('../src/engine');
function act(s,type,props={}){const c=C.commands(s).find(c=>c.type===type&&Object.entries(props).every(([k,v])=>c[k]===v));assert.ok(c,`${type} ${JSON.stringify(props)} unavailable ${s.day} ${s.phase}`);assert.ok(C.dispatch(s,c));assert.ok(C.invariant(s));return s;}
const fresh=(p='charter',seed=1)=>C.initial(p,seed);const wait=s=>act(s,'advance');const finish=s=>{let i=0;while(!s.finished){wait(s);assert.ok(++i<=10);}assert.equal(s.nights.length,2);};
const loan=s=>{act(s,'loanPropose');wait(s);assert.equal(s.loan.status,'lent');return s;};const day2=s=>{while(s.day===1)wait(s);return s;};const give=(s,id,a)=>act(s,'give',{id,a});const read=s=>s.events.map(e=>e.result).join('\n');
test('proposal, persistence, and timely return with unique flask',()=>{const s=loan(fresh());assert.equal(s.objects.flask.loc,'you');assert.equal(s.loan.status,'lent');day2(s);give(s,'flask','alex');assert.equal(s.loan.status,'returned');assert.equal(s.objects.flask.loc,'alex');assert.equal(s.trust.alex.you,0);finish(s);assert.equal(s.loan.status,'returned');});
test('Miriam independently asks, Alex breaks promise and transfers to her',()=>{const s=fresh();act(s,'loanPropose');act(s,'talk',{a:'miriam',topic:'flask'});assert.ok(s.flags.miriamFlaskRequest);wait(s);assert.equal(s.loan.status,'npcBreach');assert.deepEqual(s.objects.flask,{loc:'miriam',owner:'miriam'});assert.equal(s.loan.reason,'miriam');assert.match(read(s),/made a different call/);finish(s);});
test('request can be refused if Miriam asks first',()=>{const s=fresh();act(s,'talk',{a:'miriam',topic:'flask'});act(s,s.loan?.status==='offered'?'loanAccept':'loanPropose');assert.equal(s.loan.status,'refused');wait(s);assert.equal(s.objects.flask.loc,'miriam');});
test('NPC initiates and player accepts',()=>{const s=fresh();act(s,'talk',{a:'adrian',topic:'history'});assert.equal(s.loan.status,'offered');act(s,'loanAccept');wait(s);assert.equal(s.loan.status,'lent');});
test('NPC offer can be declined',()=>{const s=fresh();act(s,'talk',{a:'adrian',topic:'history'});act(s,'loanDecline');wait(s);assert.equal(s.loan.status,'declined');assert.equal(s.objects.flask.loc,'alex');});
test('unaccepted offer expires',()=>{const s=fresh();wait(s);assert.equal(s.loan.status,'expired');assert.equal(s.objects.flask.loc,'alex');});
test('player breach after gift and material refusal of later cloth',()=>{const s=loan(fresh());give(s,'flask','miriam');day2(s);act(s,'take',{id:'supply'});wait(s);assert.equal(s.loan.status,'playerBreach');assert.equal(s.objects.flask.loc,'miriam');give(s,'supply','alex');assert.equal(s.objects.supply.loc,'you');assert.match(read(s),/not making another arrangement/);finish(s);});
test('player keeps flask past deadline and may return late',()=>{const s=day2(loan(fresh()));wait(s);assert.equal(s.loan.status,'playerBreach');give(s,'flask','alex');assert.equal(s.loan.status,'lateReturn');assert.equal(s.objects.flask.loc,'alex');assert.ok(s.events.some(e=>e.action==='loan:playerBreach'));finish(s);});
test('flask barter supersedes pending loan without duplicate transfer',()=>{const s=fresh();act(s,'loanPropose');act(s,'take',{id:'supply'});act(s,'barter',{a:'alex',want:'flask'});assert.equal(s.loan.status,'superseded');assert.equal(s.objects.supply.loc,'alex');assert.equal(s.objects.flask.loc,'you');});
test('original flask barter remains available',()=>{const s=fresh();act(s,'take',{id:'supply'});act(s,'barter',{a:'alex',want:'flask'});assert.equal(s.objects.flask.loc,'you');assert.equal(s.objects.supply.loc,'alex');finish(s);});
test('original Adrian bargain remains available',()=>{const s=fresh();act(s,'take',{id:'supply'});const c=C.commands(s).find(c=>c.type==='barter'&&c.a==='adrian');assert.ok(c);act(s,'barter',{a:'adrian',want:c.want});assert.equal(s.reservations[c.want],'you');assert.equal(s.objects.supply.loc,'adrian');finish(s);});
test('invalid forged return/loan and stale action do not mutate',()=>{const s=fresh();const b=JSON.stringify(s);assert.equal(C.dispatch(s,{type:'loanAccept',a:'alex',id:'flask'}),false);assert.equal(JSON.stringify(s),b);const c=C.commands(s).find(c=>c.type==='loanPropose');C.dispatch(s,c);const x=JSON.stringify(s);assert.equal(C.dispatch(s,c),false);assert.equal(JSON.stringify(s),x);});
test('save roundtrip pending agreement and current state',()=>{const s=fresh();act(s,'loanPropose');const loaded=C.migrate(JSON.parse(JSON.stringify(s)));assert.deepEqual(loaded,s);wait(s);wait(loaded);assert.deepEqual(loaded,s);});
test('legacy schema migration retains history and objects',()=>{const s=fresh();delete s.loan;s.schema=1;const objects=JSON.stringify(s.objects);C.migrate(s);assert.equal(s.schema,2);assert.equal(s.loan,null);assert.equal(JSON.stringify(s.objects),objects);assert.ok(C.invariant(s));});
test('narrative premises mechanically equivalent',()=>{const a=loan(fresh('charter')),b=loan(fresh('wedding'));day2(a);day2(b);give(a,'flask','alex');give(b,'flask','alex');finish(a);finish(b);a.premise=b.premise;assert.deepEqual(a,b);});
test('no new salience channel for promises',()=>{const s=loan(fresh());assert.ok(s.events.filter(e=>e.action.startsWith('loan:')).every(e=>e.channel===null&&e.weight===0));});
test('seeded route stress: 200 deterministic complete games, both premises',()=>{for(let seed=0;seed<200;seed++){const run=()=>{const s=fresh(seed%2?'charter':'wedding',seed);let r=seed+42;for(let i=0;!s.finished&&i<100;i++){r=(Math.imul(r,1664525)+1013904223)>>>0;let cs=C.commands(s).filter(c=>c.type!=='move');const c=cs[r%cs.length];assert.ok(C.dispatch(s,c));assert.ok(C.invariant(s),`seed ${seed}`);}assert.ok(s.finished,`seed ${seed}`);assert.equal(s.nights.length,2);return s;};assert.deepEqual(run(),run());}});

test('flask conversation remembers the deadline and Miriam receiving the water',()=>{
  const s=loan(fresh());
  act(s,'talk',{a:'alex',topic:'flask'});
  assert.match(read(s),/Tomorrow before dusk/);
  day2(s);
  act(s,'talk',{a:'alex',topic:'flask'});
  assert.match(read(s),/Before dusk today/);
  give(s,'flask','miriam');
  act(s,'talk',{a:'miriam',topic:'flask'});
  assert.match(read(s),/I’ve got the flask/);
  assert.equal(s.loan.status,'playerBreach');
});

function arrangeQuietAssigned(premise='charter'){
  const s=fresh(premise);
  act(s,'take',{id:'chair2'});
  act(s,'place',{id:'chair2',z:'quiet'});
  assert.equal(s.seats.miriam,'chair2');
  act(s,'rule',{rule:'assigned'});
  return s;
}
test('assigned rule fails without an actual quiet seat',()=>{
  const s=fresh();
  act(s,'rule',{rule:'assigned'});
  act(s,'wait');
  assert.equal(s.rule,null);
  assert.equal(s.proposal.done,true);
  assert.equal(s.proposal.votes.miriam,false);
  assert.equal(s.proposal.votes.alex,false);
});
test('quiet assigned seat ratifies before the tide and survives both dusk turns in both premises',()=>{
  for(const premise of ['charter','wedding']){
    const s=arrangeQuietAssigned(premise);
    assert.equal(s.phase,'dusk');
    assert.equal(s.rule,'assigned');
    assert.equal(s.proposal.done,true);
    assert.equal(s.proposal.votes.miriam,true);
    assert.equal(s.proposal.votes.alex,false);
    assert.equal(s.reservations.chair2,'miriam');
    assert.equal(s.nights.length,0);
    for(let i=0;i<2;i++){
      assert.ok(!C.commands(s).some(c=>c.type==='take'&&c.id==='chair2'));
      act(s,'wait');
      assert.equal(s.seats.miriam,'chair2');
      assert.equal(s.reservations.chair2,'miriam');
      assert.equal(C.zone(s,'chair2'),'quiet');
    }
    assert.equal(s.phase,'night');
    assert.equal(s.nights[0].result,'partitioned');
    assert.ok(!s.events.some(e=>e.actor==='miriam'&&e.action==='release'&&e.target==='chair2'));
    finish(s);
  }
});
test('assigned quiet reservation survives save/resume but can be explicitly relinquished',()=>{
  const s=arrangeQuietAssigned();
  const loaded=C.migrate(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(loaded,s);
  act(loaded,'askRelease',{a:'miriam',id:'chair2'});
  assert.notEqual(loaded.reservations.chair2,'miriam');
  assert.ok(loaded.events.some(e=>e.actor==='miriam'&&e.action==='release'&&e.target==='chair2'));
  assert.equal(s.reservations.chair2,'miriam');
});
test('a later shared vote can remove the quiet reservation',()=>{
  const s=day2(arrangeQuietAssigned());
  act(s,'rule',{rule:'communal'});
  act(s,'wait');
  assert.equal(s.rule,'communal');
  assert.equal(s.proposal.done,true);
  assert.notEqual(s.reservations.chair2,'miriam');
  finish(s);
});
