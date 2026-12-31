// PSoL Bratislava 2026-2035 — vrstvy JPRL (LC GS051/GS053/GS055) + plánovaná ťažba štátnych lesov
// Zdroj: /gis_data/data/processed/jprl_2025.gpkg (NLC JPRL 2025) + bratislava_opis_plan.xlsx

OpenLayers.Util.extend(Heron.scratch.layermap, {
  psol_bratislava_statne_lesy: new OpenLayers.Layer.Vector("PSoL Bratislava — Štátne lesy (LESY SR, š.p.)", {
    protocol: new OpenLayers.Protocol.HTTP({
      url: "bratislava_psol/jprl_statne_lesy_bratislava.geojson",
      format: new OpenLayers.Format.GeoJSON({
        internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
      })
    }),
    strategies: [new OpenLayers.Strategy.Fixed()],
    styleMap: psolBratislavaStatneLesyStyleMap,
    isBaseLayer: false, hideInLegend: false, visibility: false
  }),
  psol_bratislava_mestske_lesy: new OpenLayers.Layer.Vector("PSoL Bratislava — Mestské lesy Bratislava", {
    protocol: new OpenLayers.Protocol.HTTP({
      url: "bratislava_psol/jprl_mestske_lesy_bratislava.geojson",
      format: new OpenLayers.Format.GeoJSON({
        internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
      })
    }),
    strategies: [new OpenLayers.Strategy.Fixed()],
    styleMap: psolBratislavaMestskeLesyStyleMap,
    isBaseLayer: false, hideInLegend: false, visibility: false
  }),
  psol_bratislava_ostatni: new OpenLayers.Layer.Vector("PSoL Bratislava — Ostatné subjekty", {
    protocol: new OpenLayers.Protocol.HTTP({
      url: "bratislava_psol/jprl_ostatni_bratislava.geojson",
      format: new OpenLayers.Format.GeoJSON({
        internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
      })
    }),
    strategies: [new OpenLayers.Strategy.Fixed()],
    styleMap: psolBratislavaOstatniStyleMap,
    isBaseLayer: false, hideInLegend: false, visibility: false
  }),
  psol_bratislava_tazba: new OpenLayers.Layer.Vector("PSoL Bratislava — Plánovaná ťažba (štátne lesy)", {
    protocol: new OpenLayers.Protocol.HTTP({
      url: "bratislava_psol/jprl_statne_lesy_tazba_bratislava.geojson",
      format: new OpenLayers.Format.GeoJSON({
        internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
      })
    }),
    strategies: [new OpenLayers.Strategy.Fixed()],
    styleMap: psolBratislavaTazbaStyleMap,
    isBaseLayer: false, hideInLegend: false, visibility: false
  }),
  psol_bratislava_bezzasahove_do_2025_12_31: new OpenLayers.Layer.Vector("PSoL Bratislava — Bezzásahové referenčné plochy do 31.12.2025 (štátne lesy)", {
    protocol: new OpenLayers.Protocol.HTTP({
      url: "bratislava_psol/bezzasahove_do_2025-12-31.geojson",
      format: new OpenLayers.Format.GeoJSON({
        internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
      })
    }),
    strategies: [new OpenLayers.Strategy.Fixed()],
    styleMap: psolBratislavaBezzasahoveStyleMap,
    isBaseLayer: false, hideInLegend: false, visibility: false
  }),
  psol_bratislava_vek_vt1_4: new OpenLayers.Layer.Vector("PSoL Bratislava — LESY SR: Vekové triedy VT1-4", {
    protocol: new OpenLayers.Protocol.HTTP({
      url: "bratislava_psol/jprl_statne_lesy_vt1_4.geojson?v=1",
      format: new OpenLayers.Format.GeoJSON({
        internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
      })
    }),
    strategies: [new OpenLayers.Strategy.Fixed()],
    styleMap: psolBratislavaVekStyleMap,
    isBaseLayer: false, hideInLegend: false, visibility: false
  }),
  psol_bratislava_vt5_6: new OpenLayers.Layer.Vector("PSoL Bratislava — LESY SR: VT5-6 (81-120r)", {
    protocol: new OpenLayers.Protocol.HTTP({
      url: "bratislava_psol/jprl_statne_lesy_vt5_6_d.geojson?v=1",
      format: new OpenLayers.Format.GeoJSON({
        internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
      })
    }),
    strategies: [new OpenLayers.Strategy.Fixed()],
    styleMap: psolBratislavaVT56StyleMap,
    isBaseLayer: false, hideInLegend: false, visibility: false
  }),
  psol_bratislava_vt7: new OpenLayers.Layer.Vector("PSoL Bratislava — LESY SR: VT7 (120+r)", {
    protocol: new OpenLayers.Protocol.HTTP({
      url: "bratislava_psol/jprl_statne_lesy_vt7_d.geojson?v=1",
      format: new OpenLayers.Format.GeoJSON({
        internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
      })
    }),
    strategies: [new OpenLayers.Strategy.Fixed()],
    styleMap: psolBratislavaVT7StyleMap,
    isBaseLayer: false, hideInLegend: false, visibility: false
  }),
  psol_bratislava_dk_zonacia: new OpenLayers.Layer.Vector("CHA Devínske Karpaty — Návrh zonácie A/B (25.11.2026)", {
    protocol: new OpenLayers.Protocol.HTTP({
      url: "bratislava_psol/devinske_karpaty_zonacia.geojson?v=3",
      format: new OpenLayers.Format.GeoJSON({
        internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
      })
    }),
    strategies: [new OpenLayers.Strategy.Fixed()],
    styleMap: psolDkZonaciaStyleMap,
    isBaseLayer: false, hideInLegend: false, visibility: false
  }),
});

