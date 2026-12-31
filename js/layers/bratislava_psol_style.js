// PSoL Bratislava 2026-2035 — štýly

// --- Obhospodarovatelia: drobné bodky (vzory v index.html), aby nesplývali s MCHÚ:
//     štátne lesy tmavozelené, mestské lesy fialové, ostatné (neštátne) oranžové ---
var psolBratislavaStatneLesyStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "url(#pattern_psol_statne)", fillOpacity: 1, strokeColor: "#0B4F1C", strokeWidth: 0.8
})});

var psolBratislavaMestskeLesyStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "url(#pattern_psol_mestske)", fillOpacity: 1, strokeColor: "#7B1FA2", strokeWidth: 0.8
})});

var psolBratislavaOstatniStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "url(#pattern_psol_ostatni)", fillOpacity: 1, strokeColor: "#E65100", strokeWidth: 0.8
})});

// --- Dielce štátnych lesov s plánovanou ťažbou: červenooranžová výplň, zvýraznené ---
var psolBratislavaTazbaStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "#E05A00", fillOpacity: 0.55, strokeColor: "#8A2E00", strokeWidth: 1.2
})});

// --- Bezzásahové referenčné plochy do 31.12.2025: modrá výplň, výrazný obrys ---
var psolBratislavaBezzasahoveStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "#1450A0", fillOpacity: 0.45, strokeColor: "#0A2E60", strokeWidth: 1.4
})});

// --- CHA Devínske Karpaty — návrh zonácie (25.11.2026), zóny zjednotené bez hraníc JPRL:
//     A = 5. SO (tmavočervená), B = 4. SO (oranžová),
//     A/B = stará geometria nevie rozlíšiť (fialová, prerušovaný obrys) ---
var psolDkZonaciaStyle = new OpenLayers.Style(
  {fillColor: "#7B3294", fillOpacity: 0.45, strokeColor: "#40004B", strokeWidth: 1.5, strokeDashstyle: "dash"}
);
psolDkZonaciaStyle.addRules([
  new OpenLayers.Rule({
    filter: new OpenLayers.Filter.Comparison({type: OpenLayers.Filter.Comparison.EQUAL_TO, property: "zona", value: "A"}),
    symbolizer: {fillColor: "#B2182B", fillOpacity: 0.5, strokeColor: "#67001F", strokeWidth: 1.2, strokeDashstyle: "solid"}
  }),
  new OpenLayers.Rule({
    filter: new OpenLayers.Filter.Comparison({type: OpenLayers.Filter.Comparison.EQUAL_TO, property: "zona", value: "B"}),
    symbolizer: {fillColor: "#F4A582", fillOpacity: 0.55, strokeColor: "#B35806", strokeWidth: 1.2, strokeDashstyle: "solid"}
  }),
  new OpenLayers.Rule({elseFilter: true})
]);
var psolDkZonaciaStyleMap = new OpenLayers.StyleMap({"default": psolDkZonaciaStyle});

// --- Vekové triedy JPRL LESY SR (ako PP Čergov): VT1-4 zelené výplne, VT5-6 / VT7 fialová šrafáž ---
var psolBratislavaVekStyle = new OpenLayers.Style({fillColor: "#cccccc", fillOpacity: 0.5, strokeColor: "#888", strokeWidth: 0.5});
[["#D4EDBA", 1], ["#8EC57A", 2], ["#4A9E3F", 3], ["#2D6B22", 4]].forEach(function (c) {
  psolBratislavaVekStyle.addRules([new OpenLayers.Rule({
    filter: new OpenLayers.Filter.Comparison({type: OpenLayers.Filter.Comparison.EQUAL_TO, property: "age_class", value: c[1]}),
    symbolizer: {fillColor: c[0], fillOpacity: 0.7, strokeColor: "#444", strokeWidth: 0.3}
  })]);
});
var psolBratislavaVekStyleMap = new OpenLayers.StyleMap({"default": psolBratislavaVekStyle});
var psolBratislavaVT56StyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "url(#pattern_vt5_6)", fillOpacity: 1, strokeColor: "#6A0DAD", strokeWidth: 0.5
})});
var psolBratislavaVT7StyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "url(#pattern_vt7)", fillOpacity: 1, strokeColor: "#6A0DAD", strokeWidth: 0.5
})});

