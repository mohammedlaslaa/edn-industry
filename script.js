(function(){
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var U = function(id, w){ return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w||1000) + "&q=75"; };

  function watch(i){
    var bad = function(){ i.setAttribute("data-broken",""); if (i.parentNode) i.parentNode.classList.add("noimg"); };
    i.addEventListener("error", bad);
    i.addEventListener("load", function(){ i.removeAttribute("data-broken"); if (i.parentNode) i.parentNode.classList.remove("noimg"); });
    if (i.complete && i.naturalWidth === 0) bad();
  }
  document.querySelectorAll("img").forEach(watch);

  var w = document.querySelectorAll(".rot span"), wi = 0;
  if (!reduce) setInterval(function(){
    var cur = w[wi]; cur.classList.remove("on"); cur.classList.add("out");
    setTimeout(function(){ cur.classList.remove("out"); }, 450);
    wi = (wi + 1) % w.length; w[wi].classList.add("on");
  }, 2300);

  if (!reduce) document.querySelectorAll("[data-count]").forEach(function(el){
    var end = +el.dataset.count, dec = +(el.dataset.dec||0), suf = el.dataset.suffix||"", t0 = null;
    var fmt = function(v){ return v.toFixed(dec).replace(".", ",") + suf; };
    el.textContent = fmt(0);
    var step = function(t){ if(!t0) t0 = t; var k = Math.min((t-t0)/1400,1); k = 1-Math.pow(1-k,3); el.textContent = fmt(end*k); if(k<1) requestAnimationFrame(step); };
    setTimeout(function(){ requestAnimationFrame(step); }, 400);
  });

  var S = {
    panne:   {img:U("1758101755915-462eddc23f57"), alt:"Électricien qui teste un tableau électrique au multimètre", t:"On trouve la panne et on la répare, souvent le jour même.", p:"Plus de courant, un disjoncteur qui saute sans arrêt, une prise qui chauffe : appelez-nous, on vous guide au téléphone et on se déplace si besoin.", l:["Diagnostic sur place","Réparation avec pièces dans le camion","Explication de ce qui s'est passé"], price:"Déplacement offert à Arras", cta:"Demander une intervention", need:"Dépannage"},
    tableau: {img:U("1660330589693-99889d60181e"), alt:"Électricien qui travaille sur un tableau électrique", t:"Un tableau neuf, aux normes et facile à comprendre.", p:"Fusibles en porcelaine, pas de différentiel, disjonctions fréquentes : un tableau récent protège votre famille et votre maison.", l:["Repérage clair de chaque circuit","Différentiels 30 mA","Pose en une journée"], price:"dès 890 € posé", cta:"Demander un devis tableau", need:"Tableau électrique"},
    renov:   {img:U("1751486289943-0428133c367c"), alt:"Câblage électrique apparent dans un mur en rénovation", t:"Toute l'électricité de votre maison, refaite proprement.", p:"Achat, travaux ou installation vieillissante : on refait tout ou partie, en coordination avec vos autres artisans.", l:["Plan des prises et éclairages avec vous","Mise aux normes NF C 15-100","Chantier propre et protégé"], price:"Sur devis, visite offerte", cta:"Demander un devis rénovation", need:"Rénovation"},
    lumiere: {img:U("1774578341952-98cbacf88010"), alt:"Cuisine blanche moderne avec îlot", t:"Un éclairage pensé pièce par pièce.", p:"Spots, rubans LED sous les meubles, suspensions, variateurs, éclairage du jardin : on vous conseille et on installe.", l:["Conseils lors de la visite","LED basse consommation","Intérieur et extérieur"], price:"dès 120 € le point lumineux", cta:"Demander un devis éclairage", need:"Éclairage"},
    borne:   {img:U("1775259928422-779c18e32007"), alt:"Voiture électrique en charge devant une maison moderne", t:"Rechargez chez vous, sans y penser.", p:"On vérifie votre compteur, on choisit la bonne puissance avec vous et on pose la borne dans votre garage ou votre allée.", l:["Étude de votre installation","Borne adaptée à votre véhicule","Pose en une demi-journée"], price:"dès 1 290 € posée", cta:"Demander un devis borne", need:"Borne de recharge"}
  };
  Object.keys(S).forEach(function(k){ var im = new Image(); im.src = S[k].img; });
  var panel = document.getElementById("panel"), pimg = document.getElementById("p-img");
  document.querySelectorAll(".tab").forEach(function(tab){
    tab.addEventListener("click", function(){
      var d = S[tab.dataset.k];
      document.querySelectorAll(".tab").forEach(function(x){ x.setAttribute("aria-selected", x === tab ? "true" : "false"); });
      pimg.removeAttribute("data-broken"); pimg.src = d.img; pimg.alt = d.alt;
      document.getElementById("p-title").textContent = d.t;
      document.getElementById("p-text").textContent = d.p;
      document.getElementById("p-list").innerHTML = d.l.map(function(x){ return "<li>" + x + "</li>"; }).join("");
      document.getElementById("p-price").textContent = d.price;
      var c = document.getElementById("p-cta"); c.firstChild.textContent = d.cta + " "; c.dataset.need = d.need;
      panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    });
  });
  var form = document.getElementById("devis");
  function preset(need, msg){
    if (need) form.querySelectorAll('input[name="besoin"]').forEach(function(r){ r.checked = r.value === need; });
    if (msg && !form.msg.value) form.msg.value = msg;
    setTimeout(function(){ form.nom.focus({preventScroll:true}); }, 650);
  }
  document.getElementById("p-cta").addEventListener("click", function(){ preset(this.dataset.need); });
  document.getElementById("rge-cta").addEventListener("click", function(){ preset("Autre", "Je voudrais savoir à quelles aides j'ai droit pour mes travaux."); });

  var strip = document.getElementById("strip");
  document.querySelectorAll("[data-dir]").forEach(function(b){
    b.addEventListener("click", function(){ strip.scrollBy({left: +b.dataset.dir * strip.clientWidth * .8, behavior:"smooth"}); });
  });

  var Q = [
    ["Appelé un samedi matin pour une coupure totale, il était là avant midi. Panne trouvée en vingt minutes, et le prix annoncé a été respecté.","Sophie L.","Arras, dépannage"],
    ["Toute la maison refaite avant notre emménagement. Chantier propre, explications claires, contrôle validé du premier coup.","Marc B.","Beaurains, rénovation"],
    ["Pompe à chaleur et tableau refaits, et ils nous ont aidés pour le dossier MaPrimeRénov'. Très bon suivi.","Nadia K.","Achicourt, rénovation énergétique"],
    ["Borne posée en une matinée, avec de bons conseils pour choisir la puissance. Je recommande sans hésiter.","Julie D.","Saint-Nicolas, borne de recharge"]
  ];
  var qi = 0, bq = document.getElementById("q-text"), who = document.getElementById("q-who");
  function showQ(dir){
    bq.classList.add("fade");
    setTimeout(function(){
      qi = (qi + dir + Q.length) % Q.length;
      bq.textContent = Q[qi][0]; who.innerHTML = "<b>" + Q[qi][1] + "</b>, " + Q[qi][2];
      bq.classList.remove("fade");
    }, 300);
  }
  var timer = setInterval(function(){ showQ(1); }, 6500);
  document.querySelectorAll("[data-q]").forEach(function(b){
    b.addEventListener("click", function(){ clearInterval(timer); showQ(+b.dataset.q); });
  });

  var schema = document.getElementById("schema");
  var stepsEl = document.getElementById("steps");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (!e.isIntersecting) return;
        if (e.target === schema) e.target.classList.add("go");
        else if (e.target === stepsEl) e.target.classList.add("seen");
        else e.target.classList.add("seen");
        io.unobserve(e.target);
      });
    }, {threshold:.15});
    document.querySelectorAll(".rv").forEach(function(el, k){ el.style.transitionDelay = (k % 3) * 90 + "ms"; io.observe(el); });
    io.observe(schema);
    if (stepsEl) io.observe(stepsEl);
  } else {
    document.querySelectorAll(".rv").forEach(function(el){ el.classList.add("seen"); });
    schema.classList.add("go");
    if (stepsEl) stepsEl.classList.add("seen");
  }

  form.addEventListener("submit", function(e){
    e.preventDefault();
    var err = form.querySelector(".err"), tel = form.tel.value.replace(/\D/g, "");
    if (!form.nom.value.trim() || tel.length < 10) { err.style.display = "block"; (form.nom.value.trim() ? form.tel : form.nom).focus(); return; }
    form.classList.add("sent");
  });
})();