// Čísla JPRL LC Bratislava (scripts/generate_jprl_cisla_layer.py v 2026-Bratislava-PSoL) — ako PP Čergov
Heron.scratch.layermap.psol_bratislava_jprl_cisla = new OpenLayers.Layer.Vector("PSoL Bratislava — JPRL (hranice a čísla, plán 2016-2025)", {
  protocol: new OpenLayers.Protocol.HTTP({url: "bratislava_psol/jprl_cisla_bratislava.geojson?v=1", format: new OpenLayers.Format.GeoJSON({internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326")})}),
  styleMap: psolBratislavaJprlCislaStyleMap,
  isBaseLayer: false, hideInLegend: false, visibility: false
});
Heron.scratch.layermap.psol_bratislava_jprl_zhluky = new OpenLayers.Layer.Vector("PSoL Bratislava — JPRL (zhluky dielcov)", {
  protocol: new OpenLayers.Protocol.HTTP({url: "bratislava_psol/jprl_zhluky_bratislava.geojson?v=1", format: new OpenLayers.Format.GeoJSON({internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326")})}),
  strategies: [new OpenLayers.Strategy.Fixed()],
  styleMap: psolBratislavaJprlZhlukyStyleMap, minResolution: 6,
  isBaseLayer: false, hideInLegend: true, displayInLayerSwitcher: false, visibility: false
});
(function() {
  var poly = Heron.scratch.layermap.psol_bratislava_jprl_cisla, zhluky = Heron.scratch.layermap.psol_bratislava_jprl_zhluky;
  var loading = false, waiting = [];
  function load(callback) {
    if (poly.features.length) { if (callback) callback(); return; }
    if (callback) waiting.push(callback);
    if (loading) return;
    loading = true;
    poly.protocol.read({callback: function(resp) {
      loading = false;
      if (resp.success()) poly.addFeatures(resp.features);
      var cbs = waiting; waiting = [];
      cbs.forEach(function(cb) { cb(); });
    }});
  }
  function loadIfNeeded() {
    if (poly.map && poly.getVisibility() && poly.map.getResolution() <= 6) load();
  }
  // Hľadanie (js/vector_search.js): "Ba 1336/1"; body popisov sa nehľadajú.
  poly.searchLoad = load;
  poly.searchText = function(f) { return f.attributes.c ? "Ba " + f.attributes.c : null; };
  zhluky.searchable = false;
  poly.events.on({
    // setTimeout: zmena viditeľnosti inej vrstvy priamo v tomto evente zlyhá v GeoExt (toggleCheck)
    visibilitychanged: function() { setTimeout(function() { zhluky.setVisibility(poly.getVisibility()); loadIfNeeded(); }, 0); },
    moveend: loadIfNeeded
  });
})();

// Celý LC Bratislava, všetky LC v pôsobnosti S-CHKO Malé Karpaty (scripts/generate_tazba_vek_layers.py)
// návrh ŠOP SR - DL (scripts/generate_stanovisko_dl_layers.py) a EFP z PS CHKO MK (scripts/generate_efp_sopsr_layers.py). Súbory sa sťahujú až pri zapnutí vrstvy.
(function() {
  var verzie = {mk_lesne_celky: 2, cn_hniezdne_okrsky: 3, cn_mikropovodia: 3, cn_okrsky_hranice: 2};  // zvýš pri zmene dát
  function vrstva(id, nazov, subor, styleMap, kpl) {
    var format = new OpenLayers.Format.GeoJSON({
      internalProjection: new OpenLayers.Projection("EPSG:3857"), externalProjection: new OpenLayers.Projection("EPSG:4326"), ignoreExtraDims: true
    });
    if (kpl) {  // jeden lesný celok zo spoločného súboru
      format.read = function() {
        return OpenLayers.Format.GeoJSON.prototype.read.apply(this, arguments).filter(function(f) { return f.attributes.kpl === kpl; });
      };
    }
    Heron.scratch.layermap[id] = new OpenLayers.Layer.Vector(nazov, {
      protocol: new OpenLayers.Protocol.HTTP({url: "bratislava_psol/" + subor + ".geojson?v=" + (verzie[subor] || 1), format: format}),
      strategies: [new OpenLayers.Strategy.Fixed()],
      styleMap: styleMap,
      isBaseLayer: false, hideInLegend: false, visibility: false
    });
  }
  vrstva("psol_ba_lc_tazba", "PSoL Bratislava — Celý LC: Plánovaná ťažba", "ba_lc_tazba", psolTazbaVsetkyStyleMap);
  vrstva("psol_ba_lc_tazba_nepriradena", "PSoL Bratislava — Celý LC: Ťažba určená len na celý dielec", "ba_lc_tazba_nepriradena", psolTazbaNepriradenaStyleMap);
  vrstva("psol_ba_lc_vt1_4", "PSoL Bratislava — Celý LC: Vekové triedy VT1-4", "ba_lc_vt1_4", psolBratislavaVekStyleMap);
  vrstva("psol_ba_lc_vt5_6", "PSoL Bratislava — Celý LC: VT5-6 (81-120r)", "ba_lc_vt5_6", psolBratislavaVT56StyleMap);
  vrstva("psol_ba_lc_vt7", "PSoL Bratislava — Celý LC: VT7 (120+r)", "ba_lc_vt7", psolBratislavaVT7StyleMap);
  vrstva("psol_ba_lc_ochranne", "PSoL Bratislava — Celý LC: Ochranné lesy", "ba_lc_ochranne", psolOchranneStyleMap);
  vrstva("psol_dl_bezzasah", "bezzasah - navrh SOP SR - DL", "bezzasah_navrh_sop_dl", psolBezzasahDlStyleMap);
  vrstva("psol_dl_riedkolesy", "riedkolesy - navrh SOP SR - DL", "riedkoles_navrh_sop_dl", psolRiedkolesyDlStyleMap);
  vrstva("psol_mk_lesne_celky", "Malé Karpaty — Lesné celky (všetky)", "mk_lesne_celky", psolLesneCelkyStyleMap);
  vrstva("psol_cn_okrsky", "hniezdne okrsky CN", "cn_hniezdne_okrsky", psolCnOkrskyStyleMap);
  vrstva("psol_cn_hranice", "hniezdne okrsky CN — hranice", "cn_okrsky_hranice", psolCnHraniceStyleMap);
  (function(okrsky, hranice) {  // hranice sa zapínajú spolu s okrskami, v strome vrstiev nie sú
    hranice.displayInLayerSwitcher = false;
    hranice.hideInLegend = true;
    hranice.searchable = false;
    okrsky.events.on({visibilitychanged: function() {
      setTimeout(function() { hranice.setVisibility(okrsky.getVisibility()); }, 0);
    }});
  })(Heron.scratch.layermap.psol_cn_okrsky, Heron.scratch.layermap.psol_cn_hranice);
  vrstva("psol_cn_mikropovodia", "mikropovodia pričlenené k okrskom CN", "cn_mikropovodia", psolCnMikropovodiaStyleMap);
  vrstva("psol_mk_povodia_do10", "mikropovodia do 10 km²", "cn_povodia_do10", psolPovodiaDo10StyleMap);
  vrstva("psol_mk_povodia_nad10", "mikropovodia nad 10 km²", "cn_povodia_nad10", psolPovodiaNad10StyleMap);
  vrstva("psol_mk_vodne_toky", "vodné toky", "mk_vodne_toky", psolVodneTokyStyleMap);
  vrstva("psol_mk_efp1", "EFP1_návrh_šopsr_MK (bezzásah celoročný)", "efp1_navrh_sopsr_mk", psolEfp1StyleMap);
  vrstva("psol_mk_efp2", "EFP2_návrh_šopsr_MK (bezzásah sezónny)", "efp2_navrh_sopsr_mk", psolEfp2StyleMap);
  vrstva("psol_mk_efp_rozdiely", "EFP rozdiely PS CHKO a PS CHVÚ", "efp_rozdiely_chko_chvu", psolEfpRozdielyStyleMap);
  vrstva("psol_mk_tazba", "Malé Karpaty — Plánovaná ťažba (všetky LC)", "mk_tazba", psolTazbaVsetkyStyleMap);
  vrstva("psol_mk_tazba_nepriradena", "Malé Karpaty — Ťažba určená len na celý dielec", "mk_tazba_nepriradena", psolTazbaNepriradenaStyleMap);
  vrstva("psol_mk_ochranne", "Malé Karpaty — Ochranné lesy", "mk_ochranne", psolOchranneStyleMap);
  vrstva("psol_mk_vt1_4", "Malé Karpaty — Vekové triedy VT1-4", "mk_vt1_4", psolBratislavaVekStyleMap);
  vrstva("psol_mk_vt5_6", "Malé Karpaty — VT5-6 (81-120r)", "mk_vt5_6", psolBratislavaVT56StyleMap);
  vrstva("psol_mk_vt7", "Malé Karpaty — VT7 (120+r)", "mk_vt7", psolBratislavaVT7StyleMap);
  [
    ["GS118", "Bratislava"],
    ["GS092", "Chtelnica"],
    ["GS070", "Dechtice"],
    ["GS112", "Galanta"],
    ["GS067", "Hlohovec"],
    ["VT010", "Jablonové"],
    ["GS058", "Lozorno"],
    ["GS068", "Majdán"],
    ["GS072", "Martinský háj"],
    ["GS074", "Mestské lesy Modra"],
    ["GS076", "Mestské lesy Pezinok"],
    ["GS095", "Moravany"],
    ["GS101", "Nitra"],
    ["GS075", "Pezinok"],
    ["GS073", "Píla"],
    ["GS059", "Sološnica"],
    ["GS091", "Stará Turá"],
    ["GS117", "Stupava"],
    ["GS069", "Trstín"],
    ["GS094", "Vrbové"]
  ].forEach(function(lc) {
    vrstva("psol_mk_lc_" + lc[0], "LC " + lc[1] + " (" + lc[0] + ")", "mk_lesne_celky", psolLesneCelkyStyleMap, lc[0]);
  });
  vrstva("psol_mk_lc_popisy", "Malé Karpaty — Názvy lesných celkov", "mk_lc_popisy", psolLcPopisyStyleMap);
  (function(vrstvy, popisy) {  // názvy sa zapínajú s vrstvou všetkých alebo jednotlivých LC, v strome vrstiev nie sú
    popisy.displayInLayerSwitcher = false;
    popisy.hideInLegend = true;
    popisy.searchable = false;
    function obnov() {
      popisy.vidneKpl = {};
      Object.keys(vrstvy).forEach(function(id) {
        var m = /^psol_mk_(?:lc_([A-Z]+\d+)|lesne_celky)$/.exec(id);
        if (m && vrstvy[id].getVisibility()) popisy.vidneKpl[m[1] || "*"] = true;
      });
      popisy.setVisibility(Object.keys(popisy.vidneKpl).length > 0);
      if (popisy.map && popisy.getVisibility()) popisy.redraw();
    }
    Object.keys(vrstvy).forEach(function(id) {
      if (/^psol_mk_(lc_[A-Z]+\d+|lesne_celky)$/.test(id)) {
        vrstvy[id].events.on({visibilitychanged: function() { setTimeout(obnov, 0); }});
      }
    });
  })(Heron.scratch.layermap, Heron.scratch.layermap.psol_mk_lc_popisy);
})();