// --- Čísla JPRL (LC Bratislava, všetci obhospodarovatelia) — rovnaký princíp ako PP Čergov:
//     priblížené (zoom >= 15) hranice JPRL s číslami, oddialené zhluky dielcov s rozsahmi čísel ---
function psolBratislavaZoom(feature) {
  var map = feature.layer && feature.layer.map;
  return map ? Math.round(Math.log(156543.03392804097 / map.getResolution()) / Math.LN2) : -1;
}
var psolBratislavaJprlCislaStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({}, {rules: [
  new OpenLayers.Rule({
    maxScaleDenominator: OpenLayers.Util.getScaleFromResolution(6, "m"),
    symbolizer: {
      display: "${disp}", pointRadius: 0,
      strokeColor: "#4D4D4D", strokeWidth: 0.7, fillOpacity: 0,
      label: "${l}",
      fontColor: "#222222", fontSize: "10px", fontFamily: "Arial, sans-serif",
      labelAlign: "cm", labelOutlineColor: "#FFFFFF", labelOutlineWidth: 2
    }
  })
], context: {
  disp: function(feature) { return psolBratislavaZoom(feature) >= feature.attributes.zl ? "" : "none"; }
}})});
var psolBratislavaJprlZhlukyStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  display: "${disp}",
  strokeColor: "#4D4D4D", strokeWidth: 1, fillOpacity: 0, pointRadius: 0,
  label: "${r}",
  fontColor: "#222222", fontSize: "10px", fontFamily: "Arial, sans-serif",
  labelAlign: "cm", labelOutlineColor: "#FFFFFF", labelOutlineWidth: 2
}, {context: {
  disp: function(feature) {
    var a = feature.attributes, z = psolBratislavaZoom(feature);
    return (z >= a.z && z <= a.zmax) ? "" : "none";
  }
}})});

