**Session 004 archive integrity**

Recovered via readable file contents, preserving exact final newline and UTF-8 bytes. SHA-256 of archived artifacts matches the original manifests:

- v0.1.0 HTML: 84e8edfaf9500b4a36bd5046f248a3126edfcce619a2a5a999c8f663bef316ed
- v0.2.0 HTML: 40e323541eda59886cfdaad391da1c5a97b8be2bde45e3e50c5877c077e143d1
- GDD v1.0: b57159c760d96dc8e165fb3aaa097ca839017edaed10c5ce2636c92042993c5f
- v0.3.0 recovery HTML: 2e5d12ed9ce9110bfdb9b1c7326dd59360c52c6d2662e6a274060ab4edd6029e (local artifact and remote Git blob match).

The historical source ZIPs and original Git bundles could not be materialized. Do not infer recovered original ancestry or original regression test coverage from the recovered HTML. The Session 003 recovery bundle remains a separate verified local artifact. Historical handoffs are archival only; use root HANDOFF.md for current instructions.
