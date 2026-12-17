export const id = 54;
export const ids = [54];
export const modules = {
  56821: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      particleItemSprite: () => wU,
      particleItemUrl: () => qU
    });
    const nU = ["67", "67_projectile_base", "67_projectile_boosted", "AK-47", "AWP", "Block-19", "DMR", "Deagle", "Double-barreled", "FMR", "GPMG", "M16", "M1911", "MP40", "Mini Izu", "Minigun", "SKAR", "Striker-12", "TAR-21", "VSR", "abyss_carp", "acorn", "acorn_jelly", "active_radar", "advanced_coupler", "aether_minnow", "allium", "alpha_moon_strongfish", "amethite", "amethite_axe", "amethite_boomerang", "amethite_boots", "amethite_bow", "amethite_bow_charging_2", "amethite_bow_charging_3", "amethite_bow_charging_4", "amethite_chestplate", "amethite_club", "amethite_crossbow", "amethite_crossbow_charged", "amethite_crossbow_charging_2", "amethite_crossbow_charging_3", "amethite_crossbow_charging_4", "amethite_dagger", "amethite_fragment", "amethite_gauntlets", "amethite_helmet", "amethite_hoe", "amethite_leggings", "amethite_mace", "amethite_pickaxe", "amethite_shovel", "amethite_spear", "amethite_sword", "amethite_whip", "ammo", "amphibious_buggy", "apple", "arc_caster", "armored_car", "armoured_searobin", "arrow", "artisan_axe", "artisan_bench", "artisan_shears", "ash_lionfish", "aspen_door", "aspen_fence", "aspen_fence_gate", "aspen_item_pedestal", "aspen_sapling", "aspen_trapdoor", "astral_blade", "astral_boots", "astral_bow", "astral_bow_charging_2", "astral_bow_charging_3", "astral_bow_charging_4", "astral_chestplate", "astral_club", "astral_crossbow", "astral_crossbow_charged", "astral_crossbow_charging_2", "astral_crossbow_charging_3", "astral_crossbow_charging_4", "astral_dagger", "astral_gauntlets", "astral_guard", "astral_handle", "astral_helmet", "astral_leggings", "astral_mace", "astral_shard", "astral_spear", "astral_staff", "astral_sword", "astral_whip", "aura_xp_arrow", "aura_xp_fragment", "aura_xp_orb", "aura_xp_potion", "auto_miner", "autominer_lunite", "autumn_fern", "azure_bluet", "baked_potato", "ball", "bamboo_catfish", "banana", "banana_seeds", "bandolier", "banner_black", "banner_blue", "banner_brown", "banner_cyan", "banner_draugr", "banner_gray", "banner_green", "banner_light_blue", "banner_light_gray", "banner_lime", "banner_magenta", "banner_orange", "banner_pink", "banner_purple", "banner_rainbow", "banner_red", "banner_skull", "banner_white", "banner_yellow", "barefrost_toothfish", "barnaclejaw", "basalt_pipefish", "bear_spawn_orb", "bear_spawner_block_icon", "beef_stew", "beetroot", "beetroot_seeds", "bin", "biomass", "black_balloon", "black_bed", "black_directional_arrow", "black_heavy_paintball_gun", "black_ice_rod", "black_kart", "black_paint_bow", "black_paint_bow_charging_2", "black_paint_bow_charging_3", "black_paint_bow_charging_4", "black_paintball", "black_paintball_gun", "black_popup_tower", "black_strongbed", "blackfin_icefish", "blackfire_fuel_cell", "blackwater_bream", "blackwater_leviathan", "blinding_pebble", "blue_balloon", "blue_bed", "blue_directional_arrow", "blue_heavy_paintball_gun", "blue_kart", "blue_orchid", "blue_paint_bow", "blue_paint_bow_charging_2", "blue_paint_bow_charging_3", "blue_paint_bow_charging_4", "blue_paintball", "blue_paintball_gun", "blue_popup_tower", "blue_present", "blue_strongbed", "blueberry_bush_stage0", "blueberry_bush_stage1", "blueberry_bush_stage2", "board", "bombfish", "bone", "bone_antlers_icon", "bone_meal", "boned_sturgeon", "book", "boomerang_fish", "boulder_bass", "bouncy_bomb", "bowl", "bowl_of_cranberries_1", "bowl_of_cranberries_2", "bowl_of_cranberries_3", "bowl_of_cranberries_4", "bowl_of_rice", "brain_rot_arrow", "brain_rot_potion", "bread", "brimstone_spikefish", "brood_sac", "brown_balloon", "brown_bed", "brown_directional_arrow", "brown_heavy_paintball_gun", "brown_kart", "brown_mushroom", "brown_paint_bow", "brown_paint_bow_charging_2", "brown_paint_bow_charging_3", "brown_paint_bow_charging_4", "brown_paintball", "brown_paintball_gun", "brown_popup_tower", "brown_strongbed", "bucket", "bull_shark", "camel_painting", "camel_spawn_orb", "camel_spawner_block_icon", "carbon_rod", "carpet_black_icon", "carpet_blue_icon", "carpet_brown_icon", "carpet_cyan_icon", "carpet_gray_icon", "carpet_green_icon", "carpet_light_blue_icon", "carpet_light_gray_icon", "carpet_lime_icon", "carpet_magenta_icon", "carpet_orange_icon", "carpet_pink_icon", "carpet_purple_icon", "carpet_red_icon", "carpet_white_icon", "carpet_yellow_icon", "carrot", "carrot_seeds", "catnip", "caught_bear_default", "caught_camel_brown", "caught_camel_default", "caught_cave_golem_default", "caught_cave_golem_iron", "caught_cow_cream", "caught_cow_default", "caught_crone_default", "caught_deer_default", "caught_diamond_goofy_golem_bare", "caught_diamond_goofy_golem_default", "caught_diamond_goofy_golem_flaking", "caught_diamond_goofy_golem_patchy", "caught_diamond_goofy_golem_shedding", "caught_diamond_goofy_golem_stone", "caught_diamond_guardian_default", "caught_draugr_huntress_default", "caught_draugr_knight_default", "caught_draugr_reaver_default", "caught_draugr_skeleton_default", "caught_draugr_warper_default", "caught_draugr_zombie_default", "caught_draugr_zombie_longHairChestplate", "caught_draugr_zombie_longHairClothed", "caught_draugr_zombie_shortHairClothed", "caught_fish", "caught_frost_golem_default", "caught_frost_skeleton_default", "caught_frost_wraith_default", "caught_frost_zombie_default", "caught_frost_zombie_longHairChestplate", "caught_frost_zombie_shortHairClothed", "caught_gold_goofy_golem_bare", "caught_gold_goofy_golem_default", "caught_gold_goofy_golem_flaking", "caught_gold_goofy_golem_patchy", "caught_gold_goofy_golem_shedding", "caught_gold_goofy_golem_stone", "caught_gold_guardian_default", "caught_gold_watermelon_stag_default", "caught_gorilla_default", "caught_horse_black", "caught_horse_brown", "caught_horse_cream", "caught_horse_default", "caught_iron_goofy_golem_bare", "caught_iron_goofy_golem_default", "caught_iron_goofy_golem_flaking", "caught_iron_goofy_golem_patchy", "caught_iron_goofy_golem_shedding", "caught_iron_goofy_golem_stone", "caught_iron_guardian_default", "caught_magma_golem_default", "caught_moonstone_goofy_golem_bare", "caught_moonstone_goofy_golem_default", "caught_moonstone_goofy_golem_flaking", "caught_moonstone_goofy_golem_patchy", "caught_moonstone_goofy_golem_shedding", "caught_moonstone_goofy_golem_stone", "caught_moonstone_guardian_default", "caught_pig_default", "caught_sheep_default", "caught_slime_default", "caught_spirit_bear_default", "caught_spirit_golem_default", "caught_spirit_gorilla_default", "caught_spirit_stag_default", "caught_spirit_wolf_default", "caught_stag_default", "caught_stalker_crimson", "caught_stalker_default", "caught_stalker_frost", "caught_stalker_void", "caught_tiki_terror_default", "caught_tiki_terror_titan", "caught_tiki_terror_tormentor", "caught_tiki_terror_tyrant", "caught_wildcat_black", "caught_wildcat_calico", "caught_wildcat_default", "caught_wildcat_grey", "caught_wildcat_leopard", "caught_wildcat_siamese", "caught_wildcat_tabby", "caught_wolf_brown", "caught_wolf_default", "caught_wolf_grey", "caught_wolf_spectral", "caught_wolf_white", "cauliflower_plant_stage0", "cauliflower_plant_stage1", "cauliflower_plant_stage2", "cave_golem_spawn_orb", "cave_golem_spawner_block_icon", "cedar_door", "cedar_fence", "cedar_fence_gate", "cedar_item_pedestal", "cedar_sapling", "cedar_trapdoor", "channel_sawfish", "chaos_potion", "charcoal", "cheese", "cherry", "cherry_door", "cherry_fence", "cherry_fence_gate", "cherry_item_pedestal", "cherry_sapling", "cherry_trapdoor", "chicken", "chili_pepper", "chili_pepper_seeds", "choir_bell", "chunk_map", "cinder_leviathan", "city_mini", "clock_gold_early_day", "clock_gold_early_night", "clock_gold_late_day", "clock_gold_late_night", "clock_gold_midday", "clock_gold_midnight", "clock_gold_sunrise", "clock_gold_sunset", "clock_wood_early_day", "clock_wood_early_night", "clock_wood_late_day", "clock_wood_late_night", "clock_wood_midday", "clock_wood_midnight", "clock_wood_sunrise", "clock_wood_sunset", "coal", "coastal_mullet", "cobweb", "coconut", "coelacanth", "coffee_plant_stage0", "coffee_plant_stage1", "coffee_plant_stage2", "coleslaw", "comet_beacon", "comet_core", "comet_shard", "compass", "compass_dir_10", "compass_dir_11", "compass_dir_12", "compass_dir_2", "compass_dir_3", "compass_dir_4", "compass_dir_5", "compass_dir_6", "compass_dir_7", "compass_dir_8", "compass_dir_9", "containment_plate", "cooked_mutton", "cooked_porkchop", "cooked_venison", "copper_bar", "copper_grit", "copper_wire", "core_tier_2", "core_tier_3", "core_tier_4", "core_tier_5", "corn", "corn_seeds", "cornbread", "cornflower", "cotton", "cotton_seeds", "cow_painting", "cow_spawn_orb", "cow_spawner_block_icon", "cows_milk", "cracked_coconut", "cranberries", "crone_spawn_orb", "crone_spawner_block_icon", "crowned_flame_angelfish", "crystal", "crystalized_wheatfish", "cursed_rod", "cursemetal_boots", "cursemetal_chestplate", "cursemetal_gauntlets", "cursemetal_helmet", "cursemetal_leggings", "cyan_balloon", "cyan_bed", "cyan_directional_arrow", "cyan_heavy_paintball_gun", "cyan_kart", "cyan_paint_bow", "cyan_paint_bow_charging_2", "cyan_paint_bow_charging_3", "cyan_paint_bow_charging_4", "cyan_paintball", "cyan_paintball_gun", "cyan_popup_tower", "cyan_strongbed", "dandelion", "dangling_rope", "dangling_vine", "darter", "darter_shadow", "date_pudding", "dates", "dead_bush", "deep_sea_rod", "deepbite_drill_tip", "deepwater_lanternfish", "deer_painting", "deer_spawn_orb", "deer_spawner_block_icon", "defense_arrow", "defense_potion", "deposit_seed_coal", "deposit_seed_copper", "deposit_seed_gold", "deposit_seed_iron", "deposit_seed_stone", "deposit_seed_uranium", "deposit_seed_voltite", "diamond", "diamond_axe", "diamond_blade", "diamond_boomerang", "diamond_boots", "diamond_bow", "diamond_bow_charging_2", "diamond_bow_charging_3", "diamond_bow_charging_4", "diamond_chestplate", "diamond_club", "diamond_crossbow", "diamond_crossbow_charged", "diamond_crossbow_charging_2", "diamond_crossbow_charging_3", "diamond_crossbow_charging_4", "diamond_dagger", "diamond_enchanting_table", "diamond_fragment", "diamond_gauntlets", "diamond_goofy_golem_spawn_orb", "diamond_goofy_golem_spawner_block_icon", "diamond_guard", "diamond_guardian_spawn_orb", "diamond_guardian_spawner_block_icon", "diamond_handle", "diamond_helmet", "diamond_hoe", "diamond_key", "diamond_leggings", "diamond_mace", "diamond_pickaxe", "diamond_shovel", "diamond_spear", "diamond_sword", "diamond_trophy", "diamond_whip", "doom_crest", "doom_rivet", "double_jump_arrow", "double_jump_potion", "draugr_huntress_spawn_orb", "draugr_huntress_spawner_block_icon", "draugr_knight_spawn_orb", "draugr_knight_spawner_block_icon", "draugr_reaver_spawn_orb", "draugr_reaver_spawner_block_icon", "draugr_rod", "draugr_skeleton_spawn_orb", "draugr_skeleton_spawner_block_icon", "draugr_warper_spawn_orb", "draugr_warper_spawner_block_icon", "draugr_zombie_spawn_orb", "draugr_zombie_spawner_block_icon", "driftice_capelin", "driftwood_catfish", "dusk_moss", "eagle_ray", "egg", "eldertide_leviathan", "electric_eel", "ellie_fish", "ember_chub", "embermark_wrasse", "empty_bottle", "empty_fuel_cell", "empty_spawner_block_icon", "eviota_vader", "explosive_paint_black", "explosive_paint_blue", "explosive_paint_brown", "explosive_paint_cyan", "explosive_paint_gray", "explosive_paint_green", "explosive_paint_light_blue", "explosive_paint_light_gray", "explosive_paint_lime", "explosive_paint_magenta", "explosive_paint_orange", "explosive_paint_pink", "explosive_paint_purple", "explosive_paint_quick_black", "explosive_paint_quick_blue", "explosive_paint_quick_brown", "explosive_paint_quick_cyan", "explosive_paint_quick_gray", "explosive_paint_quick_green", "explosive_paint_quick_light_blue", "explosive_paint_quick_light_gray", "explosive_paint_quick_lime", "explosive_paint_quick_magenta", "explosive_paint_quick_orange", "explosive_paint_quick_pink", "explosive_paint_quick_purple", "explosive_paint_quick_red", "explosive_paint_quick_white", "explosive_paint_quick_yellow", "explosive_paint_red", "explosive_paint_seeking_black", "explosive_paint_seeking_blue", "explosive_paint_seeking_brown", "explosive_paint_seeking_cyan", "explosive_paint_seeking_gray", "explosive_paint_seeking_green", "explosive_paint_seeking_light_blue", "explosive_paint_seeking_light_gray", "explosive_paint_seeking_lime", "explosive_paint_seeking_magenta", "explosive_paint_seeking_orange", "explosive_paint_seeking_pink", "explosive_paint_seeking_purple", "explosive_paint_seeking_red", "explosive_paint_seeking_white", "explosive_paint_seeking_yellow", "explosive_paint_sticky_black", "explosive_paint_sticky_blue", "explosive_paint_sticky_brown", "explosive_paint_sticky_cyan", "explosive_paint_sticky_gray", "explosive_paint_sticky_green", "explosive_paint_sticky_light_blue", "explosive_paint_sticky_light_gray", "explosive_paint_sticky_lime", "explosive_paint_sticky_magenta", "explosive_paint_sticky_orange", "explosive_paint_sticky_pink", "explosive_paint_sticky_purple", "explosive_paint_sticky_red", "explosive_paint_sticky_white", "explosive_paint_sticky_yellow", "explosive_paint_white", "explosive_paint_yellow", "extractor_pipe", "f1_racer", "fallen_pine_cone", "fatBrownMushroom", "fatRedMushroom", "fertiliser", "filter_pipe", "fireball", "firecracker", "firecracker_black", "firecracker_blue", "firecracker_brown", "firecracker_cyan", "firecracker_gray", "firecracker_green", "firecracker_light_blue", "firecracker_light_gray", "firecracker_lime", "firecracker_magenta", "firecracker_orange", "firecracker_pebble", "firecracker_pebble_black", "firecracker_pebble_blue", "firecracker_pebble_brown", "firecracker_pebble_cyan", "firecracker_pebble_gray", "firecracker_pebble_green", "firecracker_pebble_light_blue", "firecracker_pebble_light_gray", "firecracker_pebble_lime", "firecracker_pebble_magenta", "firecracker_pebble_orange", "firecracker_pebble_pink", "firecracker_pebble_purple", "firecracker_pebble_rainbow", "firecracker_pebble_red", "firecracker_pebble_white", "firecracker_pebble_yellow", "firecracker_pink", "firecracker_purple", "firecracker_rainbow", "firecracker_red", "firecracker_white", "firecracker_yellow", "fish_fillet", "fish_n_chips", "flashlight", "floor_creator", "fluid_pipe", "flywheel", "focus_lens", "football", "frag_grenade", "fried_rice", "frost_golem_spawn_orb", "frost_golem_spawner_block_icon", "frost_herring", "frost_rod", "frost_shard", "frost_skeleton_spawn_orb", "frost_skeleton_spawner_block_icon", "frost_wolf_eel", "frost_wraith_spawn_orb", "frost_wraith_spawner_block_icon", "frost_zombie_spawn_orb", "frost_zombie_spawner_block_icon", "frostpaint_notie", "frozen_grenadier", "fur", "fur_chestplate", "furnace", "geo_boots", "geo_bow", "geo_bow_charging_2", "geo_bow_charging_3", "geo_bow_charging_4", "geo_chestplate", "geo_club", "geo_crossbow", "geo_crossbow_charged", "geo_crossbow_charging_2", "geo_crossbow_charging_3", "geo_crossbow_charging_4", "geo_dagger", "geo_gauntlets", "geo_helmet", "geo_leggings", "geo_mace", "geo_shard", "geo_spear", "geo_staff", "geo_sword", "geo_whip", "giant_grouper", "giant_moray", "giant_stingray", "giant_trevally", "glacial_lanternfish", "glacial_silverfish", "glistering_melon_slice", "glistering_watermelon_slice", "glow_dust", "glowing_mushroom", "glowing_soup", "gold_antlers_icon", "gold_blade", "gold_boomerang", "gold_bow", "gold_bow_charging_2", "gold_bow_charging_3", "gold_bow_charging_4", "gold_carrot", "gold_club", "gold_coin", "gold_crop", "gold_crossbow", "gold_crossbow_charged", "gold_crossbow_charging_2", "gold_crossbow_charging_3", "gold_crossbow_charging_4", "gold_dagger", "gold_enchanting_table", "gold_fragment", "gold_goofy_golem_spawn_orb", "gold_goofy_golem_spawner_block_icon", "gold_grit", "gold_guard", "gold_guardian_spawn_orb", "gold_guardian_spawner_block_icon", "gold_handle", "gold_ingot", "gold_key", "gold_mace", "gold_plate", "gold_spear", "gold_trophy", "gold_watermelon_stag_spawn_orb", "gold_watermelon_stag_spawner_block_icon", "gold_whip", "golden_axe", "golden_boots", "golden_chestplate", "golden_gauntlets", "golden_helmet", "golden_hoe", "golden_leggings", "golden_lucky_clover", "golden_mahseer", "golden_pickaxe", "golden_shovel", "golden_sword", "goldheart_engine", "golem_eye", "golem_pickaxe", "gorilla_spawn_orb", "gorilla_spawner_block_icon", "graphite", "grass_snapper", "gray_balloon", "gray_bed", "gray_heavy_paintball_gun", "gray_kart", "gray_paint_bow", "gray_paint_bow_charging_2", "gray_paint_bow_charging_3", "gray_paint_bow_charging_4", "gray_paintball", "gray_paintball_gun", "gray_popup_tower", "gray_strongbed", "green_balloon", "green_bed", "green_directional_arrow", "green_heavy_paintball_gun", "green_kart", "green_paint_bow", "green_paint_bow_charging_2", "green_paint_bow_charging_3", "green_paint_bow_charging_4", "green_paintball", "green_paintball_gun", "green_popup_tower", "green_present", "green_strongbed", "greenfin_loach", "grenade_launcher", "grey_directional_arrow", "hang_glider", "hang_glider_diamond", "hang_glider_gold", "hang_glider_iron", "haste_arrow", "haste_potion", "hatchetfish", "heal_arrow", "heal_potion", "heat_exchanger", "heat_resistance_arrow", "heat_resistance_potion", "heatwarp_flounder", "homing_beacon", "horse_painting", "horse_spawn_orb", "horse_spawner_block_icon", "hovercraft", "ice_bridge", "ice_spined_notothenia", "iceball", "iceshelf_skate", "icy_sculpin", "inactive_radar", "instant_damage_arrow", "instant_damage_potion", "invisibility_arrow", "invisibility_potion", "iron_axe", "iron_blade", "iron_boomerang", "iron_boots", "iron_bow", "iron_bow_charging_2", "iron_bow_charging_3", "iron_bow_charging_4", "iron_chestplate", "iron_club", "iron_crossbow", "iron_crossbow_charged", "iron_crossbow_charging_2", "iron_crossbow_charging_3", "iron_crossbow_charging_4", "iron_dagger", "iron_enchanting_table", "iron_fragment", "iron_gauntlets", "iron_goofy_golem_spawn_orb", "iron_goofy_golem_spawner_block_icon", "iron_grit", "iron_guard", "iron_guardian_spawn_orb", "iron_guardian_spawner_block_icon", "iron_hammer", "iron_handle", "iron_helmet", "iron_hoe", "iron_ingot", "iron_key", "iron_ladder", "iron_leggings", "iron_mace", "iron_pickaxe", "iron_plate", "iron_shovel", "iron_spear", "iron_sword", "iron_trophy", "iron_whip", "jetpack", "job_application", "john_beef", "jump_arrow", "jump_pad", "jump_pad_strong", "jump_pad_super", "jump_pad_weak", "jump_potion", "jungle_door", "jungle_fence", "jungle_fence_gate", "jungle_item_pedestal", "jungle_rod", "jungle_sapling", "jungle_spinefish", "jungle_tall_grass_bottom", "jungle_tall_grass_top", "jungle_trapdoor", "kingly_amethite_boots", "kingly_amethite_chestplate", "kingly_amethite_gauntlets", "kingly_amethite_helmet", "kingly_amethite_leggings", "kingly_diamond_boots", "kingly_diamond_chestplate", "kingly_diamond_gauntlets", "kingly_diamond_helmet", "kingly_diamond_leggings", "knight_heart", "knight_sword", "knockback_arrow", "knockback_potion", "ladder_aspen", "ladder_cedar", "ladder_cherry", "ladder_jungle", "ladder_mango", "ladder_maple", "ladder_palm", "ladder_pear", "ladder_pine", "ladder_plum", "ladder_spectral", "landing_pad", "lantern", "lava_bucket", "lavaflow_trout", "lavawake_slopefish", "leaf_bed", "leather", "lettuce", "lettuce_plant_stage0", "lettuce_plant_stage1", "lettuce_plant_stage2", "light_blue_balloon", "light_blue_bed", "light_blue_car", "light_blue_directional_arrow", "light_blue_heavy_paintball_gun", "light_blue_kart", "light_blue_paint_bow", "light_blue_paint_bow_charging_2", "light_blue_paint_bow_charging_3", "light_blue_paint_bow_charging_4", "light_blue_paintball", "light_blue_paintball_gun", "light_blue_popup_tower", "light_blue_strongbed", "light_gray_balloon", "light_gray_bed", "light_gray_heavy_paintball_gun", "light_gray_kart", "light_gray_paint_bow", "light_gray_paint_bow_charging_2", "light_gray_paint_bow_charging_3", "light_gray_paint_bow_charging_4", "light_gray_paintball", "light_gray_paintball_gun", "light_gray_popup_tower", "light_gray_strongbed", "light_grey_directional_arrow", "lily_of_the_valley", "lily_pad", "lime_balloon", "lime_bed", "lime_directional_arrow", "lime_heavy_paintball_gun", "lime_kart", "lime_paint_bow", "lime_paint_bow_charging_2", "lime_paint_bow_charging_3", "lime_paint_bow_charging_4", "lime_paintball", "lime_paintball_gun", "lime_popup_tower", "lime_strongbed", "logic_board", "lucky_armour_upgrade", "lucky_bomb", "lucky_clover", "lucky_rod", "lucky_sword_upgrade", "lucky_tools_upgrade", "lunite", "machine_hull", "machine_parts", "magenta_balloon", "magenta_bed", "magenta_directional_arrow", "magenta_heavy_paintball_gun", "magenta_kart", "magenta_paint_bow", "magenta_paint_bow_charging_2", "magenta_paint_bow_charging_3", "magenta_paint_bow_charging_4", "magenta_paintball", "magenta_paintball_gun", "magenta_popup_tower", "magenta_strongbed", "magma_golem_spawn_orb", "magma_golem_spawner_block_icon", "magma_sardinella", "magma_trout", "magmasteel", "magmasteel_axe", "magmasteel_blade", "magmasteel_boomerang", "magmasteel_boots", "magmasteel_bow", "magmasteel_bow_charging_2", "magmasteel_bow_charging_3", "magmasteel_bow_charging_4", "magmasteel_chestplate", "magmasteel_club", "magmasteel_crossbow", "magmasteel_crossbow_charged", "magmasteel_crossbow_charging_2", "magmasteel_crossbow_charging_3", "magmasteel_crossbow_charging_4", "magmasteel_dagger", "magmasteel_fragment", "magmasteel_gauntlets", "magmasteel_guard", "magmasteel_handle", "magmasteel_helmet", "magmasteel_hoe", "magmasteel_leggings", "magmasteel_mace", "magmasteel_pickaxe", "magmasteel_shovel", "magmasteel_spear", "magmasteel_sword", "magmasteel_whip", "magmaward_fuel", "mangler_catfish", "mango", "mango_door", "mango_fence", "mango_fence_gate", "mango_item_pedestal", "mango_sapling", "mango_trapdoor", "mangrove_herring", "maple_door", "maple_fence", "maple_fence_gate", "maple_planks_bridge", "maple_sapling", "maple_trapdoor", "marbled_moray_cod", "master_rod", "meaty_bone", "medkit", "melon_seeds", "melon_slice", "merger_pipe", "messy_stone_bridge", "military_boots", "military_chestplate", "military_gauntlets", "military_helmet", "military_leggings", "milk_arrow", "milk_potion", "mining_grenade", "mining_helmet", "mining_yield_arrow", "mining_yield_potion", "mireback_carp", "mob_cage", "mob_cage_filled", "mob_catcher", "molten_cog", "molten_lotella_cod", "molten_magma_rod", "monster_truck", "moonfish", "moonlit_boomerang_fish", "moonstone", "moonstone_axe", "moonstone_blade", "moonstone_boomerang", "moonstone_club", "moonstone_dagger", "moonstone_dust", "moonstone_fragment", "moonstone_goofy_golem_spawn_orb", "moonstone_goofy_golem_spawner_block_icon", "moonstone_guard", "moonstone_guardian_spawn_orb", "moonstone_guardian_spawner_block_icon", "moonstone_handle", "moonstone_mace", "moonstone_orb", "moonstone_pickaxe", "moonstone_pupfish", "moonstone_remote", "moonstone_remote_explosive", "moonstone_spear", "moonstone_sword", "moonstone_trophy", "moonstone_whip", "mossback_arapaima", "motor", "motorcycle", "mudbelly_tilapia", "mudline_perch", "murk_stingray", "murkborne_ray", "muscle_car", "mushroom_soup", "mythic_rod", "name_tag", "needlefish", "net", "night_vision_soup", "nomai_moray", "northern_wolffish", "noticeboard", "noticeboard_standing", "noticeboard_standing_bottom", "noticeboard_standing_bottom_left", "noticeboard_standing_bottom_right", "noticeboard_standing_left", "noticeboard_standing_leg", "noticeboard_standing_right", "noticeboard_standing_top", "noticeboard_standing_top_left", "noticeboard_standing_top_right", "noticeboard_wall", "noticeboard_wall_bottom", "noticeboard_wall_bottom_left", "noticeboard_wall_bottom_right", "noticeboard_wall_left", "noticeboard_wall_right", "noticeboard_wall_top", "noticeboard_wall_top_left", "noticeboard_wall_top_right", "nova_blade", "nova_boots", "nova_chestplate", "nova_gauntlets", "nova_helmet", "nova_jetpack", "nova_leggings", "nova_matter", "nova_multitool", "nova_trophy", "nova_upgrade", "nova_wrench", "oak_boat", "oarfish", "oats", "obsidian_boat", "obsidian_rod", "off_roader", "omelette", "onion", "orange_balloon", "orange_bed", "orange_directional_arrow", "orange_heavy_paintball_gun", "orange_kart", "orange_paint_bow", "orange_paint_bow_charging_2", "orange_paint_bow_charging_3", "orange_paint_bow_charging_4", "orange_paintball", "orange_paintball_gun", "orange_popup_tower", "orange_strongbed", "orange_tulip", "ore_lens", "oxeye_daisy", "paleice_rockcod", "palm_door", "palm_fence", "palm_fence_gate", "palm_item_pedestal", "palm_sapling", "palm_trapdoor", "parsnip_plant_stage0", "parsnip_plant_stage1", "parsnip_plant_stage2", "pear", "pear_door", "pear_fence", "pear_fence_gate", "pear_item_pedestal", "pear_sapling", "pear_trapdoor", "pearlescent_moonfish", "pebble", "permafrost_halibut", "pig_painting", "pig_spawn_orb", "pig_spawner_block_icon", "pine_door", "pine_fence", "pine_fence_gate", "pine_fern", "pine_grass", "pine_item_pedestal", "pine_sapling", "pine_trapdoor", "pink_balloon", "pink_bed", "pink_directional_arrow", "pink_heavy_paintball_gun", "pink_kart", "pink_paint_bow", "pink_paint_bow_charging_2", "pink_paint_bow_charging_3", "pink_paint_bow_charging_4", "pink_paintball", "pink_paintball_gun", "pink_popup_tower", "pink_strongbed", "pink_tulip", "pipe", "pithead", "plum", "plum_door", "plum_fence", "plum_fence_gate", "plum_item_pedestal", "plum_sapling", "plum_trapdoor", "plutonium_pellet", "pocket_terminal", "poison", "poison_arrow", "polarflash_electron", "police_car", "poop", "poppy", "porridge", "potato_seeds", "potion_table", "power_coupler", "pull_charm", "pumpkin_pie", "pumpkin_seeds", "purple_balloon", "purple_bed", "purple_directional_arrow", "purple_heavy_paintball_gun", "purple_kart", "purple_paint_bow", "purple_paint_bow_charging_2", "purple_paint_bow_charging_3", "purple_paint_bow_charging_4", "purple_paintball", "purple_paintball_gun", "purple_popup_tower", "purple_strongbed", "pyroclast_eel", "pyroscale_grouper", "radiant_spark", "rainbow_guppy", "raw_beef", "raw_copper", "raw_gold", "raw_iron", "raw_mutton", "raw_porkchop", "raw_potato", "raw_uranium", "raw_venison", "raw_voltite", "reactor_blueprint", "recall_beacon", "red_balloon", "red_bed", "red_cabbage", "red_cabbage_stage0", "red_cabbage_stage1", "red_cabbage_stage2", "red_directional_arrow", "red_heavy_paintball_gun", "red_kart", "red_mushroom", "red_paint_bow", "red_paint_bow_charging_2", "red_paint_bow_charging_3", "red_paint_bow_charging_4", "red_paintball", "red_paintball_gun", "red_popup_tower", "red_present", "red_pyreside", "red_snapper", "red_strongbed", "red_tulip", "reedglass_minnow", "reef_sardine", "regen_arrow", "regen_potion", "reinforced_ball", "reinforced_pebble", "relay_coil", "rice", "rimesnouted_lancetfish", "river_water_bucket", "roast_dinner", "rocket", "root_flounder", "root_perch", "rotslab_eel", "rotten_brain", "rotten_flesh", "rpg", "rubellite", "rubellite_axe", "rubellite_boomerang", "rubellite_boots", "rubellite_bow", "rubellite_bow_charging_2", "rubellite_bow_charging_3", "rubellite_bow_charging_4", "rubellite_chestplate", "rubellite_club", "rubellite_crossbow", "rubellite_crossbow_charged", "rubellite_crossbow_charging_2", "rubellite_crossbow_charging_3", "rubellite_crossbow_charging_4", "rubellite_dagger", "rubellite_fragment", "rubellite_gauntlets", "rubellite_helmet", "rubellite_hoe", "rubellite_leggings", "rubellite_mace", "rubellite_pickaxe", "rubellite_shovel", "rubellite_spear", "rubellite_sword", "rubellite_whip", "rust_scad", "rusty_rod", "saddle", "salad", "salvaging_table", "sandbelly_piranha", "sanguine_blade", "sanguine_boots", "sanguine_bow", "sanguine_bow_charging_2", "sanguine_bow_charging_3", "sanguine_bow_charging_4", "sanguine_chestplate", "sanguine_club", "sanguine_crossbow", "sanguine_crossbow_charged", "sanguine_crossbow_charging_2", "sanguine_crossbow_charging_3", "sanguine_crossbow_charging_4", "sanguine_dagger", "sanguine_gauntlets", "sanguine_guard", "sanguine_handle", "sanguine_helmet", "sanguine_leggings", "sanguine_mace", "sanguine_shard", "sanguine_spear", "sanguine_staff", "sanguine_sword", "sanguine_whip", "scorched_sunfish", "scored_dace", "seahorse", "serpentite", "serpentite_axe", "serpentite_boomerang", "serpentite_boots", "serpentite_bow", "serpentite_bow_charging_2", "serpentite_bow_charging_3", "serpentite_bow_charging_4", "serpentite_chestplate", "serpentite_club", "serpentite_crossbow", "serpentite_crossbow_charged", "serpentite_crossbow_charging_2", "serpentite_crossbow_charging_3", "serpentite_crossbow_charging_4", "serpentite_dagger", "serpentite_fragment", "serpentite_gauntlets", "serpentite_helmet", "serpentite_hoe", "serpentite_leggings", "serpentite_mace", "serpentite_pickaxe", "serpentite_shovel", "serpentite_spear", "serpentite_sword", "serpentite_whip", "shadeback_ray", "shadow_rose", "shears", "sheep_painting", "sheep_spawn_orb", "sheep_spawner_block_icon", "sheeps_milk", "shield_arrow", "shield_potion", "showcase", "siege_core", "silver_dragonfish", "sky_pack", "slime_spawn_orb", "slime_spawner_block_icon", "slime_trail", "slowness_arrow", "slowness_potion", "small_cactus", "small_pod_black_icon", "small_pod_blue_icon", "small_pod_brown_icon", "small_pod_cyan_icon", "small_pod_gray_icon", "small_pod_green_icon", "small_pod_light_blue_icon", "small_pod_light_gray_icon", "small_pod_lime_icon", "small_pod_magenta_icon", "small_pod_orange_icon", "small_pod_pink_icon", "small_pod_purple_icon", "small_pod_red_icon", "small_pod_white_icon", "small_pod_yellow_icon", "smoke_grenade", "snakehead", "snow_haddock", "snowball", "snowdash", "solar_panel", "spectral_boots", "spectral_bow", "spectral_bow_charging_2", "spectral_bow_charging_3", "spectral_bow_charging_4", "spectral_chestplate", "spectral_club", "spectral_crossbow", "spectral_crossbow_charged", "spectral_crossbow_charging_2", "spectral_crossbow_charging_3", "spectral_crossbow_charging_4", "spectral_dagger", "spectral_door", "spectral_fence", "spectral_fence_gate", "spectral_gauntlets", "spectral_grass", "spectral_helmet", "spectral_item_pedestal", "spectral_leggings", "spectral_mace", "spectral_sapling", "spectral_shard", "spectral_spear", "spectral_staff", "spectral_sword", "spectral_trapdoor", "spectral_whip", "speed_arrow", "speed_potion", "speed_rod", "speedboat", "spent_pellet", "spiked_boots", "spikes_diamond", "spikes_gold", "spikes_iron", "spikes_kill", "spikes_stone", "spikes_wood", "spined_stickleback", "spirit_bear_spawn_orb", "spirit_bear_spawner_block_icon", "spirit_golem_spawn_orb", "spirit_golem_spawner_block_icon", "spirit_gorilla_spawn_orb", "spirit_gorilla_spawner_block_icon", "spirit_saddle", "spirit_stag_spawn_orb", "spirit_stag_spawner_block_icon", "spirit_wolf_spawn_orb", "spirit_wolf_spawner_block_icon", "splash_aura_xp_potion", "splash_brain_rot_potion", "splash_defense_potion", "splash_double_jump_potion", "splash_haste_potion", "splash_heal_potion", "splash_heat_resistance_potion", "splash_instant_damage_potion", "splash_invisibility_potion", "splash_jump_potion", "splash_knockback_potion", "splash_milk_potion", "splash_mining_yield_potion", "splash_poison", "splash_regen_potion", "splash_shield_potion", "splash_slowness_potion", "splash_speed_potion", "splash_strength_potion", "splash_weakness_potion", "splash_x_ray_vision_potion", "splitter_pipe", "stag_spawn_orb", "stag_spawner_block_icon", "stalker_spawn_orb", "stalker_spawner_block_icon", "star_alloy", "starbore_drill", "steak", "steel_bar", "stick", "still_lava_bucket", "still_water_bucket", "stone_axe", "stone_blade", "stone_boomerang", "stone_bow", "stone_bow_charging_2", "stone_bow_charging_3", "stone_bow_charging_4", "stone_club", "stone_crossbow", "stone_crossbow_charged", "stone_crossbow_charging_2", "stone_crossbow_charging_3", "stone_crossbow_charging_4", "stone_dagger", "stone_enchanting_table", "stone_grouper", "stone_guard", "stone_handle", "stone_hoe", "stone_key", "stone_mace", "stone_pickaxe", "stone_shovel", "stone_spear", "stone_sword", "stone_trophy", "stone_whip", "strawberry_bush_stage0", "strawberry_bush_stage1", "strawberry_bush_stage2", "strength_arrow", "strength_potion", "strongfish_green", "strongfish_moon", "strongfish_red", "stuffed_pepper", "sturdy_rod", "sugar_cane_plant_stage0", "sugar_cane_plant_stage1", "sugar_cane_plant_stage2", "sugar_cane_plant_stage2_top", "sumpback_carp", "sunset_minnow", "super_rpg", "sushi", "swap_orb", "tall_grass_bottom", "tall_grass_top", "tallgrass", "tangle_resistant_rod", "tarpon", "teleport_heart", "teleportation_potion", "threadfin_bream", "tiki_terror_spawn_orb", "tiki_terror_spawner_block_icon", "timed_spike_bomb", "timed_spike_bomb_charging_2", "timed_spike_bomb_charging_3", "timed_spike_bomb_charging_4", "tomato", "tomato_plant_stage0", "tomato_plant_stage1", "tomato_plant_stage2", "tomato_plant_stage2_top", "torch", "torch_black", "torch_blue", "torch_brown", "torch_cyan", "torch_gray", "torch_green", "torch_light_blue", "torch_light_gray", "torch_lime", "torch_magenta", "torch_orange", "torch_pink", "torch_purple", "torch_red", "torch_white", "torch_yellow", "toxin_ball", "tri_pointed_needlefish", "truck", "truffle", "truffle_oil", "unlucky_bomb", "updraft", "uranium_grit", "uranium_pellet", "veg_soup", "vein_breaker", "vending_machine", "vine_coloured", "void_net", "volcanic_catfish", "volcanic_semperi", "voltite_cell", "voltite_dust", "voltplate_boots", "voltplate_chestplate", "voltplate_gauntlets", "voltplate_helmet", "voltplate_leggings", "water_bottle", "water_bucket", "watermelon_seeds", "watermelon_slice", "weakness_arrow", "weakness_potion", "wheat", "wheat_seeds", "wheatfish", "wheel", "white_balloon", "white_bed", "white_directional_arrow", "white_heavy_paintball_gun", "white_kart", "white_paint_bow", "white_paint_bow_charging_2", "white_paint_bow_charging_3", "white_paint_bow_charging_4", "white_paintball", "white_paintball_gun", "white_popup_tower", "white_strongbed", "white_tulip", "wildcat_painting", "wildcat_spawn_orb", "wildcat_spawner_block_icon", "wire", "wolf_painting", "wolf_spawn_orb", "wolf_spawner_block_icon", "wood_blade", "wood_boomerang", "wood_boots", "wood_bow", "wood_bow_charging_2", "wood_bow_charging_3", "wood_bow_charging_4", "wood_chestplate", "wood_club", "wood_crossbow", "wood_crossbow_charged", "wood_crossbow_charging_2", "wood_crossbow_charging_3", "wood_crossbow_charging_4", "wood_dagger", "wood_enchanting_table", "wood_gauntlets", "wood_guard", "wood_handle", "wood_helmet", "wood_leggings", "wood_mace", "wood_spear", "wood_trophy", "wood_whip", "wooden_axe", "wooden_hoe", "wooden_key", "wooden_pickaxe", "wooden_shovel", "wooden_sword", "workbench", "worldbuilder_wand", "wrench", "x_ray_vision_arrow", "x_ray_vision_potion", "yellow_balloon", "yellow_bed", "yellow_directional_arrow", "yellow_heavy_paintball_gun", "yellow_kart", "yellow_paint_bow", "yellow_paint_bow_charging_2", "yellow_paint_bow_charging_3", "yellow_paint_bow_charging_4", "yellow_paintball", "yellow_paintball_gun", "yellow_popup_tower", "yellow_present", "yellow_strongbed", "yoghurt_pot"],
      FU = [149, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 8, 8, 8, 1, 1, 1, 1, 1, 13, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 17, 65, 6, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 42, 1, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 259, 1, 1, 1, 1, 7, 8, 8, 8, 16, 1, 1, 1, 1, 1, 6, 6, 15, 24, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 37, 7, 3, 1, 1, 5, 1, 123, 8, 8, 8, 9, 1, 1, 1, 4, 1, 1, 1, 1, 1, 2, 33, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 7, 109, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 3, 6, 8, 8, 8, 9, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 226, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 6, 8, 8, 8, 9, 1, 1, 1, 3, 6, 1, 1, 1, 8, 1, 19, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 7, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 9, 1, 1, 1, 9, 1, 1, 1, 11, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 21, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 18, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 17, 1, 1, 1, 1, 24, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 18, 20, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 13, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 1, 1, 1, 20, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3629, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 265, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 153, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 9, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 11, 1, 1, 1, 32, 1, 1, 1, 255, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 28, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      OU = [1392, 1549, 442, 1209, 1267, 1192, 1629, 1145, 1147, 164, 409, 26, 104, 935, 1375, 667, 667, 667, 667, 1668, 1668, 1668, 1668, 1017, 1017, 1022, 70, 1021, 867, 1200, 1177, 335, 891, 891, 891, 891, 1595, 1595, 1595, 1595, 843, 843, 843, 843, 63, 1613, 1612, 442, 1209, 1267, 1192, 1629, 1145, 1147, 164, 409, 26, 104, 935, 1375, 1617, 1617, 1617, 1617, 1617, 1617, 1617, 1617, 1133, 1133, 1133, 1133, 1133, 1133, 1133, 1133, 961, 961, 961, 961, 961, 961, 961, 961, 909, 909, 909, 909, 909, 909, 909, 909, 1674, 1674, 1674, 1674, 1674, 1674, 1674, 1674, 938, 938, 938, 938, 938, 938, 938, 938, 1180, 1180, 1180, 1180, 1180, 1180, 1180, 1180, 756, 756, 756, 756, 756, 756, 756, 756, 923, 923, 923, 923, 923, 923, 923, 923, 430, 430, 430, 430, 430, 430, 430, 430, 1218, 1218, 1218, 1218, 1218, 1218, 1218, 1218, 160, 160, 160, 160, 160, 160, 160, 160, 199, 199, 199, 199, 199, 199, 199, 199, 768, 768, 768, 768, 768, 768, 768, 768, 1247, 1247, 1247, 1247, 1247, 1247, 1247, 1247, 141, 141, 141, 141, 141, 141, 141, 141, 1153, 1171, 1171, 1196, 1196, 331, 331, 66, 66, 862, 862, 1149, 1149, 1178, 1201, 336, 71, 871, 1154, 1595, 1595, 1595, 1595, 1392, 1159, 1159, 1164, 1163, 177, 177, 177, 177, 1088, 373, 1608, 1216, 1027, 1212, 1212, 1212, 1212, 894, 894, 894, 894, 895, 895, 895, 895, 887, 887, 887, 887, 886, 886, 886, 886, 889, 889, 889, 889, 892, 892, 892, 892, 893, 893, 893, 893, 218, 219, 220, 221, 222, 225, 223, 224, 226, 227, 228, 229, 230, 231, 232, 233, 1275, 417, 1255, 203, 411, 1547, 1548, 342, 342, 347, 346, 888, 888, 888, 888, 1455, 1454, 1452, 1451, 1450, 1453, 407, 561, 560, 559, 558, 557, 556, 555, 554, 553, 552, 551, 550, 549, 548, 547, 546, 578, 577, 576, 575, 574, 573, 572, 571, 570, 569, 568, 567, 566, 565, 564, 563, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 584, 583, 582, 581, 580, 579, 1628, 1628, 1628, 1628, 1628, 1628, 1628, 1628, 1144, 1144, 1144, 1144, 1144, 1144, 1144, 1144, 972, 972, 972, 972, 972, 972, 972, 972, 921, 921, 921, 921, 921, 921, 921, 921, 1686, 1686, 1686, 1686, 1686, 1686, 1686, 1686, 949, 949, 949, 949, 949, 949, 949, 949, 1191, 1191, 1191, 1191, 1191, 1191, 1191, 1191, 766, 766, 766, 766, 766, 766, 766, 766, 933, 933, 933, 933, 933, 933, 933, 933, 441, 441, 441, 441, 441, 441, 441, 441, 1229, 1229, 1229, 1229, 1229, 1229, 1229, 1229, 173, 173, 173, 173, 173, 173, 173, 173, 211, 211, 211, 211, 211, 211, 211, 211, 780, 780, 780, 780, 780, 780, 780, 780, 1266, 1266, 1266, 1266, 1266, 1266, 1266, 1266, 153, 153, 153, 153, 153, 153, 153, 153, 1557, 1557, 600, 601, 350, 350, 1170, 414, 1379, 330, 518, 514, 531, 652, 662, 657, 509, 1432, 1428, 1428, 1442, 1437, 896, 896, 896, 896, 1652, 1652, 1652, 1652, 1515, 1515, 1515, 1515, 828, 828, 828, 828, 718, 718, 718, 718, 482, 482, 482, 482, 1175, 1174, 599, 1636, 134, 455, 1491, 180, 180, 180, 180, 701, 701, 701, 701, 734, 1317, 1317, 1317, 1317, 902, 902, 902, 902, 902, 902, 902, 902, 869, 870, 236, 1010, 1010, 1015, 1014, 890, 890, 890, 890, 109, 443, 444, 752, 1632, 507, 974, 800, 1562, 1563, 1564, 1565, 235, 235, 235, 1211, 1211, 1211, 1528, 1529, 1530, 1538, 1539, 1540, 1541, 905, 906, 907, 376, 377, 378, 326, 327, 328, 1155, 1156, 1157, 174, 175, 176, 1249, 1250, 1251, 137, 137, 137, 103, 235, 1211, 137, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 1460, 1467, 1458, 1465, 1462, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 1377, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 1634, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 1630, 516, 23, 23, 23, 23, 807, 807, 807, 807, 23, 23, 23, 23, 732, 732, 732, 732, 1402, 1402, 1402, 1400, 1400, 1400, 1406, 1406, 1406, 660, 511, 1407, 1407, 1407, 1403, 1403, 1403, 1399, 1399, 1399, 1408, 1408, 1408, 1401, 1401, 1401, 1404, 1404, 1404, 1397, 1397, 1397, 1396, 1396, 1396, 1405, 1405, 1405, 1394, 1394, 1394, 1395, 1395, 1395, 1398, 1398, 1398, 1393, 1393, 1393, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 1660, 1660, 1660, 1660, 1526, 1526, 1526, 1526, 851, 851, 851, 851, 500, 500, 500, 500, 1074, 1074, 1074, 1074, 1618, 1618, 1618, 1618, 1134, 1134, 1134, 1134, 962, 962, 962, 962, 911, 911, 911, 911, 1675, 1675, 1675, 1675, 939, 939, 939, 939, 1181, 1181, 1181, 1181, 783, 783, 783, 783, 934, 934, 934, 934, 431, 431, 431, 431, 1219, 1219, 1219, 1219, 161, 161, 161, 161, 200, 200, 200, 200, 769, 769, 769, 769, 1252, 1252, 1252, 1252, 142, 142, 142, 142, 138, 1594, 1594, 1594, 1594, 854, 855, 0, 1615, 1566, 1566, 1566, 1566, 1566, 1566, 1582, 1582, 1582, 1582, 1582, 1582, 1581, 1581, 1581, 1581, 1581, 1581, 1580, 1580, 1580, 1580, 1580, 1580, 1579, 1579, 1579, 1579, 1579, 1579, 1578, 1578, 1578, 1578, 1578, 1578, 1577, 1577, 1577, 1577, 1577, 1577, 1576, 1576, 1576, 1576, 1576, 1576, 1575, 1575, 1575, 1575, 1575, 1575, 1574, 1574, 1574, 1574, 1574, 1574, 1573, 1573, 1573, 1573, 1573, 1573, 1572, 1572, 1572, 1572, 1572, 1572, 1571, 1571, 1571, 1571, 1571, 1571, 1570, 1570, 1570, 1570, 1570, 1570, 1569, 1569, 1569, 1569, 1569, 1569, 1568, 1568, 1568, 1568, 1568, 1568, 1567, 1567, 1567, 1567, 1567, 1567, 897, 860, 857, 858, 859, 648, 699, 699, 699, 699, 699, 699, 421, 421, 421, 421, 421, 421, 1389, 1389, 1389, 1389, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 101, 101, 101, 101, 1279, 1279, 1279, 1279, 1279, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 1489, 1414, 1414, 1414, 1414, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 603, 603, 603, 603, 603, 603, 1029, 1029, 1029, 1029, 1029, 1029, 1493, 102, 102, 102, 102, 419, 1388, 1389, 1389, 1389, 1389, 836, 725, 489, 1064, 449, 898, 898, 898, 898, 898, 936, 936, 936, 936, 216, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 1093, 1093, 1093, 1093, 1100, 1100, 1100, 1100, 1094, 1094, 1094, 1094, 1097, 1097, 1097, 1097, 1099, 1099, 1099, 1099, 1101, 1101, 1101, 1101, 1102, 1102, 1102, 1102, 1095, 1095, 1095, 1095, 1096, 1096, 1096, 1096, 1098, 1098, 1098, 1098, 1103, 1103, 1103, 1103, 1109, 1109, 1109, 1109, 1104, 1104, 1104, 1104, 1107, 1107, 1107, 1107, 1108, 1108, 1108, 1108, 1110, 1110, 1110, 1110, 1111, 1111, 1111, 1111, 1105, 1105, 1105, 1105, 1106, 1106, 1106, 1106, 1556, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1430, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 832, 721, 486, 1061, 1383, 1176, 1199, 334, 69, 865, 1152, 1162, 345, 1434, 1013, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 1121, 1121, 1121, 1121, 1263, 779, 172, 1685, 1665, 1522, 846, 745, 496, 1068, 750, 1662, 1501, 812, 736, 466, 1053, 62, 1666, 1523, 848, 746, 497, 1667, 1525, 850, 747, 499, 883, 1663, 1519, 840, 741, 492, 643, 1039, 1656, 839, 740, 491, 1644, 820, 738, 474, 666, 1657, 844, 742, 494, 1639, 815, 737, 469, 1449, 1653, 830, 739, 484, 1034, 1032, 1033, 1035, 1031, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1656, 1644, 1657, 1639, 1653, 1376, 64, 1498, 371, 1237, 841, 829, 1236, 727, 719, 465, 483, 1052, 957, 1059, 187, 188, 189, 190, 191, 1084, 700, 1089, 410, 711, 212, 1607, 899, 1124, 1124, 1127, 1127, 1447, 1447, 784, 784, 787, 787, 786, 786, 785, 785, 801, 801, 1677, 1620, 1254, 1221, 1183, 1136, 964, 941, 925, 913, 771, 758, 433, 202, 163, 145, 1677, 1620, 1254, 1221, 1183, 1136, 964, 941, 925, 913, 771, 758, 433, 202, 163, 145, 1129, 1129, 1129, 1129, 1129, 1129, 59, 1129, 1129, 1129, 1129, 59, 910, 910, 1412, 1412, 1166, 1273, 61, 106, 1272, 649, 1038, 1409, 1067, 604, 186, 1285, 1285, 1544, 782, 804, 1, 2, 1166, 1640, 1641, 1642, 1643, 1504, 1505, 1506, 1507, 816, 817, 818, 819, 704, 705, 706, 707, 470, 471, 472, 473, 1646, 1648, 1649, 1650, 1509, 1511, 1512, 1513, 822, 824, 825, 826, 712, 714, 715, 716, 476, 478, 479, 480, 1647, 1510, 823, 713, 477, 61, 383, 387, 388, 389, 390, 391, 392, 393, 394, 384, 385, 386, 352, 195, 192, 57, 1195, 374, 416, 1158, 341, 108, 1609, 697, 1028, 696, 1215, 406, 408, 349, 1009, 234, 708, 1240, 105, 136, 1239, 397, 1234, 1496, 1238, 396, 1242, 398, 1284, 1283, 179, 181, 903, 1315, 1463, 665, 749, 882, 1552, 655, 1046, 351, 1384, 646, 1232, 197, 110, 1086, 183, 529, 1606, 1391, 1391, 1484, 1484, 1390, 1204, 1204, 1481, 1481, 1205, 1611, 1611, 1487, 1487, 1610, 809, 809, 1475, 1475, 808, 1037, 1479, 1036, 1445, 1445, 1485, 1485, 1444, 457, 457, 1470, 1470, 456, 1532, 1532, 1486, 1486, 1531, 811, 1476, 810, 861, 861, 1477, 1477, 856, 885, 1478, 1478, 884, 1271, 1271, 1482, 1482, 1270, 792, 792, 1473, 1473, 791, 789, 789, 1472, 1472, 788, 1382, 1382, 1483, 1483, 1381, 505, 1471, 504, 795, 1474, 794, 1672, 1488, 1671, 1041, 1041, 1480, 1480, 1040, 194, 1469, 193, 338, 1553, 55, 3, 3, 11, 11, 13, 13, 18, 18, 12, 12, 12, 12, 8, 8, 4, 4, 7, 7, 17, 17, 19, 19, 6, 6, 15, 15, 9, 9, 16, 16, 5, 5, 14, 14, 10, 10, 710, 1589, 1413, 644, 1071, 1070, 802, 1020, 1030, 1673, 1616, 1246, 1217, 1179, 1132, 960, 937, 922, 908, 767, 755, 429, 198, 159, 140, 1673, 1616, 1246, 1217, 1179, 1132, 960, 937, 922, 908, 767, 755, 429, 198, 159, 140, 1684, 1627, 1262, 1228, 1190, 1143, 971, 948, 932, 920, 778, 765, 440, 210, 171, 152, 1683, 1626, 1261, 1227, 1189, 1142, 970, 947, 931, 919, 777, 764, 439, 209, 170, 151, 1682, 1625, 1260, 1226, 1188, 1141, 969, 946, 930, 918, 776, 763, 438, 208, 169, 150, 1676, 1619, 1253, 1220, 1182, 1135, 963, 940, 924, 912, 770, 757, 432, 201, 162, 143, 596, 595, 562, 545, 544, 543, 542, 541, 540, 539, 538, 537, 536, 535, 534, 533, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 584, 583, 582, 581, 580, 579, 578, 577, 576, 575, 574, 573, 572, 571, 570, 569, 568, 567, 566, 565, 564, 563, 561, 560, 559, 558, 557, 556, 555, 554, 553, 552, 551, 550, 549, 548, 547, 546, 1678, 1679, 1680, 1681, 1621, 1622, 1623, 1624, 1256, 1257, 1258, 1259, 1222, 1223, 1224, 1225, 1184, 1185, 1186, 1187, 1137, 1138, 1139, 1140, 965, 966, 967, 968, 942, 943, 944, 945, 926, 927, 928, 929, 914, 915, 916, 917, 772, 773, 774, 775, 759, 760, 761, 762, 434, 435, 436, 437, 204, 205, 206, 207, 165, 166, 167, 168, 146, 147, 148, 149, 1169, 413, 1378, 799, 215, 831, 720, 485, 1060, 454, 1387, 1635, 1631, 1459, 1466, 1457, 1464, 1461, 133, 1490, 733, 751, 329, 517, 513, 651, 661, 656, 508, 506, 973, 515, 659, 510, 1492, 418, 835, 724, 488, 1063, 1555, 1045, 297, 243, 242, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 281, 278, 279, 280, 239, 238, 283, 284, 285, 286, 282, 287, 270, 271, 272, 273, 269, 274, 247, 248, 249, 250, 246, 251, 291, 292, 293, 294, 290, 295, 245, 299, 322, 325, 321, 323, 324, 316, 320, 317, 314, 315, 319, 318, 301, 304, 300, 303, 302, 237, 305, 276, 277, 240, 241, 240, 258, 259, 260, 261, 258, 258, 258, 258, 258, 258, 258, 256, 263, 266, 267, 268, 264, 254, 253, 253, 289, 257, 265, 265, 265, 265, 255, 307, 306, 308, 309, 244, 288, 275, 252, 296, 310, 311, 312, 313, 1557, 1558, 1559, 1560, 1583, 98, 99, 100, 100, 1468, 1468, 97, 605, 637, 640, 639, 638, 636, 635, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 617, 631, 634, 633, 632, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 1669, 1535, 1533, 1534, 1614, 1050, 178, 184, 1280, 20, 185, 131, 422, 445, 446, 525, 754, 868, 1008, 1076, 1318, 1374, 1079, 1042, 1282, 25, 1082, 524, 1125, 27, 107, 156, 157, 182, 213, 337, 372, 375, 520, 522, 690, 691, 692, 744, 781, 1016, 1051, 1069, 1080, 1081, 1087, 1090, 1165, 1233, 1265, 1268, 1269, 1281, 1313, 1346, 1410, 1456, 1516, 1542, 1543, 1551, 1554, 1584, 526, 60, 65, 130, 154, 132, 196, 353, 420, 452, 519, 527, 528, 532, 653, 658, 663, 664, 693, 694, 695, 796, 790, 803, 805, 806, 900, 901, 975, 976, 1023, 1047, 1091, 1148, 1167, 1194, 1206, 1230, 1231, 1264, 1276, 1344, 1345, 1385, 1411, 1597, 1598, 1314, 954, 1537, 866, 512, 423, 1550, 1446, 217, 450, 1024, 1128, 1048, 654, 144, 1085, 21, 22, 415, 340, 262, 641, 1025, 158, 1380, 1687, 1586, 1587, 1126, 1210, 448, 447, 1208, 602, 1026, 1659, 1524, 849, 731, 498, 1072, 1651, 1514, 827, 717, 481, 1057, 1638, 1503, 814, 703, 468, 1055, 1645, 1508, 821, 709, 475, 1056, 1658, 1521, 845, 729, 495, 1066, 1661, 1527, 852, 735, 501, 1075, 135, 348, 379, 523, 642, 650, 904, 1130, 1131, 1248, 1278, 1316, 1536, 1545, 1561, 1592, 183, 183, 183, 183, 183, 367, 368, 366, 369, 363, 365, 370, 364, 359, 360, 358, 361, 355, 357, 362, 356, 955, 951, 956, 953, 1596, 952, 1588, 1546, 743, 1285, 1285, 1285, 1285, 1285, 1500, 1499, 28, 44, 50, 29, 51, 53, 47, 46, 36, 48, 31, 45, 32, 33, 34, 35, 38, 40, 41, 42, 39, 52, 43, 30, 37, 49, 54, 977, 994, 1002, 978, 1003, 1005, 999, 998, 986, 1e3, 981, 995, 982, 983, 984, 985, 988, 990, 991, 992, 989, 1004, 993, 980, 987, 1001, 1006, 1286, 1302, 1308, 1287, 1309, 1311, 1305, 1304, 1294, 1306, 1289, 1303, 1290, 1291, 1292, 1293, 1296, 1298, 1299, 1300, 1297, 1310, 1301, 1288, 1295, 1307, 1312, 1347, 1363, 1369, 1348, 1370, 1372, 1366, 1365, 1355, 1367, 1350, 1364, 1351, 1352, 1353, 1354, 1357, 1359, 1360, 1361, 1358, 1371, 1362, 1349, 1356, 1368, 1373, 427, 425, 426, 428, 424, 875, 873, 874, 876, 872, 880, 878, 879, 881, 877, 1339, 1342, 1321, 1322, 1323, 1324, 1327, 1329, 1330, 1331, 1328, 1340, 1332, 1326, 1338, 1343, 1341, 1336, 1325, 1333, 1337, 1320, 1438, 1441, 1416, 1417, 1418, 1419, 1422, 1424, 1425, 1426, 1423, 1439, 1427, 1421, 1436, 1443, 1440, 1433, 1420, 1431, 1435, 1415, 685, 688, 669, 670, 671, 672, 675, 677, 678, 679, 676, 686, 680, 674, 684, 689, 687, 682, 673, 681, 683, 668, 92, 95, 74, 75, 76, 77, 80, 82, 83, 84, 81, 93, 85, 79, 91, 96, 94, 89, 78, 86, 90, 73, 1664, 1520, 842, 728, 493, 1308, 748, 451, 530, 155, 503, 502, 1235, 399, 833, 722, 400, 339, 1245, 837, 847, 401, 1077, 959, 1274, 459, 460, 464, 458, 461, 462, 1497, 730, 950, 958, 1243, 1213, 1146, 797, 1214, 1593, 1600, 1599, 1386, 521, 1494, 1058, 382, 381, 1495, 402, 403, 404, 405, 405, 405, 405, 405, 405, 58, 1604, 1602, 1603, 1605, 1601, 1637, 1654, 1655, 1502, 1517, 1518, 813, 834, 838, 702, 723, 726, 467, 487, 490, 1054, 1062, 1065, 979, 996, 997, 1319, 1334, 1335, 72, 87, 88, 1073, 1007, 1241, 1590, 1591, 1202, 1448, 698, 139, 753, 395, 793, 647, 1119, 463, 1244, 1670, 24, 1122, 405, 405, 405, 405, 405, 853, 1117, 1116, 1114, 1115, 1118, 1113, 1112, 1043, 1044, 1044, 1044, 1044, 1044, 1120, 1203, 380, 1123, 1277, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 354, 354, 1083, 1083, 1207, 1207, 598, 598, 1585, 1585, 1049, 1049, 56, 56, 1078, 1078],
      pU = 10405,
      KU = [0];
    let TU = null;

    function wU(UU) {
      var jU;
      if (!Number.isInteger(UU) || UU <= 0 || UU >= pU || KU.includes(UU)) return null;
      if (null === TU) {
        TU = new Map;
        let UU = 0;
        for (let jU = 0; jU < FU.length; jU++) UU += FU[jU], TU.set(UU, nU[OU[jU]])
      }
      return null !== (jU = TU.get(UU)) && void 0 !== jU ? jU : ""
    }

    function qU(UU) {
      const jU = wU(UU);
      return null === jU ? null : "" === jU ? eU(55573) : eU(56825)(`./${jU}.png`)
    }
  },
  56825: (UU, jU, eU) => {
    var nU = {
      "./67.png": 56832,
      "./67_projectile_base.png": 56839,
      "./67_projectile_boosted.png": 56842,
      "./AK-47.png": 56846,
      "./AWP.png": 56854,
      "./Block-19.png": 56856,
      "./DMR.png": 56860,
      "./Deagle.png": 56863,
      "./Double-barreled.png": 56871,
      "./FMR.png": 56877,
      "./GPMG.png": 56879,
      "./M16.png": 56881,
      "./M1911.png": 56890,
      "./MP40.png": 56893,
      "./Mini Izu.png": 56902,
      "./Minigun.png": 56908,
      "./SKAR.png": 56917,
      "./Striker-12.png": 56925,
      "./TAR-21.png": 56927,
      "./VSR.png": 56936,
      "./abyss_carp.png": 56940,
      "./acorn.png": 56944,
      "./acorn_jelly.png": 56953,
      "./active_radar.png": 56955,
      "./advanced_coupler.png": 56962,
      "./aether_minnow.png": 56966,
      "./allium.png": 56973,
      "./alpha_moon_strongfish.png": 56982,
      "./amethite.png": 56987,
      "./amethite_armour_2.png": 56989,
      "./amethite_axe.png": 56995,
      "./amethite_boomerang.png": 56999,
      "./amethite_boots.png": 57004,
      "./amethite_bow.png": 57012,
      "./amethite_bow_charging_2.png": 57020,
      "./amethite_bow_charging_3.png": 57022,
      "./amethite_bow_charging_4.png": 57027,
      "./amethite_chestplate.png": 57032,
      "./amethite_club.png": 57037,
      "./amethite_crossbow.png": 57043,
      "./amethite_crossbow_charged.png": 57051,
      "./amethite_crossbow_charging_2.png": 57055,
      "./amethite_crossbow_charging_3.png": 57060,
      "./amethite_crossbow_charging_4.png": 57062,
      "./amethite_dagger.png": 57069,
      "./amethite_fragment.png": 57073,
      "./amethite_gauntlets.png": 57075,
      "./amethite_helmet.png": 57082,
      "./amethite_hoe.png": 57088,
      "./amethite_leggings.png": 57090,
      "./amethite_mace.png": 57099,
      "./amethite_pickaxe.png": 57101,
      "./amethite_shovel.png": 57105,
      "./amethite_spear.png": 57108,
      "./amethite_sword.png": 57112,
      "./amethite_whip.png": 57117,
      "./ammo.png": 57122,
      "./amphibious_buggy.png": 57128,
      "./apple.png": 57131,
      "./arc_caster.png": 57136,
      "./armored_car.png": 57138,
      "./armoured_searobin.png": 57146,
      "./arrow.png": 57148,
      "./artisan_axe.png": 57151,
      "./artisan_bench.png": 57156,
      "./artisan_shears.png": 57163,
      "./ash_lionfish.png": 57170,
      "./aspen_door.png": 57172,
      "./aspen_fence.png": 57175,
      "./aspen_fence_gate.png": 57181,
      "./aspen_item_pedestal.png": 57184,
      "./aspen_sapling.png": 57191,
      "./aspen_trapdoor.png": 57197,
      "./astral_armour_2.png": 57203,
      "./astral_blade.png": 57212,
      "./astral_boots.png": 57219,
      "./astral_bow.png": 57222,
      "./astral_bow_charging_2.png": 57231,
      "./astral_bow_charging_3.png": 57233,
      "./astral_bow_charging_4.png": 57238,
      "./astral_chestplate.png": 57240,
      "./astral_club.png": 57249,
      "./astral_crossbow.png": 57257,
      "./astral_crossbow_charged.png": 57263,
      "./astral_crossbow_charging_2.png": 57265,
      "./astral_crossbow_charging_3.png": 57269,
      "./astral_crossbow_charging_4.png": 57277,
      "./astral_dagger.png": 57285,
      "./astral_gauntlets.png": 57289,
      "./astral_guard.png": 57296,
      "./astral_handle.png": 57302,
      "./astral_helmet.png": 57307,
      "./astral_leggings.png": 57311,
      "./astral_mace.png": 57313,
      "./astral_shard.png": 57315,
      "./astral_spear.png": 57321,
      "./astral_staff.png": 57328,
      "./astral_sword.png": 57336,
      "./astral_whip.png": 57339,
      "./aura_xp_arrow.png": 57344,
      "./aura_xp_fragment.png": 57349,
      "./aura_xp_orb.png": 57354,
      "./aura_xp_potion.png": 57356,
      "./auto_miner.png": 57358,
      "./autominer_lunite.png": 57365,
      "./autumn_fern.png": 57367,
      "./azure_bluet.png": 57373,
      "./baked_potato.png": 57379,
      "./ball.png": 57385,
      "./bamboo_catfish.png": 57388,
      "./banana.png": 57394,
      "./banana_seeds.png": 57399,
      "./bandolier.png": 57405,
      "./banner_black.png": 57410,
      "./banner_blue.png": 57419,
      "./banner_brown.png": 57428,
      "./banner_cyan.png": 57431,
      "./banner_draugr.png": 57435,
      "./banner_gray.png": 57442,
      "./banner_green.png": 57444,
      "./banner_light_blue.png": 57448,
      "./banner_light_gray.png": 57451,
      "./banner_lime.png": 57453,
      "./banner_magenta.png": 57460,
      "./banner_orange.png": 57468,
      "./banner_pink.png": 57476,
      "./banner_purple.png": 57482,
      "./banner_rainbow.png": 57491,
      "./banner_red.png": 57496,
      "./banner_skull.png": 57501,
      "./banner_white.png": 57506,
      "./banner_yellow.png": 57514,
      "./barefrost_toothfish.png": 57520,
      "./barnaclejaw.png": 57526,
      "./basalt_pipefish.png": 57530,
      "./bear_spawn_orb.png": 57534,
      "./bear_spawner_block_icon.png": 57537,
      "./beef_stew.png": 57543,
      "./beetroot.png": 57546,
      "./beetroot_plant_stage0.png": 57550,
      "./beetroot_plant_stage1.png": 57559,
      "./beetroot_plant_stage2.png": 57565,
      "./beetroot_seeds.png": 57573,
      "./berry_bush_stage0.png": 57581,
      "./bin.png": 57588,
      "./biomass.png": 57597,
      "./black_balloon.png": 57606,
      "./black_bed.png": 57614,
      "./black_directional_arrow.png": 57616,
      "./black_heavy_paintball_gun.png": 57624,
      "./black_ice_rod.png": 57627,
      "./black_kart.png": 57633,
      "./black_paint_bow.png": 57635,
      "./black_paint_bow_charging_2.png": 57644,
      "./black_paint_bow_charging_3.png": 57647,
      "./black_paint_bow_charging_4.png": 57656,
      "./black_paintball.png": 57662,
      "./black_paintball_gun.png": 57664,
      "./black_popup_tower.png": 57672,
      "./black_strongbed.png": 57674,
      "./blackfin_icefish.png": 57682,
      "./blackfire_fuel_cell.png": 57688,
      "./blackwater_bream.png": 57693,
      "./blackwater_leviathan.png": 57697,
      "./blinding_pebble.png": 57699,
      "./blue_balloon.png": 57706,
      "./blue_bed.png": 57711,
      "./blue_directional_arrow.png": 57719,
      "./blue_heavy_paintball_gun.png": 57724,
      "./blue_kart.png": 57730,
      "./blue_orchid.png": 57737,
      "./blue_paint_bow.png": 57739,
      "./blue_paint_bow_charging_2.png": 57742,
      "./blue_paint_bow_charging_3.png": 57745,
      "./blue_paint_bow_charging_4.png": 57754,
      "./blue_paintball.png": 57756,
      "./blue_paintball_gun.png": 57763,
      "./blue_popup_tower.png": 57766,
      "./blue_present.png": 57774,
      "./blue_strongbed.png": 57776,
      "./blueberry_bush_stage0.png": 57785,
      "./blueberry_bush_stage1.png": 57791,
      "./blueberry_bush_stage2.png": 57800,
      "./board.png": 57804,
      "./bombfish.png": 57812,
      "./bone.png": 57814,
      "./bone_antlers_icon.png": 57818,
      "./bone_meal.png": 57825,
      "./boned_sturgeon.png": 57830,
      "./book.png": 57836,
      "./book_page.png": 57843,
      "./boomerang_fish.png": 57850,
      "./boulder_bass.png": 57854,
      "./bouncy_bomb.png": 57862,
      "./bowl.png": 57867,
      "./bowl_of_cranberries_1.png": 57875,
      "./bowl_of_cranberries_2.png": 57878,
      "./bowl_of_cranberries_3.png": 57880,
      "./bowl_of_cranberries_4.png": 57884,
      "./bowl_of_rice.png": 57888,
      "./brain_rot_arrow.png": 57890,
      "./brain_rot_potion.png": 57898,
      "./bread.png": 57903,
      "./brimstone_spikefish.png": 57907,
      "./brood_sac.png": 57914,
      "./brown_balloon.png": 57921,
      "./brown_bed.png": 57928,
      "./brown_directional_arrow.png": 57932,
      "./brown_heavy_paintball_gun.png": 57940,
      "./brown_kart.png": 57945,
      "./brown_mushroom.png": 57952,
      "./brown_paint_bow.png": 57957,
      "./brown_paint_bow_charging_2.png": 57966,
      "./brown_paint_bow_charging_3.png": 57975,
      "./brown_paint_bow_charging_4.png": 57981,
      "./brown_paintball.png": 57987,
      "./brown_paintball_gun.png": 57993,
      "./brown_popup_tower.png": 57999,
      "./brown_strongbed.png": 58005,
      "./bucket.png": 58010,
      "./bull_shark.png": 58018,
      "./camel_painting.png": 58025,
      "./camel_painting_option2.png": 58027,
      "./camel_spawn_orb.png": 58034,
      "./camel_spawner_block_icon.png": 58042,
      "./carbon_rod.png": 58051,
      "./carpet_black_icon.png": 58059,
      "./carpet_blue_icon.png": 58066,
      "./carpet_brown_icon.png": 58073,
      "./carpet_cyan_icon.png": 58077,
      "./carpet_gray_icon.png": 58079,
      "./carpet_green_icon.png": 58084,
      "./carpet_light_blue_icon.png": 58089,
      "./carpet_light_gray_icon.png": 58097,
      "./carpet_lime_icon.png": 58102,
      "./carpet_magenta_icon.png": 58105,
      "./carpet_orange_icon.png": 58111,
      "./carpet_pink_icon.png": 58116,
      "./carpet_purple_icon.png": 58121,
      "./carpet_red_icon.png": 58124,
      "./carpet_white_icon.png": 58130,
      "./carpet_yellow_icon.png": 58133,
      "./carrot.png": 58139,
      "./carrot_plant_stage0.png": 58145,
      "./carrot_plant_stage1.png": 58147,
      "./carrot_plant_stage2.png": 58154,
      "./carrot_seeds.png": 58158,
      "./catnip.png": 58165,
      "./caught_bear_default.png": 58168,
      "./caught_camel_brown.png": 58171,
      "./caught_camel_default.png": 58173,
      "./caught_cave_golem_default.png": 58179,
      "./caught_cave_golem_iron.png": 58183,
      "./caught_cow_cream.png": 58185,
      "./caught_cow_default.png": 58188,
      "./caught_crone_default.png": 58193,
      "./caught_deer_default.png": 58198,
      "./caught_diamond_goofy_golem_bare.png": 58200,
      "./caught_diamond_goofy_golem_default.png": 58209,
      "./caught_diamond_goofy_golem_flaking.png": 58218,
      "./caught_diamond_goofy_golem_patchy.png": 58225,
      "./caught_diamond_goofy_golem_shedding.png": 58233,
      "./caught_diamond_goofy_golem_stone.png": 58242,
      "./caught_diamond_guardian_default.png": 58247,
      "./caught_draugr_huntress_default.png": 58254,
      "./caught_draugr_knight_default.png": 58260,
      "./caught_draugr_reaver_default.png": 58265,
      "./caught_draugr_skeleton_default.png": 58274,
      "./caught_draugr_warper_default.png": 58282,
      "./caught_draugr_zombie_default.png": 58284,
      "./caught_draugr_zombie_longHairChestplate.png": 58289,
      "./caught_draugr_zombie_longHairClothed.png": 58297,
      "./caught_draugr_zombie_shortHairClothed.png": 58301,
      "./caught_fish.png": 58303,
      "./caught_frost_golem_default.png": 58305,
      "./caught_frost_skeleton_default.png": 58307,
      "./caught_frost_wraith_default.png": 58313,
      "./caught_frost_zombie_default.png": 58322,
      "./caught_frost_zombie_longHairChestplate.png": 58330,
      "./caught_frost_zombie_shortHairClothed.png": 58335,
      "./caught_gold_goofy_golem_bare.png": 58344,
      "./caught_gold_goofy_golem_default.png": 58353,
      "./caught_gold_goofy_golem_flaking.png": 58362,
      "./caught_gold_goofy_golem_patchy.png": 58367,
      "./caught_gold_goofy_golem_shedding.png": 58371,
      "./caught_gold_goofy_golem_stone.png": 58380,
      "./caught_gold_guardian_default.png": 58386,
      "./caught_gold_watermelon_stag_default.png": 58391,
      "./caught_gorilla_default.png": 58398,
      "./caught_horse_black.png": 58407,
      "./caught_horse_brown.png": 58413,
      "./caught_horse_cream.png": 58422,
      "./caught_horse_default.png": 58431,
      "./caught_iron_goofy_golem_bare.png": 58438,
      "./caught_iron_goofy_golem_default.png": 58447,
      "./caught_iron_goofy_golem_flaking.png": 58452,
      "./caught_iron_goofy_golem_patchy.png": 58455,
      "./caught_iron_goofy_golem_shedding.png": 58459,
      "./caught_iron_goofy_golem_stone.png": 58465,
      "./caught_iron_guardian_default.png": 58474,
      "./caught_magma_golem_default.png": 58476,
      "./caught_moonstone_goofy_golem_bare.png": 58480,
      "./caught_moonstone_goofy_golem_default.png": 58487,
      "./caught_moonstone_goofy_golem_flaking.png": 58495,
      "./caught_moonstone_goofy_golem_patchy.png": 58501,
      "./caught_moonstone_goofy_golem_shedding.png": 58508,
      "./caught_moonstone_goofy_golem_stone.png": 58517,
      "./caught_moonstone_guardian_default.png": 58525,
      "./caught_pig_default.png": 58527,
      "./caught_sheep_default.png": 58532,
      "./caught_slime_default.png": 58535,
      "./caught_spirit_bear_default.png": 58541,
      "./caught_spirit_golem_default.png": 58543,
      "./caught_spirit_gorilla_default.png": 58549,
      "./caught_spirit_stag_default.png": 58556,
      "./caught_spirit_wolf_default.png": 58562,
      "./caught_stag_default.png": 58565,
      "./caught_stalker_crimson.png": 58567,
      "./caught_stalker_default.png": 58569,
      "./caught_stalker_frost.png": 58572,
      "./caught_stalker_void.png": 58579,
      "./caught_tiki_terror_default.png": 58587,
      "./caught_tiki_terror_titan.png": 58595,
      "./caught_tiki_terror_tormentor.png": 58597,
      "./caught_tiki_terror_tyrant.png": 58601,
      "./caught_wildcat_black.png": 58608,
      "./caught_wildcat_calico.png": 58615,
      "./caught_wildcat_default.png": 58621,
      "./caught_wildcat_grey.png": 58628,
      "./caught_wildcat_leopard.png": 58630,
      "./caught_wildcat_siamese.png": 58636,
      "./caught_wildcat_tabby.png": 58643,
      "./caught_wolf_brown.png": 58648,
      "./caught_wolf_default.png": 58651,
      "./caught_wolf_grey.png": 58655,
      "./caught_wolf_spectral.png": 58659,
      "./caught_wolf_white.png": 58662,
      "./cauliflower_plant_stage0.png": 58669,
      "./cauliflower_plant_stage1.png": 58674,
      "./cauliflower_plant_stage2.png": 58683,
      "./cave_golem_spawn_orb.png": 58687,
      "./cave_golem_spawner_block_icon.png": 58690,
      "./cedar_door.png": 58699,
      "./cedar_fence.png": 58707,
      "./cedar_fence_gate.png": 58713,
      "./cedar_item_pedestal.png": 58719,
      "./cedar_sapling.png": 58723,
      "./cedar_trapdoor.png": 58726,
      "./channel_sawfish.png": 58730,
      "./chaos_potion.png": 58734,
      "./charcoal.png": 58737,
      "./cheese.png": 58739,
      "./cherry.png": 58745,
      "./cherry_door.png": 58751,
      "./cherry_fence.png": 58760,
      "./cherry_fence_gate.png": 58764,
      "./cherry_item_pedestal.png": 58770,
      "./cherry_sapling.png": 58779,
      "./cherry_trapdoor.png": 58785,
      "./chicken.png": 58791,
      "./chili_pepper.png": 58798,
      "./chili_pepper_seeds.png": 58805,
      "./choir_bell.png": 58811,
      "./chunk_map.png": 58816,
      "./cinder_leviathan.png": 58824,
      "./city_mini.png": 58826,
      "./clock_gold_early_day.png": 58833,
      "./clock_gold_early_night.png": 58836,
      "./clock_gold_late_day.png": 58838,
      "./clock_gold_late_night.png": 58845,
      "./clock_gold_midday.png": 58852,
      "./clock_gold_midnight.png": 58854,
      "./clock_gold_sunrise.png": 58859,
      "./clock_gold_sunset.png": 58868,
      "./clock_wood_early_day.png": 58875,
      "./clock_wood_early_night.png": 58881,
      "./clock_wood_late_day.png": 58890,
      "./clock_wood_late_night.png": 58898,
      "./clock_wood_midday.png": 58900,
      "./clock_wood_midnight.png": 58905,
      "./clock_wood_sunrise.png": 58907,
      "./clock_wood_sunset.png": 58916,
      "./coal.png": 58925,
      "./coastal_mullet.png": 58930,
      "./cobweb.png": 58937,
      "./coconut.png": 58939,
      "./coelacanth.png": 58946,
      "./coffee_plant_stage0.png": 58948,
      "./coffee_plant_stage1.png": 58952,
      "./coffee_plant_stage2.png": 58954,
      "./coleslaw.png": 58961,
      "./comet_beacon.png": 58968,
      "./comet_core.png": 58974,
      "./comet_shard.png": 58977,
      "./compass.png": 58979,
      "./compass_dir_10.png": 58984,
      "./compass_dir_11.png": 58991,
      "./compass_dir_12.png": 59e3,
      "./compass_dir_2.png": 59004,
      "./compass_dir_3.png": 59007,
      "./compass_dir_4.png": 59012,
      "./compass_dir_5.png": 59018,
      "./compass_dir_6.png": 59025,
      "./compass_dir_7.png": 59033,
      "./compass_dir_8.png": 59039,
      "./compass_dir_9.png": 59041,
      "./containment_plate.png": 59044,
      "./cooked_mutton.png": 59047,
      "./cooked_porkchop.png": 59055,
      "./cooked_venison.png": 59059,
      "./copper_bar.png": 59065,
      "./copper_grit.png": 59069,
      "./copper_wire.png": 59076,
      "./core_tier_2.png": 59079,
      "./core_tier_3.png": 59088,
      "./core_tier_4.png": 59092,
      "./core_tier_5.png": 59101,
      "./corn.png": 59108,
      "./corn_seeds.png": 59114,
      "./cornbread.png": 59119,
      "./cornflower.png": 59123,
      "./cotton.png": 59131,
      "./cotton_seeds.png": 59137,
      "./cow_painting.png": 59139,
      "./cow_spawn_orb.png": 59146,
      "./cow_spawner_block_icon.png": 59153,
      "./cows_milk.png": 59155,
      "./cracked_coconut.png": 59157,
      "./cranberries.png": 59159,
      "./crimson_trapdoor.png": 59168,
      "./crone_spawn_orb.png": 59171,
      "./crone_spawner_block_icon.png": 59174,
      "./crowned_flame_angelfish.png": 59179,
      "./crystal.png": 59184,
      "./crystalized_wheatfish.png": 59190,
      "./cursed_rod.png": 59192,
      "./cursemetal_armour_2.png": 59197,
      "./cursemetal_boots.png": 59204,
      "./cursemetal_chestplate.png": 59212,
      "./cursemetal_gauntlets.png": 59214,
      "./cursemetal_helmet.png": 59222,
      "./cursemetal_leggings.png": 59231,
      "./cyan_balloon.png": 59233,
      "./cyan_bed.png": 59235,
      "./cyan_directional_arrow.png": 59244,
      "./cyan_heavy_paintball_gun.png": 59250,
      "./cyan_kart.png": 59257,
      "./cyan_paint_bow.png": 59263,
      "./cyan_paint_bow_charging_2.png": 59266,
      "./cyan_paint_bow_charging_3.png": 59271,
      "./cyan_paint_bow_charging_4.png": 59277,
      "./cyan_paintball.png": 59285,
      "./cyan_paintball_gun.png": 59288,
      "./cyan_popup_tower.png": 59294,
      "./cyan_strongbed.png": 59300,
      "./dandelion.png": 59307,
      "./dangling_rope.png": 59313,
      "./dangling_vine.png": 59316,
      "./darter.png": 59323,
      "./darter_shadow.png": 59332,
      "./date_pudding.png": 59336,
      "./date_pudding_option2.png": 59339,
      "./dates.png": 59344,
      "./dates_option2.png": 59347,
      "./dead_bush.png": 59354,
      "./deep_sea_rod.png": 59361,
      "./deepbite_drill_tip.png": 59367,
      "./deepwater_lanternfish.png": 59373,
      "./deer_painting.png": 59376,
      "./deer_spawn_orb.png": 59385,
      "./deer_spawner_block_icon.png": 59393,
      "./defense_arrow.png": 59399,
      "./defense_potion.png": 59403,
      "./deposit_seed_coal.png": 59409,
      "./deposit_seed_copper.png": 59411,
      "./deposit_seed_gold.png": 59415,
      "./deposit_seed_iron.png": 59417,
      "./deposit_seed_stone.png": 59420,
      "./deposit_seed_uranium.png": 59425,
      "./deposit_seed_voltite.png": 59427,
      "./diamond.png": 59429,
      "./diamond_armour_2.png": 59432,
      "./diamond_axe.png": 59439,
      "./diamond_blade.png": 59445,
      "./diamond_boomerang.png": 59453,
      "./diamond_boots.png": 59460,
      "./diamond_bow.png": 59467,
      "./diamond_bow_charging_2.png": 59476,
      "./diamond_bow_charging_3.png": 59484,
      "./diamond_bow_charging_4.png": 59486,
      "./diamond_chestplate.png": 59492,
      "./diamond_club.png": 59495,
      "./diamond_crossbow.png": 59501,
      "./diamond_crossbow_charged.png": 59510,
      "./diamond_crossbow_charging_2.png": 59514,
      "./diamond_crossbow_charging_3.png": 59517,
      "./diamond_crossbow_charging_4.png": 59523,
      "./diamond_dagger.png": 59529,
      "./diamond_enchanting_table.png": 59536,
      "./diamond_fragment.png": 59540,
      "./diamond_gauntlets.png": 59547,
      "./diamond_goofy_golem_spawn_orb.png": 59554,
      "./diamond_goofy_golem_spawner_block_icon.png": 59559,
      "./diamond_guard.png": 59564,
      "./diamond_guardian_spawn_orb.png": 59570,
      "./diamond_guardian_spawner_block_icon.png": 59574,
      "./diamond_handle.png": 59582,
      "./diamond_helmet.png": 59591,
      "./diamond_hoe.png": 59600,
      "./diamond_key.png": 59602,
      "./diamond_leggings.png": 59604,
      "./diamond_mace.png": 59606,
      "./diamond_pickaxe.png": 59610,
      "./diamond_shovel.png": 59616,
      "./diamond_spear.png": 59622,
      "./diamond_sword.png": 59629,
      "./diamond_trophy.png": 59638,
      "./diamond_whip.png": 59644,
      "./doom_crest.png": 59652,
      "./doom_rivet.png": 59659,
      "./double_jump_arrow.png": 59664,
      "./double_jump_potion.png": 59669,
      "./draugr_huntress_spawn_orb.png": 59671,
      "./draugr_huntress_spawner_block_icon.png": 59675,
      "./draugr_knight_spawn_orb.png": 59684,
      "./draugr_knight_spawner_block_icon.png": 59689,
      "./draugr_reaver_spawn_orb.png": 59691,
      "./draugr_reaver_spawner_block_icon.png": 59700,
      "./draugr_rod.png": 59702,
      "./draugr_skeleton_spawn_orb.png": 59705,
      "./draugr_skeleton_spawner_block_icon.png": 59712,
      "./draugr_warper_spawn_orb.png": 59715,
      "./draugr_warper_spawner_block_icon.png": 59724,
      "./draugr_zombie_spawn_orb.png": 59730,
      "./draugr_zombie_spawner_block_icon.png": 59738,
      "./driftice_capelin.png": 59745,
      "./driftwood_catfish.png": 59748,
      "./dusk_moss.png": 59757,
      "./eagle_ray.png": 59766,
      "./egg.png": 59770,
      "./eldertide_leviathan.png": 59779,
      "./electric_eel.png": 59786,
      "./ellie_fish.png": 59791,
      "./ember_chub.png": 59795,
      "./embermark_wrasse.png": 59799,
      "./empty_armor_slot_boots.png": 59802,
      "./empty_armor_slot_chestplate.png": 59807,
      "./empty_armor_slot_gauntlets.png": 59814,
      "./empty_armor_slot_helmet.png": 59816,
      "./empty_armor_slot_leggings.png": 59824,
      "./empty_bottle.png": 59827,
      "./empty_fuel_cell.png": 59834,
      "./empty_spawner_block_icon.png": 59841,
      "./eviota_vader.png": 59845,
      "./explosive_paint_black.png": 59852,
      "./explosive_paint_blue.png": 59857,
      "./explosive_paint_brown.png": 59864,
      "./explosive_paint_cyan.png": 59867,
      "./explosive_paint_gray.png": 59872,
      "./explosive_paint_green.png": 59876,
      "./explosive_paint_light_blue.png": 59881,
      "./explosive_paint_light_gray.png": 59884,
      "./explosive_paint_lime.png": 59886,
      "./explosive_paint_magenta.png": 59894,
      "./explosive_paint_orange.png": 59898,
      "./explosive_paint_pink.png": 59901,
      "./explosive_paint_purple.png": 59906,
      "./explosive_paint_quick_black.png": 59914,
      "./explosive_paint_quick_blue.png": 59919,
      "./explosive_paint_quick_brown.png": 59923,
      "./explosive_paint_quick_cyan.png": 59925,
      "./explosive_paint_quick_gray.png": 59933,
      "./explosive_paint_quick_green.png": 59940,
      "./explosive_paint_quick_light_blue.png": 59948,
      "./explosive_paint_quick_light_gray.png": 59955,
      "./explosive_paint_quick_lime.png": 59957,
      "./explosive_paint_quick_magenta.png": 59960,
      "./explosive_paint_quick_orange.png": 59966,
      "./explosive_paint_quick_pink.png": 59974,
      "./explosive_paint_quick_purple.png": 59976,
      "./explosive_paint_quick_red.png": 59980,
      "./explosive_paint_quick_white.png": 59989,
      "./explosive_paint_quick_yellow.png": 59996,
      "./explosive_paint_red.png": 60002,
      "./explosive_paint_seeking_black.png": 60009,
      "./explosive_paint_seeking_blue.png": 60016,
      "./explosive_paint_seeking_brown.png": 60022,
      "./explosive_paint_seeking_cyan.png": 60024,
      "./explosive_paint_seeking_gray.png": 60031,
      "./explosive_paint_seeking_green.png": 60038,
      "./explosive_paint_seeking_light_blue.png": 60046,
      "./explosive_paint_seeking_light_gray.png": 60050,
      "./explosive_paint_seeking_lime.png": 60056,
      "./explosive_paint_seeking_magenta.png": 60061,
      "./explosive_paint_seeking_orange.png": 60063,
      "./explosive_paint_seeking_pink.png": 60070,
      "./explosive_paint_seeking_purple.png": 60075,
      "./explosive_paint_seeking_red.png": 60081,
      "./explosive_paint_seeking_white.png": 60085,
      "./explosive_paint_seeking_yellow.png": 60089,
      "./explosive_paint_sticky_black.png": 60091,
      "./explosive_paint_sticky_blue.png": 60098,
      "./explosive_paint_sticky_brown.png": 60100,
      "./explosive_paint_sticky_cyan.png": 60108,
      "./explosive_paint_sticky_gray.png": 60115,
      "./explosive_paint_sticky_green.png": 60124,
      "./explosive_paint_sticky_light_blue.png": 60126,
      "./explosive_paint_sticky_light_gray.png": 60131,
      "./explosive_paint_sticky_lime.png": 60140,
      "./explosive_paint_sticky_magenta.png": 60147,
      "./explosive_paint_sticky_orange.png": 60152,
      "./explosive_paint_sticky_pink.png": 60160,
      "./explosive_paint_sticky_purple.png": 60162,
      "./explosive_paint_sticky_red.png": 60170,
      "./explosive_paint_sticky_white.png": 60177,
      "./explosive_paint_sticky_yellow.png": 60180,
      "./explosive_paint_white.png": 60184,
      "./explosive_paint_yellow.png": 60186,
      "./extractor_pipe.png": 60190,
      "./f1_racer.png": 60195,
      "./fallen_pine_cone.png": 60197,
      "./fatBrownMushroom.png": 60201,
      "./fatRedMushroom.png": 60204,
      "./fertiliser.png": 60210,
      "./filter_pipe.png": 60212,
      "./fireball.png": 60217,
      "./firecracker.png": 60226,
      "./firecracker_black.png": 60230,
      "./firecracker_blue.png": 60239,
      "./firecracker_brown.png": 60241,
      "./firecracker_cyan.png": 60245,
      "./firecracker_gray.png": 60254,
      "./firecracker_green.png": 60257,
      "./firecracker_light_blue.png": 60260,
      "./firecracker_light_gray.png": 60263,
      "./firecracker_lime.png": 60266,
      "./firecracker_magenta.png": 60271,
      "./firecracker_orange.png": 60273,
      "./firecracker_pebble.png": 60279,
      "./firecracker_pebble_black.png": 60286,
      "./firecracker_pebble_blue.png": 60292,
      "./firecracker_pebble_brown.png": 60300,
      "./firecracker_pebble_cyan.png": 60307,
      "./firecracker_pebble_gray.png": 60309,
      "./firecracker_pebble_green.png": 60317,
      "./firecracker_pebble_light_blue.png": 60326,
      "./firecracker_pebble_light_gray.png": 60329,
      "./firecracker_pebble_lime.png": 60333,
      "./firecracker_pebble_magenta.png": 60339,
      "./firecracker_pebble_orange.png": 60341,
      "./firecracker_pebble_pink.png": 60343,
      "./firecracker_pebble_purple.png": 60348,
      "./firecracker_pebble_rainbow.png": 60350,
      "./firecracker_pebble_red.png": 60352,
      "./firecracker_pebble_white.png": 60355,
      "./firecracker_pebble_yellow.png": 60364,
      "./firecracker_pink.png": 60367,
      "./firecracker_purple.png": 60373,
      "./firecracker_rainbow.png": 60375,
      "./firecracker_red.png": 60379,
      "./firecracker_white.png": 60385,
      "./firecracker_yellow.png": 60388,
      "./fish_fillet.png": 60396,
      "./fish_n_chips.png": 60405,
      "./flashlight.png": 60407,
      "./floor_creator.png": 60413,
      "./fluid_pipe.png": 60421,
      "./flywheel.png": 60428,
      "./focus_lens.png": 60436,
      "./football.png": 60439,
      "./frag_grenade.png": 60446,
      "./fried_rice.png": 60452,
      "./frost_golem_spawn_orb.png": 60460,
      "./frost_golem_spawner_block_icon.png": 60464,
      "./frost_herring.png": 60470,
      "./frost_rod.png": 60475,
      "./frost_shard.png": 60478,
      "./frost_skeleton_spawn_orb.png": 60487,
      "./frost_skeleton_spawner_block_icon.png": 60493,
      "./frost_wolf_eel.png": 60502,
      "./frost_wraith_spawn_orb.png": 60508,
      "./frost_wraith_spawner_block_icon.png": 60514,
      "./frost_zombie_spawn_orb.png": 60517,
      "./frost_zombie_spawner_block_icon.png": 60523,
      "./frostpaint_notie.png": 60529,
      "./frozen_grenadier.png": 60531,
      "./fur.png": 60536,
      "./fur_armour_2.png": 60542,
      "./fur_chestplate.png": 60548,
      "./furnace.png": 60552,
      "./geo_armour_2.png": 60561,
      "./geo_boots.png": 60564,
      "./geo_bow.png": 60571,
      "./geo_bow_charging_2.png": 60575,
      "./geo_bow_charging_3.png": 60581,
      "./geo_bow_charging_4.png": 60588,
      "./geo_chestplate.png": 60594,
      "./geo_club.png": 60596,
      "./geo_crossbow.png": 60602,
      "./geo_crossbow_charged.png": 60608,
      "./geo_crossbow_charging_2.png": 60614,
      "./geo_crossbow_charging_3.png": 60623,
      "./geo_crossbow_charging_4.png": 60627,
      "./geo_dagger.png": 60631,
      "./geo_gauntlets.png": 60633,
      "./geo_helmet.png": 60639,
      "./geo_leggings.png": 60647,
      "./geo_mace.png": 60650,
      "./geo_shard.png": 60654,
      "./geo_spear.png": 60658,
      "./geo_staff.png": 60666,
      "./geo_sword.png": 60670,
      "./geo_whip.png": 60674,
      "./giant_grouper.png": 60679,
      "./giant_moray.png": 60686,
      "./giant_stingray.png": 60688,
      "./giant_trevally.png": 60690,
      "./glacial_lanternfish.png": 60694,
      "./glacial_silverfish.png": 60696,
      "./glistering_melon_slice.png": 60701,
      "./glistering_watermelon_slice.png": 60709,
      "./glow_dust.png": 60713,
      "./glowing_mushroom.png": 60721,
      "./glowing_soup.png": 60723,
      "./gold_antlers_icon.png": 60725,
      "./gold_armour_2.png": 60729,
      "./gold_blade.png": 60735,
      "./gold_boomerang.png": 60739,
      "./gold_bow.png": 60741,
      "./gold_bow_charging_2.png": 60743,
      "./gold_bow_charging_3.png": 60752,
      "./gold_bow_charging_4.png": 60761,
      "./gold_carrot.png": 60769,
      "./gold_club.png": 60776,
      "./gold_coin.png": 60779,
      "./gold_crop.png": 60786,
      "./gold_crossbow.png": 60790,
      "./gold_crossbow_charged.png": 60798,
      "./gold_crossbow_charging_2.png": 60800,
      "./gold_crossbow_charging_3.png": 60806,
      "./gold_crossbow_charging_4.png": 60814,
      "./gold_dagger.png": 60823,
      "./gold_enchanting_table.png": 60830,
      "./gold_fragment.png": 60838,
      "./gold_goofy_golem_spawn_orb.png": 60846,
      "./gold_goofy_golem_spawner_block_icon.png": 60855,
      "./gold_grit.png": 60860,
      "./gold_guard.png": 60866,
      "./gold_guardian_spawn_orb.png": 60869,
      "./gold_guardian_spawner_block_icon.png": 60872,
      "./gold_handle.png": 60879,
      "./gold_ingot.png": 60883,
      "./gold_key.png": 60890,
      "./gold_mace.png": 60896,
      "./gold_plate.png": 60902,
      "./gold_spear.png": 60910,
      "./gold_trophy.png": 60917,
      "./gold_watermelon_stag_spawn_orb.png": 60926,
      "./gold_watermelon_stag_spawner_block_icon.png": 60934,
      "./gold_whip.png": 60943,
      "./golden_axe.png": 60946,
      "./golden_boots.png": 60950,
      "./golden_chestplate.png": 60953,
      "./golden_gauntlets.png": 60961,
      "./golden_helmet.png": 60970,
      "./golden_hoe.png": 60972,
      "./golden_leggings.png": 60980,
      "./golden_lucky_clover.png": 60982,
      "./golden_mahseer.png": 60984,
      "./golden_pickaxe.png": 60993,
      "./golden_shovel.png": 60995,
      "./golden_sword.png": 60997,
      "./goldheart_engine.png": 61e3,
      "./golem_eye.png": 61004,
      "./golem_pickaxe.png": 61006,
      "./gorilla_spawn_orb.png": 61008,
      "./gorilla_spawner_block_icon.png": 61014,
      "./graphite.png": 61019,
      "./grass_snapper.png": 61027,
      "./gray_balloon.png": 61032,
      "./gray_bed.png": 61037,
      "./gray_heavy_paintball_gun.png": 61040,
      "./gray_kart.png": 61047,
      "./gray_paint_bow.png": 61049,
      "./gray_paint_bow_charging_2.png": 61051,
      "./gray_paint_bow_charging_3.png": 61057,
      "./gray_paint_bow_charging_4.png": 61062,
      "./gray_paintball.png": 61068,
      "./gray_paintball_gun.png": 61074,
      "./gray_popup_tower.png": 61083,
      "./gray_strongbed.png": 61085,
      "./green_balloon.png": 61087,
      "./green_bed.png": 61089,
      "./green_directional_arrow.png": 61097,
      "./green_heavy_paintball_gun.png": 61103,
      "./green_kart.png": 61111,
      "./green_paint_bow.png": 61120,
      "./green_paint_bow_charging_2.png": 61129,
      "./green_paint_bow_charging_3.png": 61135,
      "./green_paint_bow_charging_4.png": 61144,
      "./green_paintball.png": 61151,
      "./green_paintball_gun.png": 61153,
      "./green_popup_tower.png": 61157,
      "./green_present.png": 61163,
      "./green_strongbed.png": 61165,
      "./greenfin_loach.png": 61174,
      "./grenade_launcher.png": 61179,
      "./grey_directional_arrow.png": 61186,
      "./hang_glider.png": 61190,
      "./hang_glider_diamond.png": 61193,
      "./hang_glider_gold.png": 61196,
      "./hang_glider_iron.png": 61199,
      "./haste_arrow.png": 61204,
      "./haste_potion.png": 61206,
      "./hatchetfish.png": 61210,
      "./heal_arrow.png": 61219,
      "./heal_potion.png": 61221,
      "./heat_exchanger.png": 61227,
      "./heat_resistance_arrow.png": 61232,
      "./heat_resistance_potion.png": 61236,
      "./heatwarp_flounder.png": 61240,
      "./homing_beacon.png": 61247,
      "./horse_painting.png": 61254,
      "./horse_spawn_orb.png": 61259,
      "./horse_spawner_block_icon.png": 61268,
      "./hovercraft.png": 61272,
      "./ice_bridge.png": 61278,
      "./ice_spined_notothenia.png": 61281,
      "./iceball.png": 61284,
      "./iceshelf_skate.png": 61291,
      "./icy_sculpin.png": 61300,
      "./inactive_radar.png": 61306,
      "./instant_damage_arrow.png": 61311,
      "./instant_damage_potion.png": 61315,
      "./invisibility_arrow.png": 61318,
      "./invisibility_potion.png": 61327,
      "./iron_armour_2.png": 61336,
      "./iron_axe.png": 61340,
      "./iron_blade.png": 61346,
      "./iron_boomerang.png": 61349,
      "./iron_boots.png": 61353,
      "./iron_bow.png": 61361,
      "./iron_bow_charging_2.png": 61365,
      "./iron_bow_charging_3.png": 61371,
      "./iron_bow_charging_4.png": 61375,
      "./iron_chestplate.png": 61377,
      "./iron_club.png": 61382,
      "./iron_crossbow.png": 61385,
      "./iron_crossbow_charged.png": 61391,
      "./iron_crossbow_charging_2.png": 61400,
      "./iron_crossbow_charging_3.png": 61405,
      "./iron_crossbow_charging_4.png": 61411,
      "./iron_dagger.png": 61413,
      "./iron_enchanting_table.png": 61419,
      "./iron_fragment.png": 61423,
      "./iron_gauntlets.png": 61426,
      "./iron_goofy_golem_spawn_orb.png": 61429,
      "./iron_goofy_golem_spawner_block_icon.png": 61432,
      "./iron_grit.png": 61434,
      "./iron_guard.png": 61437,
      "./iron_guardian_spawn_orb.png": 61439,
      "./iron_guardian_spawner_block_icon.png": 61443,
      "./iron_hammer.png": 61447,
      "./iron_handle.png": 61450,
      "./iron_helmet.png": 61456,
      "./iron_hoe.png": 61458,
      "./iron_ingot.png": 61465,
      "./iron_key.png": 61472,
      "./iron_ladder.png": 61478,
      "./iron_leggings.png": 61482,
      "./iron_mace.png": 61491,
      "./iron_pickaxe.png": 61499,
      "./iron_plate.png": 61504,
      "./iron_shovel.png": 61511,
      "./iron_spear.png": 61518,
      "./iron_sword.png": 61520,
      "./iron_trapdoor.png": 61522,
      "./iron_trophy.png": 61526,
      "./iron_whip.png": 61534,
      "./jet_armour_2.png": 61541,
      "./jetpack.png": 61550,
      "./job_application.png": 61556,
      "./john_beef.png": 61564,
      "./jump_arrow.png": 61567,
      "./jump_pad.png": 61574,
      "./jump_pad_strong.png": 61578,
      "./jump_pad_super.png": 61587,
      "./jump_pad_weak.png": 61591,
      "./jump_potion.png": 61597,
      "./jungle_door.png": 61604,
      "./jungle_fence.png": 61606,
      "./jungle_fence_gate.png": 61615,
      "./jungle_item_pedestal.png": 61621,
      "./jungle_rod.png": 61625,
      "./jungle_sapling.png": 61634,
      "./jungle_spinefish.png": 61637,
      "./jungle_tall_grass_bottom.png": 61646,
      "./jungle_tall_grass_top.png": 61653,
      "./jungle_trapdoor.png": 61658,
      "./kingly_amethite_armour_2.png": 61667,
      "./kingly_amethite_boots.png": 61671,
      "./kingly_amethite_chestplate.png": 61674,
      "./kingly_amethite_gauntlets.png": 61678,
      "./kingly_amethite_helmet.png": 61684,
      "./kingly_amethite_leggings.png": 61691,
      "./kingly_diamond_armour_2.png": 61694,
      "./kingly_diamond_boots.png": 61700,
      "./kingly_diamond_chestplate.png": 61709,
      "./kingly_diamond_gauntlets.png": 61715,
      "./kingly_diamond_helmet.png": 61724,
      "./kingly_diamond_leggings.png": 61732,
      "./knight_heart.png": 61741,
      "./knight_sword.png": 61745,
      "./knockback_arrow.png": 61749,
      "./knockback_potion.png": 61751,
      "./ladder_aspen.png": 61759,
      "./ladder_cedar.png": 61768,
      "./ladder_cherry.png": 61776,
      "./ladder_jungle.png": 61779,
      "./ladder_mango.png": 61782,
      "./ladder_maple.png": 61789,
      "./ladder_palm.png": 61795,
      "./ladder_pear.png": 61802,
      "./ladder_pine.png": 61806,
      "./ladder_plum.png": 61811,
      "./ladder_spectral.png": 61817,
      "./landing_pad.png": 61826,
      "./lantern.png": 61831,
      "./lava_bucket.png": 61839,
      "./lavaflow_trout.png": 61845,
      "./lavawake_slopefish.png": 61850,
      "./leaf_bed.png": 61857,
      "./leather.png": 61859,
      "./lettuce.png": 61868,
      "./lettuce_plant_stage0.png": 61874,
      "./lettuce_plant_stage1.png": 61879,
      "./lettuce_plant_stage2.png": 61882,
      "./light_blue_balloon.png": 61890,
      "./light_blue_bed.png": 61897,
      "./light_blue_car.png": 61900,
      "./light_blue_directional_arrow.png": 61906,
      "./light_blue_heavy_paintball_gun.png": 61912,
      "./light_blue_kart.png": 61915,
      "./light_blue_paint_bow.png": 61918,
      "./light_blue_paint_bow_charging_2.png": 61927,
      "./light_blue_paint_bow_charging_3.png": 61935,
      "./light_blue_paint_bow_charging_4.png": 61938,
      "./light_blue_paintball.png": 61947,
      "./light_blue_paintball_gun.png": 61952,
      "./light_blue_popup_tower.png": 61956,
      "./light_blue_strongbed.png": 61964,
      "./light_gray_balloon.png": 61967,
      "./light_gray_bed.png": 61969,
      "./light_gray_heavy_paintball_gun.png": 61975,
      "./light_gray_kart.png": 61983,
      "./light_gray_paint_bow.png": 61986,
      "./light_gray_paint_bow_charging_2.png": 61990,
      "./light_gray_paint_bow_charging_3.png": 61992,
      "./light_gray_paint_bow_charging_4.png": 61995,
      "./light_gray_paintball.png": 62003,
      "./light_gray_paintball_gun.png": 62009,
      "./light_gray_popup_tower.png": 62018,
      "./light_gray_strongbed.png": 62025,
      "./light_grey_directional_arrow.png": 62031,
      "./lily_of_the_valley.png": 62036,
      "./lily_pad.png": 62045,
      "./lime_balloon.png": 62049,
      "./lime_bed.png": 62056,
      "./lime_directional_arrow.png": 62063,
      "./lime_heavy_paintball_gun.png": 62068,
      "./lime_kart.png": 62072,
      "./lime_paint_bow.png": 62081,
      "./lime_paint_bow_charging_2.png": 62088,
      "./lime_paint_bow_charging_3.png": 62093,
      "./lime_paint_bow_charging_4.png": 62099,
      "./lime_paintball.png": 62101,
      "./lime_paintball_gun.png": 62109,
      "./lime_popup_tower.png": 62112,
      "./lime_strongbed.png": 62119,
      "./logic_board.png": 62121,
      "./lucky_armour_upgrade.png": 62124,
      "./lucky_bomb.png": 62133,
      "./lucky_clover.png": 62135,
      "./lucky_rod.png": 62140,
      "./lucky_sword_upgrade.png": 62148,
      "./lucky_tools_upgrade.png": 62156,
      "./lunite.png": 62163,
      "./machine_hull.png": 62171,
      "./machine_parts.png": 62180,
      "./magenta_balloon.png": 62183,
      "./magenta_bed.png": 62187,
      "./magenta_directional_arrow.png": 62196,
      "./magenta_heavy_paintball_gun.png": 62201,
      "./magenta_kart.png": 62207,
      "./magenta_paint_bow.png": 62215,
      "./magenta_paint_bow_charging_2.png": 62219,
      "./magenta_paint_bow_charging_3.png": 62227,
      "./magenta_paint_bow_charging_4.png": 62236,
      "./magenta_paintball.png": 62238,
      "./magenta_paintball_gun.png": 62240,
      "./magenta_popup_tower.png": 62248,
      "./magenta_strongbed.png": 62256,
      "./magma_golem_spawn_orb.png": 62264,
      "./magma_golem_spawner_block_icon.png": 62269,
      "./magma_sardinella.png": 62273,
      "./magma_trout.png": 62281,
      "./magmasteel.png": 62286,
      "./magmasteel_armour_2.png": 62292,
      "./magmasteel_axe.png": 62296,
      "./magmasteel_blade.png": 62301,
      "./magmasteel_boomerang.png": 62310,
      "./magmasteel_boots.png": 62316,
      "./magmasteel_bow.png": 62321,
      "./magmasteel_bow_charging_2.png": 62323,
      "./magmasteel_bow_charging_3.png": 62326,
      "./magmasteel_bow_charging_4.png": 62331,
      "./magmasteel_chestplate.png": 62334,
      "./magmasteel_club.png": 62341,
      "./magmasteel_crossbow.png": 62346,
      "./magmasteel_crossbow_charged.png": 62352,
      "./magmasteel_crossbow_charging_2.png": 62358,
      "./magmasteel_crossbow_charging_3.png": 62362,
      "./magmasteel_crossbow_charging_4.png": 62368,
      "./magmasteel_dagger.png": 62376,
      "./magmasteel_fragment.png": 62385,
      "./magmasteel_gauntlets.png": 62390,
      "./magmasteel_guard.png": 62392,
      "./magmasteel_handle.png": 62400,
      "./magmasteel_helmet.png": 62404,
      "./magmasteel_hoe.png": 62409,
      "./magmasteel_leggings.png": 62413,
      "./magmasteel_mace.png": 62420,
      "./magmasteel_pickaxe.png": 62427,
      "./magmasteel_shovel.png": 62434,
      "./magmasteel_spear.png": 62441,
      "./magmasteel_sword.png": 62450,
      "./magmasteel_whip.png": 62453,
      "./magmaward_fuel.png": 62457,
      "./mangler_catfish.png": 62461,
      "./mango.png": 62467,
      "./mango_door.png": 62471,
      "./mango_fence.png": 62475,
      "./mango_fence_gate.png": 62478,
      "./mango_item_pedestal.png": 62487,
      "./mango_sapling.png": 62494,
      "./mango_trapdoor.png": 62500,
      "./mangrove_herring.png": 62502,
      "./maple_door.png": 62504,
      "./maple_fence.png": 62507,
      "./maple_fence_gate.png": 62510,
      "./maple_planks_bridge.png": 62515,
      "./maple_sapling.png": 62524,
      "./maple_trapdoor.png": 62533,
      "./marbled_moray_cod.png": 62537,
      "./master_rod.png": 62543,
      "./meaty_bone.png": 62546,
      "./medkit.png": 62553,
      "./melon_seeds.png": 62555,
      "./melon_slice.png": 62559,
      "./merger_pipe.png": 62565,
      "./messy_stone_bridge.png": 62567,
      "./military_armour_2.png": 62574,
      "./military_boots.png": 62576,
      "./military_chestplate.png": 62584,
      "./military_gauntlets.png": 62592,
      "./military_helmet.png": 62597,
      "./military_leggings.png": 62602,
      "./milk_arrow.png": 62611,
      "./milk_potion.png": 62618,
      "./mining_grenade.png": 62623,
      "./mining_helmet.png": 62627,
      "./mining_yield_arrow.png": 62629,
      "./mining_yield_potion.png": 62636,
      "./mireback_carp.png": 62639,
      "./mob_cage.png": 62644,
      "./mob_cage_filled.png": 62652,
      "./mob_capsule.png": 62659,
      "./mob_capsule_filled.png": 62665,
      "./mob_catcher.png": 62673,
      "./molten_cog.png": 62680,
      "./molten_lotella_cod.png": 62689,
      "./molten_magma_rod.png": 62692,
      "./monster_truck.png": 62697,
      "./moonfish.png": 62699,
      "./moonlit_boomerang_fish.png": 62701,
      "./moonstone.png": 62705,
      "./moonstone_axe.png": 62708,
      "./moonstone_blade.png": 62717,
      "./moonstone_boomerang.png": 62725,
      "./moonstone_club.png": 62730,
      "./moonstone_dagger.png": 62737,
      "./moonstone_dust.png": 62746,
      "./moonstone_fragment.png": 62749,
      "./moonstone_goofy_golem_spawn_orb.png": 62751,
      "./moonstone_goofy_golem_spawner_block_icon.png": 62754,
      "./moonstone_guard.png": 62761,
      "./moonstone_guardian_spawn_orb.png": 62765,
      "./moonstone_guardian_spawner_block_icon.png": 62772,
      "./moonstone_handle.png": 62780,
      "./moonstone_mace.png": 62788,
      "./moonstone_orb.png": 62791,
      "./moonstone_pickaxe.png": 62799,
      "./moonstone_pupfish.png": 62807,
      "./moonstone_remote.png": 62809,
      "./moonstone_remote_explosive.png": 62817,
      "./moonstone_spear.png": 62821,
      "./moonstone_sword.png": 62824,
      "./moonstone_trophy.png": 62827,
      "./moonstone_whip.png": 62835,
      "./mossback_arapaima.png": 62838,
      "./motor.png": 62842,
      "./motorcycle.png": 62845,
      "./mudbelly_tilapia.png": 62854,
      "./mudline_perch.png": 62860,
      "./murk_stingray.png": 62866,
      "./murkborne_ray.png": 62875,
      "./muscle_car.png": 62877,
      "./mushroom_soup.png": 62881,
      "./mythic_rod.png": 62890,
      "./name_tag.png": 62899,
      "./needlefish.png": 62901,
      "./net.png": 62905,
      "./netherite_hoe.png": 62910,
      "./night_vision_soup.png": 62917,
      "./nomai_moray.png": 62923,
      "./northern_wolffish.png": 62931,
      "./noticeboard.png": 62939,
      "./noticeboard_standing.png": 62945,
      "./noticeboard_standing_bottom.png": 62947,
      "./noticeboard_standing_bottom_left.png": 62954,
      "./noticeboard_standing_bottom_right.png": 62958,
      "./noticeboard_standing_left.png": 62965,
      "./noticeboard_standing_leg.png": 62971,
      "./noticeboard_standing_right.png": 62979,
      "./noticeboard_standing_top.png": 62983,
      "./noticeboard_standing_top_left.png": 62992,
      "./noticeboard_standing_top_right.png": 62996,
      "./noticeboard_wall.png": 63003,
      "./noticeboard_wall_bottom.png": 63009,
      "./noticeboard_wall_bottom_left.png": 63013,
      "./noticeboard_wall_bottom_right.png": 63017,
      "./noticeboard_wall_left.png": 63026,
      "./noticeboard_wall_right.png": 63031,
      "./noticeboard_wall_top.png": 63034,
      "./noticeboard_wall_top_left.png": 63040,
      "./noticeboard_wall_top_right.png": 63049,
      "./nova_armour_2.png": 63054,
      "./nova_blade.png": 63059,
      "./nova_boots.png": 63066,
      "./nova_chestplate.png": 63069,
      "./nova_gauntlets.png": 63077,
      "./nova_helmet.png": 63081,
      "./nova_jet_armour_2.png": 63083,
      "./nova_jetpack.png": 63088,
      "./nova_leggings.png": 63096,
      "./nova_matter.png": 63098,
      "./nova_multitool.png": 63101,
      "./nova_trophy.png": 63106,
      "./nova_upgrade.png": 63108,
      "./nova_wrench.png": 63114,
      "./oak_boat.png": 63123,
      "./oarfish.png": 63130,
      "./oats.png": 63134,
      "./obsidian_boat.png": 63139,
      "./obsidian_rod.png": 63144,
      "./off_roader.png": 63150,
      "./omelette.png": 63154,
      "./onion.png": 63156,
      "./orange_balloon.png": 63164,
      "./orange_bed.png": 63166,
      "./orange_directional_arrow.png": 63168,
      "./orange_heavy_paintball_gun.png": 63171,
      "./orange_kart.png": 63180,
      "./orange_paint_bow.png": 63183,
      "./orange_paint_bow_charging_2.png": 63186,
      "./orange_paint_bow_charging_3.png": 63192,
      "./orange_paint_bow_charging_4.png": 63198,
      "./orange_paintball.png": 63202,
      "./orange_paintball_gun.png": 63209,
      "./orange_popup_tower.png": 63213,
      "./orange_strongbed.png": 63216,
      "./orange_tulip.png": 63219,
      "./ore_lens.png": 63228,
      "./oxeye_daisy.png": 63230,
      "./paleice_rockcod.png": 63235,
      "./palm_door.png": 63241,
      "./palm_fence.png": 63248,
      "./palm_fence_gate.png": 63250,
      "./palm_item_pedestal.png": 63257,
      "./palm_sapling.png": 63259,
      "./palm_trapdoor.png": 63267,
      "./parsnip_plant_stage0.png": 63272,
      "./parsnip_plant_stage1.png": 63277,
      "./parsnip_plant_stage2.png": 63286,
      "./pear.png": 63288,
      "./pear_door.png": 63294,
      "./pear_fence.png": 63300,
      "./pear_fence_gate.png": 63306,
      "./pear_item_pedestal.png": 63312,
      "./pear_sapling.png": 63315,
      "./pear_trapdoor.png": 63320,
      "./pearlescent_moonfish.png": 63326,
      "./pebble.png": 63334,
      "./permafrost_halibut.png": 63339,
      "./pig_painting.png": 63347,
      "./pig_spawn_orb.png": 63354,
      "./pig_spawner_block_icon.png": 63357,
      "./pine_door.png": 63360,
      "./pine_fence.png": 63363,
      "./pine_fence_gate.png": 63372,
      "./pine_fern.png": 63378,
      "./pine_grass.png": 63380,
      "./pine_item_pedestal.png": 63384,
      "./pine_sapling.png": 63392,
      "./pine_trapdoor.png": 63399,
      "./pink_balloon.png": 63406,
      "./pink_bed.png": 63408,
      "./pink_directional_arrow.png": 63415,
      "./pink_heavy_paintball_gun.png": 63423,
      "./pink_kart.png": 63425,
      "./pink_paint_bow.png": 63427,
      "./pink_paint_bow_charging_2.png": 63436,
      "./pink_paint_bow_charging_3.png": 63442,
      "./pink_paint_bow_charging_4.png": 63444,
      "./pink_paintball.png": 63452,
      "./pink_paintball_gun.png": 63456,
      "./pink_popup_tower.png": 63460,
      "./pink_strongbed.png": 63468,
      "./pink_tulip.png": 63473,
      "./pipe.png": 63481,
      "./pithead.png": 63488,
      "./placeholder.png": 63493,
      "./plum.png": 63498,
      "./plum_door.png": 63503,
      "./plum_fence.png": 63507,
      "./plum_fence_gate.png": 63516,
      "./plum_item_pedestal.png": 63524,
      "./plum_sapling.png": 63533,
      "./plum_trapdoor.png": 63536,
      "./plutonium_pellet.png": 63540,
      "./pocket_terminal.png": 63545,
      "./poison.png": 63548,
      "./poison_arrow.png": 63550,
      "./polarflash_electron.png": 63556,
      "./police_car.png": 63564,
      "./poop.png": 63572,
      "./poppy.png": 63574,
      "./porridge.png": 63583,
      "./potato_plant_stage0.png": 63588,
      "./potato_plant_stage1.png": 63594,
      "./potato_plant_stage2.png": 63600,
      "./potato_seeds.png": 63608,
      "./potion.png": 63616,
      "./potion_table.png": 63625,
      "./power_coupler.png": 63628,
      "./pull_charm.png": 63630,
      "./pumpkin_pie.png": 63633,
      "./pumpkin_seeds.png": 63641,
      "./purple_balloon.png": 63647,
      "./purple_bed.png": 63653,
      "./purple_directional_arrow.png": 63659,
      "./purple_heavy_paintball_gun.png": 63667,
      "./purple_kart.png": 63673,
      "./purple_paint_bow.png": 63678,
      "./purple_paint_bow_charging_2.png": 63685,
      "./purple_paint_bow_charging_3.png": 63688,
      "./purple_paint_bow_charging_4.png": 63696,
      "./purple_paintball.png": 63703,
      "./purple_paintball_gun.png": 63711,
      "./purple_popup_tower.png": 63717,
      "./purple_strongbed.png": 63724,
      "./pyroclast_eel.png": 63731,
      "./pyroscale_grouper.png": 63740,
      "./radiant_spark.png": 63749,
      "./rainbow_guppy.png": 63757,
      "./raw_beef.png": 63762,
      "./raw_copper.png": 63770,
      "./raw_gold.png": 63776,
      "./raw_iron.png": 63780,
      "./raw_mutton.png": 63786,
      "./raw_porkchop.png": 63793,
      "./raw_potato.png": 63800,
      "./raw_uranium.png": 63803,
      "./raw_venison.png": 63809,
      "./raw_voltite.png": 63811,
      "./reactor_blueprint.png": 63815,
      "./recall_beacon.png": 63822,
      "./red_balloon.png": 63827,
      "./red_bed.png": 63836,
      "./red_cabbage.png": 63839,
      "./red_cabbage_stage0.png": 63842,
      "./red_cabbage_stage1.png": 63845,
      "./red_cabbage_stage2.png": 63847,
      "./red_directional_arrow.png": 63851,
      "./red_heavy_paintball_gun.png": 63857,
      "./red_kart.png": 63863,
      "./red_mushroom.png": 63867,
      "./red_paint_bow.png": 63873,
      "./red_paint_bow_charging_2.png": 63882,
      "./red_paint_bow_charging_3.png": 63885,
      "./red_paint_bow_charging_4.png": 63888,
      "./red_paintball.png": 63893,
      "./red_paintball_gun.png": 63896,
      "./red_popup_tower.png": 63902,
      "./red_present.png": 63904,
      "./red_pyreside.png": 63910,
      "./red_snapper.png": 63915,
      "./red_strongbed.png": 63917,
      "./red_tulip.png": 63925,
      "./reedglass_minnow.png": 63934,
      "./reef_sardine.png": 63942,
      "./regen_arrow.png": 63948,
      "./regen_potion.png": 63956,
      "./reinforced_ball.png": 63961,
      "./reinforced_pebble.png": 63965,
      "./relay_coil.png": 63969,
      "./rice.png": 63978,
      "./rice_seeds.png": 63983,
      "./rimesnouted_lancetfish.png": 63990,
      "./river_water_bucket.png": 63993,
      "./roast_dinner.png": 63999,
      "./rocket.png": 64007,
      "./root_flounder.png": 64013,
      "./root_perch.png": 64021,
      "./rotslab_eel.png": 64027,
      "./rotten_brain.png": 64029,
      "./rotten_flesh.png": 64036,
      "./rpg.png": 64041,
      "./rubellite.png": 64044,
      "./rubellite_armour_2.png": 64050,
      "./rubellite_axe.png": 64058,
      "./rubellite_boomerang.png": 64067,
      "./rubellite_boots.png": 64076,
      "./rubellite_bow.png": 64080,
      "./rubellite_bow_charging_2.png": 64089,
      "./rubellite_bow_charging_3.png": 64093,
      "./rubellite_bow_charging_4.png": 64096,
      "./rubellite_chestplate.png": 64102,
      "./rubellite_club.png": 64105,
      "./rubellite_crossbow.png": 64112,
      "./rubellite_crossbow_charged.png": 64120,
      "./rubellite_crossbow_charging_2.png": 64126,
      "./rubellite_crossbow_charging_3.png": 64134,
      "./rubellite_crossbow_charging_4.png": 64138,
      "./rubellite_dagger.png": 64145,
      "./rubellite_fragment.png": 64153,
      "./rubellite_gauntlets.png": 64156,
      "./rubellite_helmet.png": 64161,
      "./rubellite_hoe.png": 64170,
      "./rubellite_leggings.png": 64176,
      "./rubellite_mace.png": 64180,
      "./rubellite_pickaxe.png": 64188,
      "./rubellite_shovel.png": 64195,
      "./rubellite_spear.png": 64203,
      "./rubellite_sword.png": 64208,
      "./rubellite_whip.png": 64210,
      "./rust_scad.png": 64216,
      "./rusty_rod.png": 64218,
      "./saddle.png": 64226,
      "./salad.png": 64231,
      "./salvaging_table.png": 64238,
      "./sandbelly_piranha.png": 64246,
      "./sanguine_armour_2.png": 64249,
      "./sanguine_blade.png": 64252,
      "./sanguine_boots.png": 64260,
      "./sanguine_bow.png": 64263,
      "./sanguine_bow_charging_2.png": 64265,
      "./sanguine_bow_charging_3.png": 64267,
      "./sanguine_bow_charging_4.png": 64272,
      "./sanguine_chestplate.png": 64277,
      "./sanguine_club.png": 64281,
      "./sanguine_crossbow.png": 64287,
      "./sanguine_crossbow_charged.png": 64290,
      "./sanguine_crossbow_charging_2.png": 64292,
      "./sanguine_crossbow_charging_3.png": 64298,
      "./sanguine_crossbow_charging_4.png": 64300,
      "./sanguine_dagger.png": 64306,
      "./sanguine_gauntlets.png": 64315,
      "./sanguine_guard.png": 64320,
      "./sanguine_handle.png": 64325,
      "./sanguine_helmet.png": 64331,
      "./sanguine_leggings.png": 64335,
      "./sanguine_mace.png": 64339,
      "./sanguine_shard.png": 64342,
      "./sanguine_spear.png": 64346,
      "./sanguine_staff.png": 64350,
      "./sanguine_sword.png": 64353,
      "./sanguine_whip.png": 64358,
      "./scorched_sunfish.png": 64363,
      "./scored_dace.png": 64365,
      "./seahorse.png": 64368,
      "./serpentite.png": 64376,
      "./serpentite_armour_2.png": 64380,
      "./serpentite_axe.png": 64388,
      "./serpentite_boomerang.png": 64394,
      "./serpentite_boots.png": 64400,
      "./serpentite_bow.png": 64402,
      "./serpentite_bow_charging_2.png": 64410,
      "./serpentite_bow_charging_3.png": 64416,
      "./serpentite_bow_charging_4.png": 64422,
      "./serpentite_chestplate.png": 64425,
      "./serpentite_club.png": 64428,
      "./serpentite_crossbow.png": 64432,
      "./serpentite_crossbow_charged.png": 64439,
      "./serpentite_crossbow_charging_2.png": 64448,
      "./serpentite_crossbow_charging_3.png": 64456,
      "./serpentite_crossbow_charging_4.png": 64465,
      "./serpentite_dagger.png": 64471,
      "./serpentite_fragment.png": 64475,
      "./serpentite_gauntlets.png": 64484,
      "./serpentite_helmet.png": 64487,
      "./serpentite_hoe.png": 64494,
      "./serpentite_leggings.png": 64502,
      "./serpentite_mace.png": 64508,
      "./serpentite_pickaxe.png": 64517,
      "./serpentite_shovel.png": 64519,
      "./serpentite_spear.png": 64527,
      "./serpentite_sword.png": 64531,
      "./serpentite_whip.png": 64533,
      "./shadeback_ray.png": 64539,
      "./shadow_rose.png": 64544,
      "./shears.png": 64546,
      "./sheep_painting.png": 64555,
      "./sheep_spawn_orb.png": 64560,
      "./sheep_spawner_block_icon.png": 64562,
      "./sheeps_milk.png": 64568,
      "./shield_arrow.png": 64571,
      "./shield_potion.png": 64574,
      "./showcase.png": 64583,
      "./siege_core.png": 64590,
      "./silver_dragonfish.png": 64598,
      "./sky_pack.png": 64603,
      "./slime_spawn_orb.png": 64607,
      "./slime_spawner_block_icon.png": 64614,
      "./slime_trail.png": 64616,
      "./slowness_arrow.png": 64621,
      "./slowness_potion.png": 64624,
      "./small_cactus.png": 64631,
      "./small_pod_black_icon.png": 64638,
      "./small_pod_blue_icon.png": 64640,
      "./small_pod_brown_icon.png": 64645,
      "./small_pod_cyan_icon.png": 64651,
      "./small_pod_gray_icon.png": 64654,
      "./small_pod_green_icon.png": 64660,
      "./small_pod_light_blue_icon.png": 64664,
      "./small_pod_light_gray_icon.png": 64672,
      "./small_pod_lime_icon.png": 64679,
      "./small_pod_magenta_icon.png": 64688,
      "./small_pod_orange_icon.png": 64696,
      "./small_pod_pink_icon.png": 64699,
      "./small_pod_purple_icon.png": 64703,
      "./small_pod_red_icon.png": 64709,
      "./small_pod_white_icon.png": 64716,
      "./small_pod_yellow_icon.png": 64720,
      "./smoke_grenade.png": 64724,
      "./snakehead.png": 64729,
      "./snow_haddock.png": 64733,
      "./snowball.png": 64736,
      "./snowdash.png": 64739,
      "./solar_panel.png": 64741,
      "./spectral_armour_2.png": 64743,
      "./spectral_boots.png": 64751,
      "./spectral_bow.png": 64756,
      "./spectral_bow_charging_2.png": 64761,
      "./spectral_bow_charging_3.png": 64765,
      "./spectral_bow_charging_4.png": 64774,
      "./spectral_chestplate.png": 64782,
      "./spectral_club.png": 64784,
      "./spectral_crossbow.png": 64789,
      "./spectral_crossbow_charged.png": 64793,
      "./spectral_crossbow_charging_2.png": 64800,
      "./spectral_crossbow_charging_3.png": 64808,
      "./spectral_crossbow_charging_4.png": 64813,
      "./spectral_dagger.png": 64820,
      "./spectral_door.png": 64826,
      "./spectral_fence.png": 64828,
      "./spectral_fence_gate.png": 64831,
      "./spectral_gauntlets.png": 64837,
      "./spectral_grass.png": 64841,
      "./spectral_helmet.png": 64845,
      "./spectral_item_pedestal.png": 64848,
      "./spectral_leggings.png": 64854,
      "./spectral_mace.png": 64861,
      "./spectral_sapling.png": 64864,
      "./spectral_shard.png": 64867,
      "./spectral_spear.png": 64875,
      "./spectral_staff.png": 64882,
      "./spectral_sword.png": 64888,
      "./spectral_trapdoor.png": 64891,
      "./spectral_whip.png": 64898,
      "./speed_arrow.png": 64902,
      "./speed_potion.png": 64905,
      "./speed_rod.png": 64909,
      "./speedboat.png": 64911,
      "./spent_pellet.png": 64914,
      "./spiked_boots.png": 64923,
      "./spikes_diamond.png": 64927,
      "./spikes_gold.png": 64934,
      "./spikes_iron.png": 64938,
      "./spikes_kill.png": 64944,
      "./spikes_stone.png": 64949,
      "./spikes_wood.png": 64954,
      "./spined_stickleback.png": 64959,
      "./spirit_bear_spawn_orb.png": 64966,
      "./spirit_bear_spawner_block_icon.png": 64975,
      "./spirit_golem_spawn_orb.png": 64979,
      "./spirit_golem_spawner_block_icon.png": 64983,
      "./spirit_gorilla_spawn_orb.png": 64991,
      "./spirit_gorilla_spawner_block_icon.png": 64998,
      "./spirit_saddle.png": 65007,
      "./spirit_stag_spawn_orb.png": 65016,
      "./spirit_stag_spawner_block_icon.png": 65019,
      "./spirit_wolf_spawn_orb.png": 65021,
      "./spirit_wolf_spawner_block_icon.png": 65025,
      "./splash_aura_xp_potion.png": 65029,
      "./splash_brain_rot_potion.png": 65038,
      "./splash_defense_potion.png": 65043,
      "./splash_double_jump_potion.png": 65047,
      "./splash_haste_potion.png": 65052,
      "./splash_heal_potion.png": 65058,
      "./splash_heat_resistance_potion.png": 65065,
      "./splash_instant_damage_potion.png": 65068,
      "./splash_invisibility_potion.png": 65071,
      "./splash_jump_potion.png": 65080,
      "./splash_knockback_potion.png": 65083,
      "./splash_milk_potion.png": 65087,
      "./splash_mining_yield_potion.png": 65092,
      "./splash_poison.png": 65098,
      "./splash_regen_potion.png": 65105,
      "./splash_shield_potion.png": 65107,
      "./splash_slowness_potion.png": 65113,
      "./splash_speed_potion.png": 65118,
      "./splash_strength_potion.png": 65123,
      "./splash_weakness_potion.png": 65125,
      "./splash_x_ray_vision_potion.png": 65129,
      "./splitter_pipe.png": 65138,
      "./stag_spawn_orb.png": 65141,
      "./stag_spawner_block_icon.png": 65150,
      "./stalker_spawn_orb.png": 65154,
      "./stalker_spawner_block_icon.png": 65163,
      "./star_alloy.png": 65165,
      "./starbore_drill.png": 65167,
      "./steak.png": 65173,
      "./steel_bar.png": 65181,
      "./stick.png": 65190,
      "./still_lava_bucket.png": 65197,
      "./still_water_bucket.png": 65206,
      "./stone_axe.png": 65208,
      "./stone_blade.png": 65214,
      "./stone_boomerang.png": 65216,
      "./stone_bow.png": 65219,
      "./stone_bow_charging_2.png": 65226,
      "./stone_bow_charging_3.png": 65233,
      "./stone_bow_charging_4.png": 65238,
      "./stone_club.png": 65245,
      "./stone_crossbow.png": 65251,
      "./stone_crossbow_charged.png": 65256,
      "./stone_crossbow_charging_2.png": 65262,
      "./stone_crossbow_charging_3.png": 65266,
      "./stone_crossbow_charging_4.png": 65270,
      "./stone_dagger.png": 65276,
      "./stone_enchanting_table.png": 65278,
      "./stone_grouper.png": 65281,
      "./stone_guard.png": 65287,
      "./stone_handle.png": 65292,
      "./stone_hoe.png": 65299,
      "./stone_key.png": 65308,
      "./stone_mace.png": 65311,
      "./stone_pickaxe.png": 65315,
      "./stone_shovel.png": 65322,
      "./stone_spear.png": 65327,
      "./stone_sword.png": 65334,
      "./stone_trophy.png": 65339,
      "./stone_whip.png": 65345,
      "./strawberry_bush_stage0.png": 65349,
      "./strawberry_bush_stage1.png": 65352,
      "./strawberry_bush_stage2.png": 65360,
      "./strength_arrow.png": 65366,
      "./strength_potion.png": 65373,
      "./string.png": 65381,
      "./strongfish_green.png": 65383,
      "./strongfish_moon.png": 65386,
      "./strongfish_red.png": 65393,
      "./stuffed_pepper.png": 65402,
      "./sturdy_rod.png": 65411,
      "./sugar_cane_plant_stage0.png": 65414,
      "./sugar_cane_plant_stage1.png": 65418,
      "./sugar_cane_plant_stage2.png": 65420,
      "./sugar_cane_plant_stage2_top.png": 65422,
      "./sumpback_carp.png": 65425,
      "./sunset_minnow.png": 65432,
      "./super_rpg.png": 65440,
      "./sushi.png": 65444,
      "./swap_orb.png": 65453,
      "./tall_grass_bottom.png": 65458,
      "./tall_grass_top.png": 65460,
      "./tallgrass.png": 65462,
      "./tangle_resistant_rod.png": 65471,
      "./tarpon.png": 65476,
      "./teleport_heart.png": 65482,
      "./teleportation_potion.png": 65485,
      "./threadfin_bream.png": 65494,
      "./tiki_terror_spawn_orb.png": 65497,
      "./tiki_terror_spawner_block_icon.png": 65500,
      "./timed_spike_bomb.png": 65509,
      "./timed_spike_bomb_charging_2.png": 65518,
      "./timed_spike_bomb_charging_3.png": 65527,
      "./timed_spike_bomb_charging_4.png": 65535,
      "./tomato.png": 65538,
      "./tomato_plant_stage0.png": 65546,
      "./tomato_plant_stage1.png": 65551,
      "./tomato_plant_stage2.png": 65557,
      "./tomato_plant_stage2_top.png": 65560,
      "./torch.png": 65563,
      "./torch_black.png": 65569,
      "./torch_blue.png": 65574,
      "./torch_brown.png": 65583,
      "./torch_cyan.png": 65590,
      "./torch_gray.png": 65595,
      "./torch_green.png": 65598,
      "./torch_light_blue.png": 65606,
      "./torch_light_gray.png": 65614,
      "./torch_lime.png": 65618,
      "./torch_magenta.png": 65620,
      "./torch_orange.png": 65625,
      "./torch_pink.png": 65630,
      "./torch_purple.png": 65632,
      "./torch_red.png": 65641,
      "./torch_white.png": 65646,
      "./torch_yellow.png": 65649,
      "./toxin_ball.png": 65656,
      "./tri_pointed_needlefish.png": 65665,
      "./truck.png": 65671,
      "./truffle.png": 65680,
      "./truffle_oil.png": 65686,
      "./unlucky_bomb.png": 65691,
      "./updraft.png": 65693,
      "./uranium_grit.png": 65697,
      "./uranium_pellet.png": 65705,
      "./veg_soup.png": 65708,
      "./vein_breaker.png": 65712,
      "./vending_machine.png": 65714,
      "./vine.png": 65719,
      "./vine_coloured.png": 65723,
      "./void_net.png": 65729,
      "./volcanic_catfish.png": 65731,
      "./volcanic_semperi.png": 65737,
      "./voltite_cell.png": 65745,
      "./voltite_dust.png": 65748,
      "./voltplate_armour_2.png": 65753,
      "./voltplate_boots.png": 65757,
      "./voltplate_chestplate.png": 65760,
      "./voltplate_gauntlets.png": 65766,
      "./voltplate_helmet.png": 65770,
      "./voltplate_leggings.png": 65776,
      "./warped_trapdoor.png": 65780,
      "./water_bottle.png": 65787,
      "./water_bucket.png": 65789,
      "./watermelon_seeds.png": 65794,
      "./watermelon_slice.png": 65796,
      "./weakness_arrow.png": 65802,
      "./weakness_potion.png": 65804,
      "./wheat.png": 65808,
      "./wheat_seeds.png": 65813,
      "./wheatfish.png": 65819,
      "./wheel.png": 65822,
      "./white_balloon.png": 65829,
      "./white_bed.png": 65838,
      "./white_directional_arrow.png": 65845,
      "./white_heavy_paintball_gun.png": 65849,
      "./white_kart.png": 65853,
      "./white_paint_bow.png": 65862,
      "./white_paint_bow_charging_2.png": 65866,
      "./white_paint_bow_charging_3.png": 65874,
      "./white_paint_bow_charging_4.png": 65881,
      "./white_paintball.png": 65889,
      "./white_paintball_gun.png": 65894,
      "./white_popup_tower.png": 65900,
      "./white_strongbed.png": 65909,
      "./white_tulip.png": 65913,
      "./wildcat_painting.png": 65922,
      "./wildcat_spawn_orb.png": 65930,
      "./wildcat_spawner_block_icon.png": 65934,
      "./wire.png": 65943,
      "./wireless_terminal.png": 65947,
      "./wolf_painting.png": 65950,
      "./wolf_spawn_orb.png": 65952,
      "./wolf_spawner_block_icon.png": 65954,
      "./wood_armour_2.png": 65957,
      "./wood_blade.png": 65966,
      "./wood_boomerang.png": 65968,
      "./wood_boots.png": 65973,
      "./wood_bow.png": 65976,
      "./wood_bow_charging_2.png": 65981,
      "./wood_bow_charging_3.png": 65987,
      "./wood_bow_charging_4.png": 65996,
      "./wood_chestplate.png": 66001,
      "./wood_club.png": 66010,
      "./wood_crossbow.png": 66019,
      "./wood_crossbow_charged.png": 66023,
      "./wood_crossbow_charging_2.png": 66029,
      "./wood_crossbow_charging_3.png": 66032,
      "./wood_crossbow_charging_4.png": 66037,
      "./wood_dagger.png": 66042,
      "./wood_enchanting_table.png": 66050,
      "./wood_gauntlets.png": 66053,
      "./wood_guard.png": 66057,
      "./wood_handle.png": 66063,
      "./wood_helmet.png": 66065,
      "./wood_leggings.png": 66071,
      "./wood_mace.png": 66074,
      "./wood_spear.png": 66082,
      "./wood_trophy.png": 66087,
      "./wood_whip.png": 66095,
      "./wooden_axe.png": 66098,
      "./wooden_hoe.png": 66101,
      "./wooden_key.png": 66104,
      "./wooden_pickaxe.png": 66106,
      "./wooden_shovel.png": 66111,
      "./wooden_sword.png": 66117,
      "./workbench.png": 66119,
      "./worldbuilder_wand.png": 66121,
      "./wrench.png": 66130,
      "./x_ray_vision_arrow.png": 66136,
      "./x_ray_vision_potion.png": 66139,
      "./yellow_balloon.png": 66145,
      "./yellow_bed.png": 66150,
      "./yellow_directional_arrow.png": 66157,
      "./yellow_heavy_paintball_gun.png": 66162,
      "./yellow_kart.png": 66167,
      "./yellow_paint_bow.png": 66176,
      "./yellow_paint_bow_charging_2.png": 66184,
      "./yellow_paint_bow_charging_3.png": 66186,
      "./yellow_paint_bow_charging_4.png": 66189,
      "./yellow_paintball.png": 66192,
      "./yellow_paintball_gun.png": 66197,
      "./yellow_popup_tower.png": 66200,
      "./yellow_present.png": 66202,
      "./yellow_strongbed.png": 66205,
      "./yoghurt_pot.png": 66207
    };

    function FU(UU) {
      var jU = OU(UU);
      return eU(jU)
    }

    function OU(UU) {
      if (!eU.o(nU, UU)) {
        var jU = new Error("Cannot find module '" + UU + "'");
        throw jU.code = "MODULE_NOT_FOUND", jU
      }
      return nU[UU]
    }
    FU.keys = function() {
      return Object.keys(nU)
    }, FU.resolve = OU, UU.exports = FU, FU.id = 56825
  },
  56832: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/67.62839e273a0fc3a86f63.png"
  },
  56839: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/67_projectile_base.201c2d8b5b2d32289d80.png"
  },
  56842: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/67_projectile_boosted.7d8fc377ab3a4a287960.png"
  },
  56846: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/AK-47.27c9881e31ad3fd0f09d.png"
  },
  56854: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/AWP.65002f3eed059eb5130c.png"
  },
  56856: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Block-19.fcde956ee0399391254f.png"
  },
  56860: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/DMR.bfbde1e9ec566324b991.png"
  },
  56863: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Deagle.60693f793892e8d23eac.png"
  },
  56871: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Double-barreled.332ea55ee72062150d29.png"
  },
  56877: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/FMR.bce4346f08189d4ad111.png"
  },
  56879: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/GPMG.b8a1a52019ec26729056.png"
  },
  56881: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/M16.24940f6ab1842ad4d034.png"
  },
  56890: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/M1911.c41cb2ee638283dd565b.png"
  },
  56893: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/MP40.725f6455c4675b73c26d.png"
  },
  56902: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Mini Izu.c4e3cf1c83bce9e7a9ad.png"
  },
  56908: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Minigun.41f9b10fa7e75d845aec.png"
  },
  56917: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/SKAR.005f47e9d4ecd4815dbd.png"
  },
  56925: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Striker-12.0eb1fde4042128062403.png"
  },
  56927: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/TAR-21.0632ac49a8c6f03795e0.png"
  },
  56936: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/VSR.e8cbb051f9152883d2f4.png"
  },
  56940: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/abyss_carp.b93187dd5d21e3640f7e.png"
  },
  56944: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/acorn.bbb456e3efe32d4adde8.png"
  },
  56953: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/acorn_jelly.a2ca9a5203b330f01a84.png"
  },
  56955: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/active_radar.0a1766a59f22f388d74b.png"
  },
  56962: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/advanced_coupler.981ccdef5f708c7c93e0.png"
  },
  56966: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aether_minnow.caaea0fe967c6db076fe.png"
  },
  56973: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/allium.f1d3e796bfcb373fe1b5.png"
  },
  56982: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/alpha_moon_strongfish.e83593b8707295ec4e48.png"
  },
  56987: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite.5ba52600581a348691d6.png"
  },
  56989: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_armour_2.fc5893e0f64b8d5ac3e4.png"
  },
  56995: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_axe.e773e62f59f49e35de61.png"
  },
  56999: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_boomerang.6f95686d5d0e668679f7.png"
  },
  57004: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_boots.6256b0e068aef38cfd3f.png"
  },
  57012: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_bow.50ec0b8fe85dbd9816a1.png"
  },
  57020: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_bow_charging_2.adc653dd96a39cb7c6c7.png"
  },
  57022: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_bow_charging_3.71358b7d3bbea9cc466d.png"
  },
  57027: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_bow_charging_4.a9ad5d71a3924af76897.png"
  },
  57032: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_chestplate.2d5738ca23dc7ebe4347.png"
  },
  57037: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_club.5c4728c817114ae61eab.png"
  },
  57043: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_crossbow.0e6d464e31fed81da7cc.png"
  },
  57051: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_crossbow_charged.a8c5b6fbd25aa3682832.png"
  },
  57055: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_crossbow_charging_2.ccc6fd26665c29cbf9ad.png"
  },
  57060: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_crossbow_charging_3.ee77d352da5ae801fe41.png"
  },
  57062: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_crossbow_charging_4.bd08f255a9cb37588555.png"
  },
  57069: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_dagger.9dfe00c4de3c44592666.png"
  },
  57073: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_fragment.5c003d9405ba7cb45634.png"
  },
  57075: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_gauntlets.3aee3a846a2e8118b4f9.png"
  },
  57082: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_helmet.a2635a1640dc3cb60cb9.png"
  },
  57088: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_hoe.27d751e64b5b641dd03a.png"
  },
  57090: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_leggings.3d53e6b70de9e088c6c7.png"
  },
  57099: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_mace.0f047161964042489f89.png"
  },
  57101: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_pickaxe.deb7543dcd9347cddeb6.png"
  },
  57105: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_shovel.5f470ae08098506d6a64.png"
  },
  57108: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_spear.98b74ed27d3917a3a0d3.png"
  },
  57112: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_sword.cc105503e5fbbeea43f8.png"
  },
  57117: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amethite_whip.6984edbba207d7a282df.png"
  },
  57122: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ammo.c6a8c60a869398c11bca.png"
  },
  57128: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/amphibious_buggy.dd0acaae0daac69f3d5c.png"
  },
  57131: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/apple.9363f9bedbe4d68a277a.png"
  },
  57136: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/arc_caster.e98c099c46e9014fc87c.png"
  },
  57138: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/armored_car.c3844bb5d461435b8c09.png"
  },
  57146: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/armoured_searobin.c1e264ea51c91fc9715c.png"
  },
  57148: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  57151: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/artisan_axe.54541da820b877a0b45a.png"
  },
  57156: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/artisan_bench.ac22bfdb3ea2760277c5.png"
  },
  57163: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/artisan_shears.81679bb498e80a380d5c.png"
  },
  57170: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ash_lionfish.fa9d5497f5cd3b4881be.png"
  },
  57172: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aspen_door.2fb487c2b53ddc652b14.png"
  },
  57175: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aspen_fence.b511700d79750ff47250.png"
  },
  57181: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aspen_fence_gate.46078b329955bea14e38.png"
  },
  57184: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aspen_item_pedestal.0222ae82b12f0a89b7ab.png"
  },
  57191: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aspen_sapling.906f0c9e09a403e3a2e2.png"
  },
  57197: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aspen_trapdoor.6d80b430f1ea4900ac7e.png"
  },
  57203: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_armour_2.ac8a6daf61b537e0bb74.png"
  },
  57212: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_blade.b3a6b07e16ffd0c542d3.png"
  },
  57219: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_boots.dcee00449f739124e024.png"
  },
  57222: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_bow.c00df3b6fe51442fbb5c.png"
  },
  57231: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_bow_charging_2.3bbdf7947e080555484e.png"
  },
  57233: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_bow_charging_3.20aea1a7e3ed266aa59b.png"
  },
  57238: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_bow_charging_4.6f70b2179c751ab59410.png"
  },
  57240: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_chestplate.1fce9b027e87d3b74434.png"
  },
  57249: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_club.bb5410ece49bd44acc7f.png"
  },
  57257: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_crossbow.894ad757435c81442631.png"
  },
  57263: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_crossbow_charged.d30c175e14df0bcba40f.png"
  },
  57265: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_crossbow_charging_2.bcee533172cd10ba0cf8.png"
  },
  57269: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_crossbow_charging_3.2b649dea9ea2a1461ee7.png"
  },
  57277: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_crossbow_charging_4.727678ef4ed3ca7b9006.png"
  },
  57285: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_dagger.b15299bc6b27f0bcf0f7.png"
  },
  57289: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_gauntlets.5dfc1f1d3789fb009dfa.png"
  },
  57296: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_guard.9bfd31213dc957c5c06f.png"
  },
  57302: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_handle.b5aee0598a7042b3b405.png"
  },
  57307: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_helmet.84145fa970c33c85a659.png"
  },
  57311: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_leggings.e0a5e2c4a54f4edf52a8.png"
  },
  57313: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_mace.d8e231e41151f97a8488.png"
  },
  57315: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_shard.a44d59c7ec4302ac7068.png"
  },
  57321: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_spear.a407f6d9247f5fafd613.png"
  },
  57328: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_staff.c40c1d9c05ae0460503a.png"
  },
  57336: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_sword.e20dbd57eb90f5d46cb7.png"
  },
  57339: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/astral_whip.9f4462abda9ac2c75eca.png"
  },
  57344: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aura_xp_arrow.be64018a038a2f8d313f.png"
  },
  57349: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aura_xp_fragment.28ddaee308f28f2031eb.png"
  },
  57354: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aura_xp_orb.bd1466398b39720c7e72.png"
  },
  57356: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/aura_xp_potion.11186bace88936c68f99.png"
  },
  57358: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/auto_miner.4d25d823dfe7fb90e517.png"
  },
  57365: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/autominer_lunite.ceef5ac4dee892f9e0a8.png"
  },
  57367: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/autumn_fern.7add7b408d40f9b1198a.png"
  },
  57373: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/azure_bluet.3bb3fd07608ff837c974.png"
  },
  57379: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/baked_potato.3db7976b06657923183b.png"
  },
  57385: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ball.02fa601ffed71f1e133a.png"
  },
  57388: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bamboo_catfish.13139b1c89c37f2ffc7f.png"
  },
  57394: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banana.88b2d1063a1c204bc99e.png"
  },
  57399: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banana_seeds.06511961eb9bb212622f.png"
  },
  57405: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bandolier.72d57075f80a38ea53de.png"
  },
  57410: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_black.818736adadb49a716c11.png"
  },
  57419: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_blue.38c28dcca835541e6ab2.png"
  },
  57428: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_brown.3e62a10b43f0b5e5dd30.png"
  },
  57431: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_cyan.b04dcb2c2cd4c987f023.png"
  },
  57435: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_draugr.8fac0cc71ba6aaa3cdda.png"
  },
  57442: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_gray.fea3fbe6b5f41dcb5390.png"
  },
  57444: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_green.266be2fd89314d38e05a.png"
  },
  57448: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_light_blue.d7e8a246cd46a21a298c.png"
  },
  57451: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_light_gray.6b03fcb4b6678989eaef.png"
  },
  57453: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_lime.06850d7bf46b45280bcd.png"
  },
  57460: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_magenta.6ac6c30cbae08d482d6a.png"
  },
  57468: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_orange.d2ae112e8836a9164737.png"
  },
  57476: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_pink.e75e1acc1fccb1119678.png"
  },
  57482: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_purple.28d638b24a91a932b9ad.png"
  },
  57491: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_rainbow.9141c85ae0bbfe4bb701.png"
  },
  57496: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_red.3d9555b637b92c978255.png"
  },
  57501: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_skull.fc3206fb887990bd5c40.png"
  },
  57506: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_white.e21475c344b64a0d5c05.png"
  },
  57514: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/banner_yellow.7a03d4cc88250ac5a6a0.png"
  },
  57520: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/barefrost_toothfish.a28fded949da1a2bf965.png"
  },
  57526: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/barnaclejaw.c9fc7818e54ea5200344.png"
  },
  57530: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/basalt_pipefish.de323018a2b9465205b7.png"
  },
  57534: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bear_spawn_orb.ca7415cdacb8c04ec67c.png"
  },
  57537: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bear_spawner_block_icon.04c7f2cfb80d2a296d03.png"
  },
  57543: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/beef_stew.e1fc01d28b4ab20c0a2b.png"
  },
  57546: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/beetroot.e34f7ff6f89b872252fa.png"
  },
  57550: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/beetroot_plant_stage0.09f896ff24f3d5065580.png"
  },
  57559: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/beetroot_plant_stage1.996e6c6a559e3d4aa3d4.png"
  },
  57565: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/beetroot_plant_stage2.a3310b2faba622839bdc.png"
  },
  57573: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/beetroot_seeds.2c1c76d24d41a032f382.png"
  },
  57581: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/berry_bush_stage0.09ac0a367c3abb28554e.png"
  },
  57588: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bin.c268d2ca3458c5517287.png"
  },
  57597: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/biomass.c9c8ad48e8735528b26e.png"
  },
  57606: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_balloon.603c364c5460c1e96a5c.png"
  },
  57614: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_bed.14b22f160304fdbc01e1.png"
  },
  57616: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_directional_arrow.fa00ad9034d2d6087c04.png"
  },
  57624: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_heavy_paintball_gun.7be1c13ecd2f73e782e8.png"
  },
  57627: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_ice_rod.1dcb8aaba5cd5e036f6e.png"
  },
  57633: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_kart.2303d7b70af3d9d8fb0c.png"
  },
  57635: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_paint_bow.fe91e1981c4e207c414e.png"
  },
  57644: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_paint_bow_charging_2.a0533066f0a43a6e0f44.png"
  },
  57647: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_paint_bow_charging_3.2d69e787feed862ac0f1.png"
  },
  57656: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_paint_bow_charging_4.ed212034f7c399645656.png"
  },
  57662: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_paintball.bc1576091e419e16a1b3.png"
  },
  57664: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_paintball_gun.72c5ceae04b2af4c55ad.png"
  },
  57672: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_popup_tower.aafc41652c7c550a434a.png"
  },
  57674: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/black_strongbed.78efd458d8efd5fe99cb.png"
  },
  57682: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blackfin_icefish.010f00a4348e54818e2f.png"
  },
  57688: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blackfire_fuel_cell.c063f8056e27bf1ff31e.png"
  },
  57693: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blackwater_bream.064e3d8505fe7ec73cfc.png"
  },
  57697: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blackwater_leviathan.dc4090ffaebd4321da3d.png"
  },
  57699: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blinding_pebble.86cee57c917eca70fcba.png"
  },
  57706: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_balloon.d8f548006f80841d7a96.png"
  },
  57711: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_bed.f91f7c33731ed3502084.png"
  },
  57719: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_directional_arrow.80a3b7eca966fabdec22.png"
  },
  57724: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_heavy_paintball_gun.ea1de70de71617008269.png"
  },
  57730: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_kart.3064fe5a140a28822205.png"
  },
  57737: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_orchid.e4d9386ac9e9c6724c49.png"
  },
  57739: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_paint_bow.d9862158e571f13664a2.png"
  },
  57742: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_paint_bow_charging_2.6d1ee0288a0e80440a5b.png"
  },
  57745: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_paint_bow_charging_3.322fb113164909cd05cf.png"
  },
  57754: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_paint_bow_charging_4.5905bf9f777c4f594e55.png"
  },
  57756: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_paintball.07504e83e22ca56eb895.png"
  },
  57763: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_paintball_gun.8b74d5ce562f09014f05.png"
  },
  57766: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_popup_tower.642404e070e47250b940.png"
  },
  57774: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_present.d651e46a7de6f117d8f6.png"
  },
  57776: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blue_strongbed.213054597a1afbb1accf.png"
  },
  57785: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blueberry_bush_stage0.6150ed5821dd05c068b5.png"
  },
  57791: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blueberry_bush_stage1.ea38cb6de20731d224ac.png"
  },
  57800: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/blueberry_bush_stage2.bede54c3a1fb91a0288f.png"
  },
  57804: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/board.f4935d5547ca3446ad51.png"
  },
  57812: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bombfish.438c2fcc6d8f17e09398.png"
  },
  57814: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bone.ee5a2122e18829dc5666.png"
  },
  57818: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bone_antlers_icon.dfa9b50ae58cc3e57d24.png"
  },
  57825: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bone_meal.ca6a158893d10fb84d6e.png"
  },
  57830: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/boned_sturgeon.50a9ec756b418f9a2c69.png"
  },
  57836: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/book.317587fcbc685d4aa5f8.png"
  },
  57843: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/book_page.a29b16356371d81962cd.png"
  },
  57850: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/boomerang_fish.d3704541002f413da54a.png"
  },
  57854: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/boulder_bass.0464e6ce79fe1f1240d5.png"
  },
  57862: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bouncy_bomb.9e385954b719a85635a2.png"
  },
  57867: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bowl.ea4011a9cc3f34f5364f.png"
  },
  57875: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bowl_of_cranberries_1.4ff23dc0e40685088f3f.png"
  },
  57878: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bowl_of_cranberries_2.3f4bc103abad5713547b.png"
  },
  57880: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bowl_of_cranberries_3.c1a8f1e993c65039aeeb.png"
  },
  57884: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bowl_of_cranberries_4.a6202fe218d5acf10bd2.png"
  },
  57888: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bowl_of_rice.bb5f428344889383b231.png"
  },
  57890: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brain_rot_arrow.1628bae8638d17427a62.png"
  },
  57898: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brain_rot_potion.1a2c534c963b40800d7d.png"
  },
  57903: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bread.9a0fb2b1c46547fee601.png"
  },
  57907: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brimstone_spikefish.1db7dfee46ba7b43d573.png"
  },
  57914: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brood_sac.2837cd701889971abd63.png"
  },
  57921: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_balloon.256345da8b71a8b44002.png"
  },
  57928: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_bed.ccc7ee5617906042c0b8.png"
  },
  57932: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_directional_arrow.e0f9108e1112e7ca1edc.png"
  },
  57940: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_heavy_paintball_gun.78c9faac8ccc06c79ad0.png"
  },
  57945: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_kart.82586c127f42091e8bd9.png"
  },
  57952: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_mushroom.6a75c1838db883657f2b.png"
  },
  57957: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_paint_bow.a55f3183f34d5134ddaf.png"
  },
  57966: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_paint_bow_charging_2.fd85515f3f5d16f42f4d.png"
  },
  57975: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_paint_bow_charging_3.629e0f69fca45879c833.png"
  },
  57981: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_paint_bow_charging_4.6be32859dd6a7f58f675.png"
  },
  57987: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_paintball.7caf4e11a0e5658b3822.png"
  },
  57993: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_paintball_gun.81e78ca9c820c766abd2.png"
  },
  57999: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_popup_tower.cca4c7872df79b836623.png"
  },
  58005: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brown_strongbed.70729035d13fdfbece33.png"
  },
  58010: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bucket.0df9f85c6608fd771ec4.png"
  },
  58018: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bull_shark.92b01036742e721ea522.png"
  },
  58025: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/camel_painting.5fc6c7b08c26a46e95d0.png"
  },
  58027: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/camel_painting_option2.2cc002b7efffd6a68d0a.png"
  },
  58034: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/camel_spawn_orb.af60c0fa82ad098244f6.png"
  },
  58042: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/camel_spawner_block_icon.287231fb8ae88d955652.png"
  },
  58051: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carbon_rod.f1d23b202a47ab0ae6b2.png"
  },
  58059: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_black_icon.76a2d6717222a976716c.png"
  },
  58066: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_blue_icon.4b985d34a7c5a7702c69.png"
  },
  58073: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_brown_icon.2eb97b249c721245202a.png"
  },
  58077: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_cyan_icon.0db0f68e53995eb03ad8.png"
  },
  58079: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_gray_icon.54a16302e4a6d6c790f5.png"
  },
  58084: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_green_icon.0b3ea6144ece75ecf67f.png"
  },
  58089: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_light_blue_icon.081af431cc38bfddaf70.png"
  },
  58097: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_light_gray_icon.1e445cc8c769d686cd60.png"
  },
  58102: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_lime_icon.896b27adf960c7555566.png"
  },
  58105: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_magenta_icon.1a0aff2c3660ab151845.png"
  },
  58111: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_orange_icon.264bfe7704261eae6b02.png"
  },
  58116: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_pink_icon.3276e7a1fbcda6820535.png"
  },
  58121: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_purple_icon.3c670887b037b798e460.png"
  },
  58124: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_red_icon.f1dd48c2608ced9e1de8.png"
  },
  58130: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_white_icon.173554c3d1cd298f6611.png"
  },
  58133: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carpet_yellow_icon.ebfe28101b348f541877.png"
  },
  58139: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carrot.fa66c90e9c0d1a12b3c7.png"
  },
  58145: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carrot_plant_stage0.13596177c858020a51a5.png"
  },
  58147: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carrot_plant_stage1.a7adbf6dee05cd8a8bf7.png"
  },
  58154: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carrot_plant_stage2.21b7a50f9c580224a27a.png"
  },
  58158: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carrot_seeds.d8955bbf153b784d66e4.png"
  },
  58165: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/catnip.2d59e5f426014213097b.png"
  },
  58168: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_bear_default.7cd9e5865dc24803f4f1.png"
  },
  58171: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_camel_brown.27f2925f12017897d800.png"
  },
  58173: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_camel_default.71725cf6c8dc5da170cc.png"
  },
  58179: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_cave_golem_default.b8c07b00054864aae2bc.png"
  },
  58183: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_cave_golem_iron.d9563c3f00d914b62f73.png"
  },
  58185: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_cow_cream.d6a82bd05f3c5672ee54.png"
  },
  58188: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_cow_default.cf9d15ce8f47d0a4cd6d.png"
  },
  58193: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_crone_default.862527d61919e678ee27.png"
  },
  58198: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_deer_default.57784121d7605845877e.png"
  },
  58200: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_diamond_goofy_golem_bare.588841c762e9917b6c59.png"
  },
  58209: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_diamond_goofy_golem_default.1473ae1337c22be87ab4.png"
  },
  58218: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_diamond_goofy_golem_flaking.ad9c1bf0e474c391385f.png"
  },
  58225: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_diamond_goofy_golem_patchy.90df9849e6756c33d26c.png"
  },
  58233: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_diamond_goofy_golem_shedding.c6f4e3d5b70ef5721b57.png"
  },
  58242: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_diamond_goofy_golem_stone.578638c4a09501610d84.png"
  },
  58247: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_diamond_guardian_default.4e515722dcd15b21a102.png"
  },
  58254: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_draugr_huntress_default.6ff709a5cb84dc5894c3.png"
  },
  58260: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_draugr_knight_default.91882beda4f1c1eb42b1.png"
  },
  58265: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_draugr_reaver_default.8075d0fccddbfd6df1d4.png"
  },
  58274: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_draugr_skeleton_default.82e96429aaa7de48bbcc.png"
  },
  58282: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_draugr_warper_default.ce427782c0043462d0e1.png"
  },
  58284: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_draugr_zombie_default.fc100ccd0531ac29f871.png"
  },
  58289: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_draugr_zombie_longHairChestplate.fc100ccd0531ac29f871.png"
  },
  58297: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_draugr_zombie_longHairClothed.fc100ccd0531ac29f871.png"
  },
  58301: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_draugr_zombie_shortHairClothed.fc100ccd0531ac29f871.png"
  },
  58303: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_fish.aa3fe0d0b44719dcf6f4.png"
  },
  58305: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_frost_golem_default.c5ddbae8320f52b159a2.png"
  },
  58307: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_frost_skeleton_default.103216093f03b40fb7e1.png"
  },
  58313: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_frost_wraith_default.5d6552766aeae247c158.png"
  },
  58322: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_frost_zombie_default.882fa10bf6bd4422cbd1.png"
  },
  58330: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_frost_zombie_longHairChestplate.882fa10bf6bd4422cbd1.png"
  },
  58335: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_frost_zombie_shortHairClothed.882fa10bf6bd4422cbd1.png"
  },
  58344: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_gold_goofy_golem_bare.877ec21bd07e2944ccd8.png"
  },
  58353: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_gold_goofy_golem_default.15c228200e05224c3961.png"
  },
  58362: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_gold_goofy_golem_flaking.95a4f90c181d9eb77cd7.png"
  },
  58367: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_gold_goofy_golem_patchy.58b4a55034e847c364ce.png"
  },
  58371: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_gold_goofy_golem_shedding.54e673d6d37b38cd0613.png"
  },
  58380: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_gold_goofy_golem_stone.0d3bd967ccc720cdae54.png"
  },
  58386: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_gold_guardian_default.7e97ff6d0d1b3c3a7ced.png"
  },
  58391: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_gold_watermelon_stag_default.ec2b879474503302bd7a.png"
  },
  58398: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_gorilla_default.0cdc320b9da45b584081.png"
  },
  58407: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_horse_black.30ca221cce746d520a88.png"
  },
  58413: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_horse_brown.ad636c90fdcf0e983332.png"
  },
  58422: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_horse_cream.536e6eaff4b951502bb7.png"
  },
  58431: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_horse_default.97896ee7e8d97427dad0.png"
  },
  58438: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_iron_goofy_golem_bare.494610873c3541e785a3.png"
  },
  58447: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_iron_goofy_golem_default.51ad0ae51e12f7b16bbc.png"
  },
  58452: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_iron_goofy_golem_flaking.073f85b11bd4557ae68d.png"
  },
  58455: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_iron_goofy_golem_patchy.9f1439c895bbbf72324f.png"
  },
  58459: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_iron_goofy_golem_shedding.1ab318997bcafb2107a1.png"
  },
  58465: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_iron_goofy_golem_stone.a6e1504ce874b86c9db1.png"
  },
  58474: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_iron_guardian_default.65832274551538f7c629.png"
  },
  58476: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_magma_golem_default.200b41acfb20d945184f.png"
  },
  58480: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_moonstone_goofy_golem_bare.7335851b36038c58411c.png"
  },
  58487: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_moonstone_goofy_golem_default.e6fcbcad74b806abdfe2.png"
  },
  58495: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_moonstone_goofy_golem_flaking.8b3c876e3a92b25c0dea.png"
  },
  58501: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_moonstone_goofy_golem_patchy.4113ff805f84beb27d2f.png"
  },
  58508: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_moonstone_goofy_golem_shedding.64a0e616d85ed5185740.png"
  },
  58517: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_moonstone_goofy_golem_stone.dca29930f6e6c73185de.png"
  },
  58525: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_moonstone_guardian_default.291bae7f43162a501ca6.png"
  },
  58527: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_pig_default.9e9b030b8792f12e9633.png"
  },
  58532: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_sheep_default.9f80ffb7d463ec139236.png"
  },
  58535: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_slime_default.77e9887c5e21220e28cd.png"
  },
  58541: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_spirit_bear_default.d854331b94a6a6c3281f.png"
  },
  58543: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_spirit_golem_default.a7e276541877e31f8e17.png"
  },
  58549: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_spirit_gorilla_default.fca5c1b28d1ad8b683b5.png"
  },
  58556: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_spirit_stag_default.1fd5c9d04bdafdb0ff54.png"
  },
  58562: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_spirit_wolf_default.f9f2caec5d4e468d3112.png"
  },
  58565: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_stag_default.8c7cda940e35197b9cea.png"
  },
  58567: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_stalker_crimson.071dec94ef36c65d36ca.png"
  },
  58569: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_stalker_default.a4ac2a47d4f0d6a8b5a2.png"
  },
  58572: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_stalker_frost.5e84a692fae58a50035e.png"
  },
  58579: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_stalker_void.72f556e513e28072c64e.png"
  },
  58587: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_tiki_terror_default.862527d61919e678ee27.png"
  },
  58595: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_tiki_terror_titan.862527d61919e678ee27.png"
  },
  58597: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_tiki_terror_tormentor.862527d61919e678ee27.png"
  },
  58601: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_tiki_terror_tyrant.862527d61919e678ee27.png"
  },
  58608: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wildcat_black.01838f614bf27e210483.png"
  },
  58615: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wildcat_calico.3ba28fb8b5e8d5fa8b76.png"
  },
  58621: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wildcat_default.05074f71cec26dd3ae17.png"
  },
  58628: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wildcat_grey.f7d90e3d0b69277cbde7.png"
  },
  58630: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wildcat_leopard.d09a8162295442d6d8bc.png"
  },
  58636: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wildcat_siamese.ee5413d01b7e289bc7be.png"
  },
  58643: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wildcat_tabby.7de69275e1906078b734.png"
  },
  58648: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wolf_brown.3fef755ff307eb61ad9f.png"
  },
  58651: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wolf_default.e3071c1a209d428882c3.png"
  },
  58655: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wolf_grey.7cb90e2ccd6c17352bba.png"
  },
  58659: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wolf_spectral.067f5b63729d25d6e538.png"
  },
  58662: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/caught_wolf_white.0a3041c0fee99b16643e.png"
  },
  58669: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cauliflower_plant_stage0.ffed00c4ff1533deba0f.png"
  },
  58674: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cauliflower_plant_stage1.2297288767251660edfa.png"
  },
  58683: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cauliflower_plant_stage2.9a6c9707ad0519b6c516.png"
  },
  58687: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cave_golem_spawn_orb.0c3b341d078b94b50313.png"
  },
  58690: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cave_golem_spawner_block_icon.5ae4b5b580ab9cee378d.png"
  },
  58699: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cedar_door.c9d27dd706d489a39d85.png"
  },
  58707: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cedar_fence.c82fc72fc48c88a1cb34.png"
  },
  58713: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cedar_fence_gate.d12dcf7c6cb493de91f4.png"
  },
  58719: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cedar_item_pedestal.a835aa4a01c6ea6052bb.png"
  },
  58723: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cedar_sapling.71dd6d4a7ffa3ec070f8.png"
  },
  58726: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cedar_trapdoor.bb0f95d5338a77882d21.png"
  },
  58730: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/channel_sawfish.a8e0dd1dd141aed1c9b4.png"
  },
  58734: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/chaos_potion.03b9d85ef9e9d285666f.png"
  },
  58737: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/charcoal.139fd6d1139f587a4112.png"
  },
  58739: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cheese.79269f85998ceba7a7ec.png"
  },
  58745: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cherry.61b056e2fc389ea5ccaa.png"
  },
  58751: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cherry_door.c81f1b4fc12cc3d211ba.png"
  },
  58760: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cherry_fence.f428df69a95a86188a4c.png"
  },
  58764: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cherry_fence_gate.09bfa9ba6f1e2aa50167.png"
  },
  58770: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cherry_item_pedestal.f325aa5dbc99bfd17e7e.png"
  },
  58779: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cherry_sapling.ccb9b6e610a91d4fb6dc.png"
  },
  58785: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cherry_trapdoor.77fc7017605673015c70.png"
  },
  58791: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/chicken.d3553ab994d0cae5cb1a.png"
  },
  58798: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/chili_pepper.d5a361360ab6e38c5101.png"
  },
  58805: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/chili_pepper_seeds.3fcbfd7b28c8b1a4b428.png"
  },
  58811: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/choir_bell.f92095c4a6cafbaac1a4.png"
  },
  58816: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/chunk_map.16e69aa5c056d42fddd9.png"
  },
  58824: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cinder_leviathan.a1ec4aaa114de0593fed.png"
  },
  58826: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/city_mini.039ba68c88e663e40de7.png"
  },
  58833: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_gold_early_day.f30b772e51b119142798.png"
  },
  58836: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_gold_early_night.9d6f5af632e09c972280.png"
  },
  58838: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_gold_late_day.f203db044b4f32f3b580.png"
  },
  58845: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_gold_late_night.875570d629374006bfcc.png"
  },
  58852: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_gold_midday.b8f7ab111515f7884c1f.png"
  },
  58854: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_gold_midnight.b18bf9fe64c20351ed93.png"
  },
  58859: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_gold_sunrise.64c2bdddfa0b77b9f5fc.png"
  },
  58868: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_gold_sunset.024fff1def831e5b0c45.png"
  },
  58875: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_wood_early_day.1c9010dcb93d0c5f2031.png"
  },
  58881: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_wood_early_night.b4fbb93004c0553d79eb.png"
  },
  58890: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_wood_late_day.b8a8b6a5c32ca78a8c5e.png"
  },
  58898: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_wood_late_night.19946400a81f6fb44309.png"
  },
  58900: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_wood_midday.7675291f5172284962ec.png"
  },
  58905: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_wood_midnight.a3a8430237b0300636da.png"
  },
  58907: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_wood_sunrise.c1c265bc86f56f3abc43.png"
  },
  58916: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/clock_wood_sunset.bdffb51c25f9c531f114.png"
  },
  58925: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/coal.21d1759e918ec09aa62a.png"
  },
  58930: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/coastal_mullet.701eeed95ece82410f0f.png"
  },
  58937: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cobweb.9e0d381641ba6a1f1d53.png"
  },
  58939: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/coconut.43d66e9345918fc2c8c5.png"
  },
  58946: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/coelacanth.9d9256590d7ec6ba09d1.png"
  },
  58948: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/coffee_plant_stage0.7290920f2d912fde0bed.png"
  },
  58952: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/coffee_plant_stage1.9380477ec9217fde3744.png"
  },
  58954: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/coffee_plant_stage2.7c8f282e573a965e4177.png"
  },
  58961: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/coleslaw.7a72cb0bebbfa33ccbc6.png"
  },
  58968: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/comet_beacon.3632437003762d5cb98b.png"
  },
  58974: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/comet_core.53ef16c6dfaae8c087be.png"
  },
  58977: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/comet_shard.f41581bc24976237aee2.png"
  },
  58979: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass.15dd6421a603d8b0f8a0.png"
  },
  58984: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_10.c0657eda38f7664625aa.png"
  },
  58991: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_11.d307ede41fc4057823d2.png"
  },
  59e3: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_12.d723bd09e6ec34c57893.png"
  },
  59004: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_2.c6dc2134b1e001c98acc.png"
  },
  59007: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_3.0339f6933bcae905f15b.png"
  },
  59012: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_4.9b929de88e8696188a3c.png"
  },
  59018: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_5.a813d7071ea6934ee32b.png"
  },
  59025: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_6.56f4ac855759b6b3b3c8.png"
  },
  59033: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_7.2c330963d36c81aa6f1c.png"
  },
  59039: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_8.f87513f2d071965080c2.png"
  },
  59041: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/compass_dir_9.57209fca8382770b7477.png"
  },
  59044: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/containment_plate.75df1be2b228621f1f34.png"
  },
  59047: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cooked_mutton.eb2bc777a569c7424533.png"
  },
  59055: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cooked_porkchop.352fa3aec1a92ab48900.png"
  },
  59059: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cooked_venison.23b474963d09f1aca910.png"
  },
  59065: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/copper_bar.219e7e275a7f98f631bc.png"
  },
  59069: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/copper_grit.2cbdbb67458dc7ea648c.png"
  },
  59076: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/copper_wire.719b4670842b569d6a47.png"
  },
  59079: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/core_tier_2.f80c4727c8878ab249b1.png"
  },
  59088: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/core_tier_3.2e11c8073f0371d6d4a5.png"
  },
  59092: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/core_tier_4.faaa36e8452f0f92f43f.png"
  },
  59101: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/core_tier_5.67e7021bb3eae0676a0a.png"
  },
  59108: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/corn.4b4efdaff081fdb6b3aa.png"
  },
  59114: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/corn_seeds.41214aa863b3d0203ef7.png"
  },
  59119: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cornbread.17792c739a6f0c900897.png"
  },
  59123: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cornflower.5dffa4efb19990928255.png"
  },
  59131: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cotton.5761ba78dc8ddafb482c.png"
  },
  59137: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cotton_seeds.62f77cfe073d7b102fd8.png"
  },
  59139: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cow_painting.b91f71cd3feb5c8e124b.png"
  },
  59146: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cow_spawn_orb.745970909fcc3fce36ab.png"
  },
  59153: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cow_spawner_block_icon.0fd2772216b9f89cb12a.png"
  },
  59155: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cows_milk.2605e0091dc3ed1dce5e.png"
  },
  59157: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cracked_coconut.0bebf2f9722cd3a88ec7.png"
  },
  59159: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cranberries.e85fa023d5dba0070b67.png"
  },
  59168: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/crimson_trapdoor.b74415b0fdb626b96182.png"
  },
  59171: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/crone_spawn_orb.d3aea312527843c14f86.png"
  },
  59174: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/crone_spawner_block_icon.400df784d38b77ac0de8.png"
  },
  59179: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/crowned_flame_angelfish.9c18849d8e90919879fe.png"
  },
  59184: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/crystal.ac2a6aa379c7ce8f2e0e.png"
  },
  59190: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/crystalized_wheatfish.2d17537cecbcdaf48789.png"
  },
  59192: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cursed_rod.09b64e3ffae62b3cfee1.png"
  },
  59197: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cursemetal_armour_2.ef3a66382bc58b49027e.png"
  },
  59204: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cursemetal_boots.95de4c8477eb0797b99c.png"
  },
  59212: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cursemetal_chestplate.4ce00be4be7a3b96b252.png"
  },
  59214: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cursemetal_gauntlets.66879e2fe982f564a50a.png"
  },
  59222: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cursemetal_helmet.bd0135d814c1629f3bed.png"
  },
  59231: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cursemetal_leggings.019b95c35db17e3a59ed.png"
  },
  59233: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_balloon.67547c00f2bc2d3be22d.png"
  },
  59235: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_bed.b586ba5a6fc324316d1a.png"
  },
  59244: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_directional_arrow.52f0a2044a86671d96c8.png"
  },
  59250: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_heavy_paintball_gun.f342bafff52a58c943e2.png"
  },
  59257: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_kart.931532faa4eca95b8465.png"
  },
  59263: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_paint_bow.7a57fc9dc4334e3e0d77.png"
  },
  59266: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_paint_bow_charging_2.ea6a34de5da2fef7aa22.png"
  },
  59271: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_paint_bow_charging_3.a984355e4a198d991861.png"
  },
  59277: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_paint_bow_charging_4.4cbf068ad19879fa8d74.png"
  },
  59285: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_paintball.4b1dc564dc08b7af6a16.png"
  },
  59288: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_paintball_gun.79cbfc23705e9cd82c10.png"
  },
  59294: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_popup_tower.7a3624e39235ce4dfb38.png"
  },
  59300: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/cyan_strongbed.3d08fe8f235867b12db1.png"
  },
  59307: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dandelion.1f8c4b42cb75491d1dbf.png"
  },
  59313: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dangling_rope.2b27641448e521483717.png"
  },
  59316: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dangling_vine.f08e2a28f962e60cfae9.png"
  },
  59323: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/darter.2bfce12c688cc9948900.png"
  },
  59332: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/darter_shadow.765db8d48ff09a87c241.png"
  },
  59336: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/date_pudding.b9f579a1edeed6b3ed56.png"
  },
  59339: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/date_pudding_option2.8343c6e61d56790a2bdf.png"
  },
  59344: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dates.da25e849d596ef458a0f.png"
  },
  59347: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dates_option2.de8e35602c4b4866cb87.png"
  },
  59354: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dead_bush.1ba169f3ecbdd9546b12.png"
  },
  59361: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deep_sea_rod.4c1f837b0dabb783f400.png"
  },
  59367: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deepbite_drill_tip.0615cb967b9e836a04f7.png"
  },
  59373: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deepwater_lanternfish.948e4a7634b17d8f5fd9.png"
  },
  59376: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deer_painting.255a0b317f4ec6453c88.png"
  },
  59385: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deer_spawn_orb.664093a15d6de0843e38.png"
  },
  59393: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deer_spawner_block_icon.0bb788c2e3863ee54eb3.png"
  },
  59399: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/defense_arrow.8a3081467fd2af5d7660.png"
  },
  59403: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/defense_potion.5dc66ffce163c3b4ab2e.png"
  },
  59409: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deposit_seed_coal.03f5c182c25bc72452a6.png"
  },
  59411: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deposit_seed_copper.cfebabbdcf63c7f29a66.png"
  },
  59415: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deposit_seed_gold.7115a03cc67ab9228a9a.png"
  },
  59417: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deposit_seed_iron.322761bff40028718f1e.png"
  },
  59420: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deposit_seed_stone.63aa928c795bcb281671.png"
  },
  59425: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deposit_seed_uranium.f9f086975d0fd309ba4f.png"
  },
  59427: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deposit_seed_voltite.b934d6e66f4d3c25fae1.png"
  },
  59429: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond.e73337b4e54cf84018b6.png"
  },
  59432: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_armour_2.4008ec316b8a70366149.png"
  },
  59439: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_axe.787e32dea15c7649dcaf.png"
  },
  59445: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_blade.29c6596c25352097390d.png"
  },
  59453: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_boomerang.5d6ff3034ad1ee000ace.png"
  },
  59460: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_boots.26bb55e1c9cd7de5bcfd.png"
  },
  59467: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_bow.7f815aa7f7c907501d3a.png"
  },
  59476: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_bow_charging_2.6a3c92f3a7a597e80ae2.png"
  },
  59484: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_bow_charging_3.dac6a3531dca169d5fd0.png"
  },
  59486: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_bow_charging_4.fa85bfb48d2236ef98fd.png"
  },
  59492: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_chestplate.25af4a27446f360ce602.png"
  },
  59495: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_club.d0db1247eb184f29caec.png"
  },
  59501: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_crossbow.87ecfd746ebf2050ad39.png"
  },
  59510: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_crossbow_charged.6035ac683676799af18f.png"
  },
  59514: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_crossbow_charging_2.059bebea65c4fa3add63.png"
  },
  59517: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_crossbow_charging_3.55ac0933b2832f6f20af.png"
  },
  59523: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_crossbow_charging_4.854f39e4a96039483870.png"
  },
  59529: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_dagger.75659ab2c27642ecf4cb.png"
  },
  59536: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_enchanting_table.0e20709ec4860a19afaa.png"
  },
  59540: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_fragment.e5586e9e2e38ca70d904.png"
  },
  59547: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_gauntlets.9f18d4534942d835ed59.png"
  },
  59554: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_goofy_golem_spawn_orb.5c9fd77750871ddd7b7e.png"
  },
  59559: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_goofy_golem_spawner_block_icon.5234a0ee41ed437b814a.png"
  },
  59564: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_guard.ccd32e76e592f8e6bcf0.png"
  },
  59570: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_guardian_spawn_orb.8aefb9da3b7a173f271b.png"
  },
  59574: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_guardian_spawner_block_icon.2292564eda1acc3a4ff2.png"
  },
  59582: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_handle.4ac655851050031f6705.png"
  },
  59591: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_helmet.a53e283761a93a12897c.png"
  },
  59600: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_hoe.4d7eabb6652e934c8793.png"
  },
  59602: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_key.fdfdc2cd71e1addbb18b.png"
  },
  59604: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_leggings.464b586972e7362e9ca5.png"
  },
  59606: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_mace.740395f1cb4e4627897c.png"
  },
  59610: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_pickaxe.75ffc1f84c05b9290798.png"
  },
  59616: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_shovel.f8c3d5b299accea9dcc5.png"
  },
  59622: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_spear.aa713ca908a28e846c36.png"
  },
  59629: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_sword.45d7d3bf6d095e4e9695.png"
  },
  59638: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_trophy.8fe902fb1c9a3a9dc773.png"
  },
  59644: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/diamond_whip.7a3f642ee7a75ff8ca10.png"
  },
  59652: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/doom_crest.983579ab5f1169a500d1.png"
  },
  59659: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/doom_rivet.5c1508b72d46de522879.png"
  },
  59664: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/double_jump_arrow.76b44b06049bd14e2aac.png"
  },
  59669: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/double_jump_potion.e736d8c38f75c4d34117.png"
  },
  59671: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_huntress_spawn_orb.84bd50948399502d7b94.png"
  },
  59675: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_huntress_spawner_block_icon.70577217f220e088d46e.png"
  },
  59684: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_knight_spawn_orb.7f4048b89bc326d20411.png"
  },
  59689: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_knight_spawner_block_icon.3d10203eb008e7041e79.png"
  },
  59691: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_reaver_spawn_orb.90a72f3055b9aa8fb9b2.png"
  },
  59700: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_reaver_spawner_block_icon.2eb80b9bc7f256056e34.png"
  },
  59702: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_rod.7620dcdf08941482031d.png"
  },
  59705: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_skeleton_spawn_orb.cd116730f75c2f754087.png"
  },
  59712: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_skeleton_spawner_block_icon.6e4fdfd1890402d1ef74.png"
  },
  59715: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_warper_spawn_orb.fea637bb48a501d2e670.png"
  },
  59724: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_warper_spawner_block_icon.59d743b1aec7670d88e0.png"
  },
  59730: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_zombie_spawn_orb.d780a1b546098bf28b32.png"
  },
  59738: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/draugr_zombie_spawner_block_icon.625ff671f050fd5c218a.png"
  },
  59745: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/driftice_capelin.c65ca5d40b6a9f5e8484.png"
  },
  59748: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/driftwood_catfish.f2534b81e743c8ac3a7c.png"
  },
  59757: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dusk_moss.6be595a1ea0a9a721fe4.png"
  },
  59766: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/eagle_ray.69c6cfd4a6e1184483cb.png"
  },
  59770: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/egg.6adcb39c775a1671b15e.png"
  },
  59779: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/eldertide_leviathan.cc0288d48361b25239a3.png"
  },
  59786: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/electric_eel.0d3a88d8a9d23744b100.png"
  },
  59791: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ellie_fish.a21528de50b484e057c0.png"
  },
  59795: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ember_chub.3b4bf3d1ba16a82599ab.png"
  },
  59799: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/embermark_wrasse.6c94b717540c538a7077.png"
  },
  59802: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/empty_armor_slot_boots.94765e97fa7403ba9317.png"
  },
  59807: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/empty_armor_slot_chestplate.f0d796410317d676b6d4.png"
  },
  59814: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/empty_armor_slot_gauntlets.3671194be050df2d7a56.png"
  },
  59816: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/empty_armor_slot_helmet.a8b63df4e5bfd221ea03.png"
  },
  59824: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/empty_armor_slot_leggings.39c07edcb32577b80553.png"
  },
  59827: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/empty_bottle.60d13380b891a8da150a.png"
  },
  59834: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/empty_fuel_cell.cbf3b4c875571e9d288b.png"
  },
  59841: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/empty_spawner_block_icon.8402ec2f09aebfeca8d8.png"
  },
  59845: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/eviota_vader.7a2141029be901fec9e4.png"
  },
  59852: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_black.912e6d81a87868f245f9.png"
  },
  59857: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_blue.2c7190a02ad28ed4b19e.png"
  },
  59864: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_brown.422415f544e32592911f.png"
  },
  59867: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_cyan.be11fb27505ce090f8c6.png"
  },
  59872: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_gray.ac1da684580383039aa1.png"
  },
  59876: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_green.eec8958fba764425abbd.png"
  },
  59881: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_light_blue.fffa1b2ee122a6900eab.png"
  },
  59884: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_light_gray.612d7eafd696996a5d24.png"
  },
  59886: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_lime.bd072f7c7575625e9dd9.png"
  },
  59894: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_magenta.4390d94c5865e3533e9a.png"
  },
  59898: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_orange.a4dd41395dd5126d7fad.png"
  },
  59901: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_pink.89db3ee953ab4dccae12.png"
  },
  59906: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_purple.c1bd423c0104e43333e0.png"
  },
  59914: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_black.5b3a6ba7ef407c3504b1.png"
  },
  59919: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_blue.502b8a6b57f5dc820876.png"
  },
  59923: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_brown.9a69a97c6e30af812b64.png"
  },
  59925: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_cyan.b63b0555f6a3257eafbe.png"
  },
  59933: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_gray.3189a1faae6d3d45de7b.png"
  },
  59940: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_green.5a22282969112e0cf7f7.png"
  },
  59948: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_light_blue.45971c96e953bae20abf.png"
  },
  59955: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_light_gray.5b99a33520068f843ab8.png"
  },
  59957: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_lime.f6021acf4f6313f2ab7b.png"
  },
  59960: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_magenta.782a0728eeb2b27dfe3e.png"
  },
  59966: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_orange.8238befa261e4fcd0abc.png"
  },
  59974: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_pink.3f2efab23915e8305cc9.png"
  },
  59976: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_purple.84a77c94924762ba122b.png"
  },
  59980: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_red.26451cf829cd16d502b2.png"
  },
  59989: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_white.9a655810b2e7047a28f9.png"
  },
  59996: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_quick_yellow.5a3e8a7d3ca9daa74e8b.png"
  },
  60002: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_red.ab8438329998a1d97ece.png"
  },
  60009: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_black.b9f34f54fc0982e49b41.png"
  },
  60016: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_blue.8fd7b15e9213a9ca58c8.png"
  },
  60022: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_brown.c2ec168e1ad64edd34ba.png"
  },
  60024: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_cyan.f88343cccf7d83651ce0.png"
  },
  60031: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_gray.fab835334915c84a0395.png"
  },
  60038: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_green.7ad28012e230dea98c83.png"
  },
  60046: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_light_blue.d7aa74654dab5eb3857c.png"
  },
  60050: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_light_gray.707461339a62bed0389f.png"
  },
  60056: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_lime.b2cf561bcb430df71482.png"
  },
  60061: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_magenta.e6e734544f0ca35dccaf.png"
  },
  60063: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_orange.1848c2f77c99d6fdac6a.png"
  },
  60070: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_pink.cc48686d030bf453d54d.png"
  },
  60075: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_purple.0a6ce226d31d5b67c715.png"
  },
  60081: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_red.6e081aacd19ee2d644dd.png"
  },
  60085: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_white.ae0018b5ac04ed197b54.png"
  },
  60089: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_seeking_yellow.33c2f648cae04701b1e5.png"
  },
  60091: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_black.5c3f057f5cf1469d443f.png"
  },
  60098: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_blue.3d0fa6917ae1faf304bc.png"
  },
  60100: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_brown.d1be411d23f22a1f7cac.png"
  },
  60108: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_cyan.09fb43e95aa01db56584.png"
  },
  60115: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_gray.933dfda778b8cf9b728a.png"
  },
  60124: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_green.3adb8f27f4ae0efa9947.png"
  },
  60126: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_light_blue.3d7a690bccda93f9445c.png"
  },
  60131: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_light_gray.f25ad3dea4fe61d8937d.png"
  },
  60140: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_lime.e738d7a6ece8518c27f2.png"
  },
  60147: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_magenta.1c03fbca534cf765f9be.png"
  },
  60152: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_orange.e50544d9c91a16e1116e.png"
  },
  60160: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_pink.52581a74eb2982093249.png"
  },
  60162: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_purple.1af02f23492c3b2c1faa.png"
  },
  60170: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_red.faf5ad5019293440e4e0.png"
  },
  60177: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_white.9223d6bfb0d0e78d4f93.png"
  },
  60180: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_sticky_yellow.54bb2bcd26020cad184a.png"
  },
  60184: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_white.ab5c5a4a4d5f9974349f.png"
  },
  60186: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/explosive_paint_yellow.428d995580bd3a6c4bc5.png"
  },
  60190: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/extractor_pipe.05c89d2d08d260b3e2e8.png"
  },
  60195: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/f1_racer.b14dd44a887e92dfef8d.png"
  },
  60197: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fallen_pine_cone.666ae278dfece2f5f54f.png"
  },
  60201: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fatBrownMushroom.281d22d7e91d0947958a.png"
  },
  60204: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fatRedMushroom.39154e594818b97d8a0f.png"
  },
  60210: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fertiliser.a1ddb423b9e11103b406.png"
  },
  60212: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/filter_pipe.b6acf36ba7b3448cbb06.png"
  },
  60217: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fireball.3b6035050c958c23869d.png"
  },
  60226: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker.253d8004ee134d6bf66d.png"
  },
  60230: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_black.655d4cc535eb021e24c9.png"
  },
  60239: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_blue.1e571e58e90f9c385469.png"
  },
  60241: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_brown.77f7541a6e1965600d1e.png"
  },
  60245: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_cyan.46acf67e8ad53eb5c536.png"
  },
  60254: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_gray.29f2aec49ac1f59630bd.png"
  },
  60257: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_green.bb8eccc1eb97f9cd9766.png"
  },
  60260: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_light_blue.48067cb510d9c26f682c.png"
  },
  60263: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_light_gray.44dd193328d7e361ea79.png"
  },
  60266: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_lime.6d8f3ab0e6989eb075f1.png"
  },
  60271: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_magenta.d6c035afd0cbd51a8f07.png"
  },
  60273: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_orange.fd2cfb9d237faa8231b3.png"
  },
  60279: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble.cb4ed164636feee142e5.png"
  },
  60286: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_black.e77f2d92788459369bf2.png"
  },
  60292: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_blue.1d65cc9607163bdb91f8.png"
  },
  60300: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_brown.6e3f466ef691ebd1a990.png"
  },
  60307: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_cyan.d9462e46678dba2426d3.png"
  },
  60309: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_gray.31c595d7a0ae03fceb32.png"
  },
  60317: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_green.fae7b82bb446d2404f4d.png"
  },
  60326: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_light_blue.578999176b5a0060d8a1.png"
  },
  60329: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_light_gray.89cdc89209bd68b834c3.png"
  },
  60333: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_lime.864c03e81b8a7e9cee94.png"
  },
  60339: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_magenta.faad6d1407444490cee9.png"
  },
  60341: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_orange.b25a7b20e1e67ceaef61.png"
  },
  60343: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_pink.53841fdad87448478593.png"
  },
  60348: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_purple.92a08b0d426084778d2c.png"
  },
  60350: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_rainbow.8357037105df3461eff7.png"
  },
  60352: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_red.dc4ae7f9b6fd370d63dc.png"
  },
  60355: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_white.4753f6e312fe91ce7e72.png"
  },
  60364: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pebble_yellow.285cbcbe1dfe1d3fd1fa.png"
  },
  60367: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_pink.b574429357d8eddfff8f.png"
  },
  60373: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_purple.947b665a4729ca83cfd8.png"
  },
  60375: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_rainbow.f868cc7e9ccba040e2f1.png"
  },
  60379: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_red.167966a4686d351ddd28.png"
  },
  60385: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_white.ba4ebac9adfb7f520abf.png"
  },
  60388: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/firecracker_yellow.b2343e68d19e70657b35.png"
  },
  60396: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fish_fillet.94d5e950ca1813be98a7.png"
  },
  60405: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fish_n_chips.0d7c719a38e23e4cb491.png"
  },
  60407: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/flashlight.dc7c6ba1fe3c8c4436b7.png"
  },
  60413: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/floor_creator.ad4dc4564247bf2e00f5.png"
  },
  60421: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fluid_pipe.cf581709cd662b607ea4.png"
  },
  60428: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/flywheel.259b6638b6441015ad19.png"
  },
  60436: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/focus_lens.bf9864160e9c3b473866.png"
  },
  60439: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/football.69ee5a6daf878df19b3c.png"
  },
  60446: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frag_grenade.3de84cc59403e12fb33f.png"
  },
  60452: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fried_rice.5a9c0d5523e6d61b2c21.png"
  },
  60460: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_golem_spawn_orb.dff6698920069ecd09cd.png"
  },
  60464: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_golem_spawner_block_icon.47b693bd9d24de64d564.png"
  },
  60470: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_herring.38a0d02c595eed606420.png"
  },
  60475: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_rod.7e34e86252996a38a134.png"
  },
  60478: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_shard.c810968659fe974e6407.png"
  },
  60487: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_skeleton_spawn_orb.bbd48929e3e2f54f16ec.png"
  },
  60493: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_skeleton_spawner_block_icon.575324e72014ad43bc62.png"
  },
  60502: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_wolf_eel.6e99cfa6a9d05df0a65d.png"
  },
  60508: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_wraith_spawn_orb.1f10db474a7cd4f8aa5f.png"
  },
  60514: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_wraith_spawner_block_icon.4440869b480c6215a6bc.png"
  },
  60517: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_zombie_spawn_orb.29cf50c325675dfe17c2.png"
  },
  60523: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost_zombie_spawner_block_icon.ce5854a66caaa0480d68.png"
  },
  60529: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frostpaint_notie.91f009f07284239c50fb.png"
  },
  60531: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frozen_grenadier.a5bd65db6949cc0cc27c.png"
  },
  60536: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fur.6304bfb008e0d8cf9821.png"
  },
  60542: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fur_armour_2.813a7f0f15ac853a1f58.png"
  },
  60548: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fur_chestplate.f69c01e54d239978101e.png"
  },
  60552: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/furnace.8ea51ed78f5e8258674d.png"
  },
  60561: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_armour_2.e60729bd37d9e28de88b.png"
  },
  60564: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_boots.bf0b678b4956ccc6c3d2.png"
  },
  60571: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_bow.bcec4ce669c70f3f83ca.png"
  },
  60575: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_bow_charging_2.39f1d3e9129bdc457fcd.png"
  },
  60581: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_bow_charging_3.3d1984ee99884ef98105.png"
  },
  60588: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_bow_charging_4.f31426919d27dbf5a22a.png"
  },
  60594: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_chestplate.8c3e2fbf6cb6910d0b56.png"
  },
  60596: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_club.89a708340b5e3f8a72ab.png"
  },
  60602: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_crossbow.d85c14c2b0538690507a.png"
  },
  60608: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_crossbow_charged.76874d911ab6e7c345a0.png"
  },
  60614: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_crossbow_charging_2.58e2233206a5fb8d8e56.png"
  },
  60623: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_crossbow_charging_3.5ea34d87edf3ab8d50c2.png"
  },
  60627: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_crossbow_charging_4.7af53b11c47cac8782d7.png"
  },
  60631: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_dagger.d5f96a590f21a251d5b1.png"
  },
  60633: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_gauntlets.b3aec2ab7372ac420753.png"
  },
  60639: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_helmet.5486c60d43950e68c502.png"
  },
  60647: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_leggings.2dcc1f10ceac3e02cc26.png"
  },
  60650: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_mace.62295aef712861a1b202.png"
  },
  60654: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_shard.5139da722a7873cc1a3b.png"
  },
  60658: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_spear.9c4f29a2b4bf888b8d73.png"
  },
  60666: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_staff.e61bde587dfc4d3dce20.png"
  },
  60670: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_sword.c2c9f8154b8fb84dc9d2.png"
  },
  60674: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/geo_whip.67df39909bf6f7928d87.png"
  },
  60679: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/giant_grouper.02cc528d0db1856e3fad.png"
  },
  60686: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/giant_moray.d858dca476c0a1bed745.png"
  },
  60688: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/giant_stingray.a342cadf9e8273e31f0d.png"
  },
  60690: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/giant_trevally.ede37b7634002c6bd9fe.png"
  },
  60694: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/glacial_lanternfish.9d0e74d1b58fb399e56b.png"
  },
  60696: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/glacial_silverfish.7deec4bba0fbd31d3abf.png"
  },
  60701: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/glistering_melon_slice.dc26cd45fc6ada650f26.png"
  },
  60709: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/glistering_watermelon_slice.643444daa098b72b5748.png"
  },
  60713: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/glow_dust.595402d881245cdc9ec0.png"
  },
  60721: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/glowing_mushroom.34a44ca31b1bbf5019fb.png"
  },
  60723: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/glowing_soup.de17760d90b5f95a3ace.png"
  },
  60725: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_antlers_icon.624eb7e3aef001a6d462.png"
  },
  60729: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_armour_2.2e5aadfc574bdbef7c82.png"
  },
  60735: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_blade.a33bb67bdf31facf4e87.png"
  },
  60739: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_boomerang.641999831065cb38b395.png"
  },
  60741: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_bow.20b8105b6255b01fd4ea.png"
  },
  60743: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_bow_charging_2.8e2e09dc8b404ba0df13.png"
  },
  60752: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_bow_charging_3.bc47a4ecf42686970bbe.png"
  },
  60761: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_bow_charging_4.de4108dda3e539f209cf.png"
  },
  60769: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_carrot.c74fb316c908a2e98f20.png"
  },
  60776: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_club.164ffb4f4ca8619be8c7.png"
  },
  60779: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_coin.a67a5a6a4272d032c79f.png"
  },
  60786: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_crop.6335c7a8523d9c8d3e85.png"
  },
  60790: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_crossbow.e548226d711b51805ef0.png"
  },
  60798: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_crossbow_charged.525abf5501a120b91d9f.png"
  },
  60800: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_crossbow_charging_2.8ab94e532334e728619d.png"
  },
  60806: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_crossbow_charging_3.2e935758cfa3ab242854.png"
  },
  60814: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_crossbow_charging_4.8375422f73ba338c4f19.png"
  },
  60823: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_dagger.4c94cc29b086cc309ffe.png"
  },
  60830: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_enchanting_table.0354573f8ae0fbb52279.png"
  },
  60838: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_fragment.7b426bc22b591fd1f12e.png"
  },
  60846: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_goofy_golem_spawn_orb.d72bd547abe0d8d40868.png"
  },
  60855: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_goofy_golem_spawner_block_icon.de4bb4144a65b8137698.png"
  },
  60860: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_grit.ce29d8ce47507cec283b.png"
  },
  60866: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_guard.498396f8916dc66b3178.png"
  },
  60869: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_guardian_spawn_orb.54f262a0a09b2c58d7c0.png"
  },
  60872: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_guardian_spawner_block_icon.506288b5f28a8803d0c0.png"
  },
  60879: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_handle.6cf3eba1cca1587cbc63.png"
  },
  60883: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_ingot.08a36fa535df2833ce80.png"
  },
  60890: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_key.95dcf3e607892d882482.png"
  },
  60896: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_mace.adb395c00aee5c2b6905.png"
  },
  60902: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_plate.37b0cb1efaec22e11ee5.png"
  },
  60910: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_spear.0654b3a9072f721397bb.png"
  },
  60917: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_trophy.195577ec317f7f54cddf.png"
  },
  60926: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_watermelon_stag_spawn_orb.1d8640cb76da848cb802.png"
  },
  60934: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_watermelon_stag_spawner_block_icon.071e672c2c872443dc9a.png"
  },
  60943: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gold_whip.3c1faea415a67589a2dc.png"
  },
  60946: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_axe.523dc2420d96cde5a63f.png"
  },
  60950: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_boots.f83a8ffde87be6fe5e02.png"
  },
  60953: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_chestplate.5a73ad833f735bf24e79.png"
  },
  60961: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_gauntlets.1e7c221612536d41530a.png"
  },
  60970: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_helmet.d36d0c38d82acd87953f.png"
  },
  60972: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_hoe.e7db2e1b5ea7b75e4206.png"
  },
  60980: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_leggings.087fe19537c264fb7bd5.png"
  },
  60982: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_lucky_clover.6ac24f5f1931c20a296d.png"
  },
  60984: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_mahseer.2e6db0a3c3f0141a6fa5.png"
  },
  60993: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_pickaxe.205c848b0798acf1b67b.png"
  },
  60995: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_shovel.f131a37dcffeeab67202.png"
  },
  60997: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golden_sword.afe1c8c5f02fe3e6412c.png"
  },
  61e3: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/goldheart_engine.ca85f54803cc9ccac62f.png"
  },
  61004: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golem_eye.02d43fabf45732bcc90e.png"
  },
  61006: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/golem_pickaxe.0aab521ba8408f2bac5a.png"
  },
  61008: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gorilla_spawn_orb.56ea585f179b4a63e29c.png"
  },
  61014: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gorilla_spawner_block_icon.8e8e2a3b0f6e5e029295.png"
  },
  61019: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/graphite.69e09ea1d780a3171bef.png"
  },
  61027: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/grass_snapper.9280453320a3e537389c.png"
  },
  61032: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_balloon.270d46c319f932af86bd.png"
  },
  61037: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_bed.a55bb245518e2754fbba.png"
  },
  61040: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_heavy_paintball_gun.658a69b886095e721f61.png"
  },
  61047: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_kart.dc32689d25a3bdd051ac.png"
  },
  61049: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_paint_bow.a17e51abf6f5aee6645c.png"
  },
  61051: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_paint_bow_charging_2.172396e0d0f5a80e8165.png"
  },
  61057: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_paint_bow_charging_3.fe6d17e614d06fdc8e9e.png"
  },
  61062: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_paint_bow_charging_4.81eb88a9d4008957d52d.png"
  },
  61068: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_paintball.3fd4eb357ac8ba00d4b1.png"
  },
  61074: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_paintball_gun.ddddf8bf498a02b3c46d.png"
  },
  61083: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_popup_tower.25d01f7f04d3508869e2.png"
  },
  61085: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/gray_strongbed.ff56fcf9a62da2580fb4.png"
  },
  61087: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_balloon.19b0c54af28b695ba18c.png"
  },
  61089: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_bed.f4ea34e50aa5ad6d883a.png"
  },
  61097: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_directional_arrow.545cbea0d10f3cb50d8d.png"
  },
  61103: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_heavy_paintball_gun.66983bc62117d24646cd.png"
  },
  61111: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_kart.d099fdf6b3ffcbf317b9.png"
  },
  61120: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_paint_bow.354cd0b191b5fb84bc23.png"
  },
  61129: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_paint_bow_charging_2.d3fcf8e7666e51e4e693.png"
  },
  61135: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_paint_bow_charging_3.884f9b4d92aec0dbde1a.png"
  },
  61144: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_paint_bow_charging_4.6c69eb4c0c36fb313fee.png"
  },
  61151: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_paintball.b709e5da9114c5262671.png"
  },
  61153: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_paintball_gun.a522362cd16f0bae19a7.png"
  },
  61157: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_popup_tower.2d40a87413c81293d54c.png"
  },
  61163: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_present.88bfc3fe3775e1863405.png"
  },
  61165: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/green_strongbed.3383086a778fcae9686b.png"
  },
  61174: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/greenfin_loach.9a00e23efa5087f106bb.png"
  },
  61179: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/grenade_launcher.c408b3b0d888da20e16a.png"
  },
  61186: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/grey_directional_arrow.ab2af50b0fd42ed9f4cf.png"
  },
  61190: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/hang_glider.4fd01858ea61b5229451.png"
  },
  61193: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/hang_glider_diamond.0055143378e2c87e1138.png"
  },
  61196: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/hang_glider_gold.37f99ef293ad11d21cdb.png"
  },
  61199: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/hang_glider_iron.2cdfe6e5bddd6f9f61ab.png"
  },
  61204: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/haste_arrow.43cd5bf7b49ab4c8f9b0.png"
  },
  61206: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/haste_potion.b784a6cab2ee3b980a13.png"
  },
  61210: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/hatchetfish.d59b3997f7f7a0e1bded.png"
  },
  61219: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/heal_arrow.5a44b4efcc27d04c269c.png"
  },
  61221: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/heal_potion.3c141c1219041a61a4d7.png"
  },
  61227: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/heat_exchanger.32d905b637167f55ca89.png"
  },
  61232: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/heat_resistance_arrow.79cae89da9cb25bc6ee0.png"
  },
  61236: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/heat_resistance_potion.fb878277980e03baf90f.png"
  },
  61240: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/heatwarp_flounder.80e6fd335a7a5b12ff21.png"
  },
  61247: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/homing_beacon.6120a23fe1d9521a174f.png"
  },
  61254: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/horse_painting.12933c48f81fbea89684.png"
  },
  61259: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/horse_spawn_orb.e0c42d71bad1d7d461e2.png"
  },
  61268: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/horse_spawner_block_icon.b60d892fcaa92a40ee08.png"
  },
  61272: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/hovercraft.9fb6126c3375d02305ca.png"
  },
  61278: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ice_bridge.1d8ade8d494f9bdb8d5f.png"
  },
  61281: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ice_spined_notothenia.b3baf1619c849a3c0247.png"
  },
  61284: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iceball.38a67d0de1a1a06e94b4.png"
  },
  61291: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iceshelf_skate.06688d9df6854ada2477.png"
  },
  61300: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/icy_sculpin.be5b0990f4da0deed2f6.png"
  },
  61306: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/inactive_radar.a718e3514070abdd8d3f.png"
  },
  61311: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/instant_damage_arrow.b05e176717c7114cc05a.png"
  },
  61315: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/instant_damage_potion.5139be36850dda61d6b5.png"
  },
  61318: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/invisibility_arrow.9b71a0bb4b5656a9e4f7.png"
  },
  61327: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/invisibility_potion.c79f95ef7f995122a9f3.png"
  },
  61336: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_armour_2.386e9a7036c2188fdd31.png"
  },
  61340: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_axe.91d5e73a1c93518dfaf3.png"
  },
  61346: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_blade.281f3c6b0b57622ce78f.png"
  },
  61349: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_boomerang.498f3cf239cc6364c56e.png"
  },
  61353: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_boots.bcd7ddf296bf6c069456.png"
  },
  61361: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_bow.ebcf7bc0b5cbaab8334d.png"
  },
  61365: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_bow_charging_2.f7fce6d0d8a8760e76da.png"
  },
  61371: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_bow_charging_3.b19177f6d044c4b03706.png"
  },
  61375: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_bow_charging_4.4b03a08e0c6958f88522.png"
  },
  61377: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_chestplate.9bbd2c2850fe40d70664.png"
  },
  61382: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_club.aa5aaff10c7c7e83d7de.png"
  },
  61385: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_crossbow.676332ed0aed3a790f84.png"
  },
  61391: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_crossbow_charged.c3c73a209f7d0a852704.png"
  },
  61400: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_crossbow_charging_2.558062e33cea7abcad5c.png"
  },
  61405: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_crossbow_charging_3.609d546a2dc97e46def2.png"
  },
  61411: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_crossbow_charging_4.cc70edaa9fe657dd3909.png"
  },
  61413: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_dagger.ca42b04fd7721a17ae77.png"
  },
  61419: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_enchanting_table.e2191cf201485d25706e.png"
  },
  61423: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_fragment.c1099fa23fa34366fb3e.png"
  },
  61426: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_gauntlets.6fcd04c00a08f55f52cb.png"
  },
  61429: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_goofy_golem_spawn_orb.10a73378b5dd56343342.png"
  },
  61432: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_goofy_golem_spawner_block_icon.1b0761ce1c0c1a826b51.png"
  },
  61434: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_grit.06d496910837cddf3b58.png"
  },
  61437: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_guard.eecc85c91fbd40b4f0ba.png"
  },
  61439: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_guardian_spawn_orb.6312b84b2b1d9a200b19.png"
  },
  61443: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_guardian_spawner_block_icon.54dd0e0c9aab910158d3.png"
  },
  61447: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_hammer.4ee405b0933086fa0657.png"
  },
  61450: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_handle.5f7bffaa2f1524b45137.png"
  },
  61456: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_helmet.d20b095304597a0621cd.png"
  },
  61458: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_hoe.f1865d7925eebc921cb0.png"
  },
  61465: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_ingot.630b7daba5648316bb0d.png"
  },
  61472: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_key.dde9847834df32736175.png"
  },
  61478: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_ladder.12d2cc588d8fadd15e49.png"
  },
  61482: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_leggings.2f0a90de5590970169e4.png"
  },
  61491: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_mace.2f2570baa5917de542d4.png"
  },
  61499: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_pickaxe.6d5a1c814208e26e926e.png"
  },
  61504: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_plate.51baaebb9b07e77f8410.png"
  },
  61511: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_shovel.7e0c723ceff900b4b0e4.png"
  },
  61518: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_spear.25e9bad65f997ca14f26.png"
  },
  61520: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_sword.41d755e470a1b0648b41.png"
  },
  61522: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_trapdoor.72dc4bd162dd8ec15509.png"
  },
  61526: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_trophy.685c637c5aa2764e11d5.png"
  },
  61534: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/iron_whip.a0e726851881718239d1.png"
  },
  61541: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jet_armour_2.58cb19e1cb5a89a9077b.png"
  },
  61550: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jetpack.156c22b6c5f7d1c63904.png"
  },
  61556: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/job_application.3f8a5ff40e11d633909d.png"
  },
  61564: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/john_beef.a15cea2e74b93228302f.png"
  },
  61567: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jump_arrow.0ec7515251d7e1be23a9.png"
  },
  61574: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jump_pad.02a22bc934db5c074d03.png"
  },
  61578: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jump_pad_strong.cfd302db48451003dbb5.png"
  },
  61587: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jump_pad_super.390eb7fa67a132a25f90.png"
  },
  61591: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jump_pad_weak.c5b9f8e81baaf0f74820.png"
  },
  61597: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jump_potion.70a540c780a2c3632a26.png"
  },
  61604: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_door.8eb6ccf53f9e63648785.png"
  },
  61606: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_fence.090916fe628e9113cade.png"
  },
  61615: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_fence_gate.2aa8ff4ebc49f1f6cd1f.png"
  },
  61621: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_item_pedestal.743f105046f57a93fd4b.png"
  },
  61625: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_rod.0b97a88bc65d1d003984.png"
  },
  61634: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_sapling.c7586f4d446df0918462.png"
  },
  61637: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_spinefish.ba80e3fe61ba65b2de99.png"
  },
  61646: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_tall_grass_bottom.e1f103c983be99d8673f.png"
  },
  61653: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_tall_grass_top.73290a2f6ccf0a351750.png"
  },
  61658: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/jungle_trapdoor.b36634024a418df731ee.png"
  },
  61667: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_amethite_armour_2.799a712ea0a146b91bdc.png"
  },
  61671: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_amethite_boots.53e329b03805e7537212.png"
  },
  61674: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_amethite_chestplate.9b9a9e786af0c1e93c75.png"
  },
  61678: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_amethite_gauntlets.1eb3f699abebe4da4f5d.png"
  },
  61684: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_amethite_helmet.4bc0034ce1c66994ef87.png"
  },
  61691: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_amethite_leggings.94fc1c2db86c45071b8c.png"
  },
  61694: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_diamond_armour_2.38c4e747375712926ee9.png"
  },
  61700: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_diamond_boots.794fc1b172dfc8b298a6.png"
  },
  61709: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_diamond_chestplate.849bdecc73b143016f39.png"
  },
  61715: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_diamond_gauntlets.5be6b93bf41f5f55e54f.png"
  },
  61724: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_diamond_helmet.c8f839f4ed8a52a3febc.png"
  },
  61732: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/kingly_diamond_leggings.7b8506ded79fda69dc64.png"
  },
  61741: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/knight_heart.8164f3912d464c340968.png"
  },
  61745: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/knight_sword.4fd4bad52de067c60324.png"
  },
  61749: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/knockback_arrow.4dd746ea60e152f8eb0f.png"
  },
  61751: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/knockback_potion.3e7024c2c0459f824c65.png"
  },
  61759: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_aspen.5dfe80eb3f210716f54a.png"
  },
  61768: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_cedar.205a2dbc31ca9736d612.png"
  },
  61776: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_cherry.11edd5731559faf214f2.png"
  },
  61779: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_jungle.89783a0d1d64f75825e3.png"
  },
  61782: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_mango.dbd11028af6c332d0204.png"
  },
  61789: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_maple.d09779afc3f29eea1689.png"
  },
  61795: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_palm.08119819af5787aad08d.png"
  },
  61802: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_pear.29344c0cfba12cefe63e.png"
  },
  61806: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_pine.10627c0e2201b3a6bf44.png"
  },
  61811: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_plum.49e32d0ac8d378d55cfb.png"
  },
  61817: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ladder_spectral.c007d573ac06831b054d.png"
  },
  61826: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/landing_pad.5810368314003d0e9257.png"
  },
  61831: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lantern.8638af99ad9f04c64756.png"
  },
  61839: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lava_bucket.7a5605f75811656fded1.png"
  },
  61845: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lavaflow_trout.b6fbfee56293f9a7c255.png"
  },
  61850: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lavawake_slopefish.feb01482bf39280aba0f.png"
  },
  61857: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/leaf_bed.14bfa7704ef32de533fd.png"
  },
  61859: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/leather.ed898817ca00919b6769.png"
  },
  61868: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lettuce.07a335ceaa07f9954549.png"
  },
  61874: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lettuce_plant_stage0.8909e0dc09b2a9b48ec5.png"
  },
  61879: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lettuce_plant_stage1.4d9fb770d2e35c533a5a.png"
  },
  61882: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lettuce_plant_stage2.31f7c8bd95f1757e5b16.png"
  },
  61890: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_balloon.9f13be37f081168e3136.png"
  },
  61897: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_bed.f65f12155417736e6856.png"
  },
  61900: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_car.43b65e81792eb9f552b8.png"
  },
  61906: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_directional_arrow.682edd663f85ef50eacc.png"
  },
  61912: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_heavy_paintball_gun.877ff361e8cd84efc9a7.png"
  },
  61915: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_kart.e04e3e7c5b5c85b5c712.png"
  },
  61918: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_paint_bow.c18086e08ee3579cddb5.png"
  },
  61927: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_paint_bow_charging_2.de1540c6f0bb73f1d712.png"
  },
  61935: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_paint_bow_charging_3.9ef06f0ad2f89b7df3d0.png"
  },
  61938: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_paint_bow_charging_4.0e538b1e6be17484f5e2.png"
  },
  61947: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_paintball.793ccbdd04b1c17b5dbf.png"
  },
  61952: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_paintball_gun.de5fa1443ac5556fbc9c.png"
  },
  61956: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_popup_tower.80c81f17d01c0ecd2b4d.png"
  },
  61964: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_blue_strongbed.dc232314b4c8cbbb9bfd.png"
  },
  61967: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_balloon.b05c29348af869601dba.png"
  },
  61969: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_bed.98b2ce9f61c6324dbd94.png"
  },
  61975: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_heavy_paintball_gun.7928b581fd5bd077cf2c.png"
  },
  61983: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_kart.c49009ae6f5305d7a317.png"
  },
  61986: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_paint_bow.9de97576367f9d4635b9.png"
  },
  61990: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_paint_bow_charging_2.bf279fe9191db3af8455.png"
  },
  61992: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_paint_bow_charging_3.f931ec2cc443178078d9.png"
  },
  61995: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_paint_bow_charging_4.c83196f13bb521b47fea.png"
  },
  62003: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_paintball.3617ab8223b6d056b98d.png"
  },
  62009: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_paintball_gun.bdd954043e9f864ec613.png"
  },
  62018: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_popup_tower.741c0cfd983aa0bba037.png"
  },
  62025: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_gray_strongbed.d466a9a8d62b5129366f.png"
  },
  62031: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/light_grey_directional_arrow.734c712203f99a9f7e5b.png"
  },
  62036: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lily_of_the_valley.5252d9ae741dc8dc75a3.png"
  },
  62045: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lily_pad.d0d36bdfe34d3284626b.png"
  },
  62049: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_balloon.c6f4edbc2ee82530095f.png"
  },
  62056: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_bed.5aa88b18a9372d675ff0.png"
  },
  62063: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_directional_arrow.0d0810868beda66629fe.png"
  },
  62068: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_heavy_paintball_gun.80e5208b5f6628bb91a4.png"
  },
  62072: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_kart.90fdae630d0f23a1b16b.png"
  },
  62081: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_paint_bow.4576131f28a4d525d53f.png"
  },
  62088: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_paint_bow_charging_2.032923356de0eebddcbd.png"
  },
  62093: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_paint_bow_charging_3.b2e531c02fc61af67fc3.png"
  },
  62099: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_paint_bow_charging_4.cea81c6a599e4fc8df0b.png"
  },
  62101: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_paintball.3a6ab0974b4319880ee9.png"
  },
  62109: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_paintball_gun.40df22df9d1f6dc977c1.png"
  },
  62112: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_popup_tower.c18858c639abab727a27.png"
  },
  62119: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lime_strongbed.f0372d1fdf01ebd2f4ae.png"
  },
  62121: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/logic_board.d48ec2c1e152aee59ddd.png"
  },
  62124: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lucky_armour_upgrade.068700f127a44f55e84e.png"
  },
  62133: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lucky_bomb.2f9d17437a1fdfc6fd73.png"
  },
  62135: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lucky_clover.e3a612e7f48924937ea8.png"
  },
  62140: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lucky_rod.0df93e6188b469d82e79.png"
  },
  62148: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lucky_sword_upgrade.a698ce3c94898b05e6f7.png"
  },
  62156: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lucky_tools_upgrade.64164e25f13d3ee4ca80.png"
  },
  62163: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/lunite.9786c7374506d9d4fcef.png"
  },
  62171: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/machine_hull.1a0c615268519b6a913c.png"
  },
  62180: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/machine_parts.b4ffa197bdf88277ab73.png"
  },
  62183: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_balloon.ce91517e9f2739cf6bd9.png"
  },
  62187: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_bed.c79b2441b65b30bea1d6.png"
  },
  62196: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_directional_arrow.0226f9a507afbb9091fb.png"
  },
  62201: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_heavy_paintball_gun.0918a09e06bb4f538605.png"
  },
  62207: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_kart.826e42e6f42abe05d9a9.png"
  },
  62215: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_paint_bow.46c859154656f35f975f.png"
  },
  62219: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_paint_bow_charging_2.f990de9b954a94ca135f.png"
  },
  62227: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_paint_bow_charging_3.8b7056f03b553efe2a7c.png"
  },
  62236: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_paint_bow_charging_4.2df6757593ace57b535e.png"
  },
  62238: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_paintball.920bd5e79d203206d8c9.png"
  },
  62240: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_paintball_gun.22e7c870ee78ca60786d.png"
  },
  62248: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_popup_tower.258716c673511b064c6d.png"
  },
  62256: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magenta_strongbed.b56357f6c6b09ff30deb.png"
  },
  62264: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magma_golem_spawn_orb.d0f596bb822673d2909d.png"
  },
  62269: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magma_golem_spawner_block_icon.bac7b48ecaaeb6712dc5.png"
  },
  62273: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magma_sardinella.0a271978131ea23f7bc6.png"
  },
  62281: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magma_trout.265c8e3519a82dd6b17d.png"
  },
  62286: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel.317a15e333bf9914f4a4.png"
  },
  62292: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_armour_2.fa9d051c8858b31ee516.png"
  },
  62296: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_axe.2c72da9788561ae992c5.png"
  },
  62301: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_blade.19dc3d18f342d22f4fa7.png"
  },
  62310: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_boomerang.6ab199a0351704f6d8f2.png"
  },
  62316: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_boots.435e6e3d721c1f7e28e0.png"
  },
  62321: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_bow.26305bf21bcbdff4dda8.png"
  },
  62323: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_bow_charging_2.ce2bc50ff519e3397e17.png"
  },
  62326: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_bow_charging_3.c99513acc9e0dc1d15ea.png"
  },
  62331: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_bow_charging_4.dbac1f42f01f48ebcd9f.png"
  },
  62334: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_chestplate.bef4ffb6fd34c5d86a7a.png"
  },
  62341: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_club.13957d615370f98ce4f7.png"
  },
  62346: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_crossbow.52fbe06b5bbf1d3cdd8f.png"
  },
  62352: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_crossbow_charged.c008b9c4ba8d2605b85c.png"
  },
  62358: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_crossbow_charging_2.db0fb6ac91992ffbb08b.png"
  },
  62362: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_crossbow_charging_3.6d53748fe43048a41ecc.png"
  },
  62368: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_crossbow_charging_4.c58d502709596729af7b.png"
  },
  62376: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_dagger.40a3ce58a1a8baec5262.png"
  },
  62385: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_fragment.8085df3ed967ce6c8041.png"
  },
  62390: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_gauntlets.95b2a9e3b573688efa09.png"
  },
  62392: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_guard.841609ffb45cfd8de0dc.png"
  },
  62400: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_handle.84050f0dbc310d21620d.png"
  },
  62404: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_helmet.adffd7a0ce7a1add8b2e.png"
  },
  62409: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_hoe.370f274cc5e0a986d087.png"
  },
  62413: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_leggings.546f08e81088cd7b42fb.png"
  },
  62420: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_mace.08184454186de4b99ab4.png"
  },
  62427: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_pickaxe.cdabc2bc751df15eff9f.png"
  },
  62434: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_shovel.2adfa734696c6862ed1a.png"
  },
  62441: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_spear.2cb480f9328c7a3b1621.png"
  },
  62450: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_sword.edcf29994b3526c7f713.png"
  },
  62453: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmasteel_whip.c2f8db8e74da36be3882.png"
  },
  62457: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magmaward_fuel.d3d133d7babf70fdbe3d.png"
  },
  62461: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mangler_catfish.07311abadc6ad6f7b579.png"
  },
  62467: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mango.3cee1dbc3b6263832f66.png"
  },
  62471: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mango_door.9cc36d2b23a708d058c4.png"
  },
  62475: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mango_fence.73c0b324251e1aa8a1cc.png"
  },
  62478: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mango_fence_gate.557aa1c1839617ccd592.png"
  },
  62487: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mango_item_pedestal.3e3861ef96db2bcaf1f2.png"
  },
  62494: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mango_sapling.a836ce41bd0641a70a34.png"
  },
  62500: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mango_trapdoor.79d65be7c4cd0fa0dd50.png"
  },
  62502: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mangrove_herring.c5b7717317ef37c2598b.png"
  },
  62504: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/maple_door.9bf53afd57178f4f3508.png"
  },
  62507: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/maple_fence.439e7c2ab5f08a88ab03.png"
  },
  62510: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/maple_fence_gate.542d0978befc20075121.png"
  },
  62515: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/maple_planks_bridge.37bff8ffdbc437bdb26d.png"
  },
  62524: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/maple_sapling.a458078d59cdff34be51.png"
  },
  62533: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/maple_trapdoor.7574633dcfd9d0918925.png"
  },
  62537: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/marbled_moray_cod.fe26a4263661883fa2c0.png"
  },
  62543: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/master_rod.2c98abc19ee54cd885bb.png"
  },
  62546: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/meaty_bone.17e91c9c2074b2388482.png"
  },
  62553: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/medkit.7ca0708ea06db0f7e272.png"
  },
  62555: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/melon_seeds.51629833033112778929.png"
  },
  62559: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/melon_slice.c2d096876e380e6ce746.png"
  },
  62565: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/merger_pipe.b9c3b5f866fbeaa370e5.png"
  },
  62567: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/messy_stone_bridge.aa0661a3021594ac2230.png"
  },
  62574: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/military_armour_2.0ef8f81725cd34acccca.png"
  },
  62576: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/military_boots.0ed34c9c6f1c9623bf7f.png"
  },
  62584: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/military_chestplate.602f984125d90397defa.png"
  },
  62592: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/military_gauntlets.95080aa86c803ea1172e.png"
  },
  62597: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/military_helmet.b49163199cb684b64b55.png"
  },
  62602: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/military_leggings.5bdb6cc77c3ce8a9dc6c.png"
  },
  62611: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/milk_arrow.8a1cc030ef9e6956af6d.png"
  },
  62618: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/milk_potion.2772e3a429a914c1ecfa.png"
  },
  62623: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mining_grenade.77eb7a023d82672e747f.png"
  },
  62627: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mining_helmet.a9dd1e2469c4778d40d2.png"
  },
  62629: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mining_yield_arrow.f13c464d78428ad7ef9d.png"
  },
  62636: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mining_yield_potion.a4c6e247c0efbfd54517.png"
  },
  62639: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mireback_carp.d286cf77cbdc02b128ff.png"
  },
  62644: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mob_cage.d89e6c03044e1699536a.png"
  },
  62652: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mob_cage_filled.851b53905f2fad9c7568.png"
  },
  62659: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mob_capsule.0e43f0c427ae21b04a45.png"
  },
  62665: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mob_capsule_filled.a86991bd71a4d0b50cc8.png"
  },
  62673: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mob_catcher.8755eff46c366e066aa2.png"
  },
  62680: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/molten_cog.e8d1818a1d5971857b23.png"
  },
  62689: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/molten_lotella_cod.6545717570a3cf7529c5.png"
  },
  62692: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/molten_magma_rod.110843ea867f6d50e9a4.png"
  },
  62697: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/monster_truck.3b2d34711b676d4af8f7.png"
  },
  62699: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonfish.09e71b06433f9c93b10e.png"
  },
  62701: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonlit_boomerang_fish.793e53e9186e336b4d1d.png"
  },
  62705: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone.53034e43ee1bdd5e6646.png"
  },
  62708: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_axe.c940eea3190bb3e135ef.png"
  },
  62717: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_blade.0ca9c14de61728a64add.png"
  },
  62725: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_boomerang.7b940f9577a824893a4a.png"
  },
  62730: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_club.e13ccc5c3fb04d9054a7.png"
  },
  62737: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_dagger.384327d0f5840d91a4b0.png"
  },
  62746: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_dust.1bb5e91ff17e296a9c87.png"
  },
  62749: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_fragment.98b9a171d520ab3f88ab.png"
  },
  62751: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_goofy_golem_spawn_orb.3f2b872552467a445e83.png"
  },
  62754: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_goofy_golem_spawner_block_icon.d06f4a30ed26ef3ec6d7.png"
  },
  62761: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_guard.894395d1a99464e27211.png"
  },
  62765: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_guardian_spawn_orb.0904d5ba999e783a528c.png"
  },
  62772: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_guardian_spawner_block_icon.43ee3c73c6473be6cf8d.png"
  },
  62780: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_handle.9819b8a9d727356bd8b1.png"
  },
  62788: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_mace.7cfd7bc7eba616c84b50.png"
  },
  62791: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_orb.7d625ad288e4092b5e21.png"
  },
  62799: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_pickaxe.15d466da78db2f58a668.png"
  },
  62807: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_pupfish.ef24f3a92c2a09e85d20.png"
  },
  62809: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_remote.226d30203895b8c14dd1.png"
  },
  62817: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_remote_explosive.07b532b0faca595bed52.png"
  },
  62821: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_spear.9f325cdcb51486a4d224.png"
  },
  62824: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_sword.15f4fc0e1a31f82d45b9.png"
  },
  62827: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_trophy.7bd12258d830ecc4d28f.png"
  },
  62835: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/moonstone_whip.ae0392d883fed5af7502.png"
  },
  62838: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mossback_arapaima.98ee59345075f34df56b.png"
  },
  62842: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/motor.7ae0b21856024d2d713f.png"
  },
  62845: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/motorcycle.4d17e12676bf8e91b20a.png"
  },
  62854: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mudbelly_tilapia.0922bff9026e0a989ea3.png"
  },
  62860: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mudline_perch.2f8c097dadfa53c786db.png"
  },
  62866: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/murk_stingray.857814a6de63742f305d.png"
  },
  62875: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/murkborne_ray.d9b1566742c5af0a867f.png"
  },
  62877: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/muscle_car.ac65a393c8ed01ac6a2f.png"
  },
  62881: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mushroom_soup.5aeee1e2a1f607343f77.png"
  },
  62890: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mythic_rod.675af9b28b9b0e3f0e79.png"
  },
  62899: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/name_tag.122967d8e95cca77ca89.png"
  },
  62901: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/needlefish.5c66b23a5782e3625911.png"
  },
  62905: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/net.d475635049459ae3f79f.png"
  },
  62910: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/netherite_hoe.60f0121a3f8f045ce76d.png"
  },
  62917: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/night_vision_soup.0854474fa4ffd52e5274.png"
  },
  62923: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nomai_moray.9d5cf729df945d003b17.png"
  },
  62931: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/northern_wolffish.7436105ed52af7a25335.png"
  },
  62939: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard.ef4c76d6b8cc4e7c0d3a.png"
  },
  62945: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing.562a8fe6a034a1a63fcb.png"
  },
  62947: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing_bottom.10da96bd20e85d7ee15f.png"
  },
  62954: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing_bottom_left.df09343429ce0e0f6f42.png"
  },
  62958: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing_bottom_right.df09343429ce0e0f6f42.png"
  },
  62965: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing_left.7d0d03805de895cdb3da.png"
  },
  62971: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing_leg.c58f733f9d0a56bd4c3e.png"
  },
  62979: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing_right.7d0d03805de895cdb3da.png"
  },
  62983: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing_top.940ddbdcc38372806e31.png"
  },
  62992: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing_top_left.06bbf922e40737b837a4.png"
  },
  62996: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_standing_top_right.06bbf922e40737b837a4.png"
  },
  63003: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_wall.562a8fe6a034a1a63fcb.png"
  },
  63009: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_wall_bottom.10da96bd20e85d7ee15f.png"
  },
  63013: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_wall_bottom_left.df09343429ce0e0f6f42.png"
  },
  63017: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_wall_bottom_right.df09343429ce0e0f6f42.png"
  },
  63026: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_wall_left.7d0d03805de895cdb3da.png"
  },
  63031: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_wall_right.7d0d03805de895cdb3da.png"
  },
  63034: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_wall_top.940ddbdcc38372806e31.png"
  },
  63040: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_wall_top_left.06bbf922e40737b837a4.png"
  },
  63049: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/noticeboard_wall_top_right.06bbf922e40737b837a4.png"
  },
  63054: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_armour_2.95308fcd32a39abdc055.png"
  },
  63059: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_blade.d507da7d50dff321becc.png"
  },
  63066: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_boots.e5be5dbb705fe7bdd0da.png"
  },
  63069: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_chestplate.1bd896fbf4ec720f7db3.png"
  },
  63077: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_gauntlets.b00ab10809fa7b737c4e.png"
  },
  63081: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_helmet.ad04e169a2db5c28c1be.png"
  },
  63083: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_jet_armour_2.03c5ce5972d2562b9717.png"
  },
  63088: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_jetpack.9c0373b28831d1b5672f.png"
  },
  63096: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_leggings.43b820baaa823dbd20c0.png"
  },
  63098: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_matter.338519c1b6b62f1d2c7b.png"
  },
  63101: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_multitool.70a9dbd623ed2e671b41.png"
  },
  63106: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_trophy.49abcd0abffebf4f1cea.png"
  },
  63108: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_upgrade.ccc65b9340a3d124be67.png"
  },
  63114: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/nova_wrench.2e406257332cdf48e0da.png"
  },
  63123: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/oak_boat.239280fa7d4f9d416cc1.png"
  },
  63130: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/oarfish.c0fe1df093abd7884a3e.png"
  },
  63134: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/oats.f5f4f62233fdbc35e1ce.png"
  },
  63139: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/obsidian_boat.1eaf502e4a8bd95edb7c.png"
  },
  63144: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/obsidian_rod.587eb112eeefd452454c.png"
  },
  63150: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/off_roader.f340569ecc42485d86b9.png"
  },
  63154: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/omelette.7a1343ef487642cf0d44.png"
  },
  63156: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/onion.623ce9f5a7d0a9d1c501.png"
  },
  63164: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_balloon.fc11812ae0a7d7e19dc9.png"
  },
  63166: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_bed.db8f0660212364cf27ba.png"
  },
  63168: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_directional_arrow.152d06a7d863ef407deb.png"
  },
  63171: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_heavy_paintball_gun.161e9e423e70b2bad5d4.png"
  },
  63180: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_kart.fbf82acd81be7b80179b.png"
  },
  63183: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_paint_bow.4a297eece9b95cc641e1.png"
  },
  63186: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_paint_bow_charging_2.8c75e65a7b210c00c2e2.png"
  },
  63192: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_paint_bow_charging_3.96402d9798c0d9efe0f6.png"
  },
  63198: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_paint_bow_charging_4.47eaa50c1ba66ac1bcee.png"
  },
  63202: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_paintball.138fa23d300b63604b6b.png"
  },
  63209: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_paintball_gun.ccc5b4c1485d17250f93.png"
  },
  63213: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_popup_tower.fb9873a5070a58f68975.png"
  },
  63216: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_strongbed.9a6f106303cb17a9af3a.png"
  },
  63219: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/orange_tulip.e718114316934958b914.png"
  },
  63228: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/ore_lens.ad50f62f3d772160c543.png"
  },
  63230: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/oxeye_daisy.ad1246a1daa7482659c3.png"
  },
  63235: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/paleice_rockcod.61db920b4fbe6caf9a64.png"
  },
  63241: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/palm_door.69f2cfc9e030e1d5dfb5.png"
  },
  63248: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/palm_fence.cb911e3dd33ed847de86.png"
  },
  63250: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/palm_fence_gate.27c561e2beaf0a3c89d4.png"
  },
  63257: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/palm_item_pedestal.41521f4421eb2bc28092.png"
  },
  63259: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/palm_sapling.c7e56e9bb507d43b16b1.png"
  },
  63267: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/palm_trapdoor.5d44053227da3c895981.png"
  },
  63272: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/parsnip_plant_stage0.3886f29c84ee49ee9c2d.png"
  },
  63277: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/parsnip_plant_stage1.9acc86279b7fdb9e99ac.png"
  },
  63286: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/parsnip_plant_stage2.b4375bdff91b92cc522e.png"
  },
  63288: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pear.67351d7685fb2b75f046.png"
  },
  63294: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pear_door.00b00826ddb87555e75d.png"
  },
  63300: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pear_fence.57d245e574381faa477f.png"
  },
  63306: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pear_fence_gate.b401ee0c1f7221e1da29.png"
  },
  63312: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pear_item_pedestal.091b4192b5d1152688f1.png"
  },
  63315: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pear_sapling.bb7f9fe03cbd3a03c351.png"
  },
  63320: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pear_trapdoor.014ed69c3f7390648bb3.png"
  },
  63326: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pearlescent_moonfish.125f28e1174b9b52042e.png"
  },
  63334: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pebble.48bd7148b88b8329ac9b.png"
  },
  63339: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/permafrost_halibut.c0ba5891a65dd3ce5b29.png"
  },
  63347: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pig_painting.a2540f2d06cfd59e4358.png"
  },
  63354: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pig_spawn_orb.c8abf4f3de4ad38a58ed.png"
  },
  63357: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pig_spawner_block_icon.561f84c2d0c646925025.png"
  },
  63360: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pine_door.8af6576b8d5101084776.png"
  },
  63363: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pine_fence.4410a5caf400feba4b42.png"
  },
  63372: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pine_fence_gate.b879351a630c059754b5.png"
  },
  63378: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pine_fern.9246ba38000c33971c01.png"
  },
  63380: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pine_grass.9339a2186b62aeb03004.png"
  },
  63384: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pine_item_pedestal.bab2be7439b72017b940.png"
  },
  63392: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pine_sapling.e81e6472ff1caec8e047.png"
  },
  63399: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pine_trapdoor.29ed7cdf1e177046bf01.png"
  },
  63406: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_balloon.25aa219678dc47403522.png"
  },
  63408: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_bed.de3d4b127a9c02e0c96e.png"
  },
  63415: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_directional_arrow.e69ebd259b262a31ebdd.png"
  },
  63423: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_heavy_paintball_gun.def6712ae98a6e60e686.png"
  },
  63425: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_kart.4cfc48c51491cdd31b74.png"
  },
  63427: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_paint_bow.f396cfe6743d31fe2927.png"
  },
  63436: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_paint_bow_charging_2.67f53c4a028fcab475e1.png"
  },
  63442: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_paint_bow_charging_3.ffd8a430997e2f0acf81.png"
  },
  63444: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_paint_bow_charging_4.188035862031d6abc9ee.png"
  },
  63452: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_paintball.55870b5ed2e1d6b1c0b2.png"
  },
  63456: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_paintball_gun.dd705aa4b029885f8653.png"
  },
  63460: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_popup_tower.65f6d28c38ce05d18171.png"
  },
  63468: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_strongbed.304aeb693f29dcf93dc6.png"
  },
  63473: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pink_tulip.f6463eb4309d4df8c87c.png"
  },
  63481: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pipe.1e45178e4070e1014ae0.png"
  },
  63488: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pithead.9a958116c62347adb345.png"
  },
  63493: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/placeholder.fc4ffe2bcb99a26e6461.png"
  },
  63498: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/plum.49b0918d08837eb1c8d1.png"
  },
  63503: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/plum_door.77d579f30c46300f1397.png"
  },
  63507: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/plum_fence.4c1a9525878183e80bd9.png"
  },
  63516: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/plum_fence_gate.cd8f798fa4064445ff6d.png"
  },
  63524: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/plum_item_pedestal.1cb5e3a9cb21b0d5374e.png"
  },
  63533: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/plum_sapling.74d8cd91e65bb5d1ed70.png"
  },
  63536: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/plum_trapdoor.df2226f024c1cf4d20a9.png"
  },
  63540: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/plutonium_pellet.9a5208bece3a4f0ea452.png"
  },
  63545: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pocket_terminal.a909e4fbb2cf52078f34.png"
  },
  63548: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/poison.590465b6aed70dea091b.png"
  },
  63550: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/poison_arrow.b7e2d87836c44460a1b9.png"
  },
  63556: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/polarflash_electron.5e602f007ba346349107.png"
  },
  63564: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/police_car.ff78a8ee0f01add15c06.png"
  },
  63572: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/poop.42538b1fa350d78e6843.png"
  },
  63574: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/poppy.30e041818d6d868c6eb9.png"
  },
  63583: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/porridge.16cd43f2d423d3d53b18.png"
  },
  63588: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/potato_plant_stage0.2788be967438450ff282.png"
  },
  63594: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/potato_plant_stage1.55123fd2e713e229625f.png"
  },
  63600: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/potato_plant_stage2.c2f1df6b4551ab514e5f.png"
  },
  63608: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/potato_seeds.14a5d53378955824aff8.png"
  },
  63616: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/potion.859cb589bf0cd9460b27.png"
  },
  63625: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/potion_table.c8292102dcaf609bd86a.png"
  },
  63628: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/power_coupler.d814466f0553a5b97c73.png"
  },
  63630: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pull_charm.9aeea4c0fc4a8b377ebd.png"
  },
  63633: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pumpkin_pie.ef2e27d7aaec9ae0873d.png"
  },
  63641: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pumpkin_seeds.1b18683b84fc9908aa7b.png"
  },
  63647: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_balloon.a27969598a466d131a73.png"
  },
  63653: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_bed.d2baf8c9c0c641859f9b.png"
  },
  63659: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_directional_arrow.67152b342bc83accafd1.png"
  },
  63667: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_heavy_paintball_gun.6d014958c16758ff9be0.png"
  },
  63673: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_kart.cc7e821390717412defe.png"
  },
  63678: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_paint_bow.8b6e7f1ace495daa6641.png"
  },
  63685: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_paint_bow_charging_2.7d6a8f0c0aee6b5d0b8b.png"
  },
  63688: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_paint_bow_charging_3.0484f0cda38b6a497583.png"
  },
  63696: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_paint_bow_charging_4.3ceb76aa6dbbd9916406.png"
  },
  63703: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_paintball.5b5004337aa33e6ffad8.png"
  },
  63711: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_paintball_gun.3b4f7131f7bd48da454f.png"
  },
  63717: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_popup_tower.ef7e10bf29621d4372b9.png"
  },
  63724: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/purple_strongbed.2c7d392b4cc6c4d88b05.png"
  },
  63731: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pyroclast_eel.10cb62f9b95e3b50944c.png"
  },
  63740: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pyroscale_grouper.60e8dfb028ebea29880a.png"
  },
  63749: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/radiant_spark.61ade2b8a7f271413397.png"
  },
  63757: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rainbow_guppy.83414c8d9abc73f2dfa0.png"
  },
  63762: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_beef.2365fe5a957fe6b1162e.png"
  },
  63770: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_copper.65f1be3cea04ce549330.png"
  },
  63776: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_gold.d36356c3f526b0a89d97.png"
  },
  63780: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_iron.5ed058fa5b57a7fdece8.png"
  },
  63786: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_mutton.4ec1eca0b702db1146b5.png"
  },
  63793: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_porkchop.4b9461ebcb01f412a82b.png"
  },
  63800: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_potato.c05f247486bd3ea3b5d8.png"
  },
  63803: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_uranium.c74de8f10aa416533895.png"
  },
  63809: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_venison.2b7acfc7976950eb0932.png"
  },
  63811: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/raw_voltite.0485db6ebc869c6453cd.png"
  },
  63815: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/reactor_blueprint.d9b6b2d96bfd4cd33a2b.png"
  },
  63822: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/recall_beacon.d3eac26d8532c77206e2.png"
  },
  63827: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_balloon.5f71a5dcf67a71302070.png"
  },
  63836: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_bed.dd086220dfe1243d53eb.png"
  },
  63839: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_cabbage.3057b8abf4a125d9b794.png"
  },
  63842: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_cabbage_stage0.be41914ec5488e190bb9.png"
  },
  63845: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_cabbage_stage1.8ce9374d81b2d97e0fdd.png"
  },
  63847: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_cabbage_stage2.caf6e59b98605c8b68d4.png"
  },
  63851: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_directional_arrow.504dfd4c76694953b387.png"
  },
  63857: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_heavy_paintball_gun.127639b9823c41d9cbb5.png"
  },
  63863: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_kart.b741395448221ae9f81d.png"
  },
  63867: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_mushroom.3f8d0b597caf1a064b78.png"
  },
  63873: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_paint_bow.5a9f839d8d6cb2730377.png"
  },
  63882: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_paint_bow_charging_2.a1a2a4e20e7fb584cbf5.png"
  },
  63885: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_paint_bow_charging_3.bae784cfde730a5c02a3.png"
  },
  63888: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_paint_bow_charging_4.c482a409d1294e6e8668.png"
  },
  63893: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_paintball.32461509920eaaa64495.png"
  },
  63896: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_paintball_gun.4a36176d8be969ea2487.png"
  },
  63902: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_popup_tower.f0274af4cc0494119a1c.png"
  },
  63904: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_present.a90c04b391d0c649a7cc.png"
  },
  63910: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_pyreside.74720a1f057e35a4ab3d.png"
  },
  63915: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_snapper.5a40c3d12f6434bd2177.png"
  },
  63917: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_strongbed.1018853d157017b0eb51.png"
  },
  63925: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/red_tulip.dc171a26716ddeb5724a.png"
  },
  63934: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/reedglass_minnow.84eb745343fedeb692f5.png"
  },
  63942: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/reef_sardine.cc44869a0ac9a77853ae.png"
  },
  63948: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/regen_arrow.deefed26444a6481b4eb.png"
  },
  63956: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/regen_potion.3a2ff886a4bef79017db.png"
  },
  63961: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/reinforced_ball.ed1af82829c3ef758985.png"
  },
  63965: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/reinforced_pebble.b4e8b79c221d3c201f6b.png"
  },
  63969: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/relay_coil.aa52f7926823d2076c8e.png"
  },
  63978: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rice.ab55aae9cf7f73bdb22e.png"
  },
  63983: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rice_seeds.096b587ed340d399b525.png"
  },
  63990: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rimesnouted_lancetfish.fbf4d5167e70fd058f2f.png"
  },
  63993: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/river_water_bucket.7c746b14e3666da526dd.png"
  },
  63999: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/roast_dinner.4324fef2708203f2ab0f.png"
  },
  64007: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rocket.bb91415b269ccacdd317.png"
  },
  64013: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/root_flounder.14283c1f3d2a5718d02f.png"
  },
  64021: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/root_perch.5d140eae059a019efcb4.png"
  },
  64027: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rotslab_eel.f2ff7dfdf15085e60309.png"
  },
  64029: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rotten_brain.e808bf985c93f347827b.png"
  },
  64036: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rotten_flesh.8bab1d95d1e474f45943.png"
  },
  64041: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rpg.087386949f66b195ef8d.png"
  },
  64044: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite.c9b43f2bd4f391eca7ee.png"
  },
  64050: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_armour_2.00e28e3c7f4bb222647d.png"
  },
  64058: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_axe.6fd6079c538321d31efc.png"
  },
  64067: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_boomerang.b8016511f93eee323f8a.png"
  },
  64076: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_boots.edea544e483de4d53464.png"
  },
  64080: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_bow.72d07b9dd7593e68bf60.png"
  },
  64089: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_bow_charging_2.50a82b8e0dbcde08c0e3.png"
  },
  64093: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_bow_charging_3.1d77b296937a73513ba2.png"
  },
  64096: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_bow_charging_4.14515eed4d1cda3ab87e.png"
  },
  64102: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_chestplate.e88632a70105b35f64e1.png"
  },
  64105: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_club.1364741167171f1c0cf8.png"
  },
  64112: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_crossbow.56adf7fc47a95d3ba955.png"
  },
  64120: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_crossbow_charged.425b8a2090cad922b163.png"
  },
  64126: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_crossbow_charging_2.59421060346a3a791d4c.png"
  },
  64134: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_crossbow_charging_3.52078e43d2ad39dbe4ce.png"
  },
  64138: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_crossbow_charging_4.12c79e65838321451cf0.png"
  },
  64145: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_dagger.12fe6b52d3d15c5266a3.png"
  },
  64153: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_fragment.5e408ffa5300fb72cb72.png"
  },
  64156: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_gauntlets.20f97a9491bd95e02674.png"
  },
  64161: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_helmet.d27f4f4f76b79c1445e2.png"
  },
  64170: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_hoe.974f22a494f15eaff3ee.png"
  },
  64176: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_leggings.323987b891c6b6706f40.png"
  },
  64180: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_mace.2d13d1dfd00a569beaa8.png"
  },
  64188: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_pickaxe.ffc82852201589cfde41.png"
  },
  64195: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_shovel.44f354833f7725cc8a60.png"
  },
  64203: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_spear.6cdc5f045e1972bf7270.png"
  },
  64208: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_sword.ad812456b131357eda73.png"
  },
  64210: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rubellite_whip.c9f3c402079df681d7c3.png"
  },
  64216: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rust_scad.171cfd4441431b188adc.png"
  },
  64218: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/rusty_rod.53c52abb9e4cd1efb757.png"
  },
  64226: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/saddle.4e1c3c296ffec6cda94f.png"
  },
  64231: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/salad.f78baeeddba4e9dbdfc1.png"
  },
  64238: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/salvaging_table.f7cde993601e083ae6ae.png"
  },
  64246: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sandbelly_piranha.f634aa245f2b6846ecfc.png"
  },
  64249: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_armour_2.b2c1cf1562553178798e.png"
  },
  64252: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_blade.3d37b4381ec57c7c5f12.png"
  },
  64260: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_boots.0df60f839f45d53b57db.png"
  },
  64263: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_bow.dd2193ccfeb79156b67a.png"
  },
  64265: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_bow_charging_2.64d23989c5581badc951.png"
  },
  64267: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_bow_charging_3.b9906f0f7a99a367cc55.png"
  },
  64272: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_bow_charging_4.1ee4cad3a24bbd3e1fe9.png"
  },
  64277: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_chestplate.3d33e8b8ffaafdfad9e6.png"
  },
  64281: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_club.8112caa407a0a101e707.png"
  },
  64287: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_crossbow.b90ddc1c846009091ba4.png"
  },
  64290: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_crossbow_charged.9ae206c3e357ce57d167.png"
  },
  64292: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_crossbow_charging_2.bbc17660c08b1ebaa13a.png"
  },
  64298: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_crossbow_charging_3.04b89d8961bcb278525f.png"
  },
  64300: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_crossbow_charging_4.c4fd7aff9a20b604da0a.png"
  },
  64306: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_dagger.e9a03cf00945c12ee497.png"
  },
  64315: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_gauntlets.2164cd9bf622609b5cf2.png"
  },
  64320: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_guard.747bd5a026191ba18981.png"
  },
  64325: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_handle.3cc085b00ad4551b6418.png"
  },
  64331: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_helmet.40a85d105b48c28c33d9.png"
  },
  64335: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_leggings.b90eae4d3ba00a399cb2.png"
  },
  64339: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_mace.78a1285b1b00da59b024.png"
  },
  64342: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_shard.4b0a9960a7d2d39dd11f.png"
  },
  64346: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_spear.31a12491a9388c79ad41.png"
  },
  64350: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_staff.ff065da93ff186040e17.png"
  },
  64353: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_sword.15c4480450068a1ea085.png"
  },
  64358: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sanguine_whip.71f69ef8fa8f286ac406.png"
  },
  64363: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/scorched_sunfish.6e15267e9ec642473c55.png"
  },
  64365: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/scored_dace.559abc15d3b6d26fefcd.png"
  },
  64368: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/seahorse.e1a0a3847cc122b63fd2.png"
  },
  64376: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite.39bb3275f6eb7115a365.png"
  },
  64380: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_armour_2.ec968e9f8083e2e5e899.png"
  },
  64388: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_axe.4c01b433c6a91ba72b7c.png"
  },
  64394: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_boomerang.5f896e2185e8fa2732ce.png"
  },
  64400: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_boots.2fea43759c52564ebd5c.png"
  },
  64402: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_bow.750c732c11edab42da07.png"
  },
  64410: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_bow_charging_2.df21d5dd980874fe3f45.png"
  },
  64416: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_bow_charging_3.b002edadbe62a0169c32.png"
  },
  64422: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_bow_charging_4.a9500f42e19fb7d02c0b.png"
  },
  64425: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_chestplate.af6ccfe43b31ace2ebbc.png"
  },
  64428: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_club.bd6b497f5825765a2e3b.png"
  },
  64432: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_crossbow.39cf10b238a3af26d76b.png"
  },
  64439: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_crossbow_charged.e205a92f7e000fc4005c.png"
  },
  64448: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_crossbow_charging_2.f1351798997b4e6c0d19.png"
  },
  64456: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_crossbow_charging_3.9c0beb54b899464b96a3.png"
  },
  64465: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_crossbow_charging_4.f2198bfb354193c0b71e.png"
  },
  64471: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_dagger.258527aa60ae9ee551fe.png"
  },
  64475: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_fragment.85b44e556bbf44d2e705.png"
  },
  64484: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_gauntlets.d62406c9809857007efb.png"
  },
  64487: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_helmet.1acc1a75ba5bf5ea2425.png"
  },
  64494: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_hoe.553e71a1609dfdd50ac8.png"
  },
  64502: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_leggings.54a5999c62687bbb2588.png"
  },
  64508: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_mace.5e9ee5b7dcda993ada87.png"
  },
  64517: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_pickaxe.a4d0f9d42e8c35143be8.png"
  },
  64519: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_shovel.3f3950f715cc001b4966.png"
  },
  64527: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_spear.90ba6108a1f4aa322b51.png"
  },
  64531: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_sword.789785891e276d7bd616.png"
  },
  64533: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/serpentite_whip.c56033b5493c7eecaeeb.png"
  },
  64539: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/shadeback_ray.0da74cbe3cc0f9ee57b6.png"
  },
  64544: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/shadow_rose.9780b0d37b88f705d599.png"
  },
  64546: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/shears.318f76bfb9072a2c2a39.png"
  },
  64555: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sheep_painting.92a16b60c6719e40ceea.png"
  },
  64560: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sheep_spawn_orb.225089a660ab5d5640f8.png"
  },
  64562: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sheep_spawner_block_icon.4ad5e868df6d2709aa8f.png"
  },
  64568: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sheeps_milk.0e916e45b0da96e6d503.png"
  },
  64571: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/shield_arrow.adfc93b3d7cd7a516604.png"
  },
  64574: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/shield_potion.56147717d258b882279e.png"
  },
  64583: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/showcase.f142283e352f5044d5ee.png"
  },
  64590: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/siege_core.38778b47a11d63cd426a.png"
  },
  64598: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/silver_dragonfish.33f4b523d8cba1730f7f.png"
  },
  64603: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sky_pack.14751e0c521f66e1e25c.png"
  },
  64607: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/slime_spawn_orb.421e4f8cb326c30bf640.png"
  },
  64614: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/slime_spawner_block_icon.da9acc5353ef468460a3.png"
  },
  64616: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/slime_trail.c3c43b8cf45fe5324fb9.png"
  },
  64621: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/slowness_arrow.636e1928b3087229a585.png"
  },
  64624: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/slowness_potion.b9c5dc669a75773c160b.png"
  },
  64631: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_cactus.db4b875acd802ae1191b.png"
  },
  64638: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_black_icon.9103c47fd98c0be0e3f2.png"
  },
  64640: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_blue_icon.968883453165a1ee4b57.png"
  },
  64645: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_brown_icon.739f837b3e378af76a1d.png"
  },
  64651: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_cyan_icon.6f84113e55d70b403452.png"
  },
  64654: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_gray_icon.b5210536165dedaaeb97.png"
  },
  64660: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_green_icon.8615ac082e2f83548c86.png"
  },
  64664: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_light_blue_icon.aaeae788c1236fa73084.png"
  },
  64672: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_light_gray_icon.fdef231e7e8ca445a65e.png"
  },
  64679: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_lime_icon.2025cbdaf7f8cd39b515.png"
  },
  64688: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_magenta_icon.6a96b5701da8bce867f3.png"
  },
  64696: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_orange_icon.93a3c82d1c11e310a2b2.png"
  },
  64699: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_pink_icon.bc575cd3f92abb8ef41e.png"
  },
  64703: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_purple_icon.5824f6f411c67c90f87d.png"
  },
  64709: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_red_icon.c75e45b584848c25a6dc.png"
  },
  64716: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_white_icon.f2ed64eeda4a3da3a42a.png"
  },
  64720: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/small_pod_yellow_icon.1e1cefe81360e7865b49.png"
  },
  64724: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/smoke_grenade.e890d234f18e70948cf1.png"
  },
  64729: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/snakehead.f2c74f314068e19456c0.png"
  },
  64733: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/snow_haddock.7ca1bb50667f7c0a5a08.png"
  },
  64736: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/snowball.f9b83057782f8e2ae9cc.png"
  },
  64739: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/snowdash.1a7648ba61f9d6014fa8.png"
  },
  64741: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/solar_panel.4eed061c3743c5f64260.png"
  },
  64743: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_armour_2.02378dfef7a377d7570d.png"
  },
  64751: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_boots.1a8a5304fd3f49480643.png"
  },
  64756: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_bow.10b31301458b3b372388.png"
  },
  64761: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_bow_charging_2.f2c4e9ae8a07b4991f6b.png"
  },
  64765: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_bow_charging_3.6015a5589a9c35a88883.png"
  },
  64774: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_bow_charging_4.285d687584bb9a511451.png"
  },
  64782: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_chestplate.e7a7cbad47fa3b7e526b.png"
  },
  64784: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_club.94ebc5fa9b92b26661b1.png"
  },
  64789: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_crossbow.4c2d1ca34471917a7b26.png"
  },
  64793: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_crossbow_charged.f73b4762fc1c2d611bc4.png"
  },
  64800: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_crossbow_charging_2.619637d809feed3bcc68.png"
  },
  64808: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_crossbow_charging_3.9a9e4d704e0552be13c9.png"
  },
  64813: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_crossbow_charging_4.c2e862ebe6f85c168690.png"
  },
  64820: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_dagger.1474632923906a9b28b8.png"
  },
  64826: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_door.0026087bc4226bda23eb.png"
  },
  64828: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_fence.0dc78c11fe927a448f5d.png"
  },
  64831: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_fence_gate.9a4ae63100acd36254e6.png"
  },
  64837: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_gauntlets.1ab9578b7ab08d58f981.png"
  },
  64841: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_grass.16aa1c506434ba29d2ef.png"
  },
  64845: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_helmet.a6e9d367d2146c47aad0.png"
  },
  64848: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_item_pedestal.5c981580bad214e7df9c.png"
  },
  64854: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_leggings.3cf407408a30962cdd27.png"
  },
  64861: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_mace.50c11d32a43b0a47fdb6.png"
  },
  64864: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_sapling.789fd28d738c93ece82f.png"
  },
  64867: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_shard.fffeb7e8c6a20f948f83.png"
  },
  64875: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_spear.c713bca9231175745703.png"
  },
  64882: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_staff.db1e821f211dfd64a266.png"
  },
  64888: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_sword.468e046d73691217296c.png"
  },
  64891: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_trapdoor.25d477d58844f722654d.png"
  },
  64898: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spectral_whip.4eda2aaeb7867d8189fb.png"
  },
  64902: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/speed_arrow.624a52fd9871b2bf0e73.png"
  },
  64905: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/speed_potion.fd5183d76145c085f6e2.png"
  },
  64909: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/speed_rod.e277c77106aca9eb946e.png"
  },
  64911: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/speedboat.221f983f4386a06bc8d9.png"
  },
  64914: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spent_pellet.bde6279bc5745b8fa209.png"
  },
  64923: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spiked_boots.2540c84c81d421781bbb.png"
  },
  64927: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spikes_diamond.4c3a82c94a3ec4ecf712.png"
  },
  64934: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spikes_gold.d602bdff340cd911b10a.png"
  },
  64938: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spikes_iron.b6645ea5b7a3652d9aa9.png"
  },
  64944: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spikes_kill.bb99462b79941a69a8ee.png"
  },
  64949: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spikes_stone.528de7cbddb16728c348.png"
  },
  64954: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spikes_wood.979cf3f00f6716c131d0.png"
  },
  64959: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spined_stickleback.b1da978183fd56f23a0e.png"
  },
  64966: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_bear_spawn_orb.20b32d9ff0734c24520f.png"
  },
  64975: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_bear_spawner_block_icon.3bc04ef5f8bc6a511a76.png"
  },
  64979: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_golem_spawn_orb.aca1a72f86ebf0e0b837.png"
  },
  64983: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_golem_spawner_block_icon.436a4cb053e6f599374c.png"
  },
  64991: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_gorilla_spawn_orb.28195fca5578ed249fba.png"
  },
  64998: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_gorilla_spawner_block_icon.318a441d46a8e2eefdd5.png"
  },
  65007: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_saddle.15155ae6f1d95c08d5cc.png"
  },
  65016: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_stag_spawn_orb.4d28ec6519b92b0c37c1.png"
  },
  65019: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_stag_spawner_block_icon.37fed858090e42faf9b8.png"
  },
  65021: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_wolf_spawn_orb.457829838a4f578087c9.png"
  },
  65025: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/spirit_wolf_spawner_block_icon.a82aa0eff42a9231599b.png"
  },
  65029: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_aura_xp_potion.ad516d0c505d433b004a.png"
  },
  65038: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_brain_rot_potion.5080ffde67b52c4573d5.png"
  },
  65043: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_defense_potion.554f8ea695d576e699d3.png"
  },
  65047: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_double_jump_potion.52c281472edd48e50ddc.png"
  },
  65052: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_haste_potion.c6d102dbdbfe9a586bd0.png"
  },
  65058: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_heal_potion.53237eafe7e4f033c4c7.png"
  },
  65065: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_heat_resistance_potion.a6cc1fab05252d19ef86.png"
  },
  65068: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_instant_damage_potion.c6a52336a182ad390a3d.png"
  },
  65071: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_invisibility_potion.652c5c5cf6d235ebf2dd.png"
  },
  65080: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_jump_potion.da093135c80da78a5327.png"
  },
  65083: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_knockback_potion.4c1501da1968ac8d976e.png"
  },
  65087: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_milk_potion.413cddfe9cfcc2392457.png"
  },
  65092: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_mining_yield_potion.17f5920845b07925d888.png"
  },
  65098: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_poison.a8d8936478e3e15b6daf.png"
  },
  65105: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_regen_potion.2d992adf5bd03e8696ae.png"
  },
  65107: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_shield_potion.9263122b1ccc1d34d493.png"
  },
  65113: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_slowness_potion.902e9ed2d792345b800f.png"
  },
  65118: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_speed_potion.caf1acb57403fb053507.png"
  },
  65123: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_strength_potion.9e1746b870259431c0f6.png"
  },
  65125: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_weakness_potion.a6e940cc4ddff5a12881.png"
  },
  65129: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splash_x_ray_vision_potion.0563e6645618b9f01bcc.png"
  },
  65138: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/splitter_pipe.af576d3ef1e3e8fb65b8.png"
  },
  65141: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stag_spawn_orb.d99cb6eca4749d972d76.png"
  },
  65150: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stag_spawner_block_icon.e52c7bc1abac1384d6f5.png"
  },
  65154: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stalker_spawn_orb.673d070fc2bf86619d41.png"
  },
  65163: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stalker_spawner_block_icon.6f4943e594d1e15630e2.png"
  },
  65165: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/star_alloy.2199a56f0a6a500f1f98.png"
  },
  65167: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/starbore_drill.7f7935f6cfcf13fc10d3.png"
  },
  65173: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/steak.0c462106b6b946bf7902.png"
  },
  65181: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/steel_bar.6089e924c53d753854e5.png"
  },
  65190: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stick.9f0437056b663c299eab.png"
  },
  65197: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/still_lava_bucket.1540ec57bbcb90af99ac.png"
  },
  65206: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/still_water_bucket.c31ea94aa3afaac72a61.png"
  },
  65208: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_axe.20082fa6158f1ea0a269.png"
  },
  65214: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_blade.0a0db93857ea9da4da5a.png"
  },
  65216: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_boomerang.787cf5b63c0ec0be57d3.png"
  },
  65219: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_bow.e23566af15e2b608cda7.png"
  },
  65226: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_bow_charging_2.924985823600865493c7.png"
  },
  65233: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_bow_charging_3.004a6211e708baf4993d.png"
  },
  65238: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_bow_charging_4.942baee1cbedb7c0f9f8.png"
  },
  65245: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_club.390fa83f767b56f17cee.png"
  },
  65251: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_crossbow.2866220af40b464df6b0.png"
  },
  65256: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_crossbow_charged.a814f933bb8dcdc7190e.png"
  },
  65262: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_crossbow_charging_2.fa23e62edc76bdeddf77.png"
  },
  65266: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_crossbow_charging_3.10e35325aab21f1e4cfb.png"
  },
  65270: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_crossbow_charging_4.f7e109dd56ce024c098b.png"
  },
  65276: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_dagger.016082105b78c39af65f.png"
  },
  65278: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_enchanting_table.601fff431af97b977291.png"
  },
  65281: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_grouper.02c901be33b5a10cc297.png"
  },
  65287: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_guard.1c9729ad79f8c36425dc.png"
  },
  65292: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_handle.f0b0b955a856aff6a239.png"
  },
  65299: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_hoe.0fd035ae77cd3425c2fb.png"
  },
  65308: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_key.70b593fd1a01a121b94d.png"
  },
  65311: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_mace.9714336bca8d915bf117.png"
  },
  65315: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_pickaxe.8129e5c95c819f02271d.png"
  },
  65322: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_shovel.648b6f2cb8d588987d5e.png"
  },
  65327: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_spear.aeaf6fe02762625526e2.png"
  },
  65334: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_sword.5bc8ad08e567e71050f3.png"
  },
  65339: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_trophy.500e60b8aa0e58d3a2aa.png"
  },
  65345: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stone_whip.5d766f66b89d93d1a960.png"
  },
  65349: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/strawberry_bush_stage0.707abb9be614ae42e9df.png"
  },
  65352: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/strawberry_bush_stage1.e2ce067529a2f8e98081.png"
  },
  65360: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/strawberry_bush_stage2.d898a6544088ad5a7687.png"
  },
  65366: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/strength_arrow.20cbae1021aaf6499ed3.png"
  },
  65373: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/strength_potion.4fd19587a19efc671bca.png"
  },
  65381: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/string.90fb59015dec34b646ca.png"
  },
  65383: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/strongfish_green.1011c9a18b738472b59a.png"
  },
  65386: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/strongfish_moon.0dcdd72c535b8d2f0323.png"
  },
  65393: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/strongfish_red.dcea90487cf9da4a8b66.png"
  },
  65402: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/stuffed_pepper.9984ec0a4c07bf76c731.png"
  },
  65411: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sturdy_rod.89c15c94c68b40f27074.png"
  },
  65414: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sugar_cane_plant_stage0.2928703a140faafdf81a.png"
  },
  65418: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sugar_cane_plant_stage1.d46f403f644263db1c78.png"
  },
  65420: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sugar_cane_plant_stage2.5ead46df1c8ed428ea4e.png"
  },
  65422: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sugar_cane_plant_stage2_top.22f322f20c2243c08435.png"
  },
  65425: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sumpback_carp.e3147f5019ea2a24653f.png"
  },
  65432: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sunset_minnow.38561211d0b3d51bd014.png"
  },
  65440: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/super_rpg.3980bdf1f97f25f248ff.png"
  },
  65444: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/sushi.af5e1c0b5a20a1eda0ea.png"
  },
  65453: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/swap_orb.5a4b74457739c936a5cf.png"
  },
  65458: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tall_grass_bottom.d1486ff65d7053080df2.png"
  },
  65460: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tall_grass_top.c47b5954f3b634c3e8d3.png"
  },
  65462: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tallgrass.4023a10eead730ba902e.png"
  },
  65471: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tangle_resistant_rod.e4e879d83970a5096e83.png"
  },
  65476: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tarpon.cc8f3d006fd48b513992.png"
  },
  65482: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/teleport_heart.f2e4f19e8b5ad596ff2e.png"
  },
  65485: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/teleportation_potion.03b9d85ef9e9d285666f.png"
  },
  65494: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/threadfin_bream.1b576089249eaa5ff4c5.png"
  },
  65497: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tiki_terror_spawn_orb.d3aea312527843c14f86.png"
  },
  65500: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tiki_terror_spawner_block_icon.400df784d38b77ac0de8.png"
  },
  65509: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/timed_spike_bomb.b7871308bea0db64c553.png"
  },
  65518: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/timed_spike_bomb_charging_2.ff7f6d5f7ab235b7476e.png"
  },
  65527: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/timed_spike_bomb_charging_3.ebcdddf9bd96f5e95627.png"
  },
  65535: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/timed_spike_bomb_charging_4.13a2812ed9b6ec26ef5e.png"
  },
  65538: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tomato.e7617b7a90240ff8f0da.png"
  },
  65546: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tomato_plant_stage0.88ec6a308e2b5208057e.png"
  },
  65551: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tomato_plant_stage1.0f51dcf40612a56dfc4b.png"
  },
  65557: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tomato_plant_stage2.406c8cc0e768b506cb0f.png"
  },
  65560: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tomato_plant_stage2_top.e3c3e386cc51643d7435.png"
  },
  65563: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch.179c69f3e33d42b9cdf9.png"
  },
  65569: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_black.dfce4ad592bd4d6fadec.png"
  },
  65574: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_blue.c31bb6d335f9ce111822.png"
  },
  65583: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_brown.134f6aa06aab853da3e9.png"
  },
  65590: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_cyan.eea34504941dac7ea1e3.png"
  },
  65595: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_gray.6d42e5b972bd1c9db7e7.png"
  },
  65598: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_green.094cda24ed4438dc5657.png"
  },
  65606: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_light_blue.c4e379bcdb4b53e44b41.png"
  },
  65614: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_light_gray.f3f738aa9aa660005fbe.png"
  },
  65618: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_lime.1c68e40bb4c69acbaae6.png"
  },
  65620: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_magenta.caccfa4967e2c4e16949.png"
  },
  65625: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_orange.cf85bb2702abfaef9eb4.png"
  },
  65630: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_pink.0f2d12662c94208b4c8b.png"
  },
  65632: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_purple.67664df6b5dbff915395.png"
  },
  65641: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_red.84dd920286db776482d7.png"
  },
  65646: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_white.1d63ee0333d46017cd97.png"
  },
  65649: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/torch_yellow.63be56258df9f6b1043e.png"
  },
  65656: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/toxin_ball.3914d6432917873c3d70.png"
  },
  65665: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/tri_pointed_needlefish.5a49274d7e0c68fddddb.png"
  },
  65671: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/truck.2a9b997408d4ef12734c.png"
  },
  65680: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/truffle.3bbb43403fc456358da2.png"
  },
  65686: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/truffle_oil.0c0c758d262429b6238e.png"
  },
  65691: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/unlucky_bomb.b734b065a2a33b774f04.png"
  },
  65693: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/updraft.549a985d3c04068ac957.png"
  },
  65697: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/uranium_grit.2739facaf6004d1d8e00.png"
  },
  65705: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/uranium_pellet.98dc39d1a7b96baaa0df.png"
  },
  65708: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/veg_soup.c31eae8c241fa6356136.png"
  },
  65712: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/vein_breaker.49a1ac37e5429add07fe.png"
  },
  65714: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/vending_machine.b86a3b856a67929528b1.png"
  },
  65719: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/vine.4d485b02f3aaee2b47ee.png"
  },
  65723: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/vine_coloured.eb013da6a9ca501ce07a.png"
  },
  65729: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/void_net.a01a20ea3b802fe5a14e.png"
  },
  65731: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/volcanic_catfish.4ca95805901ab82f211c.png"
  },
  65737: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/volcanic_semperi.ff5a4c7bc5f796a7ab74.png"
  },
  65745: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/voltite_cell.0feb1f137e8b3640a9d4.png"
  },
  65748: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/voltite_dust.712ff89b4b433382b9d3.png"
  },
  65753: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/voltplate_armour_2.2985cc38fe18d535f3cb.png"
  },
  65757: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/voltplate_boots.ad2e7189dbd0219a8ebd.png"
  },
  65760: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/voltplate_chestplate.10287caaf2697f6c9687.png"
  },
  65766: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/voltplate_gauntlets.68f879a73a5d7ca01c48.png"
  },
  65770: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/voltplate_helmet.0b5e79a64571adf0e9be.png"
  },
  65776: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/voltplate_leggings.64c15dcf25d90e2136fa.png"
  },
  65780: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/warped_trapdoor.25d477d58844f722654d.png"
  },
  65787: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/water_bottle.3d7c4351a4ce829a6a4f.png"
  },
  65789: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/water_bucket.8706824e8667497734f5.png"
  },
  65794: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/watermelon_seeds.6f088f06e25aed52cf40.png"
  },
  65796: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/watermelon_slice.a4834dcedbfbaa43fe13.png"
  },
  65802: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/weakness_arrow.f5225d78018e9b8f7f22.png"
  },
  65804: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/weakness_potion.340e9a742a67b0837912.png"
  },
  65808: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wheat.fa0f52338c8c342fc6b2.png"
  },
  65813: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wheat_seeds.fc28697814b038127520.png"
  },
  65819: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wheatfish.8ba702542af538ad634b.png"
  },
  65822: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wheel.cfe844c7e15f73dbe5f5.png"
  },
  65829: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_balloon.833f4e779517fd821fa5.png"
  },
  65838: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_bed.79fdecb72085e53e0b7a.png"
  },
  65845: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_directional_arrow.a038ec4f309df85fac56.png"
  },
  65849: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_heavy_paintball_gun.7b786a5b3d336e2ff3d4.png"
  },
  65853: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_kart.b770358e8a1b5608b7dd.png"
  },
  65862: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_paint_bow.cb9af76dc0290fe54f35.png"
  },
  65866: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_paint_bow_charging_2.4725e1ef3b9fe2aac7fa.png"
  },
  65874: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_paint_bow_charging_3.d4104998c6234fb41e33.png"
  },
  65881: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_paint_bow_charging_4.d8b726258d60aafe1b98.png"
  },
  65889: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_paintball.1ab3b58a45c915f5641a.png"
  },
  65894: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_paintball_gun.dbdae503717b1ab1bf0e.png"
  },
  65900: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_popup_tower.b7f4ccf087fe2c2c0dae.png"
  },
  65909: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_strongbed.dc3407ac52d55f4f4ab9.png"
  },
  65913: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/white_tulip.7855711c5ddaa5d51278.png"
  },
  65922: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wildcat_painting.7665936e7385c2d0d3d5.png"
  },
  65930: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wildcat_spawn_orb.c4e8c3b3e898321c3ed0.png"
  },
  65934: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wildcat_spawner_block_icon.3195a458d56382968a19.png"
  },
  65943: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wire.ec7e49635241f8071059.png"
  },
  65947: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wireless_terminal.c4a8ac924e834638d0d2.png"
  },
  65950: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wolf_painting.6e3ae9494865c0d06884.png"
  },
  65952: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wolf_spawn_orb.d743087237c7c737deb0.png"
  },
  65954: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wolf_spawner_block_icon.c32c69b870e8e654e094.png"
  },
  65957: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_armour_2.7fa2d805081c7d30729c.png"
  },
  65966: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_blade.8d235f59ed33aab5cd03.png"
  },
  65968: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_boomerang.15bf93512d1a72535f30.png"
  },
  65973: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_boots.2f49dbee759122d42d0d.png"
  },
  65976: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_bow.8a5d6c9064c98cdbb416.png"
  },
  65981: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_bow_charging_2.1dc962531bd0231d1fdf.png"
  },
  65987: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_bow_charging_3.7d59a3bee7cc3185c8df.png"
  },
  65996: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_bow_charging_4.97d5ebf1e315032a977c.png"
  },
  66001: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_chestplate.fa1c8080ba0281b2b992.png"
  },
  66010: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_club.9b61b9d2d6b669490c45.png"
  },
  66019: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_crossbow.9e6328bea8e97686edc6.png"
  },
  66023: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_crossbow_charged.7148080397bfa1ce0dad.png"
  },
  66029: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_crossbow_charging_2.93c5b620e6aff2a6fe3a.png"
  },
  66032: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_crossbow_charging_3.5aedfc2dad2e7b2d7413.png"
  },
  66037: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_crossbow_charging_4.1df399770445a86f3d62.png"
  },
  66042: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_dagger.a519f8d32fffec3aa265.png"
  },
  66050: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_enchanting_table.6fad7ccd1676d32fbf29.png"
  },
  66053: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_gauntlets.71e9af82289ba51b657c.png"
  },
  66057: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_guard.4b6b22f2b17daeddc824.png"
  },
  66063: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_handle.b145a2be350b582e7949.png"
  },
  66065: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_helmet.9c2dd50283ee3f68a124.png"
  },
  66071: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_leggings.89e3831cce689fba46fa.png"
  },
  66074: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_mace.d71b8b7ef297ec59f510.png"
  },
  66082: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_spear.152190a0e0cb3d886d20.png"
  },
  66087: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_trophy.c3b97a60a3af6ced7793.png"
  },
  66095: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wood_whip.dd11c6df437302d992d6.png"
  },
  66098: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wooden_axe.89b509382eb5c01b01b1.png"
  },
  66101: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wooden_hoe.e2fcc7281ea874b92643.png"
  },
  66104: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wooden_key.a4de632d599b24e66dc3.png"
  },
  66106: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wooden_pickaxe.19590026aac4b54b502d.png"
  },
  66111: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wooden_shovel.a2526b439ddce51279fe.png"
  },
  66117: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wooden_sword.e16df3a892cf4c72dc36.png"
  },
  66119: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/workbench.9fa89dcd2ecc5c77cb07.png"
  },
  66121: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/worldbuilder_wand.b944c812cb8864a2da6d.png"
  },
  66130: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/wrench.d694b9a6eb66e2ff1cff.png"
  },
  66136: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/x_ray_vision_arrow.0e72ae484af7ccc9f081.png"
  },
  66139: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/x_ray_vision_potion.0e549bc0540815c2bec3.png"
  },
  66145: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_balloon.31e274ea1f810d8c600c.png"
  },
  66150: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_bed.1c59345ef0c97b0e9f31.png"
  },
  66157: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_directional_arrow.4aa90e46b0086e6d6486.png"
  },
  66162: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_heavy_paintball_gun.811749b6df332c67e3ad.png"
  },
  66167: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_kart.21cb957b7722caa182b2.png"
  },
  66176: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_paint_bow.78c4c1ca90d2c2f5c385.png"
  },
  66184: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_paint_bow_charging_2.44f5e25d46eeedec68a3.png"
  },
  66186: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_paint_bow_charging_3.010b1c1e9841dc2501c7.png"
  },
  66189: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_paint_bow_charging_4.db7bd5882283c9bbbf21.png"
  },
  66192: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_paintball.92adf4392c2fcbdeedb2.png"
  },
  66197: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_paintball_gun.526fed9852fcc7a3b9b1.png"
  },
  66200: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_popup_tower.5a71be472e7775dbb479.png"
  },
  66202: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_present.0ea266f28b6955402edd.png"
  },
  66205: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yellow_strongbed.c705d6de6a09381b64a9.png"
  },
  66207: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/yoghurt_pot.2b6de9af538ddb1200ad.png"
  },
  55573: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);