// --- Plánovaná ťažba všetkých LC: ako štátne lesy; `neisty` = plocha dielca v pláne a v starej geometrii
//     sa líši o viac ako 25 % (možné prečíslovanie) — prerušovaný obrys ---
function psolEq(property, value, symbolizer) {
  return new OpenLayers.Rule({
    filter: new OpenLayers.Filter.Comparison({type: OpenLayers.Filter.Comparison.EQUAL_TO, property: property, value: value}),
    symbolizer: symbolizer
  });
}
var psolTazbaVsetkyStyle = new OpenLayers.Style({fillColor: "#E05A00", fillOpacity: 0.55, strokeColor: "#8A2E00", strokeWidth: 0.4});
psolTazbaVsetkyStyle.addRules([
  psolEq("neisty", 1, {fillOpacity: 0.3, strokeWidth: 2, strokeDashstyle: "dash"}),
  new OpenLayers.Rule({elseFilter: true})
]);
var psolTazbaVsetkyStyleMap = new OpenLayers.StyleMap({"default": psolTazbaVsetkyStyle});
// Ťažba, ktorú stará geometria dovolí umiestniť len na celý dielec
var psolTazbaNepriradenaStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "#FFD54F", fillOpacity: 0.25, strokeColor: "#8A2E00", strokeWidth: 2, strokeDashstyle: "dot"
})});
// Hranice lesných celkov (ako PP Čergov)
// Ochranné lesy (KL = O): farba ako cergovOchrStyleMap
var psolOchranneStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "#D62728", fillOpacity: 0.6, strokeColor: "#8B0000", strokeWidth: 1
})});
var psolLesneCelkyStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  strokeColor: "#8B5A2B", strokeWidth: 2.5, strokeDashstyle: "dashdot", fillOpacity: 0
})});
function psolWebZoom(f) {
  return Math.round(Math.log(156543.0339 / f.layer.map.getResolution()) / Math.LN2);
}
// Názvy LC ako body (scripts/cn_popisy.py): LC v každom okrsku zvlášť, `zl` = najmenší zoom bez prekrytia, `dy` = posun
// nahor v px. Kreslia sa len LC z layer.vidneKpl ({kpl: true}, "*" = všetky), pozri bratislava_psol.js.
var psolLcPopisyStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  pointRadius: 0, fillOpacity: 0, stroke: false, display: "${zobraz}", label: "${popis}", labelYOffset: "${dy}",
  fontColor: "#5D3A1A", fontSize: "12px", fontWeight: "bold", fontFamily: "Arial, sans-serif",
  labelOutlineColor: "#FFFFFF", labelOutlineWidth: 3
}, {context: {
  dy: function(f) { return f.attributes.dy; },
  popis: function(f) { return f.attributes.popis; },
  zobraz: function(f) {
    if (!f.layer || !f.layer.map) return "none";
    var kpl = f.layer.vidneKpl || {};
    return (kpl["*"] || kpl[f.attributes.kpl]) && psolWebZoom(f) >= f.attributes.zl ? "" : "none";
  }
}})});
// --- Návrh ŠOP SR, S-CHKO Dunajské luhy (20.2.2025). `rozpor` = JPRL v oboch zoznamoch: purpurový hrubý obrys a popis ---
function psolNavrhDlStyleMap(fill, stroke) {
  var s = new OpenLayers.Style({fillColor: fill, fillOpacity: 0.5, strokeColor: stroke, strokeWidth: 1.2});
  s.addRules([
    psolEq("rozpor", 1, {
      strokeColor: "#FF00C8", strokeWidth: 5, label: "ROZPOR ${jprl}", fontColor: "#C4009A", fontSize: "11px",
      fontWeight: "bold", fontFamily: "Arial, sans-serif", labelOutlineColor: "#FFFFFF", labelOutlineWidth: 3
    }),
    new OpenLayers.Rule({elseFilter: true})
  ]);
  return new OpenLayers.StyleMap({"default": s});
}
var psolBezzasahDlStyleMap = psolNavrhDlStyleMap("#1450A0", "#0A2E60");
var psolRiedkolesyDlStyleMap = psolNavrhDlStyleMap("#E6C200", "#7A6600");

