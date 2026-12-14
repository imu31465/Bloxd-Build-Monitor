export const id = 56;
export const ids = [56];
export const modules = {
  51529: (TT, wT, NT) => {
    var dT = {
      "./cape_cow_cream.png": 50477,
      "./cape_cow_normal.png": 50485,
      "./cape_creator_level1.png": 50487,
      "./cape_creator_level2.png": 50489,
      "./cape_creator_level3.png": 50493,
      "./cape_gift.png": 50500,
      "./cape_none.png": 50508,
      "./cape_pig.png": 50511,
      "./cape_sheep.png": 50517,
      "./cape_super.png": 50526,
      "./cape_super_inverted.png": 50533,
      "./cape_youtuber.png": 50541
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 51529
  },
  51533: (TT, wT, NT) => {
    var dT = {
      "./Player_Atlas.png": 50390,
      "./astro_set_1_attachable.png": 50398,
      "./astro_set_2_attachable.png": 50401,
      "./astro_set_3_attachable.png": 50409,
      "./astro_set_4_attachable.png": 50412,
      "./beaver_lumberjack.png": 50420,
      "./bee_set_1_attachable.png": 50424,
      "./bee_set_2_attachable.png": 50431,
      "./bee_set_3_attachable_blue.png": 50438,
      "./bee_set_3_attachable_green.png": 50440,
      "./bee_set_3_attachable_red.png": 50443,
      "./bee_set_4_attachable.png": 50447,
      "./bubbles_attachables.png": 50456,
      "./bubbles_leg.png": 50464,
      "./bubbles_tail.png": 50470,
      "./capeTextures/cape_cow_cream.png": 50477,
      "./capeTextures/cape_cow_normal.png": 50485,
      "./capeTextures/cape_creator_level1.png": 50487,
      "./capeTextures/cape_creator_level2.png": 50489,
      "./capeTextures/cape_creator_level3.png": 50493,
      "./capeTextures/cape_gift.png": 50500,
      "./capeTextures/cape_none.png": 50508,
      "./capeTextures/cape_pig.png": 50511,
      "./capeTextures/cape_sheep.png": 50517,
      "./capeTextures/cape_super.png": 50526,
      "./capeTextures/cape_super_inverted.png": 50533,
      "./capeTextures/cape_youtuber.png": 50541,
      "./chef_attachables.png": 50548,
      "./cherry_attachables.png": 50554,
      "./cherry_ponytail.png": 50560,
      "./christmas_elf_attachable.png": 50565,
      "./christmas_snowman_attachable.png": 50572,
      "./dwarf_blue_hair.png": 50579,
      "./dwarf_braided_hair.png": 50584,
      "./dwarf_child.png": 50592,
      "./dwarf_forked_beard.png": 50594,
      "./dwarf_ginger_beard.png": 50601,
      "./dwarf_grey_beard.png": 50609,
      "./dwarf_hair_buns.png": 50616,
      "./dwarf_purple_beard.png": 50620,
      "./dwarf_red_hair.png": 50625,
      "./dwarf_short_beard.png": 50629,
      "./edgar_attachables.png": 50632,
      "./farmer_gill_attachable.png": 50634,
      "./farmer_head.png": 50639,
      "./fire_mage_attachable.png": 50646,
      "./forge_mother.png": 50648,
      "./furry_bear_attachables.png": 50653,
      "./furry_kitsune_attachables.png": 50661,
      "./furry_kitsune_tail_single.png": 50663,
      "./furry_kitsune_tails.png": 50666,
      "./furry_shark_attachables.png": 50669,
      "./furry_shark_tail.png": 50676,
      "./furry_wolfKnight_attachables.png": 50685,
      "./furry_wolfKnight_tail.png": 50690,
      "./general_attachable.png": 50699,
      "./gift_bot_attachable.png": 50705,
      "./goblin_goggles.png": 50712,
      "./goblin_mad_scientist.png": 50716,
      "./highSociety_set_1_attachable.png": 50725,
      "./highSociety_set_2_attachable.png": 50734,
      "./highSociety_set_3_attachable.png": 50743,
      "./highSociety_set_4_attachable.png": 50749,
      "./human_archer.png": 50755,
      "./human_desert_guard.png": 50764,
      "./human_sentry.png": 50768,
      "./ice_wings_attachable.png": 50772,
      "./infernal_attachables.png": 50778,
      "./infernal_wings.png": 50783,
      "./jackal_priest.png": 50788,
      "./jetpack_attachable.png": 50797,
      "./medieval_set_1_attachable_blue.png": 50799,
      "./medieval_set_1_attachable_green.png": 50803,
      "./medieval_set_1_attachable_purple.png": 50809,
      "./medieval_set_1_attachable_red.png": 50815,
      "./medieval_set_1_attachable_yellow.png": 50819,
      "./medieval_set_2_attachable_blue.png": 50825,
      "./medieval_set_2_attachable_purple.png": 50831,
      "./medieval_set_2_attachable_red.png": 50840,
      "./medieval_set_3_attachable_green.png": 50843,
      "./medieval_set_3_attachable_pink.png": 50845,
      "./medieval_set_3_attachable_purple.png": 50851,
      "./medieval_set_3_attachable_red.png": 50854,
      "./medieval_set_4_attachable_blue.png": 50863,
      "./medieval_set_4_attachable_hair.png": 50868,
      "./medieval_set_4_attachable_purple.png": 50877,
      "./medieval_set_4_attachable_red.png": 50879,
      "./mining_helmet_attachable.png": 50887,
      "./minotaur.png": 50895,
      "./minotaur_elder.png": 50900,
      "./minotaur_warrior.png": 50904,
      "./monster_hunter_lorenzo_attachable.png": 50911,
      "./nova_jetpack_attachable.png": 50918,
      "./npc_pig_head.png": 50925,
      "./nutcracker_attachable.png": 50929,
      "./nutcracker_jaw.png": 50932,
      "./nutcracker_key.png": 50937,
      "./painter_spencer_attachable.png": 50946,
      "./pet_brown_reindeer.png": 50949,
      "./pet_reindeer.png": 50958,
      "./pig_napoleon.png": 50967,
      "./pig_worker_attachable.png": 50975,
      "./piggy_banker_head.png": 50979,
      "./portal_mage_hat.png": 50986,
      "./rabbit_aristocrat_attachable.png": 50992,
      "./rin_attachables.png": 50996,
      "./skis_attachable.png": 51003,
      "./smuglyn_attachable.png": 51009,
      "./snorkleson_attachables.png": 51012,
      "./spring_set_1_attachable.png": 51019,
      "./spring_set_2_attachable.png": 51026,
      "./spring_set_3_attachable.png": 51034,
      "./spring_set_4_attachable.png": 51042,
      "./tentacle_boy.png": 51049,
      "./tentacle_girl_attachable.png": 51051,
      "./tentacle_guy_attachable.png": 51053,
      "./tentacle_guy_fisherman_attachable.png": 51062,
      "./trader_cowl_black.png": 51069,
      "./trader_cowl_blue.png": 51076,
      "./ugly_sweater_attachable.png": 51084,
      "./wolf_in_suit_attachable.png": 51093,
      "./wolf_security.png": 51102,
      "./y2k_set_1_attachable.png": 51104,
      "./y2k_set_2_attachable.png": 51106,
      "./y2k_set_3_attachable.png": 51108,
      "./y2k_set_4_attachable.png": 51111,
      "./yeti_attachables.png": 51120
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 51533
  },
  48676: (TT, wT, NT) => {
    var dT = {
      "./67/67_Model.glb": 48680,
      "./67/67_Reconstructed.glb": 48683,
      "./Armour Collector/Armour Collector_Model.glb": 48692,
      "./Armour Collector/Armour Collector_Reconstructed.glb": 48697,
      "./Bear/Bear_Model.glb": 48699,
      "./Bobino Musculino/Bobino Musculino_Model.glb": 48701,
      "./Bobino Musculino/Bobino Musculino_Reconstructed.glb": 48706,
      "./Camel/Camel_Model.glb": 48710,
      "./Capitano Explovissimo/Capitano Explovissimo_Model.glb": 48717,
      "./Capitano Explovissimo/Capitano Explovissimo_Reconstructed.glb": 48722,
      "./Cave Golem/Cave Golem_Model.glb": 48727,
      "./Cow/Cow_Model.glb": 48736,
      "./Crone/Crone_Model.glb": 48742,
      "./Deer/Deer_Model.glb": 48750,
      "./Desert Fennec/Desert Fennec_Model.glb": 48757,
      "./Diamond Guardian/Diamond Guardian_Model.glb": 48766,
      "./Diamond Guardian/Diamond Guardian_Reconstructed.glb": 48768,
      "./Draugr Knight/Draugr Knight_Model.glb": 48770,
      "./Draugr Reaver/Draugr Reaver_Model.glb": 48774,
      "./Draugr Skeleton/Draugr Skeleton_Model.glb": 48777,
      "./Draugr Warper/Draugr Warper_Model.glb": 48786,
      "./Draugr Zombie/Draugr Zombie_Model.glb": 48795,
      "./Evil Tome/Evil Tome_Model.glb": 48799,
      "./Frost Wraith/Frost Wraith_Model.glb": 48807,
      "./Furnace Knight/Furnace Knight_Model.glb": 48811,
      "./Furnace Knight/Furnace Knight_Reconstructed.glb": 48820,
      "./Glass Bro/Glass Bro_Model.glb": 48825,
      "./Glass Bro/Glass Bro_Reconstructed.glb": 48828,
      "./Glass Gremlin/Glass Gremlin_Model.glb": 48834,
      "./Glass Gremlin/Glass Gremlin_Reconstructed.glb": 48836,
      "./Gold Guardian/Gold Guardian_Model.glb": 48838,
      "./Gold Guardian/Gold Guardian_Reconstructed.glb": 48846,
      "./Gorilla/Gorilla_Model.glb": 48854,
      "./Horse/Horse_Model.glb": 48862,
      "./Iron Goofy Golem/Iron Goofy Golem_Model.glb": 48868,
      "./Iron Guardian/Iron Guardian_Model.glb": 48874,
      "./Iron Guardian/Iron Guardian_Reconstructed.glb": 48883,
      "./Lil Knight/Lil Knight_Model.glb": 48886,
      "./Lil Knight/Lil Knight_Reconstructed.glb": 48891,
      "./Lord Vulcan/Lord Vulcan_Model.glb": 48899,
      "./Lord Vulcan/Lord Vulcan_Reconstructed.glb": 48902,
      "./Magma Toad/Magma Toad_Model.glb": 48905,
      "./Moonstone Guardian/Moonstone Guardian_Model.glb": 48914,
      "./Moonstone Guardian/Moonstone Guardian_Reconstructed.glb": 48921,
      "./Mummy/Mummy_Model.glb": 48929,
      "./Mummy/Mummy_Reconstructed.glb": 48932,
      "./Pig/Pig_Model.glb": 48935,
      "./Player/Player_Model.glb": 48939,
      "./Player/Player_Reconstructed.glb": 48943,
      "./Player/astro_set_1_attachable.glb": 48951,
      "./Player/astro_set_2_attachable.glb": 48958,
      "./Player/astro_set_3_attachable.glb": 48964,
      "./Player/astro_set_4_attachable.glb": 48966,
      "./Player/beaver_lumberjack.glb": 48975,
      "./Player/bee_set_1_attachable.glb": 48980,
      "./Player/bee_set_2_attachable.glb": 48982,
      "./Player/bee_set_3_attachable.glb": 48985,
      "./Player/bee_set_4_attachable.glb": 48988,
      "./Player/bubbles_attachables.glb": 48995,
      "./Player/bubbles_eyes.glb": 49001,
      "./Player/bubbles_leg.glb": 49003,
      "./Player/bubbles_tail.glb": 49009,
      "./Player/cape_cuboid_18_12.glb": 49018,
      "./Player/chef_attachables.glb": 49024,
      "./Player/cherry_attachables.glb": 49028,
      "./Player/cherry_belt_buckle.glb": 49031,
      "./Player/cherry_ponytail.glb": 49034,
      "./Player/christmas_elf_attachable.glb": 49040,
      "./Player/christmas_snowman_attachable.glb": 49043,
      "./Player/dwarf_blue_hair.glb": 49050,
      "./Player/dwarf_braided_hair.glb": 49055,
      "./Player/dwarf_child.glb": 49061,
      "./Player/dwarf_forked_beard.glb": 49069,
      "./Player/dwarf_ginger_beard.glb": 49071,
      "./Player/dwarf_grey_beard.glb": 49079,
      "./Player/dwarf_hair_buns.glb": 49084,
      "./Player/dwarf_purple_beard.glb": 49093,
      "./Player/dwarf_red_hair.glb": 49096,
      "./Player/dwarf_short_beard.glb": 49105,
      "./Player/edgar_attachables.glb": 49107,
      "./Player/farmer_gill_attachable.glb": 49115,
      "./Player/farmer_head.glb": 49120,
      "./Player/fire_mage_attachable.glb": 49124,
      "./Player/forge_mother.glb": 49129,
      "./Player/furry_bear_attachables.glb": 49131,
      "./Player/furry_kitsune_attachables.glb": 49139,
      "./Player/furry_kitsune_tail_single.glb": 49144,
      "./Player/furry_kitsune_tails.glb": 49151,
      "./Player/furry_shark_attachables.glb": 49154,
      "./Player/furry_shark_tail.glb": 49161,
      "./Player/furry_wolfKnight_attachables.glb": 49167,
      "./Player/furry_wolfKnight_tail.glb": 49170,
      "./Player/general_attachable.glb": 49178,
      "./Player/gift_bot_attachable.glb": 49185,
      "./Player/gift_bot_present_bottom.glb": 49192,
      "./Player/goblin_goggles.glb": 49195,
      "./Player/goblin_mad_scientist.glb": 49197,
      "./Player/highSociety_set_1_attachable.glb": 49201,
      "./Player/highSociety_set_2_attachable.glb": 49209,
      "./Player/highSociety_set_3_attachable.glb": 49218,
      "./Player/highSociety_set_4_attachable.glb": 49223,
      "./Player/human_archer.glb": 49231,
      "./Player/human_desert_guard.glb": 49235,
      "./Player/human_sentry.glb": 49244,
      "./Player/ice_wings_attachable.glb": 49253,
      "./Player/infernal_attachables.glb": 49262,
      "./Player/infernal_head_orb.glb": 49265,
      "./Player/infernal_wings.glb": 49267,
      "./Player/jackal_priest.glb": 49271,
      "./Player/jetpack_attachable.glb": 49280,
      "./Player/medieval_set_1_attachable.glb": 49289,
      "./Player/medieval_set_2_attachable.glb": 49292,
      "./Player/medieval_set_3_attachable.glb": 49294,
      "./Player/medieval_set_4_attachable.glb": 49302,
      "./Player/mining_helmet_attachable.glb": 49306,
      "./Player/minotaur.glb": 49313,
      "./Player/minotaur_elder.glb": 49319,
      "./Player/minotaur_warrior.glb": 49327,
      "./Player/monster_hunter_lorenzo_attachable.glb": 49329,
      "./Player/npc_pig_head.glb": 49336,
      "./Player/nutcracker_attachable.glb": 49343,
      "./Player/nutcracker_jaw.glb": 49347,
      "./Player/nutcracker_key.glb": 49349,
      "./Player/painter_spencer_attachable.glb": 49351,
      "./Player/pet_brown_reindeer.glb": 49359,
      "./Player/pet_reindeer.glb": 49366,
      "./Player/pig_napoleon.glb": 49372,
      "./Player/pig_worker_attachable.glb": 49375,
      "./Player/piggy_banker_head.glb": 49379,
      "./Player/portal_mage_hat.glb": 49383,
      "./Player/rabbit_aristocrat_attachable.glb": 49387,
      "./Player/rin_attachables.glb": 49395,
      "./Player/skis_attachable.glb": 49399,
      "./Player/smuglyn_attachable.glb": 49402,
      "./Player/snorkleson_attachables.glb": 49411,
      "./Player/spring_set_1_attachable.glb": 49420,
      "./Player/spring_set_2_attachable.glb": 49428,
      "./Player/spring_set_3_attachable.glb": 49433,
      "./Player/spring_set_4_attachable.glb": 49436,
      "./Player/tentacle_boy.glb": 49438,
      "./Player/tentacle_guy_attachable.glb": 49442,
      "./Player/tentacle_guy_fisherman_attachable.glb": 49445,
      "./Player/trader_cowl_black.glb": 49451,
      "./Player/trader_cowl_blue.glb": 49455,
      "./Player/ugly_sweater_attachable.glb": 49463,
      "./Player/wolf_in_suit_attachable.glb": 49468,
      "./Player/wolf_security.glb": 49473,
      "./Player/y2k_set_1_attachable.glb": 49480,
      "./Player/y2k_set_2_attachable.glb": 49484,
      "./Player/y2k_set_3_attachable.glb": 49490,
      "./Player/y2k_set_4_attachable.glb": 49497,
      "./Player/yeti_attachables.glb": 49501,
      "./Scorpion/Scorpion_Model.glb": 49503,
      "./Sheep/Sheep_Model.glb": 49509,
      "./Skeleton/Skeleton_Model.glb": 49516,
      "./Skeleton/Skeleton_Reconstructed.glb": 49519,
      "./Slime/Slime_Model.glb": 49521,
      "./Stag/Stag_Model.glb": 49524,
      "./Stalker/Stalker_Model.glb": 49531,
      "./Tiki Terror/Tiki Terror_Model.glb": 49535,
      "./Tiki Terror/Tiki Terror_Reconstructed.glb": 49542,
      "./Vulcanite/Vulcanite_Model.glb": 49547,
      "./Vulcanite/Vulcanite_Reconstructed.glb": 49549,
      "./Wildcat/Wildcat_Model.glb": 49554,
      "./Wolf/Wolf_Model.glb": 49560,
      "./Zombie/Zombie_Model.glb": 49565,
      "./Zombie/Zombie_Reconstructed.glb": 49573
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 48676
  },
  49581: (TT, wT, NT) => {
    var dT = {
      "./67/67_Atlas.png": 49590,
      "./67/variations/0_67_default.png": 49593,
      "./Armour Collector/Armour Collector_Atlas.png": 49602,
      "./Armour Collector/variations/0_armour collector_default.png": 49611,
      "./Bear/BearSaddle_Atlas.png": 49614,
      "./Bear/Bear_Atlas.png": 49623,
      "./Bear/variations/0_bear_default.png": 49629,
      "./Bobino Musculino/Bobino Musculino_Atlas.png": 49638,
      "./Bobino Musculino/variations/0_bobino musculino_default.png": 49643,
      "./Camel/CamelSaddle_Atlas.png": 49646,
      "./Camel/Camel_Armour.png": 49653,
      "./Camel/Camel_Atlas.png": 49657,
      "./Camel/variations/0_camel_default.png": 49661,
      "./Camel/variations/1_camel_brown.png": 49670,
      "./Capitano Explovissimo/Capitano Explovissimo_Atlas.png": 49674,
      "./Capitano Explovissimo/variations/0_capitano explovissimo_default.png": 49677,
      "./Cave Golem/Cave Golem_Atlas.png": 49686,
      "./Cave Golem/variations/0_cave golem_default.png": 49688,
      "./Cave Golem/variations/1_cave golem_iron.png": 49691,
      "./Cave Golem/variations/2_cave golem_corrupted.png": 49696,
      "./Cow/Cow_Atlas.png": 49699,
      "./Cow/variations/0_cow_default.png": 49706,
      "./Cow/variations/1_cow_cream.png": 49715,
      "./Crone/Crone_Atlas.png": 49723,
      "./Crone/variations/0_crone_default.png": 49725,
      "./Deer/DeerAntlers_Atlas.png": 49730,
      "./Deer/Deer_Atlas.png": 49733,
      "./Deer/variations/0_deer_default.png": 49742,
      "./Desert Fennec/Desert Fennec_Atlas.png": 49750,
      "./Desert Fennec/variations/0_desert fennec_default.png": 49759,
      "./Diamond Goofy Golem/Diamond Goofy Golem_Atlas.png": 49763,
      "./Diamond Goofy Golem/variations/0_diamond goofy golem_default.png": 49768,
      "./Diamond Goofy Golem/variations/1_diamond goofy golem_flaking.png": 49770,
      "./Diamond Goofy Golem/variations/2_diamond goofy golem_patchy.png": 49778,
      "./Diamond Goofy Golem/variations/3_diamond goofy golem_shedding.png": 49784,
      "./Diamond Goofy Golem/variations/4_diamond goofy golem_bare.png": 49791,
      "./Diamond Goofy Golem/variations/5_diamond goofy golem_stone.png": 49795,
      "./Diamond Guardian/Diamond Guardian_Atlas.png": 49800,
      "./Diamond Guardian/variations/0_diamond guardian_default.png": 49809,
      "./Draugr Huntress/Draugr Huntress_Atlas.png": 49812,
      "./Draugr Huntress/variations/0_draugr huntress_default.png": 49816,
      "./Draugr Huntress/variations/1_draugr huntress_chainmail.png": 49820,
      "./Draugr Knight/Draugr Knight_Atlas.png": 49827,
      "./Draugr Knight/variations/0_draugr knight_default.png": 49829,
      "./Draugr Reaver/Draugr Reaver_Atlas.png": 49836,
      "./Draugr Reaver/variations/0_draugr reaver_default.png": 49845,
      "./Draugr Skeleton/Draugr Skeleton_Atlas.png": 49853,
      "./Draugr Skeleton/variations/0_draugr skeleton_default.png": 49861,
      "./Draugr Warper/Draugr Warper_Atlas.png": 49867,
      "./Draugr Warper/variations/0_draugr warper_default.png": 49875,
      "./Draugr Zombie/Draugr Zombie_Atlas.png": 49877,
      "./Draugr Zombie/variations/0_draugr zombie_default.png": 49883,
      "./Draugr Zombie/variations/10_draugr zombie_corrupted2.png": 49892,
      "./Draugr Zombie/variations/1_draugr zombie_longHairChestplate.png": 49894,
      "./Draugr Zombie/variations/2_draugr zombie_longHairClothed.png": 49902,
      "./Draugr Zombie/variations/3_draugr zombie_shortHairClothed.png": 49905,
      "./Draugr Zombie/variations/4_draugr zombie_flower.png": 49911,
      "./Draugr Zombie/variations/5_draugr zombie_flower2.png": 49915,
      "./Draugr Zombie/variations/6_draugr zombie_mushroom.png": 49922,
      "./Draugr Zombie/variations/7_draugr zombie_vine.png": 49929,
      "./Draugr Zombie/variations/8_draugr zombie_vine2.png": 49937,
      "./Draugr Zombie/variations/9_draugr zombie_corrupted.png": 49943,
      "./Evil Tome/Evil Tome_Atlas.png": 49948,
      "./Evil Tome/variations/0_evil tome_default.png": 49955,
      "./Frost Golem/Frost Golem_Atlas.png": 49962,
      "./Frost Golem/variations/0_frost golem_default.png": 49969,
      "./Frost Skeleton/Frost Skeleton_Atlas.png": 49972,
      "./Frost Skeleton/variations/0_frost skeleton_default.png": 49981,
      "./Frost Wraith/Frost Wraith_Atlas.png": 49990,
      "./Frost Wraith/variations/0_frost wraith_default.png": 49999,
      "./Frost Wraith/variations/1_frost wraith_tattered.png": 50007,
      "./Frost Wraith/variations/2_frost wraith_frostKing.png": 50013,
      "./Frost Wraith/variations/3_frost wraith_accursed.png": 50021,
      "./Frost Zombie/Frost Zombie_Atlas.png": 50028,
      "./Frost Zombie/variations/0_frost zombie_default.png": 50037,
      "./Frost Zombie/variations/1_frost zombie_longHairChestplate.png": 50043,
      "./Frost Zombie/variations/2_frost zombie_shortHairClothed.png": 50046,
      "./Furnace Knight/Furnace Knight_Atlas.png": 50053,
      "./Furnace Knight/variations/0_furnace knight_default.png": 50060,
      "./Glass Bro/Glass Bro_Atlas.png": 50068,
      "./Glass Bro/variations/0_glass bro_default.png": 50071,
      "./Glass Gremlin/Glass Gremlin_Atlas.png": 50080,
      "./Glass Gremlin/variations/0_glass gremlin_default.png": 50082,
      "./Gold Goofy Golem/Gold Goofy Golem_Atlas.png": 50091,
      "./Gold Goofy Golem/variations/0_gold goofy golem_default.png": 50100,
      "./Gold Goofy Golem/variations/1_gold goofy golem_flaking.png": 50108,
      "./Gold Goofy Golem/variations/2_gold goofy golem_patchy.png": 50117,
      "./Gold Goofy Golem/variations/3_gold goofy golem_shedding.png": 50119,
      "./Gold Goofy Golem/variations/4_gold goofy golem_bare.png": 50126,
      "./Gold Goofy Golem/variations/5_gold goofy golem_stone.png": 50129,
      "./Gold Guardian/Gold Guardian_Atlas.png": 50136,
      "./Gold Guardian/variations/0_gold guardian_default.png": 50139,
      "./Gold Watermelon Stag/Gold Watermelon Stag_Armour.png": 50146,
      "./Gold Watermelon Stag/Gold Watermelon Stag_Atlas.png": 50151,
      "./Gold Watermelon Stag/variations/0_gold watermelon stag_default.png": 50157,
      "./Gorilla/GorillaSaddle_Atlas.png": 50166,
      "./Gorilla/Gorilla_Atlas.png": 50174,
      "./Gorilla/variations/0_gorilla_default.png": 50183,
      "./Horse/HorseSaddle_Atlas.png": 50192,
      "./Horse/Horse_Atlas.png": 50194,
      "./Horse/variations/0_horse_default.png": 50203,
      "./Horse/variations/1_horse_black.png": 50208,
      "./Horse/variations/2_horse_brown.png": 50217,
      "./Horse/variations/3_horse_cream.png": 50223,
      "./Iron Golem/Iron Golem_Atlas.png": 50229,
      "./Iron Golem/variations/0_iron golem_default.png": 50237,
      "./Iron Goofy Golem/Iron Goofy Golem_Atlas.png": 50242,
      "./Iron Goofy Golem/variations/0_iron goofy golem_default.png": 50250,
      "./Iron Goofy Golem/variations/1_iron goofy golem_flaking.png": 50252,
      "./Iron Goofy Golem/variations/2_iron goofy golem_patchy.png": 50256,
      "./Iron Goofy Golem/variations/3_iron goofy golem_shedding.png": 50264,
      "./Iron Goofy Golem/variations/4_iron goofy golem_bare.png": 50268,
      "./Iron Goofy Golem/variations/5_iron goofy golem_stone.png": 50272,
      "./Iron Guardian/Iron Guardian_Atlas.png": 50279,
      "./Iron Guardian/variations/0_iron guardian_default.png": 50285,
      "./Lil Knight/Lil Knight_Atlas.png": 50288,
      "./Lil Knight/variations/0_lil knight_default.png": 50294,
      "./Lord Vulcan/Lord Vulcan_Atlas.png": 50299,
      "./Lord Vulcan/variations/0_lord vulcan_default.png": 50308,
      "./Magma Golem/Magma Golem_Atlas.png": 50315,
      "./Magma Golem/variations/0_magma golem_default.png": 50322,
      "./Magma Toad/Magma Toad_Atlas.png": 50324,
      "./Magma Toad/variations/0_magma toad_default.png": 50326,
      "./Moonstone Goofy Golem/Moonstone Goofy Golem_Atlas.png": 50329,
      "./Moonstone Goofy Golem/variations/0_moonstone goofy golem_default.png": 50335,
      "./Moonstone Goofy Golem/variations/1_moonstone goofy golem_flaking.png": 50339,
      "./Moonstone Goofy Golem/variations/2_moonstone goofy golem_patchy.png": 50348,
      "./Moonstone Goofy Golem/variations/3_moonstone goofy golem_shedding.png": 50351,
      "./Moonstone Goofy Golem/variations/4_moonstone goofy golem_bare.png": 50353,
      "./Moonstone Goofy Golem/variations/5_moonstone goofy golem_stone.png": 50356,
      "./Moonstone Guardian/Moonstone Guardian_Atlas.png": 50360,
      "./Moonstone Guardian/variations/0_moonstone guardian_default.png": 50365,
      "./Mummy/Mummy_Atlas.png": 50373,
      "./Mummy/variations/0_mummy_default.png": 50376,
      "./Pig/Pig_Atlas.png": 50379,
      "./Pig/variations/0_pig_default.png": 50382,
      "./Player/Player_Atlas.png": 50390,
      "./Player/astro_set_1_attachable.png": 50398,
      "./Player/astro_set_2_attachable.png": 50401,
      "./Player/astro_set_3_attachable.png": 50409,
      "./Player/astro_set_4_attachable.png": 50412,
      "./Player/beaver_lumberjack.png": 50420,
      "./Player/bee_set_1_attachable.png": 50424,
      "./Player/bee_set_2_attachable.png": 50431,
      "./Player/bee_set_3_attachable_blue.png": 50438,
      "./Player/bee_set_3_attachable_green.png": 50440,
      "./Player/bee_set_3_attachable_red.png": 50443,
      "./Player/bee_set_4_attachable.png": 50447,
      "./Player/bubbles_attachables.png": 50456,
      "./Player/bubbles_leg.png": 50464,
      "./Player/bubbles_tail.png": 50470,
      "./Player/capeTextures/cape_cow_cream.png": 50477,
      "./Player/capeTextures/cape_cow_normal.png": 50485,
      "./Player/capeTextures/cape_creator_level1.png": 50487,
      "./Player/capeTextures/cape_creator_level2.png": 50489,
      "./Player/capeTextures/cape_creator_level3.png": 50493,
      "./Player/capeTextures/cape_gift.png": 50500,
      "./Player/capeTextures/cape_none.png": 50508,
      "./Player/capeTextures/cape_pig.png": 50511,
      "./Player/capeTextures/cape_sheep.png": 50517,
      "./Player/capeTextures/cape_super.png": 50526,
      "./Player/capeTextures/cape_super_inverted.png": 50533,
      "./Player/capeTextures/cape_youtuber.png": 50541,
      "./Player/chef_attachables.png": 50548,
      "./Player/cherry_attachables.png": 50554,
      "./Player/cherry_ponytail.png": 50560,
      "./Player/christmas_elf_attachable.png": 50565,
      "./Player/christmas_snowman_attachable.png": 50572,
      "./Player/dwarf_blue_hair.png": 50579,
      "./Player/dwarf_braided_hair.png": 50584,
      "./Player/dwarf_child.png": 50592,
      "./Player/dwarf_forked_beard.png": 50594,
      "./Player/dwarf_ginger_beard.png": 50601,
      "./Player/dwarf_grey_beard.png": 50609,
      "./Player/dwarf_hair_buns.png": 50616,
      "./Player/dwarf_purple_beard.png": 50620,
      "./Player/dwarf_red_hair.png": 50625,
      "./Player/dwarf_short_beard.png": 50629,
      "./Player/edgar_attachables.png": 50632,
      "./Player/farmer_gill_attachable.png": 50634,
      "./Player/farmer_head.png": 50639,
      "./Player/fire_mage_attachable.png": 50646,
      "./Player/forge_mother.png": 50648,
      "./Player/furry_bear_attachables.png": 50653,
      "./Player/furry_kitsune_attachables.png": 50661,
      "./Player/furry_kitsune_tail_single.png": 50663,
      "./Player/furry_kitsune_tails.png": 50666,
      "./Player/furry_shark_attachables.png": 50669,
      "./Player/furry_shark_tail.png": 50676,
      "./Player/furry_wolfKnight_attachables.png": 50685,
      "./Player/furry_wolfKnight_tail.png": 50690,
      "./Player/general_attachable.png": 50699,
      "./Player/gift_bot_attachable.png": 50705,
      "./Player/goblin_goggles.png": 50712,
      "./Player/goblin_mad_scientist.png": 50716,
      "./Player/highSociety_set_1_attachable.png": 50725,
      "./Player/highSociety_set_2_attachable.png": 50734,
      "./Player/highSociety_set_3_attachable.png": 50743,
      "./Player/highSociety_set_4_attachable.png": 50749,
      "./Player/human_archer.png": 50755,
      "./Player/human_desert_guard.png": 50764,
      "./Player/human_sentry.png": 50768,
      "./Player/ice_wings_attachable.png": 50772,
      "./Player/infernal_attachables.png": 50778,
      "./Player/infernal_wings.png": 50783,
      "./Player/jackal_priest.png": 50788,
      "./Player/jetpack_attachable.png": 50797,
      "./Player/medieval_set_1_attachable_blue.png": 50799,
      "./Player/medieval_set_1_attachable_green.png": 50803,
      "./Player/medieval_set_1_attachable_purple.png": 50809,
      "./Player/medieval_set_1_attachable_red.png": 50815,
      "./Player/medieval_set_1_attachable_yellow.png": 50819,
      "./Player/medieval_set_2_attachable_blue.png": 50825,
      "./Player/medieval_set_2_attachable_purple.png": 50831,
      "./Player/medieval_set_2_attachable_red.png": 50840,
      "./Player/medieval_set_3_attachable_green.png": 50843,
      "./Player/medieval_set_3_attachable_pink.png": 50845,
      "./Player/medieval_set_3_attachable_purple.png": 50851,
      "./Player/medieval_set_3_attachable_red.png": 50854,
      "./Player/medieval_set_4_attachable_blue.png": 50863,
      "./Player/medieval_set_4_attachable_hair.png": 50868,
      "./Player/medieval_set_4_attachable_purple.png": 50877,
      "./Player/medieval_set_4_attachable_red.png": 50879,
      "./Player/mining_helmet_attachable.png": 50887,
      "./Player/minotaur.png": 50895,
      "./Player/minotaur_elder.png": 50900,
      "./Player/minotaur_warrior.png": 50904,
      "./Player/monster_hunter_lorenzo_attachable.png": 50911,
      "./Player/nova_jetpack_attachable.png": 50918,
      "./Player/npc_pig_head.png": 50925,
      "./Player/nutcracker_attachable.png": 50929,
      "./Player/nutcracker_jaw.png": 50932,
      "./Player/nutcracker_key.png": 50937,
      "./Player/painter_spencer_attachable.png": 50946,
      "./Player/pet_brown_reindeer.png": 50949,
      "./Player/pet_reindeer.png": 50958,
      "./Player/pig_napoleon.png": 50967,
      "./Player/pig_worker_attachable.png": 50975,
      "./Player/piggy_banker_head.png": 50979,
      "./Player/portal_mage_hat.png": 50986,
      "./Player/rabbit_aristocrat_attachable.png": 50992,
      "./Player/rin_attachables.png": 50996,
      "./Player/skis_attachable.png": 51003,
      "./Player/smuglyn_attachable.png": 51009,
      "./Player/snorkleson_attachables.png": 51012,
      "./Player/spring_set_1_attachable.png": 51019,
      "./Player/spring_set_2_attachable.png": 51026,
      "./Player/spring_set_3_attachable.png": 51034,
      "./Player/spring_set_4_attachable.png": 51042,
      "./Player/tentacle_boy.png": 51049,
      "./Player/tentacle_girl_attachable.png": 51051,
      "./Player/tentacle_guy_attachable.png": 51053,
      "./Player/tentacle_guy_fisherman_attachable.png": 51062,
      "./Player/trader_cowl_black.png": 51069,
      "./Player/trader_cowl_blue.png": 51076,
      "./Player/ugly_sweater_attachable.png": 51084,
      "./Player/wolf_in_suit_attachable.png": 51093,
      "./Player/wolf_security.png": 51102,
      "./Player/y2k_set_1_attachable.png": 51104,
      "./Player/y2k_set_2_attachable.png": 51106,
      "./Player/y2k_set_3_attachable.png": 51108,
      "./Player/y2k_set_4_attachable.png": 51111,
      "./Player/yeti_attachables.png": 51120,
      "./Scorpion/Scorpion_Atlas.png": 51124,
      "./Scorpion/variations/0_scorpion_default.png": 51127,
      "./Sheep/SheepWool_Atlas.png": 51133,
      "./Sheep/Sheep_Atlas.png": 51139,
      "./Sheep/variations/0_sheep_default.png": 51143,
      "./Sheep/variations/10_sheep_gray.png": 51145,
      "./Sheep/variations/11_sheep_green.png": 51147,
      "./Sheep/variations/12_sheep_lightBlue.png": 51156,
      "./Sheep/variations/13_sheep_lightGray.png": 51158,
      "./Sheep/variations/14_sheep_lime.png": 51162,
      "./Sheep/variations/15_sheep_magenta.png": 51166,
      "./Sheep/variations/1_sheep_black.png": 51173,
      "./Sheep/variations/2_sheep_red.png": 51175,
      "./Sheep/variations/3_sheep_orange.png": 51178,
      "./Sheep/variations/4_sheep_pink.png": 51184,
      "./Sheep/variations/5_sheep_purple.png": 51191,
      "./Sheep/variations/6_sheep_yellow.png": 51195,
      "./Sheep/variations/7_sheep_blue.png": 51202,
      "./Sheep/variations/8_sheep_brown.png": 51208,
      "./Sheep/variations/9_sheep_cyan.png": 51214,
      "./Skeleton/Skeleton_Atlas.png": 51216,
      "./Skeleton/variations/0_skeleton_default.png": 51224,
      "./Slime/Slime_Atlas.png": 51232,
      "./Slime/variations/0_slime_default.png": 51241,
      "./Spirit Bear/Spirit BearSaddle_Atlas.png": 51249,
      "./Spirit Bear/Spirit Bear_Atlas.png": 51257,
      "./Spirit Bear/variations/0_spirit bear_default.png": 51263,
      "./Spirit Golem/Spirit Golem_Atlas.png": 51271,
      "./Spirit Golem/variations/0_spirit golem_default.png": 51276,
      "./Spirit Gorilla/Spirit GorillaSaddle_Atlas.png": 51278,
      "./Spirit Gorilla/Spirit Gorilla_Atlas.png": 51281,
      "./Spirit Gorilla/variations/0_spirit gorilla_default.png": 51286,
      "./Spirit Stag/Spirit StagSaddle_Atlas.png": 51293,
      "./Spirit Stag/Spirit Stag_Atlas.png": 51301,
      "./Spirit Stag/variations/0_spirit stag_default.png": 51310,
      "./Spirit Wolf/Spirit WolfCollar_Atlas.png": 51317,
      "./Spirit Wolf/Spirit Wolf_Atlas.png": 51319,
      "./Spirit Wolf/variations/0_spirit wolf_default.png": 51325,
      "./Stag/StagSaddle_Atlas.png": 51333,
      "./Stag/Stag_Atlas.png": 51338,
      "./Stag/variations/0_stag_default.png": 51341,
      "./Stalker/Stalker_Atlas.png": 51350,
      "./Stalker/variations/0_stalker_default.png": 51353,
      "./Stalker/variations/1_stalker_crimson.png": 51355,
      "./Stalker/variations/2_stalker_frost.png": 51364,
      "./Stalker/variations/3_stalker_void.png": 51372,
      "./Tiki Terror/Tiki Terror_Atlas.png": 51379,
      "./Tiki Terror/variations/0_tiki terror_default.png": 51385,
      "./Tiki Terror/variations/1_tiki terror_titan.png": 51387,
      "./Tiki Terror/variations/2_tiki terror_tormentor.png": 51394,
      "./Tiki Terror/variations/3_tiki terror_tyrant.png": 51398,
      "./Vulcanite/Vulcanite_Atlas.png": 51404,
      "./Vulcanite/variations/0_vulcanite_default.png": 51412,
      "./Wildcat/WildcatCollar_Atlas.png": 51415,
      "./Wildcat/Wildcat_Atlas.png": 51417,
      "./Wildcat/variations/0_wildcat_default.png": 51424,
      "./Wildcat/variations/1_wildcat_tabby.png": 51431,
      "./Wildcat/variations/2_wildcat_grey.png": 51439,
      "./Wildcat/variations/3_wildcat_black.png": 51442,
      "./Wildcat/variations/4_wildcat_calico.png": 51451,
      "./Wildcat/variations/5_wildcat_siamese.png": 51458,
      "./Wildcat/variations/6_wildcat_leopard.png": 51462,
      "./Wolf/WolfCollar_Atlas.png": 51471,
      "./Wolf/Wolf_Atlas.png": 51479,
      "./Wolf/variations/0_wolf_default.png": 51487,
      "./Wolf/variations/1_wolf_white.png": 51489,
      "./Wolf/variations/2_wolf_brown.png": 51497,
      "./Wolf/variations/3_wolf_grey.png": 51499,
      "./Wolf/variations/4_wolf_spectral.png": 51507,
      "./Zombie/Zombie_Atlas.png": 51514,
      "./Zombie/variations/0_zombie_default.png": 51523
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 49581
  },
  44083: (TT, wT, NT) => {
    var dT = {
      "./2_block.glb": 44088,
      "./67.glb": 44092,
      "./Artisan Bench.glb": 44096,
      "./Aspen Door Hinge Right.glb": 44103,
      "./Aspen Door.glb": 44111,
      "./Aspen Item Pedestal.glb": 44117,
      "./Aspen Ladder.glb": 44121,
      "./Aspen Trapdoor.glb": 44123,
      "./Black Banner.glb": 44127,
      "./Black Bed.glb": 44131,
      "./Black Directional Arrow.glb": 44140,
      "./Black Strongbed.glb": 44149,
      "./Blue Banner.glb": 44151,
      "./Blue Bed.glb": 44155,
      "./Blue Directional Arrow.glb": 44162,
      "./Blue Present.glb": 44166,
      "./Blue Strongbed.glb": 44168,
      "./Board.glb": 44173,
      "./Brown Banner.glb": 44181,
      "./Brown Bed.glb": 44188,
      "./Brown Directional Arrow.glb": 44193,
      "./Brown Strongbed.glb": 44202,
      "./Cedar Door Hinge Right.glb": 44210,
      "./Cedar Door.glb": 44214,
      "./Cedar Item Pedestal.glb": 44221,
      "./Cedar Ladder.glb": 44227,
      "./Cedar Trapdoor.glb": 44232,
      "./Cherry Door Hinge Right.glb": 44240,
      "./Cherry Door.glb": 44245,
      "./Cherry Item Pedestal.glb": 44249,
      "./Cherry Ladder.glb": 44254,
      "./Cherry Trapdoor.glb": 44263,
      "./Crimson Trapdoor.glb": 44265,
      "./Cyan Banner.glb": 44268,
      "./Cyan Bed.glb": 44274,
      "./Cyan Directional Arrow.glb": 44277,
      "./Cyan Strongbed.glb": 44283,
      "./Dangling Rope.glb": 44286,
      "./Dangling Vine.glb": 44288,
      "./Diamond Enchanting Table.glb": 44297,
      "./Diamond Trophy.glb": 44303,
      "./Draugr Banner.glb": 44307,
      "./Fat Brown Mushroom.glb": 44314,
      "./Fat Red Mushroom.glb": 44320,
      "./Fence.glb": 44329,
      "./FenceGate.glb": 44333,
      "./Furnace.glb": 44342,
      "./Gold Enchanting Table.glb": 44346,
      "./Gold Trophy.glb": 44351,
      "./Gray Banner.glb": 44359,
      "./Gray Bed.glb": 44362,
      "./Gray Strongbed.glb": 44367,
      "./Green Banner.glb": 44376,
      "./Green Bed.glb": 44383,
      "./Green Directional Arrow.glb": 44392,
      "./Green Present.glb": 44395,
      "./Green Strongbed.glb": 44400,
      "./Grey Directional Arrow.glb": 44408,
      "./Iron Enchanting Table.glb": 44410,
      "./Iron Ladder.glb": 44416,
      "./Iron Trapdoor.glb": 44423,
      "./Iron Trophy.glb": 44430,
      "./Jungle Door Hinge Right.glb": 44437,
      "./Jungle Door.glb": 44444,
      "./Jungle Item Pedestal.glb": 44447,
      "./Jungle Ladder.glb": 44450,
      "./Jungle Trapdoor.glb": 44453,
      "./Large Icicle.glb": 44456,
      "./Large Twin Icicle.glb": 44458,
      "./Leaf Bed.glb": 44467,
      "./Light Blue Banner.glb": 44469,
      "./Light Blue Bed.glb": 44478,
      "./Light Blue Directional Arrow.glb": 44481,
      "./Light Blue Strongbed.glb": 44483,
      "./Light Gray Banner.glb": 44492,
      "./Light Gray Bed.glb": 44497,
      "./Light Gray Strongbed.glb": 44500,
      "./Light Grey Directional Arrow.glb": 44503,
      "./Lime Banner.glb": 44505,
      "./Lime Bed.glb": 44513,
      "./Lime Directional Arrow.glb": 44518,
      "./Lime Strongbed.glb": 44524,
      "./Magenta Banner.glb": 44528,
      "./Magenta Bed.glb": 44535,
      "./Magenta Directional Arrow.glb": 44543,
      "./Magenta Strongbed.glb": 44551,
      "./Mango Door Hinge Right.glb": 44559,
      "./Mango Door.glb": 44568,
      "./Mango Item Pedestal.glb": 44575,
      "./Mango Ladder.glb": 44577,
      "./Mango Trapdoor.glb": 44579,
      "./Maple Door Hinge Right.glb": 44582,
      "./Maple Door.glb": 44587,
      "./Maple Ladder.glb": 44594,
      "./Maple Trapdoor.glb": 44600,
      "./Medium Icicle.glb": 44607,
      "./Moonstone Trophy.glb": 44610,
      "./Nova Trophy.glb": 44619,
      "./Orange Banner.glb": 44622,
      "./Orange Bed.glb": 44631,
      "./Orange Directional Arrow.glb": 44633,
      "./Orange Strongbed.glb": 44638,
      "./Palm Door Hinge Right.glb": 44645,
      "./Palm Door.glb": 44649,
      "./Palm Item Pedestal.glb": 44652,
      "./Palm Ladder.glb": 44660,
      "./Palm Trapdoor.glb": 44665,
      "./Pear Door Hinge Right.glb": 44671,
      "./Pear Door.glb": 44679,
      "./Pear Item Pedestal.glb": 44681,
      "./Pear Ladder.glb": 44688,
      "./Pear Trapdoor.glb": 44693,
      "./Pine Door Hinge Right.glb": 44697,
      "./Pine Door.glb": 44700,
      "./Pine Item Pedestal.glb": 44708,
      "./Pine Ladder.glb": 44716,
      "./Pine Trapdoor.glb": 44723,
      "./Pink Banner.glb": 44726,
      "./Pink Bed.glb": 44735,
      "./Pink Directional Arrow.glb": 44742,
      "./Pink Strongbed.glb": 44750,
      "./Plum Door Hinge Right.glb": 44757,
      "./Plum Door.glb": 44759,
      "./Plum Item Pedestal.glb": 44763,
      "./Plum Ladder.glb": 44765,
      "./Plum Trapdoor.glb": 44767,
      "./Potion Table.glb": 44774,
      "./Purple Banner.glb": 44783,
      "./Purple Bed.glb": 44786,
      "./Purple Directional Arrow.glb": 44794,
      "./Purple Strongbed.glb": 44801,
      "./Rainbow Banner.glb": 44807,
      "./Red Banner.glb": 44814,
      "./Red Bed.glb": 44818,
      "./Red Directional Arrow.glb": 44824,
      "./Red Present.glb": 44831,
      "./Red Strongbed.glb": 44837,
      "./Salvaging Table.glb": 44845,
      "./Showcase.glb": 44852,
      "./Skull Banner.glb": 44856,
      "./Small Black Pod.glb": 44864,
      "./Small Blue Pod.glb": 44871,
      "./Small Brown Pod.glb": 44877,
      "./Small Cyan Pod.glb": 44886,
      "./Small Gray Pod.glb": 44894,
      "./Small Green Pod.glb": 44897,
      "./Small Light Blue Pod.glb": 44899,
      "./Small Light Gray Pod.glb": 44902,
      "./Small Lime Pod.glb": 44906,
      "./Small Magenta Pod.glb": 44912,
      "./Small Orange Pod.glb": 44920,
      "./Small Pink Pod.glb": 44922,
      "./Small Purple Pod.glb": 44926,
      "./Small Red Pod.glb": 44935,
      "./Small Twin Icicle.glb": 44940,
      "./Small White Pod.glb": 44948,
      "./Small Yellow Pod.glb": 44950,
      "./Spectral Door Hinge Right.glb": 44957,
      "./Spectral Door.glb": 44963,
      "./Spectral Item Pedestal.glb": 44965,
      "./Spectral Ladder.glb": 44970,
      "./Spectral Trapdoor.glb": 44976,
      "./Spikes_Diamond.glb": 44981,
      "./Spikes_Gold.glb": 44986,
      "./Spikes_Iron.glb": 44988,
      "./Spikes_Kill.glb": 44993,
      "./Spikes_Stone.glb": 44995,
      "./Spikes_Wood.glb": 44999,
      "./Stone Enchanting Table.glb": 45001,
      "./Stone Trophy.glb": 45008,
      "./Timed Spike Bomb Block.glb": 45016,
      "./Vines.glb": 45019,
      "./Warped Trapdoor.glb": 45027,
      "./White Banner.glb": 45031,
      "./White Bed.glb": 45040,
      "./White Directional Arrow.glb": 45042,
      "./White Strongbed.glb": 45049,
      "./Wood Enchanting Table.glb": 45054,
      "./Wood Trophy.glb": 45058,
      "./Workbench.glb": 45066,
      "./Yellow Banner.glb": 45070,
      "./Yellow Bed.glb": 45072,
      "./Yellow Directional Arrow.glb": 45074,
      "./Yellow Present.glb": 45076,
      "./Yellow Strongbed.glb": 45082,
      "./_Aspen Door Top Hinge Right.glb": 45088,
      "./_Aspen Door Top.glb": 45097,
      "./_Black Banner Flag Hanging.glb": 45101,
      "./_Black Banner Flag.glb": 45107,
      "./_Black Banner Hanging.glb": 45111,
      "./_Black Bed Head.glb": 45113,
      "./_Black Strongbed Head.glb": 45117,
      "./_Blue Banner Flag Hanging.glb": 45124,
      "./_Blue Banner Flag.glb": 45127,
      "./_Blue Banner Hanging.glb": 45130,
      "./_Blue Bed Head.glb": 45132,
      "./_Blue Strongbed Head.glb": 45138,
      "./_Brown Banner Flag Hanging.glb": 45140,
      "./_Brown Banner Flag.glb": 45147,
      "./_Brown Banner Hanging.glb": 45151,
      "./_Brown Bed Head.glb": 45158,
      "./_Brown Strongbed Head.glb": 45160,
      "./_Camel Painting Bottom Left.glb": 45166,
      "./_Camel Painting Bottom Right.glb": 45175,
      "./_Camel Painting Top Left.glb": 45178,
      "./_Camel Painting Top Right.glb": 45187,
      "./_Cedar Door Top Hinge Right.glb": 45193,
      "./_Cedar Door Top.glb": 45195,
      "./_Cherry Door Top Hinge Right.glb": 45201,
      "./_Cherry Door Top.glb": 45207,
      "./_Cow Painting Bottom Left.glb": 45216,
      "./_Cow Painting Bottom Right.glb": 45221,
      "./_Cow Painting Top Left.glb": 45226,
      "./_Cow Painting Top Right.glb": 45231,
      "./_Cyan Banner Flag Hanging.glb": 45236,
      "./_Cyan Banner Flag.glb": 45238,
      "./_Cyan Banner Hanging.glb": 45241,
      "./_Cyan Bed Head.glb": 45247,
      "./_Cyan Strongbed Head.glb": 45250,
      "./_Deer Painting Bottom Left.glb": 45252,
      "./_Deer Painting Bottom Right.glb": 45254,
      "./_Deer Painting Top Left.glb": 45263,
      "./_Deer Painting Top Right.glb": 45270,
      "./_Draugr Banner Flag Hanging.glb": 45279,
      "./_Draugr Banner Flag.glb": 45288,
      "./_Draugr Banner Hanging.glb": 45296,
      "./_Gray Banner Flag Hanging.glb": 45298,
      "./_Gray Banner Flag.glb": 45307,
      "./_Gray Banner Hanging.glb": 45315,
      "./_Gray Bed Head.glb": 45320,
      "./_Gray Strongbed Head.glb": 45329,
      "./_Green Banner Flag Hanging.glb": 45337,
      "./_Green Banner Flag.glb": 45341,
      "./_Green Banner Hanging.glb": 45348,
      "./_Green Bed Head.glb": 45353,
      "./_Green Strongbed Head.glb": 45362,
      "./_Horse Painting Bottom Left.glb": 45366,
      "./_Horse Painting Bottom Right.glb": 45369,
      "./_Horse Painting Top Left.glb": 45371,
      "./_Horse Painting Top Right.glb": 45374,
      "./_Jungle Door Top Hinge Right.glb": 45377,
      "./_Jungle Door Top.glb": 45379,
      "./_Light Blue Banner Flag Hanging.glb": 45381,
      "./_Light Blue Banner Flag.glb": 45385,
      "./_Light Blue Banner Hanging.glb": 45393,
      "./_Light Blue Bed Head.glb": 45401,
      "./_Light Blue Strongbed Head.glb": 45405,
      "./_Light Gray Banner Flag Hanging.glb": 45414,
      "./_Light Gray Banner Flag.glb": 45422,
      "./_Light Gray Banner Hanging.glb": 45431,
      "./_Light Gray Bed Head.glb": 45436,
      "./_Light Gray Strongbed Head.glb": 45445,
      "./_Lime Banner Flag Hanging.glb": 45448,
      "./_Lime Banner Flag.glb": 45454,
      "./_Lime Banner Hanging.glb": 45457,
      "./_Lime Bed Head.glb": 45463,
      "./_Lime Strongbed Head.glb": 45472,
      "./_Magenta Banner Flag Hanging.glb": 45479,
      "./_Magenta Banner Flag.glb": 45488,
      "./_Magenta Banner Hanging.glb": 45491,
      "./_Magenta Bed Head.glb": 45497,
      "./_Magenta Strongbed Head.glb": 45504,
      "./_Mango Door Top Hinge Right.glb": 45506,
      "./_Mango Door Top.glb": 45509,
      "./_Maple Door Top Hinge Right.glb": 45513,
      "./_Maple Door Top.glb": 45516,
      "./_Orange Banner Flag Hanging.glb": 45521,
      "./_Orange Banner Flag.glb": 45529,
      "./_Orange Banner Hanging.glb": 45538,
      "./_Orange Bed Head.glb": 45540,
      "./_Orange Strongbed Head.glb": 45542,
      "./_Palm Door Top Hinge Right.glb": 45547,
      "./_Palm Door Top.glb": 45552,
      "./_Pear Door Top Hinge Right.glb": 45556,
      "./_Pear Door Top.glb": 45558,
      "./_Pig Painting Bottom Left.glb": 45563,
      "./_Pig Painting Bottom Right.glb": 45569,
      "./_Pig Painting Top Left.glb": 45577,
      "./_Pig Painting Top Right.glb": 45579,
      "./_Pine Door Top Hinge Right.glb": 45586,
      "./_Pine Door Top.glb": 45594,
      "./_Pink Banner Flag Hanging.glb": 45599,
      "./_Pink Banner Flag.glb": 45602,
      "./_Pink Banner Hanging.glb": 45607,
      "./_Pink Bed Head.glb": 45611,
      "./_Pink Strongbed Head.glb": 45615,
      "./_Plum Door Top Hinge Right.glb": 45621,
      "./_Plum Door Top.glb": 45627,
      "./_Purple Banner Flag Hanging.glb": 45632,
      "./_Purple Banner Flag.glb": 45641,
      "./_Purple Banner Hanging.glb": 45649,
      "./_Purple Bed Head.glb": 45653,
      "./_Purple Strongbed Head.glb": 45660,
      "./_Radar Dish Down.glb": 45666,
      "./_Radar Dish Up.glb": 45671,
      "./_Rainbow Banner Flag Hanging.glb": 45678,
      "./_Rainbow Banner Flag.glb": 45682,
      "./_Rainbow Banner Hanging.glb": 45686,
      "./_Red Banner Flag Hanging.glb": 45692,
      "./_Red Banner Flag.glb": 45697,
      "./_Red Banner Hanging.glb": 45699,
      "./_Red Bed Head.glb": 45705,
      "./_Red Strongbed Head.glb": 45707,
      "./_Sheep Painting Bottom Left.glb": 45711,
      "./_Sheep Painting Bottom Right.glb": 45713,
      "./_Sheep Painting Top Left.glb": 45718,
      "./_Sheep Painting Top Right.glb": 45722,
      "./_Skull Banner Flag Hanging.glb": 45727,
      "./_Skull Banner Flag.glb": 45735,
      "./_Skull Banner Hanging.glb": 45737,
      "./_Small Black Pod Mid.glb": 45745,
      "./_Small Black Pod Top.glb": 45747,
      "./_Small Blue Pod Mid.glb": 45754,
      "./_Small Blue Pod Top.glb": 45762,
      "./_Small Brown Pod Mid.glb": 45767,
      "./_Small Brown Pod Top.glb": 45772,
      "./_Small Cyan Pod Mid.glb": 45778,
      "./_Small Cyan Pod Top.glb": 45782,
      "./_Small Gray Pod Mid.glb": 45790,
      "./_Small Gray Pod Top.glb": 45798,
      "./_Small Green Pod Mid.glb": 45802,
      "./_Small Green Pod Top.glb": 45809,
      "./_Small Light Blue Pod Mid.glb": 45816,
      "./_Small Light Blue Pod Top.glb": 45818,
      "./_Small Light Gray Pod Mid.glb": 45824,
      "./_Small Light Gray Pod Top.glb": 45826,
      "./_Small Lime Pod Mid.glb": 45830,
      "./_Small Lime Pod Top.glb": 45836,
      "./_Small Magenta Pod Mid.glb": 45840,
      "./_Small Magenta Pod Top.glb": 45842,
      "./_Small Middle Pod Mag.glb": 45850,
      "./_Small Orange Pod Mid.glb": 45854,
      "./_Small Orange Pod Top.glb": 45860,
      "./_Small Pink Pod Mid.glb": 45864,
      "./_Small Pink Pod Top.glb": 45869,
      "./_Small Purple Pod Mid.glb": 45871,
      "./_Small Purple Pod Top.glb": 45877,
      "./_Small Red Pod Mid.glb": 45880,
      "./_Small Red Pod Top.glb": 45889,
      "./_Small White Pod Mid.glb": 45896,
      "./_Small White Pod Top.glb": 45902,
      "./_Small Yellow Pod Mid.glb": 45904,
      "./_Small Yellow Pod Top.glb": 45912,
      "./_Spectral Door Top Hinge Right.glb": 45914,
      "./_Spectral Door Top.glb": 45922,
      "./_White Banner Flag Hanging.glb": 45929,
      "./_White Banner Flag.glb": 45936,
      "./_White Banner Hanging.glb": 45945,
      "./_White Bed Head.glb": 45954,
      "./_White Strongbed Head.glb": 45960,
      "./_Wildcat Painting Bottom Left.glb": 45962,
      "./_Wildcat Painting Bottom Right.glb": 45969,
      "./_Wildcat Painting Top Left.glb": 45972,
      "./_Wildcat Painting Top Right.glb": 45980,
      "./_Wolf Painting Bottom Left.glb": 45985,
      "./_Wolf Painting Bottom Right.glb": 45991,
      "./_Wolf Painting Top Left.glb": 45998,
      "./_Wolf Painting Top Right.glb": 46004,
      "./_Yellow Banner Flag Hanging.glb": 46008,
      "./_Yellow Banner Flag.glb": 46011,
      "./_Yellow Banner Hanging.glb": 46013,
      "./_Yellow Bed Head.glb": 46020,
      "./_Yellow Strongbed Head.glb": 46024,
      "./auto_miner_body.glb": 46033,
      "./auto_miner_drill_back.glb": 46041,
      "./auto_miner_drill_front.glb": 46048,
      "./auto_miner_foot_back.glb": 46051,
      "./auto_miner_foot_front.glb": 46057,
      "./auto_miner_lunite_body.glb": 46061,
      "./auto_miner_lunite_drill_back.glb": 46066,
      "./auto_miner_lunite_drill_front.glb": 46074,
      "./auto_miner_lunite_foot_back.glb": 46077,
      "./auto_miner_lunite_foot_front.glb": 46086,
      "./baf2_coolant_pipe_none.glb": 46092,
      "./baf2_coolant_pipe_nx.glb": 46097,
      "./baf2_coolant_pipe_nx_ny.glb": 46102,
      "./baf2_coolant_pipe_nx_ny_nz.glb": 46107,
      "./baf2_coolant_pipe_nx_ny_nz_px.glb": 46114,
      "./baf2_coolant_pipe_nx_ny_nz_px_py.glb": 46122,
      "./baf2_coolant_pipe_nx_ny_nz_px_py_pz.glb": 46131,
      "./baf2_coolant_pipe_nx_ny_nz_px_pz.glb": 46140,
      "./baf2_coolant_pipe_nx_ny_nz_py.glb": 46147,
      "./baf2_coolant_pipe_nx_ny_nz_py_pz.glb": 46154,
      "./baf2_coolant_pipe_nx_ny_nz_pz.glb": 46162,
      "./baf2_coolant_pipe_nx_ny_px.glb": 46171,
      "./baf2_coolant_pipe_nx_ny_px_py.glb": 46174,
      "./baf2_coolant_pipe_nx_ny_px_py_pz.glb": 46179,
      "./baf2_coolant_pipe_nx_ny_px_pz.glb": 46186,
      "./baf2_coolant_pipe_nx_ny_py.glb": 46195,
      "./baf2_coolant_pipe_nx_ny_py_pz.glb": 46200,
      "./baf2_coolant_pipe_nx_ny_pz.glb": 46204,
      "./baf2_coolant_pipe_nx_nz.glb": 46210,
      "./baf2_coolant_pipe_nx_nz_px.glb": 46213,
      "./baf2_coolant_pipe_nx_nz_px_py.glb": 46219,
      "./baf2_coolant_pipe_nx_nz_px_py_pz.glb": 46226,
      "./baf2_coolant_pipe_nx_nz_px_pz.glb": 46232,
      "./baf2_coolant_pipe_nx_nz_py.glb": 46235,
      "./baf2_coolant_pipe_nx_nz_py_pz.glb": 46241,
      "./baf2_coolant_pipe_nx_nz_pz.glb": 46244,
      "./baf2_coolant_pipe_nx_px.glb": 46248,
      "./baf2_coolant_pipe_nx_px_py.glb": 46253,
      "./baf2_coolant_pipe_nx_px_py_pz.glb": 46261,
      "./baf2_coolant_pipe_nx_px_pz.glb": 46266,
      "./baf2_coolant_pipe_nx_py.glb": 46272,
      "./baf2_coolant_pipe_nx_py_pz.glb": 46276,
      "./baf2_coolant_pipe_nx_pz.glb": 46284,
      "./baf2_coolant_pipe_ny.glb": 46289,
      "./baf2_coolant_pipe_ny_nz.glb": 46294,
      "./baf2_coolant_pipe_ny_nz_px.glb": 46303,
      "./baf2_coolant_pipe_ny_nz_px_py.glb": 46309,
      "./baf2_coolant_pipe_ny_nz_px_py_pz.glb": 46317,
      "./baf2_coolant_pipe_ny_nz_px_pz.glb": 46322,
      "./baf2_coolant_pipe_ny_nz_py.glb": 46329,
      "./baf2_coolant_pipe_ny_nz_py_pz.glb": 46331,
      "./baf2_coolant_pipe_ny_nz_pz.glb": 46340,
      "./baf2_coolant_pipe_ny_px.glb": 46348,
      "./baf2_coolant_pipe_ny_px_py.glb": 46351,
      "./baf2_coolant_pipe_ny_px_py_pz.glb": 46356,
      "./baf2_coolant_pipe_ny_px_pz.glb": 46360,
      "./baf2_coolant_pipe_ny_py.glb": 46365,
      "./baf2_coolant_pipe_ny_py_pz.glb": 46369,
      "./baf2_coolant_pipe_ny_pz.glb": 46377,
      "./baf2_coolant_pipe_nz.glb": 46384,
      "./baf2_coolant_pipe_nz_px.glb": 46392,
      "./baf2_coolant_pipe_nz_px_py.glb": 46396,
      "./baf2_coolant_pipe_nz_px_py_pz.glb": 46405,
      "./baf2_coolant_pipe_nz_px_pz.glb": 46410,
      "./baf2_coolant_pipe_nz_py.glb": 46418,
      "./baf2_coolant_pipe_nz_py_pz.glb": 46420,
      "./baf2_coolant_pipe_nz_pz.glb": 46429,
      "./baf2_coolant_pipe_px.glb": 46433,
      "./baf2_coolant_pipe_px_py.glb": 46442,
      "./baf2_coolant_pipe_px_py_pz.glb": 46447,
      "./baf2_coolant_pipe_px_pz.glb": 46453,
      "./baf2_coolant_pipe_py.glb": 46456,
      "./baf2_coolant_pipe_py_pz.glb": 46464,
      "./baf2_coolant_pipe_pz.glb": 46473,
      "./baf2_fluid_pipe_none.glb": 46479,
      "./baf2_fluid_pipe_nx.glb": 46488,
      "./baf2_fluid_pipe_nx_ny.glb": 46490,
      "./baf2_fluid_pipe_nx_ny_nz.glb": 46496,
      "./baf2_fluid_pipe_nx_ny_nz_px.glb": 46500,
      "./baf2_fluid_pipe_nx_ny_nz_px_py.glb": 46507,
      "./baf2_fluid_pipe_nx_ny_nz_px_py_pz.glb": 46516,
      "./baf2_fluid_pipe_nx_ny_nz_px_pz.glb": 46524,
      "./baf2_fluid_pipe_nx_ny_nz_py.glb": 46533,
      "./baf2_fluid_pipe_nx_ny_nz_py_pz.glb": 46538,
      "./baf2_fluid_pipe_nx_ny_nz_pz.glb": 46545,
      "./baf2_fluid_pipe_nx_ny_px.glb": 46554,
      "./baf2_fluid_pipe_nx_ny_px_py.glb": 46562,
      "./baf2_fluid_pipe_nx_ny_px_py_pz.glb": 46568,
      "./baf2_fluid_pipe_nx_ny_px_pz.glb": 46570,
      "./baf2_fluid_pipe_nx_ny_py.glb": 46576,
      "./baf2_fluid_pipe_nx_ny_py_pz.glb": 46578,
      "./baf2_fluid_pipe_nx_ny_pz.glb": 46584,
      "./baf2_fluid_pipe_nx_nz.glb": 46587,
      "./baf2_fluid_pipe_nx_nz_px.glb": 46590,
      "./baf2_fluid_pipe_nx_nz_px_py.glb": 46595,
      "./baf2_fluid_pipe_nx_nz_px_py_pz.glb": 46602,
      "./baf2_fluid_pipe_nx_nz_px_pz.glb": 46607,
      "./baf2_fluid_pipe_nx_nz_py.glb": 46613,
      "./baf2_fluid_pipe_nx_nz_py_pz.glb": 46618,
      "./baf2_fluid_pipe_nx_nz_pz.glb": 46622,
      "./baf2_fluid_pipe_nx_px.glb": 46626,
      "./baf2_fluid_pipe_nx_px_py.glb": 46632,
      "./baf2_fluid_pipe_nx_px_py_pz.glb": 46636,
      "./baf2_fluid_pipe_nx_px_pz.glb": 46641,
      "./baf2_fluid_pipe_nx_py.glb": 46647,
      "./baf2_fluid_pipe_nx_py_pz.glb": 46653,
      "./baf2_fluid_pipe_nx_pz.glb": 46662,
      "./baf2_fluid_pipe_ny.glb": 46668,
      "./baf2_fluid_pipe_ny_nz.glb": 46673,
      "./baf2_fluid_pipe_ny_nz_px.glb": 46677,
      "./baf2_fluid_pipe_ny_nz_px_py.glb": 46682,
      "./baf2_fluid_pipe_ny_nz_px_py_pz.glb": 46687,
      "./baf2_fluid_pipe_ny_nz_px_pz.glb": 46695,
      "./baf2_fluid_pipe_ny_nz_py.glb": 46700,
      "./baf2_fluid_pipe_ny_nz_py_pz.glb": 46702,
      "./baf2_fluid_pipe_ny_nz_pz.glb": 46709,
      "./baf2_fluid_pipe_ny_px.glb": 46715,
      "./baf2_fluid_pipe_ny_px_py.glb": 46722,
      "./baf2_fluid_pipe_ny_px_py_pz.glb": 46730,
      "./baf2_fluid_pipe_ny_px_pz.glb": 46735,
      "./baf2_fluid_pipe_ny_py.glb": 46741,
      "./baf2_fluid_pipe_ny_py_pz.glb": 46747,
      "./baf2_fluid_pipe_ny_pz.glb": 46751,
      "./baf2_fluid_pipe_nz.glb": 46757,
      "./baf2_fluid_pipe_nz_px.glb": 46765,
      "./baf2_fluid_pipe_nz_px_py.glb": 46768,
      "./baf2_fluid_pipe_nz_px_py_pz.glb": 46772,
      "./baf2_fluid_pipe_nz_px_pz.glb": 46776,
      "./baf2_fluid_pipe_nz_py.glb": 46785,
      "./baf2_fluid_pipe_nz_py_pz.glb": 46788,
      "./baf2_fluid_pipe_nz_pz.glb": 46790,
      "./baf2_fluid_pipe_px.glb": 46792,
      "./baf2_fluid_pipe_px_py.glb": 46800,
      "./baf2_fluid_pipe_px_py_pz.glb": 46806,
      "./baf2_fluid_pipe_px_pz.glb": 46815,
      "./baf2_fluid_pipe_py.glb": 46824,
      "./baf2_fluid_pipe_py_pz.glb": 46830,
      "./baf2_fluid_pipe_pz.glb": 46833,
      "./baf2_water_pipe_none.glb": 46836,
      "./baf2_water_pipe_nx.glb": 46841,
      "./baf2_water_pipe_nx_ny.glb": 46843,
      "./baf2_water_pipe_nx_ny_nz.glb": 46847,
      "./baf2_water_pipe_nx_ny_nz_px.glb": 46854,
      "./baf2_water_pipe_nx_ny_nz_px_py.glb": 46857,
      "./baf2_water_pipe_nx_ny_nz_px_py_pz.glb": 46866,
      "./baf2_water_pipe_nx_ny_nz_px_pz.glb": 46872,
      "./baf2_water_pipe_nx_ny_nz_py.glb": 46880,
      "./baf2_water_pipe_nx_ny_nz_py_pz.glb": 46884,
      "./baf2_water_pipe_nx_ny_nz_pz.glb": 46891,
      "./baf2_water_pipe_nx_ny_px.glb": 46895,
      "./baf2_water_pipe_nx_ny_px_py.glb": 46903,
      "./baf2_water_pipe_nx_ny_px_py_pz.glb": 46911,
      "./baf2_water_pipe_nx_ny_px_pz.glb": 46918,
      "./baf2_water_pipe_nx_ny_py.glb": 46927,
      "./baf2_water_pipe_nx_ny_py_pz.glb": 46935,
      "./baf2_water_pipe_nx_ny_pz.glb": 46937,
      "./baf2_water_pipe_nx_nz.glb": 46941,
      "./baf2_water_pipe_nx_nz_px.glb": 46944,
      "./baf2_water_pipe_nx_nz_px_py.glb": 46953,
      "./baf2_water_pipe_nx_nz_px_py_pz.glb": 46956,
      "./baf2_water_pipe_nx_nz_px_pz.glb": 46964,
      "./baf2_water_pipe_nx_nz_py.glb": 46972,
      "./baf2_water_pipe_nx_nz_py_pz.glb": 46981,
      "./baf2_water_pipe_nx_nz_pz.glb": 46985,
      "./baf2_water_pipe_nx_px.glb": 46992,
      "./baf2_water_pipe_nx_px_py.glb": 46999,
      "./baf2_water_pipe_nx_px_py_pz.glb": 47007,
      "./baf2_water_pipe_nx_px_pz.glb": 47011,
      "./baf2_water_pipe_nx_py.glb": 47013,
      "./baf2_water_pipe_nx_py_pz.glb": 47019,
      "./baf2_water_pipe_nx_pz.glb": 47024,
      "./baf2_water_pipe_ny.glb": 47027,
      "./baf2_water_pipe_ny_nz.glb": 47030,
      "./baf2_water_pipe_ny_nz_px.glb": 47039,
      "./baf2_water_pipe_ny_nz_px_py.glb": 47048,
      "./baf2_water_pipe_ny_nz_px_py_pz.glb": 47053,
      "./baf2_water_pipe_ny_nz_px_pz.glb": 47060,
      "./baf2_water_pipe_ny_nz_py.glb": 47065,
      "./baf2_water_pipe_ny_nz_py_pz.glb": 47069,
      "./baf2_water_pipe_ny_nz_pz.glb": 47074,
      "./baf2_water_pipe_ny_px.glb": 47078,
      "./baf2_water_pipe_ny_px_py.glb": 47083,
      "./baf2_water_pipe_ny_px_py_pz.glb": 47090,
      "./baf2_water_pipe_ny_px_pz.glb": 47095,
      "./baf2_water_pipe_ny_py.glb": 47104,
      "./baf2_water_pipe_ny_py_pz.glb": 47112,
      "./baf2_water_pipe_ny_pz.glb": 47117,
      "./baf2_water_pipe_nz.glb": 47119,
      "./baf2_water_pipe_nz_px.glb": 47127,
      "./baf2_water_pipe_nz_px_py.glb": 47130,
      "./baf2_water_pipe_nz_px_py_pz.glb": 47139,
      "./baf2_water_pipe_nz_px_pz.glb": 47147,
      "./baf2_water_pipe_nz_py.glb": 47155,
      "./baf2_water_pipe_nz_py_pz.glb": 47160,
      "./baf2_water_pipe_nz_pz.glb": 47162,
      "./baf2_water_pipe_px.glb": 47165,
      "./baf2_water_pipe_px_py.glb": 47174,
      "./baf2_water_pipe_px_py_pz.glb": 47177,
      "./baf2_water_pipe_px_pz.glb": 47179,
      "./baf2_water_pipe_py.glb": 47181,
      "./baf2_water_pipe_py_pz.glb": 47189,
      "./baf2_water_pipe_pz.glb": 47192,
      "./beam_arm.glb": 47198,
      "./beam_arm_mirrored.glb": 47201,
      "./bebek_bebek_bebek.glb": 47210,
      "./bin.glb": 47218,
      "./bobino_musculino.glb": 47225,
      "./bobzilla.glb": 47229,
      "./boiling_pot.glb": 47237,
      "./bone_antlers_model.glb": 47239,
      "./boss_target.glb": 47245,
      "./brra_brra_pachim.glb": 47249,
      "./cannon_barrel_back.glb": 47255,
      "./cannon_barrel_front.glb": 47263,
      "./cannon_bottom_back.glb": 47266,
      "./cannon_bottom_front.glb": 47270,
      "./cannon_top_back.glb": 47276,
      "./cannon_top_front.glb": 47278,
      "./capitano_explovissimo.glb": 47282,
      "./cappuccino_ninjino.glb": 47288,
      "./carpet_black_model.glb": 47291,
      "./carpet_blue_model.glb": 47295,
      "./carpet_brown_model.glb": 47298,
      "./carpet_cyan_model.glb": 47302,
      "./carpet_gray_model.glb": 47308,
      "./carpet_green_model.glb": 47315,
      "./carpet_light_blue_model.glb": 47318,
      "./carpet_light_gray_model.glb": 47325,
      "./carpet_lime_model.glb": 47328,
      "./carpet_magenta_model.glb": 47330,
      "./carpet_orange_model.glb": 47333,
      "./carpet_pink_model.glb": 47336,
      "./carpet_purple_model.glb": 47345,
      "./carpet_red_model.glb": 47347,
      "./carpet_white_model.glb": 47352,
      "./carpet_yellow_model.glb": 47358,
      "./chili_pepper_stage0_lava_model.glb": 47361,
      "./chili_pepper_stage0_model.glb": 47365,
      "./chili_pepper_stage1_lava_model.glb": 47368,
      "./chili_pepper_stage1_model.glb": 47373,
      "./chili_pepper_stage2_lava_model.glb": 47378,
      "./chili_pepper_stage2_model.glb": 47382,
      "./chili_pepper_stage3_lava_model.glb": 47388,
      "./chili_pepper_stage3_model.glb": 47393,
      "./chili_pepper_stage4_lava_model.glb": 47398,
      "./chili_pepper_stage4_model.glb": 47405,
      "./chili_pepper_stage5_lava_model.glb": 47407,
      "./chili_pepper_stage5_model.glb": 47410,
      "./chili_pepper_stage6_lava_model.glb": 47418,
      "./chimpanzano_bananano.glb": 47426,
      "./chopping_board.glb": 47428,
      "./crystal.glb": 47432,
      "./eclipse_dial.glb": 47441,
      "./extractor_pipe_elbow_nx_ny.glb": 47443,
      "./extractor_pipe_elbow_nx_nz.glb": 47445,
      "./extractor_pipe_elbow_nx_py.glb": 47450,
      "./extractor_pipe_elbow_nx_pz.glb": 47454,
      "./extractor_pipe_elbow_ny_nz.glb": 47462,
      "./extractor_pipe_elbow_ny_px.glb": 47469,
      "./extractor_pipe_elbow_ny_pz.glb": 47477,
      "./extractor_pipe_elbow_nz_px.glb": 47486,
      "./extractor_pipe_elbow_nz_py.glb": 47495,
      "./extractor_pipe_elbow_px_py.glb": 47500,
      "./extractor_pipe_elbow_px_pz.glb": 47504,
      "./extractor_pipe_elbow_py_pz.glb": 47512,
      "./extractor_pipe_end_nx.glb": 47521,
      "./extractor_pipe_end_ny.glb": 47530,
      "./extractor_pipe_end_nz.glb": 47534,
      "./extractor_pipe_end_px.glb": 47538,
      "./extractor_pipe_end_py.glb": 47541,
      "./extractor_pipe_end_pz.glb": 47550,
      "./extractor_pipe_isolated.glb": 47559,
      "./extractor_pipe_straight_x.glb": 47564,
      "./extractor_pipe_straight_y.glb": 47571,
      "./extractor_pipe_straight_z.glb": 47576,
      "./filter_pipe_input_nx.glb": 47583,
      "./filter_pipe_input_ny.glb": 47591,
      "./filter_pipe_input_nz.glb": 47597,
      "./filter_pipe_input_px.glb": 47602,
      "./filter_pipe_input_py.glb": 47610,
      "./filter_pipe_input_pz.glb": 47615,
      "./floor_quarters.glb": 47624,
      "./football.glb": 47629,
      "./frying_pan.glb": 47638,
      "./glowing_mushroom.glb": 47646,
      "./glowing_mushroom_wall.glb": 47651,
      "./gold_antlers_model.glb": 47658,
      "./hob_boiling.glb": 47664,
      "./hob_frying.glb": 47667,
      "./il_wizardini_del_porko.glb": 47675,
      "./job_application.glb": 47682,
      "./john_beef.glb": 47686,
      "./jump_pad.glb": 47690,
      "./jump_pad_strong.glb": 47694,
      "./jump_pad_super.glb": 47700,
      "./jump_pad_weak.glb": 47702,
      "./kitchen_worktop.glb": 47706,
      "./landing_pad.glb": 47708,
      "./lantern.glb": 47717,
      "./lantern_wall.glb": 47719,
      "./lily_pad_model.glb": 47724,
      "./lucchia_blocchi.glb": 47730,
      "./merger_pipe_output_nx.glb": 47739,
      "./merger_pipe_output_ny.glb": 47742,
      "./merger_pipe_output_nz.glb": 47744,
      "./merger_pipe_output_px.glb": 47746,
      "./merger_pipe_output_py.glb": 47751,
      "./merger_pipe_output_pz.glb": 47755,
      "./monsieur_bedwar.glb": 47760,
      "./mortar_goblin.glb": 47769,
      "./noticeboard_standing.glb": 47775,
      "./noticeboard_standing_bottom.glb": 47779,
      "./noticeboard_standing_bottom_left.glb": 47783,
      "./noticeboard_standing_bottom_right.glb": 47791,
      "./noticeboard_standing_horizontal.glb": 47798,
      "./noticeboard_standing_horizontal_left.glb": 47802,
      "./noticeboard_standing_horizontal_right.glb": 47810,
      "./noticeboard_standing_left.glb": 47815,
      "./noticeboard_standing_leg.glb": 47823,
      "./noticeboard_standing_right.glb": 47829,
      "./noticeboard_standing_single.glb": 47837,
      "./noticeboard_standing_top.glb": 47839,
      "./noticeboard_standing_top_left.glb": 47847,
      "./noticeboard_standing_top_right.glb": 47856,
      "./noticeboard_standing_vertical.glb": 47864,
      "./noticeboard_standing_vertical_bottom.glb": 47866,
      "./noticeboard_standing_vertical_top.glb": 47869,
      "./noticeboard_wall.glb": 47878,
      "./noticeboard_wall_bottom.glb": 47887,
      "./noticeboard_wall_bottom_left.glb": 47895,
      "./noticeboard_wall_bottom_right.glb": 47902,
      "./noticeboard_wall_horizontal.glb": 47909,
      "./noticeboard_wall_horizontal_left.glb": 47912,
      "./noticeboard_wall_horizontal_right.glb": 47918,
      "./noticeboard_wall_left.glb": 47922,
      "./noticeboard_wall_right.glb": 47931,
      "./noticeboard_wall_single.glb": 47937,
      "./noticeboard_wall_top.glb": 47941,
      "./noticeboard_wall_top_left.glb": 47946,
      "./noticeboard_wall_top_right.glb": 47954,
      "./noticeboard_wall_vertical.glb": 47959,
      "./noticeboard_wall_vertical_bottom.glb": 47966,
      "./noticeboard_wall_vertical_top.glb": 47975,
      "./pipe_elbow_nx_ny.glb": 47980,
      "./pipe_elbow_nx_nz.glb": 47988,
      "./pipe_elbow_nx_py.glb": 47996,
      "./pipe_elbow_nx_pz.glb": 47999,
      "./pipe_elbow_ny_nz.glb": 48007,
      "./pipe_elbow_ny_px.glb": 48014,
      "./pipe_elbow_ny_pz.glb": 48023,
      "./pipe_elbow_nz_px.glb": 48031,
      "./pipe_elbow_nz_py.glb": 48039,
      "./pipe_elbow_px_py.glb": 48042,
      "./pipe_elbow_px_pz.glb": 48049,
      "./pipe_elbow_py_pz.glb": 48057,
      "./pipe_end_nx.glb": 48059,
      "./pipe_end_ny.glb": 48062,
      "./pipe_end_nz.glb": 48064,
      "./pipe_end_px.glb": 48070,
      "./pipe_end_py.glb": 48079,
      "./pipe_end_pz.glb": 48082,
      "./pipe_isolated.glb": 48089,
      "./pipe_straight_x.glb": 48094,
      "./pipe_straight_y.glb": 48103,
      "./pipe_straight_z.glb": 48112,
      "./rocket_full.glb": 48115,
      "./rocket_northeast_1.glb": 48117,
      "./rocket_northeast_2.glb": 48121,
      "./rocket_northeast_3.glb": 48123,
      "./rocket_northeast_4.glb": 48130,
      "./rocket_northeast_5.glb": 48132,
      "./rocket_northwest_1.glb": 48138,
      "./rocket_northwest_2.glb": 48140,
      "./rocket_northwest_3.glb": 48145,
      "./rocket_northwest_4.glb": 48150,
      "./rocket_northwest_5.glb": 48158,
      "./rocket_southeast_1.glb": 48162,
      "./rocket_southeast_2.glb": 48167,
      "./rocket_southeast_3.glb": 48176,
      "./rocket_southeast_4.glb": 48179,
      "./rocket_southeast_5.glb": 48183,
      "./rocket_southwest_1.glb": 48189,
      "./rocket_southwest_2.glb": 48191,
      "./rocket_southwest_3.glb": 48194,
      "./rocket_southwest_4.glb": 48202,
      "./rocket_southwest_5.glb": 48207,
      "./rune_sigil.glb": 48214,
      "./slicing_board.glb": 48222,
      "./slime_trail.glb": 48224,
      "./splitter_pipe.glb": 48228,
      "./torch.glb": 48231,
      "./torch_black.glb": 48234,
      "./torch_blue.glb": 48238,
      "./torch_brown.glb": 48247,
      "./torch_cyan.glb": 48254,
      "./torch_gray.glb": 48260,
      "./torch_green.glb": 48265,
      "./torch_light_blue.glb": 48269,
      "./torch_light_gray.glb": 48277,
      "./torch_lime.glb": 48283,
      "./torch_magenta.glb": 48287,
      "./torch_orange.glb": 48296,
      "./torch_pink.glb": 48299,
      "./torch_purple.glb": 48308,
      "./torch_red.glb": 48311,
      "./torch_wall.glb": 48314,
      "./torch_wall_black.glb": 48317,
      "./torch_wall_blue.glb": 48322,
      "./torch_wall_brown.glb": 48326,
      "./torch_wall_cyan.glb": 48331,
      "./torch_wall_gray.glb": 48334,
      "./torch_wall_green.glb": 48341,
      "./torch_wall_light_blue.glb": 48347,
      "./torch_wall_light_gray.glb": 48352,
      "./torch_wall_lime.glb": 48358,
      "./torch_wall_magenta.glb": 48361,
      "./torch_wall_orange.glb": 48368,
      "./torch_wall_pink.glb": 48374,
      "./torch_wall_purple.glb": 48380,
      "./torch_wall_red.glb": 48384,
      "./torch_wall_white.glb": 48386,
      "./torch_wall_yellow.glb": 48391,
      "./torch_white.glb": 48395,
      "./torch_yellow.glb": 48404,
      "./twirlina_cappucina.glb": 48406,
      "./ufo.glb": 48408,
      "./vending_machine_bottom.glb": 48417,
      "./vending_machine_top.glb": 48422,
      "./wave_black.glb": 48431,
      "./wave_blue.glb": 48433,
      "./wave_brown.glb": 48442,
      "./wave_cyan.glb": 48446,
      "./wave_green.glb": 48455,
      "./wave_grey.glb": 48460,
      "./wave_light_blue.glb": 48467,
      "./wave_light_grey.glb": 48471,
      "./wave_lime.glb": 48480,
      "./wave_magenta.glb": 48489,
      "./wave_orange.glb": 48491,
      "./wave_pink.glb": 48498,
      "./wave_purple.glb": 48502,
      "./wave_red.glb": 48511,
      "./wave_white.glb": 48519,
      "./wave_yellow.glb": 48528,
      "./wheel.glb": 48531,
      "./wire_elbow_nx_ny.glb": 48535,
      "./wire_elbow_nx_nz.glb": 48542,
      "./wire_elbow_nx_py.glb": 48548,
      "./wire_elbow_nx_pz.glb": 48557,
      "./wire_elbow_ny_nz.glb": 48563,
      "./wire_elbow_ny_px.glb": 48567,
      "./wire_elbow_ny_pz.glb": 48571,
      "./wire_elbow_nz_px.glb": 48578,
      "./wire_elbow_nz_py.glb": 48584,
      "./wire_elbow_px_py.glb": 48591,
      "./wire_elbow_px_pz.glb": 48595,
      "./wire_elbow_py_pz.glb": 48604,
      "./wire_end_nx.glb": 48607,
      "./wire_end_ny.glb": 48616,
      "./wire_end_nz.glb": 48618,
      "./wire_end_px.glb": 48625,
      "./wire_end_py.glb": 48634,
      "./wire_end_pz.glb": 48640,
      "./wire_isolated.glb": 48649,
      "./wire_straight_x.glb": 48657,
      "./wire_straight_y.glb": 48665,
      "./wire_straight_z.glb": 48671
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 44083
  },
  52918: (TT, wT, NT) => {
    var dT = {
      "./arrow.png": 52923,
      "./bubble.png": 52930,
      "./critical_hit.png": 52932,
      "./drift.png": 52935,
      "./effect_5.png": 52940,
      "./fishingFishSilhouette.png": 52949,
      "./generic_2.png": 52951,
      "./glint.png": 52960,
      "./heart.png": 52968,
      "./pixel_puff_6.png": 52971,
      "./scary_face.png": 52974,
      "./snowflake.png": 52980,
      "./soul_0.png": 52984,
      "./square_particle.png": 52989,
      "./z-particle.png": 52992
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 52918
  },
  44075: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      ATTACHMENT_IMAGE_NAMES: () => RT,
      CAPE_NAMES: () => BT,
      COSMETIC_MODEL_KEYS: () => AT,
      GROUP_ATLAS_PATHS: () => mT,
      LIFEFORM_ATLAS_PATHS: () => oT,
      MODEL_FILE_PATHS: () => yT,
      PARTICLE_TEXTURE_NAMES: () => fT,
      PLAYER_FILE: () => hT,
      attachmentImageUrl: () => ST,
      blockImageName: () => uT,
      blockImageUrl: () => MT,
      capeUrl: () => FT,
      filePackName: () => YT,
      fileSource: () => xT,
      fileUrl: () => GT,
      groupAtlasUrl: () => WT,
      lifeformAtlasUrl: () => VT,
      particleTextureUrl: () => kT
    });
    const dT = "BBSSSSSSSSSSSSSSSBBBSBBSSSSSSBBBBSSBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBSBSBBSBBSBBSBBSBBSBBBBBBBBSBBSBSSSSSSBBBBBBBBBSBSBSBSBSBSBSBSBSBSBSBSBSBSBSBSSSSSSSBSBBSBBSBSBSBSBSBSSBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBSBBBBBSBBBBBBBBBBBBSSSSSSSSSSSSBSBBSBBSBSBSBSBSSSSSSSSBSBSSBBSSSBSBBSBSBSBSSSSSSSSSSBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBSSSSSBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBBSBBBSSBSBSBSBSBBBSBBBSBBSSBSBBBSBBBSBBBSBBBSBBBSBBBSBBBSBBBSBBBSBBBSBBBSBBBSBBBSBBBBSBBBBBBBBBBBBBBBBBBBBBBBSBSBSBSBSBBBBBBBBBBBBBBBBBSBSBSBSBSBSBSBSBSBSBSBSBSBSBSBSBBSBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBSBSBSBSBSBBBBBSBBBBBBBBBBBBBBBBBBBBBBBSBBBBBSBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBSBSBBBBSSSSSSSBBBSSBSBBBBBBBBBBBBBBBBBBBBBBBBBBSSSSSSSSSSSSBBBBBBBBBBBBBBSSSSSSSSSSSSSSSBBBBBBBBBBBBBBBBBBBBBBBBBSBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBSBBBBBBBBBBBBBBBBBBBBBBBBBBSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSLlLLLLLLLLLLLLLLLLLLLLLLLlLlLlLlLlLlLlLlLLlLlLlLlLlLlLlLlLlLLlLLlllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllll",
      yT = ["Fence", "FenceGate", "Cactus", "Grass", "Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Furnace", "Workbench", "Maple Door", "Maple Door", "_Maple Door Top", "Maple Trapdoor", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Maple Ladder", "Vines", "Iron Ladder", "Artisan Bench", "Wheat Seeds", "Wheat", "White Bed", "White Bed", "_White Bed Head", "Orange Bed", "Orange Bed", "_Orange Bed Head", "Magenta Bed", "Magenta Bed", "_Magenta Bed Head", "Light Blue Bed", "Light Blue Bed", "_Light Blue Bed Head", "Yellow Bed", "Yellow Bed", "_Yellow Bed Head", "Lime Bed", "Lime Bed", "_Lime Bed Head", "Pink Bed", "Pink Bed", "_Pink Bed Head", "Gray Bed", "Gray Bed", "_Gray Bed Head", "Light Gray Bed", "Light Gray Bed", "_Light Gray Bed Head", "Cyan Bed", "Cyan Bed", "_Cyan Bed Head", "Purple Bed", "Purple Bed", "_Purple Bed Head", "Blue Bed", "Blue Bed", "_Blue Bed Head", "Brown Bed", "Brown Bed", "_Brown Bed Head", "Green Bed", "Green Bed", "_Green Bed Head", "Red Bed", "Red Bed", "_Red Bed Head", "Black Bed", "Black Bed", "_Black Bed Head", "Palm Sapling", "Pine Door", "Pine Door", "_Pine Door Top", "Plum Door", "Plum Door", "_Plum Door Top", "Cedar Door", "Cedar Door", "_Cedar Door Top", "Aspen Door", "Aspen Door", "_Aspen Door Top", "Jungle Door", "Jungle Door", "_Jungle Door Top", "Palm Door", "Palm Door", "_Palm Door Top", "Pine Trapdoor", "Plum Trapdoor", "Cedar Trapdoor", "Aspen Trapdoor", "Jungle Trapdoor", "Palm Trapdoor", "Pear Door", "Pear Door", "_Pear Door Top", "Pear Trapdoor", "Pear Sapling", "Board", "Board", "Net", "Cobweb", "Watermelon Seeds", "Pumpkin Seeds", "Melon Seeds", "Potion Table", "Pine Ladder", "Plum Ladder", "Cedar Ladder", "Aspen Ladder", "Jungle Ladder", "Palm Ladder", "Pear Ladder", "carpet_black_model", "Black Carpet", "carpet_blue_model", "Blue Carpet", "carpet_brown_model", "Brown Carpet", "carpet_cyan_model", "Cyan Carpet", "carpet_gray_model", "Gray Carpet", "carpet_light_gray_model", "Light Gray Carpet", "carpet_green_model", "Green Carpet", "carpet_light_blue_model", "Light Blue Carpet", "carpet_lime_model", "Lime Carpet", "carpet_magenta_model", "Magenta Carpet", "carpet_orange_model", "Orange Carpet", "carpet_pink_model", "Pink Carpet", "carpet_purple_model", "Purple Carpet", "carpet_red_model", "Red Carpet", "carpet_white_model", "White Carpet", "carpet_yellow_model", "Yellow Carpet", "Rice", "Cranberries", "Red Mushroom", "Brown Mushroom", "Cotton Seeds", "Tall Grass", "Cherry Door", "Cherry Door", "_Cherry Door Top", "Cherry Trapdoor", "Cherry Sapling", "Cherry Ladder", "Spikes_Wood", "Wood Spikes", "Spikes_Stone", "Stone Spikes", "Spikes_Iron", "Iron Spikes", "Spikes_Gold", "Gold Spikes", "Spikes_Diamond", "Diamond Spikes", "Spikes_Kill", "Kill Spikes", "Corn Seeds", "White Strongbed", "White Strongbed", "_White Strongbed Head", "Orange Strongbed", "Orange Strongbed", "_Orange Strongbed Head", "Magenta Strongbed", "Magenta Strongbed", "_Magenta Strongbed Head", "Light Blue Strongbed", "Light Blue Strongbed", "_Light Blue Strongbed Head", "Yellow Strongbed", "Yellow Strongbed", "_Yellow Strongbed Head", "Lime Strongbed", "Lime Strongbed", "_Lime Strongbed Head", "Pink Strongbed", "Pink Strongbed", "_Pink Strongbed Head", "Gray Strongbed", "Gray Strongbed", "_Gray Strongbed Head", "Light Gray Strongbed", "Light Gray Strongbed", "_Light Gray Strongbed Head", "Cyan Strongbed", "Cyan Strongbed", "_Cyan Strongbed Head", "Purple Strongbed", "Purple Strongbed", "_Purple Strongbed Head", "Blue Strongbed", "Blue Strongbed", "_Blue Strongbed Head", "Brown Strongbed", "Brown Strongbed", "_Brown Strongbed Head", "Green Strongbed", "Green Strongbed", "_Green Strongbed Head", "Red Strongbed", "Red Strongbed", "_Red Strongbed Head", "Black Strongbed", "Black Strongbed", "_Black Strongbed Head", "Timed Spike Bomb Block", "Fat Brown Mushroom", "Fat Red Mushroom", "chili_pepper_stage0_model", "Chili Pepper Seeds", "chili_pepper_stage1_model", "chili_pepper_stage2_model", "chili_pepper_stage3_model", "chili_pepper_stage4_model", "chili_pepper_stage5_model", "chili_pepper_stage0_lava_model", "chili_pepper_stage1_lava_model", "chili_pepper_stage2_lava_model", "chili_pepper_stage3_lava_model", "chili_pepper_stage4_lava_model", "chili_pepper_stage5_lava_model", "chili_pepper_stage6_lava_model", "Pig Spawner Block", "Cow Spawner Block", "Sheep Spawner Block", "Cave Golem Spawner Block", "Draugr Zombie Spawner Block", "Draugr Skeleton Spawner Block", "Empty Spawner Block", "Frost Golem Spawner Block", "Frost Zombie Spawner Block", "Frost Skeleton Spawner Block", "Draugr Knight Spawner Block", "Spectral Grass", "Spectral Door", "Spectral Door", "_Spectral Door Top", "Spectral Trapdoor", "Spectral Sapling", "Spectral Ladder", "Wood Enchanting Table", "Wood Enchanting Table", "Stone Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table", "Diamond Enchanting Table", "Pine Grass", "Pine Fern", "Fallen Pine Cone", "Wolf Spawner Block", "Bear Spawner Block", "Deer Spawner Block", "Stag Spawner Block", "bone_antlers_model", "Bone Antlers", "gold_antlers_model", "Gold Antlers", "Gold Watermelon Stag Spawner Block", "Salvaging Table", "Leaf Bed", "Leaf Bed", "Jungle Tall Grass", "Catnip", "Mango Door", "Mango Door", "_Mango Door Top", "Mango Trapdoor", "Mango Sapling", "Mango Ladder", "Banana Seeds", "Dangling Rope", "Dangling Rope", "Dangling Vine", "Dangling Vine", "Gorilla Spawner Block", "Wildcat Spawner Block", "Draugr Huntress Spawner Block", "Magma Golem Spawner Block", "Horse Spawner Block", "Autumn Fern", "Carrot Seeds", "Potato Seeds", "Beetroot Seeds", "White Banner", "White Banner", "_White Banner Flag Hanging", "_White Banner Flag", "_White Banner Hanging", "Orange Banner", "Orange Banner", "_Orange Banner Flag Hanging", "_Orange Banner Flag", "_Orange Banner Hanging", "Magenta Banner", "Magenta Banner", "_Magenta Banner Flag Hanging", "_Magenta Banner Flag", "_Magenta Banner Hanging", "Light Blue Banner", "Light Blue Banner", "_Light Blue Banner Flag Hanging", "_Light Blue Banner Flag", "_Light Blue Banner Hanging", "Yellow Banner", "Yellow Banner", "_Yellow Banner Flag Hanging", "_Yellow Banner Flag", "_Yellow Banner Hanging", "Lime Banner", "Lime Banner", "_Lime Banner Flag Hanging", "_Lime Banner Flag", "_Lime Banner Hanging", "Pink Banner", "Pink Banner", "_Pink Banner Flag Hanging", "_Pink Banner Flag", "_Pink Banner Hanging", "Gray Banner", "Gray Banner", "_Gray Banner Flag Hanging", "_Gray Banner Flag", "_Gray Banner Hanging", "Light Gray Banner", "Light Gray Banner", "_Light Gray Banner Flag Hanging", "_Light Gray Banner Flag", "_Light Gray Banner Hanging", "Cyan Banner", "Cyan Banner", "_Cyan Banner Flag Hanging", "_Cyan Banner Flag", "_Cyan Banner Hanging", "Purple Banner", "Purple Banner", "_Purple Banner Flag Hanging", "_Purple Banner Flag", "_Purple Banner Hanging", "Blue Banner", "Blue Banner", "_Blue Banner Flag Hanging", "_Blue Banner Flag", "_Blue Banner Hanging", "Brown Banner", "Brown Banner", "_Brown Banner Flag Hanging", "_Brown Banner Flag", "_Brown Banner Hanging", "Green Banner", "Green Banner", "_Green Banner Flag Hanging", "_Green Banner Flag", "_Green Banner Hanging", "Red Banner", "Red Banner", "_Red Banner Flag Hanging", "_Red Banner Flag", "_Red Banner Hanging", "Black Banner", "Black Banner", "_Black Banner Flag Hanging", "_Black Banner Flag", "_Black Banner Hanging", "Draugr Banner", "Draugr Banner", "_Draugr Banner Flag Hanging", "_Draugr Banner Flag", "_Draugr Banner Hanging", "Spirit Golem Spawner Block", "Spirit Wolf Spawner Block", "Spirit Bear Spawner Block", "Spirit Stag Spawner Block", "Spirit Gorilla Spawner Block", "_Sheep Painting Top Left", "Sheep Painting", "_Sheep Painting Top Right", "_Sheep Painting Bottom Left", "_Sheep Painting Bottom Right", "_Cow Painting Top Left", "Cow Painting", "_Cow Painting Top Right", "_Cow Painting Bottom Left", "_Cow Painting Bottom Right", "_Pig Painting Top Left", "Pig Painting", "_Pig Painting Top Right", "_Pig Painting Bottom Left", "_Pig Painting Bottom Right", "_Horse Painting Top Left", "Horse Painting", "_Horse Painting Top Right", "_Horse Painting Bottom Left", "_Horse Painting Bottom Right", "_Wolf Painting Top Left", "Wolf Painting", "_Wolf Painting Top Right", "_Wolf Painting Bottom Left", "_Wolf Painting Bottom Right", "_Deer Painting Top Left", "Deer Painting", "_Deer Painting Top Right", "_Deer Painting Bottom Left", "_Deer Painting Bottom Right", "_Wildcat Painting Top Left", "Wildcat Painting", "_Wildcat Painting Top Right", "_Wildcat Painting Bottom Left", "_Wildcat Painting Bottom Right", "Draugr Warper Spawner Block", "Radar", "_Radar Dish Up", "Inactive Radar", "_Radar Dish Down", "Active Radar", "Gold Trophy", "Gold Trophy", "Small Magenta Pod", "Small Magenta Pod", "_Small Magenta Pod Mid", "_Small Magenta Pod Top", "Small Light Gray Pod", "Small Light Gray Pod", "_Small Light Gray Pod Mid", "_Small Light Gray Pod Top", "Small Red Pod", "Small Red Pod", "_Small Red Pod Mid", "_Small Red Pod Top", "Frost Wraith Spawner Block", "Draugr Reaver Spawner Block", "Small White Pod", "Small White Pod", "_Small White Pod Mid", "_Small White Pod Top", "Small Orange Pod", "Small Orange Pod", "_Small Orange Pod Mid", "_Small Orange Pod Top", "Small Light Blue Pod", "Small Light Blue Pod", "_Small Light Blue Pod Mid", "_Small Light Blue Pod Top", "Small Yellow Pod", "Small Yellow Pod", "_Small Yellow Pod Mid", "_Small Yellow Pod Top", "Small Lime Pod", "Small Lime Pod", "_Small Lime Pod Mid", "_Small Lime Pod Top", "Small Pink Pod", "Small Pink Pod", "_Small Pink Pod Mid", "_Small Pink Pod Top", "Small Gray Pod", "Small Gray Pod", "_Small Gray Pod Mid", "_Small Gray Pod Top", "Small Cyan Pod", "Small Cyan Pod", "_Small Cyan Pod Mid", "_Small Cyan Pod Top", "Small Purple Pod", "Small Purple Pod", "_Small Purple Pod Mid", "_Small Purple Pod Top", "Small Blue Pod", "Small Blue Pod", "_Small Blue Pod Mid", "_Small Blue Pod Top", "Small Brown Pod", "Small Brown Pod", "_Small Brown Pod Mid", "_Small Brown Pod Top", "Small Green Pod", "Small Green Pod", "_Small Green Pod Mid", "_Small Green Pod Top", "Small Black Pod", "Small Black Pod", "_Small Black Pod Mid", "_Small Black Pod Top", "Skull Banner", "Skull Banner", "_Skull Banner Flag Hanging", "_Skull Banner Flag", "_Skull Banner Hanging", "Rainbow Banner", "Rainbow Banner", "_Rainbow Banner Flag Hanging", "_Rainbow Banner Flag", "_Rainbow Banner Hanging", "2_block", "bebek_bebek_bebek", "bobino_musculino", "bobzilla", "brra_brra_pachim", "capitano_explovissimo", "cappuccino_ninjino", "chimpanzano_bananano", "il_wizardini_del_porko", "lucchia_blocchi", "monsieur_bedwar", "twirlina_cappucina", "boiling_pot", "chopping_board", "frying_pan", "hob_boiling", "hob_frying", "kitchen_worktop", "slicing_board", "Wood Trophy", "Wood Trophy", "Stone Trophy", "Stone Trophy", "Iron Trophy", "Iron Trophy", "Diamond Trophy", "Diamond Trophy", "Moonstone Trophy", "Moonstone Trophy", "wave_black", "wave_blue", "wave_brown", "wave_cyan", "wave_green", "wave_grey", "wave_light_blue", "wave_light_grey", "wave_lime", "wave_magenta", "wave_orange", "wave_pink", "wave_purple", "wave_red", "wave_white", "wave_yellow", "White Directional Arrow", "White Directional Arrow", "Orange Directional Arrow", "Orange Directional Arrow", "Magenta Directional Arrow", "Magenta Directional Arrow", "Light Blue Directional Arrow", "Light Blue Directional Arrow", "Yellow Directional Arrow", "Yellow Directional Arrow", "Lime Directional Arrow", "Lime Directional Arrow", "Pink Directional Arrow", "Pink Directional Arrow", "Grey Directional Arrow", "Grey Directional Arrow", "Light Grey Directional Arrow", "Light Grey Directional Arrow", "Cyan Directional Arrow", "Cyan Directional Arrow", "Purple Directional Arrow", "Purple Directional Arrow", "Blue Directional Arrow", "Blue Directional Arrow", "Brown Directional Arrow", "Brown Directional Arrow", "Green Directional Arrow", "Green Directional Arrow", "Red Directional Arrow", "Red Directional Arrow", "Black Directional Arrow", "Black Directional Arrow", "bin", "vending_machine_bottom", "Vending Machine", "vending_machine_top", "job_application", "john_beef", "67", "wheel", "ufo", "torch", "torch_wall", "torch_yellow", "torch_wall_yellow", "torch_white", "torch_wall_white", "torch_red", "torch_wall_red", "torch_purple", "torch_wall_purple", "torch_pink", "torch_wall_pink", "torch_orange", "torch_wall_orange", "torch_magenta", "torch_wall_magenta", "torch_lime", "torch_wall_lime", "torch_light_gray", "torch_wall_light_gray", "torch_light_blue", "torch_wall_light_blue", "torch_green", "torch_wall_green", "torch_gray", "torch_wall_gray", "torch_cyan", "torch_wall_cyan", "torch_brown", "torch_wall_brown", "torch_blue", "torch_wall_blue", "torch_black", "torch_wall_black", "landing_pad", "Landing Pad", "jump_pad_weak", "Weak Jump Pad", "jump_pad", "Jump Pad", "jump_pad_strong", "Strong Jump Pad", "jump_pad_super", "Super Jump Pad", "football", "glowing_mushroom", "glowing_mushroom_wall", "crystal", "slime_trail", "Slime Trail", "pipe_isolated", "pipe_end_nx", "pipe_end_ny", "pipe_end_nz", "pipe_end_px", "pipe_end_py", "pipe_end_pz", "pipe_elbow_nx_ny", "pipe_elbow_nx_nz", "pipe_straight_x", "pipe_elbow_nx_py", "pipe_elbow_nx_pz", "pipe_elbow_ny_nz", "pipe_elbow_ny_px", "pipe_straight_y", "pipe_elbow_ny_pz", "pipe_elbow_nz_px", "pipe_elbow_nz_py", "pipe_straight_z", "pipe_elbow_px_py", "pipe_elbow_px_pz", "pipe_elbow_py_pz", "auto_miner_foot_back", "Auto Miner", "auto_miner_drill_front", "auto_miner_drill_back", "auto_miner_foot_front", "auto_miner_body", "rocket_southwest_1", "Rocket Ship", "rocket_southwest_2", "rocket_southwest_3", "rocket_southwest_4", "rocket_southwest_5", "rocket_southeast_1", "rocket_southeast_2", "rocket_southeast_3", "rocket_southeast_4", "rocket_southeast_5", "rocket_northwest_1", "rocket_northwest_2", "rocket_northwest_3", "rocket_northwest_4", "rocket_northwest_5", "rocket_northeast_1", "rocket_northeast_2", "rocket_northeast_3", "rocket_northeast_4", "rocket_northeast_5", "rocket_full", "extractor_pipe_isolated", "extractor_pipe_end_nx", "extractor_pipe_end_ny", "extractor_pipe_end_nz", "extractor_pipe_end_px", "extractor_pipe_end_py", "extractor_pipe_end_pz", "extractor_pipe_elbow_nx_ny", "extractor_pipe_elbow_nx_nz", "extractor_pipe_straight_x", "extractor_pipe_elbow_nx_py", "extractor_pipe_elbow_nx_pz", "extractor_pipe_elbow_ny_nz", "extractor_pipe_elbow_ny_px", "extractor_pipe_straight_y", "extractor_pipe_elbow_ny_pz", "extractor_pipe_elbow_nz_px", "extractor_pipe_elbow_nz_py", "extractor_pipe_straight_z", "extractor_pipe_elbow_px_py", "extractor_pipe_elbow_px_pz", "extractor_pipe_elbow_py_pz", "splitter_pipe", "wire_isolated", "wire_end_nx", "wire_end_ny", "wire_end_nz", "wire_end_px", "wire_end_py", "wire_end_pz", "wire_elbow_nx_ny", "wire_elbow_nx_nz", "wire_straight_x", "wire_elbow_nx_py", "wire_elbow_nx_pz", "wire_elbow_ny_nz", "wire_elbow_ny_px", "wire_straight_y", "wire_elbow_ny_pz", "wire_elbow_nz_px", "wire_elbow_nz_py", "wire_straight_z", "wire_elbow_px_py", "wire_elbow_px_pz", "wire_elbow_py_pz", "filter_pipe_input_pz", "filter_pipe_input_nx", "filter_pipe_input_ny", "filter_pipe_input_nz", "filter_pipe_input_px", "filter_pipe_input_py", "merger_pipe_output_pz", "merger_pipe_output_nx", "merger_pipe_output_ny", "merger_pipe_output_nz", "merger_pipe_output_px", "merger_pipe_output_py", "Stalker Spawner Block", "auto_miner_lunite_foot_back", "Lunite Auto Miner", "auto_miner_lunite_drill_front", "auto_miner_lunite_drill_back", "auto_miner_lunite_foot_front", "auto_miner_lunite_body", "Crone Spawner Block", "Slime Spawner Block", "Iron Guardian Spawner Block", "Gold Guardian Spawner Block", "Diamond Guardian Spawner Block", "Moonstone Guardian Spawner Block", "Dead Bush", "lantern", "lantern_wall", "lily_pad_model", "Lily Pad", "Camel Spawner Block", "_Camel Painting Top Left", "Camel Painting", "_Camel Painting Top Right", "_Camel Painting Bottom Left", "_Camel Painting Bottom Right", "Small Twin Icicle", "Medium Icicle", "Large Icicle", "Large Twin Icicle", "noticeboard_standing", "noticeboard_standing_top", "noticeboard_standing_bottom", "noticeboard_standing_left", "noticeboard_standing_right", "noticeboard_standing_top_left", "noticeboard_standing_top_right", "noticeboard_standing_bottom_left", "noticeboard_standing_bottom_right", "noticeboard_standing_leg", "noticeboard_wall", "noticeboard_wall_top", "noticeboard_wall_bottom", "noticeboard_wall_left", "noticeboard_wall_right", "noticeboard_wall_top_left", "noticeboard_wall_top_right", "noticeboard_wall_bottom_left", "noticeboard_wall_bottom_right", "Tiki Terror Spawner Block", "Maple Fence", "Pine Fence", "Plum Fence", "Cedar Fence", "Aspen Fence", "Jungle Fence", "Palm Fence", "Pear Fence", "Cherry Fence", "Spectral Fence", "Mango Fence", "noticeboard_wall_single", "noticeboard_wall_horizontal_right", "noticeboard_wall_horizontal_left", "noticeboard_wall_horizontal", "noticeboard_wall_vertical_bottom", "noticeboard_wall_vertical_top", "noticeboard_wall_vertical", "noticeboard_standing_single", "noticeboard_standing_horizontal_right", "noticeboard_standing_horizontal_left", "noticeboard_standing_horizontal", "noticeboard_standing_vertical_bottom", "noticeboard_standing_vertical_top", "noticeboard_standing_vertical", "Maple Fence Gate", "Pine Fence Gate", "Plum Fence Gate", "Cedar Fence Gate", "Aspen Fence Gate", "Jungle Fence Gate", "Palm Fence Gate", "Pear Fence Gate", "Cherry Fence Gate", "Spectral Fence Gate", "Mango Fence Gate", "Iron Goofy Golem Spawner Block", "Gold Goofy Golem Spawner Block", "Diamond Goofy Golem Spawner Block", "Moonstone Goofy Golem Spawner Block", "cannon_bottom_back", "cannon_bottom_front", "cannon_barrel_back", "cannon_barrel_front", "cannon_top_back", "cannon_top_front", "floor_quarters", "boss_target", "rune_sigil", "eclipse_dial", "beam_arm", "beam_arm_mirrored", "mortar_goblin", "Showcase", "Pine Item Pedestal", "Plum Item Pedestal", "Cedar Item Pedestal", "Aspen Item Pedestal", "Jungle Item Pedestal", "Palm Item Pedestal", "Pear Item Pedestal", "Cherry Item Pedestal", "Spectral Item Pedestal", "Mango Item Pedestal", "baf2_fluid_pipe_none", "Fluid Pipe", "baf2_fluid_pipe_nx", "baf2_fluid_pipe_ny", "baf2_fluid_pipe_nx_ny", "baf2_fluid_pipe_nz", "baf2_fluid_pipe_nx_nz", "baf2_fluid_pipe_ny_nz", "baf2_fluid_pipe_nx_ny_nz", "baf2_fluid_pipe_px", "baf2_fluid_pipe_nx_px", "baf2_fluid_pipe_ny_px", "baf2_fluid_pipe_nx_ny_px", "baf2_fluid_pipe_nz_px", "baf2_fluid_pipe_nx_nz_px", "baf2_fluid_pipe_ny_nz_px", "baf2_fluid_pipe_nx_ny_nz_px", "baf2_fluid_pipe_py", "baf2_fluid_pipe_nx_py", "baf2_fluid_pipe_ny_py", "baf2_fluid_pipe_nx_ny_py", "baf2_fluid_pipe_nz_py", "baf2_fluid_pipe_nx_nz_py", "baf2_fluid_pipe_ny_nz_py", "baf2_fluid_pipe_nx_ny_nz_py", "baf2_fluid_pipe_px_py", "baf2_fluid_pipe_nx_px_py", "baf2_fluid_pipe_ny_px_py", "baf2_fluid_pipe_nx_ny_px_py", "baf2_fluid_pipe_nz_px_py", "baf2_fluid_pipe_nx_nz_px_py", "baf2_fluid_pipe_ny_nz_px_py", "baf2_fluid_pipe_nx_ny_nz_px_py", "baf2_fluid_pipe_pz", "baf2_fluid_pipe_nx_pz", "baf2_fluid_pipe_ny_pz", "baf2_fluid_pipe_nx_ny_pz", "baf2_fluid_pipe_nz_pz", "baf2_fluid_pipe_nx_nz_pz", "baf2_fluid_pipe_ny_nz_pz", "baf2_fluid_pipe_nx_ny_nz_pz", "baf2_fluid_pipe_px_pz", "baf2_fluid_pipe_nx_px_pz", "baf2_fluid_pipe_ny_px_pz", "baf2_fluid_pipe_nx_ny_px_pz", "baf2_fluid_pipe_nz_px_pz", "baf2_fluid_pipe_nx_nz_px_pz", "baf2_fluid_pipe_ny_nz_px_pz", "baf2_fluid_pipe_nx_ny_nz_px_pz", "baf2_fluid_pipe_py_pz", "baf2_fluid_pipe_nx_py_pz", "baf2_fluid_pipe_ny_py_pz", "baf2_fluid_pipe_nx_ny_py_pz", "baf2_fluid_pipe_nz_py_pz", "baf2_fluid_pipe_nx_nz_py_pz", "baf2_fluid_pipe_ny_nz_py_pz", "baf2_fluid_pipe_nx_ny_nz_py_pz", "baf2_fluid_pipe_px_py_pz", "baf2_fluid_pipe_nx_px_py_pz", "baf2_fluid_pipe_ny_px_py_pz", "baf2_fluid_pipe_nx_ny_px_py_pz", "baf2_fluid_pipe_nz_px_py_pz", "baf2_fluid_pipe_nx_nz_px_py_pz", "baf2_fluid_pipe_ny_nz_px_py_pz", "baf2_fluid_pipe_nx_ny_nz_px_py_pz", "baf2_water_pipe_none", "baf2_water_pipe_nx", "baf2_water_pipe_ny", "baf2_water_pipe_nx_ny", "baf2_water_pipe_nz", "baf2_water_pipe_nx_nz", "baf2_water_pipe_ny_nz", "baf2_water_pipe_nx_ny_nz", "baf2_water_pipe_px", "baf2_water_pipe_nx_px", "baf2_water_pipe_ny_px", "baf2_water_pipe_nx_ny_px", "baf2_water_pipe_nz_px", "baf2_water_pipe_nx_nz_px", "baf2_water_pipe_ny_nz_px", "baf2_water_pipe_nx_ny_nz_px", "baf2_water_pipe_py", "baf2_water_pipe_nx_py", "baf2_water_pipe_ny_py", "baf2_water_pipe_nx_ny_py", "baf2_water_pipe_nz_py", "baf2_water_pipe_nx_nz_py", "baf2_water_pipe_ny_nz_py", "baf2_water_pipe_nx_ny_nz_py", "baf2_water_pipe_px_py", "baf2_water_pipe_nx_px_py", "baf2_water_pipe_ny_px_py", "baf2_water_pipe_nx_ny_px_py", "baf2_water_pipe_nz_px_py", "baf2_water_pipe_nx_nz_px_py", "baf2_water_pipe_ny_nz_px_py", "baf2_water_pipe_nx_ny_nz_px_py", "baf2_water_pipe_pz", "baf2_water_pipe_nx_pz", "baf2_water_pipe_ny_pz", "baf2_water_pipe_nx_ny_pz", "baf2_water_pipe_nz_pz", "baf2_water_pipe_nx_nz_pz", "baf2_water_pipe_ny_nz_pz", "baf2_water_pipe_nx_ny_nz_pz", "baf2_water_pipe_px_pz", "baf2_water_pipe_nx_px_pz", "baf2_water_pipe_ny_px_pz", "baf2_water_pipe_nx_ny_px_pz", "baf2_water_pipe_nz_px_pz", "baf2_water_pipe_nx_nz_px_pz", "baf2_water_pipe_ny_nz_px_pz", "baf2_water_pipe_nx_ny_nz_px_pz", "baf2_water_pipe_py_pz", "baf2_water_pipe_nx_py_pz", "baf2_water_pipe_ny_py_pz", "baf2_water_pipe_nx_ny_py_pz", "baf2_water_pipe_nz_py_pz", "baf2_water_pipe_nx_nz_py_pz", "baf2_water_pipe_ny_nz_py_pz", "baf2_water_pipe_nx_ny_nz_py_pz", "baf2_water_pipe_px_py_pz", "baf2_water_pipe_nx_px_py_pz", "baf2_water_pipe_ny_px_py_pz", "baf2_water_pipe_nx_ny_px_py_pz", "baf2_water_pipe_nz_px_py_pz", "baf2_water_pipe_nx_nz_px_py_pz", "baf2_water_pipe_ny_nz_px_py_pz", "baf2_water_pipe_nx_ny_nz_px_py_pz", "baf2_coolant_pipe_none", "baf2_coolant_pipe_nx", "baf2_coolant_pipe_ny", "baf2_coolant_pipe_nx_ny", "baf2_coolant_pipe_nz", "baf2_coolant_pipe_nx_nz", "baf2_coolant_pipe_ny_nz", "baf2_coolant_pipe_nx_ny_nz", "baf2_coolant_pipe_px", "baf2_coolant_pipe_nx_px", "baf2_coolant_pipe_ny_px", "baf2_coolant_pipe_nx_ny_px", "baf2_coolant_pipe_nz_px", "baf2_coolant_pipe_nx_nz_px", "baf2_coolant_pipe_ny_nz_px", "baf2_coolant_pipe_nx_ny_nz_px", "baf2_coolant_pipe_py", "baf2_coolant_pipe_nx_py", "baf2_coolant_pipe_ny_py", "baf2_coolant_pipe_nx_ny_py", "baf2_coolant_pipe_nz_py", "baf2_coolant_pipe_nx_nz_py", "baf2_coolant_pipe_ny_nz_py", "baf2_coolant_pipe_nx_ny_nz_py", "baf2_coolant_pipe_px_py", "baf2_coolant_pipe_nx_px_py", "baf2_coolant_pipe_ny_px_py", "baf2_coolant_pipe_nx_ny_px_py", "baf2_coolant_pipe_nz_px_py", "baf2_coolant_pipe_nx_nz_px_py", "baf2_coolant_pipe_ny_nz_px_py", "baf2_coolant_pipe_nx_ny_nz_px_py", "baf2_coolant_pipe_pz", "baf2_coolant_pipe_nx_pz", "baf2_coolant_pipe_ny_pz", "baf2_coolant_pipe_nx_ny_pz", "baf2_coolant_pipe_nz_pz", "baf2_coolant_pipe_nx_nz_pz", "baf2_coolant_pipe_ny_nz_pz", "baf2_coolant_pipe_nx_ny_nz_pz", "baf2_coolant_pipe_px_pz", "baf2_coolant_pipe_nx_px_pz", "baf2_coolant_pipe_ny_px_pz", "baf2_coolant_pipe_nx_ny_px_pz", "baf2_coolant_pipe_nz_px_pz", "baf2_coolant_pipe_nx_nz_px_pz", "baf2_coolant_pipe_ny_nz_px_pz", "baf2_coolant_pipe_nx_ny_nz_px_pz", "baf2_coolant_pipe_py_pz", "baf2_coolant_pipe_nx_py_pz", "baf2_coolant_pipe_ny_py_pz", "baf2_coolant_pipe_nx_ny_py_pz", "baf2_coolant_pipe_nz_py_pz", "baf2_coolant_pipe_nx_nz_py_pz", "baf2_coolant_pipe_ny_nz_py_pz", "baf2_coolant_pipe_nx_ny_nz_py_pz", "baf2_coolant_pipe_px_py_pz", "baf2_coolant_pipe_nx_px_py_pz", "baf2_coolant_pipe_ny_px_py_pz", "baf2_coolant_pipe_nx_ny_px_py_pz", "baf2_coolant_pipe_nz_px_py_pz", "baf2_coolant_pipe_nx_nz_px_py_pz", "baf2_coolant_pipe_ny_nz_px_py_pz", "baf2_coolant_pipe_nx_ny_nz_px_py_pz", "Nova Trophy", "Nova Trophy", "Red Present", "Green Present", "Blue Present", "Yellow Present", "Maple Door Hinge Right", "_Maple Door Top Hinge Right", "Pine Door Hinge Right", "_Pine Door Top Hinge Right", "Plum Door Hinge Right", "_Plum Door Top Hinge Right", "Cedar Door Hinge Right", "_Cedar Door Top Hinge Right", "Aspen Door Hinge Right", "_Aspen Door Top Hinge Right", "Jungle Door Hinge Right", "_Jungle Door Top Hinge Right", "Palm Door Hinge Right", "_Palm Door Top Hinge Right", "Pear Door Hinge Right", "_Pear Door Top Hinge Right", "Cherry Door Hinge Right", "_Cherry Door Top Hinge Right", "Spectral Door Hinge Right", "_Spectral Door Top Hinge Right", "Mango Door Hinge Right", "_Mango Door Top Hinge Right", "Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe", "Moonstone Pickaxe", "Golem Pickaxe", "Wood Axe", "Stone Axe", "Iron Axe", "Gold Axe", "Diamond Axe", "Moonstone Axe", "Artisan Axe", "Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", "Wood Sword", "Stone Sword", "Iron Sword", "Gold Sword", "Diamond Sword", "Knight Sword", "Wood Hoe", "Stone Hoe", "Iron Hoe", "Gold Hoe", "Diamond Hoe", "Flashlight", "Mining Helmet", "Wood Helmet", "Iron Helmet", "Gold Helmet", "Diamond Helmet", "Wood Chestplate", "Iron Chestplate", "Gold Chestplate", "Diamond Chestplate", "Fur Chestplate", "Wood Leggings", "Iron Leggings", "Gold Leggings", "Diamond Leggings", "Wood Boots", "Iron Boots", "Gold Boots", "Diamond Boots", "Spiked Boots", "Wood Gauntlets", "Iron Gauntlets", "Gold Gauntlets", "Diamond Gauntlets", "Military Helmet", "Military Chestplate", "Military Gauntlets", "Military Leggings", "Military Boots", "Shears", "Artisan Shears", "Stick", "Coal", "Raw Iron", "Iron Bar", "Iron Fragment", "Raw Gold", "Gold Bar", "Gold Fragment", "Diamond", "Diamond Fragment", "Moonstone", "Lunite", "Moonstone Fragment", "Bowl", "Partially Full Bowl of Cranberries", "Half Full Bowl of Cranberries", "Nearly Full Bowl of Cranberries", "Bowl of Cranberries", "Mushroom Soup", "Glowing Soup", "Night Vision Soup", "Cotton", "Gold Crop", "Bucket", "Water Bucket", "Lava Bucket", "Boat Item", "Boat", "Obsidian Boat Item", "Obsidian Boat", "Speedboat Item", "Speedboat", "Wood Hang Glider Item", "Wood Hang Glider", "Iron Hang Glider Item", "Iron Hang Glider", "Gold Hang Glider Item", "Gold Hang Glider", "Diamond Hang Glider Item", "Diamond Hang Glider", "Hovercraft Item", "Hovercraft", "Yellow Kart Item", "White Kart Item", "Red Kart Item", "Purple Kart Item", "Pink Kart Item", "Orange Kart Item", "Magenta Kart Item", "Lime Kart Item", "Light Gray Kart Item", "Light Blue Kart Item", "Green Kart Item", "Gray Kart Item", "Cyan Kart Item", "Brown Kart Item", "Blue Kart Item", "Black Kart Item", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black Kart", "Off Roader Item", "Off Roader", "Armored Car Item", "Gold Mining Drill", "Iron Mining Drill", "Diamond Mining Drill", "Moonstone Mining Drill", "Armored Car", "Car Item", "Car", "Snowball", "Pebble", "Reinforced Pebble", "Bullet", "Ball", "Reinforced Ball", "Frag Grenade", "Mining Grenade", "Smoke Grenade", "Moonstone Orb", "Fireball", "Bouncy Bomb", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Wood Bow", "Wood Bowmetacharging2", "Wood Bowmetacharging3", "Wood Bowmetacharging4", "Stone Bow", "Stone Bowmetacharging2", "Stone Bowmetacharging3", "Stone Bowmetacharging4", "Iron Bow", "Iron Bowmetacharging2", "Iron Bowmetacharging3", "Iron Bowmetacharging4", "Gold Bow", "Gold Bowmetacharging2", "Gold Bowmetacharging3", "Gold Bowmetacharging4", "Diamond Bow", "Diamond Bowmetacharging2", "Diamond Bowmetacharging3", "Diamond Bowmetacharging4", "Wood Crossbow", "Wood Crossbowmetacharging2", "Wood Crossbowmetacharging3", "Wood Crossbowmetacharging4", "Stone Crossbow", "Stone Crossbowmetacharging2", "Stone Crossbowmetacharging3", "Stone Crossbowmetacharging4", "Iron Crossbow", "Iron Crossbowmetacharging2", "Iron Crossbowmetacharging3", "Iron Crossbowmetacharging4", "Gold Crossbow", "Gold Crossbowmetacharging2", "Gold Crossbowmetacharging3", "Gold Crossbowmetacharging4", "Diamond Crossbow", "Diamond Crossbowmetacharging2", "Diamond Crossbowmetacharging3", "Diamond Crossbowmetacharging4", "Wood Crossbow Charged", "Stone Crossbow Charged", "Iron Crossbow Charged", "Gold Crossbow Charged", "Diamond Crossbow Charged", "Arrow", "Compass", "Compassmetadir2", "Compassmetadir3", "Compassmetadir4", "Compassmetadir5", "Compassmetadir6", "Compassmetadir7", "Compassmetadir8", "Compassmetadir9", "Compassmetadir10", "Compassmetadir11", "Compassmetadir12", "Chunk Map", "Bread", "Bowl of Rice", "Apple", "Plum", "Coconut", "Cracked Coconut", "Pear", "Cherry", "Banana", "Watermelon Slice", "Gold Watermelon Slice", "Melon Slice", "Gold Melon Slice", "Pumpkin Pie", "Corn", "Cornbread", "Chili Pepper", "Mango", "Carrot", "Gold Carrot", "Raw Potato", "Baked Potato", "Beetroot", "Raw Porkchop", "Cooked Porkchop", "Raw Beef", "Steak", "Raw Mutton", "Cooked Mutton", "Raw Venison", "Cooked Venison", "Rotten Flesh", "Rotten Brain", "Bone", "Bone Meal", "Leather", "Saddle", "Spirit Saddle", "Fur", "Golem Eye", "Knight Heart", "Teleport Heart", "Frost Shard", "Molten Cog", "Choir Bell", "Siege Core", "Flywheel", "Radiant Spark", "Brood Sac", "Bandolier", "Name Tag", "Book", "Empty Bottle", "Water Bottle", "Slowness Potion", "Splash Slowness Potion", "Arrow of Slowness", "Poison Potion", "Splash Poison Potion", "Arrow of Poison", "Weakness Potion", "Splash Weakness Potion", "Arrow of Weakness", "Instant Damage Potion", "Splash Instant Damage Potion", "Arrow of Instant Damage", "Milk Potion", "Splash Milk Potion", "Arrow of Milk", "Speed Potion", "Splash Speed Potion", "Arrow of Speed", "Defense Potion", "Splash Defense Potion", "Arrow of Defense", "Strength Potion", "Splash Strength Potion", "Arrow of Strength", "Invisibility Potion", "Splash Invisibility Potion", "Arrow of Invisibility", "Jump Potion", "Splash Jump Potion", "Arrow of Jumping", "Knockback Potion", "Splash Knockback Potion", "Arrow of Knockback", "Regeneration Potion", "Splash Regeneration Potion", "Arrow of Regeneration", "Instant Healing Potion", "Splash Instant Healing Potion", "Arrow of Instant Healing", "Haste Potion", "Splash Haste Potion", "Arrow of Haste", "Shield Potion", "Splash Shield Potion", "Arrow of Shield", "Double Jump Potion", "Splash Double Jump Potion", "Arrow of Double Jump", "Heat Resistance Potion", "Splash Heat Resistance Potion", "Arrow of Heat Resistance", "X-Ray Vision Potion", "Splash X-Ray Vision Potion", "Arrow of X-Ray Vision", "Mining Yield Potion", "Splash Mining Yield Potion", "Arrow of Mining Yield", "Brain Rot Potion", "Splash Brain Rot Potion", "Arrow of Brain Rot", "Chaos Potion", "Teleportation Potion", "Ammo", "AK-47", "M16", "MP40", "TAR-21", "M1911", "Double Barrel", "AWP", "Deagle", "Striker-12", "VSR", "DMR", "Minigun", "FMR", "SKAR", "Block-19", "Mini Izu", "GPMG", "Gold Coin", "Updraft", "Snowdash", "Floor Creator", "Moonstone Remote", "Ice Bridge", "Maple Planks Bridge", "Messy Stone Bridge", "Yellow Balloon Item", "White Balloon Item", "Red Balloon Item", "Purple Balloon Item", "Pink Balloon Item", "Orange Balloon Item", "Magenta Balloon Item", "Lime Balloon Item", "Light Gray Balloon Item", "Light Blue Balloon Item", "Green Balloon Item", "Gray Balloon Item", "Cyan Balloon Item", "Brown Balloon Item", "Blue Balloon Item", "Black Balloon Item", "Yellow Balloon", "White Balloon", "Red Balloon", "Purple Balloon", "Pink Balloon", "Orange Balloon", "Magenta Balloon", "Lime Balloon", "Light Gray Balloon", "Light Blue Balloon", "Green Balloon", "Gray Balloon", "Cyan Balloon", "Brown Balloon", "Blue Balloon", "Black Balloon", "Yellow Popup Tower", "White Popup Tower", "Red Popup Tower", "Purple Popup Tower", "Pink Popup Tower", "Orange Popup Tower", "Magenta Popup Tower", "Lime Popup Tower", "Light Gray Popup Tower", "Light Blue Popup Tower", "Green Popup Tower", "Gray Popup Tower", "Cyan Popup Tower", "Brown Popup Tower", "Blue Popup Tower", "Black Popup Tower", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Paintball", "White Paintball", "Red Paintball", "Purple Paintball", "Pink Paintball", "Orange Paintball", "Magenta Paintball", "Lime Paintball", "Light Gray Paintball", "Light Blue Paintball", "Green Paintball", "Gray Paintball", "Cyan Paintball", "Brown Paintball", "Blue Paintball", "Black Paintball", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Yellow Paintball Explosive Item", "White Paintball Explosive Item", "Red Paintball Explosive Item", "Purple Paintball Explosive Item", "Pink Paintball Explosive Item", "Orange Paintball Explosive Item", "Magenta Paintball Explosive Item", "Lime Paintball Explosive Item", "Light Gray Paintball Explosive Item", "Light Blue Paintball Explosive Item", "Green Paintball Explosive Item", "Gray Paintball Explosive Item", "Cyan Paintball Explosive Item", "Brown Paintball Explosive Item", "Blue Paintball Explosive Item", "Black Paintball Explosive Item", "Yellow Sticky Paintball Explosive Item", "White Sticky Paintball Explosive Item", "Red Sticky Paintball Explosive Item", "Purple Sticky Paintball Explosive Item", "Pink Sticky Paintball Explosive Item", "Orange Sticky Paintball Explosive Item", "Magenta Sticky Paintball Explosive Item", "Lime Sticky Paintball Explosive Item", "Light Gray Sticky Paintball Explosive Item", "Light Blue Sticky Paintball Explosive Item", "Green Sticky Paintball Explosive Item", "Gray Sticky Paintball Explosive Item", "Cyan Sticky Paintball Explosive Item", "Brown Sticky Paintball Explosive Item", "Blue Sticky Paintball Explosive Item", "Black Sticky Paintball Explosive Item", "Yellow Seeking Paintball Explosive Item", "White Seeking Paintball Explosive Item", "Red Seeking Paintball Explosive Item", "Purple Seeking Paintball Explosive Item", "Pink Seeking Paintball Explosive Item", "Orange Seeking Paintball Explosive Item", "Magenta Seeking Paintball Explosive Item", "Lime Seeking Paintball Explosive Item", "Light Gray Seeking Paintball Explosive Item", "Light Blue Seeking Paintball Explosive Item", "Green Seeking Paintball Explosive Item", "Gray Seeking Paintball Explosive Item", "Cyan Seeking Paintball Explosive Item", "Brown Seeking Paintball Explosive Item", "Blue Seeking Paintball Explosive Item", "Black Seeking Paintball Explosive Item", "Yellow Quick Paintball Explosive Item", "White Quick Paintball Explosive Item", "Red Quick Paintball Explosive Item", "Purple Quick Paintball Explosive Item", "Pink Quick Paintball Explosive Item", "Orange Quick Paintball Explosive Item", "Magenta Quick Paintball Explosive Item", "Lime Quick Paintball Explosive Item", "Light Gray Quick Paintball Explosive Item", "Light Blue Quick Paintball Explosive Item", "Green Quick Paintball Explosive Item", "Gray Quick Paintball Explosive Item", "Cyan Quick Paintball Explosive Item", "Brown Quick Paintball Explosive Item", "Blue Quick Paintball Explosive Item", "Black Quick Paintball Explosive Item", "Yellow Paint Bow", "Yellow Paint Bowmetacharging2", "Yellow Paint Bowmetacharging3", "Yellow Paint Bowmetacharging4", "White Paint Bow", "White Paint Bowmetacharging2", "White Paint Bowmetacharging3", "White Paint Bowmetacharging4", "Red Paint Bow", "Red Paint Bowmetacharging2", "Red Paint Bowmetacharging3", "Red Paint Bowmetacharging4", "Purple Paint Bow", "Purple Paint Bowmetacharging2", "Purple Paint Bowmetacharging3", "Purple Paint Bowmetacharging4", "Pink Paint Bow", "Pink Paint Bowmetacharging2", "Pink Paint Bowmetacharging3", "Pink Paint Bowmetacharging4", "Orange Paint Bow", "Orange Paint Bowmetacharging2", "Orange Paint Bowmetacharging3", "Orange Paint Bowmetacharging4", "Magenta Paint Bow", "Magenta Paint Bowmetacharging2", "Magenta Paint Bowmetacharging3", "Magenta Paint Bowmetacharging4", "Lime Paint Bow", "Lime Paint Bowmetacharging2", "Lime Paint Bowmetacharging3", "Lime Paint Bowmetacharging4", "Light Gray Paint Bow", "Light Gray Paint Bowmetacharging2", "Light Gray Paint Bowmetacharging3", "Light Gray Paint Bowmetacharging4", "Light Blue Paint Bow", "Light Blue Paint Bowmetacharging2", "Light Blue Paint Bowmetacharging3", "Light Blue Paint Bowmetacharging4", "Green Paint Bow", "Green Paint Bowmetacharging2", "Green Paint Bowmetacharging3", "Green Paint Bowmetacharging4", "Gray Paint Bow", "Gray Paint Bowmetacharging2", "Gray Paint Bowmetacharging3", "Gray Paint Bowmetacharging4", "Cyan Paint Bow", "Cyan Paint Bowmetacharging2", "Cyan Paint Bowmetacharging3", "Cyan Paint Bowmetacharging4", "Brown Paint Bow", "Brown Paint Bowmetacharging2", "Brown Paint Bowmetacharging3", "Brown Paint Bowmetacharging4", "Blue Paint Bow", "Blue Paint Bowmetacharging2", "Blue Paint Bowmetacharging3", "Blue Paint Bowmetacharging4", "Black Paint Bow", "Black Paint Bowmetacharging2", "Black Paint Bowmetacharging3", "Black Paint Bowmetacharging4", "Pig Spawn Orb", "Cow Spawn Orb", "Sheep Spawn Orb", "Horse Spawn Orb", "Camel Spawn Orb", "Iron Goofy Golem Spawn Orb", "Gold Goofy Golem Spawn Orb", "Diamond Goofy Golem Spawn Orb", "Moonstone Goofy Golem Spawn Orb", "Deer Spawn Orb", "Slime Spawn Orb", "Wolf Spawn Orb", "Wildcat Spawn Orb", "Spirit Golem Spawn Orb", "Spirit Wolf Spawn Orb", "Spirit Bear Spawn Orb", "Spirit Stag Spawn Orb", "Spirit Gorilla Spawn Orb", "Bear Spawn Orb", "Stag Spawn Orb", "Gold Watermelon Stag Spawn Orb", "Gorilla Spawn Orb", "Cave Golem Spawn Orb", "Draugr Zombie Spawn Orb", "Draugr Skeleton Spawn Orb", "Frost Golem Spawn Orb", "Frost Zombie Spawn Orb", "Frost Skeleton Spawn Orb", "Draugr Knight Spawn Orb", "Draugr Huntress Spawn Orb", "Magma Golem Spawn Orb", "Draugr Warper Spawn Orb", "Frost Wraith Spawn Orb", "Draugr Reaver Spawn Orb", "Stalker Spawn Orb", "Crone Spawn Orb", "Iron Guardian Spawn Orb", "Gold Guardian Spawn Orb", "Diamond Guardian Spawn Orb", "Moonstone Guardian Spawn Orb", "Tiki Terror Spawn Orb", "Mob Catcher", "Caught Mob Pig Default", "Caught Mob Cow Default", "Caught Mob Cow Cream", "Caught Mob Sheep Default", "Caught Mob Horse Default", "Caught Mob Horse Black", "Caught Mob Horse Brown", "Caught Mob Horse Cream", "Caught Mob Camel Default", "Caught Mob Camel Brown", "Caught Mob Iron_Goofy_Golem Default", "Caught Mob Iron_Goofy_Golem Flaking", "Caught Mob Iron_Goofy_Golem Patchy", "Caught Mob Iron_Goofy_Golem Shedding", "Caught Mob Iron_Goofy_Golem Bare", "Caught Mob Iron_Goofy_Golem Stone", "Caught Mob Gold_Goofy_Golem Default", "Caught Mob Gold_Goofy_Golem Flaking", "Caught Mob Gold_Goofy_Golem Patchy", "Caught Mob Gold_Goofy_Golem Shedding", "Caught Mob Gold_Goofy_Golem Bare", "Caught Mob Gold_Goofy_Golem Stone", "Caught Mob Diamond_Goofy_Golem Default", "Caught Mob Diamond_Goofy_Golem Flaking", "Caught Mob Diamond_Goofy_Golem Patchy", "Caught Mob Diamond_Goofy_Golem Shedding", "Caught Mob Diamond_Goofy_Golem Bare", "Caught Mob Diamond_Goofy_Golem Stone", "Caught Mob Moonstone_Goofy_Golem Default", "Caught Mob Moonstone_Goofy_Golem Flaking", "Caught Mob Moonstone_Goofy_Golem Patchy", "Caught Mob Moonstone_Goofy_Golem Shedding", "Caught Mob Moonstone_Goofy_Golem Bare", "Caught Mob Moonstone_Goofy_Golem Stone", "Caught Mob Deer Default", "Caught Mob Slime Default", "Caught Mob Wolf Default", "Caught Mob Wolf White", "Caught Mob Wolf Brown", "Caught Mob Wolf Grey", "Caught Mob Wolf Spectral", "Caught Mob Wildcat Default", "Caught Mob Wildcat Tabby", "Caught Mob Wildcat Grey", "Caught Mob Wildcat Black", "Caught Mob Wildcat Calico", "Caught Mob Wildcat Siamese", "Caught Mob Wildcat Leopard", "Caught Mob Spirit_Golem Default", "Caught Mob Spirit_Wolf Default", "Caught Mob Spirit_Bear Default", "Caught Mob Spirit_Stag Default", "Caught Mob Spirit_Gorilla Default", "Caught Mob Bear Default", "Caught Mob Stag Default", "Caught Mob Gold_Watermelon_Stag Default", "Caught Mob Gorilla Default", "Caught Mob Cave_Golem Default", "Caught Mob Cave_Golem Iron", "Caught Mob Draugr_Zombie Default", "Caught Mob Draugr_Zombie Longhairchestplate", "Caught Mob Draugr_Zombie Longhairclothed", "Caught Mob Draugr_Zombie Shorthairclothed", "Caught Mob Draugr_Skeleton Default", "Caught Mob Frost_Golem Default", "Caught Mob Frost_Zombie Default", "Caught Mob Frost_Zombie Longhairchestplate", "Caught Mob Frost_Zombie Shorthairclothed", "Caught Mob Frost_Skeleton Default", "Caught Mob Draugr_Knight Default", "Caught Mob Draugr_Huntress Default", "Caught Mob Magma_Golem Default", "Caught Mob Draugr_Warper Default", "Caught Mob Frost_Wraith Default", "Caught Mob Draugr_Reaver Default", "Caught Mob Stalker Default", "Caught Mob Stalker Crimson", "Caught Mob Stalker Frost", "Caught Mob Stalker Void", "Caught Mob Crone Default", "Caught Mob Iron_Guardian Default", "Caught Mob Gold_Guardian Default", "Caught Mob Diamond_Guardian Default", "Caught Mob Moonstone_Guardian Default", "Caught Mob Tiki_Terror Default", "Caught Mob Tiki_Terror Titan", "Caught Mob Tiki_Terror Tormentor", "Caught Mob Tiki_Terror Tyrant", "Timed Spike Bomb", "Timed Spike Bombmetacharging2", "Timed Spike Bombmetacharging3", "Timed Spike Bombmetacharging4", "Toxin Ball", "Aura XP Fragment", "Aura XP Orb", "Aura XP Potion", "Aura XP Potion II", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Arrow of Aura XP", "Firecracker", "Rainbow Firecracker", "Yellow Firecracker", "White Firecracker", "Red Firecracker", "Purple Firecracker", "Pink Firecracker", "Orange Firecracker", "Magenta Firecracker", "Lime Firecracker", "Light Gray Firecracker", "Light Blue Firecracker", "Green Firecracker", "Gray Firecracker", "Cyan Firecracker", "Brown Firecracker", "Blue Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "Yellow Firecracker Pebble", "White Firecracker Pebble", "Red Firecracker Pebble", "Purple Firecracker Pebble", "Pink Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Lime Firecracker Pebble", "Light Gray Firecracker Pebble", "Light Blue Firecracker Pebble", "Green Firecracker Pebble", "Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Brown Firecracker Pebble", "Blue Firecracker Pebble", "Black Firecracker Pebble", "WorldBuilder Wand", "Red Strongfish", "Green Strongfish", "Moon Strongfish", "Wheatfish", "Moonfish", "Bombfish", "Boomerang Fish", "Root Flounder", "Abyss Carp", "Boulder Bass", "Barnaclejaw", "Crystalized Wheatfish", "Darter", "Shadow Darter", "Electric Eel", "Grass Snapper", "Jungle Spinefish", "Mangler Catfish", "Mossback Arapaima", "Sandbelly Piranha", "Shadeback Ray", "Mudbelly Tilapia", "Mireback Carp", "Rotslab Eel", "Aether Minnow", "Murkborne Ray", "Eldertide Leviathan", "Oarfish", "Alpha Moon Strongfish", "Bamboo Catfish", "Blackwater Bream", "Blackwater Leviathan", "Boned Sturgeon", "Bull Shark", "Channel Sawfish", "Coastal Mullet", "Coelacanth", "Driftwood Catfish", "Eagle Ray", "Giant Grouper", "Giant Moray", "Giant Stingray", "Golden Mahseer", "Greenfin Loach", "Mangrove Herring", "Moonlit Boomerang Fish", "Moonstone Pupfish", "Mudline Perch", "Murk Stingray", "Needlefish", "Nomai Moray", "Pearlescent Moonfish", "Rainbow Guppy", "Red Snapper", "Reedglass Minnow", "Reef Sardine", "Root Perch", "Rust Scad", "Seahorse", "Snakehead", "Spined Stickleback", "Stone Grouper", "Sumpback Carp", "Sunset Minnow", "Tarpon", "Threadfin Bream", "Tri-Pointed Needlefish", "Game Dev Fish", "Armoured Searobin", "Ash Lionfish", "Barefrost Toothfish", "Blackfin Icefish", "Basalt Pipefish", "Brimstone Spikefish", "Cinder Leviathan", "Crowned Flame Angelfish", "Deepwater Lanternfish", "Driftice Capelin", "Ember Chub", "Embermark Wrasse", "Eviota Vader", "Frost Herring", "Frost Wolf Eel", "Frostpaint Notie", "Frozen Grenadier", "Giant Trevally", "Glacial Lanternfish", "Glacial Silverfish", "Heatwarp Flounder", "Hatchetfish", "Ice Spined Notothenia", "Iceshelf Skate", "Icy Sculpin", "Lavaflow Trout", "Lavawake Slopefish", "Magma Sardinella", "Magma Trout", "Marbled Moray Cod", "Molten Lotella Cod", "Northern Wolffish", "Paleice Rockcod", "Permafrost Halibut", "Pithead", "Polarflash Electron", "Pyroclast Eel", "Pyroscale Grouper", "Red Pyreside", "Rimesnouted Lancetfish", "Scorched Sunfish", "Scored Dace", "Silver Dragonfish", "Snow Haddock", "Volcanic Catfish", "Volcanic Semperi", "Rusty Rod", "Lucky Rod", "Sturdy Rod", "Jungle Rod", "Draugr Rod", "Cursed Rod", "Tangle Resistant Rod", "Speed Rod", "Carbon Rod", "Deep Sea Rod", "Master Rod", "Obsidian Rod", "Molten Magma Rod", "Frost Rod", "Black Ice Rod", "Mythic Rod", "Acorn", "Acorn Jelly", "Cow's Milk", "Cheese", "Caught Fish", "Fish Fillet", "Meaty Bone", "Blinding Pebble", "Sheep's Milk", "Yoghurt Pot", "Truffle", "Truffle Oil", "Oats", "Porridge", "Dates", "Date Pudding", "Poop", "Fertiliser", "Medkit", "Wood Spear", "Stone Spear", "Iron Spear", "Gold Spear", "Diamond Spear", "Moonstone Spear", "Wood Dagger", "Stone Dagger", "Iron Dagger", "Gold Dagger", "Diamond Dagger", "Moonstone Dagger", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", "Wood Club", "Stone Club", "Iron Club", "Gold Club", "Diamond Club", "Moonstone Club", "Wood Mace", "Stone Mace", "Iron Mace", "Gold Mace", "Diamond Mace", "Moonstone Mace", "Wood Whip", "Stone Whip", "Iron Whip", "Gold Whip", "Diamond Whip", "Moonstone Whip", "Beef Stew", "chicken", "coleslaw", "egg", "Fish N Chips", "Fried Rice", "lettuce", "omelette", "onion", "Red Cabbage", "Roast Dinner", "salad", "Stuffed Pepper", "sushi", "tomato", "Vegetable Soup", "clock_wood_midday", "clock_wood_midnight", "clock_wood_late_night", "clock_wood_sunrise", "clock_wood_early_day", "clock_wood_late_day", "clock_wood_sunset", "clock_wood_early_night", "clock_gold_midday", "clock_gold_midnight", "clock_gold_late_night", "clock_gold_sunrise", "clock_gold_early_day", "clock_gold_late_day", "clock_gold_sunset", "clock_gold_early_night", "Lucky Sword Upgrade", "Lucky Armour Upgrade", "Lucky Tools Upgrade", "Lucky Clover", "Void Net", "Lucky Bomb", "Unlucky Bomb", "Swap Orb", "Golden Lucky Clover", "amethite", "amethite_fragment", "amethite_pickaxe", "amethite_axe", "amethite_shovel", "amethite_sword", "amethite_hoe", "amethite_helmet", "amethite_chestplate", "amethite_leggings", "amethite_boots", "amethite_gauntlets", "amethite_bow", "amethite_bow_charging_2", "amethite_bow_charging_3", "amethite_bow_charging_4", "amethite_crossbow", "amethite_crossbow_charging_2", "amethite_crossbow_charging_3", "amethite_crossbow_charging_4", "amethite_crossbow_charged", "amethite_spear", "amethite_dagger", "amethite_boomerang", "amethite_club", "amethite_mace", "amethite_whip", "magmasteel", "magmasteel_fragment", "magmasteel_pickaxe", "magmasteel_axe", "magmasteel_shovel", "magmasteel_sword", "magmasteel_hoe", "magmasteel_helmet", "magmasteel_chestplate", "magmasteel_leggings", "magmasteel_boots", "magmasteel_gauntlets", "magmasteel_bow", "magmasteel_bow_charging_2", "magmasteel_bow_charging_3", "magmasteel_bow_charging_4", "magmasteel_crossbow", "magmasteel_crossbow_charging_2", "magmasteel_crossbow_charging_3", "magmasteel_crossbow_charging_4", "magmasteel_crossbow_charged", "magmasteel_spear", "magmasteel_dagger", "magmasteel_boomerang", "magmasteel_club", "magmasteel_mace", "magmasteel_whip", "rubellite", "rubellite_fragment", "rubellite_pickaxe", "rubellite_axe", "rubellite_shovel", "rubellite_sword", "rubellite_hoe", "rubellite_helmet", "rubellite_chestplate", "rubellite_leggings", "rubellite_boots", "rubellite_gauntlets", "rubellite_bow", "rubellite_bow_charging_2", "rubellite_bow_charging_3", "rubellite_bow_charging_4", "rubellite_crossbow", "rubellite_crossbow_charging_2", "rubellite_crossbow_charging_3", "rubellite_crossbow_charging_4", "rubellite_crossbow_charged", "rubellite_spear", "rubellite_dagger", "rubellite_boomerang", "rubellite_club", "rubellite_mace", "rubellite_whip", "serpentite", "serpentite_fragment", "serpentite_pickaxe", "serpentite_axe", "serpentite_shovel", "serpentite_sword", "serpentite_hoe", "serpentite_helmet", "serpentite_chestplate", "serpentite_leggings", "serpentite_boots", "serpentite_gauntlets", "serpentite_bow", "serpentite_bow_charging_2", "serpentite_bow_charging_3", "serpentite_bow_charging_4", "serpentite_crossbow", "serpentite_crossbow_charging_2", "serpentite_crossbow_charging_3", "serpentite_crossbow_charging_4", "serpentite_crossbow_charged", "serpentite_spear", "serpentite_dagger", "serpentite_boomerang", "serpentite_club", "serpentite_mace", "serpentite_whip", "cursemetal_helmet", "cursemetal_chestplate", "cursemetal_gauntlets", "cursemetal_leggings", "cursemetal_boots", "kingly_amethite_helmet", "kingly_amethite_chestplate", "kingly_amethite_gauntlets", "kingly_amethite_leggings", "kingly_amethite_boots", "kingly_diamond_helmet", "kingly_diamond_chestplate", "kingly_diamond_gauntlets", "kingly_diamond_leggings", "kingly_diamond_boots", "sanguine_shard", "sanguine_sword", "sanguine_bow", "sanguine_bow_charging_2", "sanguine_bow_charging_3", "sanguine_bow_charging_4", "sanguine_crossbow", "sanguine_crossbow_charging_2", "sanguine_crossbow_charging_3", "sanguine_crossbow_charging_4", "sanguine_crossbow_charged", "sanguine_spear", "sanguine_dagger", "sanguine_club", "sanguine_mace", "sanguine_whip", "sanguine_staff", "sanguine_helmet", "sanguine_chestplate", "sanguine_gauntlets", "sanguine_leggings", "sanguine_boots", "spectral_shard", "spectral_sword", "spectral_bow", "spectral_bow_charging_2", "spectral_bow_charging_3", "spectral_bow_charging_4", "spectral_crossbow", "spectral_crossbow_charging_2", "spectral_crossbow_charging_3", "spectral_crossbow_charging_4", "spectral_crossbow_charged", "spectral_spear", "spectral_dagger", "spectral_club", "spectral_mace", "spectral_whip", "spectral_staff", "spectral_helmet", "spectral_chestplate", "spectral_gauntlets", "spectral_leggings", "spectral_boots", "geo_shard", "geo_sword", "geo_bow", "geo_bow_charging_2", "geo_bow_charging_3", "geo_bow_charging_4", "geo_crossbow", "geo_crossbow_charging_2", "geo_crossbow_charging_3", "geo_crossbow_charging_4", "geo_crossbow_charged", "geo_spear", "geo_dagger", "geo_club", "geo_mace", "geo_whip", "geo_staff", "geo_helmet", "geo_chestplate", "geo_gauntlets", "geo_leggings", "geo_boots", "astral_shard", "astral_sword", "astral_bow", "astral_bow_charging_2", "astral_bow_charging_3", "astral_bow_charging_4", "astral_crossbow", "astral_crossbow_charging_2", "astral_crossbow_charging_3", "astral_crossbow_charging_4", "astral_crossbow_charged", "astral_spear", "astral_dagger", "astral_club", "astral_mace", "astral_whip", "astral_staff", "astral_helmet", "astral_chestplate", "astral_gauntlets", "astral_leggings", "astral_boots", "wooden_key", "stone_key", "iron_key", "gold_key", "diamond_key", "Goldheart Engine", "Deepbite Drill Tip", "Empty Fuel Cell", "Blackfire Fuel Cell", "Doom Rivet", "Doom Crest", "Raw Copper", "Copper Bar", "Iron Grit", "Gold Grit", "Copper Grit", "Charcoal", "Recall Beacon", "Iron Hammer", "Iron Plate", "Copper Wire", "Motor", "Machine Parts", "Relay Coil", "Deposit Seed (Copper)", "Deposit Seed (Gold)", "Deposit Seed (Voltite)", "Deposit Seed (Coal)", "Deposit Seed (Iron)", "Deposit Seed (Stone)", "Steel Bar", "Gold Plate", "Logic Board", "Machine Hull", "Raw Voltite", "Power Coupler", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Voltite Dust", "Voltite Cell", "Sky Pack", "Dusk Moss", "Star Alloy", "Moonstone Dust", "Comet Shard", "Comet Core", "Starbore Drill", "Core Tier 2", "Core Tier 3", "Core Tier 4", "Core Tier 5", "Core Tier 6", "Core Tier 7", "Core Tier 8", "Core Tier 9", "Core Tier 10", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots", "Wood Blade", "Wood Guard", "Wood Handle", "Stone Blade", "Stone Guard", "Stone Handle", "Iron Blade", "Iron Guard", "Iron Handle", "Gold Blade", "Gold Guard", "Gold Handle", "Diamond Blade", "Diamond Guard", "Diamond Handle", "Moonstone Blade", "Moonstone Guard", "Moonstone Handle", "Magmasteel Blade", "Magmasteel Guard", "Magmasteel Handle", "Sanguine Blade", "Sanguine Guard", "Sanguine Handle", "Astral Blade", "Astral Guard", "Astral Handle", "Moonstone Sword", "Magmaward Fuel", "Raw Uranium", "Uranium Grit", "Uranium Pellet", "Plutonium Pellet", "Spent Pellet", "Glow Dust", "Biomass", "Graphite", "Containment Plate", "Heat Exchanger", "Focus Lens", "Nova Matter", "Deposit Seed (Uranium)", "Reactor Blueprint", "Wrench", "Advanced Coupler", "Nova Coupler", "Core Tier 11", "Core Tier 12", "Core Tier 13", "Core Tier 14", "Core Tier 15", "Jet Chestplate", "Nova Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Mob Cage", "Caged Pig", "Caged Cow", "Caged Sheep", "Caged Deer", "Caged Stag", "Nova Multitool", "Pocket Terminal", "Comet Beacon", "Nova Wrench", "Car Dash Off Roader Silhouette", "Car Dash Hovercraft Silhouette", "Car Dash Armored Car Silhouette", "Car Dash Motorcycle Silhouette", "Car Dash Muscle Car Silhouette", "Car Dash Truck Silhouette", "Car Dash Monster Truck Silhouette", "Car Dash F1 Racer Silhouette", "Car Dash Police Interceptor Silhouette", "Car Dash Amphibious Buggy Silhouette", "Car Dash City Mini Silhouette", "Car Dash Driver 0", "Car Dash Driver 1", "Car Dash Driver 2", "Car Dash Driver 3", "Car Dash Driver 4", "City Mini Item", "City Mini", "Muscle Car Item", "Muscle Car", "Police Car Item", "Police Car", "F1 Racer Item", "F1 Racer", "Truck Item", "Truck", "Monster Truck Item", "Monster Truck", "Amphibious Buggy Item", "Amphibious Buggy", "Motorcycle Item", "Motorcycle", "Player/Player_Model", "Player/Player_Reconstructed", "Pig/Pig_Model", "Cow/Cow_Model", "Sheep/Sheep_Model", "Horse/Horse_Model", "Camel/Camel_Model", "Iron Goofy Golem/Iron Goofy Golem_Model", "Deer/Deer_Model", "Slime/Slime_Model", "Wolf/Wolf_Model", "Wildcat/Wildcat_Model", "Cave Golem/Cave Golem_Model", "Bear/Bear_Model", "Stag/Stag_Model", "Gorilla/Gorilla_Model", "Draugr Zombie/Draugr Zombie_Model", "Draugr Skeleton/Draugr Skeleton_Model", "Draugr Knight/Draugr Knight_Model", "Draugr Warper/Draugr Warper_Model", "Frost Wraith/Frost Wraith_Model", "Draugr Reaver/Draugr Reaver_Model", "Stalker/Stalker_Model", "Crone/Crone_Model", "Iron Guardian/Iron Guardian_Model", "Iron Guardian/Iron Guardian_Reconstructed", "Gold Guardian/Gold Guardian_Model", "Gold Guardian/Gold Guardian_Reconstructed", "Diamond Guardian/Diamond Guardian_Model", "Diamond Guardian/Diamond Guardian_Reconstructed", "Moonstone Guardian/Moonstone Guardian_Model", "Moonstone Guardian/Moonstone Guardian_Reconstructed", "Tiki Terror/Tiki Terror_Model", "Tiki Terror/Tiki Terror_Reconstructed", "67/67_Model", "67/67_Reconstructed", "Bobino Musculino/Bobino Musculino_Model", "Bobino Musculino/Bobino Musculino_Reconstructed", "Capitano Explovissimo/Capitano Explovissimo_Model", "Capitano Explovissimo/Capitano Explovissimo_Reconstructed", "Desert Fennec/Desert Fennec_Model", "Armour Collector/Armour Collector_Model", "Armour Collector/Armour Collector_Reconstructed", "Furnace Knight/Furnace Knight_Model", "Furnace Knight/Furnace Knight_Reconstructed", "Lil Knight/Lil Knight_Model", "Lil Knight/Lil Knight_Reconstructed", "Glass Gremlin/Glass Gremlin_Model", "Glass Gremlin/Glass Gremlin_Reconstructed", "Glass Bro/Glass Bro_Model", "Glass Bro/Glass Bro_Reconstructed", "Lord Vulcan/Lord Vulcan_Model", "Lord Vulcan/Lord Vulcan_Reconstructed", "Zombie/Zombie_Model", "Zombie/Zombie_Reconstructed", "Skeleton/Skeleton_Model", "Skeleton/Skeleton_Reconstructed", "Mummy/Mummy_Model", "Mummy/Mummy_Reconstructed", "Scorpion/Scorpion_Model", "Vulcanite/Vulcanite_Model", "Vulcanite/Vulcanite_Reconstructed", "Evil Tome/Evil Tome_Model", "Magma Toad/Magma Toad_Model", "Player/astro_set_1_attachable", "Player/astro_set_2_attachable", "Player/astro_set_3_attachable", "Player/astro_set_4_attachable", "Player/beaver_lumberjack", "Player/bee_set_1_attachable", "Player/bee_set_2_attachable", "Player/bee_set_3_attachable", "Player/bee_set_4_attachable", "Player/bubbles_attachables", "Player/bubbles_eyes", "Player/bubbles_leg", "Player/bubbles_tail", "Player/cape_cuboid_18_12", "Player/chef_attachables", "Player/cherry_attachables", "Player/cherry_belt_buckle", "Player/cherry_ponytail", "Player/christmas_elf_attachable", "Player/christmas_snowman_attachable", "Player/dwarf_blue_hair", "Player/dwarf_braided_hair", "Player/dwarf_child", "Player/dwarf_forked_beard", "Player/dwarf_ginger_beard", "Player/dwarf_grey_beard", "Player/dwarf_hair_buns", "Player/dwarf_purple_beard", "Player/dwarf_red_hair", "Player/dwarf_short_beard", "Player/edgar_attachables", "Player/farmer_gill_attachable", "Player/farmer_head", "Player/fire_mage_attachable", "Player/forge_mother", "Player/furry_bear_attachables", "Player/furry_kitsune_attachables", "Player/furry_kitsune_tail_single", "Player/furry_kitsune_tails", "Player/furry_shark_attachables", "Player/furry_shark_tail", "Player/furry_wolfKnight_attachables", "Player/furry_wolfKnight_tail", "Player/general_attachable", "Player/gift_bot_attachable", "Player/gift_bot_present_bottom", "Player/goblin_goggles", "Player/goblin_mad_scientist", "Player/highSociety_set_1_attachable", "Player/highSociety_set_2_attachable", "Player/highSociety_set_3_attachable", "Player/highSociety_set_4_attachable", "Player/human_archer", "Player/human_desert_guard", "Player/human_sentry", "Player/ice_wings_attachable", "Player/infernal_attachables", "Player/infernal_head_orb", "Player/infernal_wings", "Player/jackal_priest", "Player/jetpack_attachable", "Player/medieval_set_1_attachable", "Player/medieval_set_2_attachable", "Player/medieval_set_3_attachable", "Player/medieval_set_4_attachable", "Player/mining_helmet_attachable", "Player/minotaur", "Player/minotaur_elder", "Player/minotaur_warrior", "Player/monster_hunter_lorenzo_attachable", "Player/npc_pig_head", "Player/nutcracker_attachable", "Player/nutcracker_jaw", "Player/nutcracker_key", "Player/painter_spencer_attachable", "Player/pet_brown_reindeer", "Player/pet_reindeer", "Player/pig_napoleon", "Player/pig_worker_attachable", "Player/piggy_banker_head", "Player/portal_mage_hat", "Player/rabbit_aristocrat_attachable", "Player/rin_attachables", "Player/skis_attachable", "Player/smuglyn_attachable", "Player/snorkleson_attachables", "Player/spring_set_1_attachable", "Player/spring_set_2_attachable", "Player/spring_set_3_attachable", "Player/spring_set_4_attachable", "Player/tentacle_boy", "Player/tentacle_guy_attachable", "Player/tentacle_guy_fisherman_attachable", "Player/trader_cowl_black", "Player/trader_cowl_blue", "Player/ugly_sweater_attachable", "Player/wolf_in_suit_attachable", "Player/wolf_security", "Player/y2k_set_1_attachable", "Player/y2k_set_2_attachable", "Player/y2k_set_3_attachable", "Player/y2k_set_4_attachable", "Player/yeti_attachables"],
      rT = {
        b: "block",
        s: "static",
        l: "lifeform"
      };

    function xT(TT) {
      var wT;
      return null !== (wT = rT[dT.charAt(TT).toLowerCase()]) && void 0 !== wT ? wT : null
    }

    function YT(TT) {
      var wT;
      const NT = dT.charAt(TT);
      return "" !== NT && NT === NT.toUpperCase() && null !== (wT = yT[TT].split("/").pop()) && void 0 !== wT ? wT : null
    }

    function GT(TT, wT) {
      const dT = yT[TT];
      switch (xT(TT)) {
        case "block":
          return NT(44083)(`./${dT}.glb`);
        case "static":
          return `${wT}/models/${dT}.glb`;
        case "lifeform":
          return NT(48676)(`./${dT}.glb`);
        default:
          return null
      }
    }
    const oT = ["Player/Player_Atlas", "Pig/Pig_Atlas", "Cow/Cow_Atlas", "Sheep/Sheep_Atlas", "Horse/Horse_Atlas", "Camel/Camel_Atlas", "Iron Goofy Golem/Iron Goofy Golem_Atlas", "Gold Goofy Golem/Gold Goofy Golem_Atlas", "Diamond Goofy Golem/Diamond Goofy Golem_Atlas", "Moonstone Goofy Golem/Moonstone Goofy Golem_Atlas", "Deer/Deer_Atlas", "Slime/Slime_Atlas", "Wolf/Wolf_Atlas", "Wildcat/Wildcat_Atlas", "Spirit Golem/Spirit Golem_Atlas", "Spirit Wolf/Spirit Wolf_Atlas", "Spirit Bear/Spirit Bear_Atlas", "Spirit Stag/Spirit Stag_Atlas", "Spirit Gorilla/Spirit Gorilla_Atlas", "Bear/Bear_Atlas", "Stag/Stag_Atlas", "Gold Watermelon Stag/Gold Watermelon Stag_Atlas", "Gorilla/Gorilla_Atlas", "Cave Golem/Cave Golem_Atlas", "Draugr Zombie/Draugr Zombie_Atlas", "Draugr Skeleton/Draugr Skeleton_Atlas", "Frost Golem/Frost Golem_Atlas", "Frost Zombie/Frost Zombie_Atlas", "Frost Skeleton/Frost Skeleton_Atlas", "Draugr Knight/Draugr Knight_Atlas", "Draugr Huntress/Draugr Huntress_Atlas", "Magma Golem/Magma Golem_Atlas", "Draugr Warper/Draugr Warper_Atlas", "Frost Wraith/Frost Wraith_Atlas", "Draugr Reaver/Draugr Reaver_Atlas", "Stalker/Stalker_Atlas", "Crone/Crone_Atlas", "Iron Guardian/Iron Guardian_Atlas", "Gold Guardian/Gold Guardian_Atlas", "Diamond Guardian/Diamond Guardian_Atlas", "Moonstone Guardian/Moonstone Guardian_Atlas", "Tiki Terror/Tiki Terror_Atlas", "Player/Player_Atlas", "67/67_Atlas", "Bobino Musculino/Bobino Musculino_Atlas", "Capitano Explovissimo/Capitano Explovissimo_Atlas", "Desert Fennec/Desert Fennec_Atlas", "Armour Collector/Armour Collector_Atlas", "Furnace Knight/Furnace Knight_Atlas", "Lil Knight/Lil Knight_Atlas", "Glass Gremlin/Glass Gremlin_Atlas", "Glass Bro/Glass Bro_Atlas", "Lord Vulcan/Lord Vulcan_Atlas", "Zombie/Zombie_Atlas", "Skeleton/Skeleton_Atlas", "Mummy/Mummy_Atlas", "Scorpion/Scorpion_Atlas", "Vulcanite/Vulcanite_Atlas", "Evil Tome/Evil Tome_Atlas", "Magma Toad/Magma Toad_Atlas"];

    function VT(TT) {
      const wT = oT[TT];
      return wT ? NT(49581)(`./${wT}.png`) : null
    }
    const hT = 2469,
      mT = ["Sheep/SheepWool_Atlas", "Horse/HorseSaddle_Atlas", "Camel/CamelSaddle_Atlas", "Deer/DeerAntlers_Atlas", "Wolf/WolfCollar_Atlas", "Wildcat/WildcatCollar_Atlas", "Spirit Wolf/Spirit WolfCollar_Atlas", "Spirit Bear/Spirit BearSaddle_Atlas", "Spirit Stag/Spirit StagSaddle_Atlas", "Spirit Gorilla/Spirit GorillaSaddle_Atlas", "Bear/BearSaddle_Atlas", "Stag/StagSaddle_Atlas", "Gold Watermelon Stag/Gold Watermelon Stag_Armour", "Gorilla/GorillaSaddle_Atlas"];

    function WT(TT) {
      const wT = mT[TT];
      return wT ? NT(49581)(`./${wT}.png`) : null
    }
    const BT = ["none", "super", "super_inverted", "youtuber", "pig", "cow_normal", "cow_cream", "sheep", "creator_level1", "creator_level2", "creator_level3", "gift"];

    function FT(TT) {
      const wT = BT[TT];
      return wT ? NT(51529)(`./cape_${wT}.png`) : null
    }
    const RT = ["Player_Atlas", "astro_set_1_attachable", "astro_set_2_attachable", "astro_set_3_attachable", "astro_set_4_attachable", "beaver_lumberjack", "bee_set_1_attachable", "bee_set_2_attachable", "bee_set_3_attachable_blue", "bee_set_3_attachable_green", "bee_set_3_attachable_red", "bee_set_4_attachable", "bubbles_attachables", "bubbles_leg", "bubbles_tail", "chef_attachables", "cherry_attachables", "cherry_ponytail", "christmas_elf_attachable", "christmas_snowman_attachable", "dwarf_blue_hair", "dwarf_braided_hair", "dwarf_child", "dwarf_forked_beard", "dwarf_ginger_beard", "dwarf_grey_beard", "dwarf_hair_buns", "dwarf_purple_beard", "dwarf_red_hair", "dwarf_short_beard", "edgar_attachables", "farmer_gill_attachable", "farmer_head", "fire_mage_attachable", "forge_mother", "furry_bear_attachables", "furry_kitsune_attachables", "furry_kitsune_tail_single", "furry_kitsune_tails", "furry_shark_attachables", "furry_shark_tail", "furry_wolfKnight_attachables", "furry_wolfKnight_tail", "general_attachable", "gift_bot_attachable", "goblin_goggles", "goblin_mad_scientist", "highSociety_set_1_attachable", "highSociety_set_2_attachable", "highSociety_set_3_attachable", "highSociety_set_4_attachable", "human_archer", "human_desert_guard", "human_sentry", "ice_wings_attachable", "infernal_attachables", "infernal_wings", "jackal_priest", "jetpack_attachable", "medieval_set_1_attachable_blue", "medieval_set_1_attachable_green", "medieval_set_1_attachable_purple", "medieval_set_1_attachable_red", "medieval_set_1_attachable_yellow", "medieval_set_2_attachable_blue", "medieval_set_2_attachable_purple", "medieval_set_2_attachable_red", "medieval_set_3_attachable_green", "medieval_set_3_attachable_pink", "medieval_set_3_attachable_purple", "medieval_set_3_attachable_red", "medieval_set_4_attachable_blue", "medieval_set_4_attachable_hair", "medieval_set_4_attachable_purple", "medieval_set_4_attachable_red", "mining_helmet_attachable", "minotaur", "minotaur_elder", "minotaur_warrior", "monster_hunter_lorenzo_attachable", "nova_jetpack_attachable", "npc_pig_head", "nutcracker_attachable", "nutcracker_jaw", "nutcracker_key", "painter_spencer_attachable", "pet_brown_reindeer", "pet_reindeer", "pig_napoleon", "pig_worker_attachable", "piggy_banker_head", "portal_mage_hat", "rabbit_aristocrat_attachable", "rin_attachables", "skis_attachable", "smuglyn_attachable", "snorkleson_attachables", "spring_set_1_attachable", "spring_set_2_attachable", "spring_set_3_attachable", "spring_set_4_attachable", "tentacle_boy", "tentacle_girl_attachable", "tentacle_guy_attachable", "tentacle_guy_fisherman_attachable", "trader_cowl_black", "trader_cowl_blue", "ugly_sweater_attachable", "wolf_in_suit_attachable", "wolf_security", "y2k_set_1_attachable", "y2k_set_2_attachable", "y2k_set_3_attachable", "y2k_set_4_attachable", "yeti_attachables"];

    function ST(TT) {
      const wT = RT[TT];
      return wT ? NT(51533)(`./${wT}.png`) : null
    }
    const AT = new Map([
        ["astro_set_1_attachable", 8418],
        ["astro_set_2_attachable", 8419],
        ["astro_set_3_attachable", 8420],
        ["astro_set_4_attachable", 8421],
        ["beaver_lumberjack", 8422],
        ["bee_set_1_attachable", 8423],
        ["bee_set_2_attachable", 8424],
        ["bee_set_3_attachable", 8425],
        ["bee_set_4_attachable", 8426],
        ["bubbles_attachables", 8427],
        ["bubbles_eyes", 8428],
        ["bubbles_leg", 8429],
        ["bubbles_tail", 8430],
        ["cape_cuboid_18_12", 8431],
        ["chef_attachables", 8432],
        ["cherry_attachables", 8433],
        ["cherry_belt_buckle", 8434],
        ["cherry_ponytail", 8435],
        ["christmas_elf_attachable", 8436],
        ["christmas_snowman_attachable", 8437],
        ["dwarf_blue_hair", 8438],
        ["dwarf_braided_hair", 8439],
        ["dwarf_child", 8440],
        ["dwarf_forked_beard", 8441],
        ["dwarf_ginger_beard", 8442],
        ["dwarf_grey_beard", 8443],
        ["dwarf_hair_buns", 8444],
        ["dwarf_purple_beard", 8445],
        ["dwarf_red_hair", 8446],
        ["dwarf_short_beard", 8447],
        ["edgar_attachables", 8448],
        ["farmer_gill_attachable", 8449],
        ["farmer_head", 8450],
        ["fire_mage_attachable", 8451],
        ["forge_mother", 8452],
        ["furry_bear_attachables", 8453],
        ["furry_kitsune_attachables", 8454],
        ["furry_kitsune_tail_single", 8455],
        ["furry_kitsune_tails", 8456],
        ["furry_shark_attachables", 8457],
        ["furry_shark_tail", 8458],
        ["furry_wolfKnight_attachables", 8459],
        ["furry_wolfKnight_tail", 8460],
        ["general_attachable", 8461],
        ["gift_bot_attachable", 8462],
        ["gift_bot_present_bottom", 8463],
        ["goblin_goggles", 8464],
        ["goblin_mad_scientist", 8465],
        ["highSociety_set_1_attachable", 8466],
        ["highSociety_set_2_attachable", 8467],
        ["highSociety_set_3_attachable", 8468],
        ["highSociety_set_4_attachable", 8469],
        ["human_archer", 8470],
        ["human_desert_guard", 8471],
        ["human_sentry", 8472],
        ["ice_wings_attachable", 8473],
        ["infernal_attachables", 8474],
        ["infernal_head_orb", 8475],
        ["infernal_wings", 8476],
        ["jackal_priest", 8477],
        ["jetpack_attachable", 8478],
        ["medieval_set_1_attachable", 8479],
        ["medieval_set_2_attachable", 8480],
        ["medieval_set_3_attachable", 8481],
        ["medieval_set_4_attachable", 8482],
        ["mining_helmet_attachable", 8483],
        ["minotaur", 8484],
        ["minotaur_elder", 8485],
        ["minotaur_warrior", 8486],
        ["monster_hunter_lorenzo_attachable", 8487],
        ["npc_pig_head", 8488],
        ["nutcracker_attachable", 8489],
        ["nutcracker_jaw", 8490],
        ["nutcracker_key", 8491],
        ["painter_spencer_attachable", 8492],
        ["pet_brown_reindeer", 8493],
        ["pet_reindeer", 8494],
        ["pig_napoleon", 8495],
        ["pig_worker_attachable", 8496],
        ["piggy_banker_head", 8497],
        ["portal_mage_hat", 8498],
        ["rabbit_aristocrat_attachable", 8499],
        ["rin_attachables", 8500],
        ["skis_attachable", 8501],
        ["smuglyn_attachable", 8502],
        ["snorkleson_attachables", 8503],
        ["spring_set_1_attachable", 8504],
        ["spring_set_2_attachable", 8505],
        ["spring_set_3_attachable", 8506],
        ["spring_set_4_attachable", 8507],
        ["tentacle_boy", 8508],
        ["tentacle_guy_attachable", 8509],
        ["tentacle_guy_fisherman_attachable", 8510],
        ["trader_cowl_black", 8511],
        ["trader_cowl_blue", 8512],
        ["ugly_sweater_attachable", 8513],
        ["wolf_in_suit_attachable", 8514],
        ["wolf_security", 8515],
        ["y2k_set_1_attachable", 8516],
        ["y2k_set_2_attachable", 8517],
        ["y2k_set_3_attachable", 8518],
        ["y2k_set_4_attachable", 8519],
        ["yeti_attachables", 8520]
      ]),
      DT = [{
        name: "allium",
        url: () => NT(51535)
      }, {
        name: "aspen_sapling",
        url: () => NT(51538)
      }, {
        name: "attached_banana_stem",
        url: () => NT(51546)
      }, {
        name: "attached_banana_stem_wrapper",
        url: () => NT(51550)
      }, {
        name: "attached_melon_stem",
        url: () => NT(51558)
      }, {
        name: "attached_melon_stem_wrapper",
        url: () => NT(51564)
      }, {
        name: "autumn_fern",
        url: () => NT(51567)
      }, {
        name: "azure_bluet",
        url: () => NT(51570)
      }, {
        name: "banana_stem",
        url: () => NT(51573)
      }, {
        name: "beetroot_plant_stage0",
        url: () => NT(51579)
      }, {
        name: "beetroot_plant_stage1",
        url: () => NT(51586)
      }, {
        name: "beetroot_plant_stage2",
        url: () => NT(51595)
      }, {
        name: "berry_bush_stage0",
        url: () => NT(51600)
      }, {
        name: "berry_bush_stage1",
        url: () => NT(51609)
      }, {
        name: "berry_bush_stage2",
        url: () => NT(51618)
      }, {
        name: "blue_orchid",
        url: () => NT(51626)
      }, {
        name: "blueberry_bush_stage0",
        url: () => NT(51633)
      }, {
        name: "blueberry_bush_stage1",
        url: () => NT(51642)
      }, {
        name: "blueberry_bush_stage2",
        url: () => NT(51646)
      }, {
        name: "brown_mushroom",
        url: () => NT(51653)
      }, {
        name: "carrot_plant_stage0",
        url: () => NT(51662)
      }, {
        name: "carrot_plant_stage1",
        url: () => NT(51664)
      }, {
        name: "carrot_plant_stage2",
        url: () => NT(51673)
      }, {
        name: "catnip",
        url: () => NT(51675)
      }, {
        name: "cauliflower_plant_stage0",
        url: () => NT(51678)
      }, {
        name: "cauliflower_plant_stage1",
        url: () => NT(51684)
      }, {
        name: "cauliflower_plant_stage2",
        url: () => NT(51689)
      }, {
        name: "cedar_sapling",
        url: () => NT(51691)
      }, {
        name: "cherry_sapling",
        url: () => NT(51698)
      }, {
        name: "cobweb",
        url: () => NT(51701)
      }, {
        name: "coffee_plant_stage0",
        url: () => NT(51709)
      }, {
        name: "coffee_plant_stage1",
        url: () => NT(51717)
      }, {
        name: "coffee_plant_stage2",
        url: () => NT(51723)
      }, {
        name: "corn_stage0",
        url: () => NT(51730)
      }, {
        name: "corn_stage1",
        url: () => NT(51732)
      }, {
        name: "corn_stage2",
        url: () => NT(51741)
      }, {
        name: "corn_stage3",
        url: () => NT(51748)
      }, {
        name: "corn_stage4",
        url: () => NT(51755)
      }, {
        name: "corn_stage5",
        url: () => NT(51758)
      }, {
        name: "cornflower",
        url: () => NT(51765)
      }, {
        name: "cotton_plant_stage0",
        url: () => NT(51768)
      }, {
        name: "cotton_plant_stage1",
        url: () => NT(51773)
      }, {
        name: "cotton_plant_stage2",
        url: () => NT(51776)
      }, {
        name: "cotton_plant_stage3",
        url: () => NT(51783)
      }, {
        name: "dandelion",
        url: () => NT(51789)
      }, {
        name: "dead_bush",
        url: () => NT(51792)
      }, {
        name: "fallen_pine_cone",
        url: () => NT(51798)
      }, {
        name: "jungle_sapling",
        url: () => NT(51804)
      }, {
        name: "jungle_tall_grass_bottom",
        url: () => NT(51807)
      }, {
        name: "jungle_tall_grass_top",
        url: () => NT(51812)
      }, {
        name: "lettuce_plant_stage0",
        url: () => NT(51814)
      }, {
        name: "lettuce_plant_stage1",
        url: () => NT(51822)
      }, {
        name: "lettuce_plant_stage2",
        url: () => NT(51830)
      }, {
        name: "lily_of_the_valley",
        url: () => NT(51832)
      }, {
        name: "mango_sapling",
        url: () => NT(51835)
      }, {
        name: "maple_sapling",
        url: () => NT(51839)
      }, {
        name: "melon_stem",
        url: () => NT(51842)
      }, {
        name: "net",
        url: () => NT(51849)
      }, {
        name: "orange_tulip",
        url: () => NT(51853)
      }, {
        name: "oxeye_daisy",
        url: () => NT(51861)
      }, {
        name: "palm_sapling",
        url: () => NT(51864)
      }, {
        name: "parsnip_plant_stage0",
        url: () => NT(51871)
      }, {
        name: "parsnip_plant_stage1",
        url: () => NT(51880)
      }, {
        name: "parsnip_plant_stage2",
        url: () => NT(51885)
      }, {
        name: "pear_sapling",
        url: () => NT(51894)
      }, {
        name: "pine_fern",
        url: () => NT(51901)
      }, {
        name: "pine_grass",
        url: () => NT(51910)
      }, {
        name: "pine_sapling",
        url: () => NT(51919)
      }, {
        name: "pink_tulip",
        url: () => NT(51927)
      }, {
        name: "plum_sapling",
        url: () => NT(51930)
      }, {
        name: "poppy",
        url: () => NT(51933)
      }, {
        name: "potato_plant_stage0",
        url: () => NT(51942)
      }, {
        name: "potato_plant_stage1",
        url: () => NT(51944)
      }, {
        name: "potato_plant_stage2",
        url: () => NT(51949)
      }, {
        name: "red_cabbage_stage0",
        url: () => NT(51952)
      }, {
        name: "red_cabbage_stage1",
        url: () => NT(51957)
      }, {
        name: "red_cabbage_stage2",
        url: () => NT(51962)
      }, {
        name: "red_mushroom",
        url: () => NT(51969)
      }, {
        name: "red_tulip",
        url: () => NT(51976)
      }, {
        name: "rice_stage0",
        url: () => NT(51979)
      }, {
        name: "rice_stage2",
        url: () => NT(51988)
      }, {
        name: "rice_stage3",
        url: () => NT(51995)
      }, {
        name: "rice_stage4",
        url: () => NT(51999)
      }, {
        name: "rice_stage5",
        url: () => NT(52002)
      }, {
        name: "rice_stage6",
        url: () => NT(52011)
      }, {
        name: "rice_stage7",
        url: () => NT(52015)
      }, {
        name: "shadow_rose",
        url: () => NT(52020)
      }, {
        name: "small_cactus",
        url: () => NT(52024)
      }, {
        name: "spectral_grass",
        url: () => NT(52033)
      }, {
        name: "spectral_sapling",
        url: () => NT(52041)
      }, {
        name: "strawberry_bush_stage0",
        url: () => NT(52046)
      }, {
        name: "strawberry_bush_stage1",
        url: () => NT(52049)
      }, {
        name: "strawberry_bush_stage2",
        url: () => NT(52058)
      }, {
        name: "sugar_cane_plant_stage0",
        url: () => NT(52066)
      }, {
        name: "sugar_cane_plant_stage1",
        url: () => NT(52074)
      }, {
        name: "sugar_cane_plant_stage2",
        url: () => NT(52082)
      }, {
        name: "sugar_cane_plant_stage2_top",
        url: () => NT(52084)
      }, {
        name: "tall_grass_bottom",
        url: () => NT(52093)
      }, {
        name: "tall_grass_top",
        url: () => NT(52102)
      }, {
        name: "tallgrass",
        url: () => NT(52107)
      }, {
        name: "tomato_plant_stage0",
        url: () => NT(52111)
      }, {
        name: "tomato_plant_stage1",
        url: () => NT(52114)
      }, {
        name: "tomato_plant_stage2",
        url: () => NT(52117)
      }, {
        name: "tomato_plant_stage2_top",
        url: () => NT(52120)
      }, {
        name: "wheat_stage0",
        url: () => NT(52128)
      }, {
        name: "wheat_stage2",
        url: () => NT(52135)
      }, {
        name: "wheat_stage3",
        url: () => NT(52143)
      }, {
        name: "wheat_stage4",
        url: () => NT(52150)
      }, {
        name: "wheat_stage5",
        url: () => NT(52156)
      }, {
        name: "wheat_stage6",
        url: () => NT(52162)
      }, {
        name: "wheat_stage7",
        url: () => NT(52164)
      }, {
        name: "white_tulip",
        url: () => NT(52166)
      }, {
        name: "coolant_mixer_top",
        url: () => NT(52174)
      }, {
        name: "smelter_top",
        url: () => NT(52182)
      }, {
        name: "yellow_glazed_terracotta",
        url: () => NT(52189)
      }, {
        name: "shop_wizard_spawn_top",
        url: () => NT(52191)
      }, {
        name: "light_blue_spawn_block_top",
        url: () => NT(52199)
      }, {
        name: "torch_blue_block",
        url: () => NT(52208)
      }, {
        name: "destroy_stage_5",
        url: () => NT(52211)
      }, {
        name: "destroy_stage_4",
        url: () => NT(52217)
      }, {
        name: "auto_bench_top",
        url: () => NT(52221)
      }, {
        name: "destroy_stage_7",
        url: () => NT(52229)
      }, {
        name: "destroy_stage_6",
        url: () => NT(52236)
      }, {
        name: "shop_trader_spawn_top",
        url: () => NT(52242)
      }, {
        name: "cobblestone_mossy",
        url: () => NT(52244)
      }, {
        name: "checkpoint_block",
        url: () => NT(52246)
      }, {
        name: "destroy_stage_1",
        url: () => NT(52248)
      }, {
        name: "destroy_stage_0",
        url: () => NT(52253)
      }, {
        name: "destroy_stage_3",
        url: () => NT(52262)
      }, {
        name: "destroy_stage_2",
        url: () => NT(52267)
      }, {
        name: "centrifuge_top",
        url: () => NT(52270)
      }, {
        name: "destroy_stage_9",
        url: () => NT(52274)
      }, {
        name: "destroy_stage_8",
        url: () => NT(52280)
      }, {
        name: "mango_door_bottom",
        url: () => NT(52282)
      }, {
        name: "red_present_top",
        url: () => NT(52289)
      }, {
        name: "moonstone_chest_top",
        url: () => NT(52291)
      }, {
        name: "lime_glazed_terracotta",
        url: () => NT(52298)
      }, {
        name: "burner_drill_top",
        url: () => NT(52302)
      }, {
        name: "light_gray_spawn_block_top",
        url: () => NT(52310)
      }, {
        name: "football_block",
        url: () => NT(52318)
      }, {
        name: "purple_spawn_block_top",
        url: () => NT(52324)
      }, {
        name: "black_stained_glass",
        url: () => NT(52326)
      }, {
        name: "pear_door_bottom",
        url: () => NT(52328)
      }, {
        name: "custom_lobby_block_top",
        url: () => NT(52335)
      }, {
        name: "maple_door_bottom",
        url: () => NT(52341)
      }, {
        name: "crusher_top",
        url: () => NT(52344)
      }, {
        name: "torch_orange_block",
        url: () => NT(52352)
      }, {
        name: "wireless_terminal_top",
        url: () => NT(52356)
      }, {
        name: "recycler_top",
        url: () => NT(52365)
      }, {
        name: "condenser_top",
        url: () => NT(52369)
      }, {
        name: "light_blue_glazed_terracotta",
        url: () => NT(52376)
      }, {
        name: "electric_drill_top",
        url: () => NT(52380)
      }, {
        name: "brown_glazed_terracotta",
        url: () => NT(52386)
      }, {
        name: "green_glazed_terracotta",
        url: () => NT(52395)
      }, {
        name: "cactus_side",
        url: () => NT(52404)
      }, {
        name: "water",
        url: () => NT(52410)
      }, {
        name: "gray_glazed_terracotta",
        url: () => NT(52416)
      }, {
        name: "jungle_door_bottom",
        url: () => NT(52421)
      }, {
        name: "plum_door_top",
        url: () => NT(52426)
      }, {
        name: "red_glazed_terracotta",
        url: () => NT(52431)
      }, {
        name: "orange_spawn_block_top",
        url: () => NT(52435)
      }, {
        name: "belt_tunnel_top",
        url: () => NT(52438)
      }, {
        name: "flowing_water3",
        url: () => NT(52445)
      }, {
        name: "palm_door_bottom",
        url: () => NT(52451)
      }, {
        name: "flowing_water2",
        url: () => NT(52458)
      }, {
        name: "flowing_water1",
        url: () => NT(52464)
      }, {
        name: "flowing_water0",
        url: () => NT(52471)
      }, {
        name: "flowing_water7",
        url: () => NT(52474)
      }, {
        name: "flowing_water6",
        url: () => NT(52477)
      }, {
        name: "flowing_water5",
        url: () => NT(52484)
      }, {
        name: "maple_door_top",
        url: () => NT(52493)
      }, {
        name: "flowing_water4",
        url: () => NT(52499)
      }, {
        name: "iron_chest_bottom",
        url: () => NT(52502)
      }, {
        name: "wool_colored_silver",
        url: () => NT(52506)
      }, {
        name: "green_present_top",
        url: () => NT(52513)
      }, {
        name: "moonstone_chest_bottom",
        url: () => NT(52520)
      }, {
        name: "sky_tap_top",
        url: () => NT(52528)
      }, {
        name: "palm_door_top",
        url: () => NT(52532)
      }, {
        name: "torch_red_block",
        url: () => NT(52535)
      }, {
        name: "rice_stage1",
        url: () => NT(52541)
      }, {
        name: "shatter_mill_top",
        url: () => NT(52550)
      }, {
        name: "white_spawn_block_top",
        url: () => NT(52556)
      }, {
        name: "pink_spawn_block_top",
        url: () => NT(52561)
      }, {
        name: "orange_glazed_terracotta",
        url: () => NT(52565)
      }, {
        name: "lime_spawn_block_top",
        url: () => NT(52571)
      }, {
        name: "jungle_door_top",
        url: () => NT(52576)
      }, {
        name: "wheat_stage1",
        url: () => NT(52579)
      }, {
        name: "alloy_kiln_top",
        url: () => NT(52581)
      }, {
        name: "light_gray_stained_glass",
        url: () => NT(52590)
      }, {
        name: "cherry_door_bottom",
        url: () => NT(52593)
      }, {
        name: "gray_spawn_block_top",
        url: () => NT(52597)
      }, {
        name: "brown_spawn_block_top",
        url: () => NT(52601)
      }, {
        name: "blue_present_top",
        url: () => NT(52605)
      }, {
        name: "mango_door_top",
        url: () => NT(52611)
      }, {
        name: "pine_door_top",
        url: () => NT(52614)
      }, {
        name: "cherry_door_top",
        url: () => NT(52617)
      }, {
        name: "pine_door_bottom",
        url: () => NT(52626)
      }, {
        name: "press_top",
        url: () => NT(52635)
      }, {
        name: "pink_glazed_terracotta",
        url: () => NT(52640)
      }, {
        name: "purple_glazed_terracotta",
        url: () => NT(52642)
      }, {
        name: "crop_harvester_top",
        url: () => NT(52649)
      }, {
        name: "yellow_present_top",
        url: () => NT(52654)
      }, {
        name: "collider_top",
        url: () => NT(52656)
      }, {
        name: "aspen_door_top",
        url: () => NT(52658)
      }, {
        name: "banana_block_bottom",
        url: () => NT(52664)
      }, {
        name: "crystal_vat_top",
        url: () => NT(52668)
      }, {
        name: "iron_chest_top",
        url: () => NT(52675)
      }, {
        name: "chest_top",
        url: () => NT(52684)
      }, {
        name: "wire_mill_top",
        url: () => NT(52693)
      }, {
        name: "tree_cutter_top",
        url: () => NT(52699)
      }, {
        name: "cedar_door_top",
        url: () => NT(52702)
      }, {
        name: "black_spawn_block_top",
        url: () => NT(52704)
      }, {
        name: "camel_painting_art",
        url: () => NT(52706)
      }, {
        name: "pear_door_top",
        url: () => NT(52715)
      }, {
        name: "blue_spawn_block_top",
        url: () => NT(52719)
      }, {
        name: "magenta_glazed_terracotta",
        url: () => NT(52721)
      }, {
        name: "radar_screen0",
        url: () => NT(52728)
      }, {
        name: "radar_screen1",
        url: () => NT(52732)
      }, {
        name: "radar_screen2",
        url: () => NT(52740)
      }, {
        name: "radar_screen3",
        url: () => NT(52748)
      }, {
        name: "light_gray_glazed_terracotta",
        url: () => NT(52750)
      }, {
        name: "yellow_spawn_block_top",
        url: () => NT(52754)
      }, {
        name: "belt_tunnel_exit_top",
        url: () => NT(52760)
      }, {
        name: "green_spawn_block_top",
        url: () => NT(52768)
      }, {
        name: "aspen_door_bottom",
        url: () => NT(52772)
      }, {
        name: "spectral_door_bottom",
        url: () => NT(52778)
      }, {
        name: "magenta_spawn_block_top",
        url: () => NT(52787)
      }, {
        name: "plum_door_bottom",
        url: () => NT(52791)
      }, {
        name: "camel_painting_art_option2",
        url: () => NT(52793)
      }, {
        name: "deep_drill_top",
        url: () => NT(52795)
      }, {
        name: "spectral_door_top",
        url: () => NT(52803)
      }, {
        name: "cyan_spawn_block_top",
        url: () => NT(52812)
      }, {
        name: "plant_cacti_by_arthur",
        url: () => NT(52821)
      }, {
        name: "torch_block",
        url: () => NT(52824)
      }, {
        name: "board_full",
        url: () => NT(52830)
      }, {
        name: "sea_lantern",
        url: () => NT(52832)
      }, {
        name: "black_glazed_terracotta",
        url: () => NT(52839)
      }, {
        name: "white_glazed_terracotta",
        url: () => NT(52845)
      }, {
        name: "torch_cyan_block",
        url: () => NT(52853)
      }, {
        name: "blue_glazed_terracotta",
        url: () => NT(52859)
      }, {
        name: "synthesizer_top",
        url: () => NT(52864)
      }, {
        name: "torch_green_block",
        url: () => NT(52869)
      }, {
        name: "lily_pad",
        url: () => NT(52877)
      }, {
        name: "cyan_glazed_terracotta",
        url: () => NT(52882)
      }, {
        name: "torch_purple_block",
        url: () => NT(52889)
      }, {
        name: "mob_farm_top",
        url: () => NT(52892)
      }, {
        name: "red_spawn_block_top",
        url: () => NT(52898)
      }, {
        name: "cedar_door_bottom",
        url: () => NT(52905)
      }, {
        name: null,
        url: () => NT(52912)
      }];

    function MT(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = DT[TT]) || void 0 === NT ? void 0 : NT.url()) && void 0 !== wT ? wT : null
    }

    function uT(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = DT[TT]) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : null
    }
    const fT = ["arrow", "bubble", "critical_hit", "drift", "effect_5", "fishingFishSilhouette", "generic_2", "glint", "heart", "pixel_puff_6", "scary_face", "snowflake", "soul_0", "square_particle", "z-particle"];

    function kT(TT) {
      const wT = fT[TT];
      return wT ? NT(52918)(`./${wT}.png`) : null
    }
  },
  49590: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/67_Atlas.78772019d3c23af4fde0.png"
  },
  48680: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/67_Model.20ac6746b6d4e9cdc5ac.glb"
  },
  48683: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/67_Reconstructed.aa1c6cd0195ad55052d4.glb"
  },
  49593: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_67_default.78772019d3c23af4fde0.png"
  },
  49602: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Armour Collector_Atlas.68016f01aaaf41a99294.png"
  },
  48692: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Armour Collector_Model.4e44fc9a2bfa0d1fa9ae.glb"
  },
  48697: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Armour Collector_Reconstructed.68bd2827e682b9ef1c5c.glb"
  },
  49611: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_armour collector_default.68016f01aaaf41a99294.png"
  },
  49614: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/BearSaddle_Atlas.15264b4186b61b368f48.png"
  },
  49623: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Bear_Atlas.16ed4e893fa8557fb3c8.png"
  },
  48699: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Bear_Model.9d563e0d9870f3bee11e.glb"
  },
  49629: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_bear_default.16ed4e893fa8557fb3c8.png"
  },
  49638: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Bobino Musculino_Atlas.41bc4861928518f5e973.png"
  },
  48701: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Bobino Musculino_Model.d80ca8def7ee3e59c8c4.glb"
  },
  48706: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Bobino Musculino_Reconstructed.e5775589151b43e015a3.glb"
  },
  49643: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_bobino musculino_default.41bc4861928518f5e973.png"
  },
  49646: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/CamelSaddle_Atlas.04251d42e0e6b08cd54b.png"
  },
  49653: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Camel_Armour.84f02f272f4930d10edf.png"
  },
  49657: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Camel_Atlas.4c87e02cadf2be1f7039.png"
  },
  48710: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Camel_Model.bc44d3ea4bbddbd34ff8.glb"
  },
  49661: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_camel_default.3b9bf815a1e7e67b9c5b.png"
  },
  49670: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_camel_brown.4fb5c5b6c32bdc8441f7.png"
  },
  49674: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Capitano Explovissimo_Atlas.238f070a1cb621f89233.png"
  },
  48717: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Capitano Explovissimo_Model.987934107c32050a0f8f.glb"
  },
  48722: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Capitano Explovissimo_Reconstructed.34c7194ad537f91fb770.glb"
  },
  49677: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_capitano explovissimo_default.238f070a1cb621f89233.png"
  },
  49686: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cave Golem_Atlas.43057255fbcd8cf0e376.png"
  },
  48727: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cave Golem_Model.fcb854951ae2d8348159.glb"
  },
  49688: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_cave golem_default.fe29c2466a335ce428b7.png"
  },
  49691: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_cave golem_iron.f15813c3f4b357c1c3ad.png"
  },
  49696: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_cave golem_corrupted.45ddac891a25ba285060.png"
  },
  49699: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cow_Atlas.646efb734e50a01d474a.png"
  },
  48736: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cow_Model.a114439e2ddef7ddc8e6.glb"
  },
  49706: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_cow_default.e8db5e9466d81322284b.png"
  },
  49715: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_cow_cream.15ffb0b24f4058ffe0d8.png"
  },
  49723: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Crone_Atlas.2c1819debbc39c551df9.png"
  },
  48742: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Crone_Model.07672f43fa6684aacf0d.glb"
  },
  49725: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_crone_default.629dfdec640e437c8c58.png"
  },
  49730: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/DeerAntlers_Atlas.317f1c4b7f16d8af24eb.png"
  },
  49733: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Deer_Atlas.8c8d020eac0964ca3613.png"
  },
  48750: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Deer_Model.4c98ba2161f6516f336d.glb"
  },
  49742: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_deer_default.8c8d020eac0964ca3613.png"
  },
  49750: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Desert Fennec_Atlas.5cc3a10a2d205413b221.png"
  },
  48757: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Desert Fennec_Model.b6af0de0386cdadd4aaa.glb"
  },
  49759: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_desert fennec_default.5cc3a10a2d205413b221.png"
  },
  49763: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Diamond Goofy Golem_Atlas.9f539ed92e7a18179ccc.png"
  },
  49768: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_diamond goofy golem_default.ad6acdd2ec3df5dc3c58.png"
  },
  49770: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_diamond goofy golem_flaking.bf96dafe607ba2c1989f.png"
  },
  49778: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_diamond goofy golem_patchy.990dd71826e102069a65.png"
  },
  49784: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_diamond goofy golem_shedding.494b42755accc9f4d3c8.png"
  },
  49791: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/4_diamond goofy golem_bare.03408815673f9c107ca9.png"
  },
  49795: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/5_diamond goofy golem_stone.83de462a7be9aae11337.png"
  },
  49800: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Diamond Guardian_Atlas.cb75d23bfd8385a5fb1b.png"
  },
  48766: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Diamond Guardian_Model.3b40c1ebbed8219774c1.glb"
  },
  48768: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Diamond Guardian_Reconstructed.b1254529f4c32dcdcf1f.glb"
  },
  49809: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_diamond guardian_default.cb75d23bfd8385a5fb1b.png"
  },
  49812: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Huntress_Atlas.19e9ae6b50525bbf7989.png"
  },
  49816: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_draugr huntress_default.42d87f08d4f4e8c2e48c.png"
  },
  49820: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_draugr huntress_chainmail.f16e63013ccf629b7eac.png"
  },
  49827: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Knight_Atlas.53367bcdaf4237c2c5eb.png"
  },
  48770: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Knight_Model.9eca91f878818eb243b7.glb"
  },
  49829: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_draugr knight_default.53367bcdaf4237c2c5eb.png"
  },
  49836: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Reaver_Atlas.d059dc5ea7e11b0d6226.png"
  },
  48774: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Reaver_Model.b238f5542ebc8a6f790d.glb"
  },
  49845: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_draugr reaver_default.d059dc5ea7e11b0d6226.png"
  },
  49853: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Skeleton_Atlas.ad55be7f308296fa0710.png"
  },
  48777: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Skeleton_Model.ea29dd4b4906e922dbc5.glb"
  },
  49861: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_draugr skeleton_default.ad55be7f308296fa0710.png"
  },
  49867: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Warper_Atlas.2f0f8036bfafcda6ac8c.png"
  },
  48786: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Warper_Model.957031cd0be6a379a31e.glb"
  },
  49875: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_draugr warper_default.2f0f8036bfafcda6ac8c.png"
  },
  49877: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Zombie_Atlas.d26d8b763d5430e29e22.png"
  },
  48795: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Zombie_Model.f3182b807f523b9f5cfc.glb"
  },
  49883: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_draugr zombie_default.a81024e6c9b71d39dc2b.png"
  },
  49892: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/10_draugr zombie_corrupted2.705d686f424354e6f53e.png"
  },
  49894: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_draugr zombie_longHairChestplate.7d99ad0435907496ded0.png"
  },
  49902: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_draugr zombie_longHairClothed.3e4331b33e866be77414.png"
  },
  49905: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_draugr zombie_shortHairClothed.608a2b0d8c412badf03f.png"
  },
  49911: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/4_draugr zombie_flower.0943cbd0f6aeb07fb7c4.png"
  },
  49915: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/5_draugr zombie_flower2.1905b274fd6714a68073.png"
  },
  49922: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/6_draugr zombie_mushroom.2e6fd854bb40cbb60921.png"
  },
  49929: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/7_draugr zombie_vine.097f85f6ef3e92e8c2d2.png"
  },
  49937: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/8_draugr zombie_vine2.2a870c768fb2eaf1d64b.png"
  },
  49943: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/9_draugr zombie_corrupted.0c3ba982e223bfd2a399.png"
  },
  49948: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Evil Tome_Atlas.ebb1d7344941d169e61f.png"
  },
  48799: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Evil Tome_Model.dac8f598cd75429bd88f.glb"
  },
  49955: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_evil tome_default.ebb1d7344941d169e61f.png"
  },
  49962: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Frost Golem_Atlas.f219ae0b8effd2d3288c.png"
  },
  49969: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_frost golem_default.f219ae0b8effd2d3288c.png"
  },
  49972: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Frost Skeleton_Atlas.fdab98e8d8fa9e1606a7.png"
  },
  49981: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_frost skeleton_default.fdab98e8d8fa9e1606a7.png"
  },
  49990: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Frost Wraith_Atlas.9b40421e56202862e000.png"
  },
  48807: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Frost Wraith_Model.6a1df7eca8f7944cfa85.glb"
  },
  49999: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_frost wraith_default.1c2c4171f3ff80b1c59c.png"
  },
  50007: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_frost wraith_tattered.0f7d7bed74631a89045d.png"
  },
  50013: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_frost wraith_frostKing.42a658129c295fa5ba8a.png"
  },
  50021: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_frost wraith_accursed.5efdb1d1f3bc60504721.png"
  },
  50028: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Frost Zombie_Atlas.856fb434ac2c8cfac7ad.png"
  },
  50037: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_frost zombie_default.066e31eee2646fd422ce.png"
  },
  50043: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_frost zombie_longHairChestplate.520e0eb2c0a936e2a8e1.png"
  },
  50046: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_frost zombie_shortHairClothed.59528239298a4262f7f4.png"
  },
  50053: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Furnace Knight_Atlas.2659e8e76ccf1355bbe5.png"
  },
  48811: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Furnace Knight_Model.a82b173e727cd9bbf9d3.glb"
  },
  48820: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Furnace Knight_Reconstructed.73693171d4617dfc8e41.glb"
  },
  50060: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_furnace knight_default.2659e8e76ccf1355bbe5.png"
  },
  50068: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Glass Bro_Atlas.fc3f69fac528331ca24e.png"
  },
  48825: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Glass Bro_Model.c70809eb925034975d92.glb"
  },
  48828: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Glass Bro_Reconstructed.ee280e4747c632e2a510.glb"
  },
  50071: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_glass bro_default.fc3f69fac528331ca24e.png"
  },
  50080: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Glass Gremlin_Atlas.e22dbc21c33ea76e178c.png"
  },
  48834: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Glass Gremlin_Model.880227f604677d4abba9.glb"
  },
  48836: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Glass Gremlin_Reconstructed.4371333950829717aded.glb"
  },
  50082: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_glass gremlin_default.e22dbc21c33ea76e178c.png"
  },
  50091: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gold Goofy Golem_Atlas.15f38107836cebc75f69.png"
  },
  50100: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_gold goofy golem_default.4dabfa0399071406e2a2.png"
  },
  50108: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_gold goofy golem_flaking.eee4a22f79e9daa46d2a.png"
  },
  50117: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_gold goofy golem_patchy.746312a9826e176eb60e.png"
  },
  50119: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_gold goofy golem_shedding.648f3630984058f9c50e.png"
  },
  50126: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/4_gold goofy golem_bare.70636c8a87acccd75213.png"
  },
  50129: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/5_gold goofy golem_stone.5c03eb9f31dbbcd01b9b.png"
  },
  50136: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gold Guardian_Atlas.838ff51de0dd81a5f1ef.png"
  },
  48838: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gold Guardian_Model.890ecfcf2fc8d402086c.glb"
  },
  48846: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gold Guardian_Reconstructed.5bb360f7978bb121bb05.glb"
  },
  50139: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_gold guardian_default.838ff51de0dd81a5f1ef.png"
  },
  50146: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gold Watermelon Stag_Armour.972be4eb24f55108c5e8.png"
  },
  50151: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gold Watermelon Stag_Atlas.d97b04a85f87e7e507a4.png"
  },
  50157: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_gold watermelon stag_default.d97b04a85f87e7e507a4.png"
  },
  50166: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/GorillaSaddle_Atlas.b80dc520cd3f21340853.png"
  },
  50174: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gorilla_Atlas.8180581c438425b957c7.png"
  },
  48854: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gorilla_Model.da3aa249b0fcc54c7659.glb"
  },
  50183: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_gorilla_default.8180581c438425b957c7.png"
  },
  50192: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/HorseSaddle_Atlas.28811fb81cc9c552df26.png"
  },
  50194: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Horse_Atlas.35d93b681a8f7834e697.png"
  },
  48862: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Horse_Model.800a7268d235df849b7e.glb"
  },
  50203: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_horse_default.da58b615663faac34f1d.png"
  },
  50208: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_horse_black.4dbfd341ba74e805cd0e.png"
  },
  50217: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_horse_brown.ad46016bb913f83d93b3.png"
  },
  50223: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_horse_cream.d324148443d0eabfaf65.png"
  },
  50229: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Golem_Atlas.f15813c3f4b357c1c3ad.png"
  },
  50237: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_iron golem_default.f15813c3f4b357c1c3ad.png"
  },
  50242: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Goofy Golem_Atlas.1a48754dc0b64a8b7b05.png"
  },
  48868: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Goofy Golem_Model.9bb7fcaceb73b4a3b23d.glb"
  },
  50250: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_iron goofy golem_default.0c95620234f27798cfe9.png"
  },
  50252: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_iron goofy golem_flaking.73f858cdb6d36fa13320.png"
  },
  50256: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_iron goofy golem_patchy.f0d3039d44a0b2b2f59e.png"
  },
  50264: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_iron goofy golem_shedding.25ee174e06680e7280d1.png"
  },
  50268: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/4_iron goofy golem_bare.44ae0955ff00562ecdf6.png"
  },
  50272: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/5_iron goofy golem_stone.25c52e79c4d759bf9f8c.png"
  },
  50279: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Guardian_Atlas.d6a6fbc0fa3210a990c1.png"
  },
  48874: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Guardian_Model.3b40c1ebbed8219774c1.glb"
  },
  48883: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Guardian_Reconstructed.b1254529f4c32dcdcf1f.glb"
  },
  50285: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_iron guardian_default.d6a6fbc0fa3210a990c1.png"
  },
  50288: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lil Knight_Atlas.cc0d9a1740f90db8827b.png"
  },
  48886: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lil Knight_Model.ed4a69ab8ec5e3c1111a.glb"
  },
  48891: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lil Knight_Reconstructed.f2857d2d6008814e75ef.glb"
  },
  50294: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_lil knight_default.cc0d9a1740f90db8827b.png"
  },
  50299: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lord Vulcan_Atlas.7cce3638220330c1d017.png"
  },
  48899: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lord Vulcan_Model.df0082926bbac281e4aa.glb"
  },
  48902: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lord Vulcan_Reconstructed.277b77204fcb3af7d078.glb"
  },
  50308: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_lord vulcan_default.7cce3638220330c1d017.png"
  },
  50315: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Magma Golem_Atlas.c048f8347bba1eff276d.png"
  },
  50322: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_magma golem_default.c048f8347bba1eff276d.png"
  },
  50324: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Magma Toad_Atlas.a8b9db6b01f4542e1467.png"
  },
  48905: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Magma Toad_Model.26aea2fe0368bdbd9799.glb"
  },
  50326: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_magma toad_default.a8b9db6b01f4542e1467.png"
  },
  50329: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Moonstone Goofy Golem_Atlas.4caa2a72116784d73adb.png"
  },
  50335: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_moonstone goofy golem_default.b58fbd04c36c1bfc9720.png"
  },
  50339: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_moonstone goofy golem_flaking.e3cb7373d477e5b8aaa6.png"
  },
  50348: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_moonstone goofy golem_patchy.be6e50c29d06462f66cd.png"
  },
  50351: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_moonstone goofy golem_shedding.8ac0d58b2f3f0c7eca1b.png"
  },
  50353: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/4_moonstone goofy golem_bare.7b70a71811495f107613.png"
  },
  50356: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/5_moonstone goofy golem_stone.fb472f3c494b13ee5178.png"
  },
  50360: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Moonstone Guardian_Atlas.5fe5c9f714e9d9b65847.png"
  },
  48914: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Moonstone Guardian_Model.3b40c1ebbed8219774c1.glb"
  },
  48921: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Moonstone Guardian_Reconstructed.b1254529f4c32dcdcf1f.glb"
  },
  50365: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_moonstone guardian_default.5fe5c9f714e9d9b65847.png"
  },
  50373: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mummy_Atlas.45b5369d53fdb99bed26.png"
  },
  48929: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mummy_Model.729c1fe6a9048e506b28.glb"
  },
  48932: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mummy_Reconstructed.b748762209f6006c725f.glb"
  },
  50376: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_mummy_default.45b5369d53fdb99bed26.png"
  },
  50379: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pig_Atlas.74d3b179a1bc6a57f8bc.png"
  },
  48935: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pig_Model.03480eac04a4a2032b5c.glb"
  },
  50382: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_pig_default.bc1d32464daad4bbd8c6.png"
  },
  50390: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Player_Atlas.1092eb799cff7898581b.png"
  },
  48939: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Player_Model.bb7f1ee7ba77b02fe679.glb"
  },
  48943: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Player_Reconstructed.07d70a3638a6a60b6366.glb"
  },
  48951: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/astro_set_1_attachable.78341f798e633aa45549.glb"
  },
  50398: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/astro_set_1_attachable.c29f3253de97a5d410e6.png"
  },
  48958: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/astro_set_2_attachable.3a979bf4041d19b089e7.glb"
  },
  50401: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/astro_set_2_attachable.33f79a0dadad296b3a8d.png"
  },
  48964: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/astro_set_3_attachable.6e0329f461f116909034.glb"
  },
  50409: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/astro_set_3_attachable.e971da0681c2efb5a036.png"
  },
  48966: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/astro_set_4_attachable.258dfe55851d58c8fcf0.glb"
  },
  50412: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/astro_set_4_attachable.faaa391af980dff2f0c1.png"
  },
  48975: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/beaver_lumberjack.63d398cb151a061dc9df.glb"
  },
  50420: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/beaver_lumberjack.0b50b931c29405d9f653.png"
  },
  48980: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_1_attachable.514c4c6c0c568d71148b.glb"
  },
  50424: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_1_attachable.42914edf1e5e83bf4830.png"
  },
  48982: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_2_attachable.2220cbd9d4e12212e914.glb"
  },
  50431: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_2_attachable.8d0a8c8e021cd1819d10.png"
  },
  48985: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_3_attachable.4cefade6b991f3dbbd0e.glb"
  },
  50438: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_3_attachable_blue.b57902234fc8bace8bdf.png"
  },
  50440: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_3_attachable_green.01fc83380655c9a144f0.png"
  },
  50443: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_3_attachable_red.b3479efa71463dc4ea9e.png"
  },
  48988: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_4_attachable.cfafca84b52f39dc5332.glb"
  },
  50447: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bee_set_4_attachable.1964af9414b984f51d0c.png"
  },
  48995: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bubbles_attachables.7e4b677fd721f22fe34c.glb"
  },
  50456: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bubbles_attachables.a97e22737dcfa3a09569.png"
  },
  49001: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bubbles_eyes.d9b91501bf4afc8213fd.glb"
  },
  49003: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bubbles_leg.63a003c52d3c1d7d5f0a.glb"
  },
  50464: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bubbles_leg.966441825b37e2372172.png"
  },
  49009: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bubbles_tail.c19749b3cc8625f96b50.glb"
  },
  50470: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bubbles_tail.d88b820fb7314ffaf0f8.png"
  },
  50477: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_cow_cream.93a3a63c37c297f2bc91.png"
  },
  50485: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_cow_normal.25284b2ee8a034f2207f.png"
  },
  50487: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_creator_level1.4f2f4d6e566890226158.png"
  },
  50489: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_creator_level2.d2f2f0fe19ce7129d8f2.png"
  },
  50493: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_creator_level3.b45b0cbe3153579501ee.png"
  },
  50500: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_gift.a324bec1c28f66e78e60.png"
  },
  50508: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_none.1feb6c810316e0bbf6f7.png"
  },
  50511: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_pig.fa3ba0599d1283fabcf5.png"
  },
  50517: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_sheep.ab31bf50b51b156fa9b9.png"
  },
  50526: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_super.5e15d30dd75205e380c5.png"
  },
  50533: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_super_inverted.1e048a212b55b4714c30.png"
  },
  50541: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_youtuber.38ac1d5daab9704990be.png"
  },
  49018: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cape_cuboid_18_12.a21468079980c1c366dc.glb"
  },
  49024: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chef_attachables.b8355e8da34089d9a4ee.glb"
  },
  50548: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chef_attachables.e3933ee0a7facb63f8fc.png"
  },
  49028: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cherry_attachables.00f51023303600a4ebc0.glb"
  },
  50554: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cherry_attachables.320c249144dcd671770e.png"
  },
  49031: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cherry_belt_buckle.3992c9343e6107f250dc.glb"
  },
  49034: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cherry_ponytail.0a1c0728871d007ade0a.glb"
  },
  50560: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cherry_ponytail.ff57c4b0f3427b26d80a.png"
  },
  49040: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/christmas_elf_attachable.74eea96046b969a021c4.glb"
  },
  50565: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/christmas_elf_attachable.124a5894014f4719749c.png"
  },
  49043: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/christmas_snowman_attachable.8cc143a42a82cf309035.glb"
  },
  50572: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/christmas_snowman_attachable.101d7f64a25cc9f457d2.png"
  },
  49050: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_blue_hair.fd9f446dd191be8421a1.glb"
  },
  50579: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_blue_hair.ac564bea50bbc19fbebc.png"
  },
  49055: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_braided_hair.5a099561e41c020156e6.glb"
  },
  50584: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_braided_hair.0cdf6e99e7d313900600.png"
  },
  49061: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_child.6a2eabe0e42a60b60f5d.glb"
  },
  50592: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_child.dd7bd7d791417c7cd76c.png"
  },
  49069: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_forked_beard.8b1921850ee39af61714.glb"
  },
  50594: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_forked_beard.e97aa85a569956654b66.png"
  },
  49071: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_ginger_beard.5281703e8404e83277a1.glb"
  },
  50601: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_ginger_beard.b381303da9453a64b9de.png"
  },
  49079: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_grey_beard.9a405ffacf45697cd862.glb"
  },
  50609: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_grey_beard.d478545c0ac1733f45ac.png"
  },
  49084: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_hair_buns.0689c8a36757fb228d12.glb"
  },
  50616: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_hair_buns.99cf87cba931cf1c82e1.png"
  },
  49093: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_purple_beard.3706e283af7db90ec6dd.glb"
  },
  50620: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_purple_beard.793d3f821147dab24317.png"
  },
  49096: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_red_hair.a600a969ac7275b21114.glb"
  },
  50625: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_red_hair.d0ba03ae7bdf8067f0ed.png"
  },
  49105: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_short_beard.46c3074282aeda011332.glb"
  },
  50629: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dwarf_short_beard.d488c7bf3b0d3640e5a5.png"
  },
  49107: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/edgar_attachables.63a003c52d3c1d7d5f0a.glb"
  },
  50632: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/edgar_attachables.b912736e8776880a9bd9.png"
  },
  49115: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/farmer_gill_attachable.6f8f6fee935f2f1397c6.glb"
  },
  50634: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/farmer_gill_attachable.4d1c24944e6418389add.png"
  },
  49120: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/farmer_head.75ea18bc1214e93645c3.glb"
  },
  50639: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/farmer_head.6cc73aa5e23195da2780.png"
  },
  49124: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/fire_mage_attachable.c5706ee8194a4de2efdf.glb"
  },
  50646: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/fire_mage_attachable.c00bd47444c227739ada.png"
  },
  49129: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/forge_mother.7e1cc3526d433035776b.glb"
  },
  50648: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/forge_mother.842e0c3edd3f5f257414.png"
  },
  49131: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_bear_attachables.50b7278495072d2c245d.glb"
  },
  50653: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_bear_attachables.3ca7884565064815c2bb.png"
  },
  49139: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_kitsune_attachables.847157f035133db17a1a.glb"
  },
  50661: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_kitsune_attachables.eba8ecfd7043542e1744.png"
  },
  49144: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_kitsune_tail_single.85d3306a434950bb006b.glb"
  },
  50663: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_kitsune_tail_single.0b693238b2692cc310bd.png"
  },
  49151: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_kitsune_tails.14aeed9d125a590c1a25.glb"
  },
  50666: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_kitsune_tails.0b693238b2692cc310bd.png"
  },
  49154: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_shark_attachables.2b157eca44071435383e.glb"
  },
  50669: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_shark_attachables.38a034c7b2272f567be5.png"
  },
  49161: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_shark_tail.d372f49e043f6af45054.glb"
  },
  50676: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_shark_tail.8043a8453f2f335b9e4b.png"
  },
  49167: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_wolfKnight_attachables.8d9daffa29a040617400.glb"
  },
  50685: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_wolfKnight_attachables.d7a6bfdf2305382b68e0.png"
  },
  49170: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_wolfKnight_tail.dea2e82825caa00b4612.glb"
  },
  50690: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/furry_wolfKnight_tail.c5f386355cfc18a16ec6.png"
  },
  49178: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/general_attachable.b185778b184ac5479a66.glb"
  },
  50699: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/general_attachable.76d5533363f2f0d2d1fe.png"
  },
  49185: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/gift_bot_attachable.7658403c68c1412c7a1e.glb"
  },
  50705: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/gift_bot_attachable.993799af7c930a122b2d.png"
  },
  49192: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/gift_bot_present_bottom.c2006c8af5f5b26b7f1c.glb"
  },
  49195: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/goblin_goggles.d9336ff2e39a9a10e8a5.glb"
  },
  50712: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/goblin_goggles.d3b588fdb35828bf3c36.png"
  },
  49197: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/goblin_mad_scientist.818218843d6c7d315844.glb"
  },
  50716: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/goblin_mad_scientist.db8bc56b97c1030308b5.png"
  },
  49201: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/highSociety_set_1_attachable.3acfb1686e7c942c54fd.glb"
  },
  50725: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/highSociety_set_1_attachable.dfa0d411fd84a3a30db8.png"
  },
  49209: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/highSociety_set_2_attachable.a373bb70fbc3208ad6ae.glb"
  },
  50734: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/highSociety_set_2_attachable.60571c438fa2ce4d7148.png"
  },
  49218: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/highSociety_set_3_attachable.0bc87b6e633ef3c05d01.glb"
  },
  50743: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/highSociety_set_3_attachable.e33e3ed55f37517a00cd.png"
  },
  49223: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/highSociety_set_4_attachable.83a2c425f6af7ab40482.glb"
  },
  50749: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/highSociety_set_4_attachable.8e013771e0294e6b36ba.png"
  },
  49231: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/human_archer.4b0c4ab004d9572520ed.glb"
  },
  50755: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/human_archer.5622fa34756f0ddeb1f9.png"
  },
  49235: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/human_desert_guard.c9ce94394c5ad789a8b2.glb"
  },
  50764: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/human_desert_guard.259b2a31cd3d5d1def25.png"
  },
  49244: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/human_sentry.fd88756ed28102c038be.glb"
  },
  50768: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/human_sentry.702ac5cab41564ab3731.png"
  },
  49253: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/ice_wings_attachable.ac1d49437b2b0e11285d.glb"
  },
  50772: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/ice_wings_attachable.fbf4aa9c26135e18fb05.png"
  },
  49262: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/infernal_attachables.bb0969dc27eafb014af0.glb"
  },
  50778: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/infernal_attachables.54f7cd005c69afd4e55a.png"
  },
  49265: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/infernal_head_orb.7674c6436ba110d6184f.glb"
  },
  49267: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/infernal_wings.9d37328ecddd5b307d35.glb"
  },
  50783: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/infernal_wings.507746c9fefb97552004.png"
  },
  49271: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jackal_priest.ea22761085c155dcfe9f.glb"
  },
  50788: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jackal_priest.48e88aa29dff4d501a0e.png"
  },
  49280: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jetpack_attachable.c63c098a3263d0b50836.glb"
  },
  50797: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jetpack_attachable.6d2bbf43846155c5bb2e.png"
  },
  49289: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_1_attachable.aa3f21afc7c2e58d3676.glb"
  },
  50799: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_1_attachable_blue.2f686b41d85c4d6bce33.png"
  },
  50803: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_1_attachable_green.031f784da6ee987953ec.png"
  },
  50809: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_1_attachable_purple.3f3a83dbf8e636cfcb60.png"
  },
  50815: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_1_attachable_red.db6c293bd5850be96067.png"
  },
  50819: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_1_attachable_yellow.974529f01d0df1037343.png"
  },
  49292: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_2_attachable.81bafc352f05efd848aa.glb"
  },
  50825: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_2_attachable_blue.0dbd4893b4968b5c9c31.png"
  },
  50831: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_2_attachable_purple.3863d87764c18546382d.png"
  },
  50840: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_2_attachable_red.c7bddc3b4f6e52aa53a7.png"
  },
  49294: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_3_attachable.abab8dbc61e4e02547a7.glb"
  },
  50843: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_3_attachable_green.0f0b15840a127c4a441a.png"
  },
  50845: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_3_attachable_pink.5ba032639c97df45bca6.png"
  },
  50851: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_3_attachable_purple.2a71c7e895959106b552.png"
  },
  50854: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_3_attachable_red.9d5625925242d63571e8.png"
  },
  49302: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_4_attachable.00ab26ba7e63679b7aba.glb"
  },
  50863: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_4_attachable_blue.66da560b557ef43ab0be.png"
  },
  50868: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_4_attachable_hair.7cd5ce85899b8268578f.png"
  },
  50877: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_4_attachable_purple.08396e2fc257eb15c043.png"
  },
  50879: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/medieval_set_4_attachable_red.670d03766266c09f7ff6.png"
  },
  49306: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mining_helmet_attachable.5283fabd3acf0964e523.glb"
  },
  50887: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mining_helmet_attachable.c576b351721412f3474c.png"
  },
  49313: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/minotaur.8c8438fcfb2743e11a08.glb"
  },
  50895: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/minotaur.18e2b4005cf1249ddbc3.png"
  },
  49319: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/minotaur_elder.671a60a9234634a7317e.glb"
  },
  50900: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/minotaur_elder.73650a0bb7b29e737a18.png"
  },
  49327: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/minotaur_warrior.cb1266377a03a4840597.glb"
  },
  50904: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/minotaur_warrior.aa846fef1b1cff809fe1.png"
  },
  49329: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/monster_hunter_lorenzo_attachable.cbf89dcf0e32fef44b96.glb"
  },
  50911: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/monster_hunter_lorenzo_attachable.4a32273f11ece003053c.png"
  },
  50918: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/nova_jetpack_attachable.b4fe324d9f350a47b6b7.png"
  },
  49336: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/npc_pig_head.0610232aa4cf2be9a3a0.glb"
  },
  50925: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/npc_pig_head.0cff7e148233d053b838.png"
  },
  49343: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/nutcracker_attachable.0dbc60568a1f9cca0eb8.glb"
  },
  50929: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/nutcracker_attachable.dba8f365f4692c44124f.png"
  },
  49347: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/nutcracker_jaw.ecfaee65c3f9f541392c.glb"
  },
  50932: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/nutcracker_jaw.dba8f365f4692c44124f.png"
  },
  49349: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/nutcracker_key.77e16ac7ef87dbd3663a.glb"
  },
  50937: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/nutcracker_key.dba8f365f4692c44124f.png"
  },
  49351: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/painter_spencer_attachable.efbda3faf20332fbf4d8.glb"
  },
  50946: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/painter_spencer_attachable.2b1b0e6121f1f1df8b25.png"
  },
  49359: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pet_brown_reindeer.0760cf65d0b9ccb8555f.glb"
  },
  50949: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pet_brown_reindeer.0ea6098d080df85cb1ff.png"
  },
  49366: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pet_reindeer.b534e90d40b20f7ad509.glb"
  },
  50958: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pet_reindeer.5763b68cde3849a52dcf.png"
  },
  49372: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pig_napoleon.a6b4adfd05805e823ef0.glb"
  },
  50967: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pig_napoleon.18fd7f3c75ed02707613.png"
  },
  49375: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pig_worker_attachable.c8ae9d921fa6347772a4.glb"
  },
  50975: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pig_worker_attachable.7df668bc96c60eec5b4e.png"
  },
  49379: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/piggy_banker_head.1a75c8ee13d7032928b2.glb"
  },
  50979: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/piggy_banker_head.0a378752a2a5a3c9e04b.png"
  },
  49383: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/portal_mage_hat.3855796919cb609ddf0b.glb"
  },
  50986: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/portal_mage_hat.53dcc9e4427e3eaeb19b.png"
  },
  49387: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rabbit_aristocrat_attachable.fb6aed0a5af2fe257cd9.glb"
  },
  50992: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rabbit_aristocrat_attachable.f96f72d6b1bbfaf34e34.png"
  },
  49395: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rin_attachables.ddbb9f1d77246900dda8.glb"
  },
  50996: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rin_attachables.3f59ef8e536a8941d983.png"
  },
  49399: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/skis_attachable.9fa79eb77859e5c6c964.glb"
  },
  51003: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/skis_attachable.94d264fc21f99592ef6e.png"
  },
  49402: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/smuglyn_attachable.e262dbcc08060d3b2c33.glb"
  },
  51009: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/smuglyn_attachable.9166c7e98a46701c6470.png"
  },
  49411: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/snorkleson_attachables.1403fd51f39d3627fd8d.glb"
  },
  51012: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/snorkleson_attachables.52a5100941565238348f.png"
  },
  49420: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spring_set_1_attachable.563d97e410ea82f4c112.glb"
  },
  51019: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spring_set_1_attachable.d1a2a2e0867a2cb5bef1.png"
  },
  49428: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spring_set_2_attachable.6f01050e2c701822d053.glb"
  },
  51026: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spring_set_2_attachable.784bc9f5727b2d686616.png"
  },
  49433: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spring_set_3_attachable.86595682889819e71210.glb"
  },
  51034: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spring_set_3_attachable.fc8f7ebe2626ce95666c.png"
  },
  49436: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spring_set_4_attachable.aa7a505582ef6b2b33d2.glb"
  },
  51042: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spring_set_4_attachable.08d09b530492583fcf13.png"
  },
  49438: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tentacle_boy.b4589071fbc6f8aab4eb.glb"
  },
  51049: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tentacle_boy.4f30c4250607088747ac.png"
  },
  51051: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tentacle_girl_attachable.10eab4d20aa51073ed13.png"
  },
  49442: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tentacle_guy_attachable.cf561919acf1ae0553f4.glb"
  },
  51053: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tentacle_guy_attachable.d3444f70728d2dda507c.png"
  },
  49445: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tentacle_guy_fisherman_attachable.6f7e98da21b6d9d0245a.glb"
  },
  51062: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tentacle_guy_fisherman_attachable.69e2448895829cd14f97.png"
  },
  49451: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/trader_cowl_black.6702003ee060b8868f70.glb"
  },
  51069: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/trader_cowl_black.3e78c867952de1006a5b.png"
  },
  49455: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/trader_cowl_blue.6702003ee060b8868f70.glb"
  },
  51076: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/trader_cowl_blue.69970616d9125960a099.png"
  },
  49463: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/ugly_sweater_attachable.4da19190c51a0e997ab3.glb"
  },
  51084: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/ugly_sweater_attachable.33201f3366e8865e26bd.png"
  },
  49468: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wolf_in_suit_attachable.d386060693b354bdd3b8.glb"
  },
  51093: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wolf_in_suit_attachable.2beb931b01fad9bc4d46.png"
  },
  49473: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wolf_security.f95b7d48013fce4ce4bb.glb"
  },
  51102: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wolf_security.92c9f8ca8df9751651a3.png"
  },
  49480: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/y2k_set_1_attachable.073970fbf20cd9987fc4.glb"
  },
  51104: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/y2k_set_1_attachable.eea4ad48a4d5488d6026.png"
  },
  49484: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/y2k_set_2_attachable.0536e69a8660a02c94ff.glb"
  },
  51106: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/y2k_set_2_attachable.94d8e252b4b30a4151aa.png"
  },
  49490: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/y2k_set_3_attachable.236138c35b60e4b812cb.glb"
  },
  51108: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/y2k_set_3_attachable.353bece2880f7f95a98f.png"
  },
  49497: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/y2k_set_4_attachable.cc27f0b8ec42e78e6904.glb"
  },
  51111: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/y2k_set_4_attachable.d0670370061907b3c750.png"
  },
  49501: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/yeti_attachables.927be348a46de441599f.glb"
  },
  51120: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/yeti_attachables.cbf03533434f191d9178.png"
  },
  51124: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Scorpion_Atlas.4c63a55d5b226699b7b5.png"
  },
  49503: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Scorpion_Model.43a1eaa7700978fc716c.glb"
  },
  51127: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_scorpion_default.4c63a55d5b226699b7b5.png"
  },
  51133: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/SheepWool_Atlas.8c6ed48cd20ae438ce99.png"
  },
  51139: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Sheep_Atlas.edd4d6275fdd07baaf45.png"
  },
  49509: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Sheep_Model.ae826edb0fe7f7f6a082.glb"
  },
  51143: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_sheep_default.55e2f064ebce05fea3f6.png"
  },
  51145: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/10_sheep_gray.55e2f064ebce05fea3f6.png"
  },
  51147: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/11_sheep_green.55e2f064ebce05fea3f6.png"
  },
  51156: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/12_sheep_lightBlue.55e2f064ebce05fea3f6.png"
  },
  51158: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/13_sheep_lightGray.55e2f064ebce05fea3f6.png"
  },
  51162: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/14_sheep_lime.55e2f064ebce05fea3f6.png"
  },
  51166: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/15_sheep_magenta.55e2f064ebce05fea3f6.png"
  },
  51173: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_sheep_black.55e2f064ebce05fea3f6.png"
  },
  51175: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_sheep_red.55e2f064ebce05fea3f6.png"
  },
  51178: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_sheep_orange.55e2f064ebce05fea3f6.png"
  },
  51184: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/4_sheep_pink.55e2f064ebce05fea3f6.png"
  },
  51191: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/5_sheep_purple.55e2f064ebce05fea3f6.png"
  },
  51195: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/6_sheep_yellow.55e2f064ebce05fea3f6.png"
  },
  51202: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/7_sheep_blue.55e2f064ebce05fea3f6.png"
  },
  51208: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/8_sheep_brown.55e2f064ebce05fea3f6.png"
  },
  51214: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/9_sheep_cyan.55e2f064ebce05fea3f6.png"
  },
  51216: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Skeleton_Atlas.425e67b7d72b1af0b8c2.png"
  },
  49516: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Skeleton_Model.59355cb21c8481c2ca2c.glb"
  },
  49519: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Skeleton_Reconstructed.e7c175b2a6a01b86f26c.glb"
  },
  51224: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_skeleton_default.425e67b7d72b1af0b8c2.png"
  },
  51232: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Slime_Atlas.1263540ecee2dfa618c5.png"
  },
  49521: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Slime_Model.0fe0e3af703604cb8247.glb"
  },
  51241: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_slime_default.1263540ecee2dfa618c5.png"
  },
  51249: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spirit BearSaddle_Atlas.9b845651cecb41503d7e.png"
  },
  51257: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spirit Bear_Atlas.07a86cb5b2942e5f3573.png"
  },
  51263: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_spirit bear_default.07a86cb5b2942e5f3573.png"
  },
  51271: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spirit Golem_Atlas.9bb2443ec5562080032b.png"
  },
  51276: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_spirit golem_default.9bb2443ec5562080032b.png"
  },
  51278: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spirit GorillaSaddle_Atlas.24a33c7283188d22e2f6.png"
  },
  51281: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spirit Gorilla_Atlas.b8b61b0b14bb5661336e.png"
  },
  51286: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_spirit gorilla_default.b8b61b0b14bb5661336e.png"
  },
  51293: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spirit StagSaddle_Atlas.3038083905dd48c74892.png"
  },
  51301: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spirit Stag_Atlas.9207e762c70637613953.png"
  },
  51310: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_spirit stag_default.9207e762c70637613953.png"
  },
  51317: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spirit WolfCollar_Atlas.d1746d86d2b0f115c2fd.png"
  },
  51319: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spirit Wolf_Atlas.9b08acbc57bcdda346ef.png"
  },
  51325: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_spirit wolf_default.9b08acbc57bcdda346ef.png"
  },
  51333: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/StagSaddle_Atlas.017d11ce01411f24a65e.png"
  },
  51338: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Stag_Atlas.25863e9a084dc2398678.png"
  },
  49524: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Stag_Model.8b1a04b971769798551e.glb"
  },
  51341: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_stag_default.25863e9a084dc2398678.png"
  },
  51350: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Stalker_Atlas.765a6f6d815e489d379a.png"
  },
  49531: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Stalker_Model.62252db592e9a1194275.glb"
  },
  51353: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_stalker_default.05870a7ada9d85be2859.png"
  },
  51355: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_stalker_crimson.ed56375cd712c11086f1.png"
  },
  51364: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_stalker_frost.bc39d3a735616704ab47.png"
  },
  51372: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_stalker_void.bea5f5c673051ba9b5f4.png"
  },
  51379: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Tiki Terror_Atlas.3cd5e376c5c117c4c83f.png"
  },
  49535: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Tiki Terror_Model.795d7c9d776f3038e383.glb"
  },
  49542: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Tiki Terror_Reconstructed.66f98f4bfd2fd9d5dfe0.glb"
  },
  51385: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_tiki terror_default.649d191e0a0af31ed4b3.png"
  },
  51387: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_tiki terror_titan.7f0be3102d2022e79d71.png"
  },
  51394: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_tiki terror_tormentor.0bd9c18bb8f000b60ac1.png"
  },
  51398: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_tiki terror_tyrant.ea975b5358da4f2dceaf.png"
  },
  51404: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Vulcanite_Atlas.8993f0c3dbd8a3b2db83.png"
  },
  49547: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Vulcanite_Model.8659034f30a8675dca54.glb"
  },
  49549: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Vulcanite_Reconstructed.fd4e0dbf75086bfa07c4.glb"
  },
  51412: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_vulcanite_default.8993f0c3dbd8a3b2db83.png"
  },
  51415: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/WildcatCollar_Atlas.caaf5d479a9b064f25ca.png"
  },
  51417: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Wildcat_Atlas.730e684f03c8ec6b6ca7.png"
  },
  49554: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Wildcat_Model.882887d7f1b81b755c8f.glb"
  },
  51424: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_wildcat_default.33894faabdf46ff9bd5e.png"
  },
  51431: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_wildcat_tabby.b8193faccc684618151c.png"
  },
  51439: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_wildcat_grey.bb2c555308bee757148e.png"
  },
  51442: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_wildcat_black.0a1d2b751451edbf520c.png"
  },
  51451: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/4_wildcat_calico.71da5e696f853739c2b8.png"
  },
  51458: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/5_wildcat_siamese.3442e45665115fb259a9.png"
  },
  51462: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/6_wildcat_leopard.a1b394639e3a31f471e8.png"
  },
  51471: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/WolfCollar_Atlas.d66ee93a67f33ef102cc.png"
  },
  51479: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Wolf_Atlas.b14e1ea41fa8fcaccc6d.png"
  },
  49560: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Wolf_Model.e8ce1bb8ca6dee8c4281.glb"
  },
  51487: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_wolf_default.4b7fd478b8456d6188dc.png"
  },
  51489: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/1_wolf_white.6ddd98fa6fef429b09fc.png"
  },
  51497: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_wolf_brown.8250048308eebf9ff5e3.png"
  },
  51499: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/3_wolf_grey.f7443ecfa81204e0435e.png"
  },
  51507: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/4_wolf_spectral.ed551985dc573c47da7b.png"
  },
  51514: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Zombie_Atlas.0d12d7cf7b286942fb57.png"
  },
  49565: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Zombie_Model.729c1fe6a9048e506b28.glb"
  },
  49573: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Zombie_Reconstructed.b748762209f6006c725f.glb"
  },
  51523: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/0_zombie_default.0d12d7cf7b286942fb57.png"
  },
  44088: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/2_block.ed68e72819b31a973068.glb"
  },
  44092: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/67.e191f0fe25ea3300eab7.glb"
  },
  44096: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Artisan Bench.b42baf109b0e8ceebe35.glb"
  },
  44103: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Aspen Door Hinge Right.680c49686500bf703cbb.glb"
  },
  44111: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Aspen Door.70ff2e635fa7e6d074e7.glb"
  },
  44117: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Aspen Item Pedestal.d106ce98250ed7ec636c.glb"
  },
  44121: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Aspen Ladder.c46a3ef9dff3ff338c6b.glb"
  },
  44123: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Aspen Trapdoor.be2f0606fc8b154395bf.glb"
  },
  44127: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Black Banner.c6b29cdd2a2ef7368215.glb"
  },
  44131: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Black Bed.cea41e80f8f80d1deaac.glb"
  },
  44140: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Black Directional Arrow.335ec331ba4de1ed0c03.glb"
  },
  44149: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Black Strongbed.d812d56747ded12fa76c.glb"
  },
  44151: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Blue Banner.ed6d85442bc3bb4697dd.glb"
  },
  44155: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Blue Bed.6134692fe5a906ee225e.glb"
  },
  44162: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Blue Directional Arrow.2789b2fbd37ed6d0a81e.glb"
  },
  44166: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Blue Present.0ab0dc33115fb1e54e62.glb"
  },
  44168: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Blue Strongbed.ded6e860b166e9218920.glb"
  },
  44173: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Board.f3ca970f0aec49c2cba5.glb"
  },
  44181: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Brown Banner.2fd5a70262544120b8b5.glb"
  },
  44188: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Brown Bed.3c55240c9fe96e467e8e.glb"
  },
  44193: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Brown Directional Arrow.277c0369fab2f84fb1ee.glb"
  },
  44202: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Brown Strongbed.fac0f4616a1660180625.glb"
  },
  44210: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cedar Door Hinge Right.7f2bf5d3b37b69502d97.glb"
  },
  44214: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cedar Door.6505aa3b8d621a205c84.glb"
  },
  44221: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cedar Item Pedestal.fed6ba91b9e237779dde.glb"
  },
  44227: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cedar Ladder.91ddcfdab0b805b0ba02.glb"
  },
  44232: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cedar Trapdoor.4513c73d389bce4c7ba0.glb"
  },
  44240: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cherry Door Hinge Right.9d4bc9a4ec7396ef5bde.glb"
  },
  44245: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cherry Door.7cd622b686ab7d35adbf.glb"
  },
  44249: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cherry Item Pedestal.84093fc38b34643aecbb.glb"
  },
  44254: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cherry Ladder.09ccb69175957a415053.glb"
  },
  44263: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cherry Trapdoor.631b5b507962f538a8b3.glb"
  },
  44265: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Crimson Trapdoor.0a6dcda3d7289dd9cabb.glb"
  },
  44268: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cyan Banner.8bfb99d6f5baa4fdda91.glb"
  },
  44274: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cyan Bed.2e60dbe672ee333df908.glb"
  },
  44277: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cyan Directional Arrow.5fb3ab4f0042724cb73a.glb"
  },
  44283: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cyan Strongbed.8744cd46f22ecb13c70f.glb"
  },
  44286: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Dangling Rope.148f7603a65c417035b0.glb"
  },
  44288: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Dangling Vine.ea87fe948ec583ff997c.glb"
  },
  44297: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Diamond Enchanting Table.611328e5f2099242ee00.glb"
  },
  44303: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Diamond Trophy.1173685f24276f2cbcb9.glb"
  },
  44307: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Banner.aae5998e92c2b99664bc.glb"
  },
  44314: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Fat Brown Mushroom.40af11e61bd2c9293a6e.glb"
  },
  44320: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Fat Red Mushroom.7a9bad44b193737cfa3a.glb"
  },
  44329: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Fence.878f3952d5f962074bf3.glb"
  },
  44333: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/FenceGate.d9d93725ba92bb91055c.glb"
  },
  44342: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Furnace.63172398ee4490177f4f.glb"
  },
  44346: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gold Enchanting Table.f0131104629a776c3b8f.glb"
  },
  44351: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gold Trophy.2167e90bf848cd51f465.glb"
  },
  44359: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gray Banner.a3b81769845f5ff338fc.glb"
  },
  44362: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gray Bed.5c4f0bbdbb174f46fbef.glb"
  },
  44367: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gray Strongbed.e8eaf0af5a840e59fff1.glb"
  },
  44376: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Green Banner.90b3894d2834265ce9b2.glb"
  },
  44383: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Green Bed.d6ff26f123e6826d9985.glb"
  },
  44392: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Green Directional Arrow.9bab881fb50f75f86b3f.glb"
  },
  44395: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Green Present.0a46f580adebcc787949.glb"
  },
  44400: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Green Strongbed.f4b895ef6c5807914f4c.glb"
  },
  44408: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Grey Directional Arrow.8242f96058670e322908.glb"
  },
  44410: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Enchanting Table.3687c10d08e339113719.glb"
  },
  44416: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Ladder.8ce80384a824f6137ab2.glb"
  },
  44423: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Trapdoor.133339769c365a3aac31.glb"
  },
  44430: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Iron Trophy.0b43b0c33f93503aed8b.glb"
  },
  44437: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Jungle Door Hinge Right.e0d33cda79efb1337897.glb"
  },
  44444: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Jungle Door.f9f730419e0ef03e61f1.glb"
  },
  44447: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Jungle Item Pedestal.9e21adc04895780375b3.glb"
  },
  44450: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Jungle Ladder.f0e270ed8983b1d35713.glb"
  },
  44453: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Jungle Trapdoor.395a3b2d177a87db6746.glb"
  },
  44456: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Large Icicle.170ec1b52ee13dacb77f.glb"
  },
  44458: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Large Twin Icicle.6c08460fe301dd64fefd.glb"
  },
  44467: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Leaf Bed.7aaa214dfd2bc1183b5e.glb"
  },
  44469: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Light Blue Banner.afe7633adc51ba562c85.glb"
  },
  44478: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Light Blue Bed.6fb411e8528b423d6611.glb"
  },
  44481: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Light Blue Directional Arrow.aeae69a3682fafa6403b.glb"
  },
  44483: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Light Blue Strongbed.e417c2e163f6f87882f2.glb"
  },
  44492: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Light Gray Banner.472826728c0ea68ccd0e.glb"
  },
  44497: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Light Gray Bed.c36f53f85fa5543f5f42.glb"
  },
  44500: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Light Gray Strongbed.8b84deea32747ec1bdf4.glb"
  },
  44503: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Light Grey Directional Arrow.c6ca300b2832ea56ca5d.glb"
  },
  44505: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lime Banner.fef68f8aedcd6206b682.glb"
  },
  44513: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lime Bed.792d5c1fbfea4012b996.glb"
  },
  44518: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lime Directional Arrow.b775d1be5bf4a55a9132.glb"
  },
  44524: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lime Strongbed.385c00d698c7c35d489a.glb"
  },
  44528: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Magenta Banner.6998f2e5400e044cb27f.glb"
  },
  44535: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Magenta Bed.70b261dd12b8a0733f73.glb"
  },
  44543: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Magenta Directional Arrow.e82fbca46b89ce4f66fe.glb"
  },
  44551: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Magenta Strongbed.2633f791a179ed0b18a9.glb"
  },
  44559: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mango Door Hinge Right.17ed9ec5b9c592b86334.glb"
  },
  44568: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mango Door.f3062f346f353ba0ef10.glb"
  },
  44575: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mango Item Pedestal.b893bab2a9ebd1927955.glb"
  },
  44577: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mango Ladder.ef553e9e2a61fb119729.glb"
  },
  44579: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mango Trapdoor.da8b471e4edeb488b53c.glb"
  },
  44582: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Maple Door Hinge Right.80c28a04340f0a1429d0.glb"
  },
  44587: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Maple Door.93d1036df42b8822140c.glb"
  },
  44594: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Maple Ladder.fa63d0c1b92cec4e6088.glb"
  },
  44600: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Maple Trapdoor.ebc05cc264d1ece28b22.glb"
  },
  44607: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Medium Icicle.2f78a303591659f85308.glb"
  },
  44610: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Moonstone Trophy.039d181285ad13472e56.glb"
  },
  44619: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Nova Trophy.ee442b96a86b4412e83c.glb"
  },
  44622: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Orange Banner.ef3c97359aa22d345a39.glb"
  },
  44631: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Orange Bed.ddb5003e3b51000a875a.glb"
  },
  44633: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Orange Directional Arrow.8fc69b3ad74b874d8717.glb"
  },
  44638: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Orange Strongbed.d18b11f42561ffcd7ad9.glb"
  },
  44645: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Palm Door Hinge Right.40c1c58ac020bacc43f6.glb"
  },
  44649: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Palm Door.a1098848fbd449380e5e.glb"
  },
  44652: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Palm Item Pedestal.4697508246a8308957c1.glb"
  },
  44660: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Palm Ladder.0657b4a73700795a10ce.glb"
  },
  44665: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Palm Trapdoor.6831798533946e2535fc.glb"
  },
  44671: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pear Door Hinge Right.fb4ed7cc816a8795f4d4.glb"
  },
  44679: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pear Door.191218ca881feafb89d3.glb"
  },
  44681: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pear Item Pedestal.d9247ea4c25827f0cea5.glb"
  },
  44688: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pear Ladder.dfcf2a04eb8dd2ec99f5.glb"
  },
  44693: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pear Trapdoor.ec72b5fcb4c2aab20ae7.glb"
  },
  44697: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pine Door Hinge Right.a071ffb62270ccd30e0d.glb"
  },
  44700: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pine Door.6f1a6fd9e9968b012c75.glb"
  },
  44708: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pine Item Pedestal.6fbcfaf534cdeae3688a.glb"
  },
  44716: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pine Ladder.f0a60090079487f523bd.glb"
  },
  44723: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pine Trapdoor.99dc922c6bf48f6ec8e8.glb"
  },
  44726: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pink Banner.5a2ec2efce3d4da4d265.glb"
  },
  44735: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pink Bed.bc1dea899cec3f9ef7e7.glb"
  },
  44742: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pink Directional Arrow.016130285863cca121fe.glb"
  },
  44750: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pink Strongbed.84e997326b4cb35d1239.glb"
  },
  44757: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Plum Door Hinge Right.b85e673041717d8d46c5.glb"
  },
  44759: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Plum Door.fad96d335bfbd400b369.glb"
  },
  44763: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Plum Item Pedestal.c293a0f795323e47f5fb.glb"
  },
  44765: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Plum Ladder.9fa92307e164136268dc.glb"
  },
  44767: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Plum Trapdoor.b3b6436d875e4dd2302d.glb"
  },
  44774: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Potion Table.b9b00358d3c92be620f7.glb"
  },
  44783: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Purple Banner.805e85f24d3948fd1991.glb"
  },
  44786: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Purple Bed.a6c7179526745d16e4af.glb"
  },
  44794: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Purple Directional Arrow.e117fb18ecae2de3597d.glb"
  },
  44801: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Purple Strongbed.2792d8983d2fd7384411.glb"
  },
  44807: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Rainbow Banner.2c1ff6cfcd7cfd6a2bb8.glb"
  },
  44814: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Red Banner.b951e43bac7aceef8de2.glb"
  },
  44818: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Red Bed.f24823935c79013e547f.glb"
  },
  44824: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Red Directional Arrow.0f44b3325b02e45fe3fc.glb"
  },
  44831: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Red Present.0655906cf5a3bd40d6a0.glb"
  },
  44837: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Red Strongbed.cbed53542bda683ac7b5.glb"
  },
  44845: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Salvaging Table.b1d9daec58386ecb42cd.glb"
  },
  44852: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Showcase.0b58d3094505df7ad51a.glb"
  },
  44856: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Skull Banner.be808cb16744c7b19d81.glb"
  },
  44864: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Black Pod.f7f1caee394bbde5ba00.glb"
  },
  44871: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Blue Pod.0be6c7e63cf39dc17610.glb"
  },
  44877: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Brown Pod.db038036cedec67a309e.glb"
  },
  44886: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Cyan Pod.a925627b8d8c728f4bf9.glb"
  },
  44894: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Gray Pod.80702b6ed803b9554882.glb"
  },
  44897: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Green Pod.778b1b621f240176416b.glb"
  },
  44899: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Light Blue Pod.5c0ae28eaff9e3ad44e7.glb"
  },
  44902: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Light Gray Pod.3cc535468131e7c74b71.glb"
  },
  44906: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Lime Pod.325665695c5f9a563a71.glb"
  },
  44912: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Magenta Pod.4dc15c5426e84ada3682.glb"
  },
  44920: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Orange Pod.7f1a376b3fd22adcaa47.glb"
  },
  44922: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Pink Pod.736f862ad20ffec3b45a.glb"
  },
  44926: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Purple Pod.3d264ca7cd77e2bc85eb.glb"
  },
  44935: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Red Pod.71793138884ea7963344.glb"
  },
  44940: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Twin Icicle.90abef92d62a482d945c.glb"
  },
  44948: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small White Pod.9fe6bb3e8935c04e09ba.glb"
  },
  44950: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Small Yellow Pod.c0832601f97f70e4c4a1.glb"
  },
  44957: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spectral Door Hinge Right.edb7bb9510618ecb265b.glb"
  },
  44963: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spectral Door.961d366035c6451ed7c0.glb"
  },
  44965: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spectral Item Pedestal.d4346118ea2a5e2b1e8a.glb"
  },
  44970: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spectral Ladder.5096618d2f9b74e4671a.glb"
  },
  44976: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spectral Trapdoor.1ccb5de6df39ebce4456.glb"
  },
  44981: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spikes_Diamond.69c9ee36cf9e11b59e0b.glb"
  },
  44986: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spikes_Gold.123674bb67381cac70c6.glb"
  },
  44988: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spikes_Iron.187c23e1963747a7f83f.glb"
  },
  44993: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spikes_Kill.f4843456edbde4aa3351.glb"
  },
  44995: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spikes_Stone.40b924fee45d7d975ae3.glb"
  },
  44999: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Spikes_Wood.4afa092439b0a5a36c2c.glb"
  },
  45001: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Stone Enchanting Table.7820ac172e4883d81d77.glb"
  },
  45008: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Stone Trophy.0d09ca4b3382d078df96.glb"
  },
  45016: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Timed Spike Bomb Block.65ee988f5c874dad3ba9.glb"
  },
  45019: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Vines.6900e39cb0132a28d5c5.glb"
  },
  45027: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Warped Trapdoor.e102e0d01ea8095a508d.glb"
  },
  45031: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/White Banner.b9c75887ab4dc97c52c1.glb"
  },
  45040: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/White Bed.189eba790b17cd9e673c.glb"
  },
  45042: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/White Directional Arrow.f7f592929734a9c1aaad.glb"
  },
  45049: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/White Strongbed.64379b59673d8b8bebef.glb"
  },
  45054: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Wood Enchanting Table.adb5adb79965168536db.glb"
  },
  45058: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Wood Trophy.de9b607e6fd3921c91f4.glb"
  },
  45066: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Workbench.395da958bba12f4f5618.glb"
  },
  45070: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Yellow Banner.f040f94bd7e4052b9c51.glb"
  },
  45072: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Yellow Bed.3508f062adbd29ad9817.glb"
  },
  45074: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Yellow Directional Arrow.ea7794e6fe2d48fb1b01.glb"
  },
  45076: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Yellow Present.bd18b6c9221a7d3d4ea8.glb"
  },
  45082: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Yellow Strongbed.418bdbc6b888ac5d5d99.glb"
  },
  45088: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Aspen Door Top Hinge Right.70ba0c426b312235ff4a.glb"
  },
  45097: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Aspen Door Top.c74d85d9615d99fb551c.glb"
  },
  45101: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Black Banner Flag Hanging.cfbc798c1cbcb1a6289f.glb"
  },
  45107: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Black Banner Flag.617184cee26ec2fca017.glb"
  },
  45111: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Black Banner Hanging.c2abb55fdd1db4457eb8.glb"
  },
  45113: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Black Bed Head.a2b52b7714fa148924cd.glb"
  },
  45117: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Black Strongbed Head.ba5750836163bbd674c9.glb"
  },
  45124: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Blue Banner Flag Hanging.0f4421c98326e84824fa.glb"
  },
  45127: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Blue Banner Flag.11990eedd286db55880d.glb"
  },
  45130: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Blue Banner Hanging.5b12aec44ad18dcb3888.glb"
  },
  45132: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Blue Bed Head.563135602471615af0ad.glb"
  },
  45138: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Blue Strongbed Head.6436747247f90ad1ea09.glb"
  },
  45140: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Brown Banner Flag Hanging.56f9fb5ad4e57a1d138e.glb"
  },
  45147: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Brown Banner Flag.890530886208cca6a28f.glb"
  },
  45151: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Brown Banner Hanging.407d71e9319ba5f72b00.glb"
  },
  45158: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Brown Bed Head.d5276fc60f1f1575e431.glb"
  },
  45160: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Brown Strongbed Head.1ea396eae4848fc2e2c5.glb"
  },
  45166: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Camel Painting Bottom Left.6f52a64b36eb5166414c.glb"
  },
  45175: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Camel Painting Bottom Right.096b226ca218a069996f.glb"
  },
  45178: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Camel Painting Top Left.9d04162bef9c3ec3bc5a.glb"
  },
  45187: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Camel Painting Top Right.9bdc26b9370a7608955f.glb"
  },
  45193: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cedar Door Top Hinge Right.7f48bfec691d3e1cdd07.glb"
  },
  45195: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cedar Door Top.aebe23f6241235f16aa2.glb"
  },
  45201: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cherry Door Top Hinge Right.0e0258899df8fdf9be90.glb"
  },
  45207: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cherry Door Top.49bad79598070b9766a2.glb"
  },
  45216: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cow Painting Bottom Left.a626f2ef515025f2e2a4.glb"
  },
  45221: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cow Painting Bottom Right.7a2361d419822f12723d.glb"
  },
  45226: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cow Painting Top Left.c3d7138ccc02cec834c4.glb"
  },
  45231: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cow Painting Top Right.69402041c0ca60ac771c.glb"
  },
  45236: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cyan Banner Flag Hanging.4a639a0ba348f0a78232.glb"
  },
  45238: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cyan Banner Flag.19f84de6bfc7bd8a45c4.glb"
  },
  45241: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cyan Banner Hanging.54193b1b927f1665acc9.glb"
  },
  45247: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cyan Bed Head.28ad1dd325b0d2cecf92.glb"
  },
  45250: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Cyan Strongbed Head.a15b5458ea2f9e8e00a4.glb"
  },
  45252: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Deer Painting Bottom Left.8d93cc831d7a37716930.glb"
  },
  45254: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Deer Painting Bottom Right.60519165d7e74ae11097.glb"
  },
  45263: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Deer Painting Top Left.e5a05c00a32f81ea30b2.glb"
  },
  45270: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Deer Painting Top Right.2ef06cb82d37ed63a03f.glb"
  },
  45279: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Draugr Banner Flag Hanging.87935e06bcc4b48cd5aa.glb"
  },
  45288: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Draugr Banner Flag.224b1cf4df8f63554a45.glb"
  },
  45296: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Draugr Banner Hanging.ad5e1055164dc891b9c0.glb"
  },
  45298: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Gray Banner Flag Hanging.847faa22afc615ee0e97.glb"
  },
  45307: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Gray Banner Flag.b9c2a5aca0fc8ab973bb.glb"
  },
  45315: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Gray Banner Hanging.67c7b447ef27679fda8d.glb"
  },
  45320: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Gray Bed Head.7f5edc258147848884e8.glb"
  },
  45329: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Gray Strongbed Head.81a228cbd33289ccad24.glb"
  },
  45337: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Green Banner Flag Hanging.1da40920f91caa6789e5.glb"
  },
  45341: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Green Banner Flag.cfd668f53d76e6542ac2.glb"
  },
  45348: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Green Banner Hanging.0b48cd078ae358248499.glb"
  },
  45353: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Green Bed Head.c82673c37db9d22d951b.glb"
  },
  45362: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Green Strongbed Head.34f5c659ec5c31aea8ce.glb"
  },
  45366: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Horse Painting Bottom Left.8ba66535ce92d3e1722d.glb"
  },
  45369: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Horse Painting Bottom Right.46a3415c6aef503962bb.glb"
  },
  45371: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Horse Painting Top Left.657dc6225171243f245b.glb"
  },
  45374: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Horse Painting Top Right.9da74d016b759f190221.glb"
  },
  45377: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Jungle Door Top Hinge Right.ca1b8890c310d18c0782.glb"
  },
  45379: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Jungle Door Top.b9fefc55b59299e1a330.glb"
  },
  45381: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Blue Banner Flag Hanging.152032e60558efde629b.glb"
  },
  45385: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Blue Banner Flag.e190ccb1b5e4c66b862f.glb"
  },
  45393: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Blue Banner Hanging.964849196d922297e63e.glb"
  },
  45401: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Blue Bed Head.724e96603f186d9a8fc2.glb"
  },
  45405: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Blue Strongbed Head.7d8424c06a75a1097170.glb"
  },
  45414: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Gray Banner Flag Hanging.0517247c33b99436e963.glb"
  },
  45422: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Gray Banner Flag.718d5858ef07a4e01696.glb"
  },
  45431: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Gray Banner Hanging.0fcd7e0e3655bfa9a125.glb"
  },
  45436: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Gray Bed Head.0303bfa349abf0f2fb80.glb"
  },
  45445: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Light Gray Strongbed Head.30c6f6ad4acf56613f2f.glb"
  },
  45448: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Lime Banner Flag Hanging.4767ef5e44fe3d5d3ffb.glb"
  },
  45454: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Lime Banner Flag.97301b73e9aebe6053c1.glb"
  },
  45457: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Lime Banner Hanging.72523777b4759a9a2ccc.glb"
  },
  45463: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Lime Bed Head.dbddd24e7a4420a96f2f.glb"
  },
  45472: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Lime Strongbed Head.00146b7ed12bfa16b207.glb"
  },
  45479: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Magenta Banner Flag Hanging.a6d2d58283dc0ee74523.glb"
  },
  45488: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Magenta Banner Flag.bc1ba313a35af29be707.glb"
  },
  45491: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Magenta Banner Hanging.338bd181963fea3ff8fb.glb"
  },
  45497: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Magenta Bed Head.d31af958dc71d97814f3.glb"
  },
  45504: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Magenta Strongbed Head.cf4a8fda11b2b73dc6ed.glb"
  },
  45506: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Mango Door Top Hinge Right.bc3934b5b1b4b9e07be8.glb"
  },
  45509: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Mango Door Top.6b6a3aa1df7069e0cf13.glb"
  },
  45513: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Maple Door Top Hinge Right.ae0d61405424569e1f78.glb"
  },
  45516: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Maple Door Top.2768910296da701712b2.glb"
  },
  45521: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Orange Banner Flag Hanging.f20238c4ba1f769b83bc.glb"
  },
  45529: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Orange Banner Flag.3466e7ecc9ae8b89c079.glb"
  },
  45538: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Orange Banner Hanging.aa476158647512ccb7b7.glb"
  },
  45540: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Orange Bed Head.6de4be93f4eec519f273.glb"
  },
  45542: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Orange Strongbed Head.7ba9a51f968bba47383d.glb"
  },
  45547: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Palm Door Top Hinge Right.c018a634d498cd58d2e0.glb"
  },
  45552: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Palm Door Top.f8b7e967a96362a659a2.glb"
  },
  45556: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pear Door Top Hinge Right.3c48258eee3449e1828d.glb"
  },
  45558: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pear Door Top.3d76cb5d0c376bc4a5a3.glb"
  },
  45563: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pig Painting Bottom Left.dbc8926e0fda4af9d308.glb"
  },
  45569: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pig Painting Bottom Right.74548c1594c05212e7ab.glb"
  },
  45577: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pig Painting Top Left.43e32f7831d3e0805f92.glb"
  },
  45579: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pig Painting Top Right.870c25d54cdf1ccde6e9.glb"
  },
  45586: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pine Door Top Hinge Right.84db823e419e38dc96ff.glb"
  },
  45594: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pine Door Top.b6998b1cbb7d35537ac6.glb"
  },
  45599: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pink Banner Flag Hanging.a26b549f85c4974cef3a.glb"
  },
  45602: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pink Banner Flag.2baeb61da36bdafd9ca5.glb"
  },
  45607: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pink Banner Hanging.52732487e4388af53397.glb"
  },
  45611: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pink Bed Head.55427fffde8df81a8b45.glb"
  },
  45615: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Pink Strongbed Head.981850c2236f956bef47.glb"
  },
  45621: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Plum Door Top Hinge Right.a175ba2f62cde7f76917.glb"
  },
  45627: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Plum Door Top.e38c3f25b7d40a83880f.glb"
  },
  45632: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Purple Banner Flag Hanging.620b5130de2a5acf6acf.glb"
  },
  45641: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Purple Banner Flag.b01047e6f71e1e701bb4.glb"
  },
  45649: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Purple Banner Hanging.fc280620b91c0b9c94ba.glb"
  },
  45653: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Purple Bed Head.0f29bca0fcc5a571acb9.glb"
  },
  45660: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Purple Strongbed Head.d198c864d6d36e993f93.glb"
  },
  45666: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Radar Dish Down.7cb9726005b2526bdf4d.glb"
  },
  45671: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Radar Dish Up.d97eabdff7864c56bc2f.glb"
  },
  45678: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Rainbow Banner Flag Hanging.8812eb1ff5fa7d22ed7d.glb"
  },
  45682: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Rainbow Banner Flag.06826522d56676745046.glb"
  },
  45686: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Rainbow Banner Hanging.ba8286ad9bd08376ae37.glb"
  },
  45692: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Red Banner Flag Hanging.a22cc98245e658223042.glb"
  },
  45697: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Red Banner Flag.aa406f98ef9444264579.glb"
  },
  45699: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Red Banner Hanging.563cd16072672db73802.glb"
  },
  45705: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Red Bed Head.76958dad424fd8c7c924.glb"
  },
  45707: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Red Strongbed Head.64ffa69b9474dd76fea0.glb"
  },
  45711: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Sheep Painting Bottom Left.43af975cef0cbce06f8f.glb"
  },
  45713: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Sheep Painting Bottom Right.d307fb60c4b0f254e878.glb"
  },
  45718: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Sheep Painting Top Left.fda4cd2f8aa1abd8468c.glb"
  },
  45722: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Sheep Painting Top Right.8b3b4c019c808b4c14d5.glb"
  },
  45727: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Skull Banner Flag Hanging.a103df5c29d654ca6158.glb"
  },
  45735: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Skull Banner Flag.e963e24eca4042657917.glb"
  },
  45737: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Skull Banner Hanging.49a522ddf60661db6e4f.glb"
  },
  45745: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Black Pod Mid.03843aff015106df28cc.glb"
  },
  45747: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Black Pod Top.8cf8eb5d19d2db960536.glb"
  },
  45754: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Blue Pod Mid.757a12f8330ea7b6a38e.glb"
  },
  45762: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Blue Pod Top.6760b73896cf699f43f9.glb"
  },
  45767: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Brown Pod Mid.3d48e12552338a48939d.glb"
  },
  45772: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Brown Pod Top.ae69c03aad428bfc1dc6.glb"
  },
  45778: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Cyan Pod Mid.b5a69a479f34d956c1ef.glb"
  },
  45782: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Cyan Pod Top.1075afb3ef4c7df4a2eb.glb"
  },
  45790: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Gray Pod Mid.c4d9b17cf3bba57e36d5.glb"
  },
  45798: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Gray Pod Top.b572a539cc65c0c6fef6.glb"
  },
  45802: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Green Pod Mid.dbc00603628f2be74cc3.glb"
  },
  45809: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Green Pod Top.a78986447b371d85cf8c.glb"
  },
  45816: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Light Blue Pod Mid.6c3aea9246e6ffc31db8.glb"
  },
  45818: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Light Blue Pod Top.a892261ae5618993ba64.glb"
  },
  45824: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Light Gray Pod Mid.536b25600295a14cd2cf.glb"
  },
  45826: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Light Gray Pod Top.26e4ef46d71789406482.glb"
  },
  45830: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Lime Pod Mid.9f6098fccc660db46bcf.glb"
  },
  45836: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Lime Pod Top.ab72e3b1ba9cc548de53.glb"
  },
  45840: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Magenta Pod Mid.0b20235584f72a3e4c36.glb"
  },
  45842: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Magenta Pod Top.9e0dcff4f7ac81b70c1a.glb"
  },
  45850: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Middle Pod Mag.3a1132b1fb5a71e90cfb.glb"
  },
  45854: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Orange Pod Mid.cdb76084e06a01174933.glb"
  },
  45860: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Orange Pod Top.32d1a6f20df4042d0a51.glb"
  },
  45864: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Pink Pod Mid.bc910a35fe0eee502325.glb"
  },
  45869: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Pink Pod Top.2433e4eed13aff1b371c.glb"
  },
  45871: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Purple Pod Mid.df0d724d4ee73129a50e.glb"
  },
  45877: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Purple Pod Top.e16abd5aba6cbc5950fe.glb"
  },
  45880: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Red Pod Mid.165aacb8d7326a9ad53a.glb"
  },
  45889: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Red Pod Top.4c99667582ab9e3c35e9.glb"
  },
  45896: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small White Pod Mid.84176311551e4916216f.glb"
  },
  45902: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small White Pod Top.2210a083892d21e744cb.glb"
  },
  45904: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Yellow Pod Mid.9714689721f4cbbfb8cc.glb"
  },
  45912: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Small Yellow Pod Top.dcdab8fb3a278bf3db82.glb"
  },
  45914: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Spectral Door Top Hinge Right.60a8a71f98cb7bff1742.glb"
  },
  45922: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Spectral Door Top.bdfaca331bcc91f62b7e.glb"
  },
  45929: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_White Banner Flag Hanging.25d8007c46b4fb74a389.glb"
  },
  45936: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_White Banner Flag.d98dc6d787a484cbba6c.glb"
  },
  45945: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_White Banner Hanging.7b1a2a66bccb8529bcd7.glb"
  },
  45954: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_White Bed Head.f08faf8b0a1975e20aff.glb"
  },
  45960: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_White Strongbed Head.e6d70c8c1b67996f80a9.glb"
  },
  45962: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Wildcat Painting Bottom Left.03df3eaca977d6a1e33c.glb"
  },
  45969: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Wildcat Painting Bottom Right.75639f21610efe2eca46.glb"
  },
  45972: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Wildcat Painting Top Left.bc9b03cda4006c17302f.glb"
  },
  45980: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Wildcat Painting Top Right.621b968b75d39bfa4cf6.glb"
  },
  45985: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Wolf Painting Bottom Left.5a1a9a5adc4c42676f17.glb"
  },
  45991: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Wolf Painting Bottom Right.764338590135d60ba4a5.glb"
  },
  45998: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Wolf Painting Top Left.6bfc627b449b7dde4daf.glb"
  },
  46004: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Wolf Painting Top Right.694dca804ab3cf5b64d8.glb"
  },
  46008: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Yellow Banner Flag Hanging.e4908078e51d3fa60832.glb"
  },
  46011: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Yellow Banner Flag.65d24d652d7e2574270f.glb"
  },
  46013: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Yellow Banner Hanging.f26b387b23ccf8533050.glb"
  },
  46020: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Yellow Bed Head.4552feeb5d0871e044d9.glb"
  },
  46024: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/_Yellow Strongbed Head.3949850260f428146b7f.glb"
  },
  46033: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_body.25e8dd3d58c1992c9e03.glb"
  },
  46041: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_drill_back.22bdc56b5f4dd481c732.glb"
  },
  46048: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_drill_front.ef9fc3de8896d485d0ac.glb"
  },
  46051: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_foot_back.210a50f0d9a2a33b886d.glb"
  },
  46057: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_foot_front.a29e1ea1f289a2525883.glb"
  },
  46061: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_lunite_body.2b6a4c376368a207921d.glb"
  },
  46066: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_lunite_drill_back.a1d0e139c3830b6116bc.glb"
  },
  46074: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_lunite_drill_front.2509610a64cc06486cf4.glb"
  },
  46077: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_lunite_foot_back.6549c238da6014445206.glb"
  },
  46086: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_miner_lunite_foot_front.b65f7f9c66b201034fc6.glb"
  },
  46092: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_none.1af577ef74c59ca3711e.glb"
  },
  46097: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx.50e8d550535b23eb7b0c.glb"
  },
  46102: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny.ad1fc6768d20e0dadf29.glb"
  },
  46107: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_nz.c08504e0b96d5b02da20.glb"
  },
  46114: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_nz_px.a8c164a84dac50ebf83b.glb"
  },
  46122: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_nz_px_py.b4b39bcdd890d611d563.glb"
  },
  46131: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_nz_px_py_pz.3bc5e82d654850681a7e.glb"
  },
  46140: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_nz_px_pz.25d193228b9b407653a0.glb"
  },
  46147: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_nz_py.954d9aba0e5fc700e618.glb"
  },
  46154: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_nz_py_pz.ed28e69d1166442f5afe.glb"
  },
  46162: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_nz_pz.8abac3ce07dd4df7def8.glb"
  },
  46171: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_px.c05f5b3a29a8b38a74dc.glb"
  },
  46174: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_px_py.c494e6c0f4d7f43ef65d.glb"
  },
  46179: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_px_py_pz.08a75b32f3d3f1367e61.glb"
  },
  46186: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_px_pz.dfa1eefb590a79130a0c.glb"
  },
  46195: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_py.df3b2fd89b174e33712d.glb"
  },
  46200: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_py_pz.aa9e43468f5c67284072.glb"
  },
  46204: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_ny_pz.eff9afebed04c9f45673.glb"
  },
  46210: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_nz.617efa509a950b46031c.glb"
  },
  46213: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_nz_px.44e78fe002d03549ed70.glb"
  },
  46219: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_nz_px_py.874da5d27960082260a5.glb"
  },
  46226: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_nz_px_py_pz.201fe963e550b1bbfc5a.glb"
  },
  46232: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_nz_px_pz.62208ad593e3adf43e58.glb"
  },
  46235: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_nz_py.e45d119a76498366d672.glb"
  },
  46241: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_nz_py_pz.fdab81d0d48420bf2a67.glb"
  },
  46244: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_nz_pz.0ef6fcae4f3fa615df37.glb"
  },
  46248: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_px.cb1e04b733c1f861cd6a.glb"
  },
  46253: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_px_py.cd9c868b41ec3c72e318.glb"
  },
  46261: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_px_py_pz.8c952fc3b2040e72489c.glb"
  },
  46266: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_px_pz.99f25ad2959b31482feb.glb"
  },
  46272: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_py.52611f014ea751a78ede.glb"
  },
  46276: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_py_pz.51e1f31d8a38119f5bf0.glb"
  },
  46284: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nx_pz.86b6a820036982207bb4.glb"
  },
  46289: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny.11819ea4df81ddb74d7a.glb"
  },
  46294: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_nz.a2aa549f70b4fda24a35.glb"
  },
  46303: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_nz_px.cb149deb1b4525756883.glb"
  },
  46309: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_nz_px_py.1870f5655bf3c4e08897.glb"
  },
  46317: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_nz_px_py_pz.24d54d010d5b2b1b2f6f.glb"
  },
  46322: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_nz_px_pz.c16d7378b0d0cd37fc4f.glb"
  },
  46329: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_nz_py.feb88cf2ed317948ef3c.glb"
  },
  46331: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_nz_py_pz.be305a5a1769ed54121f.glb"
  },
  46340: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_nz_pz.a81310a530a7254d0d25.glb"
  },
  46348: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_px.c1e79318e74a4bf37eab.glb"
  },
  46351: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_px_py.bdeef9e0a9a36c7c216e.glb"
  },
  46356: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_px_py_pz.a5669fa7ccdf25487694.glb"
  },
  46360: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_px_pz.3bf1496e5db7d7be0b60.glb"
  },
  46365: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_py.689f0e07c9cbb01285db.glb"
  },
  46369: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_py_pz.300e54c3aadf69295c54.glb"
  },
  46377: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_ny_pz.da410a7234f71cb70bb5.glb"
  },
  46384: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nz.fa50055e81630bf747c9.glb"
  },
  46392: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nz_px.720cd952ce2e1af29226.glb"
  },
  46396: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nz_px_py.1746723455df46daa829.glb"
  },
  46405: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nz_px_py_pz.d37fbfadb9466de4393d.glb"
  },
  46410: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nz_px_pz.09731490eabc55907e09.glb"
  },
  46418: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nz_py.cd0b240636e714c8c4fb.glb"
  },
  46420: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nz_py_pz.5b902651c90d6ed49340.glb"
  },
  46429: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_nz_pz.193e640bb482e126a6c7.glb"
  },
  46433: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_px.19dee2c6025176ef7fc5.glb"
  },
  46442: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_px_py.68a77eff7799ba4b4842.glb"
  },
  46447: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_px_py_pz.3b1842dbce9a3e915015.glb"
  },
  46453: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_px_pz.c9bfca918420ed622650.glb"
  },
  46456: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_py.4e6306c19edf8a0eb648.glb"
  },
  46464: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_py_pz.03d093879d5689ca5cd6.glb"
  },
  46473: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_coolant_pipe_pz.0208c229844bc8c71bd1.glb"
  },
  46479: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_none.66acffc7f5d58af52183.glb"
  },
  46488: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx.2141d711ad82ede24cb1.glb"
  },
  46490: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny.d8673ebc2a58da04a0f6.glb"
  },
  46496: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_nz.07e2c6827b9fe6777b52.glb"
  },
  46500: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_nz_px.52b8789a08f0fa1819b4.glb"
  },
  46507: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_nz_px_py.33a7e6e0ad06872dc6dd.glb"
  },
  46516: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_nz_px_py_pz.48d3e863ca0527bf6a35.glb"
  },
  46524: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_nz_px_pz.f2269dc58eb0965b92a5.glb"
  },
  46533: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_nz_py.e74b21326fdce69935db.glb"
  },
  46538: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_nz_py_pz.01bf008683b888a363bf.glb"
  },
  46545: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_nz_pz.da1abb0700f299b2c7f3.glb"
  },
  46554: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_px.023e0b16a8b4a81a1e1e.glb"
  },
  46562: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_px_py.14be63fed9a2a83e2b83.glb"
  },
  46568: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_px_py_pz.fe5326b03ed4ddd2ea80.glb"
  },
  46570: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_px_pz.b63b3b4c5b0faa1af889.glb"
  },
  46576: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_py.a9320721784065ac429e.glb"
  },
  46578: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_py_pz.7b102449b962a9de0778.glb"
  },
  46584: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_ny_pz.dacd39cf27fd66fb8d1a.glb"
  },
  46587: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_nz.ef1c4516e1ffbcf811a2.glb"
  },
  46590: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_nz_px.ab3b6063176991833e75.glb"
  },
  46595: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_nz_px_py.0edbde347f3012476955.glb"
  },
  46602: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_nz_px_py_pz.495a995d9f932d8fab0b.glb"
  },
  46607: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_nz_px_pz.e3e1f48a1d1e5d9ee4a1.glb"
  },
  46613: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_nz_py.dbfc7fb32c140963c08b.glb"
  },
  46618: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_nz_py_pz.81ccfb336084e3fa577b.glb"
  },
  46622: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_nz_pz.cc87f2c598308d562978.glb"
  },
  46626: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_px.9e41b73ef011ffee66ea.glb"
  },
  46632: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_px_py.3d608b17a37b4613167f.glb"
  },
  46636: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_px_py_pz.f1fe2f58bf6e862d9173.glb"
  },
  46641: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_px_pz.94b3d6e4117770f96697.glb"
  },
  46647: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_py.dccb722acc03431af9bd.glb"
  },
  46653: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_py_pz.e4bb2d40a0c1ba9da732.glb"
  },
  46662: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nx_pz.0588de1d3218ea60e964.glb"
  },
  46668: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny.e0d0131e2387d5945f98.glb"
  },
  46673: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_nz.9006463b1f64dac83a9a.glb"
  },
  46677: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_nz_px.1ede4fe27827979e2e03.glb"
  },
  46682: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_nz_px_py.8bb126fe8da5934dd368.glb"
  },
  46687: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_nz_px_py_pz.404995ea22a8ced61032.glb"
  },
  46695: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_nz_px_pz.67fcc6113bb375cb50a3.glb"
  },
  46700: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_nz_py.00fb5577be690f9e43b3.glb"
  },
  46702: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_nz_py_pz.395661b61d9cbca89e55.glb"
  },
  46709: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_nz_pz.3be10b4d312d728780d2.glb"
  },
  46715: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_px.32492a7c7270b7ce2011.glb"
  },
  46722: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_px_py.df836d7685d4b950d9c6.glb"
  },
  46730: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_px_py_pz.e0ce4eb4b6972e195c51.glb"
  },
  46735: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_px_pz.f60ea06e41627ba57c1b.glb"
  },
  46741: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_py.464a7b3715d9b1c9a72e.glb"
  },
  46747: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_py_pz.973cdc793fb92aa54e54.glb"
  },
  46751: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_ny_pz.fef3705aaecf6f9be119.glb"
  },
  46757: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nz.1b240e8ee91a0d50bcee.glb"
  },
  46765: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nz_px.d30cc078bb9f2a29d268.glb"
  },
  46768: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nz_px_py.c1123eb5c2f63b3e3412.glb"
  },
  46772: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nz_px_py_pz.f5da65a138361b2a8709.glb"
  },
  46776: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nz_px_pz.e1312edf73c98a8ccda9.glb"
  },
  46785: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nz_py.466cee7ce6fb609e0067.glb"
  },
  46788: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nz_py_pz.d09739fa3d081b752248.glb"
  },
  46790: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_nz_pz.f87d5ded07da2697aa9c.glb"
  },
  46792: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_px.b7885e6375f5697dd42a.glb"
  },
  46800: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_px_py.cc73936034ae5b4f4cf1.glb"
  },
  46806: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_px_py_pz.a6389b0c323cfae22abc.glb"
  },
  46815: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_px_pz.68ed2bdfd158dc08fd14.glb"
  },
  46824: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_py.7bec0e40bb0ddc06d354.glb"
  },
  46830: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_py_pz.df64db5753465cf582fe.glb"
  },
  46833: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_fluid_pipe_pz.3e445f247d6209e26dfc.glb"
  },
  46836: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_none.959fb60326c0161899f5.glb"
  },
  46841: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx.4a2afed9b2bfdf9e84d5.glb"
  },
  46843: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny.7f8a49da3e5df85d2e05.glb"
  },
  46847: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_nz.7183a2ad910ac1b8265c.glb"
  },
  46854: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_nz_px.bbdca7e7e719fac8f40a.glb"
  },
  46857: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_nz_px_py.33e9d28887905dae25a0.glb"
  },
  46866: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_nz_px_py_pz.3e4b5e2d710523af450d.glb"
  },
  46872: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_nz_px_pz.86210e41b8794c4c52b6.glb"
  },
  46880: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_nz_py.725970eaab3eb4d77a3a.glb"
  },
  46884: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_nz_py_pz.df04defee063aabe1b73.glb"
  },
  46891: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_nz_pz.c6bc0fc76688d0a555ae.glb"
  },
  46895: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_px.4d09672bb6825b5bbbfc.glb"
  },
  46903: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_px_py.7944c7a0db75e620d730.glb"
  },
  46911: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_px_py_pz.f20f4999f65c57425866.glb"
  },
  46918: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_px_pz.faf8f8529d0ce91fdf4c.glb"
  },
  46927: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_py.2fedfca3f35bfd9e1bb9.glb"
  },
  46935: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_py_pz.dba20102b9f56f990c88.glb"
  },
  46937: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_ny_pz.5d1790a75590383e773f.glb"
  },
  46941: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_nz.49274c43aeed26fd4ef4.glb"
  },
  46944: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_nz_px.0f605f55ca48a5c38566.glb"
  },
  46953: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_nz_px_py.6df1fee6834ff3ae1af8.glb"
  },
  46956: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_nz_px_py_pz.2f50a237bd408d1e4108.glb"
  },
  46964: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_nz_px_pz.35311a6efb185379d57c.glb"
  },
  46972: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_nz_py.0dbcb74a8e6a8fb91705.glb"
  },
  46981: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_nz_py_pz.db8056ea6e1319f8fa9b.glb"
  },
  46985: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_nz_pz.3a6446eef5f2a19a7c02.glb"
  },
  46992: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_px.f714bdceb7ff8bc2d7c6.glb"
  },
  46999: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_px_py.eff04d4a8f8d04179080.glb"
  },
  47007: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_px_py_pz.dc9261285252e2d87c11.glb"
  },
  47011: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_px_pz.fbe75a80c3962b4c230f.glb"
  },
  47013: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_py.228fef41c76416f85a40.glb"
  },
  47019: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_py_pz.81fb33caf62cd77ece9e.glb"
  },
  47024: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nx_pz.fb6c0915f37d826ecb71.glb"
  },
  47027: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny.72c5fefbc407e3c94d7d.glb"
  },
  47030: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_nz.8453217dfc81d9fdb4cc.glb"
  },
  47039: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_nz_px.c2ecdfbc9a2258b2c86d.glb"
  },
  47048: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_nz_px_py.b92643b6f97070d606a4.glb"
  },
  47053: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_nz_px_py_pz.8a680ed2ee9d22912920.glb"
  },
  47060: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_nz_px_pz.5caf67dd0ba555991bca.glb"
  },
  47065: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_nz_py.f0b5c8c68b7c2818a273.glb"
  },
  47069: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_nz_py_pz.30bf4c1260a9a927edc7.glb"
  },
  47074: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_nz_pz.e8449324b1596b364cbe.glb"
  },
  47078: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_px.f0fff38f58a9ed5eb8ac.glb"
  },
  47083: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_px_py.eecc9a2ac147fc45443a.glb"
  },
  47090: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_px_py_pz.3258fa80a7509e535947.glb"
  },
  47095: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_px_pz.ea5abb502c75a940d968.glb"
  },
  47104: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_py.4ac410ed28621878d2b1.glb"
  },
  47112: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_py_pz.52cef6879cd15e96ca1b.glb"
  },
  47117: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_ny_pz.32fd00ca42bc17e2c68e.glb"
  },
  47119: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nz.ca2c954a587efe162c35.glb"
  },
  47127: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nz_px.3bcea64e47319b7b880f.glb"
  },
  47130: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nz_px_py.f3e6e6ba5278c97914bf.glb"
  },
  47139: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nz_px_py_pz.558697ec67340fc619af.glb"
  },
  47147: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nz_px_pz.1671d3e52c6ef989150c.glb"
  },
  47155: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nz_py.eb93ca9526bf9d09ba86.glb"
  },
  47160: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nz_py_pz.de8a55687ae9be5ba4d9.glb"
  },
  47162: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_nz_pz.f6103bfd1cdf00ee3161.glb"
  },
  47165: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_px.a3a44662d7f1190bf941.glb"
  },
  47174: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_px_py.405ca5ab6d9abaf15acf.glb"
  },
  47177: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_px_py_pz.6fc123c7df272fe11b5d.glb"
  },
  47179: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_px_pz.0a315850e3bbae5f4e65.glb"
  },
  47181: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_py.27580a9a7a6a5e467959.glb"
  },
  47189: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_py_pz.b7029c4acc73fe990edc.glb"
  },
  47192: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/baf2_water_pipe_pz.524026c434bf1312ee9a.glb"
  },
  47198: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/beam_arm.b18aa154bc2c6abe6fc8.glb"
  },
  47201: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/beam_arm_mirrored.51021c5f58fbb0547768.glb"
  },
  47210: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bebek_bebek_bebek.213c53f222e7fa6eabb2.glb"
  },
  47218: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bin.9fa9eefc2e94c7d9b671.glb"
  },
  47225: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bobino_musculino.5299a37ff20b22d4b554.glb"
  },
  47229: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bobzilla.b6343c4b9c8fd834bd27.glb"
  },
  47237: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/boiling_pot.8c86fd13aab6c90f8c6e.glb"
  },
  47239: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bone_antlers_model.2263c631b87b5497cf0b.glb"
  },
  47245: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/boss_target.7461ecf8acb8547cbe45.glb"
  },
  47249: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/brra_brra_pachim.877c62f4a0a46afdfac9.glb"
  },
  47255: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cannon_barrel_back.0e93895efce3885c17c7.glb"
  },
  47263: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cannon_barrel_front.2b26819e9934a7658fa8.glb"
  },
  47266: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cannon_bottom_back.315dd2aba0300464ac4e.glb"
  },
  47270: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cannon_bottom_front.8bfe273a143f4b48c4fa.glb"
  },
  47276: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cannon_top_back.251ffa29da6924db15be.glb"
  },
  47278: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cannon_top_front.ae1de6c9084d8b5d7c8d.glb"
  },
  47282: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/capitano_explovissimo.f892d427e38849f88e55.glb"
  },
  47288: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cappuccino_ninjino.d8d33979c4bc5bb10825.glb"
  },
  47291: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_black_model.4e2ca86172657d75d22d.glb"
  },
  47295: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_blue_model.d1390a0d4896851445b2.glb"
  },
  47298: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_brown_model.5f252fa89cc2a59aefa8.glb"
  },
  47302: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_cyan_model.2ea1e9bf8e018ead4a5a.glb"
  },
  47308: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_gray_model.9a587763cbf12b2f28e6.glb"
  },
  47315: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_green_model.f14e23acb31944480b22.glb"
  },
  47318: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_light_blue_model.3063d4f50964e9d4c3d7.glb"
  },
  47325: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_light_gray_model.b94a423a18f30bf0a5b6.glb"
  },
  47328: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_lime_model.7768b17ad76779125eee.glb"
  },
  47330: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_magenta_model.54a3fc9bd4d62c98a6db.glb"
  },
  47333: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_orange_model.1973f2055fec73ac57e6.glb"
  },
  47336: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_pink_model.3683ae623bddd233a5fe.glb"
  },
  47345: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_purple_model.f37a0e1526c2ca4e2a7d.glb"
  },
  47347: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_red_model.cfd6e343a3fab0b6e25a.glb"
  },
  47352: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_white_model.6a52cd82a15248f76f1a.glb"
  },
  47358: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carpet_yellow_model.c7b7dce1e3573d9fd34f.glb"
  },
  47361: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage0_lava_model.de57c195bd97f3fb2e16.glb"
  },
  47365: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage0_model.fc6dd2ad394c327c2dc1.glb"
  },
  47368: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage1_lava_model.6197d89c39f4c13f42b9.glb"
  },
  47373: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage1_model.30ab224de60dd6576dda.glb"
  },
  47378: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage2_lava_model.81db0a3a753160a5993f.glb"
  },
  47382: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage2_model.cc0b8a17019285e9e191.glb"
  },
  47388: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage3_lava_model.906805ce52ff01217c09.glb"
  },
  47393: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage3_model.0b958f72eb984d0b0fee.glb"
  },
  47398: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage4_lava_model.94d5af3a2e78c1bf5475.glb"
  },
  47405: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage4_model.c52492e3df2205ce4273.glb"
  },
  47407: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage5_lava_model.a7136e0c606fe579056e.glb"
  },
  47410: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage5_model.d90ff33f15e468d91a75.glb"
  },
  47418: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chili_pepper_stage6_lava_model.36852b90667287605903.glb"
  },
  47426: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chimpanzano_bananano.2d445f2a0eb256e13a97.glb"
  },
  47428: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chopping_board.3c57d470d586e1dfeb2c.glb"
  },
  47432: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/crystal.dba112fa8a8394d8b1d5.glb"
  },
  47441: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/eclipse_dial.956489de2f80d089e04c.glb"
  },
  47443: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_nx_ny.083a53c6f1c24a9757f0.glb"
  },
  47445: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_nx_nz.801e1824437a8ace684b.glb"
  },
  47450: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_nx_py.65f1e3264ff2283386bf.glb"
  },
  47454: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_nx_pz.a448f59a6bb183c0e39c.glb"
  },
  47462: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_ny_nz.ecdf141d7d1653019c32.glb"
  },
  47469: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_ny_px.5f220c72639bc6ec1734.glb"
  },
  47477: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_ny_pz.4d504cfec957af83647e.glb"
  },
  47486: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_nz_px.9b96308cd4ac5cd58ada.glb"
  },
  47495: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_nz_py.8465f28b8c684d7fb829.glb"
  },
  47500: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_px_py.fd91d6d5eb2fc91daa8b.glb"
  },
  47504: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_px_pz.e917172f979aa356014a.glb"
  },
  47512: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_elbow_py_pz.218c1542fa9adaeb5ba4.glb"
  },
  47521: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_end_nx.8bb0b2ad8f8644508347.glb"
  },
  47530: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_end_ny.b4afa7545f92319c62a3.glb"
  },
  47534: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_end_nz.c6ee96868c48ac35f608.glb"
  },
  47538: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_end_px.65915d43490b1937e3ba.glb"
  },
  47541: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_end_py.444a71977c0c1fbe4b5f.glb"
  },
  47550: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_end_pz.12c7d5085dec5f84915b.glb"
  },
  47559: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_isolated.97cfc28c33aacdb3e72a.glb"
  },
  47564: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_straight_x.e2a817762316f51651bc.glb"
  },
  47571: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_straight_y.bfa34910a1cde4b98d43.glb"
  },
  47576: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/extractor_pipe_straight_z.b47dc06b45b4886a5c6e.glb"
  },
  47583: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/filter_pipe_input_nx.abdb1f2b92e67ec7a6f5.glb"
  },
  47591: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/filter_pipe_input_ny.91a758aaffc187ebf84e.glb"
  },
  47597: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/filter_pipe_input_nz.eaedcc3e56b6397a56bd.glb"
  },
  47602: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/filter_pipe_input_px.f67d46338784b81dfa00.glb"
  },
  47610: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/filter_pipe_input_py.6e32ecec254e8c9f62b9.glb"
  },
  47615: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/filter_pipe_input_pz.eaa83a9b426aefb06f04.glb"
  },
  47624: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/floor_quarters.a7383fb07de75c78acff.glb"
  },
  47629: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/football.4ed7b444dffd04850e1a.glb"
  },
  47638: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/frying_pan.88d74257d6db5f22a9dd.glb"
  },
  47646: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/glowing_mushroom.8a55fddc4cc5af4b0bb7.glb"
  },
  47651: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/glowing_mushroom_wall.77bbad965e1a6eb9b9eb.glb"
  },
  47658: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/gold_antlers_model.5033cbd20d5db323bd18.glb"
  },
  47664: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/hob_boiling.7aa8a7f33fcfaabb3c38.glb"
  },
  47667: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/hob_frying.c0d5b6b56a8e0d37c719.glb"
  },
  47675: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/il_wizardini_del_porko.16afd57bb54527352f48.glb"
  },
  47682: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/job_application.c8c3322a4d5b76f401c4.glb"
  },
  47686: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/john_beef.f285b5bbbe3270e84f4e.glb"
  },
  47690: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jump_pad.31f58abe195cbf81d544.glb"
  },
  47694: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jump_pad_strong.199b102ca146e54d6f26.glb"
  },
  47700: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jump_pad_super.01623abb40ae27b2f5c3.glb"
  },
  47702: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jump_pad_weak.9865db358d387cdb3808.glb"
  },
  47706: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/kitchen_worktop.93738fa632ca0cd3c887.glb"
  },
  47708: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/landing_pad.6cf815cc5adc6357aa7e.glb"
  },
  47717: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lantern.b4f5e080292b6bcec9de.glb"
  },
  47719: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lantern_wall.d700566f3dbc7c5edfb5.glb"
  },
  47724: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lily_pad_model.fe52332121384cb7a7c1.glb"
  },
  47730: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lucchia_blocchi.cbeaea2490a784825f22.glb"
  },
  47739: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/merger_pipe_output_nx.8363ba1ae35163cc614b.glb"
  },
  47742: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/merger_pipe_output_ny.2d49f0baa47b9e673cd9.glb"
  },
  47744: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/merger_pipe_output_nz.fa00b8fe22439a87a135.glb"
  },
  47746: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/merger_pipe_output_px.0dbb5a9dfc66657f41b0.glb"
  },
  47751: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/merger_pipe_output_py.ea13e5adbf80924e036f.glb"
  },
  47755: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/merger_pipe_output_pz.9dd053b2f431de48e28d.glb"
  },
  47760: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/monsieur_bedwar.11e13eee2b04c9fa7ec3.glb"
  },
  47769: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mortar_goblin.b50e40421dd86c0d1024.glb"
  },
  47775: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing.b20df80c01a72cbebe5b.glb"
  },
  47779: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_bottom.b1a0883ecb1db88792a5.glb"
  },
  47783: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_bottom_left.8c07a91fec14b3745eb4.glb"
  },
  47791: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_bottom_right.1b09f2bb2d6f0822151e.glb"
  },
  47798: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_horizontal.6a5ef177dfb97d0f375f.glb"
  },
  47802: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_horizontal_left.be67a73bf033df090585.glb"
  },
  47810: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_horizontal_right.5838e354cd916a6852ca.glb"
  },
  47815: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_left.11a2206b2f5b12e2068d.glb"
  },
  47823: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_leg.838d46ae86129005cf46.glb"
  },
  47829: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_right.5f3dcaaf00c0d002a496.glb"
  },
  47837: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_single.e6f346b9cfaccbdb42be.glb"
  },
  47839: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_top.a79e1fd678b8fe09c969.glb"
  },
  47847: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_top_left.05c9e273ed39b69b3f7e.glb"
  },
  47856: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_top_right.211791c2f6cdaf03fa17.glb"
  },
  47864: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_vertical.35aea38fcfa1b3fb9bf4.glb"
  },
  47866: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_vertical_bottom.ada88480f62e41f1dab4.glb"
  },
  47869: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_standing_vertical_top.5dc2db1fee41788dbb17.glb"
  },
  47878: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall.ff9a27ba5731df12e44d.glb"
  },
  47887: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_bottom.2d29aaf8b2a08f409c26.glb"
  },
  47895: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_bottom_left.5260e03cd66029355bcc.glb"
  },
  47902: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_bottom_right.3c7faeeb89cf5fd8d3a0.glb"
  },
  47909: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_horizontal.6a2c8562a4ea173fbdcf.glb"
  },
  47912: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_horizontal_left.f5209b80e6eadef6c78c.glb"
  },
  47918: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_horizontal_right.a39a51b5f9417a5cd42b.glb"
  },
  47922: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_left.6e5638da4acaefd2b669.glb"
  },
  47931: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_right.b8cde43e7de962bc619b.glb"
  },
  47937: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_single.e18ee19c8ff0b65d473a.glb"
  },
  47941: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_top.a639d40d4c6d0036db3d.glb"
  },
  47946: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_top_left.b988fb63ca89b93a1707.glb"
  },
  47954: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_top_right.849243aaf2ad5ae08bb7.glb"
  },
  47959: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_vertical.b0cb186a9af1969e972a.glb"
  },
  47966: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_vertical_bottom.0e82577bb9aab80792b5.glb"
  },
  47975: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/noticeboard_wall_vertical_top.b98b5902779b57fbf71e.glb"
  },
  47980: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_nx_ny.89d1b6e36a353106be6b.glb"
  },
  47988: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_nx_nz.d2945b07b0dd4b771758.glb"
  },
  47996: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_nx_py.d0109ae52ed03aa6715f.glb"
  },
  47999: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_nx_pz.bfc5f0b1ae6f9c18a40f.glb"
  },
  48007: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_ny_nz.8304c11ee0165631f127.glb"
  },
  48014: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_ny_px.bb670945340fa6f8f288.glb"
  },
  48023: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_ny_pz.1e85cf482585d84e131b.glb"
  },
  48031: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_nz_px.7be0416b3e45d99c5ea7.glb"
  },
  48039: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_nz_py.6287e8f1c1697d935a4f.glb"
  },
  48042: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_px_py.ae824fd68bdb60d85305.glb"
  },
  48049: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_px_pz.8ff41b9727fa9c40a08c.glb"
  },
  48057: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_elbow_py_pz.2515de3d522a06906080.glb"
  },
  48059: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_end_nx.4bb1d3f0432ed2af5dfa.glb"
  },
  48062: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_end_ny.0499413fa7b695d8a259.glb"
  },
  48064: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_end_nz.746b3dcd8ba70dbf8517.glb"
  },
  48070: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_end_px.5cbbfe1ad98dd922a45f.glb"
  },
  48079: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_end_py.3115f8060017dfe0962a.glb"
  },
  48082: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_end_pz.6a4dabb47d14533ac501.glb"
  },
  48089: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_isolated.a615f633db853fd14881.glb"
  },
  48094: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_straight_x.134b8b3ba65a01487e33.glb"
  },
  48103: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_straight_y.0e2eb7b04f7deb08a5ee.glb"
  },
  48112: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pipe_straight_z.d100e5801643952af4d3.glb"
  },
  48115: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_full.566394d4c3c00b12ed5c.glb"
  },
  48117: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northeast_1.1b78d84678e0822df680.glb"
  },
  48121: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northeast_2.7cc566556ea957a48357.glb"
  },
  48123: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northeast_3.6c46832fa06619771f01.glb"
  },
  48130: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northeast_4.8fff6428090594ba7ca3.glb"
  },
  48132: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northeast_5.c4183e7f8f4860746f01.glb"
  },
  48138: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northwest_1.4aece19484ab7481c0f8.glb"
  },
  48140: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northwest_2.bea9981c3000eae9e630.glb"
  },
  48145: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northwest_3.56c2dc6b11ea84446c6c.glb"
  },
  48150: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northwest_4.d0f3dfd5e400daa181a6.glb"
  },
  48158: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_northwest_5.af721581e1c9e25fcc90.glb"
  },
  48162: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southeast_1.75bc6b110264eb07925f.glb"
  },
  48167: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southeast_2.fd011c1abced7d2b8f75.glb"
  },
  48176: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southeast_3.4aaae59bf5829933e5a5.glb"
  },
  48179: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southeast_4.cdf4a53d1cbba7d2edbd.glb"
  },
  48183: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southeast_5.547ea7fbca890f5ad93c.glb"
  },
  48189: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southwest_1.6f2e562cc9f76e48d080.glb"
  },
  48191: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southwest_2.9e8538c937feed7ece7c.glb"
  },
  48194: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southwest_3.4b18da35e90928993303.glb"
  },
  48202: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southwest_4.73af81acdef9ce350c5e.glb"
  },
  48207: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rocket_southwest_5.a7eb6222be481c158bb8.glb"
  },
  48214: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rune_sigil.9b59b6bef68661218e8a.glb"
  },
  48222: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/slicing_board.e1532c6c1c707054a75e.glb"
  },
  48224: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/slime_trail.6ff9def1822a8515033d.glb"
  },
  48228: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/splitter_pipe.30bb97ca16337e8e94c1.glb"
  },
  48231: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch.1e6b6b8a1126549115db.glb"
  },
  48234: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_black.aa4c96ef329864314118.glb"
  },
  48238: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_blue.a4e5a315b5d19facff2b.glb"
  },
  48247: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_brown.2492f429b119d90eaabf.glb"
  },
  48254: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_cyan.f70fa0acefa4438ca1ef.glb"
  },
  48260: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_gray.4bacfaaf232b69d26451.glb"
  },
  48265: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_green.0608d22726ca2777c95f.glb"
  },
  48269: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_light_blue.62e3685506970aa03c64.glb"
  },
  48277: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_light_gray.db83690e2a44822add32.glb"
  },
  48283: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_lime.b46ac9e8988e35c3288c.glb"
  },
  48287: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_magenta.de7355c3d8987a07f857.glb"
  },
  48296: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_orange.03ed5c026827b3cf2013.glb"
  },
  48299: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_pink.5db80ba10ee7475d2600.glb"
  },
  48308: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_purple.d0b7146906e60d1fd2d2.glb"
  },
  48311: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_red.67e16d0a0c6f53e7a265.glb"
  },
  48314: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall.72812b0fd7c11d446243.glb"
  },
  48317: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_black.a14c730eed9b81f210ea.glb"
  },
  48322: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_blue.11c6d1bc0a5df54f2f52.glb"
  },
  48326: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_brown.4e4dd4868cf49436301b.glb"
  },
  48331: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_cyan.7b7c2d579c22524bf6aa.glb"
  },
  48334: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_gray.e8c4c559d0cd016080f3.glb"
  },
  48341: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_green.52ecdfc1f31282d86f11.glb"
  },
  48347: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_light_blue.5db342be65a55259aa06.glb"
  },
  48352: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_light_gray.a9f2c6d92a3724f542de.glb"
  },
  48358: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_lime.d40ae3542fd492421b17.glb"
  },
  48361: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_magenta.0c7af89f15198e706870.glb"
  },
  48368: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_orange.d8ef2a8afa619dcbb12b.glb"
  },
  48374: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_pink.0706debd37cea30009bf.glb"
  },
  48380: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_purple.42439e46c9b24df1caa1.glb"
  },
  48384: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_red.368d969024275fa15a18.glb"
  },
  48386: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_white.5abd9dc1f94eb8df8f30.glb"
  },
  48391: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_wall_yellow.6efed0f8cb8562199685.glb"
  },
  48395: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_white.c2bdee6bcb7a255e54b3.glb"
  },
  48404: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_yellow.ae9e9c66a1e864aaf031.glb"
  },
  48406: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/twirlina_cappucina.dde85128f997c1c0c306.glb"
  },
  48408: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/ufo.617db0748f22cfa06954.glb"
  },
  48417: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/vending_machine_bottom.65bbb604112fa01806b4.glb"
  },
  48422: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/vending_machine_top.0cd950e833ce37f0078b.glb"
  },
  48431: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_black.7ec704f92ce13118854f.glb"
  },
  48433: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_blue.3fdf12cfb1bbe5df046f.glb"
  },
  48442: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_brown.f99e95495efa3b445f3b.glb"
  },
  48446: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_cyan.408c34abe40c4e583b69.glb"
  },
  48455: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_green.221d9d94948ba07f0146.glb"
  },
  48460: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_grey.9aec5ad30559daeeacb9.glb"
  },
  48467: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_light_blue.93df0e67d5b31edb67be.glb"
  },
  48471: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_light_grey.cac0d9e0d33fa0302c0b.glb"
  },
  48480: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_lime.250cf152a4c53c1ea267.glb"
  },
  48489: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_magenta.789452a86659bce5f701.glb"
  },
  48491: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_orange.34009e0bedfd3effd879.glb"
  },
  48498: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_pink.205d0a0f18ca0e567d9d.glb"
  },
  48502: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_purple.53d0ee9cce40b3f48b5b.glb"
  },
  48511: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_red.715fb6f8c739753fecfc.glb"
  },
  48519: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_white.f1c1812799645251bad6.glb"
  },
  48528: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wave_yellow.5ebbbecde58c9cf1c0d4.glb"
  },
  48531: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wheel.90ee13b9d828e804dee1.glb"
  },
  48535: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_nx_ny.b7f4b211f73095120e64.glb"
  },
  48542: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_nx_nz.59840571f949f7bc8768.glb"
  },
  48548: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_nx_py.d4d27e93e1b31e22f79a.glb"
  },
  48557: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_nx_pz.de207cefcd8316ec8fcd.glb"
  },
  48563: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_ny_nz.acdc2b53b3ccff56ccb4.glb"
  },
  48567: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_ny_px.f24ba6eced5f99b313a7.glb"
  },
  48571: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_ny_pz.f8520178fb95b616edd5.glb"
  },
  48578: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_nz_px.d97c2eb6671a072d0a59.glb"
  },
  48584: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_nz_py.6b6c81abcfca24a7ab43.glb"
  },
  48591: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_px_py.7492fefcc9a22a895dfc.glb"
  },
  48595: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_px_pz.9934c295bea0122d439d.glb"
  },
  48604: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_elbow_py_pz.4ccddb5f0bc632ff3084.glb"
  },
  48607: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_end_nx.38726e55cc09c7f851e3.glb"
  },
  48616: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_end_ny.9704daa44c9d4579056a.glb"
  },
  48618: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_end_nz.c2763322027fba73cc8e.glb"
  },
  48625: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_end_px.703db8100fe7cf8cfdad.glb"
  },
  48634: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_end_py.8f969bdae632686ac91c.glb"
  },
  48640: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_end_pz.fa6d20d5fb9c7397c595.glb"
  },
  48649: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_isolated.db20b8ec3a9d3a112352.glb"
  },
  48657: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_straight_x.cf855e04a4511b9d2d5a.glb"
  },
  48665: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_straight_y.830de69a478259bbbcb1.glb"
  },
  48671: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_straight_z.c10b101b6493639cadf0.glb"
  },
  51535: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/allium.f1d3e796bfcb373fe1b5.png"
  },
  52581: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/alloy_kiln_top.0d64a8c946004b7849bb.png"
  },
  52772: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/aspen_door_bottom.77c3608b449f7420a6d5.png"
  },
  52658: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/aspen_door_top.69844a9807e427316500.png"
  },
  51538: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/aspen_sapling.70b524dbb33402ad786e.png"
  },
  51546: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/attached_banana_stem.dea182236c8ed756a26f.png"
  },
  51550: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/attached_banana_stem_wrapper.a74f40cfdeb0cce7af8e.png"
  },
  51558: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/attached_melon_stem.25f734cf50ce7da42ec3.png"
  },
  51564: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/attached_melon_stem_wrapper.250a4219f803318c75cd.png"
  },
  52221: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/auto_bench_top.c8e545776e504211b183.png"
  },
  51567: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/autumn_fern.7add7b408d40f9b1198a.png"
  },
  51570: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/azure_bluet.3bb3fd07608ff837c974.png"
  },
  52664: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/banana_block_bottom.2a0a94226a1cd31d052c.png"
  },
  51573: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/banana_stem.a74f40cfdeb0cce7af8e.png"
  },
  51579: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/beetroot_plant_stage0.701b11f9e3dece9dc677.png"
  },
  51586: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/beetroot_plant_stage1.ee6a1e21484824a02235.png"
  },
  51595: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/beetroot_plant_stage2.fb948eadbea5684fe90f.png"
  },
  52760: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/belt_tunnel_exit_top.91bf68125018003eadfe.png"
  },
  52438: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/belt_tunnel_top.d5c39e4082a79dceacf4.png"
  },
  51600: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/berry_bush_stage0.09ac0a367c3abb28554e.png"
  },
  51609: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/berry_bush_stage1.ae24d9e0ca4573439543.png"
  },
  51618: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/berry_bush_stage2.34cec7246bb15ab6464a.png"
  },
  52839: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/black_glazed_terracotta.e352b206100b41877123.png"
  },
  52704: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/black_spawn_block_top.19ff0671d98f45ed25ed.png"
  },
  52326: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/black_stained_glass.e12bff980d21df8ed15b.png"
  },
  52859: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/blue_glazed_terracotta.59ca448a380280079fde.png"
  },
  51626: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/blue_orchid.e4d9386ac9e9c6724c49.png"
  },
  52605: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/blue_present_top.664b3dd3339ccc86527d.png"
  },
  52719: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/blue_spawn_block_top.d01a14894496cec4bd2c.png"
  },
  51633: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/blueberry_bush_stage0.4fff8348c62acdeef329.png"
  },
  51642: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/blueberry_bush_stage1.f51f91487636ea3c2344.png"
  },
  51646: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/blueberry_bush_stage2.3f1ba2b2af712d0a678a.png"
  },
  52830: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/board_full.51012967051441d655f0.png"
  },
  52386: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/brown_glazed_terracotta.195a379114520d8bebb8.png"
  },
  51653: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/brown_mushroom.6a75c1838db883657f2b.png"
  },
  52601: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/brown_spawn_block_top.7203ef0370d10b4ea83b.png"
  },
  52302: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/burner_drill_top.327a04f28af7e8d3a3f7.png"
  },
  52404: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cactus_side.f44506929a369ea16364.png"
  },
  52706: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/camel_painting_art.3467288986af902ea3ae.png"
  },
  52793: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/camel_painting_art_option2.97d96b4e06ccfd508bf4.png"
  },
  51662: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carrot_plant_stage0.3ca5c7654c53bb77ef59.png"
  },
  51664: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carrot_plant_stage1.4e9b5481c07508a4af12.png"
  },
  51673: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carrot_plant_stage2.6448f6f9ca9c85c9d5a5.png"
  },
  51675: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/catnip.2d59e5f426014213097b.png"
  },
  51678: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cauliflower_plant_stage0.56fbf3896a2598fe226b.png"
  },
  51684: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cauliflower_plant_stage1.335c6c67d2617cd61e09.png"
  },
  51689: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cauliflower_plant_stage2.5238ee0e7a9daf763e05.png"
  },
  52905: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cedar_door_bottom.3f1ea002b95bba9366b5.png"
  },
  52702: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cedar_door_top.f5624bebbfbbe31ee2c1.png"
  },
  51691: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cedar_sapling.7eb472555ac15f2c7d8a.png"
  },
  52270: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/centrifuge_top.ea55fcc4f5cf007f9607.png"
  },
  52246: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/checkpoint_block.56ad5a4f7f2fe5c77244.png"
  },
  52593: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cherry_door_bottom.084d9df0a2e70e01f925.png"
  },
  52617: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cherry_door_top.ca128b8cdd351da5237f.png"
  },
  51698: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cherry_sapling.fffb87301cd4a74137fe.png"
  },
  52684: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/chest_top.835a84c23ea1ccc51e49.png"
  },
  52244: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cobblestone_mossy.01889a92f00bf5214dc3.png"
  },
  51701: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cobweb.9e0d381641ba6a1f1d53.png"
  },
  51709: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/coffee_plant_stage0.aad94d45ff9205a0b893.png"
  },
  51717: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/coffee_plant_stage1.6925958c8be7f0d73049.png"
  },
  51723: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/coffee_plant_stage2.832ff40be200d2ed5724.png"
  },
  52656: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/collider_top.c2015f5857885d440962.png"
  },
  52369: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/condenser_top.6036395d1b2deba98fd0.png"
  },
  52174: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/coolant_mixer_top.3ae29b3909493e845e10.png"
  },
  51730: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/corn_stage0.7d1542728a061c60e27c.png"
  },
  51732: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/corn_stage1.4385d800bda0cb812677.png"
  },
  51741: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/corn_stage2.9ce23c9a315366c8fb0c.png"
  },
  51748: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/corn_stage3.549b10d86fd6d935e04c.png"
  },
  51755: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/corn_stage4.8089c4d097969c9f8226.png"
  },
  51758: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/corn_stage5.ae46e59459e23d47c53f.png"
  },
  51765: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cornflower.5dffa4efb19990928255.png"
  },
  51768: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cotton_plant_stage0.246ca0e73d88cebd3299.png"
  },
  51773: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cotton_plant_stage1.48f3651c69f090a10a44.png"
  },
  51776: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cotton_plant_stage2.90a27c9bfc2871b19465.png"
  },
  51783: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cotton_plant_stage3.ebfce7f595777e193710.png"
  },
  52649: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/crop_harvester_top.aac6e464fecc85fad376.png"
  },
  52344: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/crusher_top.22a572674aebf239c8a5.png"
  },
  52668: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/crystal_vat_top.4a74d712b2f31d7ffa92.png"
  },
  52335: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/custom_lobby_block_top.fa8eca29a43acecb3c1c.png"
  },
  52882: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cyan_glazed_terracotta.12e668d83d4ff6dd1a9d.png"
  },
  52812: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/cyan_spawn_block_top.8e8653ce617f2f08101f.png"
  },
  51789: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dandelion.1f8c4b42cb75491d1dbf.png"
  },
  51792: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dead_bush.1ba169f3ecbdd9546b12.png"
  },
  52795: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/deep_drill_top.9606e35119db0f884dfa.png"
  },
  52253: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_0.7fd6d0a2eade998ed079.png"
  },
  52248: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_1.6cb2d757c663046683cd.png"
  },
  52267: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_2.39c12ee9bab5846e2bab.png"
  },
  52262: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_3.3c8a2ddc4ea1bfd61055.png"
  },
  52217: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_4.2dd2cb853825c98ed904.png"
  },
  52211: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_5.a61b97c29628a6d258cf.png"
  },
  52236: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_6.631aded6f7705596c423.png"
  },
  52229: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_7.11442a780157758b2f9b.png"
  },
  52280: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_8.8de000c2ecadd8a7d32c.png"
  },
  52274: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/destroy_stage_9.b628ac3539f0c5788122.png"
  },
  52380: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/electric_drill_top.c3bbb4fbef10fbdb75b5.png"
  },
  51798: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/fallen_pine_cone.666ae278dfece2f5f54f.png"
  },
  52471: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/flowing_water0.5a522701705b521e9d8f.png"
  },
  52464: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/flowing_water1.b34a033d29e17867b03e.png"
  },
  52458: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/flowing_water2.5902b80e04390f115e05.png"
  },
  52445: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/flowing_water3.cecfa51672ccc4f49a39.png"
  },
  52499: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/flowing_water4.215da4c763916530c9a3.png"
  },
  52484: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/flowing_water5.858aaf09ba4fc7a12411.png"
  },
  52477: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/flowing_water6.3f0133f1f2021e8b14b7.png"
  },
  52474: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/flowing_water7.dfe3dd8085355346fc57.png"
  },
  52318: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/football_block.2163f2e99f10969aa852.png"
  },
  52416: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/gray_glazed_terracotta.3acbabb47afe933c9e0d.png"
  },
  52597: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/gray_spawn_block_top.bb96b2f595d3c991808b.png"
  },
  52395: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/green_glazed_terracotta.e2e4bb19f629f2fab011.png"
  },
  52513: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/green_present_top.e51b6729bc8af4fdcdae.png"
  },
  52768: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/green_spawn_block_top.d785b09c3ee0537c8412.png"
  },
  52502: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/iron_chest_bottom.45762a27230a38c08e0c.png"
  },
  52675: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/iron_chest_top.9378df2839f1300ee2ab.png"
  },
  52421: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jungle_door_bottom.3de04a4b0c8a6cc3b500.png"
  },
  52576: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jungle_door_top.091112a6f1c5bc5daf1d.png"
  },
  51804: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jungle_sapling.80af0c3d116342bb10e7.png"
  },
  51807: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jungle_tall_grass_bottom.e1f103c983be99d8673f.png"
  },
  51812: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/jungle_tall_grass_top.73290a2f6ccf0a351750.png"
  },
  51814: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lettuce_plant_stage0.61bb8697576c8d2ec2d4.png"
  },
  51822: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lettuce_plant_stage1.a4fd6e8a34e339f87394.png"
  },
  51830: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lettuce_plant_stage2.0787bb4f588e5c42c47d.png"
  },
  52376: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/light_blue_glazed_terracotta.a94a553a7f669f30e083.png"
  },
  52199: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/light_blue_spawn_block_top.f419ebbe177b2f84b066.png"
  },
  52750: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/light_gray_glazed_terracotta.0e9ff5173786ae6b9091.png"
  },
  52310: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/light_gray_spawn_block_top.24eb46e4041bc46655fe.png"
  },
  52590: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/light_gray_stained_glass.4a5893d03148ce0389d6.png"
  },
  51832: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lily_of_the_valley.5252d9ae741dc8dc75a3.png"
  },
  52877: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lily_pad.6200083b756c3de49a3a.png"
  },
  52298: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lime_glazed_terracotta.a79304d4e29fdd0fece0.png"
  },
  52571: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/lime_spawn_block_top.7baf535efbf34967f621.png"
  },
  52721: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/magenta_glazed_terracotta.dff2219d98fde64710f9.png"
  },
  52787: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/magenta_spawn_block_top.a63f68c6a57e1d1e79f5.png"
  },
  52282: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mango_door_bottom.f10bf92c4d3b3c609f9e.png"
  },
  52611: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mango_door_top.2a3d2693e5e184523ee3.png"
  },
  51835: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mango_sapling.cc1331b58aa3cb30a4df.png"
  },
  52341: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/maple_door_bottom.94f27cb29279622bda1e.png"
  },
  52493: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/maple_door_top.d44aa506efdd63d3ab8e.png"
  },
  51839: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/maple_sapling.592455846ade7642267d.png"
  },
  51842: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/melon_stem.c728ad74f87544144f7a.png"
  },
  52892: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mob_farm_top.ec4a5a96b506c1434590.png"
  },
  52520: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/moonstone_chest_bottom.775190e522de9869378b.png"
  },
  52291: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/moonstone_chest_top.84c343c67b866ae67727.png"
  },
  51849: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/net.d475635049459ae3f79f.png"
  },
  52565: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/orange_glazed_terracotta.1bbdee0310f62d8d539f.png"
  },
  52435: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/orange_spawn_block_top.8d6dc5a642bc70d9325e.png"
  },
  51853: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/orange_tulip.e718114316934958b914.png"
  },
  51861: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/oxeye_daisy.ad1246a1daa7482659c3.png"
  },
  52451: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/palm_door_bottom.ce50b436e4f2209d4301.png"
  },
  52532: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/palm_door_top.cd7dbb764cf674fc1ce0.png"
  },
  51864: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/palm_sapling.5fc6b3910fbff5f7a4d7.png"
  },
  51871: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/parsnip_plant_stage0.2bc7dac8e8a3f14d908e.png"
  },
  51880: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/parsnip_plant_stage1.7e3b648c278c29b5f64a.png"
  },
  51885: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/parsnip_plant_stage2.d6b992467cb774ad7944.png"
  },
  52328: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pear_door_bottom.3a208aa390fd4a5d5cad.png"
  },
  52715: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pear_door_top.15589d201da9a5901cbe.png"
  },
  51894: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pear_sapling.2ce83819d5f323b508ee.png"
  },
  52626: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pine_door_bottom.b5915523060d64916e58.png"
  },
  52614: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pine_door_top.fab478f86f27aebae6f4.png"
  },
  51901: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pine_fern.9246ba38000c33971c01.png"
  },
  51910: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pine_grass.9339a2186b62aeb03004.png"
  },
  51919: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pine_sapling.d0610704a84849c99e66.png"
  },
  52640: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pink_glazed_terracotta.13d73734274447b1af96.png"
  },
  52561: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pink_spawn_block_top.97528a0ba6f65aa9ed1d.png"
  },
  51927: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pink_tulip.f6463eb4309d4df8c87c.png"
  },
  52821: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/plant_cacti_by_arthur.85c69d2486a4eb1def2c.png"
  },
  52791: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/plum_door_bottom.1f24b93ce57192364438.png"
  },
  52426: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/plum_door_top.9cf00530965693a3081d.png"
  },
  51930: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/plum_sapling.2c777962832e4c8e1e82.png"
  },
  51933: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/poppy.186306dc2add85b7d191.png"
  },
  51942: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/potato_plant_stage0.768a80a450537d9cd8b3.png"
  },
  51944: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/potato_plant_stage1.34dd9255d4b7102cde08.png"
  },
  51949: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/potato_plant_stage2.9dc305c0bbd670b36a70.png"
  },
  52635: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/press_top.a6ce196f8d2e836ace20.png"
  },
  52642: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/purple_glazed_terracotta.68dca8e4917bf52f3355.png"
  },
  52324: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/purple_spawn_block_top.e2685fe6babda00c0501.png"
  },
  52728: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/radar_screen0.b432239839e3aa20b22d.png"
  },
  52732: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/radar_screen1.56f9b545957c73806acf.png"
  },
  52740: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/radar_screen2.ad7e4fc5a79d47a85dfa.png"
  },
  52748: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/radar_screen3.8016fc79f13a3a7c6e11.png"
  },
  52365: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/recycler_top.9c08c0ca903cda87e6fc.png"
  },
  51952: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/red_cabbage_stage0.440c69d91e5aa9845bdb.png"
  },
  51957: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/red_cabbage_stage1.69948ea7388647e9e3f2.png"
  },
  51962: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/red_cabbage_stage2.d9d440108228c556354e.png"
  },
  52431: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/red_glazed_terracotta.f0f5d12767d6e1159ffc.png"
  },
  51969: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/red_mushroom.3f8d0b597caf1a064b78.png"
  },
  52289: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/red_present_top.f36d821d2758729296d4.png"
  },
  52898: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/red_spawn_block_top.eae39e7b28a0287053a7.png"
  },
  51976: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/red_tulip.dc171a26716ddeb5724a.png"
  },
  51979: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rice_stage0.8358a53a4246616aef7e.png"
  },
  52541: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rice_stage1.86598ca8635d9a144c8a.png"
  },
  51988: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rice_stage2.fbc861305666b89f9e76.png"
  },
  51995: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rice_stage3.5f0706efb3bb442e8fd7.png"
  },
  51999: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rice_stage4.90b3b74d7bc433ae2f3e.png"
  },
  52002: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rice_stage5.56c14537857b4f0d6e93.png"
  },
  52011: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rice_stage6.312c797dda5c461ee124.png"
  },
  52015: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/rice_stage7.0c233dd7fa284c3b1bfd.png"
  },
  52832: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/sea_lantern.a4caabfe4e3d6e111697.png"
  },
  52020: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/shadow_rose.9780b0d37b88f705d599.png"
  },
  52550: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/shatter_mill_top.34e724db72bc524637ef.png"
  },
  52242: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/shop_trader_spawn_top.b89bbfa04449132a4df4.png"
  },
  52191: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/shop_wizard_spawn_top.dc19f94e04a00a028663.png"
  },
  52528: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/sky_tap_top.1d3b9fc97cb1e027b0c4.png"
  },
  52024: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/small_cactus.db4b875acd802ae1191b.png"
  },
  52182: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/smelter_top.d0d1b051b86d8b3ef603.png"
  },
  52778: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spectral_door_bottom.2ad57b67abede2a676e2.png"
  },
  52803: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spectral_door_top.43cd7de0f0f3bef2411b.png"
  },
  52033: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spectral_grass.16aa1c506434ba29d2ef.png"
  },
  52041: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/spectral_sapling.4825ceefdb9e23435268.png"
  },
  52046: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/strawberry_bush_stage0.b9755303de6eac3737f3.png"
  },
  52049: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/strawberry_bush_stage1.252923a9d73d8808c87e.png"
  },
  52058: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/strawberry_bush_stage2.74f90bc956e2adbefeb7.png"
  },
  52066: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/sugar_cane_plant_stage0.6ea0910cd4abfbdaa590.png"
  },
  52074: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/sugar_cane_plant_stage1.fecf1f3d4e275428e0d1.png"
  },
  52082: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/sugar_cane_plant_stage2.9bb8e7bfdd3b3df9c5cf.png"
  },
  52084: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/sugar_cane_plant_stage2_top.38a798e03030b5ac2aa8.png"
  },
  52864: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/synthesizer_top.898a5c31f88f3a7e7bc0.png"
  },
  52093: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tall_grass_bottom.d1486ff65d7053080df2.png"
  },
  52102: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tall_grass_top.c47b5954f3b634c3e8d3.png"
  },
  52107: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tallgrass.4023a10eead730ba902e.png"
  },
  52111: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tomato_plant_stage0.56b40905ef3343162bac.png"
  },
  52114: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tomato_plant_stage1.3ee1ec480e5b9d2083b1.png"
  },
  52117: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tomato_plant_stage2.352f23da3f602abe2807.png"
  },
  52120: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tomato_plant_stage2_top.05af5c989c07c92d3cc6.png"
  },
  52824: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_block.c28ae5cbdeea1a97e39b.png"
  },
  52208: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_blue_block.d7bf749b621b84e7ea95.png"
  },
  52853: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_cyan_block.e341232f9191cabde39c.png"
  },
  52869: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_green_block.bc23f759b1415641d108.png"
  },
  52352: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_orange_block.b63d3ce3a41741c94f82.png"
  },
  52889: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_purple_block.1a5fe5cd6180ece6d537.png"
  },
  52535: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/torch_red_block.a4f018ac1e7f11d1fa33.png"
  },
  52699: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/tree_cutter_top.253dd570fdd82a4a0122.png"
  },
  52410: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/water.5626b741808b1b53c6de.png"
  },
  52128: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wheat_stage0.c5f13b2e7aae2ffa92ed.png"
  },
  52579: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wheat_stage1.cba6812d10d5b6491616.png"
  },
  52135: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wheat_stage2.761c842532b7e7a0ffb2.png"
  },
  52143: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wheat_stage3.d35dda335d1b18435a43.png"
  },
  52150: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wheat_stage4.413187bd0e4e96477931.png"
  },
  52156: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wheat_stage5.a69c67e9b66975873d4c.png"
  },
  52162: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wheat_stage6.5a9d322e8e577c41ffe8.png"
  },
  52164: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wheat_stage7.7a308ccca1342ae8ca44.png"
  },
  52845: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/white_glazed_terracotta.cd22281258f6a9bf48a9.png"
  },
  52556: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/white_spawn_block_top.4bb6d35b9f6889ab4741.png"
  },
  52166: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/white_tulip.7855711c5ddaa5d51278.png"
  },
  52693: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wire_mill_top.bf860c14780007a0574a.png"
  },
  52356: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wireless_terminal_top.0a86378833f246193a79.png"
  },
  52506: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/wool_colored_silver.4cd08eb30c81694706cb.png"
  },
  52189: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/yellow_glazed_terracotta.780cb299393e4d477442.png"
  },
  52654: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/yellow_present_top.37b42d36f57828a2d3cf.png"
  },
  52754: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/yellow_spawn_block_top.eea71ad43da92909a353.png"
  },
  52923: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  52930: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  52932: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  52935: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  52940: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  52949: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  52951: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  52960: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  52968: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  52971: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  52974: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  52980: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  52984: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  52989: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  52992: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  52912: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);