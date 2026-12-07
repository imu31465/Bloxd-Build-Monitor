export const id = 49;
export const ids = [49];
export const modules = {
  58086: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      particleItemSprite: () => zx,
      particleItemUrl: () => kx
    });
    const Zx = ["67", "67_projectile_base", "67_projectile_boosted", "AK-47", "AWP", "Block-19", "DMR", "Deagle", "Double-barreled", "FMR", "GPMG", "M16", "M1911", "MP40", "Mini Izu", "Minigun", "SKAR", "Striker-12", "TAR-21", "VSR", "abyss_carp", "acorn", "acorn_jelly", "active_radar", "advanced_coupler", "aether_minnow", "allium", "alpha_moon_strongfish", "amethite", "amethite_axe", "amethite_boomerang", "amethite_boots", "amethite_bow", "amethite_bow_charging_2", "amethite_bow_charging_3", "amethite_bow_charging_4", "amethite_chestplate", "amethite_club", "amethite_crossbow", "amethite_crossbow_charged", "amethite_crossbow_charging_2", "amethite_crossbow_charging_3", "amethite_crossbow_charging_4", "amethite_dagger", "amethite_fragment", "amethite_gauntlets", "amethite_helmet", "amethite_hoe", "amethite_leggings", "amethite_mace", "amethite_pickaxe", "amethite_shovel", "amethite_spear", "amethite_sword", "amethite_whip", "ammo", "amphibious_buggy", "apple", "arc_caster", "armored_car", "armoured_searobin", "arrow", "artisan_axe", "artisan_bench", "artisan_shears", "ash_lionfish", "aspen_door", "aspen_fence", "aspen_fence_gate", "aspen_item_pedestal", "aspen_sapling", "aspen_trapdoor", "astral_blade", "astral_boots", "astral_bow", "astral_bow_charging_2", "astral_bow_charging_3", "astral_bow_charging_4", "astral_chestplate", "astral_club", "astral_crossbow", "astral_crossbow_charged", "astral_crossbow_charging_2", "astral_crossbow_charging_3", "astral_crossbow_charging_4", "astral_dagger", "astral_gauntlets", "astral_guard", "astral_handle", "astral_helmet", "astral_leggings", "astral_mace", "astral_shard", "astral_spear", "astral_staff", "astral_sword", "astral_whip", "aura_xp_arrow", "aura_xp_fragment", "aura_xp_orb", "aura_xp_potion", "auto_miner", "autominer_lunite", "autumn_fern", "azure_bluet", "baked_potato", "ball", "bamboo_catfish", "banana", "banana_seeds", "bandolier", "banner_black", "banner_blue", "banner_brown", "banner_cyan", "banner_draugr", "banner_gray", "banner_green", "banner_light_blue", "banner_light_gray", "banner_lime", "banner_magenta", "banner_orange", "banner_pink", "banner_purple", "banner_rainbow", "banner_red", "banner_skull", "banner_white", "banner_yellow", "barefrost_toothfish", "barnaclejaw", "basalt_pipefish", "bear_spawn_orb", "bear_spawner_block_icon", "beef_stew", "beetroot", "beetroot_seeds", "bin", "biomass", "black_balloon", "black_bed", "black_directional_arrow", "black_heavy_paintball_gun", "black_ice_rod", "black_kart", "black_paint_bow", "black_paint_bow_charging_2", "black_paint_bow_charging_3", "black_paint_bow_charging_4", "black_paintball", "black_paintball_gun", "black_popup_tower", "black_strongbed", "blackfin_icefish", "blackfire_fuel_cell", "blackwater_bream", "blackwater_leviathan", "blinding_pebble", "blue_balloon", "blue_bed", "blue_directional_arrow", "blue_heavy_paintball_gun", "blue_kart", "blue_orchid", "blue_paint_bow", "blue_paint_bow_charging_2", "blue_paint_bow_charging_3", "blue_paint_bow_charging_4", "blue_paintball", "blue_paintball_gun", "blue_popup_tower", "blue_present", "blue_strongbed", "blueberry_bush_stage0", "blueberry_bush_stage1", "blueberry_bush_stage2", "board", "bombfish", "bone", "bone_antlers_icon", "bone_meal", "boned_sturgeon", "book", "boomerang_fish", "boulder_bass", "bouncy_bomb", "bowl", "bowl_of_cranberries_1", "bowl_of_cranberries_2", "bowl_of_cranberries_3", "bowl_of_cranberries_4", "bowl_of_rice", "brain_rot_arrow", "brain_rot_potion", "bread", "brimstone_spikefish", "brood_sac", "brown_balloon", "brown_bed", "brown_directional_arrow", "brown_heavy_paintball_gun", "brown_kart", "brown_mushroom", "brown_paint_bow", "brown_paint_bow_charging_2", "brown_paint_bow_charging_3", "brown_paint_bow_charging_4", "brown_paintball", "brown_paintball_gun", "brown_popup_tower", "brown_strongbed", "bucket", "bull_shark", "camel_painting", "camel_spawn_orb", "camel_spawner_block_icon", "carbon_rod", "carpet_black_icon", "carpet_blue_icon", "carpet_brown_icon", "carpet_cyan_icon", "carpet_gray_icon", "carpet_green_icon", "carpet_light_blue_icon", "carpet_light_gray_icon", "carpet_lime_icon", "carpet_magenta_icon", "carpet_orange_icon", "carpet_pink_icon", "carpet_purple_icon", "carpet_red_icon", "carpet_white_icon", "carpet_yellow_icon", "carrot", "carrot_seeds", "catnip", "caught_bear_default", "caught_camel_brown", "caught_camel_default", "caught_cave_golem_default", "caught_cave_golem_iron", "caught_cow_cream", "caught_cow_default", "caught_crone_default", "caught_deer_default", "caught_diamond_goofy_golem_bare", "caught_diamond_goofy_golem_default", "caught_diamond_goofy_golem_flaking", "caught_diamond_goofy_golem_patchy", "caught_diamond_goofy_golem_shedding", "caught_diamond_goofy_golem_stone", "caught_diamond_guardian_default", "caught_draugr_huntress_default", "caught_draugr_knight_default", "caught_draugr_reaver_default", "caught_draugr_skeleton_default", "caught_draugr_warper_default", "caught_draugr_zombie_default", "caught_draugr_zombie_longHairChestplate", "caught_draugr_zombie_longHairClothed", "caught_draugr_zombie_shortHairClothed", "caught_fish", "caught_frost_golem_default", "caught_frost_skeleton_default", "caught_frost_wraith_default", "caught_frost_zombie_default", "caught_frost_zombie_longHairChestplate", "caught_frost_zombie_shortHairClothed", "caught_gold_goofy_golem_bare", "caught_gold_goofy_golem_default", "caught_gold_goofy_golem_flaking", "caught_gold_goofy_golem_patchy", "caught_gold_goofy_golem_shedding", "caught_gold_goofy_golem_stone", "caught_gold_guardian_default", "caught_gold_watermelon_stag_default", "caught_gorilla_default", "caught_horse_black", "caught_horse_brown", "caught_horse_cream", "caught_horse_default", "caught_iron_goofy_golem_bare", "caught_iron_goofy_golem_default", "caught_iron_goofy_golem_flaking", "caught_iron_goofy_golem_patchy", "caught_iron_goofy_golem_shedding", "caught_iron_goofy_golem_stone", "caught_iron_guardian_default", "caught_magma_golem_default", "caught_moonstone_goofy_golem_bare", "caught_moonstone_goofy_golem_default", "caught_moonstone_goofy_golem_flaking", "caught_moonstone_goofy_golem_patchy", "caught_moonstone_goofy_golem_shedding", "caught_moonstone_goofy_golem_stone", "caught_moonstone_guardian_default", "caught_pig_default", "caught_sheep_default", "caught_slime_default", "caught_spirit_bear_default", "caught_spirit_golem_default", "caught_spirit_gorilla_default", "caught_spirit_stag_default", "caught_spirit_wolf_default", "caught_stag_default", "caught_stalker_crimson", "caught_stalker_default", "caught_stalker_frost", "caught_stalker_void", "caught_tiki_terror_default", "caught_tiki_terror_titan", "caught_tiki_terror_tormentor", "caught_tiki_terror_tyrant", "caught_wildcat_black", "caught_wildcat_calico", "caught_wildcat_default", "caught_wildcat_grey", "caught_wildcat_leopard", "caught_wildcat_siamese", "caught_wildcat_tabby", "caught_wolf_brown", "caught_wolf_default", "caught_wolf_grey", "caught_wolf_spectral", "caught_wolf_white", "cauliflower_plant_stage0", "cauliflower_plant_stage1", "cauliflower_plant_stage2", "cave_golem_spawn_orb", "cave_golem_spawner_block_icon", "cedar_door", "cedar_fence", "cedar_fence_gate", "cedar_item_pedestal", "cedar_sapling", "cedar_trapdoor", "channel_sawfish", "chaos_potion", "charcoal", "cheese", "cherry", "cherry_door", "cherry_fence", "cherry_fence_gate", "cherry_item_pedestal", "cherry_sapling", "cherry_trapdoor", "chicken", "chili_pepper", "chili_pepper_seeds", "choir_bell", "chunk_map", "cinder_leviathan", "city_mini", "clock_gold_early_day", "clock_gold_early_night", "clock_gold_late_day", "clock_gold_late_night", "clock_gold_midday", "clock_gold_midnight", "clock_gold_sunrise", "clock_gold_sunset", "clock_wood_early_day", "clock_wood_early_night", "clock_wood_late_day", "clock_wood_late_night", "clock_wood_midday", "clock_wood_midnight", "clock_wood_sunrise", "clock_wood_sunset", "coal", "coastal_mullet", "cobweb", "coconut", "coelacanth", "coffee_plant_stage0", "coffee_plant_stage1", "coffee_plant_stage2", "coleslaw", "comet_beacon", "comet_core", "comet_shard", "compass", "compass_dir_10", "compass_dir_11", "compass_dir_12", "compass_dir_2", "compass_dir_3", "compass_dir_4", "compass_dir_5", "compass_dir_6", "compass_dir_7", "compass_dir_8", "compass_dir_9", "containment_plate", "cooked_mutton", "cooked_porkchop", "cooked_venison", "copper_bar", "copper_grit", "copper_wire", "core_tier_2", "core_tier_3", "core_tier_4", "core_tier_5", "corn", "corn_seeds", "cornbread", "cornflower", "cotton", "cotton_seeds", "cow_painting", "cow_spawn_orb", "cow_spawner_block_icon", "cows_milk", "cracked_coconut", "cranberries", "crone_spawn_orb", "crone_spawner_block_icon", "crowned_flame_angelfish", "crystal", "crystalized_wheatfish", "cursed_rod", "cursemetal_boots", "cursemetal_chestplate", "cursemetal_gauntlets", "cursemetal_helmet", "cursemetal_leggings", "cyan_balloon", "cyan_bed", "cyan_directional_arrow", "cyan_heavy_paintball_gun", "cyan_kart", "cyan_paint_bow", "cyan_paint_bow_charging_2", "cyan_paint_bow_charging_3", "cyan_paint_bow_charging_4", "cyan_paintball", "cyan_paintball_gun", "cyan_popup_tower", "cyan_strongbed", "dandelion", "dangling_rope", "dangling_vine", "darter", "darter_shadow", "date_pudding", "dates", "dead_bush", "deep_sea_rod", "deepbite_drill_tip", "deepwater_lanternfish", "deer_painting", "deer_spawn_orb", "deer_spawner_block_icon", "defense_arrow", "defense_potion", "deposit_seed_coal", "deposit_seed_copper", "deposit_seed_gold", "deposit_seed_iron", "deposit_seed_stone", "deposit_seed_uranium", "deposit_seed_voltite", "diamond", "diamond_axe", "diamond_blade", "diamond_boomerang", "diamond_boots", "diamond_bow", "diamond_bow_charging_2", "diamond_bow_charging_3", "diamond_bow_charging_4", "diamond_chestplate", "diamond_club", "diamond_crossbow", "diamond_crossbow_charged", "diamond_crossbow_charging_2", "diamond_crossbow_charging_3", "diamond_crossbow_charging_4", "diamond_dagger", "diamond_enchanting_table", "diamond_fragment", "diamond_gauntlets", "diamond_goofy_golem_spawn_orb", "diamond_goofy_golem_spawner_block_icon", "diamond_guard", "diamond_guardian_spawn_orb", "diamond_guardian_spawner_block_icon", "diamond_handle", "diamond_helmet", "diamond_hoe", "diamond_key", "diamond_leggings", "diamond_mace", "diamond_pickaxe", "diamond_shovel", "diamond_spear", "diamond_sword", "diamond_trophy", "diamond_whip", "doom_crest", "doom_rivet", "double_jump_arrow", "double_jump_potion", "draugr_huntress_spawn_orb", "draugr_huntress_spawner_block_icon", "draugr_knight_spawn_orb", "draugr_knight_spawner_block_icon", "draugr_reaver_spawn_orb", "draugr_reaver_spawner_block_icon", "draugr_rod", "draugr_skeleton_spawn_orb", "draugr_skeleton_spawner_block_icon", "draugr_warper_spawn_orb", "draugr_warper_spawner_block_icon", "draugr_zombie_spawn_orb", "draugr_zombie_spawner_block_icon", "driftice_capelin", "driftwood_catfish", "dusk_moss", "eagle_ray", "egg", "eldertide_leviathan", "electric_eel", "ellie_fish", "ember_chub", "embermark_wrasse", "empty_bottle", "empty_fuel_cell", "empty_spawner_block_icon", "eviota_vader", "explosive_paint_black", "explosive_paint_blue", "explosive_paint_brown", "explosive_paint_cyan", "explosive_paint_gray", "explosive_paint_green", "explosive_paint_light_blue", "explosive_paint_light_gray", "explosive_paint_lime", "explosive_paint_magenta", "explosive_paint_orange", "explosive_paint_pink", "explosive_paint_purple", "explosive_paint_quick_black", "explosive_paint_quick_blue", "explosive_paint_quick_brown", "explosive_paint_quick_cyan", "explosive_paint_quick_gray", "explosive_paint_quick_green", "explosive_paint_quick_light_blue", "explosive_paint_quick_light_gray", "explosive_paint_quick_lime", "explosive_paint_quick_magenta", "explosive_paint_quick_orange", "explosive_paint_quick_pink", "explosive_paint_quick_purple", "explosive_paint_quick_red", "explosive_paint_quick_white", "explosive_paint_quick_yellow", "explosive_paint_red", "explosive_paint_seeking_black", "explosive_paint_seeking_blue", "explosive_paint_seeking_brown", "explosive_paint_seeking_cyan", "explosive_paint_seeking_gray", "explosive_paint_seeking_green", "explosive_paint_seeking_light_blue", "explosive_paint_seeking_light_gray", "explosive_paint_seeking_lime", "explosive_paint_seeking_magenta", "explosive_paint_seeking_orange", "explosive_paint_seeking_pink", "explosive_paint_seeking_purple", "explosive_paint_seeking_red", "explosive_paint_seeking_white", "explosive_paint_seeking_yellow", "explosive_paint_sticky_black", "explosive_paint_sticky_blue", "explosive_paint_sticky_brown", "explosive_paint_sticky_cyan", "explosive_paint_sticky_gray", "explosive_paint_sticky_green", "explosive_paint_sticky_light_blue", "explosive_paint_sticky_light_gray", "explosive_paint_sticky_lime", "explosive_paint_sticky_magenta", "explosive_paint_sticky_orange", "explosive_paint_sticky_pink", "explosive_paint_sticky_purple", "explosive_paint_sticky_red", "explosive_paint_sticky_white", "explosive_paint_sticky_yellow", "explosive_paint_white", "explosive_paint_yellow", "extractor_pipe", "f1_racer", "fallen_pine_cone", "fatBrownMushroom", "fatRedMushroom", "fertiliser", "filter_pipe", "fireball", "firecracker", "firecracker_black", "firecracker_blue", "firecracker_brown", "firecracker_cyan", "firecracker_gray", "firecracker_green", "firecracker_light_blue", "firecracker_light_gray", "firecracker_lime", "firecracker_magenta", "firecracker_orange", "firecracker_pebble", "firecracker_pebble_black", "firecracker_pebble_blue", "firecracker_pebble_brown", "firecracker_pebble_cyan", "firecracker_pebble_gray", "firecracker_pebble_green", "firecracker_pebble_light_blue", "firecracker_pebble_light_gray", "firecracker_pebble_lime", "firecracker_pebble_magenta", "firecracker_pebble_orange", "firecracker_pebble_pink", "firecracker_pebble_purple", "firecracker_pebble_rainbow", "firecracker_pebble_red", "firecracker_pebble_white", "firecracker_pebble_yellow", "firecracker_pink", "firecracker_purple", "firecracker_rainbow", "firecracker_red", "firecracker_white", "firecracker_yellow", "fish_fillet", "fish_n_chips", "flashlight", "floor_creator", "fluid_pipe", "flywheel", "focus_lens", "football", "frag_grenade", "fried_rice", "frost_golem_spawn_orb", "frost_golem_spawner_block_icon", "frost_herring", "frost_rod", "frost_shard", "frost_skeleton_spawn_orb", "frost_skeleton_spawner_block_icon", "frost_wolf_eel", "frost_wraith_spawn_orb", "frost_wraith_spawner_block_icon", "frost_zombie_spawn_orb", "frost_zombie_spawner_block_icon", "frostpaint_notie", "frozen_grenadier", "fur", "fur_chestplate", "furnace", "geo_boots", "geo_bow", "geo_bow_charging_2", "geo_bow_charging_3", "geo_bow_charging_4", "geo_chestplate", "geo_club", "geo_crossbow", "geo_crossbow_charged", "geo_crossbow_charging_2", "geo_crossbow_charging_3", "geo_crossbow_charging_4", "geo_dagger", "geo_gauntlets", "geo_helmet", "geo_leggings", "geo_mace", "geo_shard", "geo_spear", "geo_staff", "geo_sword", "geo_whip", "giant_grouper", "giant_moray", "giant_stingray", "giant_trevally", "glacial_lanternfish", "glacial_silverfish", "glistering_melon_slice", "glistering_watermelon_slice", "glow_dust", "glowing_mushroom", "glowing_soup", "gold_antlers_icon", "gold_blade", "gold_boomerang", "gold_bow", "gold_bow_charging_2", "gold_bow_charging_3", "gold_bow_charging_4", "gold_carrot", "gold_club", "gold_coin", "gold_crop", "gold_crossbow", "gold_crossbow_charged", "gold_crossbow_charging_2", "gold_crossbow_charging_3", "gold_crossbow_charging_4", "gold_dagger", "gold_enchanting_table", "gold_fragment", "gold_goofy_golem_spawn_orb", "gold_goofy_golem_spawner_block_icon", "gold_grit", "gold_guard", "gold_guardian_spawn_orb", "gold_guardian_spawner_block_icon", "gold_handle", "gold_ingot", "gold_key", "gold_mace", "gold_plate", "gold_spear", "gold_trophy", "gold_watermelon_stag_spawn_orb", "gold_watermelon_stag_spawner_block_icon", "gold_whip", "golden_axe", "golden_boots", "golden_chestplate", "golden_gauntlets", "golden_helmet", "golden_hoe", "golden_leggings", "golden_lucky_clover", "golden_mahseer", "golden_pickaxe", "golden_shovel", "golden_sword", "goldheart_engine", "golem_eye", "golem_pickaxe", "gorilla_spawn_orb", "gorilla_spawner_block_icon", "graphite", "grass_snapper", "gray_balloon", "gray_bed", "gray_heavy_paintball_gun", "gray_kart", "gray_paint_bow", "gray_paint_bow_charging_2", "gray_paint_bow_charging_3", "gray_paint_bow_charging_4", "gray_paintball", "gray_paintball_gun", "gray_popup_tower", "gray_strongbed", "green_balloon", "green_bed", "green_directional_arrow", "green_heavy_paintball_gun", "green_kart", "green_paint_bow", "green_paint_bow_charging_2", "green_paint_bow_charging_3", "green_paint_bow_charging_4", "green_paintball", "green_paintball_gun", "green_popup_tower", "green_present", "green_strongbed", "greenfin_loach", "grenade_launcher", "grey_directional_arrow", "hang_glider", "hang_glider_diamond", "hang_glider_gold", "hang_glider_iron", "haste_arrow", "haste_potion", "hatchetfish", "heal_arrow", "heal_potion", "heat_exchanger", "heat_resistance_arrow", "heat_resistance_potion", "heatwarp_flounder", "homing_beacon", "horse_painting", "horse_spawn_orb", "horse_spawner_block_icon", "hovercraft", "ice_bridge", "ice_spined_notothenia", "iceball", "iceshelf_skate", "icy_sculpin", "inactive_radar", "instant_damage_arrow", "instant_damage_potion", "invisibility_arrow", "invisibility_potion", "iron_axe", "iron_blade", "iron_boomerang", "iron_boots", "iron_bow", "iron_bow_charging_2", "iron_bow_charging_3", "iron_bow_charging_4", "iron_chestplate", "iron_club", "iron_crossbow", "iron_crossbow_charged", "iron_crossbow_charging_2", "iron_crossbow_charging_3", "iron_crossbow_charging_4", "iron_dagger", "iron_enchanting_table", "iron_fragment", "iron_gauntlets", "iron_goofy_golem_spawn_orb", "iron_goofy_golem_spawner_block_icon", "iron_grit", "iron_guard", "iron_guardian_spawn_orb", "iron_guardian_spawner_block_icon", "iron_hammer", "iron_handle", "iron_helmet", "iron_hoe", "iron_ingot", "iron_key", "iron_ladder", "iron_leggings", "iron_mace", "iron_pickaxe", "iron_plate", "iron_shovel", "iron_spear", "iron_sword", "iron_trophy", "iron_whip", "jetpack", "job_application", "john_beef", "jump_arrow", "jump_pad", "jump_pad_strong", "jump_pad_super", "jump_pad_weak", "jump_potion", "jungle_door", "jungle_fence", "jungle_fence_gate", "jungle_item_pedestal", "jungle_rod", "jungle_sapling", "jungle_spinefish", "jungle_tall_grass_bottom", "jungle_tall_grass_top", "jungle_trapdoor", "kingly_amethite_boots", "kingly_amethite_chestplate", "kingly_amethite_gauntlets", "kingly_amethite_helmet", "kingly_amethite_leggings", "kingly_diamond_boots", "kingly_diamond_chestplate", "kingly_diamond_gauntlets", "kingly_diamond_helmet", "kingly_diamond_leggings", "knight_heart", "knight_sword", "knockback_arrow", "knockback_potion", "ladder_aspen", "ladder_cedar", "ladder_cherry", "ladder_jungle", "ladder_mango", "ladder_maple", "ladder_palm", "ladder_pear", "ladder_pine", "ladder_plum", "ladder_spectral", "landing_pad", "lantern", "lava_bucket", "lavaflow_trout", "lavawake_slopefish", "leaf_bed", "leather", "lettuce", "lettuce_plant_stage0", "lettuce_plant_stage1", "lettuce_plant_stage2", "light_blue_balloon", "light_blue_bed", "light_blue_car", "light_blue_directional_arrow", "light_blue_heavy_paintball_gun", "light_blue_kart", "light_blue_paint_bow", "light_blue_paint_bow_charging_2", "light_blue_paint_bow_charging_3", "light_blue_paint_bow_charging_4", "light_blue_paintball", "light_blue_paintball_gun", "light_blue_popup_tower", "light_blue_strongbed", "light_gray_balloon", "light_gray_bed", "light_gray_heavy_paintball_gun", "light_gray_kart", "light_gray_paint_bow", "light_gray_paint_bow_charging_2", "light_gray_paint_bow_charging_3", "light_gray_paint_bow_charging_4", "light_gray_paintball", "light_gray_paintball_gun", "light_gray_popup_tower", "light_gray_strongbed", "light_grey_directional_arrow", "lily_of_the_valley", "lily_pad", "lime_balloon", "lime_bed", "lime_directional_arrow", "lime_heavy_paintball_gun", "lime_kart", "lime_paint_bow", "lime_paint_bow_charging_2", "lime_paint_bow_charging_3", "lime_paint_bow_charging_4", "lime_paintball", "lime_paintball_gun", "lime_popup_tower", "lime_strongbed", "logic_board", "lucky_armour_upgrade", "lucky_bomb", "lucky_clover", "lucky_rod", "lucky_sword_upgrade", "lucky_tools_upgrade", "lunite", "machine_hull", "machine_parts", "magenta_balloon", "magenta_bed", "magenta_directional_arrow", "magenta_heavy_paintball_gun", "magenta_kart", "magenta_paint_bow", "magenta_paint_bow_charging_2", "magenta_paint_bow_charging_3", "magenta_paint_bow_charging_4", "magenta_paintball", "magenta_paintball_gun", "magenta_popup_tower", "magenta_strongbed", "magma_golem_spawn_orb", "magma_golem_spawner_block_icon", "magma_sardinella", "magma_trout", "magmasteel", "magmasteel_axe", "magmasteel_blade", "magmasteel_boomerang", "magmasteel_boots", "magmasteel_bow", "magmasteel_bow_charging_2", "magmasteel_bow_charging_3", "magmasteel_bow_charging_4", "magmasteel_chestplate", "magmasteel_club", "magmasteel_crossbow", "magmasteel_crossbow_charged", "magmasteel_crossbow_charging_2", "magmasteel_crossbow_charging_3", "magmasteel_crossbow_charging_4", "magmasteel_dagger", "magmasteel_fragment", "magmasteel_gauntlets", "magmasteel_guard", "magmasteel_handle", "magmasteel_helmet", "magmasteel_hoe", "magmasteel_leggings", "magmasteel_mace", "magmasteel_pickaxe", "magmasteel_shovel", "magmasteel_spear", "magmasteel_sword", "magmasteel_whip", "magmaward_fuel", "mangler_catfish", "mango", "mango_door", "mango_fence", "mango_fence_gate", "mango_item_pedestal", "mango_sapling", "mango_trapdoor", "mangrove_herring", "maple_door", "maple_fence", "maple_fence_gate", "maple_planks_bridge", "maple_sapling", "maple_trapdoor", "marbled_moray_cod", "master_rod", "meaty_bone", "medkit", "melon_seeds", "melon_slice", "merger_pipe", "messy_stone_bridge", "military_boots", "military_chestplate", "military_gauntlets", "military_helmet", "military_leggings", "milk_arrow", "milk_potion", "mining_grenade", "mining_helmet", "mining_yield_arrow", "mining_yield_potion", "mireback_carp", "mob_cage", "mob_cage_filled", "mob_catcher", "molten_cog", "molten_lotella_cod", "molten_magma_rod", "monster_truck", "moonfish", "moonlit_boomerang_fish", "moonstone", "moonstone_axe", "moonstone_blade", "moonstone_boomerang", "moonstone_club", "moonstone_dagger", "moonstone_dust", "moonstone_fragment", "moonstone_goofy_golem_spawn_orb", "moonstone_goofy_golem_spawner_block_icon", "moonstone_guard", "moonstone_guardian_spawn_orb", "moonstone_guardian_spawner_block_icon", "moonstone_handle", "moonstone_mace", "moonstone_orb", "moonstone_pickaxe", "moonstone_pupfish", "moonstone_remote", "moonstone_remote_explosive", "moonstone_spear", "moonstone_sword", "moonstone_trophy", "moonstone_whip", "mossback_arapaima", "motor", "motorcycle", "mudbelly_tilapia", "mudline_perch", "murk_stingray", "murkborne_ray", "muscle_car", "mushroom_soup", "mythic_rod", "name_tag", "needlefish", "net", "night_vision_soup", "nomai_moray", "northern_wolffish", "noticeboard", "noticeboard_standing", "noticeboard_standing_bottom", "noticeboard_standing_bottom_left", "noticeboard_standing_bottom_right", "noticeboard_standing_left", "noticeboard_standing_leg", "noticeboard_standing_right", "noticeboard_standing_top", "noticeboard_standing_top_left", "noticeboard_standing_top_right", "noticeboard_wall", "noticeboard_wall_bottom", "noticeboard_wall_bottom_left", "noticeboard_wall_bottom_right", "noticeboard_wall_left", "noticeboard_wall_right", "noticeboard_wall_top", "noticeboard_wall_top_left", "noticeboard_wall_top_right", "nova_blade", "nova_boots", "nova_chestplate", "nova_gauntlets", "nova_helmet", "nova_jetpack", "nova_leggings", "nova_matter", "nova_multitool", "nova_trophy", "nova_upgrade", "nova_wrench", "oak_boat", "oarfish", "oats", "obsidian_boat", "obsidian_rod", "off_roader", "omelette", "onion", "orange_balloon", "orange_bed", "orange_directional_arrow", "orange_heavy_paintball_gun", "orange_kart", "orange_paint_bow", "orange_paint_bow_charging_2", "orange_paint_bow_charging_3", "orange_paint_bow_charging_4", "orange_paintball", "orange_paintball_gun", "orange_popup_tower", "orange_strongbed", "orange_tulip", "ore_lens", "oxeye_daisy", "paleice_rockcod", "palm_door", "palm_fence", "palm_fence_gate", "palm_item_pedestal", "palm_sapling", "palm_trapdoor", "parsnip_plant_stage0", "parsnip_plant_stage1", "parsnip_plant_stage2", "pear", "pear_door", "pear_fence", "pear_fence_gate", "pear_item_pedestal", "pear_sapling", "pear_trapdoor", "pearlescent_moonfish", "pebble", "permafrost_halibut", "pig_painting", "pig_spawn_orb", "pig_spawner_block_icon", "pine_door", "pine_fence", "pine_fence_gate", "pine_fern", "pine_grass", "pine_item_pedestal", "pine_sapling", "pine_trapdoor", "pink_balloon", "pink_bed", "pink_directional_arrow", "pink_heavy_paintball_gun", "pink_kart", "pink_paint_bow", "pink_paint_bow_charging_2", "pink_paint_bow_charging_3", "pink_paint_bow_charging_4", "pink_paintball", "pink_paintball_gun", "pink_popup_tower", "pink_strongbed", "pink_tulip", "pipe", "pithead", "plum", "plum_door", "plum_fence", "plum_fence_gate", "plum_item_pedestal", "plum_sapling", "plum_trapdoor", "plutonium_pellet", "pocket_terminal", "poison", "poison_arrow", "polarflash_electron", "police_car", "poop", "poppy", "porridge", "potato_seeds", "potion_table", "power_coupler", "pull_charm", "pumpkin_pie", "pumpkin_seeds", "purple_balloon", "purple_bed", "purple_directional_arrow", "purple_heavy_paintball_gun", "purple_kart", "purple_paint_bow", "purple_paint_bow_charging_2", "purple_paint_bow_charging_3", "purple_paint_bow_charging_4", "purple_paintball", "purple_paintball_gun", "purple_popup_tower", "purple_strongbed", "pyroclast_eel", "pyroscale_grouper", "radiant_spark", "rainbow_guppy", "raw_beef", "raw_copper", "raw_gold", "raw_iron", "raw_mutton", "raw_porkchop", "raw_potato", "raw_uranium", "raw_venison", "raw_voltite", "reactor_blueprint", "recall_beacon", "red_balloon", "red_bed", "red_cabbage", "red_cabbage_stage0", "red_cabbage_stage1", "red_cabbage_stage2", "red_directional_arrow", "red_heavy_paintball_gun", "red_kart", "red_mushroom", "red_paint_bow", "red_paint_bow_charging_2", "red_paint_bow_charging_3", "red_paint_bow_charging_4", "red_paintball", "red_paintball_gun", "red_popup_tower", "red_present", "red_pyreside", "red_snapper", "red_strongbed", "red_tulip", "reedglass_minnow", "reef_sardine", "regen_arrow", "regen_potion", "reinforced_ball", "reinforced_pebble", "relay_coil", "rice", "rimesnouted_lancetfish", "roast_dinner", "rocket", "root_flounder", "root_perch", "rotslab_eel", "rotten_brain", "rotten_flesh", "rpg", "rubellite", "rubellite_axe", "rubellite_boomerang", "rubellite_boots", "rubellite_bow", "rubellite_bow_charging_2", "rubellite_bow_charging_3", "rubellite_bow_charging_4", "rubellite_chestplate", "rubellite_club", "rubellite_crossbow", "rubellite_crossbow_charged", "rubellite_crossbow_charging_2", "rubellite_crossbow_charging_3", "rubellite_crossbow_charging_4", "rubellite_dagger", "rubellite_fragment", "rubellite_gauntlets", "rubellite_helmet", "rubellite_hoe", "rubellite_leggings", "rubellite_mace", "rubellite_pickaxe", "rubellite_shovel", "rubellite_spear", "rubellite_sword", "rubellite_whip", "rust_scad", "rusty_rod", "saddle", "salad", "salvaging_table", "sandbelly_piranha", "sanguine_blade", "sanguine_boots", "sanguine_bow", "sanguine_bow_charging_2", "sanguine_bow_charging_3", "sanguine_bow_charging_4", "sanguine_chestplate", "sanguine_club", "sanguine_crossbow", "sanguine_crossbow_charged", "sanguine_crossbow_charging_2", "sanguine_crossbow_charging_3", "sanguine_crossbow_charging_4", "sanguine_dagger", "sanguine_gauntlets", "sanguine_guard", "sanguine_handle", "sanguine_helmet", "sanguine_leggings", "sanguine_mace", "sanguine_shard", "sanguine_spear", "sanguine_staff", "sanguine_sword", "sanguine_whip", "scorched_sunfish", "scored_dace", "seahorse", "serpentite", "serpentite_axe", "serpentite_boomerang", "serpentite_boots", "serpentite_bow", "serpentite_bow_charging_2", "serpentite_bow_charging_3", "serpentite_bow_charging_4", "serpentite_chestplate", "serpentite_club", "serpentite_crossbow", "serpentite_crossbow_charged", "serpentite_crossbow_charging_2", "serpentite_crossbow_charging_3", "serpentite_crossbow_charging_4", "serpentite_dagger", "serpentite_fragment", "serpentite_gauntlets", "serpentite_helmet", "serpentite_hoe", "serpentite_leggings", "serpentite_mace", "serpentite_pickaxe", "serpentite_shovel", "serpentite_spear", "serpentite_sword", "serpentite_whip", "shadeback_ray", "shadow_rose", "shears", "sheep_painting", "sheep_spawn_orb", "sheep_spawner_block_icon", "sheeps_milk", "shield_arrow", "shield_potion", "showcase", "siege_core", "silver_dragonfish", "sky_pack", "slime_spawn_orb", "slime_spawner_block_icon", "slime_trail", "slowness_arrow", "slowness_potion", "small_cactus", "small_pod_black_icon", "small_pod_blue_icon", "small_pod_brown_icon", "small_pod_cyan_icon", "small_pod_gray_icon", "small_pod_green_icon", "small_pod_light_blue_icon", "small_pod_light_gray_icon", "small_pod_lime_icon", "small_pod_magenta_icon", "small_pod_orange_icon", "small_pod_pink_icon", "small_pod_purple_icon", "small_pod_red_icon", "small_pod_white_icon", "small_pod_yellow_icon", "smoke_grenade", "snakehead", "snow_haddock", "snowball", "snowdash", "solar_panel", "spectral_boots", "spectral_bow", "spectral_bow_charging_2", "spectral_bow_charging_3", "spectral_bow_charging_4", "spectral_chestplate", "spectral_club", "spectral_crossbow", "spectral_crossbow_charged", "spectral_crossbow_charging_2", "spectral_crossbow_charging_3", "spectral_crossbow_charging_4", "spectral_dagger", "spectral_door", "spectral_fence", "spectral_fence_gate", "spectral_gauntlets", "spectral_grass", "spectral_helmet", "spectral_item_pedestal", "spectral_leggings", "spectral_mace", "spectral_sapling", "spectral_shard", "spectral_spear", "spectral_staff", "spectral_sword", "spectral_trapdoor", "spectral_whip", "speed_arrow", "speed_potion", "speed_rod", "speedboat", "spent_pellet", "spiked_boots", "spikes_diamond", "spikes_gold", "spikes_iron", "spikes_kill", "spikes_stone", "spikes_wood", "spined_stickleback", "spirit_bear_spawn_orb", "spirit_bear_spawner_block_icon", "spirit_golem_spawn_orb", "spirit_golem_spawner_block_icon", "spirit_gorilla_spawn_orb", "spirit_gorilla_spawner_block_icon", "spirit_saddle", "spirit_stag_spawn_orb", "spirit_stag_spawner_block_icon", "spirit_wolf_spawn_orb", "spirit_wolf_spawner_block_icon", "splash_aura_xp_potion", "splash_brain_rot_potion", "splash_defense_potion", "splash_double_jump_potion", "splash_haste_potion", "splash_heal_potion", "splash_heat_resistance_potion", "splash_instant_damage_potion", "splash_invisibility_potion", "splash_jump_potion", "splash_knockback_potion", "splash_milk_potion", "splash_mining_yield_potion", "splash_poison", "splash_regen_potion", "splash_shield_potion", "splash_slowness_potion", "splash_speed_potion", "splash_strength_potion", "splash_weakness_potion", "splash_x_ray_vision_potion", "splitter_pipe", "stag_spawn_orb", "stag_spawner_block_icon", "stalker_spawn_orb", "stalker_spawner_block_icon", "star_alloy", "starbore_drill", "steak", "steel_bar", "stick", "still_lava_bucket", "still_water_bucket", "stone_axe", "stone_blade", "stone_boomerang", "stone_bow", "stone_bow_charging_2", "stone_bow_charging_3", "stone_bow_charging_4", "stone_club", "stone_crossbow", "stone_crossbow_charged", "stone_crossbow_charging_2", "stone_crossbow_charging_3", "stone_crossbow_charging_4", "stone_dagger", "stone_enchanting_table", "stone_grouper", "stone_guard", "stone_handle", "stone_hoe", "stone_key", "stone_mace", "stone_pickaxe", "stone_shovel", "stone_spear", "stone_sword", "stone_trophy", "stone_whip", "strawberry_bush_stage0", "strawberry_bush_stage1", "strawberry_bush_stage2", "strength_arrow", "strength_potion", "strongfish_green", "strongfish_moon", "strongfish_red", "stuffed_pepper", "sturdy_rod", "sugar_cane_plant_stage0", "sugar_cane_plant_stage1", "sugar_cane_plant_stage2", "sugar_cane_plant_stage2_top", "sumpback_carp", "sunset_minnow", "super_rpg", "sushi", "swap_orb", "tall_grass_bottom", "tall_grass_top", "tallgrass", "tangle_resistant_rod", "tarpon", "teleport_heart", "teleportation_potion", "threadfin_bream", "tiki_terror_spawn_orb", "tiki_terror_spawner_block_icon", "timed_spike_bomb", "timed_spike_bomb_charging_2", "timed_spike_bomb_charging_3", "timed_spike_bomb_charging_4", "tomato", "tomato_plant_stage0", "tomato_plant_stage1", "tomato_plant_stage2", "tomato_plant_stage2_top", "torch", "torch_black", "torch_blue", "torch_brown", "torch_cyan", "torch_gray", "torch_green", "torch_light_blue", "torch_light_gray", "torch_lime", "torch_magenta", "torch_orange", "torch_pink", "torch_purple", "torch_red", "torch_white", "torch_yellow", "toxin_ball", "tri_pointed_needlefish", "truck", "truffle", "truffle_oil", "unlucky_bomb", "updraft", "uranium_grit", "uranium_pellet", "veg_soup", "vein_breaker", "vending_machine", "vine_coloured", "void_net", "volcanic_catfish", "volcanic_semperi", "voltite_cell", "voltite_dust", "voltplate_boots", "voltplate_chestplate", "voltplate_gauntlets", "voltplate_helmet", "voltplate_leggings", "water_bottle", "water_bucket", "watermelon_seeds", "watermelon_slice", "weakness_arrow", "weakness_potion", "wheat", "wheat_seeds", "wheatfish", "wheel", "white_balloon", "white_bed", "white_directional_arrow", "white_heavy_paintball_gun", "white_kart", "white_paint_bow", "white_paint_bow_charging_2", "white_paint_bow_charging_3", "white_paint_bow_charging_4", "white_paintball", "white_paintball_gun", "white_popup_tower", "white_strongbed", "white_tulip", "wildcat_painting", "wildcat_spawn_orb", "wildcat_spawner_block_icon", "wire", "wolf_painting", "wolf_spawn_orb", "wolf_spawner_block_icon", "wood_blade", "wood_boomerang", "wood_boots", "wood_bow", "wood_bow_charging_2", "wood_bow_charging_3", "wood_bow_charging_4", "wood_chestplate", "wood_club", "wood_crossbow", "wood_crossbow_charged", "wood_crossbow_charging_2", "wood_crossbow_charging_3", "wood_crossbow_charging_4", "wood_dagger", "wood_enchanting_table", "wood_gauntlets", "wood_guard", "wood_handle", "wood_helmet", "wood_leggings", "wood_mace", "wood_spear", "wood_trophy", "wood_whip", "wooden_axe", "wooden_hoe", "wooden_key", "wooden_pickaxe", "wooden_shovel", "wooden_sword", "workbench", "worldbuilder_wand", "wrench", "x_ray_vision_arrow", "x_ray_vision_potion", "yellow_balloon", "yellow_bed", "yellow_directional_arrow", "yellow_heavy_paintball_gun", "yellow_kart", "yellow_paint_bow", "yellow_paint_bow_charging_2", "yellow_paint_bow_charging_3", "yellow_paint_bow_charging_4", "yellow_paintball", "yellow_paintball_gun", "yellow_popup_tower", "yellow_present", "yellow_strongbed", "yoghurt_pot"],
      Px = [149, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 8, 8, 8, 1, 1, 1, 1, 1, 13, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 17, 65, 6, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 42, 1, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 259, 1, 1, 1, 1, 7, 8, 8, 8, 16, 1, 1, 1, 1, 1, 6, 6, 15, 24, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 37, 7, 3, 1, 1, 5, 1, 123, 8, 8, 8, 9, 1, 1, 1, 4, 1, 1, 1, 1, 1, 2, 33, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 7, 109, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 3, 6, 8, 8, 8, 9, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 226, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 6, 8, 8, 8, 9, 1, 1, 1, 3, 6, 1, 1, 1, 8, 1, 19, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 7, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 9, 1, 1, 1, 9, 1, 1, 1, 11, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 21, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 18, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 17, 1, 1, 1, 1, 24, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 18, 20, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 13, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 1, 1, 1, 20, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3629, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 265, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 153, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 9, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 11, 1, 1, 1, 32, 1, 1, 1, 69, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 28, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      Ux = [1391, 1548, 442, 1209, 1267, 1192, 1628, 1145, 1147, 164, 409, 26, 104, 935, 1374, 667, 667, 667, 667, 1667, 1667, 1667, 1667, 1017, 1017, 1022, 70, 1021, 867, 1200, 1177, 335, 891, 891, 891, 891, 1594, 1594, 1594, 1594, 843, 843, 843, 843, 63, 1612, 1611, 442, 1209, 1267, 1192, 1628, 1145, 1147, 164, 409, 26, 104, 935, 1374, 1616, 1616, 1616, 1616, 1616, 1616, 1616, 1616, 1133, 1133, 1133, 1133, 1133, 1133, 1133, 1133, 961, 961, 961, 961, 961, 961, 961, 961, 909, 909, 909, 909, 909, 909, 909, 909, 1673, 1673, 1673, 1673, 1673, 1673, 1673, 1673, 938, 938, 938, 938, 938, 938, 938, 938, 1180, 1180, 1180, 1180, 1180, 1180, 1180, 1180, 756, 756, 756, 756, 756, 756, 756, 756, 923, 923, 923, 923, 923, 923, 923, 923, 430, 430, 430, 430, 430, 430, 430, 430, 1218, 1218, 1218, 1218, 1218, 1218, 1218, 1218, 160, 160, 160, 160, 160, 160, 160, 160, 199, 199, 199, 199, 199, 199, 199, 199, 768, 768, 768, 768, 768, 768, 768, 768, 1247, 1247, 1247, 1247, 1247, 1247, 1247, 1247, 141, 141, 141, 141, 141, 141, 141, 141, 1153, 1171, 1171, 1196, 1196, 331, 331, 66, 66, 862, 862, 1149, 1149, 1178, 1201, 336, 71, 871, 1154, 1594, 1594, 1594, 1594, 1391, 1159, 1159, 1164, 1163, 177, 177, 177, 177, 1088, 373, 1607, 1216, 1027, 1212, 1212, 1212, 1212, 894, 894, 894, 894, 895, 895, 895, 895, 887, 887, 887, 887, 886, 886, 886, 886, 889, 889, 889, 889, 892, 892, 892, 892, 893, 893, 893, 893, 218, 219, 220, 221, 222, 225, 223, 224, 226, 227, 228, 229, 230, 231, 232, 233, 1275, 417, 1255, 203, 411, 1546, 1547, 342, 342, 347, 346, 888, 888, 888, 888, 1454, 1453, 1451, 1450, 1449, 1452, 407, 561, 560, 559, 558, 557, 556, 555, 554, 553, 552, 551, 550, 549, 548, 547, 546, 578, 577, 576, 575, 574, 573, 572, 571, 570, 569, 568, 567, 566, 565, 564, 563, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 584, 583, 582, 581, 580, 579, 1627, 1627, 1627, 1627, 1627, 1627, 1627, 1627, 1144, 1144, 1144, 1144, 1144, 1144, 1144, 1144, 972, 972, 972, 972, 972, 972, 972, 972, 921, 921, 921, 921, 921, 921, 921, 921, 1685, 1685, 1685, 1685, 1685, 1685, 1685, 1685, 949, 949, 949, 949, 949, 949, 949, 949, 1191, 1191, 1191, 1191, 1191, 1191, 1191, 1191, 766, 766, 766, 766, 766, 766, 766, 766, 933, 933, 933, 933, 933, 933, 933, 933, 441, 441, 441, 441, 441, 441, 441, 441, 1229, 1229, 1229, 1229, 1229, 1229, 1229, 1229, 173, 173, 173, 173, 173, 173, 173, 173, 211, 211, 211, 211, 211, 211, 211, 211, 780, 780, 780, 780, 780, 780, 780, 780, 1266, 1266, 1266, 1266, 1266, 1266, 1266, 1266, 153, 153, 153, 153, 153, 153, 153, 153, 1556, 1556, 600, 601, 350, 350, 1170, 414, 1378, 330, 518, 514, 531, 652, 662, 657, 509, 1431, 1427, 1427, 1441, 1436, 896, 896, 896, 896, 1651, 1651, 1651, 1651, 1514, 1514, 1514, 1514, 828, 828, 828, 828, 718, 718, 718, 718, 482, 482, 482, 482, 1175, 1174, 599, 1635, 134, 455, 1490, 180, 180, 180, 180, 701, 701, 701, 701, 734, 1316, 1316, 1316, 1316, 902, 902, 902, 902, 902, 902, 902, 902, 869, 870, 236, 1010, 1010, 1015, 1014, 890, 890, 890, 890, 109, 443, 444, 752, 1631, 507, 974, 800, 1561, 1562, 1563, 1564, 235, 235, 235, 1211, 1211, 1211, 1527, 1528, 1529, 1537, 1538, 1539, 1540, 905, 906, 907, 376, 377, 378, 326, 327, 328, 1155, 1156, 1157, 174, 175, 176, 1249, 1250, 1251, 137, 137, 137, 103, 235, 1211, 137, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 1459, 1466, 1457, 1464, 1461, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 1376, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 798, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 1633, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 1629, 516, 23, 23, 23, 23, 807, 807, 807, 807, 23, 23, 23, 23, 732, 732, 732, 732, 1401, 1401, 1401, 1399, 1399, 1399, 1405, 1405, 1405, 660, 511, 1406, 1406, 1406, 1402, 1402, 1402, 1398, 1398, 1398, 1407, 1407, 1407, 1400, 1400, 1400, 1403, 1403, 1403, 1396, 1396, 1396, 1395, 1395, 1395, 1404, 1404, 1404, 1393, 1393, 1393, 1394, 1394, 1394, 1397, 1397, 1397, 1392, 1392, 1392, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 1659, 1659, 1659, 1659, 1525, 1525, 1525, 1525, 851, 851, 851, 851, 500, 500, 500, 500, 1074, 1074, 1074, 1074, 1617, 1617, 1617, 1617, 1134, 1134, 1134, 1134, 962, 962, 962, 962, 911, 911, 911, 911, 1674, 1674, 1674, 1674, 939, 939, 939, 939, 1181, 1181, 1181, 1181, 783, 783, 783, 783, 934, 934, 934, 934, 431, 431, 431, 431, 1219, 1219, 1219, 1219, 161, 161, 161, 161, 200, 200, 200, 200, 769, 769, 769, 769, 1252, 1252, 1252, 1252, 142, 142, 142, 142, 138, 1593, 1593, 1593, 1593, 854, 855, 0, 1614, 1565, 1565, 1565, 1565, 1565, 1565, 1581, 1581, 1581, 1581, 1581, 1581, 1580, 1580, 1580, 1580, 1580, 1580, 1579, 1579, 1579, 1579, 1579, 1579, 1578, 1578, 1578, 1578, 1578, 1578, 1577, 1577, 1577, 1577, 1577, 1577, 1576, 1576, 1576, 1576, 1576, 1576, 1575, 1575, 1575, 1575, 1575, 1575, 1574, 1574, 1574, 1574, 1574, 1574, 1573, 1573, 1573, 1573, 1573, 1573, 1572, 1572, 1572, 1572, 1572, 1572, 1571, 1571, 1571, 1571, 1571, 1571, 1570, 1570, 1570, 1570, 1570, 1570, 1569, 1569, 1569, 1569, 1569, 1569, 1568, 1568, 1568, 1568, 1568, 1568, 1567, 1567, 1567, 1567, 1567, 1567, 1566, 1566, 1566, 1566, 1566, 1566, 897, 860, 857, 858, 859, 648, 699, 699, 699, 699, 699, 699, 421, 421, 421, 421, 421, 421, 1388, 1388, 1388, 1388, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 101, 101, 101, 101, 1278, 1278, 1278, 1278, 1278, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 1488, 1413, 1413, 1413, 1413, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 1632, 603, 603, 603, 603, 603, 603, 1029, 1029, 1029, 1029, 1029, 1029, 1492, 102, 102, 102, 102, 419, 1387, 1388, 1388, 1388, 1388, 836, 725, 489, 1064, 449, 898, 898, 898, 898, 898, 936, 936, 936, 936, 216, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 1093, 1093, 1093, 1093, 1100, 1100, 1100, 1100, 1094, 1094, 1094, 1094, 1097, 1097, 1097, 1097, 1099, 1099, 1099, 1099, 1101, 1101, 1101, 1101, 1102, 1102, 1102, 1102, 1095, 1095, 1095, 1095, 1096, 1096, 1096, 1096, 1098, 1098, 1098, 1098, 1103, 1103, 1103, 1103, 1109, 1109, 1109, 1109, 1104, 1104, 1104, 1104, 1107, 1107, 1107, 1107, 1108, 1108, 1108, 1108, 1110, 1110, 1110, 1110, 1111, 1111, 1111, 1111, 1105, 1105, 1105, 1105, 1106, 1106, 1106, 1106, 1555, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1018, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1172, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 1197, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 863, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 1160, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1428, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1011, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1092, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1019, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1173, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 1198, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 864, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1151, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1429, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 1012, 832, 721, 486, 1061, 1382, 1176, 1199, 334, 69, 865, 1152, 1162, 345, 1433, 1013, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 1121, 1121, 1121, 1121, 1263, 779, 172, 1684, 1664, 1521, 846, 745, 496, 1068, 750, 1661, 1500, 812, 736, 466, 1053, 62, 1665, 1522, 848, 746, 497, 1666, 1524, 850, 747, 499, 883, 1662, 1518, 840, 741, 492, 643, 1039, 1655, 839, 740, 491, 1643, 820, 738, 474, 666, 1656, 844, 742, 494, 1638, 815, 737, 469, 1448, 1652, 830, 739, 484, 1034, 1032, 1033, 1035, 1031, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1655, 1643, 1656, 1638, 1652, 1375, 64, 1497, 371, 1237, 841, 829, 1236, 727, 719, 465, 483, 1052, 957, 1059, 187, 188, 189, 190, 191, 1084, 700, 1089, 410, 711, 212, 1606, 899, 1124, 1124, 1127, 1127, 1446, 1446, 784, 784, 787, 787, 786, 786, 785, 785, 801, 801, 1676, 1619, 1254, 1221, 1183, 1136, 964, 941, 925, 913, 771, 758, 433, 202, 163, 145, 1676, 1619, 1254, 1221, 1183, 1136, 964, 941, 925, 913, 771, 758, 433, 202, 163, 145, 1129, 1129, 1129, 1129, 1129, 1129, 59, 1129, 1129, 1129, 1129, 59, 910, 910, 1411, 1411, 1166, 1273, 61, 106, 1272, 649, 1038, 1408, 1067, 604, 186, 1284, 1284, 1543, 782, 804, 1, 2, 1166, 1639, 1640, 1641, 1642, 1503, 1504, 1505, 1506, 816, 817, 818, 819, 704, 705, 706, 707, 470, 471, 472, 473, 1645, 1647, 1648, 1649, 1508, 1510, 1511, 1512, 822, 824, 825, 826, 712, 714, 715, 716, 476, 478, 479, 480, 1646, 1509, 823, 713, 477, 61, 383, 387, 388, 389, 390, 391, 392, 393, 394, 384, 385, 386, 352, 195, 192, 57, 1195, 374, 416, 1158, 341, 108, 1608, 697, 1028, 696, 1215, 406, 408, 349, 1009, 234, 708, 1240, 105, 136, 1239, 397, 1234, 1495, 1238, 396, 1242, 398, 1283, 1282, 179, 181, 903, 1314, 1462, 665, 749, 882, 1551, 655, 1046, 351, 1383, 646, 1232, 197, 110, 1086, 183, 529, 1605, 1390, 1390, 1483, 1483, 1389, 1204, 1204, 1480, 1480, 1205, 1610, 1610, 1486, 1486, 1609, 809, 809, 1474, 1474, 808, 1037, 1478, 1036, 1444, 1444, 1484, 1484, 1443, 457, 457, 1469, 1469, 456, 1531, 1531, 1485, 1485, 1530, 811, 1475, 810, 861, 861, 1476, 1476, 856, 885, 1477, 1477, 884, 1271, 1271, 1481, 1481, 1270, 792, 792, 1472, 1472, 791, 789, 789, 1471, 1471, 788, 1381, 1381, 1482, 1482, 1380, 505, 1470, 504, 795, 1473, 794, 1671, 1487, 1670, 1041, 1041, 1479, 1479, 1040, 194, 1468, 193, 338, 1552, 55, 3, 3, 11, 11, 13, 13, 18, 18, 12, 12, 12, 12, 8, 8, 4, 4, 7, 7, 17, 17, 19, 19, 6, 6, 15, 15, 9, 9, 16, 16, 5, 5, 14, 14, 10, 10, 710, 1588, 1412, 644, 1071, 1070, 802, 1020, 1030, 1672, 1615, 1246, 1217, 1179, 1132, 960, 937, 922, 908, 767, 755, 429, 198, 159, 140, 1672, 1615, 1246, 1217, 1179, 1132, 960, 937, 922, 908, 767, 755, 429, 198, 159, 140, 1683, 1626, 1262, 1228, 1190, 1143, 971, 948, 932, 920, 778, 765, 440, 210, 171, 152, 1682, 1625, 1261, 1227, 1189, 1142, 970, 947, 931, 919, 777, 764, 439, 209, 170, 151, 1681, 1624, 1260, 1226, 1188, 1141, 969, 946, 930, 918, 776, 763, 438, 208, 169, 150, 1675, 1618, 1253, 1220, 1182, 1135, 963, 940, 924, 912, 770, 757, 432, 201, 162, 143, 596, 595, 562, 545, 544, 543, 542, 541, 540, 539, 538, 537, 536, 535, 534, 533, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 584, 583, 582, 581, 580, 579, 578, 577, 576, 575, 574, 573, 572, 571, 570, 569, 568, 567, 566, 565, 564, 563, 561, 560, 559, 558, 557, 556, 555, 554, 553, 552, 551, 550, 549, 548, 547, 546, 1677, 1678, 1679, 1680, 1620, 1621, 1622, 1623, 1256, 1257, 1258, 1259, 1222, 1223, 1224, 1225, 1184, 1185, 1186, 1187, 1137, 1138, 1139, 1140, 965, 966, 967, 968, 942, 943, 944, 945, 926, 927, 928, 929, 914, 915, 916, 917, 772, 773, 774, 775, 759, 760, 761, 762, 434, 435, 436, 437, 204, 205, 206, 207, 165, 166, 167, 168, 146, 147, 148, 149, 1169, 413, 1377, 799, 215, 831, 720, 485, 1060, 454, 1386, 1634, 1630, 1458, 1465, 1456, 1463, 1460, 133, 1489, 733, 751, 329, 517, 513, 651, 661, 656, 508, 506, 973, 515, 659, 510, 1491, 418, 835, 724, 488, 1063, 1554, 1045, 297, 243, 242, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 281, 278, 279, 280, 239, 238, 283, 284, 285, 286, 282, 287, 270, 271, 272, 273, 269, 274, 247, 248, 249, 250, 246, 251, 291, 292, 293, 294, 290, 295, 245, 299, 322, 325, 321, 323, 324, 316, 320, 317, 314, 315, 319, 318, 301, 304, 300, 303, 302, 237, 305, 276, 277, 240, 241, 240, 258, 259, 260, 261, 258, 258, 258, 258, 258, 258, 258, 256, 263, 266, 267, 268, 264, 254, 253, 253, 289, 257, 265, 265, 265, 265, 255, 307, 306, 308, 309, 244, 288, 275, 252, 296, 310, 311, 312, 313, 1556, 1557, 1558, 1559, 1582, 98, 99, 100, 100, 1467, 1467, 97, 605, 637, 640, 639, 638, 636, 635, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 617, 631, 634, 633, 632, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 1668, 1534, 1532, 1533, 1613, 1050, 178, 184, 1279, 20, 185, 131, 422, 445, 446, 525, 754, 868, 1008, 1076, 1317, 1373, 1079, 1042, 1281, 25, 1082, 524, 1125, 27, 107, 156, 157, 182, 213, 337, 372, 375, 520, 522, 690, 691, 692, 744, 781, 1016, 1051, 1069, 1080, 1081, 1087, 1090, 1165, 1233, 1265, 1268, 1269, 1280, 1312, 1345, 1409, 1455, 1515, 1541, 1542, 1550, 1553, 1583, 526, 60, 65, 130, 154, 132, 196, 353, 420, 452, 519, 527, 528, 532, 653, 658, 663, 664, 693, 694, 695, 796, 790, 803, 805, 806, 900, 901, 975, 976, 1023, 1047, 1091, 1148, 1167, 1194, 1206, 1230, 1231, 1264, 1276, 1343, 1344, 1384, 1410, 1596, 1597, 1313, 954, 1536, 866, 512, 423, 1549, 1445, 217, 450, 1024, 1128, 1048, 654, 144, 1085, 21, 22, 415, 340, 262, 641, 1025, 158, 1379, 1686, 1585, 1586, 1126, 1210, 448, 447, 1208, 602, 1026, 1658, 1523, 849, 731, 498, 1072, 1650, 1513, 827, 717, 481, 1057, 1637, 1502, 814, 703, 468, 1055, 1644, 1507, 821, 709, 475, 1056, 1657, 1520, 845, 729, 495, 1066, 1660, 1526, 852, 735, 501, 1075, 135, 348, 379, 523, 642, 650, 904, 1130, 1131, 1248, 1277, 1315, 1535, 1544, 1560, 1591, 183, 183, 183, 183, 183, 367, 368, 366, 369, 363, 365, 370, 364, 359, 360, 358, 361, 355, 357, 362, 356, 955, 951, 956, 953, 1595, 952, 1587, 1545, 743, 1284, 1284, 1284, 1284, 1284, 1499, 1498, 28, 44, 50, 29, 51, 53, 47, 46, 36, 48, 31, 45, 32, 33, 34, 35, 38, 40, 41, 42, 39, 52, 43, 30, 37, 49, 54, 977, 994, 1002, 978, 1003, 1005, 999, 998, 986, 1e3, 981, 995, 982, 983, 984, 985, 988, 990, 991, 992, 989, 1004, 993, 980, 987, 1001, 1006, 1285, 1301, 1307, 1286, 1308, 1310, 1304, 1303, 1293, 1305, 1288, 1302, 1289, 1290, 1291, 1292, 1295, 1297, 1298, 1299, 1296, 1309, 1300, 1287, 1294, 1306, 1311, 1346, 1362, 1368, 1347, 1369, 1371, 1365, 1364, 1354, 1366, 1349, 1363, 1350, 1351, 1352, 1353, 1356, 1358, 1359, 1360, 1357, 1370, 1361, 1348, 1355, 1367, 1372, 427, 425, 426, 428, 424, 875, 873, 874, 876, 872, 880, 878, 879, 881, 877, 1338, 1341, 1320, 1321, 1322, 1323, 1326, 1328, 1329, 1330, 1327, 1339, 1331, 1325, 1337, 1342, 1340, 1335, 1324, 1332, 1336, 1319, 1437, 1440, 1415, 1416, 1417, 1418, 1421, 1423, 1424, 1425, 1422, 1438, 1426, 1420, 1435, 1442, 1439, 1432, 1419, 1430, 1434, 1414, 685, 688, 669, 670, 671, 672, 675, 677, 678, 679, 676, 686, 680, 674, 684, 689, 687, 682, 673, 681, 683, 668, 92, 95, 74, 75, 76, 77, 80, 82, 83, 84, 81, 93, 85, 79, 91, 96, 94, 89, 78, 86, 90, 73, 1663, 1519, 842, 728, 493, 1307, 748, 451, 530, 155, 503, 502, 1235, 399, 833, 722, 400, 339, 1245, 837, 847, 401, 1077, 959, 1274, 459, 460, 464, 458, 461, 462, 1496, 730, 950, 958, 1243, 1213, 1146, 797, 1214, 1592, 1599, 1598, 1385, 521, 1493, 1058, 382, 381, 1494, 402, 403, 404, 405, 405, 405, 405, 405, 405, 58, 1603, 1601, 1602, 1604, 1600, 1636, 1653, 1654, 1501, 1516, 1517, 813, 834, 838, 702, 723, 726, 467, 487, 490, 1054, 1062, 1065, 979, 996, 997, 1318, 1333, 1334, 72, 87, 88, 1073, 1007, 1241, 1589, 1590, 1202, 1447, 698, 139, 753, 395, 793, 647, 1119, 463, 1244, 1669, 24, 1122, 405, 405, 405, 405, 405, 853, 1117, 1116, 1114, 1115, 1118, 1113, 1112, 1043, 1044, 1044, 1044, 1044, 1044, 1120, 1203, 380, 1123, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 1129, 354, 354, 1083, 1083, 1207, 1207, 598, 598, 1584, 1584, 1049, 1049, 56, 56, 1078, 1078],
      bx = 10218,
      Fx = [0];
    let fx = null;

    function zx(xx) {
      var px;
      if (!Number.isInteger(xx) || xx <= 0 || xx >= bx || Fx.includes(xx)) return null;
      if (null === fx) {
        fx = new Map;
        let xx = 0;
        for (let px = 0; px < Px.length; px++) xx += Px[px], fx.set(xx, Zx[Ux[px]])
      }
      return null !== (px = fx.get(xx)) && void 0 !== px ? px : ""
    }

    function kx(xx) {
      const px = zx(xx);
      return null === px ? null : "" === px ? gx(54413) : gx(58088)(`./${px}.png`)
    }
  },
  58088: (xx, px, gx) => {
    var Zx = {
      "./67.png": 58095,
      "./67_projectile_base.png": 58100,
      "./67_projectile_boosted.png": 58102,
      "./AK-47.png": 58108,
      "./AWP.png": 58113,
      "./Block-19.png": 58120,
      "./DMR.png": 58126,
      "./Deagle.png": 58132,
      "./Double-barreled.png": 58139,
      "./FMR.png": 58147,
      "./GPMG.png": 58156,
      "./M16.png": 58163,
      "./M1911.png": 58167,
      "./MP40.png": 58170,
      "./Mini Izu.png": 58172,
      "./Minigun.png": 58181,
      "./SKAR.png": 58187,
      "./Striker-12.png": 58189,
      "./TAR-21.png": 58196,
      "./VSR.png": 58202,
      "./abyss_carp.png": 58209,
      "./acorn.png": 58217,
      "./acorn_jelly.png": 58220,
      "./active_radar.png": 58226,
      "./advanced_coupler.png": 58232,
      "./aether_minnow.png": 58240,
      "./allium.png": 58246,
      "./alpha_moon_strongfish.png": 58253,
      "./amethite.png": 58260,
      "./amethite_armour_2.png": 58263,
      "./amethite_axe.png": 58266,
      "./amethite_boomerang.png": 58269,
      "./amethite_boots.png": 58275,
      "./amethite_bow.png": 58280,
      "./amethite_bow_charging_2.png": 58287,
      "./amethite_bow_charging_3.png": 58290,
      "./amethite_bow_charging_4.png": 58294,
      "./amethite_chestplate.png": 58298,
      "./amethite_club.png": 58302,
      "./amethite_crossbow.png": 58310,
      "./amethite_crossbow_charged.png": 58313,
      "./amethite_crossbow_charging_2.png": 58318,
      "./amethite_crossbow_charging_3.png": 58325,
      "./amethite_crossbow_charging_4.png": 58329,
      "./amethite_dagger.png": 58338,
      "./amethite_fragment.png": 58340,
      "./amethite_gauntlets.png": 58345,
      "./amethite_helmet.png": 58354,
      "./amethite_hoe.png": 58359,
      "./amethite_leggings.png": 58361,
      "./amethite_mace.png": 58370,
      "./amethite_pickaxe.png": 58375,
      "./amethite_shovel.png": 58377,
      "./amethite_spear.png": 58380,
      "./amethite_sword.png": 58383,
      "./amethite_whip.png": 58388,
      "./ammo.png": 58396,
      "./amphibious_buggy.png": 58405,
      "./apple.png": 58407,
      "./arc_caster.png": 58411,
      "./armored_car.png": 58419,
      "./armoured_searobin.png": 58423,
      "./arrow.png": 58426,
      "./artisan_axe.png": 58428,
      "./artisan_bench.png": 58430,
      "./artisan_shears.png": 58436,
      "./ash_lionfish.png": 58443,
      "./aspen_door.png": 58447,
      "./aspen_fence.png": 58456,
      "./aspen_fence_gate.png": 58460,
      "./aspen_item_pedestal.png": 58467,
      "./aspen_sapling.png": 58469,
      "./aspen_trapdoor.png": 58476,
      "./astral_armour_2.png": 58483,
      "./astral_blade.png": 58490,
      "./astral_boots.png": 58498,
      "./astral_bow.png": 58504,
      "./astral_bow_charging_2.png": 58507,
      "./astral_bow_charging_3.png": 58510,
      "./astral_bow_charging_4.png": 58514,
      "./astral_chestplate.png": 58521,
      "./astral_club.png": 58528,
      "./astral_crossbow.png": 58535,
      "./astral_crossbow_charged.png": 58543,
      "./astral_crossbow_charging_2.png": 58545,
      "./astral_crossbow_charging_3.png": 58551,
      "./astral_crossbow_charging_4.png": 58555,
      "./astral_dagger.png": 58560,
      "./astral_gauntlets.png": 58567,
      "./astral_guard.png": 58572,
      "./astral_handle.png": 58575,
      "./astral_helmet.png": 58577,
      "./astral_leggings.png": 58581,
      "./astral_mace.png": 58585,
      "./astral_shard.png": 58592,
      "./astral_spear.png": 58600,
      "./astral_staff.png": 58606,
      "./astral_sword.png": 58609,
      "./astral_whip.png": 58614,
      "./aura_xp_arrow.png": 58621,
      "./aura_xp_fragment.png": 58630,
      "./aura_xp_orb.png": 58632,
      "./aura_xp_potion.png": 58636,
      "./auto_miner.png": 58638,
      "./autominer_lunite.png": 58647,
      "./autumn_fern.png": 58652,
      "./azure_bluet.png": 58656,
      "./baked_potato.png": 58659,
      "./ball.png": 58666,
      "./bamboo_catfish.png": 58672,
      "./banana.png": 58675,
      "./banana_seeds.png": 58683,
      "./bandolier.png": 58691,
      "./banner_black.png": 58693,
      "./banner_blue.png": 58701,
      "./banner_brown.png": 58709,
      "./banner_cyan.png": 58712,
      "./banner_draugr.png": 58717,
      "./banner_gray.png": 58720,
      "./banner_green.png": 58728,
      "./banner_light_blue.png": 58730,
      "./banner_light_gray.png": 58739,
      "./banner_lime.png": 58742,
      "./banner_magenta.png": 58744,
      "./banner_orange.png": 58748,
      "./banner_pink.png": 58755,
      "./banner_purple.png": 58761,
      "./banner_rainbow.png": 58768,
      "./banner_red.png": 58776,
      "./banner_skull.png": 58785,
      "./banner_white.png": 58788,
      "./banner_yellow.png": 58795,
      "./barefrost_toothfish.png": 58799,
      "./barnaclejaw.png": 58802,
      "./basalt_pipefish.png": 58811,
      "./bear_spawn_orb.png": 58818,
      "./bear_spawner_block_icon.png": 58821,
      "./beef_stew.png": 58828,
      "./beetroot.png": 58837,
      "./beetroot_plant_stage0.png": 58846,
      "./beetroot_plant_stage1.png": 58855,
      "./beetroot_plant_stage2.png": 58857,
      "./beetroot_seeds.png": 58861,
      "./berry_bush_stage0.png": 58869,
      "./bin.png": 58871,
      "./biomass.png": 58877,
      "./black_balloon.png": 58882,
      "./black_bed.png": 58889,
      "./black_directional_arrow.png": 58897,
      "./black_heavy_paintball_gun.png": 58906,
      "./black_ice_rod.png": 58909,
      "./black_kart.png": 58912,
      "./black_paint_bow.png": 58917,
      "./black_paint_bow_charging_2.png": 58922,
      "./black_paint_bow_charging_3.png": 58926,
      "./black_paint_bow_charging_4.png": 58928,
      "./black_paintball.png": 58933,
      "./black_paintball_gun.png": 58941,
      "./black_popup_tower.png": 58943,
      "./black_strongbed.png": 58947,
      "./blackfin_icefish.png": 58950,
      "./blackfire_fuel_cell.png": 58958,
      "./blackwater_bream.png": 58967,
      "./blackwater_leviathan.png": 58975,
      "./blinding_pebble.png": 58984,
      "./blue_balloon.png": 58992,
      "./blue_bed.png": 58997,
      "./blue_directional_arrow.png": 59002,
      "./blue_heavy_paintball_gun.png": 59009,
      "./blue_kart.png": 59014,
      "./blue_orchid.png": 59023,
      "./blue_paint_bow.png": 59029,
      "./blue_paint_bow_charging_2.png": 59033,
      "./blue_paint_bow_charging_3.png": 59042,
      "./blue_paint_bow_charging_4.png": 59044,
      "./blue_paintball.png": 59051,
      "./blue_paintball_gun.png": 59056,
      "./blue_popup_tower.png": 59063,
      "./blue_present.png": 59068,
      "./blue_strongbed.png": 59071,
      "./blueberry_bush_stage0.png": 59073,
      "./blueberry_bush_stage1.png": 59081,
      "./blueberry_bush_stage2.png": 59089,
      "./board.png": 59094,
      "./bombfish.png": 59100,
      "./bone.png": 59105,
      "./bone_antlers_icon.png": 59109,
      "./bone_meal.png": 59111,
      "./boned_sturgeon.png": 59119,
      "./book.png": 59128,
      "./book_page.png": 59130,
      "./boomerang_fish.png": 59136,
      "./boulder_bass.png": 59141,
      "./bouncy_bomb.png": 59150,
      "./bowl.png": 59155,
      "./bowl_of_cranberries_1.png": 59162,
      "./bowl_of_cranberries_2.png": 59165,
      "./bowl_of_cranberries_3.png": 59174,
      "./bowl_of_cranberries_4.png": 59181,
      "./bowl_of_rice.png": 59186,
      "./brain_rot_arrow.png": 59190,
      "./brain_rot_potion.png": 59193,
      "./bread.png": 59202,
      "./brimstone_spikefish.png": 59206,
      "./brood_sac.png": 59214,
      "./brown_balloon.png": 59220,
      "./brown_bed.png": 59229,
      "./brown_directional_arrow.png": 59235,
      "./brown_heavy_paintball_gun.png": 59238,
      "./brown_kart.png": 59241,
      "./brown_mushroom.png": 59243,
      "./brown_paint_bow.png": 59250,
      "./brown_paint_bow_charging_2.png": 59252,
      "./brown_paint_bow_charging_3.png": 59255,
      "./brown_paint_bow_charging_4.png": 59259,
      "./brown_paintball.png": 59263,
      "./brown_paintball_gun.png": 59272,
      "./brown_popup_tower.png": 59276,
      "./brown_strongbed.png": 59285,
      "./bucket.png": 59292,
      "./bull_shark.png": 59298,
      "./camel_painting.png": 59301,
      "./camel_painting_option2.png": 59306,
      "./camel_spawn_orb.png": 59311,
      "./camel_spawner_block_icon.png": 59315,
      "./carbon_rod.png": 59323,
      "./carpet_black_icon.png": 59326,
      "./carpet_blue_icon.png": 59330,
      "./carpet_brown_icon.png": 59334,
      "./carpet_cyan_icon.png": 59341,
      "./carpet_gray_icon.png": 59348,
      "./carpet_green_icon.png": 59356,
      "./carpet_light_blue_icon.png": 59362,
      "./carpet_light_gray_icon.png": 59366,
      "./carpet_lime_icon.png": 59372,
      "./carpet_magenta_icon.png": 59378,
      "./carpet_orange_icon.png": 59382,
      "./carpet_pink_icon.png": 59389,
      "./carpet_purple_icon.png": 59394,
      "./carpet_red_icon.png": 59399,
      "./carpet_white_icon.png": 59408,
      "./carpet_yellow_icon.png": 59412,
      "./carrot.png": 59421,
      "./carrot_plant_stage0.png": 59426,
      "./carrot_plant_stage1.png": 59433,
      "./carrot_plant_stage2.png": 59440,
      "./carrot_seeds.png": 59447,
      "./catnip.png": 59450,
      "./caught_bear_default.png": 59452,
      "./caught_camel_brown.png": 59459,
      "./caught_camel_default.png": 59462,
      "./caught_cave_golem_default.png": 59471,
      "./caught_cave_golem_iron.png": 59474,
      "./caught_cow_cream.png": 59481,
      "./caught_cow_default.png": 59484,
      "./caught_crone_default.png": 59493,
      "./caught_deer_default.png": 59496,
      "./caught_diamond_goofy_golem_bare.png": 59503,
      "./caught_diamond_goofy_golem_default.png": 59512,
      "./caught_diamond_goofy_golem_flaking.png": 59515,
      "./caught_diamond_goofy_golem_patchy.png": 59517,
      "./caught_diamond_goofy_golem_shedding.png": 59524,
      "./caught_diamond_goofy_golem_stone.png": 59529,
      "./caught_diamond_guardian_default.png": 59537,
      "./caught_draugr_huntress_default.png": 59540,
      "./caught_draugr_knight_default.png": 59546,
      "./caught_draugr_reaver_default.png": 59551,
      "./caught_draugr_skeleton_default.png": 59560,
      "./caught_draugr_warper_default.png": 59568,
      "./caught_draugr_zombie_default.png": 59573,
      "./caught_draugr_zombie_longHairChestplate.png": 59576,
      "./caught_draugr_zombie_longHairClothed.png": 59578,
      "./caught_draugr_zombie_shortHairClothed.png": 59581,
      "./caught_fish.png": 59589,
      "./caught_frost_golem_default.png": 59596,
      "./caught_frost_skeleton_default.png": 59601,
      "./caught_frost_wraith_default.png": 59608,
      "./caught_frost_zombie_default.png": 59612,
      "./caught_frost_zombie_longHairChestplate.png": 59619,
      "./caught_frost_zombie_shortHairClothed.png": 59621,
      "./caught_gold_goofy_golem_bare.png": 59623,
      "./caught_gold_goofy_golem_default.png": 59630,
      "./caught_gold_goofy_golem_flaking.png": 59633,
      "./caught_gold_goofy_golem_patchy.png": 59639,
      "./caught_gold_goofy_golem_shedding.png": 59645,
      "./caught_gold_goofy_golem_stone.png": 59651,
      "./caught_gold_guardian_default.png": 59659,
      "./caught_gold_watermelon_stag_default.png": 59665,
      "./caught_gorilla_default.png": 59668,
      "./caught_horse_black.png": 59677,
      "./caught_horse_brown.png": 59680,
      "./caught_horse_cream.png": 59685,
      "./caught_horse_default.png": 59687,
      "./caught_iron_goofy_golem_bare.png": 59693,
      "./caught_iron_goofy_golem_default.png": 59695,
      "./caught_iron_goofy_golem_flaking.png": 59703,
      "./caught_iron_goofy_golem_patchy.png": 59706,
      "./caught_iron_goofy_golem_shedding.png": 59711,
      "./caught_iron_goofy_golem_stone.png": 59716,
      "./caught_iron_guardian_default.png": 59725,
      "./caught_magma_golem_default.png": 59729,
      "./caught_moonstone_goofy_golem_bare.png": 59736,
      "./caught_moonstone_goofy_golem_default.png": 59743,
      "./caught_moonstone_goofy_golem_flaking.png": 59751,
      "./caught_moonstone_goofy_golem_patchy.png": 59760,
      "./caught_moonstone_goofy_golem_shedding.png": 59764,
      "./caught_moonstone_goofy_golem_stone.png": 59772,
      "./caught_moonstone_guardian_default.png": 59776,
      "./caught_pig_default.png": 59783,
      "./caught_sheep_default.png": 59790,
      "./caught_slime_default.png": 59794,
      "./caught_spirit_bear_default.png": 59799,
      "./caught_spirit_golem_default.png": 59804,
      "./caught_spirit_gorilla_default.png": 59808,
      "./caught_spirit_stag_default.png": 59817,
      "./caught_spirit_wolf_default.png": 59824,
      "./caught_stag_default.png": 59831,
      "./caught_stalker_crimson.png": 59838,
      "./caught_stalker_default.png": 59840,
      "./caught_stalker_frost.png": 59842,
      "./caught_stalker_void.png": 59849,
      "./caught_tiki_terror_default.png": 59853,
      "./caught_tiki_terror_titan.png": 59859,
      "./caught_tiki_terror_tormentor.png": 59863,
      "./caught_tiki_terror_tyrant.png": 59867,
      "./caught_wildcat_black.png": 59870,
      "./caught_wildcat_calico.png": 59873,
      "./caught_wildcat_default.png": 59876,
      "./caught_wildcat_grey.png": 59882,
      "./caught_wildcat_leopard.png": 59887,
      "./caught_wildcat_siamese.png": 59896,
      "./caught_wildcat_tabby.png": 59901,
      "./caught_wolf_brown.png": 59904,
      "./caught_wolf_default.png": 59910,
      "./caught_wolf_grey.png": 59915,
      "./caught_wolf_spectral.png": 59921,
      "./caught_wolf_white.png": 59926,
      "./cauliflower_plant_stage0.png": 59933,
      "./cauliflower_plant_stage1.png": 59940,
      "./cauliflower_plant_stage2.png": 59946,
      "./cave_golem_spawn_orb.png": 59951,
      "./cave_golem_spawner_block_icon.png": 59957,
      "./cedar_door.png": 59966,
      "./cedar_fence.png": 59970,
      "./cedar_fence_gate.png": 59973,
      "./cedar_item_pedestal.png": 59981,
      "./cedar_sapling.png": 59985,
      "./cedar_trapdoor.png": 59990,
      "./channel_sawfish.png": 59994,
      "./chaos_potion.png": 59996,
      "./charcoal.png": 59998,
      "./cheese.png": 60002,
      "./cherry.png": 60007,
      "./cherry_door.png": 60009,
      "./cherry_fence.png": 60012,
      "./cherry_fence_gate.png": 60020,
      "./cherry_item_pedestal.png": 60022,
      "./cherry_sapling.png": 60029,
      "./cherry_trapdoor.png": 60031,
      "./chicken.png": 60038,
      "./chili_pepper.png": 60042,
      "./chili_pepper_seeds.png": 60044,
      "./choir_bell.png": 60051,
      "./chunk_map.png": 60059,
      "./cinder_leviathan.png": 60066,
      "./city_mini.png": 60071,
      "./clock_gold_early_day.png": 60076,
      "./clock_gold_early_night.png": 60084,
      "./clock_gold_late_day.png": 60092,
      "./clock_gold_late_night.png": 60095,
      "./clock_gold_midday.png": 60104,
      "./clock_gold_midnight.png": 60110,
      "./clock_gold_sunrise.png": 60117,
      "./clock_gold_sunset.png": 60119,
      "./clock_wood_early_day.png": 60121,
      "./clock_wood_early_night.png": 60128,
      "./clock_wood_late_day.png": 60137,
      "./clock_wood_late_night.png": 60142,
      "./clock_wood_midday.png": 60147,
      "./clock_wood_midnight.png": 60154,
      "./clock_wood_sunrise.png": 60157,
      "./clock_wood_sunset.png": 60162,
      "./coal.png": 60165,
      "./coastal_mullet.png": 60172,
      "./cobweb.png": 60181,
      "./coconut.png": 60189,
      "./coelacanth.png": 60194,
      "./coffee_plant_stage0.png": 60197,
      "./coffee_plant_stage1.png": 60199,
      "./coffee_plant_stage2.png": 60205,
      "./coleslaw.png": 60214,
      "./comet_beacon.png": 60219,
      "./comet_core.png": 60224,
      "./comet_shard.png": 60233,
      "./compass.png": 60236,
      "./compass_dir_10.png": 60242,
      "./compass_dir_11.png": 60248,
      "./compass_dir_12.png": 60252,
      "./compass_dir_2.png": 60259,
      "./compass_dir_3.png": 60262,
      "./compass_dir_4.png": 60267,
      "./compass_dir_5.png": 60273,
      "./compass_dir_6.png": 60278,
      "./compass_dir_7.png": 60280,
      "./compass_dir_8.png": 60287,
      "./compass_dir_9.png": 60295,
      "./containment_plate.png": 60302,
      "./cooked_mutton.png": 60310,
      "./cooked_porkchop.png": 60314,
      "./cooked_venison.png": 60322,
      "./copper_bar.png": 60329,
      "./copper_grit.png": 60337,
      "./copper_wire.png": 60345,
      "./core_tier_2.png": 60347,
      "./core_tier_3.png": 60350,
      "./core_tier_4.png": 60355,
      "./core_tier_5.png": 60359,
      "./corn.png": 60364,
      "./corn_seeds.png": 60370,
      "./cornbread.png": 60379,
      "./cornflower.png": 60385,
      "./cotton.png": 60391,
      "./cotton_seeds.png": 60393,
      "./cow_painting.png": 60399,
      "./cow_spawn_orb.png": 60407,
      "./cow_spawner_block_icon.png": 60410,
      "./cows_milk.png": 60419,
      "./cracked_coconut.png": 60427,
      "./cranberries.png": 60436,
      "./crimson_trapdoor.png": 60445,
      "./crone_spawn_orb.png": 60450,
      "./crone_spawner_block_icon.png": 60453,
      "./crowned_flame_angelfish.png": 60458,
      "./crystal.png": 60466,
      "./crystalized_wheatfish.png": 60474,
      "./cursed_rod.png": 60482,
      "./cursemetal_armour_2.png": 60488,
      "./cursemetal_boots.png": 60491,
      "./cursemetal_chestplate.png": 60494,
      "./cursemetal_gauntlets.png": 60501,
      "./cursemetal_helmet.png": 60506,
      "./cursemetal_leggings.png": 60509,
      "./cyan_balloon.png": 60514,
      "./cyan_bed.png": 60517,
      "./cyan_directional_arrow.png": 60521,
      "./cyan_heavy_paintball_gun.png": 60527,
      "./cyan_kart.png": 60531,
      "./cyan_paint_bow.png": 60534,
      "./cyan_paint_bow_charging_2.png": 60537,
      "./cyan_paint_bow_charging_3.png": 60543,
      "./cyan_paint_bow_charging_4.png": 60552,
      "./cyan_paintball.png": 60555,
      "./cyan_paintball_gun.png": 60557,
      "./cyan_popup_tower.png": 60563,
      "./cyan_strongbed.png": 60566,
      "./dandelion.png": 60571,
      "./dangling_rope.png": 60576,
      "./dangling_vine.png": 60584,
      "./darter.png": 60593,
      "./darter_shadow.png": 60599,
      "./date_pudding.png": 60608,
      "./date_pudding_option2.png": 60616,
      "./dates.png": 60622,
      "./dates_option2.png": 60631,
      "./dead_bush.png": 60639,
      "./deep_sea_rod.png": 60642,
      "./deepbite_drill_tip.png": 60650,
      "./deepwater_lanternfish.png": 60657,
      "./deer_painting.png": 60662,
      "./deer_spawn_orb.png": 60665,
      "./deer_spawner_block_icon.png": 60674,
      "./defense_arrow.png": 60676,
      "./defense_potion.png": 60678,
      "./deposit_seed_coal.png": 60680,
      "./deposit_seed_copper.png": 60687,
      "./deposit_seed_gold.png": 60693,
      "./deposit_seed_iron.png": 60696,
      "./deposit_seed_stone.png": 60704,
      "./deposit_seed_uranium.png": 60710,
      "./deposit_seed_voltite.png": 60712,
      "./diamond.png": 60714,
      "./diamond_armour_2.png": 60716,
      "./diamond_axe.png": 60723,
      "./diamond_blade.png": 60731,
      "./diamond_boomerang.png": 60736,
      "./diamond_boots.png": 60743,
      "./diamond_bow.png": 60747,
      "./diamond_bow_charging_2.png": 60749,
      "./diamond_bow_charging_3.png": 60757,
      "./diamond_bow_charging_4.png": 60766,
      "./diamond_chestplate.png": 60772,
      "./diamond_club.png": 60780,
      "./diamond_crossbow.png": 60784,
      "./diamond_crossbow_charged.png": 60791,
      "./diamond_crossbow_charging_2.png": 60795,
      "./diamond_crossbow_charging_3.png": 60802,
      "./diamond_crossbow_charging_4.png": 60808,
      "./diamond_dagger.png": 60810,
      "./diamond_enchanting_table.png": 60819,
      "./diamond_fragment.png": 60821,
      "./diamond_gauntlets.png": 60827,
      "./diamond_goofy_golem_spawn_orb.png": 60829,
      "./diamond_goofy_golem_spawner_block_icon.png": 60838,
      "./diamond_guard.png": 60840,
      "./diamond_guardian_spawn_orb.png": 60848,
      "./diamond_guardian_spawner_block_icon.png": 60852,
      "./diamond_handle.png": 60860,
      "./diamond_helmet.png": 60865,
      "./diamond_hoe.png": 60868,
      "./diamond_key.png": 60875,
      "./diamond_leggings.png": 60881,
      "./diamond_mace.png": 60889,
      "./diamond_pickaxe.png": 60897,
      "./diamond_shovel.png": 60902,
      "./diamond_spear.png": 60908,
      "./diamond_sword.png": 60914,
      "./diamond_trophy.png": 60918,
      "./diamond_whip.png": 60922,
      "./doom_crest.png": 60927,
      "./doom_rivet.png": 60935,
      "./double_jump_arrow.png": 60941,
      "./double_jump_potion.png": 60944,
      "./draugr_huntress_spawn_orb.png": 60947,
      "./draugr_huntress_spawner_block_icon.png": 60953,
      "./draugr_knight_spawn_orb.png": 60958,
      "./draugr_knight_spawner_block_icon.png": 60967,
      "./draugr_reaver_spawn_orb.png": 60970,
      "./draugr_reaver_spawner_block_icon.png": 60977,
      "./draugr_rod.png": 60979,
      "./draugr_skeleton_spawn_orb.png": 60982,
      "./draugr_skeleton_spawner_block_icon.png": 60986,
      "./draugr_warper_spawn_orb.png": 60988,
      "./draugr_warper_spawner_block_icon.png": 60995,
      "./draugr_zombie_spawn_orb.png": 61004,
      "./draugr_zombie_spawner_block_icon.png": 61011,
      "./driftice_capelin.png": 61018,
      "./driftwood_catfish.png": 61023,
      "./dusk_moss.png": 61031,
      "./eagle_ray.png": 61037,
      "./egg.png": 61040,
      "./eldertide_leviathan.png": 61046,
      "./electric_eel.png": 61051,
      "./ellie_fish.png": 61054,
      "./ember_chub.png": 61056,
      "./embermark_wrasse.png": 61059,
      "./empty_armor_slot_boots.png": 61062,
      "./empty_armor_slot_chestplate.png": 61069,
      "./empty_armor_slot_gauntlets.png": 61073,
      "./empty_armor_slot_helmet.png": 61079,
      "./empty_armor_slot_leggings.png": 61088,
      "./empty_bottle.png": 61093,
      "./empty_fuel_cell.png": 61097,
      "./empty_spawner_block_icon.png": 61102,
      "./eviota_vader.png": 61108,
      "./explosive_paint_black.png": 61110,
      "./explosive_paint_blue.png": 61115,
      "./explosive_paint_brown.png": 61117,
      "./explosive_paint_cyan.png": 61119,
      "./explosive_paint_gray.png": 61122,
      "./explosive_paint_green.png": 61129,
      "./explosive_paint_light_blue.png": 61133,
      "./explosive_paint_light_gray.png": 61135,
      "./explosive_paint_lime.png": 61144,
      "./explosive_paint_magenta.png": 61151,
      "./explosive_paint_orange.png": 61159,
      "./explosive_paint_pink.png": 61166,
      "./explosive_paint_purple.png": 61169,
      "./explosive_paint_quick_black.png": 61174,
      "./explosive_paint_quick_blue.png": 61179,
      "./explosive_paint_quick_brown.png": 61186,
      "./explosive_paint_quick_cyan.png": 61191,
      "./explosive_paint_quick_gray.png": 61197,
      "./explosive_paint_quick_green.png": 61201,
      "./explosive_paint_quick_light_blue.png": 61204,
      "./explosive_paint_quick_light_gray.png": 61206,
      "./explosive_paint_quick_lime.png": 61214,
      "./explosive_paint_quick_magenta.png": 61217,
      "./explosive_paint_quick_orange.png": 61226,
      "./explosive_paint_quick_pink.png": 61233,
      "./explosive_paint_quick_purple.png": 61242,
      "./explosive_paint_quick_red.png": 61244,
      "./explosive_paint_quick_white.png": 61249,
      "./explosive_paint_quick_yellow.png": 61254,
      "./explosive_paint_red.png": 61256,
      "./explosive_paint_seeking_black.png": 61265,
      "./explosive_paint_seeking_blue.png": 61271,
      "./explosive_paint_seeking_brown.png": 61277,
      "./explosive_paint_seeking_cyan.png": 61285,
      "./explosive_paint_seeking_gray.png": 61288,
      "./explosive_paint_seeking_green.png": 61296,
      "./explosive_paint_seeking_light_blue.png": 61305,
      "./explosive_paint_seeking_light_gray.png": 61313,
      "./explosive_paint_seeking_lime.png": 61317,
      "./explosive_paint_seeking_magenta.png": 61321,
      "./explosive_paint_seeking_orange.png": 61330,
      "./explosive_paint_seeking_pink.png": 61337,
      "./explosive_paint_seeking_purple.png": 61341,
      "./explosive_paint_seeking_red.png": 61343,
      "./explosive_paint_seeking_white.png": 61349,
      "./explosive_paint_seeking_yellow.png": 61358,
      "./explosive_paint_sticky_black.png": 61364,
      "./explosive_paint_sticky_blue.png": 61373,
      "./explosive_paint_sticky_brown.png": 61379,
      "./explosive_paint_sticky_cyan.png": 61386,
      "./explosive_paint_sticky_gray.png": 61388,
      "./explosive_paint_sticky_green.png": 61395,
      "./explosive_paint_sticky_light_blue.png": 61397,
      "./explosive_paint_sticky_light_gray.png": 61405,
      "./explosive_paint_sticky_lime.png": 61408,
      "./explosive_paint_sticky_magenta.png": 61415,
      "./explosive_paint_sticky_orange.png": 61424,
      "./explosive_paint_sticky_pink.png": 61432,
      "./explosive_paint_sticky_purple.png": 61439,
      "./explosive_paint_sticky_red.png": 61446,
      "./explosive_paint_sticky_white.png": 61454,
      "./explosive_paint_sticky_yellow.png": 61457,
      "./explosive_paint_white.png": 61466,
      "./explosive_paint_yellow.png": 61472,
      "./extractor_pipe.png": 61478,
      "./f1_racer.png": 61480,
      "./fallen_pine_cone.png": 61484,
      "./fatBrownMushroom.png": 61487,
      "./fatRedMushroom.png": 61496,
      "./fertiliser.png": 61504,
      "./filter_pipe.png": 61510,
      "./fireball.png": 61518,
      "./firecracker.png": 61520,
      "./firecracker_black.png": 61526,
      "./firecracker_blue.png": 61532,
      "./firecracker_brown.png": 61537,
      "./firecracker_cyan.png": 61545,
      "./firecracker_gray.png": 61549,
      "./firecracker_green.png": 61557,
      "./firecracker_light_blue.png": 61559,
      "./firecracker_light_gray.png": 61563,
      "./firecracker_lime.png": 61566,
      "./firecracker_magenta.png": 61573,
      "./firecracker_orange.png": 61576,
      "./firecracker_pebble.png": 61585,
      "./firecracker_pebble_black.png": 61591,
      "./firecracker_pebble_blue.png": 61600,
      "./firecracker_pebble_brown.png": 61605,
      "./firecracker_pebble_cyan.png": 61611,
      "./firecracker_pebble_gray.png": 61615,
      "./firecracker_pebble_green.png": 61619,
      "./firecracker_pebble_light_blue.png": 61625,
      "./firecracker_pebble_light_gray.png": 61628,
      "./firecracker_pebble_lime.png": 61637,
      "./firecracker_pebble_magenta.png": 61642,
      "./firecracker_pebble_orange.png": 61648,
      "./firecracker_pebble_pink.png": 61654,
      "./firecracker_pebble_purple.png": 61658,
      "./firecracker_pebble_rainbow.png": 61660,
      "./firecracker_pebble_red.png": 61662,
      "./firecracker_pebble_white.png": 61666,
      "./firecracker_pebble_yellow.png": 61670,
      "./firecracker_pink.png": 61676,
      "./firecracker_purple.png": 61682,
      "./firecracker_rainbow.png": 61690,
      "./firecracker_red.png": 61697,
      "./firecracker_white.png": 61703,
      "./firecracker_yellow.png": 61709,
      "./fish_fillet.png": 61715,
      "./fish_n_chips.png": 61718,
      "./flashlight.png": 61720,
      "./floor_creator.png": 61725,
      "./fluid_pipe.png": 61730,
      "./flywheel.png": 61738,
      "./focus_lens.png": 61746,
      "./football.png": 61748,
      "./frag_grenade.png": 61754,
      "./fried_rice.png": 61763,
      "./frost_golem_spawn_orb.png": 61770,
      "./frost_golem_spawner_block_icon.png": 61779,
      "./frost_herring.png": 61782,
      "./frost_rod.png": 61789,
      "./frost_shard.png": 61791,
      "./frost_skeleton_spawn_orb.png": 61795,
      "./frost_skeleton_spawner_block_icon.png": 61797,
      "./frost_wolf_eel.png": 61805,
      "./frost_wraith_spawn_orb.png": 61807,
      "./frost_wraith_spawner_block_icon.png": 61815,
      "./frost_zombie_spawn_orb.png": 61824,
      "./frost_zombie_spawner_block_icon.png": 61827,
      "./frostpaint_notie.png": 61833,
      "./frozen_grenadier.png": 61837,
      "./fur.png": 61842,
      "./fur_armour_2.png": 61851,
      "./fur_chestplate.png": 61855,
      "./furnace.png": 61864,
      "./geo_armour_2.png": 61869,
      "./geo_boots.png": 61875,
      "./geo_bow.png": 61878,
      "./geo_bow_charging_2.png": 61884,
      "./geo_bow_charging_3.png": 61887,
      "./geo_bow_charging_4.png": 61891,
      "./geo_chestplate.png": 61895,
      "./geo_club.png": 61902,
      "./geo_crossbow.png": 61910,
      "./geo_crossbow_charged.png": 61918,
      "./geo_crossbow_charging_2.png": 61927,
      "./geo_crossbow_charging_3.png": 61933,
      "./geo_crossbow_charging_4.png": 61936,
      "./geo_dagger.png": 61942,
      "./geo_gauntlets.png": 61944,
      "./geo_helmet.png": 61952,
      "./geo_leggings.png": 61958,
      "./geo_mace.png": 61965,
      "./geo_shard.png": 61969,
      "./geo_spear.png": 61972,
      "./geo_staff.png": 61980,
      "./geo_sword.png": 61984,
      "./geo_whip.png": 61988,
      "./giant_grouper.png": 61992,
      "./giant_moray.png": 61999,
      "./giant_stingray.png": 62002,
      "./giant_trevally.png": 62006,
      "./glacial_lanternfish.png": 62015,
      "./glacial_silverfish.png": 62024,
      "./glistering_melon_slice.png": 62028,
      "./glistering_watermelon_slice.png": 62031,
      "./glow_dust.png": 62034,
      "./glowing_mushroom.png": 62042,
      "./glowing_soup.png": 62050,
      "./gold_antlers_icon.png": 62058,
      "./gold_armour_2.png": 62060,
      "./gold_blade.png": 62064,
      "./gold_boomerang.png": 62068,
      "./gold_bow.png": 62074,
      "./gold_bow_charging_2.png": 62082,
      "./gold_bow_charging_3.png": 62090,
      "./gold_bow_charging_4.png": 62098,
      "./gold_carrot.png": 62106,
      "./gold_club.png": 62115,
      "./gold_coin.png": 62124,
      "./gold_crop.png": 62130,
      "./gold_crossbow.png": 62135,
      "./gold_crossbow_charged.png": 62139,
      "./gold_crossbow_charging_2.png": 62142,
      "./gold_crossbow_charging_3.png": 62148,
      "./gold_crossbow_charging_4.png": 62152,
      "./gold_dagger.png": 62161,
      "./gold_enchanting_table.png": 62167,
      "./gold_fragment.png": 62176,
      "./gold_goofy_golem_spawn_orb.png": 62180,
      "./gold_goofy_golem_spawner_block_icon.png": 62183,
      "./gold_grit.png": 62191,
      "./gold_guard.png": 62199,
      "./gold_guardian_spawn_orb.png": 62207,
      "./gold_guardian_spawner_block_icon.png": 62213,
      "./gold_handle.png": 62222,
      "./gold_ingot.png": 62228,
      "./gold_key.png": 62236,
      "./gold_mace.png": 62240,
      "./gold_plate.png": 62244,
      "./gold_spear.png": 62247,
      "./gold_trophy.png": 62252,
      "./gold_watermelon_stag_spawn_orb.png": 62257,
      "./gold_watermelon_stag_spawner_block_icon.png": 62261,
      "./gold_whip.png": 62267,
      "./golden_axe.png": 62275,
      "./golden_boots.png": 62279,
      "./golden_chestplate.png": 62284,
      "./golden_gauntlets.png": 62290,
      "./golden_helmet.png": 62294,
      "./golden_hoe.png": 62296,
      "./golden_leggings.png": 62303,
      "./golden_lucky_clover.png": 62306,
      "./golden_mahseer.png": 62313,
      "./golden_pickaxe.png": 62316,
      "./golden_shovel.png": 62325,
      "./golden_sword.png": 62329,
      "./goldheart_engine.png": 62335,
      "./golem_eye.png": 62337,
      "./golem_pickaxe.png": 62342,
      "./gorilla_spawn_orb.png": 62346,
      "./gorilla_spawner_block_icon.png": 62351,
      "./graphite.png": 62353,
      "./grass_snapper.png": 62356,
      "./gray_balloon.png": 62365,
      "./gray_bed.png": 62374,
      "./gray_heavy_paintball_gun.png": 62381,
      "./gray_kart.png": 62387,
      "./gray_paint_bow.png": 62390,
      "./gray_paint_bow_charging_2.png": 62398,
      "./gray_paint_bow_charging_3.png": 62407,
      "./gray_paint_bow_charging_4.png": 62411,
      "./gray_paintball.png": 62415,
      "./gray_paintball_gun.png": 62417,
      "./gray_popup_tower.png": 62419,
      "./gray_strongbed.png": 62421,
      "./green_balloon.png": 62429,
      "./green_bed.png": 62438,
      "./green_directional_arrow.png": 62443,
      "./green_heavy_paintball_gun.png": 62445,
      "./green_kart.png": 62454,
      "./green_paint_bow.png": 62460,
      "./green_paint_bow_charging_2.png": 62467,
      "./green_paint_bow_charging_3.png": 62469,
      "./green_paint_bow_charging_4.png": 62471,
      "./green_paintball.png": 62477,
      "./green_paintball_gun.png": 62485,
      "./green_popup_tower.png": 62491,
      "./green_present.png": 62493,
      "./green_strongbed.png": 62497,
      "./greenfin_loach.png": 62501,
      "./grenade_launcher.png": 62505,
      "./grey_directional_arrow.png": 62512,
      "./hang_glider.png": 62517,
      "./hang_glider_diamond.png": 62525,
      "./hang_glider_gold.png": 62529,
      "./hang_glider_iron.png": 62535,
      "./haste_arrow.png": 62543,
      "./haste_potion.png": 62549,
      "./hatchetfish.png": 62558,
      "./heal_arrow.png": 62566,
      "./heal_potion.png": 62573,
      "./heat_exchanger.png": 62581,
      "./heat_resistance_arrow.png": 62583,
      "./heat_resistance_potion.png": 62586,
      "./heatwarp_flounder.png": 62595,
      "./homing_beacon.png": 62598,
      "./horse_painting.png": 62603,
      "./horse_spawn_orb.png": 62609,
      "./horse_spawner_block_icon.png": 62613,
      "./hovercraft.png": 62622,
      "./ice_bridge.png": 62626,
      "./ice_spined_notothenia.png": 62629,
      "./iceball.png": 62634,
      "./iceshelf_skate.png": 62639,
      "./icy_sculpin.png": 62647,
      "./inactive_radar.png": 62650,
      "./instant_damage_arrow.png": 62652,
      "./instant_damage_potion.png": 62658,
      "./invisibility_arrow.png": 62662,
      "./invisibility_potion.png": 62671,
      "./iron_armour_2.png": 62675,
      "./iron_axe.png": 62677,
      "./iron_blade.png": 62682,
      "./iron_boomerang.png": 62685,
      "./iron_boots.png": 62692,
      "./iron_bow.png": 62698,
      "./iron_bow_charging_2.png": 62701,
      "./iron_bow_charging_3.png": 62705,
      "./iron_bow_charging_4.png": 62711,
      "./iron_chestplate.png": 62720,
      "./iron_club.png": 62729,
      "./iron_crossbow.png": 62737,
      "./iron_crossbow_charged.png": 62744,
      "./iron_crossbow_charging_2.png": 62746,
      "./iron_crossbow_charging_3.png": 62755,
      "./iron_crossbow_charging_4.png": 62764,
      "./iron_dagger.png": 62772,
      "./iron_enchanting_table.png": 62779,
      "./iron_fragment.png": 62783,
      "./iron_gauntlets.png": 62788,
      "./iron_goofy_golem_spawn_orb.png": 62790,
      "./iron_goofy_golem_spawner_block_icon.png": 62794,
      "./iron_grit.png": 62798,
      "./iron_guard.png": 62801,
      "./iron_guardian_spawn_orb.png": 62805,
      "./iron_guardian_spawner_block_icon.png": 62813,
      "./iron_hammer.png": 62816,
      "./iron_handle.png": 62822,
      "./iron_helmet.png": 62831,
      "./iron_hoe.png": 62834,
      "./iron_ingot.png": 62842,
      "./iron_key.png": 62847,
      "./iron_ladder.png": 62850,
      "./iron_leggings.png": 62856,
      "./iron_mace.png": 62860,
      "./iron_pickaxe.png": 62864,
      "./iron_plate.png": 62872,
      "./iron_shovel.png": 62880,
      "./iron_spear.png": 62885,
      "./iron_sword.png": 62888,
      "./iron_trapdoor.png": 62891,
      "./iron_trophy.png": 62893,
      "./iron_whip.png": 62900,
      "./jet_armour_2.png": 62906,
      "./jetpack.png": 62913,
      "./job_application.png": 62915,
      "./john_beef.png": 62918,
      "./jump_arrow.png": 62920,
      "./jump_pad.png": 62929,
      "./jump_pad_strong.png": 62934,
      "./jump_pad_super.png": 62939,
      "./jump_pad_weak.png": 62945,
      "./jump_potion.png": 62950,
      "./jungle_door.png": 62952,
      "./jungle_fence.png": 62958,
      "./jungle_fence_gate.png": 62962,
      "./jungle_item_pedestal.png": 62964,
      "./jungle_rod.png": 62968,
      "./jungle_sapling.png": 62974,
      "./jungle_spinefish.png": 62980,
      "./jungle_tall_grass_bottom.png": 62988,
      "./jungle_tall_grass_top.png": 62991,
      "./jungle_trapdoor.png": 62998,
      "./kingly_amethite_armour_2.png": 63006,
      "./kingly_amethite_boots.png": 63009,
      "./kingly_amethite_chestplate.png": 63012,
      "./kingly_amethite_gauntlets.png": 63015,
      "./kingly_amethite_helmet.png": 63022,
      "./kingly_amethite_leggings.png": 63029,
      "./kingly_diamond_armour_2.png": 63031,
      "./kingly_diamond_boots.png": 63034,
      "./kingly_diamond_chestplate.png": 63039,
      "./kingly_diamond_gauntlets.png": 63048,
      "./kingly_diamond_helmet.png": 63055,
      "./kingly_diamond_leggings.png": 63058,
      "./knight_heart.png": 63067,
      "./knight_sword.png": 63076,
      "./knockback_arrow.png": 63084,
      "./knockback_potion.png": 63087,
      "./ladder_aspen.png": 63096,
      "./ladder_cedar.png": 63102,
      "./ladder_cherry.png": 63110,
      "./ladder_jungle.png": 63113,
      "./ladder_mango.png": 63122,
      "./ladder_maple.png": 63127,
      "./ladder_palm.png": 63133,
      "./ladder_pear.png": 63138,
      "./ladder_pine.png": 63141,
      "./ladder_plum.png": 63150,
      "./ladder_spectral.png": 63157,
      "./landing_pad.png": 63165,
      "./lantern.png": 63168,
      "./lava_bucket.png": 63177,
      "./lavaflow_trout.png": 63180,
      "./lavawake_slopefish.png": 63187,
      "./leaf_bed.png": 63191,
      "./leather.png": 63199,
      "./lettuce.png": 63206,
      "./lettuce_plant_stage0.png": 63213,
      "./lettuce_plant_stage1.png": 63220,
      "./lettuce_plant_stage2.png": 63225,
      "./light_blue_balloon.png": 63234,
      "./light_blue_bed.png": 63243,
      "./light_blue_car.png": 63249,
      "./light_blue_directional_arrow.png": 63256,
      "./light_blue_heavy_paintball_gun.png": 63262,
      "./light_blue_kart.png": 63270,
      "./light_blue_paint_bow.png": 63273,
      "./light_blue_paint_bow_charging_2.png": 63276,
      "./light_blue_paint_bow_charging_3.png": 63278,
      "./light_blue_paint_bow_charging_4.png": 63285,
      "./light_blue_paintball.png": 63291,
      "./light_blue_paintball_gun.png": 63297,
      "./light_blue_popup_tower.png": 63306,
      "./light_blue_strongbed.png": 63312,
      "./light_gray_balloon.png": 63321,
      "./light_gray_bed.png": 63330,
      "./light_gray_heavy_paintball_gun.png": 63332,
      "./light_gray_kart.png": 63334,
      "./light_gray_paint_bow.png": 63341,
      "./light_gray_paint_bow_charging_2.png": 63350,
      "./light_gray_paint_bow_charging_3.png": 63354,
      "./light_gray_paint_bow_charging_4.png": 63359,
      "./light_gray_paintball.png": 63363,
      "./light_gray_paintball_gun.png": 63368,
      "./light_gray_popup_tower.png": 63372,
      "./light_gray_strongbed.png": 63377,
      "./light_grey_directional_arrow.png": 63381,
      "./lily_of_the_valley.png": 63389,
      "./lily_pad.png": 63398,
      "./lime_balloon.png": 63407,
      "./lime_bed.png": 63413,
      "./lime_directional_arrow.png": 63415,
      "./lime_heavy_paintball_gun.png": 63418,
      "./lime_kart.png": 63422,
      "./lime_paint_bow.png": 63427,
      "./lime_paint_bow_charging_2.png": 63431,
      "./lime_paint_bow_charging_3.png": 63434,
      "./lime_paint_bow_charging_4.png": 63443,
      "./lime_paintball.png": 63445,
      "./lime_paintball_gun.png": 63450,
      "./lime_popup_tower.png": 63454,
      "./lime_strongbed.png": 63458,
      "./logic_board.png": 63461,
      "./lucky_armour_upgrade.png": 63470,
      "./lucky_bomb.png": 63474,
      "./lucky_clover.png": 63483,
      "./lucky_rod.png": 63485,
      "./lucky_sword_upgrade.png": 63492,
      "./lucky_tools_upgrade.png": 63500,
      "./lunite.png": 63506,
      "./machine_hull.png": 63512,
      "./machine_parts.png": 63515,
      "./magenta_balloon.png": 63520,
      "./magenta_bed.png": 63523,
      "./magenta_directional_arrow.png": 63529,
      "./magenta_heavy_paintball_gun.png": 63534,
      "./magenta_kart.png": 63539,
      "./magenta_paint_bow.png": 63544,
      "./magenta_paint_bow_charging_2.png": 63553,
      "./magenta_paint_bow_charging_3.png": 63561,
      "./magenta_paint_bow_charging_4.png": 63567,
      "./magenta_paintball.png": 63572,
      "./magenta_paintball_gun.png": 63575,
      "./magenta_popup_tower.png": 63582,
      "./magenta_strongbed.png": 63584,
      "./magma_golem_spawn_orb.png": 63590,
      "./magma_golem_spawner_block_icon.png": 63599,
      "./magma_sardinella.png": 63604,
      "./magma_trout.png": 63609,
      "./magmasteel.png": 63615,
      "./magmasteel_armour_2.png": 63618,
      "./magmasteel_axe.png": 63624,
      "./magmasteel_blade.png": 63630,
      "./magmasteel_boomerang.png": 63633,
      "./magmasteel_boots.png": 63641,
      "./magmasteel_bow.png": 63643,
      "./magmasteel_bow_charging_2.png": 63648,
      "./magmasteel_bow_charging_3.png": 63652,
      "./magmasteel_bow_charging_4.png": 63654,
      "./magmasteel_chestplate.png": 63661,
      "./magmasteel_club.png": 63668,
      "./magmasteel_crossbow.png": 63674,
      "./magmasteel_crossbow_charged.png": 63683,
      "./magmasteel_crossbow_charging_2.png": 63691,
      "./magmasteel_crossbow_charging_3.png": 63696,
      "./magmasteel_crossbow_charging_4.png": 63701,
      "./magmasteel_dagger.png": 63703,
      "./magmasteel_fragment.png": 63706,
      "./magmasteel_gauntlets.png": 63710,
      "./magmasteel_guard.png": 63718,
      "./magmasteel_handle.png": 63726,
      "./magmasteel_helmet.png": 63732,
      "./magmasteel_hoe.png": 63740,
      "./magmasteel_leggings.png": 63742,
      "./magmasteel_mace.png": 63751,
      "./magmasteel_pickaxe.png": 63755,
      "./magmasteel_shovel.png": 63757,
      "./magmasteel_spear.png": 63760,
      "./magmasteel_sword.png": 63762,
      "./magmasteel_whip.png": 63770,
      "./magmaward_fuel.png": 63779,
      "./mangler_catfish.png": 63782,
      "./mango.png": 63784,
      "./mango_door.png": 63792,
      "./mango_fence.png": 63798,
      "./mango_fence_gate.png": 63804,
      "./mango_item_pedestal.png": 63808,
      "./mango_sapling.png": 63812,
      "./mango_trapdoor.png": 63821,
      "./mangrove_herring.png": 63826,
      "./maple_door.png": 63832,
      "./maple_fence.png": 63840,
      "./maple_fence_gate.png": 63842,
      "./maple_planks_bridge.png": 63851,
      "./maple_sapling.png": 63853,
      "./maple_trapdoor.png": 63861,
      "./marbled_moray_cod.png": 63865,
      "./master_rod.png": 63874,
      "./meaty_bone.png": 63878,
      "./medkit.png": 63885,
      "./melon_seeds.png": 63891,
      "./melon_slice.png": 63896,
      "./merger_pipe.png": 63899,
      "./messy_stone_bridge.png": 63901,
      "./military_armour_2.png": 63907,
      "./military_boots.png": 63909,
      "./military_chestplate.png": 63912,
      "./military_gauntlets.png": 63915,
      "./military_helmet.png": 63924,
      "./military_leggings.png": 63933,
      "./milk_arrow.png": 63940,
      "./milk_potion.png": 63942,
      "./mining_grenade.png": 63949,
      "./mining_helmet.png": 63952,
      "./mining_yield_arrow.png": 63956,
      "./mining_yield_potion.png": 63964,
      "./mireback_carp.png": 63972,
      "./mob_cage.png": 63974,
      "./mob_cage_filled.png": 63982,
      "./mob_capsule.png": 63988,
      "./mob_capsule_filled.png": 63991,
      "./mob_catcher.png": 63997,
      "./molten_cog.png": 64001,
      "./molten_lotella_cod.png": 64007,
      "./molten_magma_rod.png": 64012,
      "./monster_truck.png": 64021,
      "./moonfish.png": 64029,
      "./moonlit_boomerang_fish.png": 64031,
      "./moonstone.png": 64036,
      "./moonstone_axe.png": 64045,
      "./moonstone_blade.png": 64050,
      "./moonstone_boomerang.png": 64052,
      "./moonstone_club.png": 64055,
      "./moonstone_dagger.png": 64059,
      "./moonstone_dust.png": 64068,
      "./moonstone_fragment.png": 64072,
      "./moonstone_goofy_golem_spawn_orb.png": 64079,
      "./moonstone_goofy_golem_spawner_block_icon.png": 64081,
      "./moonstone_guard.png": 64088,
      "./moonstone_guardian_spawn_orb.png": 64092,
      "./moonstone_guardian_spawner_block_icon.png": 64095,
      "./moonstone_handle.png": 64100,
      "./moonstone_mace.png": 64103,
      "./moonstone_orb.png": 64105,
      "./moonstone_pickaxe.png": 64108,
      "./moonstone_pupfish.png": 64110,
      "./moonstone_remote.png": 64119,
      "./moonstone_remote_explosive.png": 64121,
      "./moonstone_spear.png": 64129,
      "./moonstone_sword.png": 64131,
      "./moonstone_trophy.png": 64134,
      "./moonstone_whip.png": 64140,
      "./mossback_arapaima.png": 64148,
      "./motor.png": 64150,
      "./motorcycle.png": 64153,
      "./mudbelly_tilapia.png": 64158,
      "./mudline_perch.png": 64167,
      "./murk_stingray.png": 64175,
      "./murkborne_ray.png": 64180,
      "./muscle_car.png": 64184,
      "./mushroom_soup.png": 64188,
      "./mythic_rod.png": 64193,
      "./name_tag.png": 64198,
      "./needlefish.png": 64206,
      "./net.png": 64208,
      "./netherite_hoe.png": 64211,
      "./night_vision_soup.png": 64219,
      "./nomai_moray.png": 64222,
      "./northern_wolffish.png": 64227,
      "./noticeboard.png": 64236,
      "./noticeboard_standing.png": 64240,
      "./noticeboard_standing_bottom.png": 64244,
      "./noticeboard_standing_bottom_left.png": 64247,
      "./noticeboard_standing_bottom_right.png": 64254,
      "./noticeboard_standing_left.png": 64262,
      "./noticeboard_standing_leg.png": 64266,
      "./noticeboard_standing_right.png": 64273,
      "./noticeboard_standing_top.png": 64276,
      "./noticeboard_standing_top_left.png": 64280,
      "./noticeboard_standing_top_right.png": 64289,
      "./noticeboard_wall.png": 64295,
      "./noticeboard_wall_bottom.png": 64304,
      "./noticeboard_wall_bottom_left.png": 64306,
      "./noticeboard_wall_bottom_right.png": 64308,
      "./noticeboard_wall_left.png": 64311,
      "./noticeboard_wall_right.png": 64316,
      "./noticeboard_wall_top.png": 64322,
      "./noticeboard_wall_top_left.png": 64328,
      "./noticeboard_wall_top_right.png": 64332,
      "./nova_armour_2.png": 64335,
      "./nova_blade.png": 64343,
      "./nova_boots.png": 64352,
      "./nova_chestplate.png": 64358,
      "./nova_gauntlets.png": 64365,
      "./nova_helmet.png": 64369,
      "./nova_jet_armour_2.png": 64373,
      "./nova_jetpack.png": 64380,
      "./nova_leggings.png": 64382,
      "./nova_matter.png": 64387,
      "./nova_multitool.png": 64394,
      "./nova_trophy.png": 64397,
      "./nova_upgrade.png": 64402,
      "./nova_wrench.png": 64404,
      "./oak_boat.png": 64410,
      "./oarfish.png": 64415,
      "./oats.png": 64422,
      "./obsidian_boat.png": 64428,
      "./obsidian_rod.png": 64435,
      "./off_roader.png": 64441,
      "./omelette.png": 64444,
      "./onion.png": 64451,
      "./orange_balloon.png": 64459,
      "./orange_bed.png": 64461,
      "./orange_directional_arrow.png": 64464,
      "./orange_heavy_paintball_gun.png": 64472,
      "./orange_kart.png": 64481,
      "./orange_paint_bow.png": 64489,
      "./orange_paint_bow_charging_2.png": 64496,
      "./orange_paint_bow_charging_3.png": 64499,
      "./orange_paint_bow_charging_4.png": 64506,
      "./orange_paintball.png": 64508,
      "./orange_paintball_gun.png": 64514,
      "./orange_popup_tower.png": 64517,
      "./orange_strongbed.png": 64520,
      "./orange_tulip.png": 64524,
      "./ore_lens.png": 64527,
      "./oxeye_daisy.png": 64533,
      "./paleice_rockcod.png": 64537,
      "./palm_door.png": 64540,
      "./palm_fence.png": 64549,
      "./palm_fence_gate.png": 64557,
      "./palm_item_pedestal.png": 64563,
      "./palm_sapling.png": 64569,
      "./palm_trapdoor.png": 64574,
      "./parsnip_plant_stage0.png": 64579,
      "./parsnip_plant_stage1.png": 64587,
      "./parsnip_plant_stage2.png": 64594,
      "./pear.png": 64601,
      "./pear_door.png": 64608,
      "./pear_fence.png": 64610,
      "./pear_fence_gate.png": 64614,
      "./pear_item_pedestal.png": 64617,
      "./pear_sapling.png": 64621,
      "./pear_trapdoor.png": 64628,
      "./pearlescent_moonfish.png": 64633,
      "./pebble.png": 64641,
      "./permafrost_halibut.png": 64648,
      "./pig_painting.png": 64654,
      "./pig_spawn_orb.png": 64661,
      "./pig_spawner_block_icon.png": 64670,
      "./pine_door.png": 64674,
      "./pine_fence.png": 64683,
      "./pine_fence_gate.png": 64692,
      "./pine_fern.png": 64701,
      "./pine_grass.png": 64710,
      "./pine_item_pedestal.png": 64715,
      "./pine_sapling.png": 64718,
      "./pine_trapdoor.png": 64726,
      "./pink_balloon.png": 64728,
      "./pink_bed.png": 64734,
      "./pink_directional_arrow.png": 64738,
      "./pink_heavy_paintball_gun.png": 64745,
      "./pink_kart.png": 64752,
      "./pink_paint_bow.png": 64760,
      "./pink_paint_bow_charging_2.png": 64769,
      "./pink_paint_bow_charging_3.png": 64778,
      "./pink_paint_bow_charging_4.png": 64781,
      "./pink_paintball.png": 64783,
      "./pink_paintball_gun.png": 64792,
      "./pink_popup_tower.png": 64794,
      "./pink_strongbed.png": 64800,
      "./pink_tulip.png": 64803,
      "./pipe.png": 64812,
      "./pithead.png": 64814,
      "./placeholder.png": 64822,
      "./plum.png": 64827,
      "./plum_door.png": 64829,
      "./plum_fence.png": 64836,
      "./plum_fence_gate.png": 64845,
      "./plum_item_pedestal.png": 64851,
      "./plum_sapling.png": 64855,
      "./plum_trapdoor.png": 64858,
      "./plutonium_pellet.png": 64867,
      "./pocket_terminal.png": 64872,
      "./poison.png": 64874,
      "./poison_arrow.png": 64876,
      "./polarflash_electron.png": 64881,
      "./police_car.png": 64888,
      "./poop.png": 64895,
      "./poppy.png": 64898,
      "./porridge.png": 64900,
      "./potato_plant_stage0.png": 64902,
      "./potato_plant_stage1.png": 64905,
      "./potato_plant_stage2.png": 64909,
      "./potato_seeds.png": 64913,
      "./potion.png": 64921,
      "./potion_table.png": 64925,
      "./power_coupler.png": 64933,
      "./pull_charm.png": 64937,
      "./pumpkin_pie.png": 64940,
      "./pumpkin_seeds.png": 64945,
      "./purple_balloon.png": 64949,
      "./purple_bed.png": 64951,
      "./purple_directional_arrow.png": 64953,
      "./purple_heavy_paintball_gun.png": 64956,
      "./purple_kart.png": 64959,
      "./purple_paint_bow.png": 64961,
      "./purple_paint_bow_charging_2.png": 64970,
      "./purple_paint_bow_charging_3.png": 64977,
      "./purple_paint_bow_charging_4.png": 64981,
      "./purple_paintball.png": 64984,
      "./purple_paintball_gun.png": 64988,
      "./purple_popup_tower.png": 64997,
      "./purple_strongbed.png": 65005,
      "./pyroclast_eel.png": 65013,
      "./pyroscale_grouper.png": 65022,
      "./radiant_spark.png": 65026,
      "./rainbow_guppy.png": 65035,
      "./raw_beef.png": 65040,
      "./raw_copper.png": 65043,
      "./raw_gold.png": 65046,
      "./raw_iron.png": 65051,
      "./raw_mutton.png": 65058,
      "./raw_porkchop.png": 65062,
      "./raw_potato.png": 65071,
      "./raw_uranium.png": 65078,
      "./raw_venison.png": 65083,
      "./raw_voltite.png": 65092,
      "./reactor_blueprint.png": 65098,
      "./recall_beacon.png": 65104,
      "./red_balloon.png": 65107,
      "./red_bed.png": 65112,
      "./red_cabbage.png": 65120,
      "./red_cabbage_stage0.png": 65122,
      "./red_cabbage_stage1.png": 65130,
      "./red_cabbage_stage2.png": 65138,
      "./red_directional_arrow.png": 65147,
      "./red_heavy_paintball_gun.png": 65156,
      "./red_kart.png": 65160,
      "./red_mushroom.png": 65165,
      "./red_paint_bow.png": 65168,
      "./red_paint_bow_charging_2.png": 65171,
      "./red_paint_bow_charging_3.png": 65173,
      "./red_paint_bow_charging_4.png": 65175,
      "./red_paintball.png": 65183,
      "./red_paintball_gun.png": 65186,
      "./red_popup_tower.png": 65191,
      "./red_present.png": 65197,
      "./red_pyreside.png": 65201,
      "./red_snapper.png": 65206,
      "./red_strongbed.png": 65212,
      "./red_tulip.png": 65221,
      "./reedglass_minnow.png": 65226,
      "./reef_sardine.png": 65234,
      "./regen_arrow.png": 65240,
      "./regen_potion.png": 65246,
      "./reinforced_ball.png": 65251,
      "./reinforced_pebble.png": 65257,
      "./relay_coil.png": 65260,
      "./rice.png": 65265,
      "./rice_seeds.png": 65267,
      "./rimesnouted_lancetfish.png": 65274,
      "./roast_dinner.png": 65279,
      "./rocket.png": 65286,
      "./root_flounder.png": 65292,
      "./root_perch.png": 65299,
      "./rotslab_eel.png": 65303,
      "./rotten_brain.png": 65311,
      "./rotten_flesh.png": 65313,
      "./rpg.png": 65318,
      "./rubellite.png": 65326,
      "./rubellite_armour_2.png": 65331,
      "./rubellite_axe.png": 65334,
      "./rubellite_boomerang.png": 65336,
      "./rubellite_boots.png": 65344,
      "./rubellite_bow.png": 65353,
      "./rubellite_bow_charging_2.png": 65355,
      "./rubellite_bow_charging_3.png": 65357,
      "./rubellite_bow_charging_4.png": 65365,
      "./rubellite_chestplate.png": 65369,
      "./rubellite_club.png": 65371,
      "./rubellite_crossbow.png": 65375,
      "./rubellite_crossbow_charged.png": 65377,
      "./rubellite_crossbow_charging_2.png": 65385,
      "./rubellite_crossbow_charging_3.png": 65391,
      "./rubellite_crossbow_charging_4.png": 65395,
      "./rubellite_dagger.png": 65398,
      "./rubellite_fragment.png": 65400,
      "./rubellite_gauntlets.png": 65404,
      "./rubellite_helmet.png": 65410,
      "./rubellite_hoe.png": 65417,
      "./rubellite_leggings.png": 65426,
      "./rubellite_mace.png": 65429,
      "./rubellite_pickaxe.png": 65437,
      "./rubellite_shovel.png": 65439,
      "./rubellite_spear.png": 65441,
      "./rubellite_sword.png": 65447,
      "./rubellite_whip.png": 65450,
      "./rust_scad.png": 65458,
      "./rusty_rod.png": 65461,
      "./saddle.png": 65468,
      "./salad.png": 65474,
      "./salvaging_table.png": 65479,
      "./sandbelly_piranha.png": 65486,
      "./sanguine_armour_2.png": 65493,
      "./sanguine_blade.png": 65499,
      "./sanguine_boots.png": 65508,
      "./sanguine_bow.png": 65514,
      "./sanguine_bow_charging_2.png": 65519,
      "./sanguine_bow_charging_3.png": 65521,
      "./sanguine_bow_charging_4.png": 65525,
      "./sanguine_chestplate.png": 65528,
      "./sanguine_club.png": 65537,
      "./sanguine_crossbow.png": 65539,
      "./sanguine_crossbow_charged.png": 65548,
      "./sanguine_crossbow_charging_2.png": 65552,
      "./sanguine_crossbow_charging_3.png": 65554,
      "./sanguine_crossbow_charging_4.png": 65561,
      "./sanguine_dagger.png": 65567,
      "./sanguine_gauntlets.png": 65570,
      "./sanguine_guard.png": 65579,
      "./sanguine_handle.png": 65581,
      "./sanguine_helmet.png": 65589,
      "./sanguine_leggings.png": 65592,
      "./sanguine_mace.png": 65601,
      "./sanguine_shard.png": 65603,
      "./sanguine_spear.png": 65611,
      "./sanguine_staff.png": 65618,
      "./sanguine_sword.png": 65621,
      "./sanguine_whip.png": 65624,
      "./scorched_sunfish.png": 65626,
      "./scored_dace.png": 65632,
      "./seahorse.png": 65640,
      "./serpentite.png": 65644,
      "./serpentite_armour_2.png": 65653,
      "./serpentite_axe.png": 65662,
      "./serpentite_boomerang.png": 65671,
      "./serpentite_boots.png": 65679,
      "./serpentite_bow.png": 65686,
      "./serpentite_bow_charging_2.png": 65690,
      "./serpentite_bow_charging_3.png": 65695,
      "./serpentite_bow_charging_4.png": 65700,
      "./serpentite_chestplate.png": 65709,
      "./serpentite_club.png": 65715,
      "./serpentite_crossbow.png": 65719,
      "./serpentite_crossbow_charged.png": 65721,
      "./serpentite_crossbow_charging_2.png": 65724,
      "./serpentite_crossbow_charging_3.png": 65732,
      "./serpentite_crossbow_charging_4.png": 65735,
      "./serpentite_dagger.png": 65741,
      "./serpentite_fragment.png": 65749,
      "./serpentite_gauntlets.png": 65753,
      "./serpentite_helmet.png": 65762,
      "./serpentite_hoe.png": 65771,
      "./serpentite_leggings.png": 65775,
      "./serpentite_mace.png": 65784,
      "./serpentite_pickaxe.png": 65786,
      "./serpentite_shovel.png": 65789,
      "./serpentite_spear.png": 65791,
      "./serpentite_sword.png": 65797,
      "./serpentite_whip.png": 65804,
      "./shadeback_ray.png": 65807,
      "./shadow_rose.png": 65814,
      "./shears.png": 65816,
      "./sheep_painting.png": 65823,
      "./sheep_spawn_orb.png": 65828,
      "./sheep_spawner_block_icon.png": 65833,
      "./sheeps_milk.png": 65835,
      "./shield_arrow.png": 65844,
      "./shield_potion.png": 65847,
      "./showcase.png": 65850,
      "./siege_core.png": 65855,
      "./silver_dragonfish.png": 65861,
      "./sky_pack.png": 65869,
      "./slime_spawn_orb.png": 65874,
      "./slime_spawner_block_icon.png": 65881,
      "./slime_trail.png": 65886,
      "./slowness_arrow.png": 65888,
      "./slowness_potion.png": 65896,
      "./small_cactus.png": 65903,
      "./small_pod_black_icon.png": 65911,
      "./small_pod_blue_icon.png": 65918,
      "./small_pod_brown_icon.png": 65923,
      "./small_pod_cyan_icon.png": 65930,
      "./small_pod_gray_icon.png": 65936,
      "./small_pod_green_icon.png": 65938,
      "./small_pod_light_blue_icon.png": 65943,
      "./small_pod_light_gray_icon.png": 65951,
      "./small_pod_lime_icon.png": 65953,
      "./small_pod_magenta_icon.png": 65956,
      "./small_pod_orange_icon.png": 65962,
      "./small_pod_pink_icon.png": 65967,
      "./small_pod_purple_icon.png": 65973,
      "./small_pod_red_icon.png": 65980,
      "./small_pod_white_icon.png": 65986,
      "./small_pod_yellow_icon.png": 65992,
      "./smoke_grenade.png": 65998,
      "./snakehead.png": 66002,
      "./snow_haddock.png": 66004,
      "./snowball.png": 66008,
      "./snowdash.png": 66012,
      "./solar_panel.png": 66017,
      "./spectral_armour_2.png": 66024,
      "./spectral_boots.png": 66028,
      "./spectral_bow.png": 66037,
      "./spectral_bow_charging_2.png": 66046,
      "./spectral_bow_charging_3.png": 66048,
      "./spectral_bow_charging_4.png": 66053,
      "./spectral_chestplate.png": 66062,
      "./spectral_club.png": 66066,
      "./spectral_crossbow.png": 66073,
      "./spectral_crossbow_charged.png": 66081,
      "./spectral_crossbow_charging_2.png": 66087,
      "./spectral_crossbow_charging_3.png": 66094,
      "./spectral_crossbow_charging_4.png": 66099,
      "./spectral_dagger.png": 66106,
      "./spectral_door.png": 66112,
      "./spectral_fence.png": 66114,
      "./spectral_fence_gate.png": 66118,
      "./spectral_gauntlets.png": 66127,
      "./spectral_grass.png": 66131,
      "./spectral_helmet.png": 66134,
      "./spectral_item_pedestal.png": 66142,
      "./spectral_leggings.png": 66151,
      "./spectral_mace.png": 66153,
      "./spectral_sapling.png": 66160,
      "./spectral_shard.png": 66165,
      "./spectral_spear.png": 66172,
      "./spectral_staff.png": 66181,
      "./spectral_sword.png": 66187,
      "./spectral_trapdoor.png": 66191,
      "./spectral_whip.png": 66198,
      "./speed_arrow.png": 66200,
      "./speed_potion.png": 66202,
      "./speed_rod.png": 66210,
      "./speedboat.png": 66215,
      "./spent_pellet.png": 66221,
      "./spiked_boots.png": 66224,
      "./spikes_diamond.png": 66227,
      "./spikes_gold.png": 66234,
      "./spikes_iron.png": 66238,
      "./spikes_kill.png": 66242,
      "./spikes_stone.png": 66251,
      "./spikes_wood.png": 66254,
      "./spined_stickleback.png": 66262,
      "./spirit_bear_spawn_orb.png": 66265,
      "./spirit_bear_spawner_block_icon.png": 66270,
      "./spirit_golem_spawn_orb.png": 66272,
      "./spirit_golem_spawner_block_icon.png": 66277,
      "./spirit_gorilla_spawn_orb.png": 66281,
      "./spirit_gorilla_spawner_block_icon.png": 66286,
      "./spirit_saddle.png": 66292,
      "./spirit_stag_spawn_orb.png": 66295,
      "./spirit_stag_spawner_block_icon.png": 66299,
      "./spirit_wolf_spawn_orb.png": 66308,
      "./spirit_wolf_spawner_block_icon.png": 66313,
      "./splash_aura_xp_potion.png": 66317,
      "./splash_brain_rot_potion.png": 66325,
      "./splash_defense_potion.png": 66329,
      "./splash_double_jump_potion.png": 66333,
      "./splash_haste_potion.png": 66340,
      "./splash_heal_potion.png": 66344,
      "./splash_heat_resistance_potion.png": 66351,
      "./splash_instant_damage_potion.png": 66353,
      "./splash_invisibility_potion.png": 66361,
      "./splash_jump_potion.png": 66365,
      "./splash_knockback_potion.png": 66371,
      "./splash_milk_potion.png": 66377,
      "./splash_mining_yield_potion.png": 66385,
      "./splash_poison.png": 66394,
      "./splash_regen_potion.png": 66401,
      "./splash_shield_potion.png": 66404,
      "./splash_slowness_potion.png": 66413,
      "./splash_speed_potion.png": 66415,
      "./splash_strength_potion.png": 66418,
      "./splash_weakness_potion.png": 66426,
      "./splash_x_ray_vision_potion.png": 66429,
      "./splitter_pipe.png": 66438,
      "./stag_spawn_orb.png": 66444,
      "./stag_spawner_block_icon.png": 66449,
      "./stalker_spawn_orb.png": 66456,
      "./stalker_spawner_block_icon.png": 66461,
      "./star_alloy.png": 66464,
      "./starbore_drill.png": 66469,
      "./steak.png": 66477,
      "./steel_bar.png": 66485,
      "./stick.png": 66492,
      "./still_lava_bucket.png": 66496,
      "./still_water_bucket.png": 66498,
      "./stone_axe.png": 66506,
      "./stone_blade.png": 66509,
      "./stone_boomerang.png": 66516,
      "./stone_bow.png": 66525,
      "./stone_bow_charging_2.png": 66528,
      "./stone_bow_charging_3.png": 66530,
      "./stone_bow_charging_4.png": 66538,
      "./stone_club.png": 66544,
      "./stone_crossbow.png": 66552,
      "./stone_crossbow_charged.png": 66554,
      "./stone_crossbow_charging_2.png": 66560,
      "./stone_crossbow_charging_3.png": 66567,
      "./stone_crossbow_charging_4.png": 66573,
      "./stone_dagger.png": 66577,
      "./stone_enchanting_table.png": 66583,
      "./stone_grouper.png": 66587,
      "./stone_guard.png": 66591,
      "./stone_handle.png": 66599,
      "./stone_hoe.png": 66601,
      "./stone_key.png": 66609,
      "./stone_mace.png": 66615,
      "./stone_pickaxe.png": 66624,
      "./stone_shovel.png": 66626,
      "./stone_spear.png": 66635,
      "./stone_sword.png": 66637,
      "./stone_trophy.png": 66645,
      "./stone_whip.png": 66654,
      "./strawberry_bush_stage0.png": 66656,
      "./strawberry_bush_stage1.png": 66660,
      "./strawberry_bush_stage2.png": 66664,
      "./strength_arrow.png": 66671,
      "./strength_potion.png": 66677,
      "./string.png": 66681,
      "./strongfish_green.png": 66686,
      "./strongfish_moon.png": 66689,
      "./strongfish_red.png": 66695,
      "./stuffed_pepper.png": 66701,
      "./sturdy_rod.png": 66706,
      "./sugar_cane_plant_stage0.png": 66709,
      "./sugar_cane_plant_stage1.png": 66714,
      "./sugar_cane_plant_stage2.png": 66723,
      "./sugar_cane_plant_stage2_top.png": 66732,
      "./sumpback_carp.png": 66738,
      "./sunset_minnow.png": 66741,
      "./super_rpg.png": 66746,
      "./sushi.png": 66754,
      "./swap_orb.png": 66756,
      "./tall_grass_bottom.png": 66762,
      "./tall_grass_top.png": 66766,
      "./tallgrass.png": 66768,
      "./tangle_resistant_rod.png": 66770,
      "./tarpon.png": 66774,
      "./teleport_heart.png": 66778,
      "./teleportation_potion.png": 66784,
      "./threadfin_bream.png": 66790,
      "./tiki_terror_spawn_orb.png": 66796,
      "./tiki_terror_spawner_block_icon.png": 66798,
      "./timed_spike_bomb.png": 66806,
      "./timed_spike_bomb_charging_2.png": 66808,
      "./timed_spike_bomb_charging_3.png": 66817,
      "./timed_spike_bomb_charging_4.png": 66823,
      "./tomato.png": 66826,
      "./tomato_plant_stage0.png": 66832,
      "./tomato_plant_stage1.png": 66839,
      "./tomato_plant_stage2.png": 66842,
      "./tomato_plant_stage2_top.png": 66851,
      "./torch.png": 66859,
      "./torch_black.png": 66866,
      "./torch_blue.png": 66873,
      "./torch_brown.png": 66882,
      "./torch_cyan.png": 66888,
      "./torch_gray.png": 66893,
      "./torch_green.png": 66901,
      "./torch_light_blue.png": 66907,
      "./torch_light_gray.png": 66910,
      "./torch_lime.png": 66912,
      "./torch_magenta.png": 66920,
      "./torch_orange.png": 66922,
      "./torch_pink.png": 66931,
      "./torch_purple.png": 66939,
      "./torch_red.png": 66946,
      "./torch_white.png": 66954,
      "./torch_yellow.png": 66960,
      "./toxin_ball.png": 66964,
      "./tri_pointed_needlefish.png": 66967,
      "./truck.png": 66976,
      "./truffle.png": 66985,
      "./truffle_oil.png": 66987,
      "./unlucky_bomb.png": 66994,
      "./updraft.png": 67003,
      "./uranium_grit.png": 67008,
      "./uranium_pellet.png": 67012,
      "./veg_soup.png": 67015,
      "./vein_breaker.png": 67021,
      "./vending_machine.png": 67024,
      "./vine.png": 67033,
      "./vine_coloured.png": 67036,
      "./void_net.png": 67038,
      "./volcanic_catfish.png": 67045,
      "./volcanic_semperi.png": 67049,
      "./voltite_cell.png": 67053,
      "./voltite_dust.png": 67059,
      "./voltplate_armour_2.png": 67062,
      "./voltplate_boots.png": 67070,
      "./voltplate_chestplate.png": 67079,
      "./voltplate_gauntlets.png": 67088,
      "./voltplate_helmet.png": 67096,
      "./voltplate_leggings.png": 67103,
      "./warped_trapdoor.png": 67111,
      "./water_bottle.png": 67119,
      "./water_bucket.png": 67122,
      "./watermelon_seeds.png": 67130,
      "./watermelon_slice.png": 67138,
      "./weakness_arrow.png": 67144,
      "./weakness_potion.png": 67146,
      "./wheat.png": 67152,
      "./wheat_seeds.png": 67155,
      "./wheatfish.png": 67161,
      "./wheel.png": 67165,
      "./white_balloon.png": 67167,
      "./white_bed.png": 67174,
      "./white_directional_arrow.png": 67177,
      "./white_heavy_paintball_gun.png": 67183,
      "./white_kart.png": 67192,
      "./white_paint_bow.png": 67196,
      "./white_paint_bow_charging_2.png": 67203,
      "./white_paint_bow_charging_3.png": 67206,
      "./white_paint_bow_charging_4.png": 67211,
      "./white_paintball.png": 67218,
      "./white_paintball_gun.png": 67223,
      "./white_popup_tower.png": 67231,
      "./white_strongbed.png": 67237,
      "./white_tulip.png": 67244,
      "./wildcat_painting.png": 67248,
      "./wildcat_spawn_orb.png": 67256,
      "./wildcat_spawner_block_icon.png": 67264,
      "./wire.png": 67269,
      "./wireless_terminal.png": 67273,
      "./wolf_painting.png": 67277,
      "./wolf_spawn_orb.png": 67280,
      "./wolf_spawner_block_icon.png": 67285,
      "./wood_armour_2.png": 67292,
      "./wood_blade.png": 67298,
      "./wood_boomerang.png": 67306,
      "./wood_boots.png": 67315,
      "./wood_bow.png": 67318,
      "./wood_bow_charging_2.png": 67321,
      "./wood_bow_charging_3.png": 67325,
      "./wood_bow_charging_4.png": 67334,
      "./wood_chestplate.png": 67342,
      "./wood_club.png": 67349,
      "./wood_crossbow.png": 67354,
      "./wood_crossbow_charged.png": 67360,
      "./wood_crossbow_charging_2.png": 67368,
      "./wood_crossbow_charging_3.png": 67371,
      "./wood_crossbow_charging_4.png": 67377,
      "./wood_dagger.png": 67384,
      "./wood_enchanting_table.png": 67387,
      "./wood_gauntlets.png": 67395,
      "./wood_guard.png": 67400,
      "./wood_handle.png": 67407,
      "./wood_helmet.png": 67413,
      "./wood_leggings.png": 67421,
      "./wood_mace.png": 67429,
      "./wood_spear.png": 67434,
      "./wood_trophy.png": 67438,
      "./wood_whip.png": 67440,
      "./wooden_axe.png": 67446,
      "./wooden_hoe.png": 67450,
      "./wooden_key.png": 67457,
      "./wooden_pickaxe.png": 67461,
      "./wooden_shovel.png": 67470,
      "./wooden_sword.png": 67473,
      "./workbench.png": 67476,
      "./worldbuilder_wand.png": 67479,
      "./wrench.png": 67483,
      "./x_ray_vision_arrow.png": 67490,
      "./x_ray_vision_potion.png": 67498,
      "./yellow_balloon.png": 67504,
      "./yellow_bed.png": 67508,
      "./yellow_directional_arrow.png": 67517,
      "./yellow_heavy_paintball_gun.png": 67523,
      "./yellow_kart.png": 67525,
      "./yellow_paint_bow.png": 67534,
      "./yellow_paint_bow_charging_2.png": 67538,
      "./yellow_paint_bow_charging_3.png": 67543,
      "./yellow_paint_bow_charging_4.png": 67550,
      "./yellow_paintball.png": 67554,
      "./yellow_paintball_gun.png": 67563,
      "./yellow_popup_tower.png": 67566,
      "./yellow_present.png": 67571,
      "./yellow_strongbed.png": 67573,
      "./yoghurt_pot.png": 67580
    };

    function Px(xx) {
      var px = Ux(xx);
      return gx(px)
    }

    function Ux(xx) {
      if (!gx.o(Zx, xx)) {
        var px = new Error("Cannot find module '" + xx + "'");
        throw px.code = "MODULE_NOT_FOUND", px
      }
      return Zx[xx]
    }
    Px.keys = function() {
      return Object.keys(Zx)
    }, Px.resolve = Ux, xx.exports = Px, Px.id = 58088
  },
  58095: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/67.62839e273a0fc3a86f63.png"
  },
  58100: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/67_projectile_base.201c2d8b5b2d32289d80.png"
  },
  58102: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/67_projectile_boosted.7d8fc377ab3a4a287960.png"
  },
  58108: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/AK-47.27c9881e31ad3fd0f09d.png"
  },
  58113: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/AWP.65002f3eed059eb5130c.png"
  },
  58120: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Block-19.fcde956ee0399391254f.png"
  },
  58126: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/DMR.bfbde1e9ec566324b991.png"
  },
  58132: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Deagle.60693f793892e8d23eac.png"
  },
  58139: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Double-barreled.332ea55ee72062150d29.png"
  },
  58147: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/FMR.bce4346f08189d4ad111.png"
  },
  58156: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/GPMG.b8a1a52019ec26729056.png"
  },
  58163: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/M16.24940f6ab1842ad4d034.png"
  },
  58167: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/M1911.c41cb2ee638283dd565b.png"
  },
  58170: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/MP40.725f6455c4675b73c26d.png"
  },
  58172: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Mini Izu.c4e3cf1c83bce9e7a9ad.png"
  },
  58181: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Minigun.41f9b10fa7e75d845aec.png"
  },
  58187: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/SKAR.005f47e9d4ecd4815dbd.png"
  },
  58189: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Striker-12.0eb1fde4042128062403.png"
  },
  58196: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/TAR-21.0632ac49a8c6f03795e0.png"
  },
  58202: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/VSR.e8cbb051f9152883d2f4.png"
  },
  58209: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/abyss_carp.b93187dd5d21e3640f7e.png"
  },
  58217: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/acorn.bbb456e3efe32d4adde8.png"
  },
  58220: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/acorn_jelly.a2ca9a5203b330f01a84.png"
  },
  58226: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/active_radar.0a1766a59f22f388d74b.png"
  },
  58232: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/advanced_coupler.981ccdef5f708c7c93e0.png"
  },
  58240: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aether_minnow.caaea0fe967c6db076fe.png"
  },
  58246: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/allium.f1d3e796bfcb373fe1b5.png"
  },
  58253: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/alpha_moon_strongfish.e83593b8707295ec4e48.png"
  },
  58260: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite.5ba52600581a348691d6.png"
  },
  58263: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_armour_2.0e47cecc1db6ef176712.png"
  },
  58266: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_axe.e773e62f59f49e35de61.png"
  },
  58269: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_boomerang.6f95686d5d0e668679f7.png"
  },
  58275: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_boots.6256b0e068aef38cfd3f.png"
  },
  58280: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_bow.50ec0b8fe85dbd9816a1.png"
  },
  58287: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_bow_charging_2.adc653dd96a39cb7c6c7.png"
  },
  58290: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_bow_charging_3.71358b7d3bbea9cc466d.png"
  },
  58294: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_bow_charging_4.a9ad5d71a3924af76897.png"
  },
  58298: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_chestplate.2d5738ca23dc7ebe4347.png"
  },
  58302: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_club.5c4728c817114ae61eab.png"
  },
  58310: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_crossbow.0e6d464e31fed81da7cc.png"
  },
  58313: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_crossbow_charged.a8c5b6fbd25aa3682832.png"
  },
  58318: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_crossbow_charging_2.ccc6fd26665c29cbf9ad.png"
  },
  58325: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_crossbow_charging_3.ee77d352da5ae801fe41.png"
  },
  58329: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_crossbow_charging_4.bd08f255a9cb37588555.png"
  },
  58338: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_dagger.9dfe00c4de3c44592666.png"
  },
  58340: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_fragment.5c003d9405ba7cb45634.png"
  },
  58345: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_gauntlets.3aee3a846a2e8118b4f9.png"
  },
  58354: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_helmet.a2635a1640dc3cb60cb9.png"
  },
  58359: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_hoe.27d751e64b5b641dd03a.png"
  },
  58361: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_leggings.3d53e6b70de9e088c6c7.png"
  },
  58370: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_mace.0f047161964042489f89.png"
  },
  58375: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_pickaxe.deb7543dcd9347cddeb6.png"
  },
  58377: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_shovel.5f470ae08098506d6a64.png"
  },
  58380: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_spear.98b74ed27d3917a3a0d3.png"
  },
  58383: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_sword.cc105503e5fbbeea43f8.png"
  },
  58388: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amethite_whip.6984edbba207d7a282df.png"
  },
  58396: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ammo.c6a8c60a869398c11bca.png"
  },
  58405: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/amphibious_buggy.dd0acaae0daac69f3d5c.png"
  },
  58407: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/apple.9363f9bedbe4d68a277a.png"
  },
  58411: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/arc_caster.e98c099c46e9014fc87c.png"
  },
  58419: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/armored_car.c3844bb5d461435b8c09.png"
  },
  58423: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/armoured_searobin.c1e264ea51c91fc9715c.png"
  },
  58426: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  58428: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/artisan_axe.54541da820b877a0b45a.png"
  },
  58430: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/artisan_bench.ac22bfdb3ea2760277c5.png"
  },
  58436: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/artisan_shears.81679bb498e80a380d5c.png"
  },
  58443: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ash_lionfish.fa9d5497f5cd3b4881be.png"
  },
  58447: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aspen_door.2fb487c2b53ddc652b14.png"
  },
  58456: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aspen_fence.b511700d79750ff47250.png"
  },
  58460: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aspen_fence_gate.46078b329955bea14e38.png"
  },
  58467: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aspen_item_pedestal.0222ae82b12f0a89b7ab.png"
  },
  58469: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aspen_sapling.906f0c9e09a403e3a2e2.png"
  },
  58476: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aspen_trapdoor.6d80b430f1ea4900ac7e.png"
  },
  58483: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_armour_2.2a9ba71797b4fecc7117.png"
  },
  58490: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_blade.b3a6b07e16ffd0c542d3.png"
  },
  58498: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_boots.dcee00449f739124e024.png"
  },
  58504: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_bow.c00df3b6fe51442fbb5c.png"
  },
  58507: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_bow_charging_2.3bbdf7947e080555484e.png"
  },
  58510: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_bow_charging_3.20aea1a7e3ed266aa59b.png"
  },
  58514: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_bow_charging_4.6f70b2179c751ab59410.png"
  },
  58521: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_chestplate.1fce9b027e87d3b74434.png"
  },
  58528: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_club.bb5410ece49bd44acc7f.png"
  },
  58535: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_crossbow.894ad757435c81442631.png"
  },
  58543: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_crossbow_charged.d30c175e14df0bcba40f.png"
  },
  58545: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_crossbow_charging_2.bcee533172cd10ba0cf8.png"
  },
  58551: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_crossbow_charging_3.2b649dea9ea2a1461ee7.png"
  },
  58555: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_crossbow_charging_4.727678ef4ed3ca7b9006.png"
  },
  58560: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_dagger.b15299bc6b27f0bcf0f7.png"
  },
  58567: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_gauntlets.5dfc1f1d3789fb009dfa.png"
  },
  58572: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_guard.9bfd31213dc957c5c06f.png"
  },
  58575: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_handle.b5aee0598a7042b3b405.png"
  },
  58577: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_helmet.84145fa970c33c85a659.png"
  },
  58581: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_leggings.e0a5e2c4a54f4edf52a8.png"
  },
  58585: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_mace.d8e231e41151f97a8488.png"
  },
  58592: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_shard.a44d59c7ec4302ac7068.png"
  },
  58600: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_spear.a407f6d9247f5fafd613.png"
  },
  58606: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_staff.c40c1d9c05ae0460503a.png"
  },
  58609: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_sword.e20dbd57eb90f5d46cb7.png"
  },
  58614: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/astral_whip.9f4462abda9ac2c75eca.png"
  },
  58621: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aura_xp_arrow.be64018a038a2f8d313f.png"
  },
  58630: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aura_xp_fragment.28ddaee308f28f2031eb.png"
  },
  58632: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aura_xp_orb.bd1466398b39720c7e72.png"
  },
  58636: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/aura_xp_potion.11186bace88936c68f99.png"
  },
  58638: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/auto_miner.4d25d823dfe7fb90e517.png"
  },
  58647: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/autominer_lunite.ceef5ac4dee892f9e0a8.png"
  },
  58652: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/autumn_fern.7add7b408d40f9b1198a.png"
  },
  58656: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/azure_bluet.3bb3fd07608ff837c974.png"
  },
  58659: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/baked_potato.3db7976b06657923183b.png"
  },
  58666: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ball.02fa601ffed71f1e133a.png"
  },
  58672: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bamboo_catfish.13139b1c89c37f2ffc7f.png"
  },
  58675: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banana.88b2d1063a1c204bc99e.png"
  },
  58683: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banana_seeds.06511961eb9bb212622f.png"
  },
  58691: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bandolier.72d57075f80a38ea53de.png"
  },
  58693: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_black.818736adadb49a716c11.png"
  },
  58701: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_blue.38c28dcca835541e6ab2.png"
  },
  58709: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_brown.3e62a10b43f0b5e5dd30.png"
  },
  58712: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_cyan.b04dcb2c2cd4c987f023.png"
  },
  58717: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_draugr.8fac0cc71ba6aaa3cdda.png"
  },
  58720: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_gray.fea3fbe6b5f41dcb5390.png"
  },
  58728: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_green.266be2fd89314d38e05a.png"
  },
  58730: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_light_blue.d7e8a246cd46a21a298c.png"
  },
  58739: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_light_gray.6b03fcb4b6678989eaef.png"
  },
  58742: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_lime.06850d7bf46b45280bcd.png"
  },
  58744: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_magenta.6ac6c30cbae08d482d6a.png"
  },
  58748: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_orange.d2ae112e8836a9164737.png"
  },
  58755: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_pink.e75e1acc1fccb1119678.png"
  },
  58761: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_purple.28d638b24a91a932b9ad.png"
  },
  58768: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_rainbow.9141c85ae0bbfe4bb701.png"
  },
  58776: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_red.3d9555b637b92c978255.png"
  },
  58785: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_skull.fc3206fb887990bd5c40.png"
  },
  58788: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_white.e21475c344b64a0d5c05.png"
  },
  58795: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/banner_yellow.7a03d4cc88250ac5a6a0.png"
  },
  58799: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/barefrost_toothfish.a28fded949da1a2bf965.png"
  },
  58802: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/barnaclejaw.c9fc7818e54ea5200344.png"
  },
  58811: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/basalt_pipefish.de323018a2b9465205b7.png"
  },
  58818: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bear_spawn_orb.ca7415cdacb8c04ec67c.png"
  },
  58821: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bear_spawner_block_icon.04c7f2cfb80d2a296d03.png"
  },
  58828: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/beef_stew.e1fc01d28b4ab20c0a2b.png"
  },
  58837: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/beetroot.e34f7ff6f89b872252fa.png"
  },
  58846: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/beetroot_plant_stage0.09f896ff24f3d5065580.png"
  },
  58855: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/beetroot_plant_stage1.996e6c6a559e3d4aa3d4.png"
  },
  58857: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/beetroot_plant_stage2.a3310b2faba622839bdc.png"
  },
  58861: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/beetroot_seeds.2c1c76d24d41a032f382.png"
  },
  58869: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/berry_bush_stage0.09ac0a367c3abb28554e.png"
  },
  58871: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bin.c268d2ca3458c5517287.png"
  },
  58877: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/biomass.c9c8ad48e8735528b26e.png"
  },
  58882: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_balloon.603c364c5460c1e96a5c.png"
  },
  58889: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_bed.14b22f160304fdbc01e1.png"
  },
  58897: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_directional_arrow.fa00ad9034d2d6087c04.png"
  },
  58906: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_heavy_paintball_gun.7be1c13ecd2f73e782e8.png"
  },
  58909: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_ice_rod.1dcb8aaba5cd5e036f6e.png"
  },
  58912: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_kart.2303d7b70af3d9d8fb0c.png"
  },
  58917: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_paint_bow.fe91e1981c4e207c414e.png"
  },
  58922: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_paint_bow_charging_2.a0533066f0a43a6e0f44.png"
  },
  58926: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_paint_bow_charging_3.2d69e787feed862ac0f1.png"
  },
  58928: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_paint_bow_charging_4.ed212034f7c399645656.png"
  },
  58933: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_paintball.bc1576091e419e16a1b3.png"
  },
  58941: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_paintball_gun.72c5ceae04b2af4c55ad.png"
  },
  58943: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_popup_tower.aafc41652c7c550a434a.png"
  },
  58947: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/black_strongbed.78efd458d8efd5fe99cb.png"
  },
  58950: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blackfin_icefish.010f00a4348e54818e2f.png"
  },
  58958: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blackfire_fuel_cell.c063f8056e27bf1ff31e.png"
  },
  58967: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blackwater_bream.064e3d8505fe7ec73cfc.png"
  },
  58975: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blackwater_leviathan.dc4090ffaebd4321da3d.png"
  },
  58984: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blinding_pebble.86cee57c917eca70fcba.png"
  },
  58992: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_balloon.d8f548006f80841d7a96.png"
  },
  58997: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_bed.f91f7c33731ed3502084.png"
  },
  59002: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_directional_arrow.80a3b7eca966fabdec22.png"
  },
  59009: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_heavy_paintball_gun.ea1de70de71617008269.png"
  },
  59014: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_kart.3064fe5a140a28822205.png"
  },
  59023: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_orchid.e4d9386ac9e9c6724c49.png"
  },
  59029: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_paint_bow.d9862158e571f13664a2.png"
  },
  59033: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_paint_bow_charging_2.6d1ee0288a0e80440a5b.png"
  },
  59042: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_paint_bow_charging_3.322fb113164909cd05cf.png"
  },
  59044: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_paint_bow_charging_4.5905bf9f777c4f594e55.png"
  },
  59051: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_paintball.07504e83e22ca56eb895.png"
  },
  59056: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_paintball_gun.8b74d5ce562f09014f05.png"
  },
  59063: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_popup_tower.642404e070e47250b940.png"
  },
  59068: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_present.d651e46a7de6f117d8f6.png"
  },
  59071: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blue_strongbed.213054597a1afbb1accf.png"
  },
  59073: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blueberry_bush_stage0.6150ed5821dd05c068b5.png"
  },
  59081: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blueberry_bush_stage1.ea38cb6de20731d224ac.png"
  },
  59089: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/blueberry_bush_stage2.bede54c3a1fb91a0288f.png"
  },
  59094: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/board.f4935d5547ca3446ad51.png"
  },
  59100: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bombfish.438c2fcc6d8f17e09398.png"
  },
  59105: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bone.ee5a2122e18829dc5666.png"
  },
  59109: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bone_antlers_icon.dfa9b50ae58cc3e57d24.png"
  },
  59111: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bone_meal.ca6a158893d10fb84d6e.png"
  },
  59119: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/boned_sturgeon.50a9ec756b418f9a2c69.png"
  },
  59128: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/book.317587fcbc685d4aa5f8.png"
  },
  59130: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/book_page.a29b16356371d81962cd.png"
  },
  59136: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/boomerang_fish.d3704541002f413da54a.png"
  },
  59141: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/boulder_bass.0464e6ce79fe1f1240d5.png"
  },
  59150: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bouncy_bomb.9e385954b719a85635a2.png"
  },
  59155: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bowl.ea4011a9cc3f34f5364f.png"
  },
  59162: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bowl_of_cranberries_1.4ff23dc0e40685088f3f.png"
  },
  59165: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bowl_of_cranberries_2.3f4bc103abad5713547b.png"
  },
  59174: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bowl_of_cranberries_3.c1a8f1e993c65039aeeb.png"
  },
  59181: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bowl_of_cranberries_4.a6202fe218d5acf10bd2.png"
  },
  59186: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bowl_of_rice.bb5f428344889383b231.png"
  },
  59190: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brain_rot_arrow.1628bae8638d17427a62.png"
  },
  59193: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brain_rot_potion.1a2c534c963b40800d7d.png"
  },
  59202: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bread.9a0fb2b1c46547fee601.png"
  },
  59206: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brimstone_spikefish.1db7dfee46ba7b43d573.png"
  },
  59214: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brood_sac.2837cd701889971abd63.png"
  },
  59220: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_balloon.256345da8b71a8b44002.png"
  },
  59229: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_bed.ccc7ee5617906042c0b8.png"
  },
  59235: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_directional_arrow.e0f9108e1112e7ca1edc.png"
  },
  59238: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_heavy_paintball_gun.78c9faac8ccc06c79ad0.png"
  },
  59241: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_kart.82586c127f42091e8bd9.png"
  },
  59243: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_mushroom.6a75c1838db883657f2b.png"
  },
  59250: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_paint_bow.a55f3183f34d5134ddaf.png"
  },
  59252: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_paint_bow_charging_2.fd85515f3f5d16f42f4d.png"
  },
  59255: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_paint_bow_charging_3.629e0f69fca45879c833.png"
  },
  59259: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_paint_bow_charging_4.6be32859dd6a7f58f675.png"
  },
  59263: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_paintball.7caf4e11a0e5658b3822.png"
  },
  59272: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_paintball_gun.81e78ca9c820c766abd2.png"
  },
  59276: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_popup_tower.cca4c7872df79b836623.png"
  },
  59285: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brown_strongbed.70729035d13fdfbece33.png"
  },
  59292: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bucket.0df9f85c6608fd771ec4.png"
  },
  59298: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bull_shark.92b01036742e721ea522.png"
  },
  59301: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/camel_painting.5fc6c7b08c26a46e95d0.png"
  },
  59306: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/camel_painting_option2.2cc002b7efffd6a68d0a.png"
  },
  59311: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/camel_spawn_orb.af60c0fa82ad098244f6.png"
  },
  59315: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/camel_spawner_block_icon.287231fb8ae88d955652.png"
  },
  59323: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carbon_rod.f1d23b202a47ab0ae6b2.png"
  },
  59326: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_black_icon.76a2d6717222a976716c.png"
  },
  59330: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_blue_icon.4b985d34a7c5a7702c69.png"
  },
  59334: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_brown_icon.2eb97b249c721245202a.png"
  },
  59341: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_cyan_icon.0db0f68e53995eb03ad8.png"
  },
  59348: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_gray_icon.54a16302e4a6d6c790f5.png"
  },
  59356: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_green_icon.0b3ea6144ece75ecf67f.png"
  },
  59362: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_light_blue_icon.081af431cc38bfddaf70.png"
  },
  59366: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_light_gray_icon.1e445cc8c769d686cd60.png"
  },
  59372: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_lime_icon.896b27adf960c7555566.png"
  },
  59378: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_magenta_icon.1a0aff2c3660ab151845.png"
  },
  59382: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_orange_icon.264bfe7704261eae6b02.png"
  },
  59389: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_pink_icon.3276e7a1fbcda6820535.png"
  },
  59394: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_purple_icon.3c670887b037b798e460.png"
  },
  59399: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_red_icon.f1dd48c2608ced9e1de8.png"
  },
  59408: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_white_icon.173554c3d1cd298f6611.png"
  },
  59412: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carpet_yellow_icon.ebfe28101b348f541877.png"
  },
  59421: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carrot.fa66c90e9c0d1a12b3c7.png"
  },
  59426: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carrot_plant_stage0.13596177c858020a51a5.png"
  },
  59433: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carrot_plant_stage1.a7adbf6dee05cd8a8bf7.png"
  },
  59440: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carrot_plant_stage2.21b7a50f9c580224a27a.png"
  },
  59447: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carrot_seeds.d8955bbf153b784d66e4.png"
  },
  59450: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/catnip.2d59e5f426014213097b.png"
  },
  59452: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_bear_default.7cd9e5865dc24803f4f1.png"
  },
  59459: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_camel_brown.27f2925f12017897d800.png"
  },
  59462: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_camel_default.71725cf6c8dc5da170cc.png"
  },
  59471: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_cave_golem_default.b8c07b00054864aae2bc.png"
  },
  59474: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_cave_golem_iron.d9563c3f00d914b62f73.png"
  },
  59481: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_cow_cream.d6a82bd05f3c5672ee54.png"
  },
  59484: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_cow_default.cf9d15ce8f47d0a4cd6d.png"
  },
  59493: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_crone_default.862527d61919e678ee27.png"
  },
  59496: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_deer_default.57784121d7605845877e.png"
  },
  59503: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_diamond_goofy_golem_bare.588841c762e9917b6c59.png"
  },
  59512: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_diamond_goofy_golem_default.1473ae1337c22be87ab4.png"
  },
  59515: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_diamond_goofy_golem_flaking.ad9c1bf0e474c391385f.png"
  },
  59517: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_diamond_goofy_golem_patchy.90df9849e6756c33d26c.png"
  },
  59524: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_diamond_goofy_golem_shedding.c6f4e3d5b70ef5721b57.png"
  },
  59529: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_diamond_goofy_golem_stone.578638c4a09501610d84.png"
  },
  59537: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_diamond_guardian_default.4e515722dcd15b21a102.png"
  },
  59540: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_draugr_huntress_default.6ff709a5cb84dc5894c3.png"
  },
  59546: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_draugr_knight_default.91882beda4f1c1eb42b1.png"
  },
  59551: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_draugr_reaver_default.8075d0fccddbfd6df1d4.png"
  },
  59560: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_draugr_skeleton_default.82e96429aaa7de48bbcc.png"
  },
  59568: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_draugr_warper_default.ce427782c0043462d0e1.png"
  },
  59573: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_draugr_zombie_default.fc100ccd0531ac29f871.png"
  },
  59576: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_draugr_zombie_longHairChestplate.fc100ccd0531ac29f871.png"
  },
  59578: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_draugr_zombie_longHairClothed.fc100ccd0531ac29f871.png"
  },
  59581: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_draugr_zombie_shortHairClothed.fc100ccd0531ac29f871.png"
  },
  59589: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_fish.aa3fe0d0b44719dcf6f4.png"
  },
  59596: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_frost_golem_default.c5ddbae8320f52b159a2.png"
  },
  59601: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_frost_skeleton_default.103216093f03b40fb7e1.png"
  },
  59608: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_frost_wraith_default.5d6552766aeae247c158.png"
  },
  59612: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_frost_zombie_default.882fa10bf6bd4422cbd1.png"
  },
  59619: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_frost_zombie_longHairChestplate.882fa10bf6bd4422cbd1.png"
  },
  59621: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_frost_zombie_shortHairClothed.882fa10bf6bd4422cbd1.png"
  },
  59623: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_gold_goofy_golem_bare.877ec21bd07e2944ccd8.png"
  },
  59630: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_gold_goofy_golem_default.15c228200e05224c3961.png"
  },
  59633: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_gold_goofy_golem_flaking.95a4f90c181d9eb77cd7.png"
  },
  59639: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_gold_goofy_golem_patchy.58b4a55034e847c364ce.png"
  },
  59645: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_gold_goofy_golem_shedding.54e673d6d37b38cd0613.png"
  },
  59651: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_gold_goofy_golem_stone.0d3bd967ccc720cdae54.png"
  },
  59659: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_gold_guardian_default.7e97ff6d0d1b3c3a7ced.png"
  },
  59665: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_gold_watermelon_stag_default.ec2b879474503302bd7a.png"
  },
  59668: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_gorilla_default.0cdc320b9da45b584081.png"
  },
  59677: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_horse_black.30ca221cce746d520a88.png"
  },
  59680: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_horse_brown.ad636c90fdcf0e983332.png"
  },
  59685: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_horse_cream.536e6eaff4b951502bb7.png"
  },
  59687: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_horse_default.97896ee7e8d97427dad0.png"
  },
  59693: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_iron_goofy_golem_bare.494610873c3541e785a3.png"
  },
  59695: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_iron_goofy_golem_default.51ad0ae51e12f7b16bbc.png"
  },
  59703: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_iron_goofy_golem_flaking.073f85b11bd4557ae68d.png"
  },
  59706: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_iron_goofy_golem_patchy.9f1439c895bbbf72324f.png"
  },
  59711: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_iron_goofy_golem_shedding.1ab318997bcafb2107a1.png"
  },
  59716: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_iron_goofy_golem_stone.a6e1504ce874b86c9db1.png"
  },
  59725: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_iron_guardian_default.65832274551538f7c629.png"
  },
  59729: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_magma_golem_default.200b41acfb20d945184f.png"
  },
  59736: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_moonstone_goofy_golem_bare.7335851b36038c58411c.png"
  },
  59743: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_moonstone_goofy_golem_default.e6fcbcad74b806abdfe2.png"
  },
  59751: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_moonstone_goofy_golem_flaking.8b3c876e3a92b25c0dea.png"
  },
  59760: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_moonstone_goofy_golem_patchy.4113ff805f84beb27d2f.png"
  },
  59764: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_moonstone_goofy_golem_shedding.64a0e616d85ed5185740.png"
  },
  59772: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_moonstone_goofy_golem_stone.dca29930f6e6c73185de.png"
  },
  59776: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_moonstone_guardian_default.291bae7f43162a501ca6.png"
  },
  59783: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_pig_default.9e9b030b8792f12e9633.png"
  },
  59790: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_sheep_default.9f80ffb7d463ec139236.png"
  },
  59794: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_slime_default.77e9887c5e21220e28cd.png"
  },
  59799: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_spirit_bear_default.d854331b94a6a6c3281f.png"
  },
  59804: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_spirit_golem_default.a7e276541877e31f8e17.png"
  },
  59808: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_spirit_gorilla_default.fca5c1b28d1ad8b683b5.png"
  },
  59817: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_spirit_stag_default.1fd5c9d04bdafdb0ff54.png"
  },
  59824: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_spirit_wolf_default.f9f2caec5d4e468d3112.png"
  },
  59831: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_stag_default.8c7cda940e35197b9cea.png"
  },
  59838: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_stalker_crimson.071dec94ef36c65d36ca.png"
  },
  59840: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_stalker_default.a4ac2a47d4f0d6a8b5a2.png"
  },
  59842: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_stalker_frost.5e84a692fae58a50035e.png"
  },
  59849: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_stalker_void.72f556e513e28072c64e.png"
  },
  59853: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_tiki_terror_default.862527d61919e678ee27.png"
  },
  59859: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_tiki_terror_titan.862527d61919e678ee27.png"
  },
  59863: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_tiki_terror_tormentor.862527d61919e678ee27.png"
  },
  59867: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_tiki_terror_tyrant.862527d61919e678ee27.png"
  },
  59870: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wildcat_black.01838f614bf27e210483.png"
  },
  59873: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wildcat_calico.3ba28fb8b5e8d5fa8b76.png"
  },
  59876: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wildcat_default.05074f71cec26dd3ae17.png"
  },
  59882: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wildcat_grey.f7d90e3d0b69277cbde7.png"
  },
  59887: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wildcat_leopard.d09a8162295442d6d8bc.png"
  },
  59896: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wildcat_siamese.ee5413d01b7e289bc7be.png"
  },
  59901: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wildcat_tabby.7de69275e1906078b734.png"
  },
  59904: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wolf_brown.3fef755ff307eb61ad9f.png"
  },
  59910: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wolf_default.e3071c1a209d428882c3.png"
  },
  59915: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wolf_grey.7cb90e2ccd6c17352bba.png"
  },
  59921: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wolf_spectral.067f5b63729d25d6e538.png"
  },
  59926: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/caught_wolf_white.0a3041c0fee99b16643e.png"
  },
  59933: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cauliflower_plant_stage0.ffed00c4ff1533deba0f.png"
  },
  59940: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cauliflower_plant_stage1.2297288767251660edfa.png"
  },
  59946: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cauliflower_plant_stage2.9a6c9707ad0519b6c516.png"
  },
  59951: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cave_golem_spawn_orb.0c3b341d078b94b50313.png"
  },
  59957: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cave_golem_spawner_block_icon.5ae4b5b580ab9cee378d.png"
  },
  59966: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cedar_door.c9d27dd706d489a39d85.png"
  },
  59970: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cedar_fence.c82fc72fc48c88a1cb34.png"
  },
  59973: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cedar_fence_gate.d12dcf7c6cb493de91f4.png"
  },
  59981: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cedar_item_pedestal.a835aa4a01c6ea6052bb.png"
  },
  59985: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cedar_sapling.71dd6d4a7ffa3ec070f8.png"
  },
  59990: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cedar_trapdoor.bb0f95d5338a77882d21.png"
  },
  59994: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/channel_sawfish.a8e0dd1dd141aed1c9b4.png"
  },
  59996: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/chaos_potion.03b9d85ef9e9d285666f.png"
  },
  59998: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/charcoal.139fd6d1139f587a4112.png"
  },
  60002: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cheese.79269f85998ceba7a7ec.png"
  },
  60007: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cherry.61b056e2fc389ea5ccaa.png"
  },
  60009: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cherry_door.c81f1b4fc12cc3d211ba.png"
  },
  60012: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cherry_fence.f428df69a95a86188a4c.png"
  },
  60020: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cherry_fence_gate.09bfa9ba6f1e2aa50167.png"
  },
  60022: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cherry_item_pedestal.f325aa5dbc99bfd17e7e.png"
  },
  60029: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cherry_sapling.ccb9b6e610a91d4fb6dc.png"
  },
  60031: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cherry_trapdoor.77fc7017605673015c70.png"
  },
  60038: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/chicken.d3553ab994d0cae5cb1a.png"
  },
  60042: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/chili_pepper.d5a361360ab6e38c5101.png"
  },
  60044: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/chili_pepper_seeds.3fcbfd7b28c8b1a4b428.png"
  },
  60051: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/choir_bell.f92095c4a6cafbaac1a4.png"
  },
  60059: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/chunk_map.16e69aa5c056d42fddd9.png"
  },
  60066: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cinder_leviathan.a1ec4aaa114de0593fed.png"
  },
  60071: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/city_mini.039ba68c88e663e40de7.png"
  },
  60076: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_gold_early_day.f30b772e51b119142798.png"
  },
  60084: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_gold_early_night.9d6f5af632e09c972280.png"
  },
  60092: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_gold_late_day.f203db044b4f32f3b580.png"
  },
  60095: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_gold_late_night.875570d629374006bfcc.png"
  },
  60104: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_gold_midday.b8f7ab111515f7884c1f.png"
  },
  60110: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_gold_midnight.b18bf9fe64c20351ed93.png"
  },
  60117: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_gold_sunrise.64c2bdddfa0b77b9f5fc.png"
  },
  60119: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_gold_sunset.024fff1def831e5b0c45.png"
  },
  60121: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_wood_early_day.1c9010dcb93d0c5f2031.png"
  },
  60128: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_wood_early_night.b4fbb93004c0553d79eb.png"
  },
  60137: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_wood_late_day.b8a8b6a5c32ca78a8c5e.png"
  },
  60142: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_wood_late_night.19946400a81f6fb44309.png"
  },
  60147: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_wood_midday.7675291f5172284962ec.png"
  },
  60154: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_wood_midnight.a3a8430237b0300636da.png"
  },
  60157: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_wood_sunrise.c1c265bc86f56f3abc43.png"
  },
  60162: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/clock_wood_sunset.bdffb51c25f9c531f114.png"
  },
  60165: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/coal.21d1759e918ec09aa62a.png"
  },
  60172: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/coastal_mullet.701eeed95ece82410f0f.png"
  },
  60181: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cobweb.9e0d381641ba6a1f1d53.png"
  },
  60189: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/coconut.43d66e9345918fc2c8c5.png"
  },
  60194: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/coelacanth.9d9256590d7ec6ba09d1.png"
  },
  60197: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/coffee_plant_stage0.7290920f2d912fde0bed.png"
  },
  60199: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/coffee_plant_stage1.9380477ec9217fde3744.png"
  },
  60205: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/coffee_plant_stage2.7c8f282e573a965e4177.png"
  },
  60214: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/coleslaw.7a72cb0bebbfa33ccbc6.png"
  },
  60219: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/comet_beacon.3632437003762d5cb98b.png"
  },
  60224: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/comet_core.53ef16c6dfaae8c087be.png"
  },
  60233: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/comet_shard.f41581bc24976237aee2.png"
  },
  60236: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass.15dd6421a603d8b0f8a0.png"
  },
  60242: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_10.c0657eda38f7664625aa.png"
  },
  60248: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_11.d307ede41fc4057823d2.png"
  },
  60252: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_12.d723bd09e6ec34c57893.png"
  },
  60259: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_2.c6dc2134b1e001c98acc.png"
  },
  60262: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_3.0339f6933bcae905f15b.png"
  },
  60267: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_4.9b929de88e8696188a3c.png"
  },
  60273: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_5.a813d7071ea6934ee32b.png"
  },
  60278: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_6.56f4ac855759b6b3b3c8.png"
  },
  60280: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_7.2c330963d36c81aa6f1c.png"
  },
  60287: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_8.f87513f2d071965080c2.png"
  },
  60295: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/compass_dir_9.57209fca8382770b7477.png"
  },
  60302: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/containment_plate.75df1be2b228621f1f34.png"
  },
  60310: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cooked_mutton.eb2bc777a569c7424533.png"
  },
  60314: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cooked_porkchop.352fa3aec1a92ab48900.png"
  },
  60322: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cooked_venison.23b474963d09f1aca910.png"
  },
  60329: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/copper_bar.219e7e275a7f98f631bc.png"
  },
  60337: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/copper_grit.2cbdbb67458dc7ea648c.png"
  },
  60345: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/copper_wire.719b4670842b569d6a47.png"
  },
  60347: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/core_tier_2.f80c4727c8878ab249b1.png"
  },
  60350: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/core_tier_3.2e11c8073f0371d6d4a5.png"
  },
  60355: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/core_tier_4.faaa36e8452f0f92f43f.png"
  },
  60359: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/core_tier_5.67e7021bb3eae0676a0a.png"
  },
  60364: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/corn.4b4efdaff081fdb6b3aa.png"
  },
  60370: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/corn_seeds.41214aa863b3d0203ef7.png"
  },
  60379: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cornbread.17792c739a6f0c900897.png"
  },
  60385: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cornflower.5dffa4efb19990928255.png"
  },
  60391: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cotton.5761ba78dc8ddafb482c.png"
  },
  60393: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cotton_seeds.62f77cfe073d7b102fd8.png"
  },
  60399: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cow_painting.b91f71cd3feb5c8e124b.png"
  },
  60407: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cow_spawn_orb.745970909fcc3fce36ab.png"
  },
  60410: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cow_spawner_block_icon.0fd2772216b9f89cb12a.png"
  },
  60419: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cows_milk.2605e0091dc3ed1dce5e.png"
  },
  60427: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cracked_coconut.0bebf2f9722cd3a88ec7.png"
  },
  60436: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cranberries.e85fa023d5dba0070b67.png"
  },
  60445: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/crimson_trapdoor.b74415b0fdb626b96182.png"
  },
  60450: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/crone_spawn_orb.d3aea312527843c14f86.png"
  },
  60453: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/crone_spawner_block_icon.400df784d38b77ac0de8.png"
  },
  60458: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/crowned_flame_angelfish.9c18849d8e90919879fe.png"
  },
  60466: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/crystal.ac2a6aa379c7ce8f2e0e.png"
  },
  60474: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/crystalized_wheatfish.2d17537cecbcdaf48789.png"
  },
  60482: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cursed_rod.09b64e3ffae62b3cfee1.png"
  },
  60488: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cursemetal_armour_2.bd71382a6ea0688f18a2.png"
  },
  60491: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cursemetal_boots.95de4c8477eb0797b99c.png"
  },
  60494: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cursemetal_chestplate.4ce00be4be7a3b96b252.png"
  },
  60501: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cursemetal_gauntlets.66879e2fe982f564a50a.png"
  },
  60506: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cursemetal_helmet.bd0135d814c1629f3bed.png"
  },
  60509: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cursemetal_leggings.019b95c35db17e3a59ed.png"
  },
  60514: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_balloon.67547c00f2bc2d3be22d.png"
  },
  60517: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_bed.b586ba5a6fc324316d1a.png"
  },
  60521: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_directional_arrow.52f0a2044a86671d96c8.png"
  },
  60527: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_heavy_paintball_gun.f342bafff52a58c943e2.png"
  },
  60531: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_kart.931532faa4eca95b8465.png"
  },
  60534: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_paint_bow.7a57fc9dc4334e3e0d77.png"
  },
  60537: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_paint_bow_charging_2.ea6a34de5da2fef7aa22.png"
  },
  60543: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_paint_bow_charging_3.a984355e4a198d991861.png"
  },
  60552: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_paint_bow_charging_4.4cbf068ad19879fa8d74.png"
  },
  60555: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_paintball.4b1dc564dc08b7af6a16.png"
  },
  60557: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_paintball_gun.79cbfc23705e9cd82c10.png"
  },
  60563: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_popup_tower.7a3624e39235ce4dfb38.png"
  },
  60566: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/cyan_strongbed.3d08fe8f235867b12db1.png"
  },
  60571: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dandelion.1f8c4b42cb75491d1dbf.png"
  },
  60576: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dangling_rope.2b27641448e521483717.png"
  },
  60584: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dangling_vine.f08e2a28f962e60cfae9.png"
  },
  60593: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/darter.2bfce12c688cc9948900.png"
  },
  60599: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/darter_shadow.765db8d48ff09a87c241.png"
  },
  60608: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/date_pudding.b9f579a1edeed6b3ed56.png"
  },
  60616: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/date_pudding_option2.8343c6e61d56790a2bdf.png"
  },
  60622: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dates.da25e849d596ef458a0f.png"
  },
  60631: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dates_option2.de8e35602c4b4866cb87.png"
  },
  60639: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dead_bush.1ba169f3ecbdd9546b12.png"
  },
  60642: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deep_sea_rod.4c1f837b0dabb783f400.png"
  },
  60650: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deepbite_drill_tip.0615cb967b9e836a04f7.png"
  },
  60657: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deepwater_lanternfish.948e4a7634b17d8f5fd9.png"
  },
  60662: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deer_painting.255a0b317f4ec6453c88.png"
  },
  60665: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deer_spawn_orb.664093a15d6de0843e38.png"
  },
  60674: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deer_spawner_block_icon.0bb788c2e3863ee54eb3.png"
  },
  60676: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/defense_arrow.8a3081467fd2af5d7660.png"
  },
  60678: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/defense_potion.5dc66ffce163c3b4ab2e.png"
  },
  60680: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deposit_seed_coal.03f5c182c25bc72452a6.png"
  },
  60687: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deposit_seed_copper.cfebabbdcf63c7f29a66.png"
  },
  60693: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deposit_seed_gold.7115a03cc67ab9228a9a.png"
  },
  60696: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deposit_seed_iron.322761bff40028718f1e.png"
  },
  60704: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deposit_seed_stone.63aa928c795bcb281671.png"
  },
  60710: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deposit_seed_uranium.f9f086975d0fd309ba4f.png"
  },
  60712: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deposit_seed_voltite.b934d6e66f4d3c25fae1.png"
  },
  60714: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond.e73337b4e54cf84018b6.png"
  },
  60716: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_armour_2.20d63d007ec61bd30d6f.png"
  },
  60723: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_axe.787e32dea15c7649dcaf.png"
  },
  60731: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_blade.29c6596c25352097390d.png"
  },
  60736: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_boomerang.5d6ff3034ad1ee000ace.png"
  },
  60743: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_boots.26bb55e1c9cd7de5bcfd.png"
  },
  60747: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_bow.7f815aa7f7c907501d3a.png"
  },
  60749: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_bow_charging_2.6a3c92f3a7a597e80ae2.png"
  },
  60757: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_bow_charging_3.dac6a3531dca169d5fd0.png"
  },
  60766: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_bow_charging_4.fa85bfb48d2236ef98fd.png"
  },
  60772: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_chestplate.25af4a27446f360ce602.png"
  },
  60780: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_club.d0db1247eb184f29caec.png"
  },
  60784: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_crossbow.87ecfd746ebf2050ad39.png"
  },
  60791: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_crossbow_charged.6035ac683676799af18f.png"
  },
  60795: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_crossbow_charging_2.059bebea65c4fa3add63.png"
  },
  60802: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_crossbow_charging_3.55ac0933b2832f6f20af.png"
  },
  60808: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_crossbow_charging_4.854f39e4a96039483870.png"
  },
  60810: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_dagger.75659ab2c27642ecf4cb.png"
  },
  60819: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_enchanting_table.0e20709ec4860a19afaa.png"
  },
  60821: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_fragment.e5586e9e2e38ca70d904.png"
  },
  60827: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_gauntlets.9f18d4534942d835ed59.png"
  },
  60829: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_goofy_golem_spawn_orb.5c9fd77750871ddd7b7e.png"
  },
  60838: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_goofy_golem_spawner_block_icon.5234a0ee41ed437b814a.png"
  },
  60840: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_guard.ccd32e76e592f8e6bcf0.png"
  },
  60848: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_guardian_spawn_orb.8aefb9da3b7a173f271b.png"
  },
  60852: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_guardian_spawner_block_icon.2292564eda1acc3a4ff2.png"
  },
  60860: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_handle.4ac655851050031f6705.png"
  },
  60865: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_helmet.a53e283761a93a12897c.png"
  },
  60868: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_hoe.4d7eabb6652e934c8793.png"
  },
  60875: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_key.fdfdc2cd71e1addbb18b.png"
  },
  60881: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_leggings.464b586972e7362e9ca5.png"
  },
  60889: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_mace.740395f1cb4e4627897c.png"
  },
  60897: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_pickaxe.75ffc1f84c05b9290798.png"
  },
  60902: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_shovel.f8c3d5b299accea9dcc5.png"
  },
  60908: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_spear.aa713ca908a28e846c36.png"
  },
  60914: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_sword.45d7d3bf6d095e4e9695.png"
  },
  60918: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_trophy.8fe902fb1c9a3a9dc773.png"
  },
  60922: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/diamond_whip.7a3f642ee7a75ff8ca10.png"
  },
  60927: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/doom_crest.983579ab5f1169a500d1.png"
  },
  60935: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/doom_rivet.5c1508b72d46de522879.png"
  },
  60941: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/double_jump_arrow.76b44b06049bd14e2aac.png"
  },
  60944: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/double_jump_potion.e736d8c38f75c4d34117.png"
  },
  60947: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_huntress_spawn_orb.84bd50948399502d7b94.png"
  },
  60953: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_huntress_spawner_block_icon.70577217f220e088d46e.png"
  },
  60958: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_knight_spawn_orb.7f4048b89bc326d20411.png"
  },
  60967: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_knight_spawner_block_icon.3d10203eb008e7041e79.png"
  },
  60970: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_reaver_spawn_orb.90a72f3055b9aa8fb9b2.png"
  },
  60977: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_reaver_spawner_block_icon.2eb80b9bc7f256056e34.png"
  },
  60979: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_rod.7620dcdf08941482031d.png"
  },
  60982: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_skeleton_spawn_orb.cd116730f75c2f754087.png"
  },
  60986: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_skeleton_spawner_block_icon.6e4fdfd1890402d1ef74.png"
  },
  60988: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_warper_spawn_orb.fea637bb48a501d2e670.png"
  },
  60995: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_warper_spawner_block_icon.59d743b1aec7670d88e0.png"
  },
  61004: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_zombie_spawn_orb.d780a1b546098bf28b32.png"
  },
  61011: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/draugr_zombie_spawner_block_icon.625ff671f050fd5c218a.png"
  },
  61018: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/driftice_capelin.c65ca5d40b6a9f5e8484.png"
  },
  61023: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/driftwood_catfish.f2534b81e743c8ac3a7c.png"
  },
  61031: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dusk_moss.6be595a1ea0a9a721fe4.png"
  },
  61037: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/eagle_ray.69c6cfd4a6e1184483cb.png"
  },
  61040: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/egg.6adcb39c775a1671b15e.png"
  },
  61046: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/eldertide_leviathan.cc0288d48361b25239a3.png"
  },
  61051: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/electric_eel.0d3a88d8a9d23744b100.png"
  },
  61054: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ellie_fish.a21528de50b484e057c0.png"
  },
  61056: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ember_chub.3b4bf3d1ba16a82599ab.png"
  },
  61059: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/embermark_wrasse.6c94b717540c538a7077.png"
  },
  61062: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/empty_armor_slot_boots.94765e97fa7403ba9317.png"
  },
  61069: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/empty_armor_slot_chestplate.f0d796410317d676b6d4.png"
  },
  61073: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/empty_armor_slot_gauntlets.3671194be050df2d7a56.png"
  },
  61079: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/empty_armor_slot_helmet.a8b63df4e5bfd221ea03.png"
  },
  61088: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/empty_armor_slot_leggings.39c07edcb32577b80553.png"
  },
  61093: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/empty_bottle.60d13380b891a8da150a.png"
  },
  61097: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/empty_fuel_cell.cbf3b4c875571e9d288b.png"
  },
  61102: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/empty_spawner_block_icon.8402ec2f09aebfeca8d8.png"
  },
  61108: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/eviota_vader.7a2141029be901fec9e4.png"
  },
  61110: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_black.912e6d81a87868f245f9.png"
  },
  61115: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_blue.2c7190a02ad28ed4b19e.png"
  },
  61117: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_brown.422415f544e32592911f.png"
  },
  61119: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_cyan.be11fb27505ce090f8c6.png"
  },
  61122: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_gray.ac1da684580383039aa1.png"
  },
  61129: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_green.eec8958fba764425abbd.png"
  },
  61133: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_light_blue.fffa1b2ee122a6900eab.png"
  },
  61135: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_light_gray.612d7eafd696996a5d24.png"
  },
  61144: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_lime.bd072f7c7575625e9dd9.png"
  },
  61151: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_magenta.4390d94c5865e3533e9a.png"
  },
  61159: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_orange.a4dd41395dd5126d7fad.png"
  },
  61166: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_pink.89db3ee953ab4dccae12.png"
  },
  61169: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_purple.c1bd423c0104e43333e0.png"
  },
  61174: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_black.5b3a6ba7ef407c3504b1.png"
  },
  61179: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_blue.502b8a6b57f5dc820876.png"
  },
  61186: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_brown.9a69a97c6e30af812b64.png"
  },
  61191: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_cyan.b63b0555f6a3257eafbe.png"
  },
  61197: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_gray.3189a1faae6d3d45de7b.png"
  },
  61201: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_green.5a22282969112e0cf7f7.png"
  },
  61204: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_light_blue.45971c96e953bae20abf.png"
  },
  61206: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_light_gray.5b99a33520068f843ab8.png"
  },
  61214: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_lime.f6021acf4f6313f2ab7b.png"
  },
  61217: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_magenta.782a0728eeb2b27dfe3e.png"
  },
  61226: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_orange.8238befa261e4fcd0abc.png"
  },
  61233: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_pink.3f2efab23915e8305cc9.png"
  },
  61242: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_purple.84a77c94924762ba122b.png"
  },
  61244: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_red.26451cf829cd16d502b2.png"
  },
  61249: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_white.9a655810b2e7047a28f9.png"
  },
  61254: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_quick_yellow.5a3e8a7d3ca9daa74e8b.png"
  },
  61256: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_red.ab8438329998a1d97ece.png"
  },
  61265: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_black.b9f34f54fc0982e49b41.png"
  },
  61271: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_blue.8fd7b15e9213a9ca58c8.png"
  },
  61277: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_brown.c2ec168e1ad64edd34ba.png"
  },
  61285: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_cyan.f88343cccf7d83651ce0.png"
  },
  61288: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_gray.fab835334915c84a0395.png"
  },
  61296: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_green.7ad28012e230dea98c83.png"
  },
  61305: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_light_blue.d7aa74654dab5eb3857c.png"
  },
  61313: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_light_gray.707461339a62bed0389f.png"
  },
  61317: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_lime.b2cf561bcb430df71482.png"
  },
  61321: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_magenta.e6e734544f0ca35dccaf.png"
  },
  61330: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_orange.1848c2f77c99d6fdac6a.png"
  },
  61337: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_pink.cc48686d030bf453d54d.png"
  },
  61341: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_purple.0a6ce226d31d5b67c715.png"
  },
  61343: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_red.6e081aacd19ee2d644dd.png"
  },
  61349: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_white.ae0018b5ac04ed197b54.png"
  },
  61358: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_seeking_yellow.33c2f648cae04701b1e5.png"
  },
  61364: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_black.5c3f057f5cf1469d443f.png"
  },
  61373: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_blue.3d0fa6917ae1faf304bc.png"
  },
  61379: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_brown.d1be411d23f22a1f7cac.png"
  },
  61386: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_cyan.09fb43e95aa01db56584.png"
  },
  61388: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_gray.933dfda778b8cf9b728a.png"
  },
  61395: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_green.3adb8f27f4ae0efa9947.png"
  },
  61397: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_light_blue.3d7a690bccda93f9445c.png"
  },
  61405: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_light_gray.f25ad3dea4fe61d8937d.png"
  },
  61408: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_lime.e738d7a6ece8518c27f2.png"
  },
  61415: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_magenta.1c03fbca534cf765f9be.png"
  },
  61424: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_orange.e50544d9c91a16e1116e.png"
  },
  61432: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_pink.52581a74eb2982093249.png"
  },
  61439: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_purple.1af02f23492c3b2c1faa.png"
  },
  61446: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_red.faf5ad5019293440e4e0.png"
  },
  61454: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_white.9223d6bfb0d0e78d4f93.png"
  },
  61457: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_sticky_yellow.54bb2bcd26020cad184a.png"
  },
  61466: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_white.ab5c5a4a4d5f9974349f.png"
  },
  61472: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/explosive_paint_yellow.428d995580bd3a6c4bc5.png"
  },
  61478: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/extractor_pipe.05c89d2d08d260b3e2e8.png"
  },
  61480: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/f1_racer.b14dd44a887e92dfef8d.png"
  },
  61484: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fallen_pine_cone.666ae278dfece2f5f54f.png"
  },
  61487: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fatBrownMushroom.281d22d7e91d0947958a.png"
  },
  61496: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fatRedMushroom.39154e594818b97d8a0f.png"
  },
  61504: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fertiliser.a1ddb423b9e11103b406.png"
  },
  61510: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/filter_pipe.b6acf36ba7b3448cbb06.png"
  },
  61518: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fireball.3b6035050c958c23869d.png"
  },
  61520: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker.253d8004ee134d6bf66d.png"
  },
  61526: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_black.655d4cc535eb021e24c9.png"
  },
  61532: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_blue.1e571e58e90f9c385469.png"
  },
  61537: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_brown.77f7541a6e1965600d1e.png"
  },
  61545: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_cyan.46acf67e8ad53eb5c536.png"
  },
  61549: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_gray.29f2aec49ac1f59630bd.png"
  },
  61557: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_green.bb8eccc1eb97f9cd9766.png"
  },
  61559: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_light_blue.48067cb510d9c26f682c.png"
  },
  61563: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_light_gray.44dd193328d7e361ea79.png"
  },
  61566: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_lime.6d8f3ab0e6989eb075f1.png"
  },
  61573: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_magenta.d6c035afd0cbd51a8f07.png"
  },
  61576: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_orange.fd2cfb9d237faa8231b3.png"
  },
  61585: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble.cb4ed164636feee142e5.png"
  },
  61591: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_black.e77f2d92788459369bf2.png"
  },
  61600: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_blue.1d65cc9607163bdb91f8.png"
  },
  61605: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_brown.6e3f466ef691ebd1a990.png"
  },
  61611: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_cyan.d9462e46678dba2426d3.png"
  },
  61615: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_gray.31c595d7a0ae03fceb32.png"
  },
  61619: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_green.fae7b82bb446d2404f4d.png"
  },
  61625: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_light_blue.578999176b5a0060d8a1.png"
  },
  61628: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_light_gray.89cdc89209bd68b834c3.png"
  },
  61637: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_lime.864c03e81b8a7e9cee94.png"
  },
  61642: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_magenta.faad6d1407444490cee9.png"
  },
  61648: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_orange.b25a7b20e1e67ceaef61.png"
  },
  61654: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_pink.53841fdad87448478593.png"
  },
  61658: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_purple.92a08b0d426084778d2c.png"
  },
  61660: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_rainbow.8357037105df3461eff7.png"
  },
  61662: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_red.dc4ae7f9b6fd370d63dc.png"
  },
  61666: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_white.4753f6e312fe91ce7e72.png"
  },
  61670: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pebble_yellow.285cbcbe1dfe1d3fd1fa.png"
  },
  61676: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_pink.b574429357d8eddfff8f.png"
  },
  61682: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_purple.947b665a4729ca83cfd8.png"
  },
  61690: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_rainbow.f868cc7e9ccba040e2f1.png"
  },
  61697: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_red.167966a4686d351ddd28.png"
  },
  61703: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_white.ba4ebac9adfb7f520abf.png"
  },
  61709: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/firecracker_yellow.b2343e68d19e70657b35.png"
  },
  61715: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fish_fillet.94d5e950ca1813be98a7.png"
  },
  61718: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fish_n_chips.0d7c719a38e23e4cb491.png"
  },
  61720: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/flashlight.dc7c6ba1fe3c8c4436b7.png"
  },
  61725: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/floor_creator.ad4dc4564247bf2e00f5.png"
  },
  61730: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fluid_pipe.cf581709cd662b607ea4.png"
  },
  61738: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/flywheel.259b6638b6441015ad19.png"
  },
  61746: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/focus_lens.bf9864160e9c3b473866.png"
  },
  61748: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/football.69ee5a6daf878df19b3c.png"
  },
  61754: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frag_grenade.3de84cc59403e12fb33f.png"
  },
  61763: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fried_rice.5a9c0d5523e6d61b2c21.png"
  },
  61770: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_golem_spawn_orb.dff6698920069ecd09cd.png"
  },
  61779: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_golem_spawner_block_icon.47b693bd9d24de64d564.png"
  },
  61782: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_herring.38a0d02c595eed606420.png"
  },
  61789: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_rod.7e34e86252996a38a134.png"
  },
  61791: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_shard.c810968659fe974e6407.png"
  },
  61795: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_skeleton_spawn_orb.bbd48929e3e2f54f16ec.png"
  },
  61797: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_skeleton_spawner_block_icon.575324e72014ad43bc62.png"
  },
  61805: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_wolf_eel.6e99cfa6a9d05df0a65d.png"
  },
  61807: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_wraith_spawn_orb.1f10db474a7cd4f8aa5f.png"
  },
  61815: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_wraith_spawner_block_icon.4440869b480c6215a6bc.png"
  },
  61824: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_zombie_spawn_orb.29cf50c325675dfe17c2.png"
  },
  61827: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost_zombie_spawner_block_icon.ce5854a66caaa0480d68.png"
  },
  61833: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frostpaint_notie.91f009f07284239c50fb.png"
  },
  61837: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frozen_grenadier.a5bd65db6949cc0cc27c.png"
  },
  61842: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fur.6304bfb008e0d8cf9821.png"
  },
  61851: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fur_armour_2.813a7f0f15ac853a1f58.png"
  },
  61855: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fur_chestplate.f69c01e54d239978101e.png"
  },
  61864: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/furnace.8ea51ed78f5e8258674d.png"
  },
  61869: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_armour_2.9c93ec1d0b9b608f21d7.png"
  },
  61875: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_boots.bf0b678b4956ccc6c3d2.png"
  },
  61878: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_bow.bcec4ce669c70f3f83ca.png"
  },
  61884: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_bow_charging_2.39f1d3e9129bdc457fcd.png"
  },
  61887: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_bow_charging_3.3d1984ee99884ef98105.png"
  },
  61891: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_bow_charging_4.f31426919d27dbf5a22a.png"
  },
  61895: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_chestplate.8c3e2fbf6cb6910d0b56.png"
  },
  61902: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_club.89a708340b5e3f8a72ab.png"
  },
  61910: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_crossbow.d85c14c2b0538690507a.png"
  },
  61918: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_crossbow_charged.76874d911ab6e7c345a0.png"
  },
  61927: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_crossbow_charging_2.58e2233206a5fb8d8e56.png"
  },
  61933: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_crossbow_charging_3.5ea34d87edf3ab8d50c2.png"
  },
  61936: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_crossbow_charging_4.7af53b11c47cac8782d7.png"
  },
  61942: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_dagger.d5f96a590f21a251d5b1.png"
  },
  61944: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_gauntlets.b3aec2ab7372ac420753.png"
  },
  61952: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_helmet.5486c60d43950e68c502.png"
  },
  61958: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_leggings.2dcc1f10ceac3e02cc26.png"
  },
  61965: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_mace.62295aef712861a1b202.png"
  },
  61969: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_shard.5139da722a7873cc1a3b.png"
  },
  61972: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_spear.9c4f29a2b4bf888b8d73.png"
  },
  61980: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_staff.e61bde587dfc4d3dce20.png"
  },
  61984: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_sword.c2c9f8154b8fb84dc9d2.png"
  },
  61988: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/geo_whip.67df39909bf6f7928d87.png"
  },
  61992: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/giant_grouper.02cc528d0db1856e3fad.png"
  },
  61999: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/giant_moray.d858dca476c0a1bed745.png"
  },
  62002: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/giant_stingray.a342cadf9e8273e31f0d.png"
  },
  62006: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/giant_trevally.ede37b7634002c6bd9fe.png"
  },
  62015: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/glacial_lanternfish.9d0e74d1b58fb399e56b.png"
  },
  62024: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/glacial_silverfish.7deec4bba0fbd31d3abf.png"
  },
  62028: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/glistering_melon_slice.dc26cd45fc6ada650f26.png"
  },
  62031: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/glistering_watermelon_slice.643444daa098b72b5748.png"
  },
  62034: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/glow_dust.595402d881245cdc9ec0.png"
  },
  62042: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/glowing_mushroom.34a44ca31b1bbf5019fb.png"
  },
  62050: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/glowing_soup.de17760d90b5f95a3ace.png"
  },
  62058: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_antlers_icon.624eb7e3aef001a6d462.png"
  },
  62060: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_armour_2.e8d2389b34fec09beaba.png"
  },
  62064: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_blade.a33bb67bdf31facf4e87.png"
  },
  62068: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_boomerang.641999831065cb38b395.png"
  },
  62074: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_bow.20b8105b6255b01fd4ea.png"
  },
  62082: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_bow_charging_2.8e2e09dc8b404ba0df13.png"
  },
  62090: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_bow_charging_3.bc47a4ecf42686970bbe.png"
  },
  62098: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_bow_charging_4.de4108dda3e539f209cf.png"
  },
  62106: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_carrot.c74fb316c908a2e98f20.png"
  },
  62115: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_club.164ffb4f4ca8619be8c7.png"
  },
  62124: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_coin.a67a5a6a4272d032c79f.png"
  },
  62130: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_crop.6335c7a8523d9c8d3e85.png"
  },
  62135: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_crossbow.e548226d711b51805ef0.png"
  },
  62139: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_crossbow_charged.525abf5501a120b91d9f.png"
  },
  62142: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_crossbow_charging_2.8ab94e532334e728619d.png"
  },
  62148: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_crossbow_charging_3.2e935758cfa3ab242854.png"
  },
  62152: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_crossbow_charging_4.8375422f73ba338c4f19.png"
  },
  62161: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_dagger.4c94cc29b086cc309ffe.png"
  },
  62167: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_enchanting_table.0354573f8ae0fbb52279.png"
  },
  62176: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_fragment.7b426bc22b591fd1f12e.png"
  },
  62180: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_goofy_golem_spawn_orb.d72bd547abe0d8d40868.png"
  },
  62183: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_goofy_golem_spawner_block_icon.de4bb4144a65b8137698.png"
  },
  62191: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_grit.ce29d8ce47507cec283b.png"
  },
  62199: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_guard.498396f8916dc66b3178.png"
  },
  62207: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_guardian_spawn_orb.54f262a0a09b2c58d7c0.png"
  },
  62213: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_guardian_spawner_block_icon.506288b5f28a8803d0c0.png"
  },
  62222: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_handle.6cf3eba1cca1587cbc63.png"
  },
  62228: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_ingot.08a36fa535df2833ce80.png"
  },
  62236: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_key.95dcf3e607892d882482.png"
  },
  62240: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_mace.adb395c00aee5c2b6905.png"
  },
  62244: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_plate.37b0cb1efaec22e11ee5.png"
  },
  62247: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_spear.0654b3a9072f721397bb.png"
  },
  62252: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_trophy.195577ec317f7f54cddf.png"
  },
  62257: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_watermelon_stag_spawn_orb.1d8640cb76da848cb802.png"
  },
  62261: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_watermelon_stag_spawner_block_icon.071e672c2c872443dc9a.png"
  },
  62267: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gold_whip.3c1faea415a67589a2dc.png"
  },
  62275: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_axe.523dc2420d96cde5a63f.png"
  },
  62279: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_boots.f83a8ffde87be6fe5e02.png"
  },
  62284: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_chestplate.5a73ad833f735bf24e79.png"
  },
  62290: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_gauntlets.1e7c221612536d41530a.png"
  },
  62294: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_helmet.d36d0c38d82acd87953f.png"
  },
  62296: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_hoe.e7db2e1b5ea7b75e4206.png"
  },
  62303: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_leggings.087fe19537c264fb7bd5.png"
  },
  62306: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_lucky_clover.6ac24f5f1931c20a296d.png"
  },
  62313: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_mahseer.2e6db0a3c3f0141a6fa5.png"
  },
  62316: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_pickaxe.205c848b0798acf1b67b.png"
  },
  62325: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_shovel.f131a37dcffeeab67202.png"
  },
  62329: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golden_sword.afe1c8c5f02fe3e6412c.png"
  },
  62335: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/goldheart_engine.ca85f54803cc9ccac62f.png"
  },
  62337: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golem_eye.02d43fabf45732bcc90e.png"
  },
  62342: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/golem_pickaxe.0aab521ba8408f2bac5a.png"
  },
  62346: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gorilla_spawn_orb.56ea585f179b4a63e29c.png"
  },
  62351: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gorilla_spawner_block_icon.8e8e2a3b0f6e5e029295.png"
  },
  62353: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/graphite.69e09ea1d780a3171bef.png"
  },
  62356: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/grass_snapper.9280453320a3e537389c.png"
  },
  62365: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_balloon.270d46c319f932af86bd.png"
  },
  62374: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_bed.a55bb245518e2754fbba.png"
  },
  62381: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_heavy_paintball_gun.658a69b886095e721f61.png"
  },
  62387: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_kart.dc32689d25a3bdd051ac.png"
  },
  62390: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_paint_bow.a17e51abf6f5aee6645c.png"
  },
  62398: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_paint_bow_charging_2.172396e0d0f5a80e8165.png"
  },
  62407: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_paint_bow_charging_3.fe6d17e614d06fdc8e9e.png"
  },
  62411: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_paint_bow_charging_4.81eb88a9d4008957d52d.png"
  },
  62415: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_paintball.3fd4eb357ac8ba00d4b1.png"
  },
  62417: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_paintball_gun.ddddf8bf498a02b3c46d.png"
  },
  62419: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_popup_tower.25d01f7f04d3508869e2.png"
  },
  62421: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/gray_strongbed.ff56fcf9a62da2580fb4.png"
  },
  62429: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_balloon.19b0c54af28b695ba18c.png"
  },
  62438: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_bed.f4ea34e50aa5ad6d883a.png"
  },
  62443: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_directional_arrow.545cbea0d10f3cb50d8d.png"
  },
  62445: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_heavy_paintball_gun.66983bc62117d24646cd.png"
  },
  62454: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_kart.d099fdf6b3ffcbf317b9.png"
  },
  62460: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_paint_bow.354cd0b191b5fb84bc23.png"
  },
  62467: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_paint_bow_charging_2.d3fcf8e7666e51e4e693.png"
  },
  62469: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_paint_bow_charging_3.884f9b4d92aec0dbde1a.png"
  },
  62471: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_paint_bow_charging_4.6c69eb4c0c36fb313fee.png"
  },
  62477: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_paintball.b709e5da9114c5262671.png"
  },
  62485: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_paintball_gun.a522362cd16f0bae19a7.png"
  },
  62491: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_popup_tower.2d40a87413c81293d54c.png"
  },
  62493: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_present.88bfc3fe3775e1863405.png"
  },
  62497: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/green_strongbed.3383086a778fcae9686b.png"
  },
  62501: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/greenfin_loach.9a00e23efa5087f106bb.png"
  },
  62505: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/grenade_launcher.c408b3b0d888da20e16a.png"
  },
  62512: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/grey_directional_arrow.ab2af50b0fd42ed9f4cf.png"
  },
  62517: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/hang_glider.4fd01858ea61b5229451.png"
  },
  62525: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/hang_glider_diamond.0055143378e2c87e1138.png"
  },
  62529: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/hang_glider_gold.37f99ef293ad11d21cdb.png"
  },
  62535: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/hang_glider_iron.2cdfe6e5bddd6f9f61ab.png"
  },
  62543: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/haste_arrow.43cd5bf7b49ab4c8f9b0.png"
  },
  62549: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/haste_potion.b784a6cab2ee3b980a13.png"
  },
  62558: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/hatchetfish.d59b3997f7f7a0e1bded.png"
  },
  62566: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/heal_arrow.5a44b4efcc27d04c269c.png"
  },
  62573: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/heal_potion.3c141c1219041a61a4d7.png"
  },
  62581: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/heat_exchanger.32d905b637167f55ca89.png"
  },
  62583: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/heat_resistance_arrow.79cae89da9cb25bc6ee0.png"
  },
  62586: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/heat_resistance_potion.fb878277980e03baf90f.png"
  },
  62595: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/heatwarp_flounder.80e6fd335a7a5b12ff21.png"
  },
  62598: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/homing_beacon.6120a23fe1d9521a174f.png"
  },
  62603: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/horse_painting.12933c48f81fbea89684.png"
  },
  62609: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/horse_spawn_orb.e0c42d71bad1d7d461e2.png"
  },
  62613: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/horse_spawner_block_icon.b60d892fcaa92a40ee08.png"
  },
  62622: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/hovercraft.9fb6126c3375d02305ca.png"
  },
  62626: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ice_bridge.1d8ade8d494f9bdb8d5f.png"
  },
  62629: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ice_spined_notothenia.b3baf1619c849a3c0247.png"
  },
  62634: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iceball.38a67d0de1a1a06e94b4.png"
  },
  62639: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iceshelf_skate.06688d9df6854ada2477.png"
  },
  62647: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/icy_sculpin.be5b0990f4da0deed2f6.png"
  },
  62650: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/inactive_radar.a718e3514070abdd8d3f.png"
  },
  62652: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/instant_damage_arrow.b05e176717c7114cc05a.png"
  },
  62658: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/instant_damage_potion.5139be36850dda61d6b5.png"
  },
  62662: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/invisibility_arrow.9b71a0bb4b5656a9e4f7.png"
  },
  62671: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/invisibility_potion.c79f95ef7f995122a9f3.png"
  },
  62675: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_armour_2.386e9a7036c2188fdd31.png"
  },
  62677: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_axe.91d5e73a1c93518dfaf3.png"
  },
  62682: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_blade.281f3c6b0b57622ce78f.png"
  },
  62685: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_boomerang.498f3cf239cc6364c56e.png"
  },
  62692: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_boots.bcd7ddf296bf6c069456.png"
  },
  62698: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_bow.ebcf7bc0b5cbaab8334d.png"
  },
  62701: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_bow_charging_2.f7fce6d0d8a8760e76da.png"
  },
  62705: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_bow_charging_3.b19177f6d044c4b03706.png"
  },
  62711: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_bow_charging_4.4b03a08e0c6958f88522.png"
  },
  62720: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_chestplate.9bbd2c2850fe40d70664.png"
  },
  62729: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_club.aa5aaff10c7c7e83d7de.png"
  },
  62737: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_crossbow.676332ed0aed3a790f84.png"
  },
  62744: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_crossbow_charged.c3c73a209f7d0a852704.png"
  },
  62746: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_crossbow_charging_2.558062e33cea7abcad5c.png"
  },
  62755: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_crossbow_charging_3.609d546a2dc97e46def2.png"
  },
  62764: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_crossbow_charging_4.cc70edaa9fe657dd3909.png"
  },
  62772: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_dagger.ca42b04fd7721a17ae77.png"
  },
  62779: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_enchanting_table.e2191cf201485d25706e.png"
  },
  62783: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_fragment.c1099fa23fa34366fb3e.png"
  },
  62788: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_gauntlets.6fcd04c00a08f55f52cb.png"
  },
  62790: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_goofy_golem_spawn_orb.10a73378b5dd56343342.png"
  },
  62794: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_goofy_golem_spawner_block_icon.1b0761ce1c0c1a826b51.png"
  },
  62798: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_grit.06d496910837cddf3b58.png"
  },
  62801: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_guard.eecc85c91fbd40b4f0ba.png"
  },
  62805: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_guardian_spawn_orb.6312b84b2b1d9a200b19.png"
  },
  62813: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_guardian_spawner_block_icon.54dd0e0c9aab910158d3.png"
  },
  62816: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_hammer.4ee405b0933086fa0657.png"
  },
  62822: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_handle.5f7bffaa2f1524b45137.png"
  },
  62831: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_helmet.d20b095304597a0621cd.png"
  },
  62834: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_hoe.f1865d7925eebc921cb0.png"
  },
  62842: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_ingot.630b7daba5648316bb0d.png"
  },
  62847: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_key.dde9847834df32736175.png"
  },
  62850: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_ladder.12d2cc588d8fadd15e49.png"
  },
  62856: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_leggings.2f0a90de5590970169e4.png"
  },
  62860: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_mace.2f2570baa5917de542d4.png"
  },
  62864: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_pickaxe.6d5a1c814208e26e926e.png"
  },
  62872: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_plate.51baaebb9b07e77f8410.png"
  },
  62880: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_shovel.7e0c723ceff900b4b0e4.png"
  },
  62885: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_spear.25e9bad65f997ca14f26.png"
  },
  62888: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_sword.41d755e470a1b0648b41.png"
  },
  62891: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_trapdoor.72dc4bd162dd8ec15509.png"
  },
  62893: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_trophy.685c637c5aa2764e11d5.png"
  },
  62900: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/iron_whip.a0e726851881718239d1.png"
  },
  62906: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jet_armour_2.58cb19e1cb5a89a9077b.png"
  },
  62913: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jetpack.156c22b6c5f7d1c63904.png"
  },
  62915: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/job_application.3f8a5ff40e11d633909d.png"
  },
  62918: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/john_beef.a15cea2e74b93228302f.png"
  },
  62920: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jump_arrow.0ec7515251d7e1be23a9.png"
  },
  62929: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jump_pad.02a22bc934db5c074d03.png"
  },
  62934: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jump_pad_strong.cfd302db48451003dbb5.png"
  },
  62939: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jump_pad_super.390eb7fa67a132a25f90.png"
  },
  62945: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jump_pad_weak.c5b9f8e81baaf0f74820.png"
  },
  62950: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jump_potion.70a540c780a2c3632a26.png"
  },
  62952: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_door.8eb6ccf53f9e63648785.png"
  },
  62958: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_fence.090916fe628e9113cade.png"
  },
  62962: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_fence_gate.2aa8ff4ebc49f1f6cd1f.png"
  },
  62964: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_item_pedestal.743f105046f57a93fd4b.png"
  },
  62968: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_rod.0b97a88bc65d1d003984.png"
  },
  62974: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_sapling.c7586f4d446df0918462.png"
  },
  62980: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_spinefish.ba80e3fe61ba65b2de99.png"
  },
  62988: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_tall_grass_bottom.e1f103c983be99d8673f.png"
  },
  62991: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_tall_grass_top.73290a2f6ccf0a351750.png"
  },
  62998: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/jungle_trapdoor.b36634024a418df731ee.png"
  },
  63006: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_amethite_armour_2.66c634d7f5dcaccd7bc8.png"
  },
  63009: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_amethite_boots.53e329b03805e7537212.png"
  },
  63012: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_amethite_chestplate.9b9a9e786af0c1e93c75.png"
  },
  63015: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_amethite_gauntlets.1eb3f699abebe4da4f5d.png"
  },
  63022: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_amethite_helmet.4bc0034ce1c66994ef87.png"
  },
  63029: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_amethite_leggings.94fc1c2db86c45071b8c.png"
  },
  63031: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_diamond_armour_2.bc0c2e8fc5503f5659e7.png"
  },
  63034: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_diamond_boots.794fc1b172dfc8b298a6.png"
  },
  63039: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_diamond_chestplate.849bdecc73b143016f39.png"
  },
  63048: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_diamond_gauntlets.5be6b93bf41f5f55e54f.png"
  },
  63055: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_diamond_helmet.c8f839f4ed8a52a3febc.png"
  },
  63058: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/kingly_diamond_leggings.7b8506ded79fda69dc64.png"
  },
  63067: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/knight_heart.8164f3912d464c340968.png"
  },
  63076: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/knight_sword.4fd4bad52de067c60324.png"
  },
  63084: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/knockback_arrow.4dd746ea60e152f8eb0f.png"
  },
  63087: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/knockback_potion.3e7024c2c0459f824c65.png"
  },
  63096: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_aspen.5dfe80eb3f210716f54a.png"
  },
  63102: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_cedar.205a2dbc31ca9736d612.png"
  },
  63110: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_cherry.11edd5731559faf214f2.png"
  },
  63113: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_jungle.89783a0d1d64f75825e3.png"
  },
  63122: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_mango.dbd11028af6c332d0204.png"
  },
  63127: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_maple.d09779afc3f29eea1689.png"
  },
  63133: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_palm.08119819af5787aad08d.png"
  },
  63138: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_pear.29344c0cfba12cefe63e.png"
  },
  63141: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_pine.10627c0e2201b3a6bf44.png"
  },
  63150: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_plum.49e32d0ac8d378d55cfb.png"
  },
  63157: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ladder_spectral.c007d573ac06831b054d.png"
  },
  63165: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/landing_pad.5810368314003d0e9257.png"
  },
  63168: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lantern.8638af99ad9f04c64756.png"
  },
  63177: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lava_bucket.7a5605f75811656fded1.png"
  },
  63180: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lavaflow_trout.b6fbfee56293f9a7c255.png"
  },
  63187: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lavawake_slopefish.feb01482bf39280aba0f.png"
  },
  63191: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/leaf_bed.14bfa7704ef32de533fd.png"
  },
  63199: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/leather.ed898817ca00919b6769.png"
  },
  63206: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lettuce.07a335ceaa07f9954549.png"
  },
  63213: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lettuce_plant_stage0.8909e0dc09b2a9b48ec5.png"
  },
  63220: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lettuce_plant_stage1.4d9fb770d2e35c533a5a.png"
  },
  63225: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lettuce_plant_stage2.31f7c8bd95f1757e5b16.png"
  },
  63234: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_balloon.9f13be37f081168e3136.png"
  },
  63243: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_bed.f65f12155417736e6856.png"
  },
  63249: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_car.43b65e81792eb9f552b8.png"
  },
  63256: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_directional_arrow.682edd663f85ef50eacc.png"
  },
  63262: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_heavy_paintball_gun.877ff361e8cd84efc9a7.png"
  },
  63270: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_kart.e04e3e7c5b5c85b5c712.png"
  },
  63273: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_paint_bow.c18086e08ee3579cddb5.png"
  },
  63276: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_paint_bow_charging_2.de1540c6f0bb73f1d712.png"
  },
  63278: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_paint_bow_charging_3.9ef06f0ad2f89b7df3d0.png"
  },
  63285: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_paint_bow_charging_4.0e538b1e6be17484f5e2.png"
  },
  63291: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_paintball.793ccbdd04b1c17b5dbf.png"
  },
  63297: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_paintball_gun.de5fa1443ac5556fbc9c.png"
  },
  63306: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_popup_tower.80c81f17d01c0ecd2b4d.png"
  },
  63312: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_blue_strongbed.dc232314b4c8cbbb9bfd.png"
  },
  63321: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_balloon.b05c29348af869601dba.png"
  },
  63330: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_bed.98b2ce9f61c6324dbd94.png"
  },
  63332: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_heavy_paintball_gun.7928b581fd5bd077cf2c.png"
  },
  63334: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_kart.c49009ae6f5305d7a317.png"
  },
  63341: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_paint_bow.9de97576367f9d4635b9.png"
  },
  63350: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_paint_bow_charging_2.bf279fe9191db3af8455.png"
  },
  63354: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_paint_bow_charging_3.f931ec2cc443178078d9.png"
  },
  63359: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_paint_bow_charging_4.c83196f13bb521b47fea.png"
  },
  63363: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_paintball.3617ab8223b6d056b98d.png"
  },
  63368: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_paintball_gun.bdd954043e9f864ec613.png"
  },
  63372: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_popup_tower.741c0cfd983aa0bba037.png"
  },
  63377: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_gray_strongbed.d466a9a8d62b5129366f.png"
  },
  63381: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/light_grey_directional_arrow.734c712203f99a9f7e5b.png"
  },
  63389: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lily_of_the_valley.5252d9ae741dc8dc75a3.png"
  },
  63398: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lily_pad.d0d36bdfe34d3284626b.png"
  },
  63407: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_balloon.c6f4edbc2ee82530095f.png"
  },
  63413: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_bed.5aa88b18a9372d675ff0.png"
  },
  63415: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_directional_arrow.0d0810868beda66629fe.png"
  },
  63418: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_heavy_paintball_gun.80e5208b5f6628bb91a4.png"
  },
  63422: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_kart.90fdae630d0f23a1b16b.png"
  },
  63427: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_paint_bow.4576131f28a4d525d53f.png"
  },
  63431: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_paint_bow_charging_2.032923356de0eebddcbd.png"
  },
  63434: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_paint_bow_charging_3.b2e531c02fc61af67fc3.png"
  },
  63443: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_paint_bow_charging_4.cea81c6a599e4fc8df0b.png"
  },
  63445: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_paintball.3a6ab0974b4319880ee9.png"
  },
  63450: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_paintball_gun.40df22df9d1f6dc977c1.png"
  },
  63454: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_popup_tower.c18858c639abab727a27.png"
  },
  63458: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lime_strongbed.f0372d1fdf01ebd2f4ae.png"
  },
  63461: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/logic_board.d48ec2c1e152aee59ddd.png"
  },
  63470: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lucky_armour_upgrade.068700f127a44f55e84e.png"
  },
  63474: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lucky_bomb.2f9d17437a1fdfc6fd73.png"
  },
  63483: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lucky_clover.e3a612e7f48924937ea8.png"
  },
  63485: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lucky_rod.0df93e6188b469d82e79.png"
  },
  63492: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lucky_sword_upgrade.a698ce3c94898b05e6f7.png"
  },
  63500: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lucky_tools_upgrade.64164e25f13d3ee4ca80.png"
  },
  63506: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/lunite.9786c7374506d9d4fcef.png"
  },
  63512: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/machine_hull.1a0c615268519b6a913c.png"
  },
  63515: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/machine_parts.b4ffa197bdf88277ab73.png"
  },
  63520: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_balloon.ce91517e9f2739cf6bd9.png"
  },
  63523: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_bed.c79b2441b65b30bea1d6.png"
  },
  63529: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_directional_arrow.0226f9a507afbb9091fb.png"
  },
  63534: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_heavy_paintball_gun.0918a09e06bb4f538605.png"
  },
  63539: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_kart.826e42e6f42abe05d9a9.png"
  },
  63544: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_paint_bow.46c859154656f35f975f.png"
  },
  63553: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_paint_bow_charging_2.f990de9b954a94ca135f.png"
  },
  63561: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_paint_bow_charging_3.8b7056f03b553efe2a7c.png"
  },
  63567: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_paint_bow_charging_4.2df6757593ace57b535e.png"
  },
  63572: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_paintball.920bd5e79d203206d8c9.png"
  },
  63575: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_paintball_gun.22e7c870ee78ca60786d.png"
  },
  63582: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_popup_tower.258716c673511b064c6d.png"
  },
  63584: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magenta_strongbed.b56357f6c6b09ff30deb.png"
  },
  63590: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magma_golem_spawn_orb.d0f596bb822673d2909d.png"
  },
  63599: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magma_golem_spawner_block_icon.bac7b48ecaaeb6712dc5.png"
  },
  63604: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magma_sardinella.0a271978131ea23f7bc6.png"
  },
  63609: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magma_trout.265c8e3519a82dd6b17d.png"
  },
  63615: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel.317a15e333bf9914f4a4.png"
  },
  63618: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_armour_2.9035cc09ac106f77cc96.png"
  },
  63624: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_axe.2c72da9788561ae992c5.png"
  },
  63630: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_blade.19dc3d18f342d22f4fa7.png"
  },
  63633: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_boomerang.6ab199a0351704f6d8f2.png"
  },
  63641: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_boots.435e6e3d721c1f7e28e0.png"
  },
  63643: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_bow.26305bf21bcbdff4dda8.png"
  },
  63648: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_bow_charging_2.ce2bc50ff519e3397e17.png"
  },
  63652: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_bow_charging_3.c99513acc9e0dc1d15ea.png"
  },
  63654: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_bow_charging_4.dbac1f42f01f48ebcd9f.png"
  },
  63661: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_chestplate.bef4ffb6fd34c5d86a7a.png"
  },
  63668: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_club.13957d615370f98ce4f7.png"
  },
  63674: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_crossbow.52fbe06b5bbf1d3cdd8f.png"
  },
  63683: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_crossbow_charged.c008b9c4ba8d2605b85c.png"
  },
  63691: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_crossbow_charging_2.db0fb6ac91992ffbb08b.png"
  },
  63696: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_crossbow_charging_3.6d53748fe43048a41ecc.png"
  },
  63701: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_crossbow_charging_4.c58d502709596729af7b.png"
  },
  63703: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_dagger.40a3ce58a1a8baec5262.png"
  },
  63706: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_fragment.8085df3ed967ce6c8041.png"
  },
  63710: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_gauntlets.95b2a9e3b573688efa09.png"
  },
  63718: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_guard.841609ffb45cfd8de0dc.png"
  },
  63726: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_handle.84050f0dbc310d21620d.png"
  },
  63732: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_helmet.adffd7a0ce7a1add8b2e.png"
  },
  63740: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_hoe.370f274cc5e0a986d087.png"
  },
  63742: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_leggings.546f08e81088cd7b42fb.png"
  },
  63751: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_mace.08184454186de4b99ab4.png"
  },
  63755: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_pickaxe.cdabc2bc751df15eff9f.png"
  },
  63757: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_shovel.2adfa734696c6862ed1a.png"
  },
  63760: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_spear.2cb480f9328c7a3b1621.png"
  },
  63762: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_sword.edcf29994b3526c7f713.png"
  },
  63770: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmasteel_whip.c2f8db8e74da36be3882.png"
  },
  63779: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magmaward_fuel.d3d133d7babf70fdbe3d.png"
  },
  63782: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mangler_catfish.07311abadc6ad6f7b579.png"
  },
  63784: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mango.3cee1dbc3b6263832f66.png"
  },
  63792: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mango_door.9cc36d2b23a708d058c4.png"
  },
  63798: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mango_fence.73c0b324251e1aa8a1cc.png"
  },
  63804: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mango_fence_gate.557aa1c1839617ccd592.png"
  },
  63808: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mango_item_pedestal.3e3861ef96db2bcaf1f2.png"
  },
  63812: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mango_sapling.a836ce41bd0641a70a34.png"
  },
  63821: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mango_trapdoor.79d65be7c4cd0fa0dd50.png"
  },
  63826: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mangrove_herring.c5b7717317ef37c2598b.png"
  },
  63832: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/maple_door.9bf53afd57178f4f3508.png"
  },
  63840: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/maple_fence.439e7c2ab5f08a88ab03.png"
  },
  63842: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/maple_fence_gate.542d0978befc20075121.png"
  },
  63851: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/maple_planks_bridge.37bff8ffdbc437bdb26d.png"
  },
  63853: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/maple_sapling.a458078d59cdff34be51.png"
  },
  63861: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/maple_trapdoor.7574633dcfd9d0918925.png"
  },
  63865: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/marbled_moray_cod.fe26a4263661883fa2c0.png"
  },
  63874: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/master_rod.2c98abc19ee54cd885bb.png"
  },
  63878: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/meaty_bone.17e91c9c2074b2388482.png"
  },
  63885: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/medkit.7ca0708ea06db0f7e272.png"
  },
  63891: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/melon_seeds.51629833033112778929.png"
  },
  63896: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/melon_slice.c2d096876e380e6ce746.png"
  },
  63899: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/merger_pipe.b9c3b5f866fbeaa370e5.png"
  },
  63901: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/messy_stone_bridge.aa0661a3021594ac2230.png"
  },
  63907: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/military_armour_2.1910115f4dc8c0fb4066.png"
  },
  63909: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/military_boots.0ed34c9c6f1c9623bf7f.png"
  },
  63912: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/military_chestplate.602f984125d90397defa.png"
  },
  63915: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/military_gauntlets.95080aa86c803ea1172e.png"
  },
  63924: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/military_helmet.b49163199cb684b64b55.png"
  },
  63933: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/military_leggings.5bdb6cc77c3ce8a9dc6c.png"
  },
  63940: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/milk_arrow.8a1cc030ef9e6956af6d.png"
  },
  63942: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/milk_potion.2772e3a429a914c1ecfa.png"
  },
  63949: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mining_grenade.77eb7a023d82672e747f.png"
  },
  63952: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mining_helmet.a9dd1e2469c4778d40d2.png"
  },
  63956: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mining_yield_arrow.f13c464d78428ad7ef9d.png"
  },
  63964: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mining_yield_potion.a4c6e247c0efbfd54517.png"
  },
  63972: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mireback_carp.d286cf77cbdc02b128ff.png"
  },
  63974: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mob_cage.d89e6c03044e1699536a.png"
  },
  63982: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mob_cage_filled.851b53905f2fad9c7568.png"
  },
  63988: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mob_capsule.0e43f0c427ae21b04a45.png"
  },
  63991: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mob_capsule_filled.a86991bd71a4d0b50cc8.png"
  },
  63997: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mob_catcher.8755eff46c366e066aa2.png"
  },
  64001: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/molten_cog.e8d1818a1d5971857b23.png"
  },
  64007: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/molten_lotella_cod.6545717570a3cf7529c5.png"
  },
  64012: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/molten_magma_rod.110843ea867f6d50e9a4.png"
  },
  64021: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/monster_truck.3b2d34711b676d4af8f7.png"
  },
  64029: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonfish.09e71b06433f9c93b10e.png"
  },
  64031: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonlit_boomerang_fish.793e53e9186e336b4d1d.png"
  },
  64036: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone.53034e43ee1bdd5e6646.png"
  },
  64045: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_axe.c940eea3190bb3e135ef.png"
  },
  64050: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_blade.0ca9c14de61728a64add.png"
  },
  64052: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_boomerang.7b940f9577a824893a4a.png"
  },
  64055: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_club.e13ccc5c3fb04d9054a7.png"
  },
  64059: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_dagger.384327d0f5840d91a4b0.png"
  },
  64068: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_dust.1bb5e91ff17e296a9c87.png"
  },
  64072: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_fragment.98b9a171d520ab3f88ab.png"
  },
  64079: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_goofy_golem_spawn_orb.3f2b872552467a445e83.png"
  },
  64081: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_goofy_golem_spawner_block_icon.d06f4a30ed26ef3ec6d7.png"
  },
  64088: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_guard.894395d1a99464e27211.png"
  },
  64092: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_guardian_spawn_orb.0904d5ba999e783a528c.png"
  },
  64095: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_guardian_spawner_block_icon.43ee3c73c6473be6cf8d.png"
  },
  64100: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_handle.9819b8a9d727356bd8b1.png"
  },
  64103: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_mace.7cfd7bc7eba616c84b50.png"
  },
  64105: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_orb.7d625ad288e4092b5e21.png"
  },
  64108: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_pickaxe.15d466da78db2f58a668.png"
  },
  64110: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_pupfish.ef24f3a92c2a09e85d20.png"
  },
  64119: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_remote.226d30203895b8c14dd1.png"
  },
  64121: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_remote_explosive.07b532b0faca595bed52.png"
  },
  64129: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_spear.9f325cdcb51486a4d224.png"
  },
  64131: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_sword.15f4fc0e1a31f82d45b9.png"
  },
  64134: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_trophy.7bd12258d830ecc4d28f.png"
  },
  64140: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/moonstone_whip.ae0392d883fed5af7502.png"
  },
  64148: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mossback_arapaima.98ee59345075f34df56b.png"
  },
  64150: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/motor.7ae0b21856024d2d713f.png"
  },
  64153: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/motorcycle.4d17e12676bf8e91b20a.png"
  },
  64158: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mudbelly_tilapia.0922bff9026e0a989ea3.png"
  },
  64167: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mudline_perch.2f8c097dadfa53c786db.png"
  },
  64175: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/murk_stingray.857814a6de63742f305d.png"
  },
  64180: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/murkborne_ray.d9b1566742c5af0a867f.png"
  },
  64184: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/muscle_car.ac65a393c8ed01ac6a2f.png"
  },
  64188: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mushroom_soup.5aeee1e2a1f607343f77.png"
  },
  64193: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mythic_rod.675af9b28b9b0e3f0e79.png"
  },
  64198: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/name_tag.122967d8e95cca77ca89.png"
  },
  64206: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/needlefish.5c66b23a5782e3625911.png"
  },
  64208: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/net.d475635049459ae3f79f.png"
  },
  64211: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/netherite_hoe.60f0121a3f8f045ce76d.png"
  },
  64219: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/night_vision_soup.0854474fa4ffd52e5274.png"
  },
  64222: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nomai_moray.9d5cf729df945d003b17.png"
  },
  64227: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/northern_wolffish.7436105ed52af7a25335.png"
  },
  64236: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard.ef4c76d6b8cc4e7c0d3a.png"
  },
  64240: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing.562a8fe6a034a1a63fcb.png"
  },
  64244: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing_bottom.10da96bd20e85d7ee15f.png"
  },
  64247: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing_bottom_left.df09343429ce0e0f6f42.png"
  },
  64254: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing_bottom_right.df09343429ce0e0f6f42.png"
  },
  64262: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing_left.7d0d03805de895cdb3da.png"
  },
  64266: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing_leg.c58f733f9d0a56bd4c3e.png"
  },
  64273: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing_right.7d0d03805de895cdb3da.png"
  },
  64276: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing_top.940ddbdcc38372806e31.png"
  },
  64280: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing_top_left.06bbf922e40737b837a4.png"
  },
  64289: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_standing_top_right.06bbf922e40737b837a4.png"
  },
  64295: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_wall.562a8fe6a034a1a63fcb.png"
  },
  64304: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_wall_bottom.10da96bd20e85d7ee15f.png"
  },
  64306: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_wall_bottom_left.df09343429ce0e0f6f42.png"
  },
  64308: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_wall_bottom_right.df09343429ce0e0f6f42.png"
  },
  64311: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_wall_left.7d0d03805de895cdb3da.png"
  },
  64316: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_wall_right.7d0d03805de895cdb3da.png"
  },
  64322: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_wall_top.940ddbdcc38372806e31.png"
  },
  64328: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_wall_top_left.06bbf922e40737b837a4.png"
  },
  64332: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/noticeboard_wall_top_right.06bbf922e40737b837a4.png"
  },
  64335: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_armour_2.95308fcd32a39abdc055.png"
  },
  64343: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_blade.d507da7d50dff321becc.png"
  },
  64352: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_boots.e5be5dbb705fe7bdd0da.png"
  },
  64358: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_chestplate.1bd896fbf4ec720f7db3.png"
  },
  64365: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_gauntlets.b00ab10809fa7b737c4e.png"
  },
  64369: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_helmet.ad04e169a2db5c28c1be.png"
  },
  64373: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_jet_armour_2.03c5ce5972d2562b9717.png"
  },
  64380: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_jetpack.9c0373b28831d1b5672f.png"
  },
  64382: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_leggings.43b820baaa823dbd20c0.png"
  },
  64387: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_matter.338519c1b6b62f1d2c7b.png"
  },
  64394: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_multitool.70a9dbd623ed2e671b41.png"
  },
  64397: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_trophy.49abcd0abffebf4f1cea.png"
  },
  64402: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_upgrade.ccc65b9340a3d124be67.png"
  },
  64404: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/nova_wrench.2e406257332cdf48e0da.png"
  },
  64410: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/oak_boat.239280fa7d4f9d416cc1.png"
  },
  64415: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/oarfish.c0fe1df093abd7884a3e.png"
  },
  64422: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/oats.f5f4f62233fdbc35e1ce.png"
  },
  64428: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/obsidian_boat.1eaf502e4a8bd95edb7c.png"
  },
  64435: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/obsidian_rod.587eb112eeefd452454c.png"
  },
  64441: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/off_roader.f340569ecc42485d86b9.png"
  },
  64444: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/omelette.7a1343ef487642cf0d44.png"
  },
  64451: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/onion.623ce9f5a7d0a9d1c501.png"
  },
  64459: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_balloon.fc11812ae0a7d7e19dc9.png"
  },
  64461: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_bed.db8f0660212364cf27ba.png"
  },
  64464: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_directional_arrow.152d06a7d863ef407deb.png"
  },
  64472: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_heavy_paintball_gun.161e9e423e70b2bad5d4.png"
  },
  64481: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_kart.fbf82acd81be7b80179b.png"
  },
  64489: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_paint_bow.4a297eece9b95cc641e1.png"
  },
  64496: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_paint_bow_charging_2.8c75e65a7b210c00c2e2.png"
  },
  64499: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_paint_bow_charging_3.96402d9798c0d9efe0f6.png"
  },
  64506: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_paint_bow_charging_4.47eaa50c1ba66ac1bcee.png"
  },
  64508: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_paintball.138fa23d300b63604b6b.png"
  },
  64514: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_paintball_gun.ccc5b4c1485d17250f93.png"
  },
  64517: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_popup_tower.fb9873a5070a58f68975.png"
  },
  64520: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_strongbed.9a6f106303cb17a9af3a.png"
  },
  64524: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/orange_tulip.e718114316934958b914.png"
  },
  64527: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/ore_lens.ad50f62f3d772160c543.png"
  },
  64533: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/oxeye_daisy.ad1246a1daa7482659c3.png"
  },
  64537: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/paleice_rockcod.61db920b4fbe6caf9a64.png"
  },
  64540: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/palm_door.69f2cfc9e030e1d5dfb5.png"
  },
  64549: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/palm_fence.cb911e3dd33ed847de86.png"
  },
  64557: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/palm_fence_gate.27c561e2beaf0a3c89d4.png"
  },
  64563: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/palm_item_pedestal.41521f4421eb2bc28092.png"
  },
  64569: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/palm_sapling.c7e56e9bb507d43b16b1.png"
  },
  64574: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/palm_trapdoor.5d44053227da3c895981.png"
  },
  64579: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/parsnip_plant_stage0.3886f29c84ee49ee9c2d.png"
  },
  64587: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/parsnip_plant_stage1.9acc86279b7fdb9e99ac.png"
  },
  64594: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/parsnip_plant_stage2.b4375bdff91b92cc522e.png"
  },
  64601: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pear.67351d7685fb2b75f046.png"
  },
  64608: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pear_door.00b00826ddb87555e75d.png"
  },
  64610: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pear_fence.57d245e574381faa477f.png"
  },
  64614: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pear_fence_gate.b401ee0c1f7221e1da29.png"
  },
  64617: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pear_item_pedestal.091b4192b5d1152688f1.png"
  },
  64621: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pear_sapling.bb7f9fe03cbd3a03c351.png"
  },
  64628: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pear_trapdoor.014ed69c3f7390648bb3.png"
  },
  64633: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pearlescent_moonfish.125f28e1174b9b52042e.png"
  },
  64641: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pebble.48bd7148b88b8329ac9b.png"
  },
  64648: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/permafrost_halibut.c0ba5891a65dd3ce5b29.png"
  },
  64654: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pig_painting.a2540f2d06cfd59e4358.png"
  },
  64661: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pig_spawn_orb.c8abf4f3de4ad38a58ed.png"
  },
  64670: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pig_spawner_block_icon.561f84c2d0c646925025.png"
  },
  64674: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pine_door.8af6576b8d5101084776.png"
  },
  64683: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pine_fence.4410a5caf400feba4b42.png"
  },
  64692: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pine_fence_gate.b879351a630c059754b5.png"
  },
  64701: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pine_fern.9246ba38000c33971c01.png"
  },
  64710: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pine_grass.9339a2186b62aeb03004.png"
  },
  64715: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pine_item_pedestal.bab2be7439b72017b940.png"
  },
  64718: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pine_sapling.e81e6472ff1caec8e047.png"
  },
  64726: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pine_trapdoor.29ed7cdf1e177046bf01.png"
  },
  64728: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_balloon.25aa219678dc47403522.png"
  },
  64734: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_bed.de3d4b127a9c02e0c96e.png"
  },
  64738: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_directional_arrow.e69ebd259b262a31ebdd.png"
  },
  64745: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_heavy_paintball_gun.def6712ae98a6e60e686.png"
  },
  64752: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_kart.4cfc48c51491cdd31b74.png"
  },
  64760: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_paint_bow.f396cfe6743d31fe2927.png"
  },
  64769: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_paint_bow_charging_2.67f53c4a028fcab475e1.png"
  },
  64778: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_paint_bow_charging_3.ffd8a430997e2f0acf81.png"
  },
  64781: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_paint_bow_charging_4.188035862031d6abc9ee.png"
  },
  64783: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_paintball.55870b5ed2e1d6b1c0b2.png"
  },
  64792: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_paintball_gun.dd705aa4b029885f8653.png"
  },
  64794: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_popup_tower.65f6d28c38ce05d18171.png"
  },
  64800: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_strongbed.304aeb693f29dcf93dc6.png"
  },
  64803: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pink_tulip.f6463eb4309d4df8c87c.png"
  },
  64812: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pipe.1e45178e4070e1014ae0.png"
  },
  64814: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pithead.9a958116c62347adb345.png"
  },
  64822: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/placeholder.fc4ffe2bcb99a26e6461.png"
  },
  64827: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/plum.49b0918d08837eb1c8d1.png"
  },
  64829: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/plum_door.77d579f30c46300f1397.png"
  },
  64836: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/plum_fence.4c1a9525878183e80bd9.png"
  },
  64845: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/plum_fence_gate.cd8f798fa4064445ff6d.png"
  },
  64851: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/plum_item_pedestal.1cb5e3a9cb21b0d5374e.png"
  },
  64855: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/plum_sapling.74d8cd91e65bb5d1ed70.png"
  },
  64858: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/plum_trapdoor.df2226f024c1cf4d20a9.png"
  },
  64867: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/plutonium_pellet.9a5208bece3a4f0ea452.png"
  },
  64872: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pocket_terminal.a909e4fbb2cf52078f34.png"
  },
  64874: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/poison.590465b6aed70dea091b.png"
  },
  64876: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/poison_arrow.b7e2d87836c44460a1b9.png"
  },
  64881: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/polarflash_electron.5e602f007ba346349107.png"
  },
  64888: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/police_car.ff78a8ee0f01add15c06.png"
  },
  64895: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/poop.42538b1fa350d78e6843.png"
  },
  64898: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/poppy.30e041818d6d868c6eb9.png"
  },
  64900: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/porridge.16cd43f2d423d3d53b18.png"
  },
  64902: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/potato_plant_stage0.2788be967438450ff282.png"
  },
  64905: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/potato_plant_stage1.55123fd2e713e229625f.png"
  },
  64909: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/potato_plant_stage2.c2f1df6b4551ab514e5f.png"
  },
  64913: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/potato_seeds.14a5d53378955824aff8.png"
  },
  64921: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/potion.859cb589bf0cd9460b27.png"
  },
  64925: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/potion_table.c8292102dcaf609bd86a.png"
  },
  64933: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/power_coupler.d814466f0553a5b97c73.png"
  },
  64937: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pull_charm.9aeea4c0fc4a8b377ebd.png"
  },
  64940: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pumpkin_pie.ef2e27d7aaec9ae0873d.png"
  },
  64945: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pumpkin_seeds.1b18683b84fc9908aa7b.png"
  },
  64949: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_balloon.a27969598a466d131a73.png"
  },
  64951: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_bed.d2baf8c9c0c641859f9b.png"
  },
  64953: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_directional_arrow.67152b342bc83accafd1.png"
  },
  64956: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_heavy_paintball_gun.6d014958c16758ff9be0.png"
  },
  64959: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_kart.cc7e821390717412defe.png"
  },
  64961: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_paint_bow.8b6e7f1ace495daa6641.png"
  },
  64970: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_paint_bow_charging_2.7d6a8f0c0aee6b5d0b8b.png"
  },
  64977: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_paint_bow_charging_3.0484f0cda38b6a497583.png"
  },
  64981: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_paint_bow_charging_4.3ceb76aa6dbbd9916406.png"
  },
  64984: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_paintball.5b5004337aa33e6ffad8.png"
  },
  64988: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_paintball_gun.3b4f7131f7bd48da454f.png"
  },
  64997: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_popup_tower.ef7e10bf29621d4372b9.png"
  },
  65005: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/purple_strongbed.2c7d392b4cc6c4d88b05.png"
  },
  65013: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pyroclast_eel.10cb62f9b95e3b50944c.png"
  },
  65022: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pyroscale_grouper.60e8dfb028ebea29880a.png"
  },
  65026: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/radiant_spark.61ade2b8a7f271413397.png"
  },
  65035: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rainbow_guppy.83414c8d9abc73f2dfa0.png"
  },
  65040: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_beef.2365fe5a957fe6b1162e.png"
  },
  65043: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_copper.65f1be3cea04ce549330.png"
  },
  65046: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_gold.d36356c3f526b0a89d97.png"
  },
  65051: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_iron.5ed058fa5b57a7fdece8.png"
  },
  65058: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_mutton.4ec1eca0b702db1146b5.png"
  },
  65062: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_porkchop.4b9461ebcb01f412a82b.png"
  },
  65071: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_potato.c05f247486bd3ea3b5d8.png"
  },
  65078: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_uranium.c74de8f10aa416533895.png"
  },
  65083: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_venison.2b7acfc7976950eb0932.png"
  },
  65092: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/raw_voltite.0485db6ebc869c6453cd.png"
  },
  65098: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/reactor_blueprint.d9b6b2d96bfd4cd33a2b.png"
  },
  65104: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/recall_beacon.d3eac26d8532c77206e2.png"
  },
  65107: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_balloon.5f71a5dcf67a71302070.png"
  },
  65112: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_bed.dd086220dfe1243d53eb.png"
  },
  65120: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_cabbage.3057b8abf4a125d9b794.png"
  },
  65122: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_cabbage_stage0.be41914ec5488e190bb9.png"
  },
  65130: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_cabbage_stage1.8ce9374d81b2d97e0fdd.png"
  },
  65138: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_cabbage_stage2.caf6e59b98605c8b68d4.png"
  },
  65147: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_directional_arrow.504dfd4c76694953b387.png"
  },
  65156: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_heavy_paintball_gun.127639b9823c41d9cbb5.png"
  },
  65160: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_kart.b741395448221ae9f81d.png"
  },
  65165: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_mushroom.3f8d0b597caf1a064b78.png"
  },
  65168: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_paint_bow.5a9f839d8d6cb2730377.png"
  },
  65171: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_paint_bow_charging_2.a1a2a4e20e7fb584cbf5.png"
  },
  65173: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_paint_bow_charging_3.bae784cfde730a5c02a3.png"
  },
  65175: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_paint_bow_charging_4.c482a409d1294e6e8668.png"
  },
  65183: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_paintball.32461509920eaaa64495.png"
  },
  65186: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_paintball_gun.4a36176d8be969ea2487.png"
  },
  65191: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_popup_tower.f0274af4cc0494119a1c.png"
  },
  65197: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_present.a90c04b391d0c649a7cc.png"
  },
  65201: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_pyreside.74720a1f057e35a4ab3d.png"
  },
  65206: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_snapper.5a40c3d12f6434bd2177.png"
  },
  65212: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_strongbed.1018853d157017b0eb51.png"
  },
  65221: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/red_tulip.dc171a26716ddeb5724a.png"
  },
  65226: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/reedglass_minnow.84eb745343fedeb692f5.png"
  },
  65234: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/reef_sardine.cc44869a0ac9a77853ae.png"
  },
  65240: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/regen_arrow.deefed26444a6481b4eb.png"
  },
  65246: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/regen_potion.3a2ff886a4bef79017db.png"
  },
  65251: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/reinforced_ball.ed1af82829c3ef758985.png"
  },
  65257: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/reinforced_pebble.b4e8b79c221d3c201f6b.png"
  },
  65260: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/relay_coil.aa52f7926823d2076c8e.png"
  },
  65265: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rice.ab55aae9cf7f73bdb22e.png"
  },
  65267: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rice_seeds.096b587ed340d399b525.png"
  },
  65274: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rimesnouted_lancetfish.fbf4d5167e70fd058f2f.png"
  },
  65279: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/roast_dinner.4324fef2708203f2ab0f.png"
  },
  65286: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rocket.bb91415b269ccacdd317.png"
  },
  65292: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/root_flounder.14283c1f3d2a5718d02f.png"
  },
  65299: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/root_perch.5d140eae059a019efcb4.png"
  },
  65303: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rotslab_eel.f2ff7dfdf15085e60309.png"
  },
  65311: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rotten_brain.e808bf985c93f347827b.png"
  },
  65313: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rotten_flesh.8bab1d95d1e474f45943.png"
  },
  65318: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rpg.087386949f66b195ef8d.png"
  },
  65326: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite.c9b43f2bd4f391eca7ee.png"
  },
  65331: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_armour_2.d1f88a635f6869ab5b5f.png"
  },
  65334: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_axe.6fd6079c538321d31efc.png"
  },
  65336: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_boomerang.b8016511f93eee323f8a.png"
  },
  65344: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_boots.edea544e483de4d53464.png"
  },
  65353: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_bow.72d07b9dd7593e68bf60.png"
  },
  65355: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_bow_charging_2.50a82b8e0dbcde08c0e3.png"
  },
  65357: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_bow_charging_3.1d77b296937a73513ba2.png"
  },
  65365: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_bow_charging_4.14515eed4d1cda3ab87e.png"
  },
  65369: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_chestplate.e88632a70105b35f64e1.png"
  },
  65371: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_club.1364741167171f1c0cf8.png"
  },
  65375: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_crossbow.56adf7fc47a95d3ba955.png"
  },
  65377: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_crossbow_charged.425b8a2090cad922b163.png"
  },
  65385: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_crossbow_charging_2.59421060346a3a791d4c.png"
  },
  65391: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_crossbow_charging_3.52078e43d2ad39dbe4ce.png"
  },
  65395: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_crossbow_charging_4.12c79e65838321451cf0.png"
  },
  65398: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_dagger.12fe6b52d3d15c5266a3.png"
  },
  65400: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_fragment.5e408ffa5300fb72cb72.png"
  },
  65404: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_gauntlets.20f97a9491bd95e02674.png"
  },
  65410: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_helmet.d27f4f4f76b79c1445e2.png"
  },
  65417: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_hoe.974f22a494f15eaff3ee.png"
  },
  65426: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_leggings.323987b891c6b6706f40.png"
  },
  65429: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_mace.2d13d1dfd00a569beaa8.png"
  },
  65437: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_pickaxe.ffc82852201589cfde41.png"
  },
  65439: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_shovel.44f354833f7725cc8a60.png"
  },
  65441: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_spear.6cdc5f045e1972bf7270.png"
  },
  65447: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_sword.ad812456b131357eda73.png"
  },
  65450: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rubellite_whip.c9f3c402079df681d7c3.png"
  },
  65458: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rust_scad.171cfd4441431b188adc.png"
  },
  65461: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/rusty_rod.53c52abb9e4cd1efb757.png"
  },
  65468: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/saddle.4e1c3c296ffec6cda94f.png"
  },
  65474: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/salad.f78baeeddba4e9dbdfc1.png"
  },
  65479: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/salvaging_table.f7cde993601e083ae6ae.png"
  },
  65486: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sandbelly_piranha.f634aa245f2b6846ecfc.png"
  },
  65493: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_armour_2.53da1e527c48b877866b.png"
  },
  65499: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_blade.3d37b4381ec57c7c5f12.png"
  },
  65508: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_boots.0df60f839f45d53b57db.png"
  },
  65514: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_bow.dd2193ccfeb79156b67a.png"
  },
  65519: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_bow_charging_2.64d23989c5581badc951.png"
  },
  65521: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_bow_charging_3.b9906f0f7a99a367cc55.png"
  },
  65525: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_bow_charging_4.1ee4cad3a24bbd3e1fe9.png"
  },
  65528: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_chestplate.3d33e8b8ffaafdfad9e6.png"
  },
  65537: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_club.8112caa407a0a101e707.png"
  },
  65539: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_crossbow.b90ddc1c846009091ba4.png"
  },
  65548: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_crossbow_charged.9ae206c3e357ce57d167.png"
  },
  65552: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_crossbow_charging_2.bbc17660c08b1ebaa13a.png"
  },
  65554: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_crossbow_charging_3.04b89d8961bcb278525f.png"
  },
  65561: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_crossbow_charging_4.c4fd7aff9a20b604da0a.png"
  },
  65567: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_dagger.e9a03cf00945c12ee497.png"
  },
  65570: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_gauntlets.2164cd9bf622609b5cf2.png"
  },
  65579: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_guard.747bd5a026191ba18981.png"
  },
  65581: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_handle.3cc085b00ad4551b6418.png"
  },
  65589: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_helmet.40a85d105b48c28c33d9.png"
  },
  65592: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_leggings.b90eae4d3ba00a399cb2.png"
  },
  65601: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_mace.78a1285b1b00da59b024.png"
  },
  65603: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_shard.4b0a9960a7d2d39dd11f.png"
  },
  65611: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_spear.31a12491a9388c79ad41.png"
  },
  65618: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_staff.ff065da93ff186040e17.png"
  },
  65621: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_sword.15c4480450068a1ea085.png"
  },
  65624: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sanguine_whip.71f69ef8fa8f286ac406.png"
  },
  65626: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/scorched_sunfish.6e15267e9ec642473c55.png"
  },
  65632: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/scored_dace.559abc15d3b6d26fefcd.png"
  },
  65640: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/seahorse.e1a0a3847cc122b63fd2.png"
  },
  65644: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite.39bb3275f6eb7115a365.png"
  },
  65653: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_armour_2.63f0a58c09752e15be49.png"
  },
  65662: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_axe.4c01b433c6a91ba72b7c.png"
  },
  65671: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_boomerang.5f896e2185e8fa2732ce.png"
  },
  65679: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_boots.2fea43759c52564ebd5c.png"
  },
  65686: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_bow.750c732c11edab42da07.png"
  },
  65690: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_bow_charging_2.df21d5dd980874fe3f45.png"
  },
  65695: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_bow_charging_3.b002edadbe62a0169c32.png"
  },
  65700: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_bow_charging_4.a9500f42e19fb7d02c0b.png"
  },
  65709: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_chestplate.af6ccfe43b31ace2ebbc.png"
  },
  65715: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_club.bd6b497f5825765a2e3b.png"
  },
  65719: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_crossbow.39cf10b238a3af26d76b.png"
  },
  65721: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_crossbow_charged.e205a92f7e000fc4005c.png"
  },
  65724: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_crossbow_charging_2.f1351798997b4e6c0d19.png"
  },
  65732: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_crossbow_charging_3.9c0beb54b899464b96a3.png"
  },
  65735: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_crossbow_charging_4.f2198bfb354193c0b71e.png"
  },
  65741: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_dagger.258527aa60ae9ee551fe.png"
  },
  65749: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_fragment.85b44e556bbf44d2e705.png"
  },
  65753: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_gauntlets.d62406c9809857007efb.png"
  },
  65762: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_helmet.1acc1a75ba5bf5ea2425.png"
  },
  65771: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_hoe.553e71a1609dfdd50ac8.png"
  },
  65775: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_leggings.54a5999c62687bbb2588.png"
  },
  65784: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_mace.5e9ee5b7dcda993ada87.png"
  },
  65786: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_pickaxe.a4d0f9d42e8c35143be8.png"
  },
  65789: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_shovel.3f3950f715cc001b4966.png"
  },
  65791: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_spear.90ba6108a1f4aa322b51.png"
  },
  65797: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_sword.789785891e276d7bd616.png"
  },
  65804: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/serpentite_whip.c56033b5493c7eecaeeb.png"
  },
  65807: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/shadeback_ray.0da74cbe3cc0f9ee57b6.png"
  },
  65814: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/shadow_rose.9780b0d37b88f705d599.png"
  },
  65816: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/shears.318f76bfb9072a2c2a39.png"
  },
  65823: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sheep_painting.92a16b60c6719e40ceea.png"
  },
  65828: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sheep_spawn_orb.225089a660ab5d5640f8.png"
  },
  65833: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sheep_spawner_block_icon.4ad5e868df6d2709aa8f.png"
  },
  65835: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sheeps_milk.0e916e45b0da96e6d503.png"
  },
  65844: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/shield_arrow.adfc93b3d7cd7a516604.png"
  },
  65847: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/shield_potion.56147717d258b882279e.png"
  },
  65850: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/showcase.f142283e352f5044d5ee.png"
  },
  65855: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/siege_core.38778b47a11d63cd426a.png"
  },
  65861: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/silver_dragonfish.33f4b523d8cba1730f7f.png"
  },
  65869: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sky_pack.14751e0c521f66e1e25c.png"
  },
  65874: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/slime_spawn_orb.421e4f8cb326c30bf640.png"
  },
  65881: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/slime_spawner_block_icon.da9acc5353ef468460a3.png"
  },
  65886: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/slime_trail.c3c43b8cf45fe5324fb9.png"
  },
  65888: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/slowness_arrow.636e1928b3087229a585.png"
  },
  65896: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/slowness_potion.b9c5dc669a75773c160b.png"
  },
  65903: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_cactus.db4b875acd802ae1191b.png"
  },
  65911: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_black_icon.9103c47fd98c0be0e3f2.png"
  },
  65918: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_blue_icon.968883453165a1ee4b57.png"
  },
  65923: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_brown_icon.739f837b3e378af76a1d.png"
  },
  65930: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_cyan_icon.6f84113e55d70b403452.png"
  },
  65936: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_gray_icon.b5210536165dedaaeb97.png"
  },
  65938: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_green_icon.8615ac082e2f83548c86.png"
  },
  65943: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_light_blue_icon.aaeae788c1236fa73084.png"
  },
  65951: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_light_gray_icon.fdef231e7e8ca445a65e.png"
  },
  65953: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_lime_icon.2025cbdaf7f8cd39b515.png"
  },
  65956: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_magenta_icon.6a96b5701da8bce867f3.png"
  },
  65962: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_orange_icon.93a3c82d1c11e310a2b2.png"
  },
  65967: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_pink_icon.bc575cd3f92abb8ef41e.png"
  },
  65973: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_purple_icon.5824f6f411c67c90f87d.png"
  },
  65980: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_red_icon.c75e45b584848c25a6dc.png"
  },
  65986: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_white_icon.f2ed64eeda4a3da3a42a.png"
  },
  65992: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/small_pod_yellow_icon.1e1cefe81360e7865b49.png"
  },
  65998: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/smoke_grenade.e890d234f18e70948cf1.png"
  },
  66002: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/snakehead.f2c74f314068e19456c0.png"
  },
  66004: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/snow_haddock.7ca1bb50667f7c0a5a08.png"
  },
  66008: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/snowball.f9b83057782f8e2ae9cc.png"
  },
  66012: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/snowdash.1a7648ba61f9d6014fa8.png"
  },
  66017: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/solar_panel.4eed061c3743c5f64260.png"
  },
  66024: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_armour_2.ffdb4ab204f4a7c778c0.png"
  },
  66028: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_boots.1a8a5304fd3f49480643.png"
  },
  66037: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_bow.10b31301458b3b372388.png"
  },
  66046: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_bow_charging_2.f2c4e9ae8a07b4991f6b.png"
  },
  66048: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_bow_charging_3.6015a5589a9c35a88883.png"
  },
  66053: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_bow_charging_4.285d687584bb9a511451.png"
  },
  66062: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_chestplate.e7a7cbad47fa3b7e526b.png"
  },
  66066: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_club.94ebc5fa9b92b26661b1.png"
  },
  66073: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_crossbow.4c2d1ca34471917a7b26.png"
  },
  66081: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_crossbow_charged.f73b4762fc1c2d611bc4.png"
  },
  66087: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_crossbow_charging_2.619637d809feed3bcc68.png"
  },
  66094: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_crossbow_charging_3.9a9e4d704e0552be13c9.png"
  },
  66099: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_crossbow_charging_4.c2e862ebe6f85c168690.png"
  },
  66106: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_dagger.1474632923906a9b28b8.png"
  },
  66112: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_door.0026087bc4226bda23eb.png"
  },
  66114: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_fence.0dc78c11fe927a448f5d.png"
  },
  66118: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_fence_gate.9a4ae63100acd36254e6.png"
  },
  66127: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_gauntlets.1ab9578b7ab08d58f981.png"
  },
  66131: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_grass.16aa1c506434ba29d2ef.png"
  },
  66134: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_helmet.a6e9d367d2146c47aad0.png"
  },
  66142: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_item_pedestal.5c981580bad214e7df9c.png"
  },
  66151: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_leggings.3cf407408a30962cdd27.png"
  },
  66153: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_mace.50c11d32a43b0a47fdb6.png"
  },
  66160: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_sapling.789fd28d738c93ece82f.png"
  },
  66165: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_shard.fffeb7e8c6a20f948f83.png"
  },
  66172: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_spear.c713bca9231175745703.png"
  },
  66181: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_staff.db1e821f211dfd64a266.png"
  },
  66187: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_sword.468e046d73691217296c.png"
  },
  66191: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_trapdoor.25d477d58844f722654d.png"
  },
  66198: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spectral_whip.4eda2aaeb7867d8189fb.png"
  },
  66200: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/speed_arrow.624a52fd9871b2bf0e73.png"
  },
  66202: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/speed_potion.fd5183d76145c085f6e2.png"
  },
  66210: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/speed_rod.e277c77106aca9eb946e.png"
  },
  66215: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/speedboat.221f983f4386a06bc8d9.png"
  },
  66221: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spent_pellet.bde6279bc5745b8fa209.png"
  },
  66224: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spiked_boots.2540c84c81d421781bbb.png"
  },
  66227: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spikes_diamond.4c3a82c94a3ec4ecf712.png"
  },
  66234: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spikes_gold.d602bdff340cd911b10a.png"
  },
  66238: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spikes_iron.b6645ea5b7a3652d9aa9.png"
  },
  66242: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spikes_kill.bb99462b79941a69a8ee.png"
  },
  66251: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spikes_stone.528de7cbddb16728c348.png"
  },
  66254: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spikes_wood.979cf3f00f6716c131d0.png"
  },
  66262: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spined_stickleback.b1da978183fd56f23a0e.png"
  },
  66265: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_bear_spawn_orb.20b32d9ff0734c24520f.png"
  },
  66270: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_bear_spawner_block_icon.3bc04ef5f8bc6a511a76.png"
  },
  66272: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_golem_spawn_orb.aca1a72f86ebf0e0b837.png"
  },
  66277: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_golem_spawner_block_icon.436a4cb053e6f599374c.png"
  },
  66281: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_gorilla_spawn_orb.28195fca5578ed249fba.png"
  },
  66286: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_gorilla_spawner_block_icon.318a441d46a8e2eefdd5.png"
  },
  66292: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_saddle.15155ae6f1d95c08d5cc.png"
  },
  66295: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_stag_spawn_orb.4d28ec6519b92b0c37c1.png"
  },
  66299: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_stag_spawner_block_icon.37fed858090e42faf9b8.png"
  },
  66308: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_wolf_spawn_orb.457829838a4f578087c9.png"
  },
  66313: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/spirit_wolf_spawner_block_icon.a82aa0eff42a9231599b.png"
  },
  66317: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_aura_xp_potion.ad516d0c505d433b004a.png"
  },
  66325: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_brain_rot_potion.5080ffde67b52c4573d5.png"
  },
  66329: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_defense_potion.554f8ea695d576e699d3.png"
  },
  66333: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_double_jump_potion.52c281472edd48e50ddc.png"
  },
  66340: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_haste_potion.c6d102dbdbfe9a586bd0.png"
  },
  66344: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_heal_potion.53237eafe7e4f033c4c7.png"
  },
  66351: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_heat_resistance_potion.a6cc1fab05252d19ef86.png"
  },
  66353: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_instant_damage_potion.c6a52336a182ad390a3d.png"
  },
  66361: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_invisibility_potion.652c5c5cf6d235ebf2dd.png"
  },
  66365: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_jump_potion.da093135c80da78a5327.png"
  },
  66371: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_knockback_potion.4c1501da1968ac8d976e.png"
  },
  66377: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_milk_potion.413cddfe9cfcc2392457.png"
  },
  66385: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_mining_yield_potion.17f5920845b07925d888.png"
  },
  66394: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_poison.a8d8936478e3e15b6daf.png"
  },
  66401: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_regen_potion.2d992adf5bd03e8696ae.png"
  },
  66404: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_shield_potion.9263122b1ccc1d34d493.png"
  },
  66413: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_slowness_potion.902e9ed2d792345b800f.png"
  },
  66415: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_speed_potion.caf1acb57403fb053507.png"
  },
  66418: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_strength_potion.9e1746b870259431c0f6.png"
  },
  66426: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_weakness_potion.a6e940cc4ddff5a12881.png"
  },
  66429: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splash_x_ray_vision_potion.0563e6645618b9f01bcc.png"
  },
  66438: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/splitter_pipe.af576d3ef1e3e8fb65b8.png"
  },
  66444: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stag_spawn_orb.d99cb6eca4749d972d76.png"
  },
  66449: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stag_spawner_block_icon.e52c7bc1abac1384d6f5.png"
  },
  66456: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stalker_spawn_orb.673d070fc2bf86619d41.png"
  },
  66461: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stalker_spawner_block_icon.6f4943e594d1e15630e2.png"
  },
  66464: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/star_alloy.2199a56f0a6a500f1f98.png"
  },
  66469: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/starbore_drill.7f7935f6cfcf13fc10d3.png"
  },
  66477: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/steak.0c462106b6b946bf7902.png"
  },
  66485: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/steel_bar.6089e924c53d753854e5.png"
  },
  66492: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stick.9f0437056b663c299eab.png"
  },
  66496: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/still_lava_bucket.1540ec57bbcb90af99ac.png"
  },
  66498: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/still_water_bucket.c31ea94aa3afaac72a61.png"
  },
  66506: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_axe.20082fa6158f1ea0a269.png"
  },
  66509: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_blade.0a0db93857ea9da4da5a.png"
  },
  66516: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_boomerang.787cf5b63c0ec0be57d3.png"
  },
  66525: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_bow.e23566af15e2b608cda7.png"
  },
  66528: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_bow_charging_2.924985823600865493c7.png"
  },
  66530: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_bow_charging_3.004a6211e708baf4993d.png"
  },
  66538: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_bow_charging_4.942baee1cbedb7c0f9f8.png"
  },
  66544: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_club.390fa83f767b56f17cee.png"
  },
  66552: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_crossbow.2866220af40b464df6b0.png"
  },
  66554: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_crossbow_charged.a814f933bb8dcdc7190e.png"
  },
  66560: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_crossbow_charging_2.fa23e62edc76bdeddf77.png"
  },
  66567: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_crossbow_charging_3.10e35325aab21f1e4cfb.png"
  },
  66573: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_crossbow_charging_4.f7e109dd56ce024c098b.png"
  },
  66577: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_dagger.016082105b78c39af65f.png"
  },
  66583: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_enchanting_table.601fff431af97b977291.png"
  },
  66587: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_grouper.02c901be33b5a10cc297.png"
  },
  66591: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_guard.1c9729ad79f8c36425dc.png"
  },
  66599: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_handle.f0b0b955a856aff6a239.png"
  },
  66601: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_hoe.0fd035ae77cd3425c2fb.png"
  },
  66609: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_key.70b593fd1a01a121b94d.png"
  },
  66615: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_mace.9714336bca8d915bf117.png"
  },
  66624: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_pickaxe.8129e5c95c819f02271d.png"
  },
  66626: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_shovel.648b6f2cb8d588987d5e.png"
  },
  66635: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_spear.aeaf6fe02762625526e2.png"
  },
  66637: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_sword.5bc8ad08e567e71050f3.png"
  },
  66645: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_trophy.500e60b8aa0e58d3a2aa.png"
  },
  66654: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stone_whip.5d766f66b89d93d1a960.png"
  },
  66656: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/strawberry_bush_stage0.707abb9be614ae42e9df.png"
  },
  66660: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/strawberry_bush_stage1.e2ce067529a2f8e98081.png"
  },
  66664: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/strawberry_bush_stage2.d898a6544088ad5a7687.png"
  },
  66671: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/strength_arrow.20cbae1021aaf6499ed3.png"
  },
  66677: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/strength_potion.4fd19587a19efc671bca.png"
  },
  66681: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/string.90fb59015dec34b646ca.png"
  },
  66686: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/strongfish_green.1011c9a18b738472b59a.png"
  },
  66689: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/strongfish_moon.0dcdd72c535b8d2f0323.png"
  },
  66695: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/strongfish_red.dcea90487cf9da4a8b66.png"
  },
  66701: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/stuffed_pepper.9984ec0a4c07bf76c731.png"
  },
  66706: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sturdy_rod.89c15c94c68b40f27074.png"
  },
  66709: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sugar_cane_plant_stage0.2928703a140faafdf81a.png"
  },
  66714: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sugar_cane_plant_stage1.d46f403f644263db1c78.png"
  },
  66723: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sugar_cane_plant_stage2.5ead46df1c8ed428ea4e.png"
  },
  66732: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sugar_cane_plant_stage2_top.22f322f20c2243c08435.png"
  },
  66738: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sumpback_carp.e3147f5019ea2a24653f.png"
  },
  66741: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sunset_minnow.38561211d0b3d51bd014.png"
  },
  66746: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/super_rpg.3980bdf1f97f25f248ff.png"
  },
  66754: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/sushi.af5e1c0b5a20a1eda0ea.png"
  },
  66756: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/swap_orb.5a4b74457739c936a5cf.png"
  },
  66762: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tall_grass_bottom.d1486ff65d7053080df2.png"
  },
  66766: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tall_grass_top.c47b5954f3b634c3e8d3.png"
  },
  66768: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tallgrass.4023a10eead730ba902e.png"
  },
  66770: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tangle_resistant_rod.e4e879d83970a5096e83.png"
  },
  66774: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tarpon.cc8f3d006fd48b513992.png"
  },
  66778: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/teleport_heart.f2e4f19e8b5ad596ff2e.png"
  },
  66784: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/teleportation_potion.03b9d85ef9e9d285666f.png"
  },
  66790: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/threadfin_bream.1b576089249eaa5ff4c5.png"
  },
  66796: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tiki_terror_spawn_orb.d3aea312527843c14f86.png"
  },
  66798: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tiki_terror_spawner_block_icon.400df784d38b77ac0de8.png"
  },
  66806: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/timed_spike_bomb.b7871308bea0db64c553.png"
  },
  66808: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/timed_spike_bomb_charging_2.ff7f6d5f7ab235b7476e.png"
  },
  66817: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/timed_spike_bomb_charging_3.ebcdddf9bd96f5e95627.png"
  },
  66823: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/timed_spike_bomb_charging_4.13a2812ed9b6ec26ef5e.png"
  },
  66826: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tomato.e7617b7a90240ff8f0da.png"
  },
  66832: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tomato_plant_stage0.88ec6a308e2b5208057e.png"
  },
  66839: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tomato_plant_stage1.0f51dcf40612a56dfc4b.png"
  },
  66842: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tomato_plant_stage2.406c8cc0e768b506cb0f.png"
  },
  66851: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tomato_plant_stage2_top.e3c3e386cc51643d7435.png"
  },
  66859: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch.179c69f3e33d42b9cdf9.png"
  },
  66866: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_black.dfce4ad592bd4d6fadec.png"
  },
  66873: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_blue.c31bb6d335f9ce111822.png"
  },
  66882: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_brown.134f6aa06aab853da3e9.png"
  },
  66888: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_cyan.eea34504941dac7ea1e3.png"
  },
  66893: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_gray.6d42e5b972bd1c9db7e7.png"
  },
  66901: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_green.094cda24ed4438dc5657.png"
  },
  66907: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_light_blue.c4e379bcdb4b53e44b41.png"
  },
  66910: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_light_gray.f3f738aa9aa660005fbe.png"
  },
  66912: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_lime.1c68e40bb4c69acbaae6.png"
  },
  66920: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_magenta.caccfa4967e2c4e16949.png"
  },
  66922: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_orange.cf85bb2702abfaef9eb4.png"
  },
  66931: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_pink.0f2d12662c94208b4c8b.png"
  },
  66939: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_purple.67664df6b5dbff915395.png"
  },
  66946: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_red.84dd920286db776482d7.png"
  },
  66954: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_white.1d63ee0333d46017cd97.png"
  },
  66960: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/torch_yellow.63be56258df9f6b1043e.png"
  },
  66964: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/toxin_ball.3914d6432917873c3d70.png"
  },
  66967: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/tri_pointed_needlefish.5a49274d7e0c68fddddb.png"
  },
  66976: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/truck.2a9b997408d4ef12734c.png"
  },
  66985: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/truffle.3bbb43403fc456358da2.png"
  },
  66987: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/truffle_oil.0c0c758d262429b6238e.png"
  },
  66994: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/unlucky_bomb.b734b065a2a33b774f04.png"
  },
  67003: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/updraft.549a985d3c04068ac957.png"
  },
  67008: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/uranium_grit.2739facaf6004d1d8e00.png"
  },
  67012: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/uranium_pellet.98dc39d1a7b96baaa0df.png"
  },
  67015: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/veg_soup.c31eae8c241fa6356136.png"
  },
  67021: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/vein_breaker.49a1ac37e5429add07fe.png"
  },
  67024: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/vending_machine.b86a3b856a67929528b1.png"
  },
  67033: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/vine.4d485b02f3aaee2b47ee.png"
  },
  67036: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/vine_coloured.eb013da6a9ca501ce07a.png"
  },
  67038: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/void_net.a01a20ea3b802fe5a14e.png"
  },
  67045: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/volcanic_catfish.4ca95805901ab82f211c.png"
  },
  67049: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/volcanic_semperi.ff5a4c7bc5f796a7ab74.png"
  },
  67053: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/voltite_cell.0feb1f137e8b3640a9d4.png"
  },
  67059: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/voltite_dust.712ff89b4b433382b9d3.png"
  },
  67062: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/voltplate_armour_2.2985cc38fe18d535f3cb.png"
  },
  67070: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/voltplate_boots.ad2e7189dbd0219a8ebd.png"
  },
  67079: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/voltplate_chestplate.10287caaf2697f6c9687.png"
  },
  67088: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/voltplate_gauntlets.68f879a73a5d7ca01c48.png"
  },
  67096: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/voltplate_helmet.0b5e79a64571adf0e9be.png"
  },
  67103: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/voltplate_leggings.64c15dcf25d90e2136fa.png"
  },
  67111: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/warped_trapdoor.25d477d58844f722654d.png"
  },
  67119: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/water_bottle.3d7c4351a4ce829a6a4f.png"
  },
  67122: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/water_bucket.8706824e8667497734f5.png"
  },
  67130: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/watermelon_seeds.6f088f06e25aed52cf40.png"
  },
  67138: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/watermelon_slice.a4834dcedbfbaa43fe13.png"
  },
  67144: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/weakness_arrow.f5225d78018e9b8f7f22.png"
  },
  67146: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/weakness_potion.340e9a742a67b0837912.png"
  },
  67152: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wheat.fa0f52338c8c342fc6b2.png"
  },
  67155: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wheat_seeds.fc28697814b038127520.png"
  },
  67161: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wheatfish.8ba702542af538ad634b.png"
  },
  67165: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wheel.cfe844c7e15f73dbe5f5.png"
  },
  67167: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_balloon.833f4e779517fd821fa5.png"
  },
  67174: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_bed.79fdecb72085e53e0b7a.png"
  },
  67177: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_directional_arrow.a038ec4f309df85fac56.png"
  },
  67183: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_heavy_paintball_gun.7b786a5b3d336e2ff3d4.png"
  },
  67192: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_kart.b770358e8a1b5608b7dd.png"
  },
  67196: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_paint_bow.cb9af76dc0290fe54f35.png"
  },
  67203: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_paint_bow_charging_2.4725e1ef3b9fe2aac7fa.png"
  },
  67206: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_paint_bow_charging_3.d4104998c6234fb41e33.png"
  },
  67211: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_paint_bow_charging_4.d8b726258d60aafe1b98.png"
  },
  67218: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_paintball.1ab3b58a45c915f5641a.png"
  },
  67223: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_paintball_gun.dbdae503717b1ab1bf0e.png"
  },
  67231: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_popup_tower.b7f4ccf087fe2c2c0dae.png"
  },
  67237: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_strongbed.dc3407ac52d55f4f4ab9.png"
  },
  67244: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/white_tulip.7855711c5ddaa5d51278.png"
  },
  67248: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wildcat_painting.7665936e7385c2d0d3d5.png"
  },
  67256: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wildcat_spawn_orb.c4e8c3b3e898321c3ed0.png"
  },
  67264: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wildcat_spawner_block_icon.3195a458d56382968a19.png"
  },
  67269: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wire.ec7e49635241f8071059.png"
  },
  67273: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wireless_terminal.c4a8ac924e834638d0d2.png"
  },
  67277: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wolf_painting.6e3ae9494865c0d06884.png"
  },
  67280: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wolf_spawn_orb.d743087237c7c737deb0.png"
  },
  67285: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wolf_spawner_block_icon.c32c69b870e8e654e094.png"
  },
  67292: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_armour_2.7fa2d805081c7d30729c.png"
  },
  67298: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_blade.8d235f59ed33aab5cd03.png"
  },
  67306: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_boomerang.15bf93512d1a72535f30.png"
  },
  67315: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_boots.2f49dbee759122d42d0d.png"
  },
  67318: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_bow.8a5d6c9064c98cdbb416.png"
  },
  67321: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_bow_charging_2.1dc962531bd0231d1fdf.png"
  },
  67325: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_bow_charging_3.7d59a3bee7cc3185c8df.png"
  },
  67334: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_bow_charging_4.97d5ebf1e315032a977c.png"
  },
  67342: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_chestplate.fa1c8080ba0281b2b992.png"
  },
  67349: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_club.9b61b9d2d6b669490c45.png"
  },
  67354: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_crossbow.9e6328bea8e97686edc6.png"
  },
  67360: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_crossbow_charged.7148080397bfa1ce0dad.png"
  },
  67368: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_crossbow_charging_2.93c5b620e6aff2a6fe3a.png"
  },
  67371: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_crossbow_charging_3.5aedfc2dad2e7b2d7413.png"
  },
  67377: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_crossbow_charging_4.1df399770445a86f3d62.png"
  },
  67384: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_dagger.a519f8d32fffec3aa265.png"
  },
  67387: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_enchanting_table.6fad7ccd1676d32fbf29.png"
  },
  67395: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_gauntlets.71e9af82289ba51b657c.png"
  },
  67400: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_guard.4b6b22f2b17daeddc824.png"
  },
  67407: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_handle.b145a2be350b582e7949.png"
  },
  67413: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_helmet.9c2dd50283ee3f68a124.png"
  },
  67421: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_leggings.89e3831cce689fba46fa.png"
  },
  67429: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_mace.d71b8b7ef297ec59f510.png"
  },
  67434: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_spear.152190a0e0cb3d886d20.png"
  },
  67438: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_trophy.c3b97a60a3af6ced7793.png"
  },
  67440: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wood_whip.dd11c6df437302d992d6.png"
  },
  67446: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wooden_axe.89b509382eb5c01b01b1.png"
  },
  67450: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wooden_hoe.e2fcc7281ea874b92643.png"
  },
  67457: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wooden_key.a4de632d599b24e66dc3.png"
  },
  67461: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wooden_pickaxe.19590026aac4b54b502d.png"
  },
  67470: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wooden_shovel.a2526b439ddce51279fe.png"
  },
  67473: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wooden_sword.e16df3a892cf4c72dc36.png"
  },
  67476: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/workbench.9fa89dcd2ecc5c77cb07.png"
  },
  67479: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/worldbuilder_wand.b944c812cb8864a2da6d.png"
  },
  67483: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/wrench.d694b9a6eb66e2ff1cff.png"
  },
  67490: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/x_ray_vision_arrow.0e72ae484af7ccc9f081.png"
  },
  67498: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/x_ray_vision_potion.0e549bc0540815c2bec3.png"
  },
  67504: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_balloon.31e274ea1f810d8c600c.png"
  },
  67508: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_bed.1c59345ef0c97b0e9f31.png"
  },
  67517: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_directional_arrow.4aa90e46b0086e6d6486.png"
  },
  67523: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_heavy_paintball_gun.811749b6df332c67e3ad.png"
  },
  67525: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_kart.21cb957b7722caa182b2.png"
  },
  67534: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_paint_bow.78c4c1ca90d2c2f5c385.png"
  },
  67538: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_paint_bow_charging_2.44f5e25d46eeedec68a3.png"
  },
  67543: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_paint_bow_charging_3.010b1c1e9841dc2501c7.png"
  },
  67550: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_paint_bow_charging_4.db7bd5882283c9bbbf21.png"
  },
  67554: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_paintball.92adf4392c2fcbdeedb2.png"
  },
  67563: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_paintball_gun.526fed9852fcc7a3b9b1.png"
  },
  67566: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_popup_tower.5a71be472e7775dbb479.png"
  },
  67571: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_present.0ea266f28b6955402edd.png"
  },
  67573: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yellow_strongbed.c705d6de6a09381b64a9.png"
  },
  67580: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/yoghurt_pot.2b6de9af538ddb1200ad.png"
  },
  54413: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);