// --- Hniezdne okrsky bociana čierneho a mikropovodia k nim pričlenené, popis "id → okrsok" (scripts/generate_cn_okrsky.py) ---
// Obrys kreslí psolCnHraniceStyleMap: čiary sú pripravené pre každý zoom `z`, aby šli pri hranici LC 5 px vedľa nej
// (scripts/prisposob_cn_okrsky_lc.py). V tej istej vrstve sú aj body s číslami okrskov, posunuté o `dy` nad názov LC.
var psolCnOkrskyStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "#2E7D6B", fillOpacity: 0.25, stroke: false
})});
var psolCnHraniceStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  strokeColor: "#0B3D33", strokeWidth: 2.5, display: "${zobraz}", pointRadius: 0, fillOpacity: 0,
  label: "${cislo}", labelYOffset: "${dy}", fontColor: "#0B3D33", fontSize: "18px", fontWeight: "bold",
  fontFamily: "Arial, sans-serif", labelOutlineColor: "#FFFFFF", labelOutlineWidth: 3
}, {context: {
  cislo: function(f) { return f.attributes.okrsok || ""; },
  dy: function(f) { return f.attributes.dy || 0; },
  zobraz: function(f) {
    if (!f.layer || !f.layer.map) return "none";
    return f.attributes.okrsok || f.attributes.z === Math.max(9, Math.min(17, psolWebZoom(f))) ? "" : "none";
  }
}})});
// Celé mikropovodia SHMÚ zasahujúce do CHKO a vodné toky z OSM (scripts/generate_cn_voda_layers.py), ako PP Čergov
function psolPovodiaStyleMap(farba, minZoom) {
  return new OpenLayers.StyleMap({"default": new OpenLayers.Style({
    fillColor: farba, fillOpacity: 0.18, strokeColor: farba, strokeWidth: 2, label: "${popis}", fontColor: farba,
    fontSize: "10px", fontWeight: "bold", fontFamily: "Arial, sans-serif", labelOutlineColor: "#FFFFFF", labelOutlineWidth: 3
  }, {context: {
    popis: function(f) {
      if (!f.layer || !f.layer.map || psolWebZoom(f) < minZoom) return "";
      return f.attributes.kod + "\n" + f.attributes.nazov + "\n" + f.attributes.plocha_km2.toFixed(1).replace(".", ",") + " km²";
    }
  }})});
}
var psolPovodiaDo10StyleMap = psolPovodiaStyleMap("#1565C0", 12);
var psolPovodiaNad10StyleMap = psolPovodiaStyleMap("#6A1B9A", 12);
var psolVodneTokyStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  strokeColor: "#0066CC", strokeWidth: "${sirka}", label: "${popis}", fontColor: "#0050A0", fontSize: "10px",
  fontStyle: "italic", fontFamily: "Arial, sans-serif", labelOutlineColor: "#FFFFFF", labelOutlineWidth: 3
}, {context: {
  sirka: function(f) { return f.attributes.nazov ? 1.8 : 1; },
  popis: function(f) {
    return f.attributes.nazov && f.layer && f.layer.map && psolWebZoom(f) >= 13
      && f.geometry.getLength() / f.layer.map.getResolution() > 150 ? f.attributes.nazov : "";
  }
}})});
var psolCnMikropovodiaStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "#FFB300", fillOpacity: 0.2, strokeColor: "#B23C00", strokeWidth: 1.5, label: "${popis}", fontColor: "#7A2900",
  fontSize: "10px", fontFamily: "Arial, sans-serif", labelOutlineColor: "#FFFFFF", labelOutlineWidth: 3
}, {context: {
  popis: function(f) { return f.layer && f.layer.map && f.layer.map.getZoom() >= 12 ? f.attributes.id + " → " + f.attributes.okrsok : ""; }
}})});

// --- Návrh ŠOP SR, PS CHKO Malé Karpaty: EFP1/EFP2 a rozdiely voči PS CHVÚ (popis kód: EFP v PS CHKO→PS CHVÚ, – = nie je v zozname) (scripts/generate_efp_sopsr_layers.py) ---
function psolEfpStyleMap(fill, stroke) {
  return new OpenLayers.StyleMap({"default": new OpenLayers.Style({
    fillColor: fill, fillOpacity: 0.45, strokeColor: stroke, strokeWidth: 1, label: "${popis}", fontColor: stroke,
    fontSize: "10px", fontFamily: "Arial, sans-serif", labelOutlineColor: "#FFFFFF", labelOutlineWidth: 3
  }, {context: {
    popis: function(f) { return f.layer && f.layer.map && f.layer.map.getZoom() >= 15 ? f.attributes.jprl : ""; }
  }})});
}
var psolEfp1StyleMap = psolEfpStyleMap("#1B5E20", "#0B2E10");
var psolEfp2StyleMap = psolEfpStyleMap("#7CB342", "#33691E");
var psolEfpRozdielyStyleMap = new OpenLayers.StyleMap({"default": new OpenLayers.Style({
  fillColor: "#FF00C8", fillOpacity: 0.1, strokeColor: "#C4009A", strokeWidth: 3, label: "${popis}", fontColor: "#C4009A",
  fontSize: "10px", fontWeight: "bold", fontFamily: "Arial, sans-serif", labelOutlineColor: "#FFFFFF", labelOutlineWidth: 3
}, {context: {
  popis: function(f) { return f.layer && f.layer.map && f.layer.map.getZoom() >= 14 ? f.attributes.popis : ""; }
}})});
