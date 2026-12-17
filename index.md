---
layout: page
---

{% assign portal = site.pages | where: "url", "/workspace/" | first %}
<h1>Workspace</h1>
{{ portal.content }}
