/* Gerado automaticamente a partir dos XLSForms (build_schemas.py). Estrutura: grupos > campos; rótulos das escolhas. */
window.SCHEMAS = {
 "survey4": {
  "title": "Tree Retention, Translocation and Removal Survey",
  "groups": [
   {
    "name": "grp_general",
    "label": "General info",
    "relevant": "",
    "fields": [
     {
      "name": "col_date",
      "type": "date",
      "label": "Date and Time"
     },
     {
      "name": "technician_name",
      "type": "select_one",
      "label": "Field Technician Name",
      "list": "name"
     },
     {
      "name": "gps_point",
      "type": "geopoint",
      "label": "GPS Point"
     },
     {
      "name": "tree_uid",
      "type": "calculate",
      "label": "Tree Unique Number"
     },
     {
      "name": "plot_number",
      "type": "integer",
      "label": "Plot Number"
     },
     {
      "name": "plot_position",
      "type": "select_one",
      "label": "Tree Inside or Outside Plot?",
      "list": "plot_position"
     },
     {
      "name": "species",
      "type": "select_one",
      "label": "Tree Species",
      "list": "species"
     },
     {
      "name": "iucn_status",
      "type": "text",
      "label": "IUCN Status:"
     },
     {
      "name": "endemism",
      "type": "text",
      "label": "Endemism"
     },
     {
      "name": "ThreatSearch_assessed",
      "type": "text",
      "label": "ThreatSearch Assessed"
     },
     {
      "name": "protected_in_situ",
      "type": "text",
      "label": "Protected In Situ"
     },
     {
      "name": "protected_ex_situ",
      "type": "text",
      "label": "Protected Ex Situ"
     },
     {
      "name": "tree_image",
      "type": "image",
      "label": "Image of Tree"
     },
     {
      "name": "trunk_image",
      "type": "image",
      "label": "Optional: Tree Trunk Image"
     },
     {
      "name": "leaves_image",
      "type": "image",
      "label": "Optional: Image of Leaves or Fruit"
     },
     {
      "name": "dbh_cm",
      "type": "decimal",
      "label": "Diameter at Breast Height / Stem Diameter (cm)"
     },
     {
      "name": "tree_height",
      "type": "decimal",
      "label": "Height of Tree (m)"
     },
     {
      "name": "crown_diameter",
      "type": "decimal",
      "label": "Crown Diameter (m)"
     },
     {
      "name": "reproductive_status",
      "type": "select_one",
      "label": "Reproductive Status",
      "list": "reproductive"
     },
     {
      "name": "mother_tree",
      "type": "select_one",
      "label": "Is this a Mother Tree",
      "list": "yes_no"
     },
     {
      "name": "health_status",
      "type": "select_one",
      "label": "Health Status",
      "list": "health"
     },
     {
      "name": "health_issues",
      "type": "select_multiple",
      "label": "Select which options apply",
      "list": "health_issues",
      "relevant": "${health_status}='damaged_stressed'"
     },
     {
      "name": "nurse_plant",
      "type": "select_one",
      "label": "Is this tree a Nurse Plant",
      "list": "yes_no"
     },
     {
      "name": "soil_stabilisation",
      "type": "select_one",
      "label": "Is the Tree in current situ playing a key soil stabilisation role",
      "list": "yes_no"
     },
     {
      "name": "tree_notes",
      "type": "text",
      "label": "Tree Notes"
     },
     {
      "name": "landscape_prominent",
      "type": "select_one",
      "label": "Is the Tree prominent / Visible in the Landscape?",
      "list": "yes_no"
     },
     {
      "name": "survey_intention",
      "type": "select_one",
      "label": "Survey Intention",
      "list": "intention"
     }
    ]
   },
   {
    "name": "grp_translocation",
    "label": "Translocation Assessment",
    "relevant": "${survey_intention}='translocation'",
    "fields": [
     {
      "name": "root_ball",
      "type": "select_one",
      "label": "Estimated Root Ball",
      "list": "root_ball"
     },
     {
      "name": "root_depth",
      "type": "select_one",
      "label": "Estimated Root Depth",
      "list": "root_depth"
     },
     {
      "name": "tree_weight",
      "type": "select_one",
      "label": "Estimated Weight of Tree",
      "list": "tree_weight"
     },
     {
      "name": "machinery",
      "type": "select_one",
      "label": "Machinery Requirement",
      "list": "machinery"
     },
     {
      "name": "nursery_holding",
      "type": "select_one",
      "label": "Requires Nursery Holding?",
      "list": "yes_no"
     },
     {
      "name": "irrigation_requirement",
      "type": "text",
      "label": "Irrigation Requirement"
     },
     {
      "name": "boxing_requirement",
      "type": "text",
      "label": "Boxing Requirement"
     },
     {
      "name": "survival_probability",
      "type": "range",
      "label": "Survival Probability (%)"
     },
     {
      "name": "recommended_season",
      "type": "select_one",
      "label": "Recommended Season",
      "list": "season"
     },
     {
      "name": "technical_constraints",
      "type": "text",
      "label": "Technical Constraints"
     },
     {
      "name": "translocation_comments",
      "type": "text",
      "label": "Translocation Comments"
     }
    ]
   },
   {
    "name": "grp_removal",
    "label": "Salvage / Removal",
    "relevant": "${survey_intention}='removal'",
    "fields": [
     {
      "name": "mulch_potential",
      "type": "select_one",
      "label": "Mulch Production Potential",
      "list": "yes_no"
     },
     {
      "name": "seed_potential",
      "type": "select_one",
      "label": "Seed Collection Potential",
      "list": "yes_no"
     },
     {
      "name": "propagation_potential",
      "type": "select_one",
      "label": "Propagation Potential",
      "list": "yes_no"
     },
     {
      "name": "habitat_log_potential",
      "type": "select_one",
      "label": "Habitat Log Potential",
      "list": "yes_no"
     },
     {
      "name": "restoration_potential",
      "type": "select_one",
      "label": "Restoration Material Potential",
      "list": "yes_no"
     },
     {
      "name": "biomass_potential",
      "type": "select_one",
      "label": "Biomass Reuse Potential",
      "list": "yes_no"
     },
     {
      "name": "removal_comments",
      "type": "text",
      "label": "Comments"
     }
    ]
   },
   {
    "name": "grp_retention",
    "label": "Retention Assessment",
    "relevant": "${survey_intention}='retention'",
    "fields": [
     {
      "name": "protection_radius",
      "type": "text",
      "label": "Protection Radius Required (m)"
     },
     {
      "name": "root_protection_zone",
      "type": "text",
      "label": "Root Protection Zone (m)"
     },
     {
      "name": "construction_adjustments",
      "type": "text",
      "label": "Construction Adjustments required"
     },
     {
      "name": "irrigation_required",
      "type": "select_one",
      "label": "Irrigation Required",
      "list": "yes_no"
     },
     {
      "name": "pruning_required",
      "type": "select_one",
      "label": "Pruning Required",
      "list": "yes_no"
     },
     {
      "name": "monitoring_required",
      "type": "select_one",
      "label": "Monitoring Required",
      "list": "yes_no"
     },
     {
      "name": "barrier_required",
      "type": "select_one",
      "label": "Protection Barrier Required",
      "list": "yes_no"
     },
     {
      "name": "viability_estimate",
      "type": "range",
      "label": "Long Term Viability Estimate (%)"
     },
     {
      "name": "viability_justification",
      "type": "text",
      "label": "Viability Score Justification"
     }
    ]
   }
  ],
  "choices": {
   "intention": {
    "translocation": "Translocation",
    "removal": "Salvage / Removal",
    "retention": "Retention"
   },
   "yes_no": {
    "yes": "Yes",
    "no": "No"
   },
   "plot_position": {
    "inside": "Inside Plot",
    "outside": "Outside Plot"
   },
   "species": {
    "Acacia_nigrescens": "Acacia nigrescens",
    "Balanites_maughamii": "Balanites maughamii",
    "Boscia_albitrunca": "Boscia albitrunca",
    "Cassia_abbreviata": "Cassia abbreviata",
    "Colophospermum_mopane": "Colophospermum mopane",
    "Combretum_apiculatum": "Combretum apiculatum",
    "Diospyros_mespiliformis": "Diospyros mespiliformis",
    "Guibourtia_conjugata": "Guibourtia conjugata",
    "Kirkia_acuminata": "Kirkia acuminata",
    "Manilkara_mochisia": "Manilkara mochisia",
    "Ozoroa_engleri": "Ozoroa engleri",
    "Pappea_capensis": "Pappea capensis",
    "Peltophorum_africanum": "Peltophorum africanum",
    "Sclerocarya_birrea": "Sclerocarya birrea",
    "Terminalia_sericea": "Terminalia sericea",
    "Ziziphus_mucronata": "Ziziphus mucronata",
    "other": "Other"
   },
   "reproductive": {
    "reproductive": "Reproductive",
    "non_reproductive": "Non-Reproductive"
   },
   "health": {
    "no_damage": "No Damage; Normal Vigour",
    "damaged_stressed": "Damaged or Stressed"
   },
   "health_issues": {
    "pests_disease": "Presence of Pests / Disease",
    "mechanical_damage": "Mechanical Damage",
    "crown_dieback": "Crown Dieback",
    "cavities": "Cavities / Hollows present",
    "water_stressed": "Water Stressed",
    "fire": "Evidence of Fire"
   },
   "root_ball": {
    "small": "Small (<1m)",
    "medium": "Medium (1-2m)",
    "large": "Large (2-3m)",
    "very_large": "Very Large (3-5m)",
    "exceptional": "Exceptional (>5m)"
   },
   "root_depth": {
    "shallow": "Shallow (<0.5m)",
    "moderate": "Moderate (0.5-1m)",
    "deep": "Deep (1-1.5m)",
    "very_deep": "Very deep (1.5-2m)",
    "exceptional": "Exceptional (>2m)"
   },
   "tree_weight": {
    "light": "Light <500kg",
    "medium": "Medium 500kg-2 Tons",
    "heavy": "Heavy 2-10 Tons",
    "very_heavy": "Very Heavy 10-25 Tons",
    "exceptional": "Exceptional >25 Tons"
   },
   "machinery": {
    "crane": "Crane",
    "crane_truck": "Crane Truck"
   },
   "season": {
    "spring": "Spring",
    "summer": "Summer",
    "autumn": "Autumn",
    "winter": "Winter"
   },
   "name": {
    "Anelarda Vicente": "Anelarda Vicente",
    "Elisângela Rassul": "Elisângela Rassul",
    "Félix Zacarias Chaúque": "Félix Zacarias Chaúque"
   }
  }
 },
 "biodiversity": {
  "title": "Biodiversity Survey",
  "groups": [
   {
    "name": "grp_general",
    "label": "General information",
    "relevant": "",
    "fields": [
     {
      "name": "technician",
      "type": "select_one",
      "label": "Field Technician",
      "list": "technician"
     },
     {
      "name": "collection_site",
      "type": "text",
      "label": "Collection Site"
     },
     {
      "name": "form_ref",
      "type": "text",
      "label": "Form ID"
     },
     {
      "name": "survey_date",
      "type": "date",
      "label": "Survey Date"
     },
     {
      "name": "survey_time",
      "type": "time",
      "label": "Time"
     },
     {
      "name": "plot_number",
      "type": "text",
      "label": "Plot Number"
     },
     {
      "name": "gps_point",
      "type": "geopoint",
      "label": "GPS Coordinates"
     },
     {
      "name": "weather",
      "type": "select_one",
      "label": "Weather",
      "list": "weather"
     },
     {
      "name": "survey_methods",
      "type": "select_multiple",
      "label": "Survey methods carried out",
      "list": "methods"
     }
    ]
   },
   {
    "name": "grp_species",
    "label": "Species identification",
    "relevant": "selected(${survey_methods}, 'fauna') or selected(${survey_methods}, 'nest') or selected(${survey_methods}, 'burrow') or selected(${survey_methods}, 'camera_trap') or selected(${survey_methods}, 'bird_point') or selected(${survey_methods}, 'line_transect')",
    "fields": [
     {
      "name": "taxon_group",
      "type": "select_one",
      "label": "Taxonomic Group",
      "list": "taxon"
     },
     {
      "name": "species",
      "type": "select_one",
      "label": "Species Name",
      "list": "species"
     },
     {
      "name": "species_other",
      "type": "text",
      "label": "Specify species / description",
      "relevant": "${species}='other' or ${species}='unidentified'"
     },
     {
      "name": "sp_kingdom",
      "type": "calculate",
      "label": "sp_kingdom"
     },
     {
      "name": "sp_phylum",
      "type": "calculate",
      "label": "sp_phylum"
     },
     {
      "name": "sp_class",
      "type": "calculate",
      "label": "sp_class"
     },
     {
      "name": "sp_order",
      "type": "calculate",
      "label": "sp_order"
     },
     {
      "name": "sp_family",
      "type": "calculate",
      "label": "sp_family"
     },
     {
      "name": "sp_genus",
      "type": "calculate",
      "label": "sp_genus"
     },
     {
      "name": "sp_scientific",
      "type": "calculate",
      "label": "sp_scientific"
     },
     {
      "name": "sp_common_pt",
      "type": "calculate",
      "label": "sp_common_pt"
     },
     {
      "name": "sp_common_en",
      "type": "calculate",
      "label": "sp_common_en"
     },
     {
      "name": "sp_local",
      "type": "calculate",
      "label": "sp_local"
     },
     {
      "name": "sp_taxon_group",
      "type": "calculate",
      "label": "sp_taxon_group"
     },
     {
      "name": "sp_iucn",
      "type": "calculate",
      "label": "sp_iucn"
     },
     {
      "name": "sp_cites",
      "type": "calculate",
      "label": "sp_cites"
     },
     {
      "name": "sp_moz_protection",
      "type": "calculate",
      "label": "sp_moz_protection"
     },
     {
      "name": "sp_endemic",
      "type": "calculate",
      "label": "sp_endemic"
     },
     {
      "name": "sp_near_endemic",
      "type": "calculate",
      "label": "sp_near_endemic"
     },
     {
      "name": "sp_migratory",
      "type": "calculate",
      "label": "sp_migratory"
     },
     {
      "name": "sp_keystone",
      "type": "calculate",
      "label": "sp_keystone"
     },
     {
      "name": "sp_indicator",
      "type": "calculate",
      "label": "sp_indicator"
     },
     {
      "name": "sp_umbrella",
      "type": "calculate",
      "label": "sp_umbrella"
     },
     {
      "name": "sp_flagship",
      "type": "calculate",
      "label": "sp_flagship"
     },
     {
      "name": "sp_eco_engineer",
      "type": "calculate",
      "label": "sp_eco_engineer"
     },
     {
      "name": "sp_habitat",
      "type": "calculate",
      "label": "sp_habitat"
     },
     {
      "name": "sp_diet",
      "type": "calculate",
      "label": "sp_diet"
     },
     {
      "name": "sp_activity",
      "type": "calculate",
      "label": "sp_activity"
     },
     {
      "name": "sp_breeding",
      "type": "calculate",
      "label": "sp_breeding"
     },
     {
      "name": "sp_eco_function",
      "type": "calculate",
      "label": "sp_eco_function"
     },
     {
      "name": "sp_survey_method",
      "type": "calculate",
      "label": "sp_survey_method"
     },
     {
      "name": "sp_comments",
      "type": "calculate",
      "label": "sp_comments"
     },
     {
      "name": "observations",
      "type": "text",
      "label": "Observations"
     }
    ]
   },
   {
    "name": "grp_fauna",
    "label": "Fauna Survey",
    "relevant": "selected(${survey_methods}, 'fauna')",
    "fields": [
     {
      "name": "fa_individuals",
      "type": "integer",
      "label": "Individuals"
     },
     {
      "name": "fa_sex",
      "type": "select_one",
      "label": "Sex",
      "list": "sex"
     },
     {
      "name": "fa_age",
      "type": "select_one",
      "label": "Age",
      "list": "age"
     },
     {
      "name": "fa_behaviour",
      "type": "select_multiple",
      "label": "Behaviour",
      "list": "behaviour"
     },
     {
      "name": "fa_evidence",
      "type": "select_multiple",
      "label": "Evidence",
      "list": "evidence"
     },
     {
      "name": "fa_eco_function",
      "type": "select_multiple",
      "label": "Ecological Function observed",
      "list": "ecofunction"
     },
     {
      "name": "fa_priority",
      "type": "select_one",
      "label": "Priority",
      "list": "priority"
     },
     {
      "name": "fa_photo",
      "type": "image",
      "label": "Photo ID"
     },
     {
      "name": "fa_remarks",
      "type": "text",
      "label": "Remarks"
     }
    ]
   },
   {
    "name": "grp_nest",
    "label": "Nest Survey",
    "relevant": "selected(${survey_methods}, 'nest')",
    "fields": [
     {
      "name": "ne_nest_id",
      "type": "text",
      "label": "Nest ID"
     },
     {
      "name": "ne_habitat",
      "type": "select_one",
      "label": "Habitat",
      "list": "habitat"
     },
     {
      "name": "ne_nest_type",
      "type": "select_one",
      "label": "Nest Type",
      "list": "nest_type"
     },
     {
      "name": "ne_active",
      "type": "select_one",
      "label": "Active?",
      "list": "yes_no"
     },
     {
      "name": "ne_tree_species",
      "type": "text",
      "label": "Tree Species"
     },
     {
      "name": "ne_tree_height",
      "type": "decimal",
      "label": "Tree Height (m)"
     },
     {
      "name": "ne_nest_height",
      "type": "decimal",
      "label": "Nest Height (m)"
     },
     {
      "name": "ne_eggs",
      "type": "integer",
      "label": "Eggs",
      "relevant": "${ne_active}='yes'"
     },
     {
      "name": "ne_chicks",
      "type": "integer",
      "label": "Chicks",
      "relevant": "${ne_active}='yes'"
     },
     {
      "name": "ne_evidence",
      "type": "select_multiple",
      "label": "Evidence",
      "list": "evidence"
     },
     {
      "name": "ne_photo",
      "type": "image",
      "label": "Nest photo"
     },
     {
      "name": "ne_remarks",
      "type": "text",
      "label": "Remarks"
     }
    ]
   },
   {
    "name": "grp_burrow",
    "label": "Burrow Survey",
    "relevant": "selected(${survey_methods}, 'burrow')",
    "fields": [
     {
      "name": "bu_burrow_id",
      "type": "text",
      "label": "Burrow ID"
     },
     {
      "name": "bu_habitat",
      "type": "select_one",
      "label": "Habitat",
      "list": "habitat"
     },
     {
      "name": "bu_burrow_type",
      "type": "select_one",
      "label": "Burrow Type",
      "list": "burrow_type"
     },
     {
      "name": "bu_active",
      "type": "select_one",
      "label": "Active?",
      "list": "yes_no"
     },
     {
      "name": "bu_entrances",
      "type": "integer",
      "label": "Entrances"
     },
     {
      "name": "bu_diameter_cm",
      "type": "decimal",
      "label": "Diameter (cm)"
     },
     {
      "name": "bu_evidence",
      "type": "select_multiple",
      "label": "Evidence",
      "list": "evidence"
     },
     {
      "name": "bu_photo",
      "type": "image",
      "label": "Burrow photo"
     },
     {
      "name": "bu_remarks",
      "type": "text",
      "label": "Remarks"
     }
    ]
   },
   {
    "name": "grp_corridor",
    "label": "Wildlife Corridor",
    "relevant": "selected(${survey_methods}, 'corridor')",
    "fields": [
     {
      "name": "co_gps_start",
      "type": "geopoint",
      "label": "GPS Start"
     },
     {
      "name": "co_gps_end",
      "type": "geopoint",
      "label": "GPS End"
     },
     {
      "name": "co_habitat",
      "type": "select_one",
      "label": "Habitat",
      "list": "habitat"
     },
     {
      "name": "co_width_m",
      "type": "decimal",
      "label": "Width (m)"
     },
     {
      "name": "co_dominant_species",
      "type": "text",
      "label": "Dominant Species"
     },
     {
      "name": "co_evidence",
      "type": "select_multiple",
      "label": "Evidence",
      "list": "evidence"
     },
     {
      "name": "co_use_intensity",
      "type": "select_one",
      "label": "Use Intensity",
      "list": "priority"
     },
     {
      "name": "co_threats",
      "type": "select_multiple",
      "label": "Threats",
      "list": "threats"
     },
     {
      "name": "co_threats_other",
      "type": "text",
      "label": "Specify other threat",
      "relevant": "selected(${co_threats}, 'other')"
     },
     {
      "name": "co_photo",
      "type": "image",
      "label": "Corridor photo"
     },
     {
      "name": "co_remarks",
      "type": "text",
      "label": "Remarks"
     }
    ]
   },
   {
    "name": "grp_camera",
    "label": "Camera Trap",
    "relevant": "selected(${survey_methods}, 'camera_trap')",
    "fields": [
     {
      "name": "ct_camera_id",
      "type": "text",
      "label": "Camera ID"
     },
     {
      "name": "ct_location",
      "type": "text",
      "label": "Location"
     },
     {
      "name": "ct_deploy_date",
      "type": "date",
      "label": "Deploy Date"
     },
     {
      "name": "ct_retrieve_date",
      "type": "date",
      "label": "Retrieve Date"
     },
     {
      "name": "ct_individuals",
      "type": "integer",
      "label": "Individuals"
     },
     {
      "name": "ct_photo_no",
      "type": "text",
      "label": "Photo No."
     },
     {
      "name": "ct_behaviour",
      "type": "select_multiple",
      "label": "Behaviour",
      "list": "behaviour"
     },
     {
      "name": "ct_photo",
      "type": "image",
      "label": "Camera trap image"
     },
     {
      "name": "ct_remarks",
      "type": "text",
      "label": "Remarks"
     }
    ]
   },
   {
    "name": "grp_bird",
    "label": "Bird Point Count",
    "relevant": "selected(${survey_methods}, 'bird_point')",
    "fields": [
     {
      "name": "bp_point_id",
      "type": "text",
      "label": "Point ID"
     },
     {
      "name": "bp_time",
      "type": "time",
      "label": "Time"
     },
     {
      "name": "bp_observer",
      "type": "text",
      "label": "Observer"
     },
     {
      "name": "bp_individuals",
      "type": "integer",
      "label": "Individuals"
     },
     {
      "name": "bp_distance_band",
      "type": "select_one",
      "label": "Distance Band",
      "list": "distance_band"
     },
     {
      "name": "bp_call_seen",
      "type": "select_one",
      "label": "Call / Seen",
      "list": "call_seen"
     },
     {
      "name": "bp_remarks",
      "type": "text",
      "label": "Remarks"
     }
    ]
   },
   {
    "name": "grp_transect",
    "label": "Line Transect",
    "relevant": "selected(${survey_methods}, 'line_transect')",
    "fields": [
     {
      "name": "lt_transect_id",
      "type": "text",
      "label": "Transect"
     },
     {
      "name": "lt_gps_start",
      "type": "geopoint",
      "label": "Start GPS"
     },
     {
      "name": "lt_gps_end",
      "type": "geopoint",
      "label": "End GPS"
     },
     {
      "name": "lt_individuals",
      "type": "integer",
      "label": "Individuals"
     },
     {
      "name": "lt_perp_distance",
      "type": "decimal",
      "label": "Perpendicular Distance (m)"
     },
     {
      "name": "lt_bearing",
      "type": "integer",
      "label": "Bearing (°)"
     },
     {
      "name": "lt_evidence",
      "type": "select_multiple",
      "label": "Evidence",
      "list": "evidence"
     },
     {
      "name": "lt_remarks",
      "type": "text",
      "label": "Remarks"
     }
    ]
   },
   {
    "name": "grp_habitat",
    "label": "Habitat Assessment",
    "relevant": "selected(${survey_methods}, 'habitat')",
    "fields": [
     {
      "name": "ha_site",
      "type": "text",
      "label": "Site"
     },
     {
      "name": "ha_habitat",
      "type": "select_one",
      "label": "Habitat",
      "list": "habitat"
     },
     {
      "name": "ha_canopy_pct",
      "type": "integer",
      "label": "Canopy Cover (%)"
     },
     {
      "name": "ha_grass_pct",
      "type": "integer",
      "label": "Grass Cover (%)"
     },
     {
      "name": "ha_shrub_pct",
      "type": "integer",
      "label": "Shrub Cover (%)"
     },
     {
      "name": "ha_disturbance",
      "type": "select_one",
      "label": "Disturbance",
      "list": "disturbance"
     },
     {
      "name": "ha_fire_evidence",
      "type": "select_one",
      "label": "Fire Evidence",
      "list": "yes_no"
     },
     {
      "name": "ha_invasive_present",
      "type": "select_one",
      "label": "Invasive Species present?",
      "list": "yes_no"
     },
     {
      "name": "ha_invasive_species",
      "type": "text",
      "label": "Invasive Species",
      "relevant": "${ha_invasive_present}='yes'"
     },
     {
      "name": "ha_photo",
      "type": "image",
      "label": "Habitat photo"
     },
     {
      "name": "ha_remarks",
      "type": "text",
      "label": "Remarks"
     }
    ]
   },
   {
    "name": "grp_final",
    "label": "Comments",
    "relevant": "",
    "fields": [
     {
      "name": "comments",
      "type": "text",
      "label": "Comments"
     }
    ]
   }
  ],
  "choices": {
   "technician": {
    "anelarda_vicente": "Anelarda Vicente",
    "felix_zacarias_chauque": "Félix Zacarias Chaúque"
   },
   "methods": {
    "fauna": "Fauna Survey",
    "nest": "Nest Survey",
    "burrow": "Burrow Survey",
    "corridor": "Wildlife Corridor",
    "camera_trap": "Camera Trap",
    "bird_point": "Bird Point Count",
    "line_transect": "Line Transect",
    "habitat": "Habitat Assessment"
   },
   "weather": {
    "sunny": "Sunny",
    "partly_cloudy": "Partly cloudy",
    "overcast": "Overcast",
    "rain": "Rain",
    "windy": "Windy"
   },
   "taxon": {
    "mammal": "Mammal",
    "small_mammal": "Small Mammal",
    "bird": "Bird",
    "reptile": "Reptile",
    "amphibian": "Amphibian",
    "insect": "Insect",
    "arachnid": "Arachnid",
    "mollusc": "Mollusc"
   },
   "habitat": {
    "mopane_woodland": "Mopane Woodland",
    "miombo_woodland": "Miombo Woodland",
    "open_woodland": "Open Woodland",
    "shrubland": "Shrubland",
    "grassland": "Grassland",
    "rocky_area": "Rocky Area",
    "bare_ground": "Bare Ground",
    "disturbed_area": "Disturbed Area",
    "other": "Other"
   },
   "yes_no": {
    "yes": "Yes",
    "no": "No"
   },
   "evidence": {
    "do": "Direct Observation",
    "tr": "Tracks",
    "sc": "Scat",
    "bu": "Burrow",
    "ne": "Nest",
    "de": "Den",
    "ca": "Camera Trap",
    "vo": "Vocalization",
    "fe": "Feeding Sign",
    "dr": "Dung",
    "fm": "Feeding Marks",
    "rp": "Rubbing Post"
   },
   "sex": {
    "male": "Male",
    "female": "Female",
    "unknown": "Unknown"
   },
   "age": {
    "adult": "Adult",
    "subadult": "Subadult",
    "juvenile": "Juvenile",
    "infant": "Infant",
    "unknown": "Unknown"
   },
   "behaviour": {
    "feeding": "Feeding",
    "walking": "Walking",
    "running": "Running",
    "resting": "Resting",
    "flying": "Flying",
    "calling": "Calling",
    "breeding": "Breeding",
    "hunting": "Hunting",
    "browsing": "Browsing",
    "grazing": "Grazing"
   },
   "ecofunction": {
    "apex_predator": "Apex Predator",
    "predator": "Predator",
    "herbivore": "Herbivore",
    "browser": "Browser",
    "grazer": "Grazer",
    "omnivore": "Omnivore",
    "insectivore": "Insectivore",
    "pollinator": "Pollinator",
    "seed_disperser": "Seed Disperser",
    "scavenger": "Scavenger",
    "ecosystem_engineer": "Ecosystem Engineer",
    "bioindicator": "Bioindicator"
   },
   "priority": {
    "high": "High",
    "medium": "Medium",
    "low": "Low"
   },
   "nest_type": {
    "cup": "Cup",
    "platform": "Platform",
    "cavity": "Cavity",
    "ground": "Ground",
    "colonial_weaver": "Colonial / Weaver",
    "other": "Other"
   },
   "burrow_type": {
    "single_burrow": "Single burrow",
    "burrow_system_warren": "Burrow system / Warren",
    "termite_mound": "Termite mound",
    "rock_crevice": "Rock crevice",
    "den": "Den",
    "other": "Other"
   },
   "threats": {
    "roads_traffic": "Roads / traffic",
    "fencing": "Fencing",
    "settlements": "Settlements",
    "agriculture": "Agriculture",
    "mining_construction": "Mining / construction",
    "fire": "Fire",
    "poaching_snares": "Poaching / snares",
    "other": "Other"
   },
   "distance_band": {
    "d0_25": "0-25 m",
    "d25_50": "25-50 m",
    "d50_100": "50-100 m",
    "d100_plus": ">100 m"
   },
   "call_seen": {
    "call": "Call",
    "seen": "Seen",
    "both": "Both"
   },
   "disturbance": {
    "none": "None",
    "low": "Low",
    "medium": "Medium",
    "high": "High"
   },
   "species": {
    "Loxodonta_africana": "Loxodonta africana — African Elephant / Elefante-africano",
    "Panthera_leo": "Panthera leo — Lion / Leão",
    "Panthera_pardus": "Panthera pardus — Leopard / Leopardo",
    "Crocuta_crocuta": "Crocuta crocuta — Spotted Hyena / Hiena-malhada",
    "Syncerus_caffer": "Syncerus caffer — African Buffalo / Búfalo-africano",
    "Hippopotamus_amphibius": "Hippopotamus amphibius — Hippopotamus / Hipopótamo",
    "Aepyceros_melampus": "Aepyceros melampus — Impala / Impala",
    "Equus_quagga": "Equus quagga — Plains Zebra / Zebra-de-planície",
    "Connochaetes_taurinus": "Connochaetes taurinus — Blue Wildebeest / Gnu-azul",
    "Tragelaphus_strepsiceros": "Tragelaphus strepsiceros — Greater Kudu / Cudo-maior",
    "Phacochoerus_africanus": "Phacochoerus africanus — Common Warthog / Facócero",
    "Mungos_mungo": "Mungos mungo — Banded Mongoose / Mangusto-listrado",
    "Genetta_genetta": "Genetta genetta — Common Genet / Geneta-comum",
    "Sylvicapra_grimmia": "Sylvicapra grimmia — Common Duiker / Cabrito-cinzento",
    "Raphicerus_campestris": "Raphicerus campestris — Steenbok / Cabrito-de-campo",
    "Ceratotherium_simum": "Ceratotherium simum — White Rhinoceros / Rinoceronte-branco",
    "Tragelaphus_angasii": "Tragelaphus angasii — Nyala / Inhala",
    "Papio_ursinus": "Papio ursinus — Chacma Baboon / Babuíno-chacma",
    "Chlorocebus_pygerythrus": "Chlorocebus pygerythrus — Vervet Monkey / Macaco-verde",
    "Kobus_ellipsiprymnus": "Kobus ellipsiprymnus — Waterbuck / Cobo-de-água",
    "Giraffa_camelopardalis": "Giraffa camelopardalis — Giraffe / Girafa",
    "Lycaon_pictus": "Lycaon pictus — African Wild Dog / Mabeco",
    "Lupulella_mesomelas": "Lupulella mesomelas — Black-backed Jackal / Chacal-de-dorso-negro",
    "Otocyon_megalotis": "Otocyon megalotis — Bat-eared Fox / Raposa-orelhuda",
    "Felis_lybica": "Felis lybica — African Wildcat / Gato-bravo-africano",
    "Caracal_caracal": "Caracal caracal — Caracal / Caracal",
    "Leptailurus_serval": "Leptailurus serval — Serval / Serval",
    "Hydrictis_maculicollis": "Hydrictis maculicollis — Spotted-necked Otter / Lontra-de-pescoço-manchado",
    "Mellivora_capensis": "Mellivora capensis — Honey Badger / Texugo-do-mel",
    "Hystrix_africaeaustralis": "Hystrix africaeaustralis — Cape Porcupine / Porco-espinho-africano",
    "Smutsia_temminckii": "Smutsia temminckii — Ground Pangolin / Pangolim-terrestre",
    "Lepus_capensis": "Lepus capensis — Cape Hare / Lebre-do-Cabo",
    "Eidolon_helvum": "Eidolon helvum — Straw-coloured Fruit Bat / Morcego-da-fruta-africano",
    "Chaerephon_pumilus": "Chaerephon pumilus — Little Free-tailed Bat / Morcego-de-cauda-livre-pequeno",
    "Neoromicia_nana": "Neoromicia nana — Banana Bat / African Pipistrelle / Morcego-anão-africano",
    "Atherurus_africanus": "Atherurus africanus — African Brush-tailed Porcupine / Porco-espinho-de-cauda-pincel",
    "Heliosciurus_rufobrachium": "Heliosciurus rufobrachium — Red-legged Sun Squirrel / Esquilo-de-braços-vermelhos",
    "Galago_senegalensis": "Galago senegalensis — Senegal Bushbaby / Galago-do-Senegal",
    "Mastomys_natalensis": "Mastomys natalensis — Natal Multimammate Mouse / Rato-de-Mastomys",
    "Mus_minutoides": "Mus minutoides — African Pygmy Mouse / Rato-pigmeu-africano",
    "Graphiurus_murinus": "Graphiurus murinus — Woodland Dormouse / Rato-esquilo-africano",
    "Elephantulus_brachyrhynchus": "Elephantulus brachyrhynchus — Short-snouted Elephant Shrew / Musaranho-elefante-de-focinho-curto",
    "Atelerix_frontalis": "Atelerix frontalis — Southern African Hedgehog / Ouriço-cacheiro-africano",
    "Aethomys_chrysophilus": "Aethomys chrysophilus — Red Veld Rat / Rato-dourado-africano",
    "Aethomys_ineptus": "Aethomys ineptus — Tete Veld Rat / Rato-das-rochas",
    "Dendromus_melanotis": "Dendromus melanotis — Black-eared Dormouse / Rato-trepador-de-orelhas-pretas",
    "Chrysochloris_asiatica": "Chrysochloris asiatica — Cape Golden Mole / Toupeira-dourada-do-Cabo",
    "Rhinolophus_simulator": "Rhinolophus simulator — Eastern Long-fingered Horseshoe Bat / Morcego-ferradura-simulador",
    "Haliaeetus_vocifer": "Haliaeetus vocifer — African Fish Eagle / Águia-pesqueira-africana",
    "Stephanoaetus_coronatus": "Stephanoaetus coronatus — Crowned Eagle / Águia-coroada",
    "Gyps_coprotheres": "Gyps coprotheres — Cape Vulture / Abutre-do-Cabo",
    "Sagittarius_serpentarius": "Sagittarius serpentarius — Secretarybird / Secretário",
    "Ardeotis_kori": "Ardeotis kori — Kori Bustard / Abetarda-de-Kori",
    "Bucorvus_leadbeateri": "Bucorvus leadbeateri — Southern Ground Hornbill / Calaú-terrestre-do-sul",
    "Ploceus_velatus": "Ploceus velatus — Southern Masked Weaver / Tecelão-de-máscara-preta",
    "Lamprotornis_nitens": "Lamprotornis nitens — Cape Starling / Estorninho-brilhante-do-Cabo",
    "Scopus_umbretta": "Scopus umbretta — Hamerkop / Cabeça-de-martelo",
    "Halcyon_albiventris": "Halcyon albiventris — Brown-hooded Kingfisher / Guarda-rios-de-barriga-branca",
    "Coracias_caudatus": "Coracias caudatus — Lilac-breasted Roller / Rolieiro-de-peito-lilás",
    "Polemaetus_bellicosus": "Polemaetus bellicosus — Martial Eagle / Águia-marcial",
    "Terathopius_ecaudatus": "Terathopius ecaudatus — Bateleur Eagle / Águia-de-bateleur",
    "Halcyon_senegalensis": "Halcyon senegalensis — Woodland Kingfisher / Guarda-rios-de-floresta",
    "Turtur_chalcospilos": "Turtur chalcospilos — Emerald-spotted Wood Dove / Rola-de-olho-vermelho",
    "Dicrurus_adsimilis": "Dicrurus adsimilis — Fork-tailed Drongo / Drongo-africano",
    "Zapornia_flavirostra": "Zapornia flavirostra — Black Crake / Franga-de-água-preta",
    "Actophilornis_africanus": "Actophilornis africanus — African Jacana / Jacana-africana",
    "Lybius_torquatus": "Lybius torquatus — Black-collared Barbet / Barbudo-de-garganta-vermelha",
    "Laniarius_ferrugineus": "Laniarius ferrugineus — Southern Tchagra / Tchagra-ferruginoso",
    "Pterocles_bicinctus": "Pterocles bicinctus — Double-banded Sandgrouse / Ganga-de-duas-faixas",
    "Icthyophaga_vocifer": "Icthyophaga vocifer — African Fish Eagle / Águia-pesqueira-africana",
    "Alopochen_aegyptiaca": "Alopochen aegyptiaca — Egyptian Goose / Ganso-do-Egipto",
    "Ortygornis_sephaena": "Ortygornis sephaena — Crested Francolin / Francolim-do-mato",
    "Numida_meleagris": "Numida meleagris — Helmeted Guineafowl / Galinha-do-mato",
    "Pternistis_natalensis": "Pternistis natalensis — Natal Francolin / Francolim-de-Natal",
    "Crinifer_concolor": "Crinifer concolor — Grey Go-away-bird / Turaco-cinzento",
    "Circaetus_cinereus": "Circaetus cinereus — Brown Snake Eagle / Águia-cobreira-cinzenta",
    "Lophoceros_nasutus": "Lophoceros nasutus — African Grey Hornbill / Calaú-de-bico-cinzento",
    "Trachyphonus_vaillantii": "Trachyphonus vaillantii — Crested Barbet / Barbudo-de-crista-vermelha",
    "Buphagus_africanus": "Buphagus africanus — Yellow-billed Oxpecker / Pica-bois-amarelo",
    "Uraeginthus_angolensis": "Uraeginthus angolensis — Southern Blue Waxbill / Peito-celeste",
    "Tockus_leucomelas": "Tockus leucomelas — Southern Yellow-billed Hornbill / Calaú-de-bico-amarelo-do-sul",
    "Zenaida_macroura": "Zenaida macroura — Mourning Dove / Pombo-lamentador",
    "Lamprotornis_australis": "Lamprotornis australis — Burchell's Starling / Estorninho-brilhante-sul-africano",
    "Trigonoceps_occipitalis": "Trigonoceps occipitalis — White-headed Vulture / Abutre-de-cabeça-branca",
    "Gyps_africanus": "Gyps africanus — White-backed Vulture / Abutre-africano",
    "Torgos_tracheliotos": "Torgos tracheliotos — Lappet-faced Vulture / Abutre-de-cara-rugosa",
    "Lophaetus_occipitalis": "Lophaetus occipitalis — Long-crested Eagle / Águia-de-penacho",
    "Hieraaetus_wahlbergi": "Hieraaetus wahlbergi — Wahlberg's Eagle / Águia-de-Wahlberg",
    "Accipiter_tachiro": "Accipiter tachiro — African Goshawk / Açor-africano",
    "Milvus_migrans_parasitus": "Milvus migrans parasitus — Yellow-billed Kite / Milhafre-preto-africano",
    "Tyto_alba": "Tyto alba — Barn Owl / Coruja-das-torres",
    "Bubo_lacteus": "Bubo lacteus — Verreaux's Eagle-Owl / Bufo-real",
    "Strix_woodfordii": "Strix woodfordii — African Wood Owl / Coruja-da-floresta-africana",
    "Merops_viridissimus": "Merops viridissimus — African Green Bee-eater / Abelharuco-verde",
    "Lanius_collaris": "Lanius collaris — Fiscal Shrike / Picanço-de-dorso-cinzento",
    "Lanius_collurio": "Lanius collurio — Red-backed Shrike / Picanço-pequeno",
    "Melaenornis_pammelaina": "Melaenornis pammelaina — Southern Black Flycatcher / Papa-moscas-preto",
    "Hirundo_rustica": "Hirundo rustica — Barn Swallow / Andorinha-das-chaminés",
    "Hirundo_smithii": "Hirundo smithii — Wire-tailed Swallow / Andorinha-de-cauda-branca",
    "Passer_griseus": "Passer griseus — Northern Grey-headed Sparrow / Pardal-africano",
    "Ploceus_cucullatus": "Ploceus cucullatus — Village Weaver / Tecelão-de-cabeça-preta",
    "Vidua_macroura": "Vidua macroura — Pin-tailed Whydah / Viúva-de-cauda-longa",
    "Serinus_mozambicus": "Serinus mozambicus — Yellow-fronted Canary / Canário-de-Moçambique",
    "Crithagra_mozambica": "Crithagra mozambica — Yellow-fronted Canary / Canário-de-Moçambique",
    "Nectarinia_famosa": "Nectarinia famosa — Malachite Sunbird / Beija-flor-de-garganta-laranja",
    "Myrmecocichla_formicivora": "Myrmecocichla formicivora — Ant-eating Chat / Papa-moscas-formigueiro",
    "Treron_calvus": "Treron calvus — African Green Pigeon / Pombo-verde-africano",
    "Oena_capensis": "Oena capensis — Namaqua Dove / Rola-de-máscara",
    "Pternistis_afer": "Pternistis afer — Grey Francolin / Francolim-de-pescoço-cinzento",
    "Coturnix_coturnix_africana": "Coturnix coturnix africana — African Quail / Codorniz-africana",
    "Lissotis_melanogaster": "Lissotis melanogaster — Black-bellied Bustard / Abetarda-de-barriga-preta",
    "Balearica_regulorum": "Balearica regulorum — Grey Crowned Crane / Grou-coroado",
    "Crocodylus_niloticus": "Crocodylus niloticus — Nile Crocodile / Crocodilo-do-Nilo",
    "Python_natalensis": "Python natalensis — Southern African Python / Pitão-africano-do-sul",
    "Dendroaspis_polylepis": "Dendroaspis polylepis — Black Mamba / Mamba-negra",
    "Naja_mossambica": "Naja mossambica — Mozambique Spitting Cobra / Cobra cuspideira-de-Moçambique",
    "Varanus_niloticus": "Varanus niloticus — Nile Monitor / Varano-do-Nilo",
    "Acanthocercus_atricollis": "Acanthocercus atricollis — Black-necked Agama / Lagarto-ágama-de-pescoço-preto",
    "Trachylepis_spp": "Trachylepis spp. — Skinks / Lagartos-de-cauda-azul / Mabuias",
    "Chamaeleo_dilepis": "Chamaeleo dilepis — Flap-necked Chameleon / Camaleão-de-pescoço-dobrado",
    "Pelomedusa_subrufa": "Pelomedusa subrufa — Helmeted Terrapin / Tartaruga-de-capacete",
    "Stigmochelys_pardalis": "Stigmochelys pardalis — Leopard Tortoise / Tartaruga-leopardo",
    "Naja_pallida": "Naja pallida — Red Spitting Cobra / Cobra cuspideira-vermelha",
    "Naja_annulata": "Naja annulata — Banded Water Cobra / Cobra-de-água-anilhada",
    "Philothamnus_hoplogaster": "Philothamnus hoplogaster — Green Bush Snake / Cobra-verde-das-árvores",
    "Cordylus_tropidosternum": "Cordylus tropidosternum — Tropical Girdled Lizard / Lagarto-de-armadura-tropical",
    "Lycodonomorphus_rufulus": "Lycodonomorphus rufulus — Brown House Snake / Cobra-de-casa-africana",
    "Varanus_albigularis": "Varanus albigularis — White-throated Monitor / Varano-de-garganta-branca",
    "Thelotornis_capensis": "Thelotornis capensis — Cape Vine Snake / Cobra-vinha-do-Cabo",
    "Gerrhosaurus_nigrolineatus": "Gerrhosaurus nigrolineatus — Black-lined Plated Lizard / Lagarto-listrado",
    "Pachydactylus_spp": "Pachydactylus spp. — Thick-toed Geckos / Osga-de-dedos-grossos",
    "Chamaeleo_anchietae": "Chamaeleo anchietae — Anchieta’s Chameleon / Camaleão-de-Anchieta",
    "Sclerophrys_gutturalis": "Sclerophrys gutturalis — Guttural Toad / Sapo-de-garganta-rugosa",
    "Ptychadena_anchietae": "Ptychadena anchietae — Anchieta’s Grass Frog / Rã-de-Anchieta",
    "Hyperolius_marmoratus": "Hyperolius marmoratus — Painted Reed Frog / Rã-de-árvore-marmoreada",
    "Pyxicephalus_adspersus": "Pyxicephalus adspersus — African Bullfrog / Rã-touro-africana",
    "Ptychadena_mascareniensis": "Ptychadena mascareniensis — Mascarene Grass Frog / Rã-das-ervas-mascarena",
    "Phrynobatrachus_natalensis": "Phrynobatrachus natalensis — Natal Puddle Frog / Rã-de-poça-de-Natal",
    "Leptopelis_mossambicus": "Leptopelis mossambicus — Mozambique Tree Frog / Rã-de-árvore-de-Moçambique",
    "Sclerophrys_regularis": "Sclerophrys regularis — African Square-marked Toad / Sapo-comum-africano",
    "Breviceps_mossambicus": "Breviceps mossambicus — Mozambique Rain Frog / Sapo-da-chuva-de-Moçambique",
    "Hemisus_marmoratus": "Hemisus marmoratus — Marbled Snout-burrower / Rã-escavadora-marmoreada",
    "Hyperolius_argus": "Hyperolius argus — Argus Reed Frog / Rã-de-cana-argus",
    "Kassina_senegalensis": "Kassina senegalensis — Senegal Running Frog / Rã-corrente-senegalesa",
    "Ptychadena_oxyrhynchus": "Ptychadena oxyrhynchus — Sharp-snouted Grass Frog / Rã-de-focinho-agudo",
    "Xenopus_laevis": "Xenopus laevis — African Clawed Frog / Rã-de-unhas-africana",
    "Hemisus_guineensis": "Hemisus guineensis — Guinea Snout-burrower / Rã-escavadora-da-Guiné",
    "Hyperolius_spp": "Hyperolius spp. — Reed Frogs / Rãs-de-cana",
    "Ptychadena_spp": "Ptychadena spp. — Grass Frogs / Rãs-das-ervas",
    "Sclerophrys_spp": "Sclerophrys spp. — Toads / Sapos",
    "Anomala_spp": "Anomala spp. — Leaf Beetles / Besouros-das-folhas",
    "Apis_mellifera_scutellata": "Apis mellifera scutellata — African Honey Bee / Abelha-africana",
    "Bicyclus_anynana": "Bicyclus anynana — Squinting Bush Brown Butterfly / Borboleta-olho-de-pavão",
    "Camponotus_maculatus": "Camponotus maculatus — Carpenter Ant / Formiga-carpinteira",
    "Danaus_chrysippus": "Danaus chrysippus — African Monarch Butterfly / Borboleta-monarca-africana",
    "Dorylus_antarcticus": "Dorylus antarcticus — Driver Ant / Formiga-corredora",
    "Glossina_morsitans": "Glossina morsitans — Tsetse Fly / Mosca tsé-tsé",
    "Goliathus_goliatus": "Goliathus goliatus — Goliath Beetle / Besouro-golias",
    "Gonimbrasia_belina": "Gonimbrasia belina — Mopane Worm / Mariposa-imbrasia / Mopane worm",
    "Gynanisa_maja": "Gynanisa maja — Giant Silk Moth / Mariposa-gigante",
    "Imbrasia_cytherea": "Imbrasia cytherea — African Silkmoth / Mariposa-da-seda-africana",
    "Julodis_spp": "Julodis spp. — Jewel Beetles / Besouros-jóia",
    "Lepidoptera": "Lepidoptera — Butterflies and Moths / Borboletas e mariposas",
    "Locusta_migratoria": "Locusta migratoria — Migratory Locust / Gafanhoto-migratório",
    "Macrotermes_natalensis": "Macrotermes natalensis — Macrotermes Termite / Térmita-gigante",
    "Musca_domestica": "Musca domestica — House Fly / Mosca-doméstica",
    "Nezara_viridula": "Nezara viridula — Green Stink Bug / Percevejo-verde",
    "Odontotermes_mossambicus": "Odontotermes mossambicus — Termite / Térmita",
    "Papilio_demodocus": "Papilio demodocus — Citrus Swallowtail Butterfly / Borboleta-cauda-de-andorinha",
    "Pheidole_megacephala": "Pheidole megacephala — Big-headed Ant / Formiga-cabeçuda",
    "Schistocerca_gregaria": "Schistocerca gregaria — Desert Locust / Gafanhoto-do-deserto",
    "Trinervitermes_trinervoides": "Trinervitermes trinervoides — Harvester Termite / Térmita-ceifeira",
    "Xylocopa_caffra": "Xylocopa caffra — Carpenter Bee / Abelha-carpinteira",
    "Zonocerus_elegans": "Zonocerus elegans — Elegant Grasshopper / Gafanhoto-elegante",
    "Meliponula_bocandei": "Meliponula bocandei — Stingless Bee / Abelha-sem-ferrão",
    "Delta_dimidiatipenne": "Delta dimidiatipenne — Potter Wasp / Vespa-de-barro",
    "Cheilomenes_lunata": "Cheilomenes lunata — Ladybird Beetle / Joaninha",
    "Anax_imperator": "Anax imperator — Blue Emperor Dragonfly / Libélula-imperador",
    "Orthetrum_chrysostigma": "Orthetrum chrysostigma — Dragonfly / Libélula",
    "Sphodromantis_lineola": "Sphodromantis lineola — African Mantis / Louva-a-deus",
    "Scarabaeus_spp": "Scarabaeus spp. — Dung Beetles / Escaravelhos",
    "Kheper_spp": "Kheper spp. — Dung Beetles / Escaravelhos-do-esterco",
    "Papilio_nireus": "Papilio nireus — Narrow Green-banded Swallowtail / Borboleta-cauda-de-andorinha-verde",
    "Oecophylla_longinoda": "Oecophylla longinoda — African Weaver Ant / Formiga-tecedeira",
    "Platypleura_spp": "Platypleura spp. — Cicadas / Cigarras",
    "Bruchus_spp": "Bruchus spp. — Seed Beetles / Gorgulhos-de-semente",
    "Macrotermes_bellicosus": "Macrotermes bellicosus — Giant Termite / Térmita-gigante-africana",
    "Pandinus_imperator": "Pandinus imperator — Emperor Scorpion / Escorpião-imperador",
    "Heteropoda_spp": "Heteropoda spp. — Huntsman Spiders / Aranhas-caçadoras",
    "Argiope_spp": "Argiope spp. — Orb-weaver Spiders / Aranhas-tecedeiras",
    "Lycosidae_spp": "Lycosidae spp. — Wolf Spiders / Aranhas-lobo",
    "Achatina_fulica": "Achatina fulica — Giant African Land Snail / Caracol-gigante-africano",
    "Gulella_spp": "Gulella spp. — Land Snails / Caracóis-terrestres",
    "unidentified": "Unidentified species",
    "other": "Other (not in list)"
   }
  }
 },
 "hst": {
  "title": "HST Survey",
  "groups": [
   {
    "name": "grp_general",
    "label": "General information",
    "relevant": "",
    "fields": [
     {
      "name": "technician",
      "type": "select_one",
      "label": "Field Technician",
      "list": "technician"
     },
     {
      "name": "collection_site",
      "type": "text",
      "label": "Collection Site"
     },
     {
      "name": "form_ref",
      "type": "text",
      "label": "Form ID"
     },
     {
      "name": "survey_date",
      "type": "date",
      "label": "Survey Date"
     },
     {
      "name": "activity_type",
      "type": "select_one",
      "label": "Type of Activity",
      "list": "activity"
     },
     {
      "name": "gps_point",
      "type": "geopoint",
      "label": "GPS Coordinates"
     }
    ]
   },
   {
    "name": "grp_site",
    "label": "General Site Conditions",
    "relevant": "",
    "fields": [
     {
      "name": "hse_dialogue",
      "type": "select_one",
      "label": "Has the Health, Safety and Environment dialogue been carried out?",
      "list": "yes_no"
     },
     {
      "name": "hse_dialogue_photo",
      "type": "image",
      "label": "HSE Dialogue photo",
      "relevant": "selected(${hse_dialogue}, 'yes')"
     },
     {
      "name": "site_clean",
      "type": "select_one",
      "label": "Area clean and organized",
      "list": "yes_no"
     },
     {
      "name": "safe_access",
      "type": "select_one",
      "label": "Safe access routes",
      "list": "yes_no"
     },
     {
      "name": "signage",
      "type": "select_one",
      "label": "Visible signage",
      "list": "yes_no"
     },
     {
      "name": "slip_trip",
      "type": "select_one",
      "label": "Slip/trip/fall hazards controlled",
      "list": "yes_no"
     },
     {
      "name": "animals_ctrl",
      "type": "select_one",
      "label": "Presence of dangerous animals controlled",
      "list": "yes_no"
     },
     {
      "name": "weather_safe",
      "type": "select_one",
      "label": "Safe weather conditions",
      "list": "yes_no"
     },
     {
      "name": "waste_mgmt",
      "type": "select_one",
      "label": "Waste properly managed",
      "list": "yes_no"
     }
    ]
   },
   {
    "name": "grp_safety",
    "label": "Worker Safety",
    "relevant": "",
    "fields": [
     {
      "name": "ppe_worn",
      "type": "select_one",
      "label": "Everyone wears appropriate PPE",
      "list": "yes_no"
     },
     {
      "name": "emergency_aware",
      "type": "select_one",
      "label": "Workers are aware of emergency procedures",
      "list": "yes_no"
     },
     {
      "name": "tools_ok",
      "type": "select_one",
      "label": "Tools in good condition",
      "list": "yes_no"
     },
     {
      "name": "vehicles_ok",
      "type": "select_one",
      "label": "Vehicles/equipment inspected",
      "list": "yes_no"
     }
    ]
   },
   {
    "name": "grp_ppe",
    "label": "PPE (Personal Protective Equipment)",
    "relevant": "",
    "fields": [
     {
      "name": "ppe_in_use",
      "type": "select_multiple",
      "label": "PPE in use",
      "list": "ppe"
     },
     {
      "name": "ppe_photo",
      "type": "image",
      "label": "PPE photo"
     }
    ]
   },
   {
    "name": "grp_firstaid",
    "label": "First Aid",
    "relevant": "",
    "fields": [
     {
      "name": "fa_kit",
      "type": "select_one",
      "label": "First-aid kit available",
      "list": "yes_no"
     },
     {
      "name": "fa_complete",
      "type": "select_one",
      "label": "Kit complete",
      "list": "yes_no"
     },
     {
      "name": "fa_expiry",
      "type": "select_one",
      "label": "Supplies within expiry date",
      "list": "yes_no"
     },
     {
      "name": "fa_training",
      "type": "select_one",
      "label": "Team knows how to use the kit",
      "list": "yes_no"
     }
    ]
   },
   {
    "name": "grp_hazards",
    "label": "Identified Hazards",
    "relevant": "",
    "fields": [
     {
      "name": "hazards",
      "type": "select_multiple",
      "label": "Hazards identified on site",
      "list": "hazards"
     },
     {
      "name": "hazard_other",
      "type": "text",
      "label": "Specify other hazard",
      "relevant": "selected(${hazards}, 'other')"
     },
     {
      "name": "hazard_photo",
      "type": "image",
      "label": "Hazard photo",
      "relevant": "not(selected(${hazards}, 'none')) and ${hazards} != ''"
     }
    ]
   },
   {
    "name": "grp_result",
    "label": "Overall Risk and Actions",
    "relevant": "",
    "fields": [
     {
      "name": "issues_count",
      "type": "calculate",
      "label": "Checks answered No"
     },
     {
      "name": "risk_level",
      "type": "select_one",
      "label": "Overall Risk Level",
      "list": "risk"
     },
     {
      "name": "non_conformity",
      "type": "select_one",
      "label": "Non-conformities: is there any issue?",
      "list": "yes_no"
     },
     {
      "name": "nc_description",
      "type": "text",
      "label": "Describe the non-conformity",
      "relevant": "${non_conformity}='yes'"
     },
     {
      "name": "nc_photo",
      "type": "image",
      "label": "Non-conformity photo",
      "relevant": "${non_conformity}='yes'"
     },
     {
      "name": "immediate_action",
      "type": "select_one",
      "label": "Are any immediate actions required?",
      "list": "yes_no"
     },
     {
      "name": "action_description",
      "type": "text",
      "label": "Action required",
      "relevant": "${immediate_action}='yes'"
     },
     {
      "name": "action_responsible",
      "type": "text",
      "label": "Responsible person",
      "relevant": "${immediate_action}='yes'"
     },
     {
      "name": "action_deadline",
      "type": "date",
      "label": "Deadline",
      "relevant": "${immediate_action}='yes'"
     },
     {
      "name": "observations",
      "type": "text",
      "label": "Observations"
     }
    ]
   },
   {
    "name": "grp_new",
    "label": "Operators training and Checklist",
    "relevant": "",
    "fields": [
     {
      "name": "equipment_operators",
      "type": "select_one",
      "label": "Are the equipment operators trained?",
      "list": "yes_no"
     },
     {
      "name": "checklist_made",
      "type": "select_one",
      "label": "Was a checklist made?",
      "list": "yes_no"
     },
     {
      "name": "loading_hse",
      "type": "select_one",
      "label": "Is the loading being accompanied by HSE?",
      "list": "yes_no"
     },
     {
      "name": "operators_photo",
      "type": "image",
      "label": "Optional Photo"
     }
    ]
   },
   {
    "name": "grp_env_risk",
    "label": "Environmental Risk Control",
    "relevant": "",
    "fields": [
     {
      "name": "waste_segregation",
      "type": "select_one",
      "label": "Are waste properly segregated?",
      "list": "yes_no"
     },
     {
      "name": "equipment_supply",
      "type": "select_one",
      "label": "Correct equipment supply?",
      "list": "yes_no"
     },
     {
      "name": "chemical_soil",
      "type": "select_one",
      "label": "Any chemical spillage on the soil?",
      "list": "yes_no"
     },
     {
      "name": "envrisk_photo",
      "type": "image",
      "label": "Environmental Photo"
     }
    ]
   },
   {
    "name": "grp_sign",
    "label": "Sign-off",
    "relevant": "",
    "fields": [
     {
      "name": "inspector",
      "type": "text",
      "label": "Inspector"
     },
     {
      "name": "inspector_signature",
      "type": "image",
      "label": "Inspector signature"
     },
     {
      "name": "area_supervisor",
      "type": "text",
      "label": "Area Supervisor"
     },
     {
      "name": "supervisor_signature",
      "type": "image",
      "label": "Area Supervisor signature"
     }
    ]
   }
  ],
  "choices": {
   "technician": {
    "Anelarda Vicente": "Anelarda Vicente",
    "Elisângela Rassul": "Elisângela Rassul",
    "Félix Zacarias Chaúque": "Félix Zacarias Chaúque"
   },
   "activity": {
    "Tree Transplanting": "Tree Transplanting",
    "seed_collection": "Seed Collection",
    "fauna": "Fauna"
   },
   "yes_no": {
    "yes": "Yes",
    "no": "No"
   },
   "ppe": {
    "helmet": "Helmet",
    "gloves": "Gloves",
    "hi_vis_vest": "High-visibility vest",
    "hearing": "Hearing protection",
    "respiratory": "Respiratory protection",
    "fall_harness": "Fall-arrest harness",
    "none": "None"
   },
   "hazards": {
    "falls_height": "Falls / working at height",
    "dangerous_tools": "Dangerous tools",
    "wild_animals": "Wild animals",
    "bites": "Insect / snake bites",
    "moving_vehicles": "Moving vehicles",
    "dust_chemicals": "Dust / chemicals",
    "high_noise": "High noise levels",
    "other": "Other",
    "none": "None identified"
   },
   "risk": {
    "low": "Low (work may continue)",
    "medium": "Medium (improvements required)",
    "high": "High (immediate action required)",
    "critical": "Critical (stop the activity)"
   }
  }
 },
 "rboh": {
  "title": "RBOH Nursery Clearing and Topsoil",
  "groups": [
   {
    "name": "grp_header",
    "label": "Record details",
    "relevant": "",
    "fields": [
     {
      "name": "record_type",
      "type": "select_one",
      "label": "Type of record",
      "list": "record_type"
     },
     {
      "name": "record_date",
      "type": "date",
      "label": "Date"
     },
     {
      "name": "recorded_by",
      "type": "text",
      "label": "Name of the person recording"
     },
     {
      "name": "recorder_role",
      "type": "text",
      "label": "Role / company"
     },
     {
      "name": "approved_footprint",
      "type": "decimal",
      "label": "Approved nursery footprint (m²)",
      "relevant": "${record_type}='pre_start' or ${record_type}='end'"
     }
    ]
   },
   {
    "name": "grp_location",
    "label": "Location",
    "relevant": "",
    "fields": [
     {
      "name": "location",
      "type": "geopoint",
      "label": "Location (GPS)"
     },
     {
      "name": "project",
      "type": "calculate",
      "label": "project"
     },
     {
      "name": "record_type_label",
      "type": "calculate",
      "label": "record_type_label"
     }
    ]
   },
   {
    "name": "grp_pre",
    "label": "A. Pre-start inspection (before any clearing)",
    "relevant": "${record_type}='pre_start'",
    "fields": [
     {
      "name": "pre_fence",
      "type": "select_one",
      "label": "Fence runs all the way round the approved footprint, no gaps, at least 2.5 m high with shade cloth",
      "list": "yna"
     },
     {
      "name": "pre_fence_note",
      "type": "text",
      "label": "Explain what is wrong and the action needed",
      "relevant": "${pre_fence}='no'"
     },
     {
      "name": "pre_fence_pos",
      "type": "select_one",
      "label": "Fence position matches the approved footprint on the plan (pegs or GPS checked)",
      "list": "yna"
     },
     {
      "name": "pre_fence_pos_note",
      "type": "text",
      "label": "Explain what is wrong and the action needed",
      "relevant": "${pre_fence_pos}='no'"
     },
     {
      "name": "pre_nogo",
      "type": "select_one",
      "label": "No-go areas are marked with signs",
      "list": "yna"
     },
     {
      "name": "pre_nogo_note",
      "type": "text",
      "label": "Explain what is wrong and the action needed",
      "relevant": "${pre_nogo}='no'"
     },
     {
      "name": "pre_trees",
      "type": "select_one",
      "label": "Trees marked for retention in and next to the footprint are identifiable (tagged or marked) and protected. Any specimen trees are fenced to the drip line.",
      "list": "yna"
     },
     {
      "name": "pre_trees_note",
      "type": "text",
      "label": "Explain what is wrong and the action needed",
      "relevant": "${pre_trees}='no'"
     },
     {
      "name": "pre_buffer",
      "type": "select_one",
      "label": "20 m watercourse buffer marked (N/A if no watercourse nearby)",
      "list": "yna"
     },
     {
      "name": "pre_buffer_note",
      "type": "text",
      "label": "Explain what is wrong and the action needed",
      "relevant": "${pre_buffer}='no'"
     },
     {
      "name": "pre_fauna",
      "type": "select_one",
      "label": "Area walked for nests, burrows and animals: none, or ecologist informed",
      "list": "yna"
     },
     {
      "name": "pre_fauna_note",
      "type": "text",
      "label": "Explain what is wrong and the action needed",
      "relevant": "${pre_fauna}='no'"
     },
     {
      "name": "pre_heritage",
      "type": "select_one",
      "label": "No signs of graves, heritage items or protected plants in the footprint",
      "list": "yna"
     },
     {
      "name": "pre_heritage_note",
      "type": "text",
      "label": "Explain what is wrong and the action needed",
      "relevant": "${pre_heritage}='no'"
     },
     {
      "name": "pre_access",
      "type": "select_one",
      "label": "Access routes marked, machines kept to those routes",
      "list": "yna"
     },
     {
      "name": "pre_access_note",
      "type": "text",
      "label": "Explain what is wrong and the action needed",
      "relevant": "${pre_access}='no'"
     },
     {
      "name": "pre_photo1",
      "type": "image",
      "label": "Photo – fence / footprint"
     },
     {
      "name": "pre_photo2",
      "type": "image",
      "label": "Photo – no-go area / tagged trees"
     },
     {
      "name": "pre_released",
      "type": "select_one",
      "label": "RELEASED FOR CLEARING by IPP/KGR Sustainability or qualified person",
      "list": "yn"
     },
     {
      "name": "pre_released_by",
      "type": "text",
      "label": "Released by (name and role)",
      "relevant": "${pre_released}='yes'"
     },
     {
      "name": "pre_released_date",
      "type": "date",
      "label": "Release date",
      "relevant": "${pre_released}='yes'"
     },
     {
      "name": "pre_signature",
      "type": "image",
      "label": "Signature",
      "relevant": "${pre_released}='yes'"
     },
     {
      "name": "pre_notes",
      "type": "text",
      "label": "Notes"
     }
    ]
   },
   {
    "name": "grp_daily",
    "label": "Daily clearing",
    "relevant": "${record_type}='daily'",
    "fields": [
     {
      "name": "d_area",
      "type": "decimal",
      "label": "Area cleared today (m²)"
     },
     {
      "name": "d_trees",
      "type": "select_one",
      "label": "Trees cleared",
      "list": "yn"
     },
     {
      "name": "d_shrubs",
      "type": "select_one",
      "label": "Shrubs cleared",
      "list": "yn"
     },
     {
      "name": "d_grass",
      "type": "select_one",
      "label": "Grass cleared",
      "list": "yn"
     },
     {
      "name": "d_photo_before",
      "type": "image",
      "label": "Photo before clearing"
     },
     {
      "name": "d_photo_after",
      "type": "image",
      "label": "Photo after clearing"
     },
     {
      "name": "d_tagged_ok",
      "type": "select_one",
      "label": "Tagged trees checked and undamaged",
      "list": "yn"
     },
     {
      "name": "d_fence_ok",
      "type": "select_one",
      "label": "Fencing and no-go markers checked",
      "list": "yn"
     },
     {
      "name": "d_dust",
      "type": "select_one",
      "label": "Dust suppression done",
      "list": "dust"
     },
     {
      "name": "d_fuel",
      "type": "decimal",
      "label": "Fuel delivered to site (litres)"
     },
     {
      "name": "d_machines",
      "type": "text",
      "label": "Machines and routes used"
     },
     {
      "name": "d_notes",
      "type": "text",
      "label": "Notes"
     }
    ]
   },
   {
    "name": "grp_pile",
    "label": "Topsoil pile – new pile",
    "relevant": "${record_type}='pile'",
    "fields": [
     {
      "name": "p_id",
      "type": "select_one",
      "label": "Pile ID",
      "list": "pile"
     },
     {
      "name": "p_type",
      "type": "select_one",
      "label": "Type",
      "list": "soil_type"
     },
     {
      "name": "p_volume",
      "type": "decimal",
      "label": "Volume stripped (m³)"
     },
     {
      "name": "p_20m",
      "type": "select_one",
      "label": "More than 20 m from a watercourse",
      "list": "yn"
     },
     {
      "name": "p_sandbags",
      "type": "select_one",
      "label": "Sandbags round the base and hessian cover in place",
      "list": "yn"
     },
     {
      "name": "p_end_use",
      "type": "select_one",
      "label": "Intended end use",
      "list": "end_use"
     },
     {
      "name": "p_must_move",
      "type": "select_one",
      "label": "Does the pile have to move?",
      "list": "yn"
     },
     {
      "name": "p_new_location",
      "type": "text",
      "label": "Planned new location",
      "relevant": "${p_must_move}='yes'"
     },
     {
      "name": "p_photo",
      "type": "image",
      "label": "Photo of the pile"
     },
     {
      "name": "p_notes",
      "type": "text",
      "label": "Notes"
     }
    ]
   },
   {
    "name": "grp_check",
    "label": "Topsoil check",
    "relevant": "${record_type}='check'",
    "fields": [
     {
      "name": "c_pile",
      "type": "select_one",
      "label": "Pile ID",
      "list": "pile"
     },
     {
      "name": "c_type",
      "type": "select_one",
      "label": "Check type",
      "list": "check_type"
     },
     {
      "name": "c_condition",
      "type": "select_one",
      "label": "Overall condition",
      "list": "condition"
     },
     {
      "name": "c_erosion",
      "type": "select_one",
      "label": "Erosion",
      "list": "erosion"
     },
     {
      "name": "c_contam",
      "type": "select_one",
      "label": "Contamination (fuel, waste, traffic)",
      "list": "contam"
     },
     {
      "name": "c_cover",
      "type": "select_one",
      "label": "Sandbags and cover in place",
      "list": "yn"
     },
     {
      "name": "c_weeds",
      "type": "select_one",
      "label": "Weeds",
      "list": "weeds"
     },
     {
      "name": "c_watered",
      "type": "select_one",
      "label": "Watered",
      "list": "water"
     },
     {
      "name": "c_volume",
      "type": "decimal",
      "label": "Volume re-measured (m³)",
      "relevant": "${c_type}='monthly'"
     },
     {
      "name": "c_gps_ok",
      "type": "select_one",
      "label": "GPS location checked (pile still in its recorded place)",
      "list": "yn",
      "relevant": "${c_type}='monthly'"
     },
     {
      "name": "c_moved",
      "type": "select_one",
      "label": "Has topsoil been moved, used or removed from this pile since the last check?",
      "list": "yn"
     },
     {
      "name": "c_approval",
      "type": "select_one",
      "label": "Written approval from IPP/KGR Sustainability?",
      "list": "yn",
      "relevant": "${c_moved}='yes'"
     },
     {
      "name": "c_approval_doc",
      "type": "image",
      "label": "Photo of the written approval",
      "relevant": "${c_approval}='yes'"
     },
     {
      "name": "c_photo",
      "type": "image",
      "label": "Photo of the pile"
     },
     {
      "name": "c_problem",
      "type": "calculate",
      "label": "c_problem"
     },
     {
      "name": "c_action",
      "type": "text",
      "label": "Action needed"
     },
     {
      "name": "c_notes",
      "type": "text",
      "label": "Notes"
     }
    ]
   },
   {
    "name": "grp_month",
    "label": "Monthly site check",
    "relevant": "${record_type}='monthly'",
    "fields": [
     {
      "name": "m_month",
      "type": "select_one",
      "label": "Month",
      "list": "month"
     },
     {
      "name": "m_water",
      "type": "decimal",
      "label": "Water used for dust control and topsoil piles (litres)"
     },
     {
      "name": "m_water_source",
      "type": "text",
      "label": "Water source"
     },
     {
      "name": "m_veg_waste",
      "type": "decimal",
      "label": "Vegetation waste removed from site (m³)"
     },
     {
      "name": "m_notes",
      "type": "text",
      "label": "Notes"
     }
    ]
   },
   {
    "name": "grp_inc",
    "label": "Incident",
    "relevant": "${record_type}='incident'",
    "fields": [
     {
      "name": "i_time",
      "type": "time",
      "label": "Time of incident"
     },
     {
      "name": "i_type",
      "type": "select_one",
      "label": "Type",
      "list": "incident_type"
     },
     {
      "name": "i_severity",
      "type": "select_one",
      "label": "Severity",
      "list": "severity"
     },
     {
      "name": "i_tree_species",
      "type": "text",
      "label": "Tree species",
      "relevant": "${i_type}='tree'"
     },
     {
      "name": "i_tree_dbh",
      "type": "decimal",
      "label": "Tree size – DBH (cm)",
      "relevant": "${i_type}='tree'"
     },
     {
      "name": "i_tree_damage",
      "type": "select_one",
      "label": "Damaged or removed?",
      "list": "tree_damage",
      "relevant": "${i_type}='tree'"
     },
     {
      "name": "i_out_what",
      "type": "text",
      "label": "What was cleared outside the footprint",
      "relevant": "${i_type}='outside'"
     },
     {
      "name": "i_out_area",
      "type": "decimal",
      "label": "Approximate area cleared outside the footprint (m²)",
      "relevant": "${i_type}='outside'"
     },
     {
      "name": "i_out_where",
      "type": "text",
      "label": "Where (description)",
      "relevant": "${i_type}='outside'"
     },
     {
      "name": "i_wl_species",
      "type": "text",
      "label": "Animal species",
      "relevant": "${i_type}='wildlife'"
     },
     {
      "name": "i_wl_type",
      "type": "select_one",
      "label": "Wildlife incident type",
      "list": "wildlife_type",
      "relevant": "${i_type}='wildlife'"
     },
     {
      "name": "i_spill_type",
      "type": "select_one",
      "label": "Spill type",
      "list": "spill_type",
      "relevant": "${i_type}='spill'"
     },
     {
      "name": "i_spill_product",
      "type": "text",
      "label": "Product spilled",
      "relevant": "${i_type}='spill'"
     },
     {
      "name": "i_spill_volume",
      "type": "decimal",
      "label": "Volume spilled (litres)",
      "relevant": "${i_type}='spill'"
     },
     {
      "name": "i_spill_cleanup",
      "type": "text",
      "label": "Clean-up action",
      "relevant": "${i_type}='spill'"
     },
     {
      "name": "i_her_stopped",
      "type": "select_one",
      "label": "Work stopped",
      "list": "yn",
      "relevant": "${i_type}='heritage'"
     },
     {
      "name": "i_her_buffer",
      "type": "select_one",
      "label": "50 m buffer put in place",
      "list": "yn",
      "relevant": "${i_type}='heritage'"
     },
     {
      "name": "i_her_drc",
      "type": "select_one",
      "label": "DRC notified",
      "list": "yn",
      "relevant": "${i_type}='heritage'"
     },
     {
      "name": "i_her_drc_when",
      "type": "dateTime",
      "label": "Date and time DRC notified",
      "relevant": "${i_her_drc}='yes'"
     },
     {
      "name": "i_other_type",
      "type": "text",
      "label": "Describe the type of incident",
      "relevant": "${i_type}='other'"
     },
     {
      "name": "i_what",
      "type": "text",
      "label": "What happened"
     },
     {
      "name": "i_action",
      "type": "text",
      "label": "Action taken"
     },
     {
      "name": "i_photo1",
      "type": "image",
      "label": "Photo 1"
     },
     {
      "name": "i_photo2",
      "type": "image",
      "label": "Photo 2"
     },
     {
      "name": "i_photo3",
      "type": "image",
      "label": "Photo 3"
     },
     {
      "name": "i_reported",
      "type": "select_one",
      "label": "Reported to IPP/KGR Sustainability",
      "list": "yn"
     },
     {
      "name": "i_reported_when",
      "type": "dateTime",
      "label": "Date and time reported",
      "relevant": "${i_reported}='yes'"
     },
     {
      "name": "i_hours_to_report",
      "type": "calculate",
      "label": "i_hours_to_report"
     }
    ]
   },
   {
    "name": "grp_end",
    "label": "B. End of clearing",
    "relevant": "${record_type}='end'",
    "fields": [
     {
      "name": "e_area",
      "type": "decimal",
      "label": "Total area cleared (m²)"
     },
     {
      "name": "e_within",
      "type": "calculate",
      "label": "e_within"
     },
     {
      "name": "e_trees",
      "type": "select_one",
      "label": "Any trees cleared (from daily records)",
      "list": "yn"
     },
     {
      "name": "e_topsoil",
      "type": "decimal",
      "label": "Total topsoil stripped (m³)"
     },
     {
      "name": "e_piles",
      "type": "integer",
      "label": "Number of topsoil piles recorded"
     },
     {
      "name": "e_piles_ok",
      "type": "select_one",
      "label": "Every topsoil pile has GPS location, volume and is more than 20 m from a watercourse",
      "list": "yn"
     },
     {
      "name": "e_mulch",
      "type": "select_one",
      "label": "Chipped plant material kept in its own heap, separate from topsoil",
      "list": "yn"
     },
     {
      "name": "e_photo1",
      "type": "image",
      "label": "Final photo of cleared area 1"
     },
     {
      "name": "e_photo2",
      "type": "image",
      "label": "Final photo of cleared area 2"
     },
     {
      "name": "e_photo3",
      "type": "image",
      "label": "Final photo of cleared area 3"
     },
     {
      "name": "e_confirmed",
      "type": "select_one",
      "label": "IPP/KGR Sustainability confirms clearing stayed inside the footprint",
      "list": "yn"
     },
     {
      "name": "e_confirmed_by",
      "type": "text",
      "label": "Confirmed by (name and role)",
      "relevant": "${e_confirmed}='yes'"
     },
     {
      "name": "e_signature",
      "type": "image",
      "label": "Signature",
      "relevant": "${e_confirmed}='yes'"
     },
     {
      "name": "e_notes",
      "type": "text",
      "label": "Notes"
     }
    ]
   }
  ],
  "choices": {
   "record_type": {
    "pre_start": "A. Pre-start inspection",
    "daily": "Daily clearing",
    "pile": "Topsoil pile (new pile)",
    "check": "Topsoil check (weekly / after rain / monthly)",
    "monthly": "Monthly site check",
    "incident": "Incident",
    "end": "B. End of clearing"
   },
   "yn": {
    "yes": "Yes",
    "no": "No"
   },
   "yna": {
    "yes": "Yes",
    "no": "No",
    "na": "N/A"
   },
   "dust": {
    "yes": "Yes",
    "no": "No",
    "not_needed": "Not needed"
   },
   "pile": {
    "P1": "P1",
    "P2": "P2",
    "P3": "P3",
    "P4": "P4",
    "P5": "P5",
    "P6": "P6",
    "P7": "P7",
    "P8": "P8",
    "P9": "P9",
    "P10": "P10"
   },
   "soil_type": {
    "topsoil": "Topsoil",
    "subsoil": "Subsoil"
   },
   "end_use": {
    "tbd": "To be decided",
    "building_zone": "Reuse in Building Zone",
    "rehab": "Rehabilitation cover",
    "other": "Other (see notes)"
   },
   "check_type": {
    "weekly": "Weekly",
    "after_rain": "After rain",
    "monthly": "Monthly"
   },
   "condition": {
    "good": "Good",
    "fair": "Fair",
    "poor": "Poor"
   },
   "erosion": {
    "none": "None",
    "minor": "Minor",
    "serious": "Serious"
   },
   "contam": {
    "none": "None",
    "suspected": "Suspected",
    "yes": "Yes"
   },
   "weeds": {
    "none_seen": "None seen",
    "removed": "Removed",
    "not_removed": "Not removed"
   },
   "water": {
    "yes": "Yes",
    "no": "No",
    "not_needed": "Not needed"
   },
   "month": {
    "nov_2026": "Nov 2026",
    "dec_2026": "Dec 2026",
    "jan_2027": "Jan 2027",
    "feb_2027": "Feb 2027",
    "mar_2027": "Mar 2027",
    "apr_2027": "Apr 2027",
    "may_2027": "May 2027",
    "jun_2027": "Jun 2027",
    "jul_2027": "Jul 2027",
    "aug_2027": "Aug 2027",
    "sep_2027": "Sep 2027",
    "oct_2027": "Oct 2027",
    "nov_2027": "Nov 2027",
    "dec_2027": "Dec 2027"
   },
   "incident_type": {
    "tree": "Tagged tree damaged or removed",
    "outside": "Clearing outside footprint",
    "wildlife": "Wildlife incident",
    "spill": "Fuel or chemical spill",
    "heritage": "Heritage find",
    "other": "Other"
   },
   "severity": {
    "critical": "Critical",
    "other": "Other"
   },
   "tree_damage": {
    "damaged": "Damaged",
    "removed": "Removed"
   },
   "wildlife_type": {
    "injured": "Animal injured or killed",
    "nest": "Active nest / burrow disturbed",
    "dangerous": "Dangerous animal in work area",
    "sighting": "Sighting needing a response",
    "other": "Other"
   },
   "spill_type": {
    "fuel": "Fuel",
    "oil": "Oil / lubricant",
    "chemical": "Other chemical"
   }
  }
 },
 "vehicle": {
  "title": "Vehicle Inspection – Node A",
  "groups": [
   {
    "name": "grp_header",
    "label": "General information",
    "relevant": "",
    "fields": [
     {
      "name": "ref_no",
      "type": "text",
      "label": "Reference number (REF ___/KOSMOZ/2026)"
     },
     {
      "name": "ref_full",
      "type": "calculate",
      "label": "ref_full"
     },
     {
      "name": "phase",
      "type": "text",
      "label": "Phase"
     },
     {
      "name": "vehicle_type",
      "type": "select_one",
      "label": "Vehicle to be inspected",
      "list": "vehicle_type"
     },
     {
      "name": "insp_date",
      "type": "date",
      "label": "Date"
     }
    ]
   },
   {
    "name": "grp_items",
    "label": "Inspection items",
    "relevant": "",
    "fields": [
     {
      "name": "it_chocks",
      "type": "select_one",
      "label": "1. Wheel chocks",
      "list": "cnc"
     },
     {
      "name": "it_reflective",
      "type": "select_one",
      "label": "2. Reflective tape",
      "list": "cnc"
     },
     {
      "name": "it_speedometer",
      "type": "select_one",
      "label": "3. Speedometer",
      "list": "cnc"
     },
     {
      "name": "it_int_lights",
      "type": "select_one",
      "label": "4. Interior lights",
      "list": "cnc"
     },
     {
      "name": "it_brake_lights",
      "type": "select_one",
      "label": "5. Brake, reverse, and tail lights",
      "list": "cnc"
     },
     {
      "name": "it_turn_signals",
      "type": "select_one",
      "label": "6. Turn signals",
      "list": "cnc"
     },
     {
      "name": "it_seatbelts",
      "type": "select_one",
      "label": "7. Seatbelts",
      "list": "cnc"
     },
     {
      "name": "it_seats",
      "type": "select_one",
      "label": "8. Seats in good condition",
      "list": "cnc"
     },
     {
      "name": "it_windows",
      "type": "select_one",
      "label": "9. Windows in good condition",
      "list": "cnc"
     },
     {
      "name": "it_win_latches",
      "type": "select_one",
      "label": "10. Window latches",
      "list": "cnc"
     },
     {
      "name": "it_doors",
      "type": "select_one",
      "label": "11. Doors in good condition",
      "list": "cnc"
     },
     {
      "name": "it_pedals",
      "type": "select_one",
      "label": "12. Pedals (accelerator, brake, clutch)",
      "list": "cnc"
     },
     {
      "name": "it_rearview",
      "type": "select_one",
      "label": "13. Rearview mirror",
      "list": "cnc"
     },
     {
      "name": "it_side_mirrors",
      "type": "select_one",
      "label": "14. Side mirrors",
      "list": "cnc"
     },
     {
      "name": "it_steering",
      "type": "select_one",
      "label": "15. Steering wheel condition",
      "list": "cnc"
     },
     {
      "name": "it_tires",
      "type": "select_one",
      "label": "16. Tire condition",
      "list": "cnc"
     },
     {
      "name": "it_extinguisher",
      "type": "select_one",
      "label": "17. Fire extinguisher",
      "list": "cnc"
     },
     {
      "name": "it_radiator",
      "type": "select_one",
      "label": "18. Radiator water level",
      "list": "cnc"
     },
     {
      "name": "it_brake_fluid",
      "type": "select_one",
      "label": "19. Brake fluid level",
      "list": "cnc"
     },
     {
      "name": "it_engine_oil",
      "type": "select_one",
      "label": "20. Engine oil level",
      "list": "cnc"
     }
    ]
   },
   {
    "name": "grp_result",
    "label": "Result",
    "relevant": "",
    "fields": [
     {
      "name": "n_c",
      "type": "calculate",
      "label": "n_c"
     },
     {
      "name": "n_nc",
      "type": "calculate",
      "label": "n_nc"
     },
     {
      "name": "n_na",
      "type": "calculate",
      "label": "n_na"
     },
     {
      "name": "compliance_pct",
      "type": "calculate",
      "label": "compliance_pct"
     },
     {
      "name": "result",
      "type": "select_one",
      "label": "result",
      "list": "result"
     }
    ]
   },
   {
    "name": "grp_sign",
    "label": "Inspected by",
    "relevant": "",
    "fields": [
     {
      "name": "inspector",
      "type": "text",
      "label": "Vehicle inspected by (name)"
     },
     {
      "name": "inspector_sig",
      "type": "image",
      "label": "Signature"
     },
     {
      "name": "sign_date",
      "type": "date",
      "label": "Date"
     }
    ]
   }
  ],
  "choices": {
   "vehicle_type": {
    "minibus": "Mini-bus",
    "bus": "Bus",
    "other": "Others"
   },
   "cnc": {
    "c": "C – Compliant",
    "nc": "N/C – Not compliant",
    "na": "N/A"
   },
   "result": {
    "approved": "Approved",
    "not_approved": "Not approved – fix before use"
   }
  }
 },
 "sr02": {
  "title": "SR-02 Vehicle, Fuel & Mobility Register – Node A",
  "groups": [
   {
    "name": "grp_header",
    "label": "General information",
    "relevant": "",
    "fields": [
     {
      "name": "ref_no",
      "type": "text",
      "label": "Reference number (REF ___/KOSMOZ/2026)"
     },
     {
      "name": "ref_full",
      "type": "calculate",
      "label": "ref_full"
     },
     {
      "name": "phase",
      "type": "text",
      "label": "Phase"
     },
     {
      "name": "work_package",
      "type": "text",
      "label": "Work package"
     },
     {
      "name": "project_loc",
      "type": "text",
      "label": "Project / location"
     },
     {
      "name": "rec_date",
      "type": "date",
      "label": "Date"
     },
     {
      "name": "observer",
      "type": "text",
      "label": "Observer / author"
     }
    ]
   },
   {
    "name": "grp_vehicle",
    "label": "Vehicle details",
    "relevant": "",
    "fields": [
     {
      "name": "vehicle_id",
      "type": "text",
      "label": "Vehicle ID / code"
     },
     {
      "name": "vehicle_model",
      "type": "text",
      "label": "Type / model"
     },
     {
      "name": "plate",
      "type": "text",
      "label": "License plate"
     },
     {
      "name": "driver",
      "type": "text",
      "label": "Assigned driver"
     },
     {
      "name": "purpose",
      "type": "text",
      "label": "Purpose of use"
     }
    ]
   },
   {
    "name": "grp_fuel",
    "label": "Fuel & energy use",
    "relevant": "",
    "fields": [
     {
      "name": "fuel_type",
      "type": "select_one",
      "label": "Fuel type",
      "list": "fuel_type"
     },
     {
      "name": "fuel_qty",
      "type": "decimal",
      "label": "Fuel quantity (litres / kWh)"
     },
     {
      "name": "fuel_unit",
      "type": "calculate",
      "label": "fuel_unit"
     },
     {
      "name": "fuel_source",
      "type": "text",
      "label": "Fuel source (supplier, station)"
     },
     {
      "name": "cost",
      "type": "decimal",
      "label": "Cost (local currency)"
     },
     {
      "name": "refuel_datetime",
      "type": "dateTime",
      "label": "Refuelling date / time"
     }
    ]
   },
   {
    "name": "grp_trip",
    "label": "Mobility record",
    "relevant": "",
    "fields": [
     {
      "name": "departure",
      "type": "text",
      "label": "Departure point"
     },
     {
      "name": "destination",
      "type": "text",
      "label": "Destination"
     },
     {
      "name": "distance_km",
      "type": "decimal",
      "label": "Distance travelled (km)"
     },
     {
      "name": "duration_h",
      "type": "decimal",
      "label": "Duration (hours)"
     },
     {
      "name": "duration_min",
      "type": "calculate",
      "label": "duration_min"
     },
     {
      "name": "avg_speed",
      "type": "calculate",
      "label": "avg_speed"
     },
     {
      "name": "cost_per_km",
      "type": "calculate",
      "label": "cost_per_km"
     },
     {
      "name": "cargo",
      "type": "text",
      "label": "Cargo / passengers"
     }
    ]
   },
   {
    "name": "grp_ind",
    "label": "Sustainability indicators",
    "relevant": "",
    "fields": [
     {
      "name": "fuel_eff",
      "type": "decimal",
      "label": "Fuel efficiency (km/l or km/kWh)"
     },
     {
      "name": "co2_kg",
      "type": "decimal",
      "label": "Emissions estimate (CO₂ kg)"
     },
     {
      "name": "alt_mobility",
      "type": "select_multiple",
      "label": "Alternative mobility used",
      "list": "alt_mob"
     },
     {
      "name": "optim_notes",
      "type": "text",
      "label": "Notes on efficiency / optimization"
     }
    ]
   },
   {
    "name": "grp_verif",
    "label": "Verification / approval",
    "relevant": "",
    "fields": [
     {
      "name": "verif_status",
      "type": "select_one",
      "label": "Status",
      "list": "cnc"
     },
     {
      "name": "verifier",
      "type": "text",
      "label": "Verification / approval"
     },
     {
      "name": "verif_date",
      "type": "date",
      "label": "Date"
     }
    ]
   }
  ],
  "choices": {
   "fuel_type": {
    "diesel": "Diesel",
    "petrol": "Petrol",
    "biofuel": "Biofuel",
    "electric": "Electric"
   },
   "alt_mob": {
    "none": "None",
    "carpool": "Carpool",
    "bicycle": "Bicycle",
    "public_transport": "Public transport",
    "walking": "Walking",
    "other": "Other"
   },
   "cnc": {
    "c": "C – Compliant",
    "nc": "N/C – Not compliant",
    "na": "N/A"
   }
  }
 },
 "sr03": {
  "title": "SR-03 Equipment & Energy Register – Node A",
  "groups": [
   {
    "name": "grp_header",
    "label": "General information",
    "relevant": "",
    "fields": [
     {
      "name": "ref_no",
      "type": "text",
      "label": "Reference number (REF ___/KOSMOZ/2026)"
     },
     {
      "name": "ref_full",
      "type": "calculate",
      "label": "ref_full"
     },
     {
      "name": "phase",
      "type": "text",
      "label": "Phase"
     },
     {
      "name": "work_package",
      "type": "text",
      "label": "Work package"
     }
    ]
   },
   {
    "name": "grp_equip",
    "label": "Equipment details",
    "relevant": "",
    "fields": [
     {
      "name": "equip_id",
      "type": "text",
      "label": "Equipment ID / code"
     },
     {
      "name": "equip_model",
      "type": "text",
      "label": "Type / model"
     },
     {
      "name": "serial_no",
      "type": "text",
      "label": "Serial number"
     },
     {
      "name": "operator",
      "type": "text",
      "label": "Assigned operator"
     },
     {
      "name": "purpose",
      "type": "text",
      "label": "Purpose of use"
     }
    ]
   },
   {
    "name": "grp_energy",
    "label": "Energy use record",
    "relevant": "",
    "fields": [
     {
      "name": "energy_source",
      "type": "select_one",
      "label": "Energy source",
      "list": "energy_source"
     },
     {
      "name": "energy_qty",
      "type": "decimal",
      "label": "Energy quantity (kWh / litres)"
     },
     {
      "name": "energy_unit",
      "type": "calculate",
      "label": "energy_unit"
     },
     {
      "name": "cost_per_unit",
      "type": "calculate",
      "label": "cost_per_unit"
     },
     {
      "name": "energy_per_hour",
      "type": "calculate",
      "label": "energy_per_hour"
     },
     {
      "name": "supplier",
      "type": "text",
      "label": "Supplier / source"
     },
     {
      "name": "cost",
      "type": "decimal",
      "label": "Cost (local currency)"
     },
     {
      "name": "use_datetime",
      "type": "dateTime",
      "label": "Date / time of use"
     }
    ]
   },
   {
    "name": "grp_oper",
    "label": "Operational record",
    "relevant": "",
    "fields": [
     {
      "name": "hours_op",
      "type": "decimal",
      "label": "Hours of operation"
     },
     {
      "name": "load_factor",
      "type": "decimal",
      "label": "Load factor (%)"
     },
     {
      "name": "output",
      "type": "text",
      "label": "Output / service delivered"
     },
     {
      "name": "maint_status",
      "type": "select_one",
      "label": "Maintenance status",
      "list": "maint"
     }
    ]
   },
   {
    "name": "grp_ind",
    "label": "Sustainability indicators",
    "relevant": "",
    "fields": [
     {
      "name": "efficiency",
      "type": "decimal",
      "label": "Energy efficiency (output per kWh / litre)"
     },
     {
      "name": "co2_kg",
      "type": "decimal",
      "label": "Emissions estimate (CO₂ kg)"
     },
     {
      "name": "renewable_pct",
      "type": "decimal",
      "label": "Renewable energy contribution (%)"
     },
     {
      "name": "optim_notes",
      "type": "text",
      "label": "Notes on optimization"
     }
    ]
   },
   {
    "name": "grp_verif",
    "label": "Verification / approval",
    "relevant": "",
    "fields": [
     {
      "name": "verif_status",
      "type": "select_one",
      "label": "Status",
      "list": "cnc"
     },
     {
      "name": "verifier",
      "type": "text",
      "label": "Verification / approval"
     },
     {
      "name": "verif_date",
      "type": "date",
      "label": "Date"
     }
    ]
   }
  ],
  "choices": {
   "energy_source": {
    "electricity": "Electricity (grid)",
    "diesel": "Diesel",
    "petrol": "Petrol",
    "solar": "Solar",
    "gas": "Gas (LPG)",
    "other": "Other"
   },
   "maint": {
    "good": "Good / up to date",
    "due": "Maintenance due",
    "under": "Under maintenance",
    "out": "Out of service"
   },
   "cnc": {
    "c": "C – Compliant",
    "nc": "N/C – Not compliant",
    "na": "N/A"
   }
  }
 },
 "envinsp": {
  "title": "Environmental Inspection – Node A",
  "groups": [
   {
    "name": "grp_header",
    "label": "General information",
    "relevant": "",
    "fields": [
     {
      "name": "ref_no",
      "type": "text",
      "label": "Reference number (REF ___/KOSMOZ/2026)"
     },
     {
      "name": "ref_full",
      "type": "calculate",
      "label": "ref_full"
     },
     {
      "name": "programme",
      "type": "text",
      "label": "Programme"
     },
     {
      "name": "project_area",
      "type": "text",
      "label": "Project area"
     },
     {
      "name": "report_date",
      "type": "date",
      "label": "Reporting period"
     }
    ]
   },
   {
    "name": "grp_veg",
    "label": "Loss of vegetation and fauna",
    "relevant": "",
    "fields": [
     {
      "name": "veg_1",
      "type": "select_one",
      "label": "1. Vegetation clearing should be restricted to the proposed development footprints only, with no clearing permitted outside of these areas.",
      "list": "cnc"
     },
     {
      "name": "veg_1_obs",
      "type": "text",
      "label": "1. Obs."
     },
     {
      "name": "veg_2",
      "type": "select_one",
      "label": "2. Site clearance should be preceded by an intensive search and rescue mission by qualified personnel to identify and collect all potential endemic plants and ecologically valuable specimens that can be later used for landscaping the hotel.",
      "list": "cnc"
     },
     {
      "name": "veg_2_obs",
      "type": "text",
      "label": "2. Obs."
     },
     {
      "name": "veg_3",
      "type": "select_one",
      "label": "3. The activities should be guided by an appropriate and approved management plan.",
      "list": "cnc"
     },
     {
      "name": "veg_3_obs",
      "type": "text",
      "label": "3. Obs."
     },
     {
      "name": "veg_4",
      "type": "select_one",
      "label": "4. Areas to be cleared should be clearly demarcated to prevent unnecessary clearing outside of these sites.",
      "list": "cnc"
     },
     {
      "name": "veg_4_obs",
      "type": "text",
      "label": "4. Obs."
     },
     {
      "name": "veg_5",
      "type": "select_one",
      "label": "5. Where possible, bird feeding trees should be retained and used in the landscaping of the hotel property.",
      "list": "cnc"
     },
     {
      "name": "veg_5_obs",
      "type": "text",
      "label": "5. Obs."
     },
     {
      "name": "veg_c",
      "type": "calculate",
      "label": "veg_c"
     },
     {
      "name": "veg_nc",
      "type": "calculate",
      "label": "veg_nc"
     },
     {
      "name": "veg_pct",
      "type": "calculate",
      "label": "veg_pct"
     }
    ]
   },
   {
    "name": "grp_air",
    "label": "Air quality (emission of air pollutants)",
    "relevant": "",
    "fields": [
     {
      "name": "air_1",
      "type": "select_one",
      "label": "6. Determine a maximum speed of 30 km/h for the circulation of vehicles on critical stretches, such as when passing through inhabited areas.",
      "list": "cnc"
     },
     {
      "name": "air_1_obs",
      "type": "text",
      "label": "6. Obs."
     },
     {
      "name": "air_2",
      "type": "select_one",
      "label": "7. Access roads and exposed ground should be regularly wetted in a manner that effectively keeps down the dust.",
      "list": "cnc"
     },
     {
      "name": "air_2_obs",
      "type": "text",
      "label": "7. Obs."
     },
     {
      "name": "air_3",
      "type": "select_one",
      "label": "8. The working area of any excavation or earth moving operation will be sprayed with water immediately before, during and immediately after the operation to keep the entire surface wet.",
      "list": "cnc"
     },
     {
      "name": "air_3_obs",
      "type": "text",
      "label": "8. Obs."
     },
     {
      "name": "air_c",
      "type": "calculate",
      "label": "air_c"
     },
     {
      "name": "air_nc",
      "type": "calculate",
      "label": "air_nc"
     },
     {
      "name": "air_pct",
      "type": "calculate",
      "label": "air_pct"
     }
    ]
   },
   {
    "name": "grp_noise",
    "label": "Noise and vibration",
    "relevant": "",
    "fields": [
     {
      "name": "noise_1",
      "type": "select_one",
      "label": "9. Select and use low noise machinery/equipment whenever possible.",
      "list": "cnc"
     },
     {
      "name": "noise_1_obs",
      "type": "text",
      "label": "9. Obs."
     },
     {
      "name": "noise_2",
      "type": "select_one",
      "label": "10. Minimize the speed of circulation on paths that pass along [inhabited areas].",
      "list": "cnc"
     },
     {
      "name": "noise_2_obs",
      "type": "text",
      "label": "10. Obs."
     },
     {
      "name": "noise_c",
      "type": "calculate",
      "label": "noise_c"
     },
     {
      "name": "noise_nc",
      "type": "calculate",
      "label": "noise_nc"
     },
     {
      "name": "noise_pct",
      "type": "calculate",
      "label": "noise_pct"
     }
    ]
   },
   {
    "name": "grp_soil",
    "label": "Soil quality (exposure, contamination and changes in soil characteristics)",
    "relevant": "",
    "fields": [
     {
      "name": "soil_1",
      "type": "select_one",
      "label": "11. Reduce as far as possible the exposure time of material which could be washed away in the event of rainfall.",
      "list": "cnc"
     },
     {
      "name": "soil_1_obs",
      "type": "text",
      "label": "11. Obs."
     },
     {
      "name": "soil_2",
      "type": "select_one",
      "label": "12. Immediate replacement of the soil removed when digging the trenches.",
      "list": "cnc"
     },
     {
      "name": "soil_2_obs",
      "type": "text",
      "label": "12. Obs."
     },
     {
      "name": "soil_3",
      "type": "select_one",
      "label": "13. Polluting materials such as fuels, lubricants, detergents and others should be handled with special care to avoid spillage.",
      "list": "cnc"
     },
     {
      "name": "soil_3_obs",
      "type": "text",
      "label": "13. Obs."
     },
     {
      "name": "soil_4",
      "type": "select_one",
      "label": "14. Preventive maintenance of all equipment in order to prevent potential spillages.",
      "list": "cnc"
     },
     {
      "name": "soil_4_obs",
      "type": "text",
      "label": "14. Obs."
     },
     {
      "name": "soil_5",
      "type": "select_one",
      "label": "15. Implement the Waste Management Procedure.",
      "list": "cnc"
     },
     {
      "name": "soil_5_obs",
      "type": "text",
      "label": "15. Obs."
     },
     {
      "name": "soil_c",
      "type": "calculate",
      "label": "soil_c"
     },
     {
      "name": "soil_nc",
      "type": "calculate",
      "label": "soil_nc"
     },
     {
      "name": "soil_pct",
      "type": "calculate",
      "label": "soil_pct"
     }
    ]
   },
   {
    "name": "grp_water",
    "label": "Water quality",
    "relevant": "",
    "fields": [
     {
      "name": "water_1",
      "type": "select_one",
      "label": "16. Implement the Chemicals Management Procedure.",
      "list": "cnc"
     },
     {
      "name": "water_1_obs",
      "type": "text",
      "label": "16. Obs."
     },
     {
      "name": "water_2",
      "type": "select_one",
      "label": "17. Implement an Emergency Spill Response Plan (Oil and Acid Spill work instructions).",
      "list": "cnc"
     },
     {
      "name": "water_2_obs",
      "type": "text",
      "label": "17. Obs."
     },
     {
      "name": "water_c",
      "type": "calculate",
      "label": "water_c"
     },
     {
      "name": "water_nc",
      "type": "calculate",
      "label": "water_nc"
     },
     {
      "name": "water_pct",
      "type": "calculate",
      "label": "water_pct"
     }
    ]
   },
   {
    "name": "grp_waste",
    "label": "Solid waste generation",
    "relevant": "",
    "fields": [
     {
      "name": "waste_1",
      "type": "select_one",
      "label": "18. Provision of dust bins or rubbish pits for the wastes produced.",
      "list": "cnc"
     },
     {
      "name": "waste_1_obs",
      "type": "text",
      "label": "18. Obs."
     },
     {
      "name": "waste_2",
      "type": "select_one",
      "label": "19. Segregation of wastes by providing different bins for each type of waste.",
      "list": "cnc"
     },
     {
      "name": "waste_2_obs",
      "type": "text",
      "label": "19. Obs."
     },
     {
      "name": "waste_3",
      "type": "select_one",
      "label": "20. Identification of a dumping site within the project area for the various types of wastes.",
      "list": "cnc"
     },
     {
      "name": "waste_3_obs",
      "type": "text",
      "label": "20. Obs."
     },
     {
      "name": "waste_4",
      "type": "select_one",
      "label": "21. Disposing of wastes at the designated places regularly.",
      "list": "cnc"
     },
     {
      "name": "waste_4_obs",
      "type": "text",
      "label": "21. Obs."
     },
     {
      "name": "waste_c",
      "type": "calculate",
      "label": "waste_c"
     },
     {
      "name": "waste_nc",
      "type": "calculate",
      "label": "waste_nc"
     },
     {
      "name": "waste_pct",
      "type": "calculate",
      "label": "waste_pct"
     }
    ]
   },
   {
    "name": "grp_sanit",
    "label": "Poor sanitation",
    "relevant": "",
    "fields": [
     {
      "name": "sanit_1",
      "type": "select_one",
      "label": "22. Ensure that there is a sufficient complement of toilets available.",
      "list": "cnc"
     },
     {
      "name": "sanit_1_obs",
      "type": "text",
      "label": "22. Obs."
     },
     {
      "name": "sanit_2",
      "type": "select_one",
      "label": "23. Potable water should be provided at camps and work sites.",
      "list": "cnc"
     },
     {
      "name": "sanit_2_obs",
      "type": "text",
      "label": "23. Obs."
     },
     {
      "name": "sanit_3",
      "type": "select_one",
      "label": "24. Proper solid waste receptacles and storage containers should be provided, particularly for the disposal of lunch and drink boxes, so as to prevent littering of the site.",
      "list": "cnc"
     },
     {
      "name": "sanit_3_obs",
      "type": "text",
      "label": "24. Obs."
     },
     {
      "name": "sanit_c",
      "type": "calculate",
      "label": "sanit_c"
     },
     {
      "name": "sanit_nc",
      "type": "calculate",
      "label": "sanit_nc"
     },
     {
      "name": "sanit_pct",
      "type": "calculate",
      "label": "sanit_pct"
     }
    ]
   },
   {
    "name": "grp_traffic",
    "label": "Increased heavy traffic – risk of accidents",
    "relevant": "",
    "fields": [
     {
      "name": "traffic_1",
      "type": "select_one",
      "label": "25. Loads of trucks transporting project material must be inspected to avoid overloading and impacts on roads.",
      "list": "cnc"
     },
     {
      "name": "traffic_1_obs",
      "type": "text",
      "label": "25. Obs."
     },
     {
      "name": "traffic_2",
      "type": "select_one",
      "label": "26. Determine a maximum speed of 30 km/h for the circulation of vehicles on critical stretches, such as when passing through inhabited areas.",
      "list": "cnc"
     },
     {
      "name": "traffic_2_obs",
      "type": "text",
      "label": "26. Obs."
     },
     {
      "name": "traffic_c",
      "type": "calculate",
      "label": "traffic_c"
     },
     {
      "name": "traffic_nc",
      "type": "calculate",
      "label": "traffic_nc"
     },
     {
      "name": "traffic_pct",
      "type": "calculate",
      "label": "traffic_pct"
     }
    ]
   },
   {
    "name": "grp_ohs",
    "label": "Occupational health and safety risks",
    "relevant": "",
    "fields": [
     {
      "name": "ohs_1",
      "type": "select_one",
      "label": "27. Develop workplace health strategies as part of the occupational health plan or organizational health plan.",
      "list": "cnc"
     },
     {
      "name": "ohs_1_obs",
      "type": "text",
      "label": "27. Obs."
     },
     {
      "name": "ohs_2",
      "type": "select_one",
      "label": "28. Awareness and training will be provided to all staff on health and safety impacts.",
      "list": "cnc"
     },
     {
      "name": "ohs_2_obs",
      "type": "text",
      "label": "28. Obs."
     },
     {
      "name": "ohs_3",
      "type": "select_one",
      "label": "29. Instructions and posters related to occupational safety and health hazards will be developed and posted.",
      "list": "cnc"
     },
     {
      "name": "ohs_3_obs",
      "type": "text",
      "label": "29. Obs."
     },
     {
      "name": "ohs_c",
      "type": "calculate",
      "label": "ohs_c"
     },
     {
      "name": "ohs_nc",
      "type": "calculate",
      "label": "ohs_nc"
     },
     {
      "name": "ohs_pct",
      "type": "calculate",
      "label": "ohs_pct"
     }
    ]
   },
   {
    "name": "grp_total",
    "label": "Total score",
    "relevant": "",
    "fields": [
     {
      "name": "n_c",
      "type": "calculate",
      "label": "n_c"
     },
     {
      "name": "n_nc",
      "type": "calculate",
      "label": "n_nc"
     },
     {
      "name": "n_na",
      "type": "calculate",
      "label": "n_na"
     },
     {
      "name": "compliance_pct",
      "type": "calculate",
      "label": "compliance_pct"
     }
    ]
   }
  ],
  "choices": {
   "cnc": {
    "c": "C – Compliant",
    "nc": "N/C – Not compliant",
    "na": "N/A"
   }
  }
 }
};
