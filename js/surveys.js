/*
 * Formulários da plataforma — uma aba por formulário, pela ordem desta lista.
 * Para mudar o serviço de um formulário, altere apenas o seu serviceUrl.
 *
 * Cada dashboard genérico define: indicadores (kpis), cor do mapa (colorBy), gráficos (charts),
 * colunas da tabela (columns), filtros, fotografias (photos) e texto das submissões recentes (feed).
 * Os rótulos dos campos e das respostas vêm automaticamente do XLSForm (js/schemas.js).
 */
window.PLATFORM = { title: "Ecological Monitoring Platform", pollSeconds: 30, portalUrl: "https://www.arcgis.com", clientId: "" };

(function () {
  const yes = (v) => v === "yes";
  const num = (v) => (typeof v === "number" && isFinite(v) ? v : (v != null && v !== "" && !isNaN(+v) ? +v : null));
  const avg = (arr) => { const v = arr.map(num).filter((x) => x != null); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };

  const HST_CHECKS = ["site_clean", "safe_access", "signage", "slip_trip", "animals_ctrl", "weather_safe", "waste_mgmt",
    "ppe_worn", "emergency_aware", "tools_ok", "vehicles_ok", "fa_kit", "fa_complete", "fa_expiry", "fa_training",
    "hse_dialogue", "equipment_operators", "checklist_made", "loading_hse", "waste_segregation", "equipment_supply"];
  /* verificações em que "No" é o resultado conforme (ex.: derrame químico no solo) */
  const HST_NEG = ["chemical_soil"];
  const hstFails = (x) => { let n = 0, any = false; HST_CHECKS.forEach((f) => { if (x.a[f]) { any = true; if (!yes(x.a[f])) n++; } });
    HST_NEG.forEach((f) => { if (x.a[f]) { any = true; if (yes(x.a[f])) n++; } }); return any ? n : null; };
  const THREAT = /\((CR|EN|VU)\)/;
  /* ---------- RBOH Nursery ---------- */
  const RB_INC = { tree: "Tagged tree", outside: "Outside footprint", wildlife: "Wildlife", spill: "Spill", heritage: "Heritage", other: "Other" };
  const rbFootprint = (R) => { const r = R.filter((x) => num(x.a.approved_footprint) > 0).sort((a, b) => b.created - a.created)[0]; return r ? num(r.a.approved_footprint) : null; };

  /* ---------- Survey 2 (Plot Survey): parcela + repeats ---------- */
  const SUB = [["ul", "Upper Left", "Sup. esquerda"], ["ur", "Upper Right", "Sup. direita"], ["bl", "Bottom Left", "Inf. esquerda"], ["br", "Bottom Right", "Inf. direita"], ["ce", "Center", "Centro"]];
  const subF = (suffix) => SUB.map(([p]) => `${p}_${suffix}`);
  const subLabels = (suffix) => Object.fromEntries(SUB.map(([p, en, pt]) => [`${p}_${suffix}`, { en, pt }]));
  const kids = (x, k) => (x.rel && x.rel[`all:${k}`]) || [];
  const kidsSub = (x, suffix) => SUB.flatMap(([p]) => kids(x, `${p}_${suffix}`));
  const S2_REL = [{ key: "trees", layerId: 1, label: { en: "Large trees", pt: "Árvores grandes" }, photos: true,
      columns: ["single_cluster", "tree_species", "tree_iucn", "dbh_cm", "tree_height", "tree_crown", "tree_health", "mother_tree"] },
    { key: "cluster_trees", layerId: 7, parent: "trees", label: { en: "Trees in clusters", pt: "Árvores em clusters" }, columns: ["ct_species", "ct_iucn", "ct_dbh_cm", "ct_height", "ct_crown", "ct_health"] }];
  SUB.forEach(([p, en, pt], i) => {
    S2_REL.push({ key: `${p}_grass`, layerId: 2 + i, label: { en: `Grass – ${en}`, pt: `Capim – ${pt}` }, columns: [`${p}_gr_species`, `${p}_gr_species_other`, `${p}_gr_count`, `${p}_gr_density`, `${p}_gr_height`] });
    S2_REL.push({ key: `${p}_regeneration`, layerId: 8 + i * 2, label: { en: `Regeneration – ${en}`, pt: `Regeneração – ${pt}` }, columns: [`${p}_rg_species`, `${p}_rg_iucn`, `${p}_rg_origin`, `${p}_rg_height`, `${p}_rg_condition`] });
    S2_REL.push({ key: `${p}_shrub`, layerId: 9 + i * 2, label: { en: `Shrubs – ${en}`, pt: `Arbustos – ${pt}` }, columns: [`${p}_sh_species`, `${p}_sh_iucn`, `${p}_sh_height`, `${p}_sh_health`, `${p}_sh_issues`] });
  });
  function s2Demo(rnd, img) {
    const pick = (a) => a[Math.floor(rnd() * a.length)], recs = [], rel = {}, photos = [];
    const TREES = ["Colophospermum_mopane", "Combretum_apiculatum", "Sclerocarya_birrea", "Acacia_nigrescens", "Terminalia_sericea", "Boscia_albitrunca"];
    const GRASS = ["Urochloa_mosambicensis", "Panicum_maximum", "Digitaria_eriantha", "Aristida_congesta", "Eragrostis_rigidior"];
    const SHRUB = ["Grewia_bicolor", "Dichrostachys_cinerea", "Gymnosporia_senegalensis", "Ximenia_americana"];
    let oid = 0; const add = (k, c) => { (rel[k] = rel[k] || []).push(c); };
    for (let i = 0; i < 12; i++) {
      const lat = -24.043 + (rnd() - 0.5) * 0.02, lon = 32.012 + (rnd() - 0.5) * 0.02, ts = Date.now() - Math.floor(rnd() * 30) * 864e5;
      const a = { objectid: i + 1, plot_number: `P_${String(4500 + Math.floor(rnd() * 3000)).padStart(4, "0")}`, survey_date: ts, technician_name: pick(["aneralda_vicente", "felix_chauque", "elisangela_rassul"]),
        topo_position: pick(["upland", "slope", "bottomland"]), slope_pct: pick(["flat", "gentle", "moderate"]), soil_texture: pick(["sandy", "loamy", "clayey", "rocky"]), soil_drainage: pick(["high", "moderate", "poor"]),
        soil_colour: pick(["red", "reddish_brown", "dark_brown", "grey"]), litter_cover: pick(["high", "medium", "low"]), bio_activity: pick(["medium", "low", "high"]),
        soil_evidence: pick(["compacted", "bare_soil,root_exposure", "soil_cracks", "surface_stones"]), terrain_instability: pick(["no", "no", "yes"]), drainage_line: pick(["yes", "no"]),
        erosion: pick(["yes", "no", "no"]), salinity: "no", waterlogging: pick(["no", "no", "yes"]) };
      SUB.forEach(([p]) => { a[`${p}_regen`] = rnd() < 0.55 ? "yes" : "no"; a[`${p}_shrubs`] = rnd() < 0.6 ? "yes" : "no"; });
      const x = { raw: a, a, oid: i + 1, gid: `p${i}`, created: ts, creator: "demo", lat, lon, geom: { x: lon, y: lat }, rel: {} };
      const ph = [];
      for (let t = 0; t < 2 + Math.floor(rnd() * 6); t++) {
        const cl = rnd() < 0.25, sp = pick(TREES), c = { a: { single_cluster: cl ? "cluster" : "single", tree_species: cl ? null : sp, dbh_cm: Math.round(8 + rnd() * 40), tree_height: Math.round((3 + rnd() * 8) * 10) / 10, tree_crown: Math.round((2 + rnd() * 6) * 10) / 10,
          tree_health: cl ? null : pick(["healthy", "healthy", "damaged_stressed"]), mother_tree: cl ? null : pick(["no", "no", "yes"]), health_issues: cl ? null : pick(["none", "fire_evidence", "pests_disease,fire_evidence", "mechanical_damage"]), tree_iucn: "LC" }, oid: ++oid, gid: `t${oid}`, root: x, parent: x, key: "trees" };
        c.raw = c.a; add("trees", c); (x.rel["all:trees"] = x.rel["all:trees"] || []).push(c);
        if (!cl && rnd() < 0.6) ph.push({ id: oid, name: `tree_image-${oid}.jpg`, type: "image/svg+xml", field: "tree_image", url: img(oid, "tree_image") });
        if (cl) for (let k = 0; k < 2 + Math.floor(rnd() * 3); k++) { const ct = { a: { ct_species: pick(TREES), ct_dbh_cm: Math.round(5 + rnd() * 20), ct_height: Math.round((2 + rnd() * 5) * 10) / 10, ct_health: pick(["healthy", "damaged_stressed"]) }, oid: ++oid, gid: `c${oid}`, root: x, parent: c, key: "cluster_trees" }; ct.raw = ct.a; add("cluster_trees", ct); (x.rel["all:cluster_trees"] = x.rel["all:cluster_trees"] || []).push(ct); }
      }
      SUB.forEach(([p]) => {
        for (let g = 0; g < 1 + Math.floor(rnd() * 3); g++) { const c = { a: { [`${p}_gr_species`]: pick(GRASS), [`${p}_gr_count`]: Math.floor(rnd() * 30), [`${p}_gr_density`]: pick(["low", "med", "high"]), [`${p}_gr_height`]: pick(["prostrate", "low", "med", "tall"]) }, oid: ++oid, root: x, parent: x, key: `${p}_grass` }; c.raw = c.a; add(`${p}_grass`, c); (x.rel[`all:${p}_grass`] = x.rel[`all:${p}_grass`] || []).push(c); }
        if (a[`${p}_regen`] === "yes") for (let g = 0; g < 1 + Math.floor(rnd() * 3); g++) { const c = { a: { [`${p}_rg_species`]: pick(TREES), [`${p}_rg_origin`]: pick(["Seed", "Stem_Resprout", "Root_Sucker"]), [`${p}_rg_height`]: pick(["low_less0.5m", "medium_0.5to1.3m", "high_1.3to5m"]) }, oid: ++oid, root: x, parent: x, key: `${p}_regeneration` }; c.raw = c.a; add(`${p}_regeneration`, c); (x.rel[`all:${p}_regeneration`] = x.rel[`all:${p}_regeneration`] || []).push(c); }
        if (a[`${p}_shrubs`] === "yes") for (let g = 0; g < 1 + Math.floor(rnd() * 2); g++) { const c = { a: { [`${p}_sh_species`]: pick(SHRUB), [`${p}_sh_height`]: pick(["low_less_1m", "medium_1to3m", "high_more3m"]), [`${p}_sh_health`]: pick(["healthy", "damaged_stressed"]) }, oid: ++oid, root: x, parent: x, key: `${p}_shrub` }; c.raw = c.a; add(`${p}_shrub`, c); (x.rel[`all:${p}_shrub`] = x.rel[`all:${p}_shrub`] || []).push(c); }
      });
      if (ph.length) photos.push([x.oid, ph]);
      recs.push(x);
    }
    return { recs, rel, photos };
  }

  window.SURVEYS = [
    /* ===================== 0. SURVEY 2 – PLOT SURVEY ===================== */
    {
      id: "survey2", page: "survey-2.html", tab: "Survey 2", navSub: "Plot Survey · Trees, grass, shrubs",
      title: "Survey 2 · Plot Survey", subtitle: { en: "20 m × 50 m plots: abiotic conditions, large trees, 5 × 5 m sub-plots (regeneration, shrubs, grass)", pt: "Parcelas 20 m × 50 m: condições abióticas, árvores grandes, sub-parcelas 5 × 5 m (regeneração, arbustos, capim)" },
      serviceUrl: "https://services8.arcgis.com/Yb7xytb4Ff2eEN6Y/arcgis/rest/services/survey123_3f37e4d53ff140aaa757b0903766ce6a_results/FeatureServer",
      layerId: 0, related: S2_REL, demo: s2Demo, detailsLabel: { en: "Plot – abiotic conditions", pt: "Parcela – condições abióticas" },
      dateField: "survey_date", photoIdField: "plot_number",
      compute: (x) => {
        const T = kids(x, "trees"), CT = kids(x, "cluster_trees");
        x.a.n_trees = T.filter((c) => c.a.single_cluster !== "cluster").length + CT.length;
        x.a.n_tree_species = new Set([...T.map((c) => c.a.tree_species), ...CT.map((c) => c.a.ct_species)].filter((v) => v && v !== "other")).size;
        x.a.n_regen = kidsSub(x, "regeneration").length; x.a.n_shrubs = kidsSub(x, "shrub").length; x.a.n_grass = kidsSub(x, "grass").length;
        x.a.regen_subplots = subF("regen").filter((f) => yes(x.a[f])).length;
      },
      fieldLabels: { n_trees: { en: "Trees", pt: "Árvores" }, n_tree_species: { en: "Tree species", pt: "Espécies de árvores" }, n_regen: { en: "Regeneration records", pt: "Registos de regeneração" },
        n_shrubs: { en: "Shrub records", pt: "Registos de arbustos" }, n_grass: { en: "Grass records", pt: "Registos de capim" }, regen_subplots: { en: "Sub-plots with regeneration (of 5)", pt: "Sub-parcelas com regeneração (de 5)" } },
      recordTitle: (x) => `${x.a.plot_number || "Plot"}`,
      feed: { title: (x, h) => `${h.esc(x.a.plot_number || "—")} · ${h.esc(h.label("technician_name", x.a.technician_name))}`, sub: (x) => `${x.a.n_trees || 0} trees · ${x.a.n_tree_species || 0} species · ${x.a.regen_subplots || 0}/5 sub-plots with regeneration` },
      colorBy: { field: "topo_position", colors: { upland: "--k2", slope: "--k3", bottomland: "--k1" } },
      /* mapa: pontos das árvores (repeat "Tree quantification", camada 1), coloridos pelo estado de saúde; clicar abre a parcela */
      map: { source: "trees", colorBy: { field: "tree_health", colors: { healthy: "--k1", damaged_stressed: "--k4" } },
        title: (c, h) => `${c.root ? c.root.a.plot_number || "" : ""} · ${c.a.single_cluster === "cluster" ? "Cluster" : h.label("tree_species", c.a.tree_species)}` },
      kpis: [
        { label: { en: "Plots surveyed", pt: "Parcelas levantadas" }, value: (R) => R.length, sub: (R, h) => h.t("today_n", { n: R.filter((x) => x.created >= today0()).length }) },
        { label: { en: "Large trees", pt: "Árvores grandes" }, value: (R) => R.reduce((s, x) => s + (x.a.n_trees || 0), 0), sub: (R) => `${R.reduce((s, x) => s + kids(x, "trees").filter((c) => c.a.single_cluster === "cluster").length, 0)} clusters` },
        { label: { en: "Tree species", pt: "Espécies de árvores" }, value: (R) => new Set(R.flatMap((x) => [...kids(x, "trees").map((c) => c.a.tree_species), ...kids(x, "cluster_trees").map((c) => c.a.ct_species)]).filter((v) => v && v !== "other")).size, sub: (R) => { const n = R.reduce((s, x) => s + (x.a.n_trees || 0), 0); return R.length ? `${(n / R.length).toFixed(1)} trees / plot` : ""; } },
        { label: { en: "Sub-plots with regeneration", pt: "Sub-parcelas com regeneração" }, value: (R) => { const n = R.reduce((s, x) => s + subF("regen").filter((f) => x.a[f]).length, 0); return n ? `${pct(R.reduce((s, x) => s + (x.a.regen_subplots || 0), 0), n)}%` : "—"; }, sub: (R) => `${R.reduce((s, x) => s + (x.a.n_regen || 0), 0)} regeneration records` },
        { label: { en: "Shrub records", pt: "Registos de arbustos" }, value: (R) => R.reduce((s, x) => s + (x.a.n_shrubs || 0), 0), sub: (R) => `${new Set(R.flatMap((x) => kidsSub(x, "shrub").map((c) => SUB.map(([p]) => c.a[`${p}_sh_species`]).find(Boolean))).filter(Boolean)).size} species` },
        { label: { en: "Grass records", pt: "Registos de capim" }, value: (R) => R.reduce((s, x) => s + (x.a.n_grass || 0), 0), sub: (R) => `${new Set(R.flatMap((x) => kidsSub(x, "grass").map((c) => SUB.map(([p]) => c.a[`${p}_gr_species`]).find(Boolean))).filter(Boolean)).size} species` }
      ],
      charts: [
        { title: { en: "Large trees – species (top 12)", pt: "Árvores grandes – espécies (top 12)" }, kind: "cat", fields: ["tree_species", "ct_species"], source: ["trees", "cluster_trees"], top: 12, italic: true },
        { title: { en: "Large trees – health", pt: "Árvores grandes – saúde" }, kind: "cat", fields: ["tree_health", "ct_health"], source: ["trees", "cluster_trees"], colors: { healthy: "--k1", damaged_stressed: "--k4" } },
        { title: { en: "Health issues (single trees)", pt: "Problemas de saúde (árvores isoladas)" }, kind: "multi", fields: ["health_issues"], source: ["trees"] },
        { title: { en: "Tree attributes (Yes)", pt: "Atributos das árvores (Sim)" }, kind: "yeslist", fields: ["mother_tree", "nurse_plant", "soil_stabilisation", "visibility"], source: ["trees"] },
        { title: { en: "DBH class (cm)", pt: "Classe de DAP (cm)" }, kind: "hist", fields: ["dbh_cm", "ct_dbh_cm"], source: ["trees", "cluster_trees"], bins: [0, 10, 20, 30, 50, 1000] },
        { title: { en: "Single tree / cluster", pt: "Árvore isolada / cluster" }, kind: "cat", fields: ["single_cluster"], source: ["trees"] },
        { title: { en: "Regeneration evidence by sub-plot (Yes)", pt: "Evidência de regeneração por sub-parcela (Sim)" }, kind: "yeslist", fields: subF("regen"), labels: subLabels("regen") },
        { title: { en: "Regeneration – species", pt: "Regeneração – espécies" }, kind: "cat", fields: subF("rg_species"), source: subF("regeneration"), top: 10, italic: true },
        { title: { en: "Regeneration – origin", pt: "Regeneração – origem" }, kind: "cat", fields: subF("rg_origin"), source: subF("regeneration") },
        { title: { en: "Regeneration – height class", pt: "Regeneração – classe de altura" }, kind: "cat", fields: subF("rg_height"), source: subF("regeneration") },
        { title: { en: "Shrubs to record by sub-plot (Yes)", pt: "Arbustos por sub-parcela (Sim)" }, kind: "yeslist", fields: subF("shrubs"), labels: subLabels("shrubs") },
        { title: { en: "Shrubs – species", pt: "Arbustos – espécies" }, kind: "cat", fields: subF("sh_species"), source: subF("shrub"), top: 10, italic: true },
        { title: { en: "Grass – species (top 12)", pt: "Capim – espécies (top 12)" }, kind: "cat", fields: subF("gr_species"), source: subF("grass"), top: 12, italic: true },
        { title: { en: "Grass – density", pt: "Capim – densidade" }, kind: "cat", fields: subF("gr_density"), source: subF("grass") },
        { title: { en: "Grass – height", pt: "Capim – altura" }, kind: "cat", fields: subF("gr_height"), source: subF("grass") },
        { title: { en: "Topographical position", pt: "Posição topográfica" }, kind: "cat", fields: ["topo_position"], colorFrom: "colorBy" },
        { title: { en: "Estimated slope", pt: "Declive estimado" }, kind: "cat", fields: ["slope_pct"], order: true },
        { title: { en: "Soil texture", pt: "Textura do solo" }, kind: "cat", fields: ["soil_texture"] },
        { title: { en: "Soil drainage", pt: "Drenagem do solo" }, kind: "cat", fields: ["soil_drainage"] },
        { title: { en: "Soil colour", pt: "Cor do solo" }, kind: "cat", fields: ["soil_colour"] },
        { title: { en: "Soil visible evidence", pt: "Evidências visíveis no solo" }, kind: "multi", fields: ["soil_evidence"] },
        { title: { en: "Site signs (Yes)", pt: "Sinais no local (Sim)" }, kind: "yeslist", fields: ["terrain_instability", "drainage_line", "erosion", "salinity", "waterlogging"] },
        { title: { en: "Litter cover", pt: "Cobertura de folhada" }, kind: "cat", fields: ["litter_cover"] },
        { title: { en: "Biological activity", pt: "Atividade biológica" }, kind: "cat", fields: ["bio_activity"] }
      ],
      filters: ["technician_name", "topo_position", "soil_texture", "slope_pct"],
      columns: ["plot_number", "survey_date", "technician_name", "topo_position", "slope_pct", "soil_texture", "n_trees", "n_tree_species", "regen_subplots", "n_shrubs", "n_grass"],
      photos: [{ field: "tree_image", label: { en: "Tree", pt: "Árvore" } }, { field: "trunk_image", label: { en: "Trunk", pt: "Tronco" } }, { field: "leaves_image", label: { en: "Leaves / fruit", pt: "Folhas / fruto" } }]
    },

    /* ===================== 1. SURVEY 4 ===================== */
    {
      id: "survey4", page: "index.html", tab: "Survey 4", navSub: "Retention · Translocation · Removal",
      title: "Survey 4 · Tree Retention, Translocation & Removal", subtitle: { en: "Tree characteristics and fate assessment", pt: "Características das árvores e avaliação do destino" },
      serviceUrl: "https://services8.arcgis.com/Yb7xytb4Ff2eEN6Y/arcgis/rest/services/Survey_4_Tree_Retention_view/FeatureServer",
      layerId: 0,
      dateField: "col_date", photoIdField: "tree_uid",
      recordTitle: (x, h) => `${x.a.tree_uid || "Tree"} · ${h.label("species", x.a.species)}`,
      feed: { title: (x, h) => `${x.a.tree_uid || "—"} · <i>${h.esc(h.label("species", x.a.species))}</i>`, sub: (x, h) => `${h.label("survey_intention", x.a.survey_intention)} · ${h.label("technician_name", x.a.technician_name)}` },
      colorBy: { field: "survey_intention", colors: { translocation: "--k1", retention: "--k3", removal: "--k4" } },
      kpis: [
        { label: { en: "Trees assessed", pt: "Árvores avaliadas" }, value: (R) => R.length, sub: (R, h) => h.t("today_n", { n: R.filter((x) => x.created >= today0()).length }) },
        { label: { en: "Translocation", pt: "Translocação" }, value: (R) => R.filter((x) => x.a.survey_intention === "translocation").length, sub: (R) => `${pct(R.filter((x) => x.a.survey_intention === "translocation").length, R.length)}%` },
        { label: { en: "Retention", pt: "Retenção" }, value: (R) => R.filter((x) => x.a.survey_intention === "retention").length, sub: (R) => `${pct(R.filter((x) => x.a.survey_intention === "retention").length, R.length)}%` },
        { label: { en: "Salvage / Removal", pt: "Recuperação / Remoção" }, value: (R) => R.filter((x) => x.a.survey_intention === "removal").length, sub: (R) => `${pct(R.filter((x) => x.a.survey_intention === "removal").length, R.length)}%` },
        { label: { en: "Damaged or stressed", pt: "Danificadas ou em stress" }, value: (R) => `${pct(R.filter((x) => x.a.health_status === "damaged_stressed").length, R.filter((x) => x.a.health_status).length)}%`, sub: (R, h) => h.t("n_of_m", { a: R.filter((x) => x.a.health_status === "damaged_stressed").length, b: R.filter((x) => x.a.health_status).length }) },
        { label: { en: "Avg. survival probability", pt: "Prob. média de sobrevivência" }, value: (R) => { const v = avg(R.map((x) => x.a.survival_probability)); return v == null ? "—" : `${Math.round(v)}%`; }, sub: (R) => { const v = avg(R.map((x) => x.a.viability_estimate)); return v == null ? "" : `Retention viability ${Math.round(v)}%`; } }
      ],
      charts: [
        { title: { en: "Survey intention", pt: "Intenção do levantamento" }, kind: "cat", fields: ["survey_intention"], colorFrom: "colorBy" },
        { title: { en: "Species", pt: "Espécies" }, kind: "cat", fields: ["species"], top: 12, italic: true },
        { title: { en: "Health status", pt: "Estado de saúde" }, kind: "cat", fields: ["health_status"], colors: { no_damage: "--k1", damaged_stressed: "--k4" } },
        { title: { en: "Health issues", pt: "Problemas de saúde" }, kind: "multi", fields: ["health_issues"] },
        { title: { en: "Tree attributes (Yes)", pt: "Atributos da árvore (Sim)" }, kind: "yeslist", fields: ["mother_tree", "nurse_plant", "soil_stabilisation", "landscape_prominent"] },
        { title: { en: "IUCN status", pt: "Estado IUCN" }, kind: "cat", fields: ["iucn_status"] },
        { title: { en: "Endemism", pt: "Endemismo" }, kind: "cat", fields: ["endemism"] },
        { title: { en: "Conservation (Yes)", pt: "Conservação (Sim)" }, kind: "yeslist", fields: ["ThreatSearch_assessed", "protected_in_situ", "protected_ex_situ"] },
        { title: { en: "Estimated root ball", pt: "Torrão estimado" }, kind: "cat", fields: ["root_ball"], order: true },
        { title: { en: "Estimated weight", pt: "Peso estimado" }, kind: "cat", fields: ["tree_weight"], order: true },
        { title: { en: "Machinery requirement", pt: "Maquinaria necessária" }, kind: "cat", fields: ["machinery"] },
        { title: { en: "Survival probability (%)", pt: "Probabilidade de sobrevivência (%)" }, kind: "hist", fields: ["survival_probability"], bins: [0, 25, 50, 75, 101] },
        { title: { en: "Salvage potential (Yes)", pt: "Potencial de recuperação (Sim)" }, kind: "yeslist", fields: ["mulch_potential", "seed_potential", "propagation_potential", "habitat_log_potential", "restoration_potential", "biomass_potential"] },
        { title: { en: "Retention requirements (Yes)", pt: "Requisitos de retenção (Sim)" }, kind: "yeslist", fields: ["irrigation_required", "pruning_required", "monitoring_required", "barrier_required"] }
      ],
      filters: ["survey_intention", "species", "endemism", "health_status", "technician_name"],
      columns: ["tree_uid", "species", "iucn_status", "endemism", "survey_intention", "plot_number", "dbh_cm", "tree_height", "crown_diameter", "health_status", "survival_probability", "viability_estimate", "technician_name", "_created"],
      photos: [{ field: "tree_image", label: { en: "Tree", pt: "Árvore" } }, { field: "trunk_image", label: { en: "Trunk", pt: "Tronco" } }, { field: "leaves_image", label: { en: "Leaves / fruit", pt: "Folhas / fruto" } }]
    },

    /* ===================== 2. SURVEY 4.1 (dashboard dedicado) ===================== */
    { id: "survey41", page: "survey-4-1.html", tab: "Survey 4.1", navSub: "Transplanting & Nursery", dedicated: true },

    /* ===================== 3. BIODIVERSITY ===================== */
    {
      id: "biodiversity", page: "biodiversity.html", tab: "Biodiversity", navSub: "Fauna · Nests · Habitat",
      title: "Biodiversity Survey", subtitle: { en: "Fauna, nests, burrows, corridors, camera traps, birds, transects and habitat", pt: "Fauna, ninhos, tocas, corredores, câmaras, aves, transectos e habitat" },
      serviceUrl: "https://services8.arcgis.com/Yb7xytb4Ff2eEN6Y/arcgis/rest/services/Biodiversity_Survey5_view/FeatureServer",
      layerId: 0,
      dateField: "survey_date", photoIdField: "form_ref",
      recordTitle: (x, h) => x.a.sp_common_en || x.a.species_other || h.label("species", x.a.species) || x.a.form_ref || "Record",
      feed: {
        title: (x, h) => `${h.esc(x.a.sp_common_en || x.a.species_other || h.label("species", x.a.species) || "—")}${x.a.sp_scientific ? ` · <i>${h.esc(x.a.sp_scientific)}</i>` : ""}${THREAT.test(x.a.sp_iucn || "") ? ' <span class="badge danger">' + h.esc((x.a.sp_iucn.match(THREAT) || [])[1]) + "</span>" : ""}`,
        sub: (x, h) => `${h.label("survey_methods", x.a.survey_methods)} · ${h.esc(x.a.collection_site || "—")}`
      },
      colorBy: { field: "taxon_group", colors: { mammal: "--k4", small_mammal: "--k2", bird: "--k3", reptile: "--k1", amphibian: "--k5", insect: "--k6", arachnid: "--k7", mollusc: "--k8" } },
      kpis: [
        { label: { en: "Records", pt: "Registos" }, value: (R) => R.length, sub: (R, h) => h.t("today_n", { n: R.filter((x) => x.created >= today0()).length }) },
        { label: { en: "Species recorded", pt: "Espécies registadas" }, value: (R) => new Set(R.map((x) => x.a.species).filter((s) => s && s !== "other" && s !== "unidentified")).size, sub: (R) => `${new Set(R.map((x) => x.a.taxon_group).filter(Boolean)).size} taxa` },
        { label: { en: "Threatened species records", pt: "Registos de espécies ameaçadas" }, value: (R) => R.filter((x) => THREAT.test(x.a.sp_iucn || "")).length, sub: () => "IUCN CR / EN / VU" },
        { label: { en: "Individuals counted", pt: "Indivíduos contados" }, value: (R) => R.reduce((s, x) => s + ["fa_individuals", "ct_individuals", "bp_individuals", "lt_individuals"].reduce((t, f) => t + (num(x.a[f]) || 0), 0), 0), sub: () => "fauna · camera · birds · transects" },
        { label: { en: "Active nests / burrows", pt: "Ninhos / tocas ativos" }, value: (R) => R.filter((x) => yes(x.a.ne_active) || yes(x.a.bu_active)).length, sub: (R) => `${R.filter((x) => x.a.ne_nest_id).length} nests · ${R.filter((x) => x.a.bu_burrow_id).length} burrows` },
        { label: { en: "Sites surveyed", pt: "Locais levantados" }, value: (R) => new Set(R.map((x) => (x.a.collection_site || "").trim().toLowerCase()).filter(Boolean)).size, sub: (R) => `${new Set(R.map((x) => x.a.plot_number).filter(Boolean)).size} plots` }
      ],
      charts: [
        { title: { en: "Taxonomic group", pt: "Grupo taxonómico" }, kind: "cat", fields: ["taxon_group"], colorFrom: "colorBy" },
        { title: { en: "Species (top 12)", pt: "Espécies (top 12)" }, kind: "cat", fields: ["sp_scientific"], top: 12, italic: true },
        { title: { en: "IUCN status", pt: "Estado IUCN" }, kind: "cat", fields: ["sp_iucn"] },
        { title: { en: "Survey methods", pt: "Métodos de levantamento" }, kind: "multi", fields: ["survey_methods"] },
        { title: { en: "Evidence", pt: "Evidências" }, kind: "multi", fields: ["fa_evidence", "ne_evidence", "bu_evidence", "co_evidence", "lt_evidence"] },
        { title: { en: "Habitat", pt: "Habitat" }, kind: "cat", fields: ["ha_habitat", "ne_habitat", "bu_habitat", "co_habitat"] },
        { title: { en: "Behaviour", pt: "Comportamento" }, kind: "multi", fields: ["fa_behaviour", "ct_behaviour"] },
        { title: { en: "Corridor threats", pt: "Ameaças nos corredores" }, kind: "multi", fields: ["co_threats"] },
        { title: { en: "Habitat disturbance", pt: "Perturbação do habitat" }, kind: "cat", fields: ["ha_disturbance"], order: true }
      ],
      filters: ["taxon_group", "species", "sp_iucn", "technician"],
      columns: ["survey_date", "sp_common_en", "sp_scientific", "taxon_group", "sp_iucn", "survey_methods", "fa_individuals", "collection_site", "plot_number", "technician"],
      photos: [{ field: "fa_photo", label: { en: "Fauna", pt: "Fauna" } }, { field: "ne_photo", label: { en: "Nest", pt: "Ninho" } }, { field: "bu_photo", label: { en: "Burrow", pt: "Toca" } },
        { field: "co_photo", label: { en: "Corridor", pt: "Corredor" } }, { field: "ct_photo", label: { en: "Camera trap", pt: "Câmara" } }, { field: "ha_photo", label: { en: "Habitat", pt: "Habitat" } }]
    },

    /* ===================== 4. HST ===================== */
    {
      id: "hst", page: "hst.html", tab: "HST", navSub: "Health & Safety",
      title: "HST Survey · Health & Safety", subtitle: { en: "Site conditions, worker safety, PPE, first aid, hazards and actions", pt: "Condições do local, segurança, EPI, primeiros socorros, perigos e ações" },
      serviceUrl: "https://services8.arcgis.com/Yb7xytb4Ff2eEN6Y/arcgis/rest/services/HST_Survey_view/FeatureServer",
      layerId: 0,
      dateField: "survey_date", photoIdField: "form_ref",
      recordTitle: (x) => `${x.a.form_ref || "Inspection"} · ${x.a.collection_site || ""}`,
      feed: { title: (x, h) => `${h.esc(x.a.collection_site || "—")} · <span class="chip" style="--c:var(${({ low: "--s-alive", medium: "--s-stressed", high: "--s-damaged", critical: "--s-dead" })[x.a.risk_level] || "--s-none"})">${h.esc(h.label("risk_level", x.a.risk_level))}</span>`, sub: (x, h) => `${h.label("activity_type", x.a.activity_type)} · ${h.label("technician", x.a.technician)}${yes(x.a.non_conformity) ? " · NC" : ""}` },
      colorBy: { field: "risk_level", colors: { low: "--s-alive", medium: "--s-stressed", high: "--s-damaged", critical: "--s-dead" } },
      kpis: [
        { label: { en: "Inspections", pt: "Inspeções" }, value: (R) => R.length, sub: (R) => `${new Set(R.map((x) => (x.a.collection_site || "").trim().toLowerCase()).filter(Boolean)).size} sites` },
        { label: { en: "Compliance", pt: "Conformidade" }, value: (R) => { let y = 0, n = 0; R.forEach((x) => { HST_CHECKS.forEach((f) => { if (x.a[f]) { n++; if (yes(x.a[f])) y++; } }); HST_NEG.forEach((f) => { if (x.a[f]) { n++; if (!yes(x.a[f])) y++; } }); }); return n ? `${Math.round((y / n) * 100)}%` : "—"; }, sub: () => `${HST_CHECKS.length + HST_NEG.length} checks · compliant / answered` },
        { label: { en: "High / critical risk", pt: "Risco alto / crítico" }, value: (R) => R.filter((x) => x.a.risk_level === "high" || x.a.risk_level === "critical").length, sub: (R) => `${R.filter((x) => x.a.risk_level === "critical").length} critical` },
        { label: { en: "Non-conformities", pt: "Não-conformidades" }, value: (R) => R.filter((x) => yes(x.a.non_conformity)).length, sub: (R) => `${pct(R.filter((x) => yes(x.a.non_conformity)).length, R.length)}% of inspections` },
        { label: { en: "Actions required", pt: "Ações necessárias" }, value: (R) => R.filter((x) => yes(x.a.immediate_action)).length, sub: (R, h) => h.t("overdue_n", { n: R.filter((x) => yes(x.a.immediate_action) && x.a.action_deadline && x.a.action_deadline < today0()).length }) },
        { label: { en: "Avg. checks failed", pt: "Média de verificações falhadas" }, value: (R) => { const v = avg(R.map(hstFails)); return v == null ? "—" : v.toFixed(1); }, sub: (R) => `${R.filter((x) => yes(x.a.chemical_soil)).length} chemical spill(s) · of ${HST_CHECKS.length + HST_NEG.length} checks` }
      ],
      charts: [
        { title: { en: "Overall risk level", pt: "Nível de risco" }, kind: "cat", fields: ["risk_level"], colorFrom: "colorBy", order: true },
        { title: { en: "Compliance by check (% Yes)", pt: "Conformidade por verificação (% Sim)" }, kind: "yesrate", fields: HST_CHECKS, wide: true },
        { title: { en: "Operators training & checklist (% Yes)", pt: "Formação de operadores e checklist (% Sim)" }, kind: "yesrate", fields: ["equipment_operators", "checklist_made", "loading_hse"] },
        { title: { en: "Environmental risk control (Yes)", pt: "Controlo de risco ambiental (Sim)" }, kind: "yeslist", fields: ["waste_segregation", "equipment_supply", "chemical_soil"] },
        { title: { en: "PPE in use", pt: "EPI em uso" }, kind: "multi", fields: ["ppe_in_use"] },
        { title: { en: "Hazards identified", pt: "Perigos identificados" }, kind: "multi", fields: ["hazards"] },
        { title: { en: "Type of activity", pt: "Tipo de atividade" }, kind: "cat", fields: ["activity_type"] },
        { title: { en: "Inspections by site", pt: "Inspeções por local" }, kind: "cat", fields: ["collection_site"], top: 10 },
        { title: { en: "By technician", pt: "Por técnico" }, kind: "cat", fields: ["technician"] }
      ],
      actions: { when: (x) => yes(x.a.immediate_action), what: "action_description", who: "action_responsible", due: "action_deadline", where: "collection_site" },
      filters: ["risk_level", "activity_type", "collection_site", "technician"],
      columns: ["form_ref", "survey_date", "collection_site", "activity_type", "risk_level", "hse_dialogue", "issues_count", "non_conformity", "chemical_soil", "immediate_action", "action_deadline", "inspector"],
      photos: [{ field: "hse_dialogue_photo", label: { en: "HSE dialogue", pt: "Diálogo HSE" } }, { field: "ppe_photo", label: { en: "PPE", pt: "EPI" } },
        { field: "hazard_photo", label: { en: "Hazard", pt: "Perigo" } }, { field: "nc_photo", label: { en: "Non-conformity", pt: "Não-conformidade" } },
        { field: "operators_photo", label: { en: "Operators", pt: "Operadores" } }, { field: "envrisk_photo", label: { en: "Environmental", pt: "Ambiental" } }],
      hiddenPhotos: ["inspector_signature", "supervisor_signature"]
    },
    /* ===================== 5. RBOH NURSERY – CLEARING & TOPSOIL ===================== */
    {
      id: "rboh", page: "rboh.html", tab: "RBOH Nursery", navSub: "Clearing · Topsoil · Incidents",
      title: "RBOH Nursery · Clearing and Topsoil", subtitle: { en: "Pre-start inspection, daily clearing, topsoil piles and checks, incidents and end of clearing", pt: "Inspeção inicial, desmatação diária, pilhas e verificações de solo, incidentes e fecho" },
      serviceUrl: "https://services8.arcgis.com/Yb7xytb4Ff2eEN6Y/arcgis/rest/services/service_803c596e90be4b9ea69950e02b108653/FeatureServer",
      layerId: 0,
      dateField: "record_date", photoIdField: "record_type",
      compute: (x) => { const a = x.a;
        a.act_what = a.record_type === "check" && a.c_action ? a.c_action : a.record_type === "incident" ? (a.i_action || a.i_what) : a.record_type === "pre_start" && a.pre_released === "no" ? "Not yet released for clearing" : null;
        a.act_where = a.record_type === "check" ? `Pile ${a.c_pile || "?"}` : a.record_type === "incident" ? (RB_INC[a.i_type] || "Incident") + (a.i_severity === "critical" ? " · CRITICAL" : "") : "Pre-start"; },
      recordTitle: (x, h) => `${h.label("record_type", x.a.record_type)}${x.a.p_id || x.a.c_pile ? " · " + (x.a.p_id || x.a.c_pile) : ""}${x.a.i_type ? " · " + h.label("i_type", x.a.i_type) : ""}`,
      feed: {
        title: (x, h) => `${h.esc(h.label("record_type", x.a.record_type) || "—")}${x.a.p_id || x.a.c_pile ? " · " + h.esc(x.a.p_id || x.a.c_pile) : ""}${x.a.i_severity === "critical" ? ' <span class="badge danger">CRITICAL</span>' : ""}`,
        sub: (x, h) => `${h.esc(x.a.recorded_by || "—")}${x.a.d_area != null ? ` · ${x.a.d_area} m²` : ""}${x.a.p_volume != null ? ` · ${x.a.p_volume} m³` : ""}${x.a.i_type ? " · " + h.esc(h.label("i_type", x.a.i_type)) : ""}`
      },
      colorBy: { field: "record_type", colors: { pre_start: "--k1", daily: "--k2", pile: "--k3", check: "--k5", monthly: "--k6", incident: "--s-dead", end: "--k7" } },
      kpis: [
        { label: { en: "Records", pt: "Registos" }, value: (R) => R.length, sub: (R, h) => h.t("today_n", { n: R.filter((x) => x.created >= today0()).length }) },
        { label: { en: "Area cleared (m²)", pt: "Área desmatada (m²)" }, value: (R) => Math.round(R.reduce((s, x) => s + (num(x.a.d_area) || 0), 0)).toLocaleString(),
          sub: (R) => { const fp = rbFootprint(R); const a = R.reduce((s, x) => s + (num(x.a.d_area) || 0), 0); return fp ? `${pct(a, fp)}% of ${fp.toLocaleString()} m² approved${a > fp ? " ⚠" : ""}` : `${R.filter((x) => x.a.record_type === "daily").length} clearing days`; } },
        { label: { en: "Topsoil stripped (m³)", pt: "Solo arável removido (m³)" }, value: (R) => Math.round(R.filter((x) => x.a.record_type === "pile" && x.a.p_type === "topsoil").reduce((s, x) => s + (num(x.a.p_volume) || 0), 0)).toLocaleString(),
          sub: (R) => `${new Set(R.filter((x) => x.a.record_type === "pile").map((x) => x.a.p_id)).size} piles · ${R.filter((x) => x.a.record_type === "pile" && x.a.p_20m === "no").length} < 20 m from water` },
        { label: { en: "Topsoil checks with problems", pt: "Verificações de solo com problemas" }, value: (R) => R.filter((x) => x.a.record_type === "check" && x.a.c_problem === "yes").length, sub: (R) => `of ${R.filter((x) => x.a.record_type === "check").length} checks` },
        { label: { en: "Incidents", pt: "Incidentes" }, value: (R) => R.filter((x) => x.a.record_type === "incident").length, sub: (R) => `${R.filter((x) => x.a.i_severity === "critical").length} critical · ${R.filter((x) => x.a.record_type === "daily" && x.a.d_trees === "yes").length} day(s) with trees cleared` },
        { label: { en: "Released for clearing", pt: "Libertado para desmatação" }, value: (R) => { const p = R.filter((x) => x.a.record_type === "pre_start").sort((a, b) => b.created - a.created)[0]; return p ? (p.a.pre_released === "yes" ? "Yes" : "No") : "—"; },
          sub: (R, h) => { const p = R.filter((x) => x.a.record_type === "pre_start").sort((a, b) => b.created - a.created)[0]; return p ? `${p.a.pre_released_by || p.a.recorded_by || ""} · ${h.fmtDate ? h.fmtDate(p.a.pre_released_date || p.a.record_date) : ""}` : "no pre-start inspection yet"; } }
      ],
      charts: [
        { title: { en: "Records by type", pt: "Registos por tipo" }, kind: "cat", fields: ["record_type"], colorFrom: "colorBy", order: true },
        { title: { en: "Pre-start inspection (% Yes)", pt: "Inspeção inicial (% Sim)" }, kind: "yesrate", fields: ["pre_fence", "pre_fence_pos", "pre_nogo", "pre_trees", "pre_buffer", "pre_fauna", "pre_heritage", "pre_access"], wide: true,
          labels: { pre_fence: { en: "Fence complete, ≥ 2.5 m", pt: "Vedação completa, ≥ 2,5 m" }, pre_fence_pos: { en: "Fence matches footprint", pt: "Vedação na área aprovada" }, pre_nogo: { en: "No-go areas signed", pt: "Zonas interditas sinalizadas" }, pre_trees: { en: "Retained trees tagged & protected", pt: "Árvores retidas marcadas" }, pre_buffer: { en: "20 m watercourse buffer", pt: "Buffer de 20 m" }, pre_fauna: { en: "Nests / burrows / animals", pt: "Ninhos / tocas / animais" }, pre_heritage: { en: "No graves / heritage / protected plants", pt: "Sem campas / património / plantas protegidas" }, pre_access: { en: "Access routes marked", pt: "Acessos marcados" } } },
        { title: { en: "Daily clearing checks (% Yes)", pt: "Verificações diárias (% Sim)" }, kind: "yesrate", fields: ["d_tagged_ok", "d_fence_ok"],
          labels: { d_tagged_ok: { en: "Tagged trees undamaged", pt: "Árvores marcadas intactas" }, d_fence_ok: { en: "Fencing & no-go markers", pt: "Vedação e marcos" } } },
        { title: { en: "Vegetation cleared (days)", pt: "Vegetação desmatada (dias)" }, kind: "yeslist", fields: ["d_trees", "d_shrubs", "d_grass"],
          labels: { d_trees: { en: "Trees", pt: "Árvores" }, d_shrubs: { en: "Shrubs", pt: "Arbustos" }, d_grass: { en: "Grass", pt: "Capim" } } },
        { title: { en: "Dust suppression", pt: "Controlo de poeira" }, kind: "cat", fields: ["d_dust"] },
        { title: { en: "Topsoil pile condition", pt: "Estado das pilhas" }, kind: "cat", fields: ["c_condition"], order: true, colors: { good: "--s-alive", fair: "--s-stressed", poor: "--s-dead" } },
        { title: { en: "Erosion", pt: "Erosão" }, kind: "cat", fields: ["c_erosion"], order: true, colors: { none: "--s-alive", minor: "--s-stressed", serious: "--s-dead" } },
        { title: { en: "Contamination", pt: "Contaminação" }, kind: "cat", fields: ["c_contam"], order: true, colors: { none: "--s-alive", suspected: "--s-stressed", yes: "--s-dead" } },
        { title: { en: "Pile protection (% Yes)", pt: "Proteção das pilhas (% Sim)" }, kind: "yesrate", fields: ["p_20m", "p_sandbags", "c_cover", "c_gps_ok"],
          labels: { p_20m: { en: "> 20 m from watercourse", pt: "> 20 m da linha de água" }, p_sandbags: { en: "Sandbags & cover (new pile)", pt: "Sacos e cobertura (nova)" }, c_cover: { en: "Sandbags & cover (checks)", pt: "Sacos e cobertura (verificações)" }, c_gps_ok: { en: "Pile in recorded place", pt: "Pilha no local registado" } } },
        { title: { en: "Weeds", pt: "Infestantes" }, kind: "cat", fields: ["c_weeds"], order: true },
        { title: { en: "Intended end use of piles", pt: "Uso previsto das pilhas" }, kind: "cat", fields: ["p_end_use"] },
        { title: { en: "Incidents by type", pt: "Incidentes por tipo" }, kind: "cat", fields: ["i_type"] },
        { title: { en: "Incident severity", pt: "Gravidade dos incidentes" }, kind: "cat", fields: ["i_severity"], colors: { critical: "--s-dead", other: "--s-stressed" } },
        { title: { en: "Records by person", pt: "Registos por pessoa" }, kind: "cat", fields: ["recorded_by"], top: 10 }
      ],
      actions: { when: (x) => !!x.a.act_what, what: "act_what", who: "recorded_by", due: "_none", where: "act_where" },
      filters: ["record_type", "recorded_by", "c_pile", "i_type"],
      columns: ["record_date", "record_type", "recorded_by", "recorder_role", "d_area", "p_id", "p_type", "p_volume", "c_pile", "c_condition", "i_type", "i_severity", "i_reported"],
      photos: [{ field: "d_photo_before", label: { en: "Before clearing", pt: "Antes" } }, { field: "d_photo_after", label: { en: "After clearing", pt: "Depois" } },
        { field: "p_photo", label: { en: "Topsoil pile", pt: "Pilha" } }, { field: "c_photo", label: { en: "Pile check", pt: "Verificação" } },
        { field: "i_photo1", label: { en: "Incident 1", pt: "Incidente 1" } }, { field: "i_photo2", label: { en: "Incident 2", pt: "Incidente 2" } }, { field: "i_photo3", label: { en: "Incident 3", pt: "Incidente 3" } },
        { field: "e_photo1", label: { en: "Final 1", pt: "Final 1" } }, { field: "e_photo2", label: { en: "Final 2", pt: "Final 2" } }, { field: "e_photo3", label: { en: "Final 3", pt: "Final 3" } },
        { field: "pre_photo1", label: { en: "Pre-start: fence", pt: "Inicial: vedação" } }, { field: "pre_photo2", label: { en: "Pre-start: no-go / trees", pt: "Inicial: interditas / árvores" } },
        { field: "c_approval_doc", label: { en: "Topsoil approval", pt: "Aprovação de solo" } }],
      hiddenPhotos: ["pre_signature", "e_signature"]
    }
  ];
})();
