export const id = 309;
export const ids = [309];
export const modules = {
  42461: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      f: () => SP,
      i: () => GP,
      k: () => wP,
      m: () => gP,
      o: () => jP,
      r: () => IP
    });
    const AP = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      fP = [0, 1, 2, 0, 2, 3],
      sP = [4, 5];

    function SP(PP, JP, RP, AP, fP) {
      for (let SP = 0; SP < 6; SP++) sP.includes(SP) === fP && vP(PP, JP, RP, AP, SP)
    }

    function GP(PP, JP, RP, AP) {
      for (let fP = 0; fP < 6; fP++) vP(PP, JP, RP, AP, fP)
    }

    function lP(PP, JP, RP, AP, fP) {
      for (let sP = 0; sP < 3; sP++) {
        const [SP, lP] = [(sP + 1) % 3, (sP + 2) % 3];
        for (const wP of [-1, 1])
          for (const IP of [-1, 1]) {
            const gP = [RP[0], RP[1], RP[2]];
            gP[SP] += wP * AP[SP] / 2, gP[lP] += IP * AP[lP] / 2;
            const jP = [fP, fP, fP];
            jP[sP] = AP[sP] + fP, GP(PP, JP, gP, jP)
          }
      }
    }

    function wP(PP, JP, RP, sP, SP) {
      for (let GP = 0; GP < 6; GP++)
        for (const lP of [0, 1]) {
          const [wP, IP, gP] = [lP + 2, lP + 1, (lP + 3) % 4], jP = PP.length / 3;
          for (const [JP, fP] of [
              [lP, IP],
              [wP, IP],
              [wP, gP],
              [lP, gP]
            ])
            for (let lP = 0; lP < 3; lP++) {
              const wP = AP[3 * (4 * GP + JP) + lP],
                IP = AP[3 * (4 * GP + fP) + lP];
              PP.push((wP + (IP - wP) * SP) * sP / 2 + RP[lP])
            }
          for (const PP of fP) JP.push(jP + PP)
        }
    }

    function IP(PP, JP, RP) {
      const AP = [JP[0] - PP[0], JP[1] - PP[1], JP[2] - PP[2]],
        fP = [(PP[0] + JP[0]) / 2, (PP[1] + JP[1]) / 2, (PP[2] + JP[2]) / 2],
        sP = [];
      for (let SP = 0; SP < 3; SP++) {
        const GP = (SP + 1) % 3,
          lP = (SP + 2) % 3;
        for (const wP of [PP[GP], JP[GP]])
          for (const IP of [PP[lP], JP[lP]]) {
            const PP = [0, 0, 0],
              JP = [RP, RP, RP];
            PP[SP] = fP[SP], JP[SP] = AP[SP] + RP, PP[GP] = wP, PP[lP] = IP, sP.push([PP, JP])
          }
      }
      return sP
    }

    function gP(PP, JP, RP) {
      const AP = JP[0][0],
        fP = [],
        sP = [];
      for (const [SP, lP] of JP) GP(fP, sP, [SP[0] - AP[0], SP[1] - AP[1], SP[2] - AP[2]], lP);
      return PP.createGameMesh({
        positions: fP,
        indices: sP
      }, RP, AP)
    }

    function jP(PP, JP, RP, AP) {
      const fP = [],
        sP = [];
      for (const [SP, lP, wP, IP, gP, jP] of JP) GP(fP, sP, [IP + .5, gP + .5, jP + .5], [SP, lP, wP]);
      return PP.createGameMesh({
        positions: fP,
        indices: sP
      }, RP, AP)
    }

    function vP(PP, JP, RP, sP, SP) {
      let [GP, lP, wP] = RP, [IP, gP, jP] = sP;
      const vP = PP.length / 3;
      for (let fP = 4 * SP; fP < 4 * SP + 4; fP++) PP.push(AP[3 * fP] * IP / 2 + GP, AP[3 * fP + 1] * gP / 2 + lP, AP[3 * fP + 2] * jP / 2 + wP);
      for (const AP of fP) JP.push(vP + AP)
    }
  },
  42414: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => qx
    });
    var AP = RP(71);
    const fP = [{
        nameKey: "tierBurner",
        cost: [],
        islandRadius: 11.5,
        machineAllowance: 16,
        beltAllowance: 64,
        newDeposits: [],
        unlocks: [],
        reward: null
      }, {
        nameKey: "tierCurrent",
        cost: [{
          item: "Iron Bar",
          amount: 40
        }, {
          item: "Glass",
          amount: 12
        }, {
          item: "Copper Bar",
          amount: 10
        }],
        islandRadius: 17,
        machineAllowance: 40,
        beltAllowance: 256,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [-14, 0, 4]
        }],
        unlocks: ["Parts Bench", "Generator", "Wire Mill", "Press", "Motor", "Splitter", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Iron Hammer"],
        reward: null
      }, {
        nameKey: "tierPrecision",
        cost: [{
          item: "Motor",
          amount: 8
        }, {
          item: "Copper Wire",
          amount: 32
        }, {
          item: "Iron Plate",
          amount: 32
        }, {
          item: "Gold Bar",
          amount: 4
        }, {
          item: "Relay Coil",
          amount: 2
        }],
        islandRadius: 24,
        machineAllowance: 80,
        beltAllowance: 384,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [16, 0, -14]
        }, {
          block: "Coal Deposit",
          offset: [-20, 0, 10]
        }],
        unlocks: ["Alloy Kiln", "Electric Drill", "Assembler", "Power Coupler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Logic Board", "Machine Hull", "Ore Lens", "Vein Breaker", "Arc Caster"],
        reward: null
      }, {
        nameKey: "tierVoltaic",
        cost: [{
          item: "Logic Board",
          amount: 12
        }, {
          item: "Steel Bar",
          amount: 48
        }, {
          item: "Motor",
          amount: 16
        }, {
          item: "Raw Voltite",
          amount: 8
        }, {
          item: "Diamond",
          amount: 2
        }],
        islandRadius: 32,
        machineAllowance: 140,
        beltAllowance: 512,
        newDeposits: [{
          block: "Iron Deposit",
          offset: [-22, 0, -20]
        }, {
          block: "Voltite Deposit",
          offset: [26, 0, 12]
        }],
        unlocks: ["Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Voltite Cell", "Sky Pack", "Charge Vault", "Homing Beacon", "Pull Charm"],
        reward: null
      }, {
        nameKey: "tierStarforge",
        cost: [{
          item: "Voltite Cell",
          amount: 12
        }, {
          item: "Logic Board",
          amount: 16
        }, {
          item: "Machine Hull",
          amount: 8
        }, {
          item: "Steel Bar",
          amount: 128
        }, {
          item: "Moonstone",
          amount: 4
        }, {
          item: "Diamond",
          amount: 4
        }],
        islandRadius: 42,
        machineAllowance: 220,
        beltAllowance: 768,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [30, 0, 22]
        }, {
          block: "Stone Deposit",
          offset: [-36, 0, 8]
        }],
        unlocks: ["Crystal Vat", "Star Alloy", "Comet Core", "Starbore Drill", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"],
        reward: null
      }, {
        nameKey: "tierStage1",
        stage: 1,
        cost: [{
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 46,
        machineAllowance: 248,
        beltAllowance: 912,
        newDeposits: [],
        unlocks: ["Belt Tunnel"],
        reward: null
      }, {
        nameKey: "tierStage2",
        stage: 2,
        cost: [{
          item: "Star Alloy",
          amount: 12
        }, {
          item: "Diamond",
          amount: 6
        }, {
          item: "Voltite Cell",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Iron Plate",
            amount: 60
          }, {
            item: "Copper Wire",
            amount: 120
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 50,
        machineAllowance: 280,
        beltAllowance: 1072,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [-8, 0, 46]
        }],
        unlocks: [],
        reward: "Iron Trophy"
      }, {
        nameKey: "tierStage3",
        stage: 3,
        cost: [{
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Logic Board",
          amount: 48
        }, {
          item: "Motor",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Logic Board",
            amount: 20
          }],
          powerPerS: 0,
          seconds: 120
        },
        islandRadius: 54,
        machineAllowance: 316,
        beltAllowance: 1248,
        newDeposits: [],
        unlocks: [],
        reward: "Gold Trophy"
      }, {
        nameKey: "tierStage4",
        stage: 4,
        cost: [{
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Diamond",
          amount: 12
        }, {
          item: "Moonstone",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Voltite Cell",
            amount: 20
          }],
          powerPerS: 200,
          seconds: 120
        },
        islandRadius: 58,
        machineAllowance: 356,
        beltAllowance: 1440,
        newDeposits: [],
        unlocks: [],
        reward: "Diamond Trophy"
      }, {
        nameKey: "tierStage5",
        stage: 5,
        cost: [{
          item: "Star Alloy",
          amount: 32
        }, {
          item: "Voltite Cell",
          amount: 64
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Star Alloy",
            amount: 10
          }, {
            item: "Voltite Cell",
            amount: 10
          }, {
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 62,
        machineAllowance: 400,
        beltAllowance: 1648,
        newDeposits: [],
        unlocks: ["Forge Hopper", "Starframe"],
        reward: "Moonstone Trophy"
      }, {
        nameKey: "tierIsotope",
        reactorTier: 1,
        cost: [{
          item: "Uranium Grit",
          amount: 256
        }, {
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 3
        }, {
          item: "Glass",
          amount: 16
        }],
        charge: {
          items: [{
            item: "Uranium Grit",
            amount: 24
          }, {
            item: "Star Alloy",
            amount: 4
          }],
          powerPerS: 200,
          seconds: 180
        },
        islandRadius: 66,
        machineAllowance: 448,
        beltAllowance: 1872,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [45, 0, 44]
        }, {
          block: "Uranium Deposit",
          offset: [-44, 0, -45]
        }],
        unlocks: ["Atomic Bench", "Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Heat Exchanger", "Synthesizer", "Containment Plate", "Battery Cell"],
        reward: null
      }, {
        nameKey: "tierFission",
        reactorTier: 2,
        cost: [{
          item: "Uranium Pellet",
          amount: 16
        }, {
          item: "Heat Exchanger",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 6
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 70,
        machineAllowance: 500,
        beltAllowance: 2112,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [0, 0, 67]
        }],
        unlocks: ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Jet Chestplate", "Mob Farm", "Mob Cage"],
        reward: null
      }, {
        nameKey: "tierCritical",
        reactorTier: 3,
        cost: [{
          item: "Uranium Pellet",
          amount: 24
        }, {
          item: "Spent Pellet",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 4
          }],
          powerPerS: 2e3,
          seconds: 120
        },
        islandRadius: 74,
        machineAllowance: 556,
        beltAllowance: 2368,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [71, 0, 0]
        }],
        unlocks: ["Express Belt", "Fast Loader", "Advanced Coupler", "Dense Silo", "Uranium Glass", "Glow Lamp", "Reactor Blueprint", "Coolant Mixer"],
        reward: null
      }, {
        nameKey: "tierCollider",
        reactorTier: 4,
        cost: [{
          item: "Plutonium Pellet",
          amount: 2
        }, {
          item: "Battery Cell",
          amount: 4
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Glow Dust",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Glow Dust",
            amount: 4
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 78,
        machineAllowance: 616,
        beltAllowance: 2640,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [53, 0, -53]
        }],
        unlocks: ["Collider", "Laser", "Focus Lens", "Wireless Terminal", "Comet Beacon"],
        reward: null
      }, {
        nameKey: "tierNovaCore",
        reactorTier: 5,
        cost: [{
          item: "Nova Matter",
          amount: 8
        }, {
          item: "Uranium Pellet",
          amount: 32
        }, {
          item: "Plutonium Pellet",
          amount: 6
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Spent Pellet",
            amount: 4
          }, {
            item: "Plutonium Pellet",
            amount: 1
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 80,
        machineAllowance: 680,
        beltAllowance: 2928,
        newDeposits: [],
        unlocks: ["Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool", "Nova Coupler", "Pocket Terminal", "Atomic Bomb", "Nova Wrench", "Nova Bomb"],
        reward: "Deposit Seed (Uranium)"
      }],
      sP = 10;
    let SP = !0;

    function GP() {
      return SP
    }

    function lP(PP) {
      SP = PP
    }
    const wP = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function IP() {
      return SP ? fP.length : sP
    }

    function gP(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = fP[PP - 1]) || void 0 === RP ? void 0 : RP.reactorTier) && void 0 !== JP ? JP : 0
    }

    function jP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gP(PP) > 0;
      return RP && !SP ? "hidden" : PP <= JP ? "open" : RP ? JP < 5 ? "hidden" : JP < sP ? "teaser" : "locked" : "locked"
    }

    function vP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: AP,
        n: fP
      } = pP(PP);
      return {
        key: JP[AP],
        params: {
          [AP]: RP ? String(fP) : fP
        }
      }
    }
    const yP = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function zP(PP, JP) {
      return gP(PP) > 0 && JP < sP
    }

    function pP(PP) {
      const JP = gP(PP);
      if (JP > 0) return {
        kind: "atomic",
        n: JP,
        short: `A${JP}`
      };
      const RP = function(PP) {
        return PP >= 6 && PP <= 10 ? PP - 6 + 1 : 0
      }(PP);
      return RP > 0 ? {
        kind: "stage",
        n: RP,
        short: `S${RP}`
      } : {
        kind: "tier",
        n: PP,
        short: String(PP)
      }
    }

    function xP(PP) {
      return fP[Math.max(1, Math.min(PP, fP.length)) - 1]
    }

    function LP(PP, JP) {
      return PP < JP ? function(PP) {
        var JP;
        return null !== (JP = fP[PP]) && void 0 !== JP ? JP : null
      }(PP) : null
    }
    const HP = "baf2CoreRequest";

    function ZP(PP) {
      var JP;
      return null !== (JP = PP.baf2CoreOpen) && void 0 !== JP ? JP : sP
    }
    const nP = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function DP(PP) {
      return nP.includes(PP)
    }
    const TP = (PP, JP) => JP.map((JP => [JP, [PP]])),
      hP = Object.fromEntries([...TP("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...TP("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...TP("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...TP("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...TP("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...TP("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...TP("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...TP("Parts Bench", ["Focus Lens"]), ...TP("Machine Bench", ["Laser", "Collider"]), ...TP("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...TP("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...TP("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...TP("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...TP("Tool Bench", ["Mob Cage"]), ...TP("Tool Bench", ["Pocket Terminal"]), ...TP("Tool Bench", ["Comet Beacon"]), ...TP("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function aP(PP) {
      var JP;
      return null !== (JP = hP[PP]) && void 0 !== JP ? JP : ["Workbench"]
    }

    function YP(PP) {
      return aP(PP)[0]
    }
    fP.slice(1).map(((PP, JP) => `Core Tier ${JP+2}`));
    var iP = RP(11649);
    const WP = ["on", "hud", "off"];

    function mP(PP) {
      return "on" === PP
    }
    const OP = "baf2RxRequest";

    function rP(PP, JP) {
      for (var RP = arguments.length, AP = new Array(RP > 2 ? RP - 2 : 0), fP = 2; fP < RP; fP++) AP[fP - 2] = arguments[fP];
      return {
        baf2RxAt: [PP[0], PP[1], PP[2]],
        baf2RxVerb: JP,
        baf2RxArgs: AP
      }
    }
    const XP = 2,
      oP = 4,
      NP = 8,
      cP = 16,
      FP = 32,
      kP = 64,
      qP = 128,
      eP = 256,
      dP = 512;
    var KP = RP(457);
    const BP = "Mob Farm",
      QP = {
        Pig: 1,
        Cow: 1,
        Sheep: 1,
        Deer: 1,
        Stag: 1,
        "Draugr Zombie": 2,
        "Draugr Skeleton": 2,
        "Cave Golem": 3,
        "Magma Golem": 3
      },
      CP = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      MP = {
        1: 20,
        2: 60,
        3: 120
      },
      UP = "Caged ",
      tP = " Spawner Block";

    function bP(PP) {
      return `lifeform:${(0,KP.Xe)(PP)}`
    }

    function VP(PP) {
      if (!PP) return null;
      if (PP.startsWith(UP)) {
        const JP = PP.slice(6);
        return CP.includes(JP) ? JP : null
      }
      if (PP.endsWith(tP)) {
        const JP = PP.slice(0, -14);
        return void 0 !== QP[JP] ? JP : null
      }
      return null
    }

    function EP(PP) {
      return !0 === PP.mobFarm
    }

    function uP(PP, JP) {
      return MP[QP[JP]] * PP.opMs / 1e3
    }
    const PJ = new Map;
    const JJ = "baf2IslandsRequest",
      RJ = "baf2CoopRequest";

    function AJ(PP) {
      const JP = fP.findIndex((JP => JP.unlocks.includes(PP)));
      return JP < 0 ? 1 : JP + 1
    }

    function fJ(PP) {
      return Math.floor(PP).toLocaleString("en-US")
    }
    var sJ = RP(42355);
    const SJ = "baf2TerminalRequest";

    function GJ(PP, JP) {
      const RP = "number" === typeof PP ? PP : "one" === PP ? 1 : "stack" === PP ? 99 : JP;
      return Math.min(JP, RP)
    }
    const lJ = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function wJ(PP) {
      return [0, 1, 2, 3].map((JP => 0 !== (PP & 1 << JP)))
    }

    function IJ(PP) {
      const JP = [];
      for (let RP = 8; RP + 2 < PP.length; RP += 3) JP.push([PP[RP], PP[RP + 1], PP[RP + 2]]);
      return {
        focus: [PP[0], PP[1], PP[2]],
        lasers: wJ(PP[3]),
        open: wJ(PP[4]),
        live: wJ(PP[5]),
        on: 1 === PP[6],
        state: lJ[PP[7]],
        blockers: JP
      }
    }
    const gJ = "baf2ColRequest",
      jJ = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      vJ = [{
        item: "Raw Voltite",
        chance: .545
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }, {
        item: "Comet Shard",
        chance: .0025
      }, {
        item: "Dusk Moss",
        chance: .0025
      }];
    const yJ = "Biomass",
      zJ = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function pJ(PP) {
      return {
        input: yJ,
        inputAmount: 1,
        output: PP,
        outputAmount: 1
      }
    }
    const xJ = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      LJ = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      HJ = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      ZJ = function(PP, JP) {
        return {
          input: PP,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: JP,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      nJ = function(PP, JP) {
        return {
          ...ZJ(PP, JP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      DJ = LJ.map((PP => nJ(PP, "Biomass", 2))),
      TJ = {
        "Burner Drill": {
          kind: "Burner Drill",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: []
        },
        Crusher: {
          kind: "Crusher",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [ZJ("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), ZJ("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), ZJ("Raw Gold", "Gold Grit", 2), ZJ("Messy Stone", "Sand"), ZJ("Gravel", "Sand"), ZJ("Raw Voltite", "Voltite Dust", 2), ZJ("Moonstone", "Moonstone Dust", 4), ZJ("Wheat Seeds", "Fertiliser"), ZJ("Raw Uranium", "Uranium Grit", 2), nJ("Mossy Messy Stone", "Sand"), ...DJ],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [ZJ("Iron Grit", "Iron Bar"), ZJ("Copper Grit", "Copper Bar"), ZJ("Gold Grit", "Gold Bar"), ZJ("Raw Iron", "Iron Bar"), ZJ("Raw Copper", "Copper Bar"), ZJ("Raw Gold", "Gold Bar"), ZJ("Sand", "Glass"), ZJ("Messy Stone", "Stone"), ...KP.yd.map((PP => ZJ(PP, "Charcoal", 1, 4))), ZJ("Wheat", "Bread", 1, 2), ...LJ.map(((PP, JP) => nJ(PP, HJ[JP])))],
          couplable: !0
        },
        Generator: {
          kind: "Generator",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Coal", "Charcoal"],
          powerMade: 80
        },
        Press: {
          kind: "Press",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ZJ("Iron Bar", "Iron Plate"), ZJ("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ZJ("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [ZJ("Iron Grit", "Steel Bar", 1, 2)],
          fuels: ["Coal", "Charcoal"],
          couplable: !0
        },
        "Electric Drill": {
          kind: "Electric Drill",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 16
        },
        Assembler: {
          kind: "Assembler",
          opMs: 6e3,
          inputSlot: null,
          inputSlots: [0, 1, 2, 3],
          fuelSlot: null,
          outputSlots: [4, 5, 6],
          recipes: [],
          powerPerOp: 48,
          bench: null
        },
        "Tree Cutter": {
          kind: "Tree Cutter",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: [],
          treeCutter: !0
        },
        "Volt Engine": {
          kind: "Volt Engine",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Voltite Cell"],
          powerMade: 400
        },
        "Deep Drill": {
          kind: "Deep Drill",
          opMs: 1e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 24
        },
        "Shatter Mill": {
          kind: "Shatter Mill",
          opMs: 1e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ZJ("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), ZJ("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), ZJ("Raw Gold", "Gold Grit", 3), ZJ("Raw Voltite", "Voltite Dust", 3), ZJ("Messy Stone", "Sand", 2), ZJ("Gravel", "Sand", 2), ZJ("Moonstone", "Moonstone Dust", 6), ZJ("Raw Uranium", "Uranium Grit", 3), nJ("Mossy Messy Stone", "Sand", 2), ...DJ],
          powerPerOp: 24
        },
        "Sky Tap": {
          kind: "Sky Tap",
          opMs: 12e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 72,
          table: jJ
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ZJ("Coal", "Diamond", 1, 24), ZJ("Voltite Dust", "Moonstone", 1, 12)],
          powerPerOp: 1200
        },
        Recycler: {
          kind: "Recycler",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 48,
          recycles: !0
        },
        "Crop Harvester": {
          kind: "Crop Harvester",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 16,
          field: !0
        },
        "Mob Farm": {
          kind: "Mob Farm",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3, 4, 5, 6],
          recipes: [],
          powerPerOp: 240,
          mobFarm: !0
        },
        ...sJ.i
      },
      hJ = {
        Crusher: [ZJ("Spent Pellet", "Glow Dust"), ZJ("Wheat Seeds", "Biomass"), ZJ("Wheat", "Biomass"), ZJ("Dead Bush", "Biomass"), ZJ("Dusk Moss", "Biomass"), ZJ("Rotten Flesh", "Biomass"), ZJ("Bone", "Biomass", 2)],
        "Shatter Mill": [ZJ("Spent Pellet", "Glow Dust"), ZJ("Wheat Seeds", "Biomass"), ZJ("Wheat", "Biomass"), ZJ("Dead Bush", "Biomass"), ZJ("Dusk Moss", "Biomass"), ZJ("Rotten Flesh", "Biomass"), ZJ("Bone", "Biomass", 2), ...KP.yd.map((PP => ZJ(PP, "Biomass")))],
        Smelter: [ZJ("Biomass", "Fertiliser", 2)],
        Press: [ZJ("Coal", "Graphite", 1, 4)]
      },
      aJ = "Power Coupler",
      YJ = "Advanced Coupler",
      iJ = "Nova Coupler",
      WJ = [{
        item: aJ,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: YJ,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: iJ,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const mJ = new Map;

    function OJ(PP) {
      var JP, RP;
      return null !== (JP = null !== (RP = PP.fuelSlot) && void 0 !== RP ? RP : PP.couplerSlot) && void 0 !== JP ? JP : null
    }

    function rJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!PP.couplable) throw new Error(`${PP.kind} takes no Power Coupler`);
      let RP = mJ.get(PP);
      RP || (RP = [], mJ.set(PP, RP));
      let AP = RP[JP];
      if (!AP) {
        var fP;
        const {
          divisor: sP,
          powerPerS: SP
        } = WJ[JP - 1], GP = PP.opMs / sP, lP = void 0 !== PP.fluidMade || void 0 !== PP.cryoMade ? PP.powerPerOp : SP * GP / 1e3;
        AP = {
          ...PP,
          fuelSlot: null,
          couplerSlot: null !== (fP = OJ(PP)) && void 0 !== fP ? fP : void 0,
          opMs: GP,
          powerPerOp: lP,
          coupled: !0
        }, JP > 1 && (AP = {
          ...AP,
          couplerLevel: JP
        }), RP[JP] = AP
      }
      return AP
    }
    const XJ = new Map;
    const oJ = new Map;

    function NJ(PP, JP) {
      if (null === JP || (RP = JP, !zJ.includes(RP))) return PP;
      var RP;
      let AP = oJ.get(JP);
      return AP || (AP = {
        ...PP,
        recipes: [pJ(JP)]
      }, oJ.set(JP, AP)), AP
    }

    function cJ(PP) {
      return !0 === PP.synth
    }
    const FJ = (PP, JP, RP, AP) => ({
        output: PP,
        outputAmount: JP,
        tier: RP,
        inputs: AP.map((PP => {
          let [JP, RP] = PP;
          return {
            item: JP,
            amount: RP
          }
        }))
      }),
      kJ = Object.fromEntries([FJ("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), FJ("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), FJ("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), FJ("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), FJ("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), FJ("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), FJ("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), FJ("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), FJ("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), FJ("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), FJ("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), FJ("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), FJ("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), FJ("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), FJ("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), FJ("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), FJ("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), FJ("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), FJ("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), FJ("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), FJ("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), FJ("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), FJ("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), FJ("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), FJ("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), FJ("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), FJ("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), FJ("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), FJ("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), FJ("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((PP => [PP.output, PP]))),
      qJ = new Map;

    function eJ(PP, JP) {
      let RP = TJ[PP];
      if (JP.atomic && (RP = function(PP) {
          const JP = hJ[PP.kind];
          if (!JP) return PP;
          let RP = XJ.get(PP.kind);
          if (!RP) {
            const AP = new Set(JP.map((PP => PP.input))),
              fP = PP.recipes.filter((PP => !AP.has(PP.input)));
            RP = {
              ...PP,
              recipes: [...fP, ...JP]
            }, XJ.set(PP.kind, RP)
          }
          return RP
        }(RP)), RP.synth) return NJ(RP, JP.taught);
      if (JP.coupled && RP.couplable) return rJ(RP, JP.level);
      const AP = RP.inputSlots && null !== JP.taught ? kJ[JP.taught] : void 0;
      if (!AP) return RP;
      const fP = `${PP}|${AP.output}`;
      let sP = qJ.get(fP);
      return sP || (sP = {
        ...RP,
        bench: AP
      }, qJ.set(fP, sP)), sP
    }
    const dJ = ["Diamond", "Moonstone"];

    function KJ(PP) {
      return new Set(PP.flatMap((PP => PP.bonus ? [PP.output, PP.bonus.item] : [PP.output])).filter((PP => !dJ.includes(PP))))
    }
    const BJ = Object.values(TJ).flatMap((PP => PP.recipes));
    KJ(BJ.filter((PP => !0 !== PP.nuclear))), KJ([...BJ.filter((PP => !0 === PP.nuclear)), ...Object.values(hJ).flat()]);

    function QJ(PP) {
      return null === PP.inputSlot && void 0 === PP.inputSlots && void 0 === PP.powerMade && void 0 === PP.fluidMade && !PP.treeCutter && void 0 === PP.table
    }

    function CJ(PP) {
      return !0 === PP.treeCutter
    }
    const MJ = ["Voltite Cell"];

    function UJ(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = PP.fuels) || void 0 === RP ? void 0 : RP.some((PP => MJ.includes(PP)))) && void 0 !== JP && JP
    }
    const tJ = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(KP.yd.map((PP => [PP, 8e3]))),
        ...Object.fromEntries(KP.fe.map((PP => [PP, 2e3]))),
        "Voltite Cell": 12e4
      },
      bJ = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      VJ = {
        "Uranium Deposit": 4e3
      };

    function EJ(PP) {
      var JP;
      return null !== (JP = Object.keys(bJ).find((JP => bJ[JP] === PP))) && void 0 !== JP ? JP : null
    }

    function uJ(PP) {
      return xJ.includes(PP)
    }

    function PR(PP) {
      return !0 !== PP.nuclear || GP()
    }
    var JR = RP(445);
    var RR = RP(11724),
      AR = RP(11659),
      fR = RP(11728),
      sR = RP(11716);
    const SR = "Reactor Controller",
      GR = "Reactor Port",
      lR = "Battery Cell",
      wR = ["fuel", "water", "waste"],
      IR = {
        fuel: GR,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      gR = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      jR = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      vR = "Reactor Frame",
      yR = "Reactor Glass",
      zR = {
        edge: [vR],
        cap: [yR, GR],
        wall: [yR, GR],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [SR]
      },
      pR = {
        edge: [lR],
        cap: [lR],
        wall: [lR],
        inside: [lR],
        ctrl: [lR]
      },
      xR = ["edge", "cap", "wall", "inside"],
      LR = ["Reactor Slag"];

    function HR(PP) {
      return LR.includes(ZR(PP))
    }

    function ZR(PP) {
      const JP = PP.indexOf("|");
      return JP < 0 ? PP : PP.slice(0, JP)
    }

    function nR(PP) {
      return ZR(PP) === SR ? "reactor" : null
    }

    function DR(PP) {
      return ZR(PP) !== GR ? null : PP.endsWith("|Water") ? "water" : PP.endsWith("|Waste") ? "waste" : "fuel"
    }

    function TR(PP) {
      const JP = DR(PP);
      return null === JP ? null : YR(IR[wR[(wR.indexOf(JP) + 1) % wR.length]], function(PP) {
        return PP.includes(hR)
      }(PP))
    }
    const hR = "|meta|rot1|Formed",
      aR = new Set([vR, yR, GR]);

    function YR(PP, JP) {
      var RP;
      const AP = ZR(PP);
      if (!aR.has(AP)) return PP;
      if (AP !== GR) return JP ? AP + hR : AP;
      const fP = null !== (RP = DR(PP)) && void 0 !== RP ? RP : "fuel";
      return JP ? "fuel" === fP ? AP + hR : `${AP}${hR}|${"water"===fP?"Water":"Waste"}` : IR[fP]
    }

    function iR(PP, JP) {
      const RP = MR(PP, JP);
      if ("Air" === RP) return !1;
      const AP = "reactor" === PP ? zR : pR;
      return xR.some((PP => AP[PP].includes(RP))) || "reactor" === PP && LR.includes(RP)
    }

    function WR(PP) {
      return jR[PP]
    }

    function mR(PP) {
      var JP;
      return null !== (JP = gR[PP]) && void 0 !== JP ? JP : gR[1]
    }

    function OR(PP) {
      const [JP, , RP] = mR(PP);
      return [RP, 0, -JP]
    }

    function rR(PP, JP, RP, AP, fP, sP) {
      return {
        ctrl: [PP[0], PP[1], PP[2]],
        rot: gR[JP] ? JP : 1,
        w: RP,
        h: AP,
        d: fP,
        cu: sP[0],
        cv: sP[1]
      }
    }

    function XR(PP, JP) {
      return "reactor" === PP ? [Math.floor((JP - 1) / 2), 0] : [0, 0]
    }

    function oR(PP, JP, RP, AP, fP) {
      let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : PP.rot;
      if (RP === PP.w && AP === PP.h && fP === PP.d && sP === PP.rot) return PP;
      const [SP] = XR(JP, PP.w);
      if (PP.cu === SP && PP.cv <= 1) return rR(PP.ctrl, sP, RP, AP, fP, XR(JP, RP));
      const GP = (PP, JP) => Math.max(1, Math.min(JP, PP));
      return rR(PP.ctrl, sP, RP, AP, fP, [GP(PP.cu, RP - 2), 0 === PP.cv ? 0 : GP(PP.cv, AP - 2)])
    }
    const NR = 11,
      cR = 2 * NR + 1;
    new Uint8Array(cR * cR * cR);

    function FR(PP) {
      return PP.w * PP.h * PP.d
    }

    function kR(PP) {
      const JP = OR(PP.rot);
      return [PP.ctrl[0] - JP[0] * PP.cu, PP.ctrl[1] - PP.cv, PP.ctrl[2] - JP[2] * PP.cu]
    }

    function qR(PP) {
      return PP.cv * PP.d * PP.w + PP.cu
    }

    function eR(PP, JP) {
      const RP = JP % PP.w,
        AP = Math.floor(JP / PP.w) % PP.d;
      return [RP, Math.floor(JP / (PP.w * PP.d)), AP]
    }

    function dR(PP, JP) {
      const [RP, AP, fP] = eR(PP, JP), sP = kR(PP), SP = mR(PP.rot), GP = OR(PP.rot);
      return [sP[0] + GP[0] * RP - SP[0] * fP, sP[1] + AP, sP[2] + GP[2] * RP - SP[2] * fP]
    }

    function KR(PP, JP) {
      const RP = kR(PP),
        AP = mR(PP.rot),
        fP = OR(PP.rot),
        sP = JP[0] - RP[0],
        SP = JP[2] - RP[2],
        GP = sP * fP[0] + SP * fP[2],
        lP = -(sP * AP[0] + SP * AP[2]),
        wP = JP[1] - RP[1];
      return GP < 0 || GP >= PP.w || wP < 0 || wP >= PP.h || lP < 0 || lP >= PP.d ? -1 : (wP * PP.d + lP) * PP.w + GP
    }

    function BR(PP, JP) {
      if (JP === qR(PP)) return "ctrl";
      const [RP, AP, fP] = eR(PP, JP), sP = 0 === AP || AP === PP.h - 1, SP = Number(0 === RP || RP === PP.w - 1) + Number(sP) + Number(0 === fP || fP === PP.d - 1);
      return SP >= 2 ? "edge" : 1 === SP ? sP ? "cap" : "wall" : "inside"
    }

    function QR(PP, JP) {
      const [RP, AP, fP] = eR(PP, JP);
      return 0 === RP || RP === PP.w - 1 || 0 === AP || AP === PP.h - 1 || 0 === fP || fP === PP.d - 1 ? -1 : ((AP - 1) * (PP.d - 2) + (fP - 1)) * (PP.w - 2) + (RP - 1)
    }

    function CR(PP, JP) {
      const RP = PP.w - 2,
        AP = PP.d - 2,
        fP = JP % RP + 1,
        sP = Math.floor(JP / RP) % AP + 1;
      return ((Math.floor(JP / (RP * AP)) + 1) * PP.d + sP) * PP.w + fP
    }

    function MR(PP, JP) {
      const RP = ZR(JP);
      return "reactor" === PP && RP === SR ? vR : RP
    }

    function UR(PP, JP, RP) {
      const AP = "ctrl" === JP ? ZR(RP) : MR(PP, RP);
      return ("reactor" === PP ? zR : pR)[JP].includes(AP) ? "ok" : "Air" === AP ? "missing" : iR(PP, RP) ? "wrong" : "blocked"
    }

    function tR(PP, JP) {
      return "battery" === PP ? lR : "inside" === JP ? null : function(PP, JP) {
        if ("inside" === JP || "ctrl" === JP || "battery" === PP) return null;
        return "edge" === JP ? vR : yR
      }(PP, JP)
    }
    const bR = {
        LASER_DRAW: 5e3,
        FOCUS_BY_LASERS: [0, 1e3, 2500, 5e3, 8e3],
        NOVA_FOCUS: 48e4,
        NOVA_SA: 16,
        NOVA_GD: 4,
        SA_CAP: 128,
        GD_CAP: 32,
        OUT_CAP: 16,
        MIN_SPOTS: 2,
        LASER_D: 3,
        RESERVE_MIN: 8e3,
        RESERVE_CAP_SHARE: .5,
        SHORT_BACKOFF_MS: 5e3,
        BEAM_OFF_MS: 7e3,
        HIT_MS: 250,
        HIT_HP: 10,
        WARN_CLEAR_MS: 1e4,
        GHOST_REACH: 12,
        MAX_PER_ISLAND: 8
      },
      VR = "Collider",
      ER = "Laser",
      uR = "Star Alloy",
      PA = "Glow Dust",
      JA = [VR, "_Collider Focus"];

    function RA(PP) {
      return JA.indexOf(ZR(PP))
    }

    function AA(PP) {
      return ZR(PP) === ER
    }

    function fA(PP) {
      return [
        [PP[0], PP[1], PP[2]],
        [PP[0], PP[1] + 1, PP[2]]
      ]
    }
    const sA = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function SA(PP, JP, RP) {
      const AP = sA[JP];
      return [PP[0] + AP[0] * RP, PP[1], PP[2] + AP[2] * RP]
    }

    function GA(PP, JP) {
      if (JP[1] !== PP[1]) return null;
      const RP = JP[0] - PP[0],
        AP = JP[2] - PP[2];
      if (0 !== RP === (0 !== AP)) return null;
      const fP = Math.abs(RP + AP);
      if (fP > bR.LASER_D) return null;
      return {
        dir: AP < 0 ? 0 : RP > 0 ? 1 : AP > 0 ? 2 : 3,
        qS: fP
      }
    }

    function lA(PP, JP, RP) {
      const AP = JP => Math.abs(PP[0] - JP[0]) <= 1 && Math.abs(PP[1] - JP[1]) <= 1;
      return AP(JP) || AP(RP)
    }

    function wA(PP, JP) {
      return function(PP, JP, RP, AP) {
        return [0, 1, 2, 3].map((fP => {
          for (let sP = 1; sP <= bR.LASER_D; sP++) {
            const SP = SA(PP, fP, sP);
            if (lA([SP[0], SP[2]], JP, RP) || !AP(SP)) return !1
          }
          return !0
        }))
      }(fA(PP)[1], JP.spawnXZ, JP.coreXZ, (PP => PP[1] >= RR.s && PP[1] < RR.s + RR.v && PP[0] >= JP.minXZ[0] && PP[0] <= JP.maxXZ[0] && PP[2] >= JP.minXZ[1] && PP[2] <= JP.maxXZ[1]))
    }
    const IA = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function gA(PP) {
      return Math.max(48 + 16 * PP, xP(PP).machineAllowance)
    }
    const jA = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function vA(PP) {
      const JP = PP.split("|")[0];
      return jA.includes(JP) ? "Solar Panel" : JP === fR.e ? "Fluid Pipe" : RA(JP) >= 0 ? "Collider" : (RP = JP, IA.includes(RP) ? JP : null);
      var RP
    }
    const yA = "buildAFactory2Game:solarPanelDescription";
    const zA = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function pA(PP, JP) {
      var RP;
      return null !== (RP = zA.find((RP => {
        var AP;
        return (null !== (AP = PP.level(RP)) && void 0 !== AP ? AP : 0) >= JP
      }))) && void 0 !== RP ? RP : null
    }
    const xA = "buildAFactory2Game:";
    let LA = null;
    const HA = {
        Workbench: "lookWorkbench",
        Furnace: "lookFurnace",
        Chest: "lookChest",
        Stone: "lookStone",
        "Messy Stone": "lookMessyStone",
        Gravel: "lookGravel",
        Sand: "lookSand",
        "Tilled Soil": "lookTilledSoil",
        "Fertilised Soil": "lookFertilisedSoil",
        "Wheat Seeds": "lookWheatGrowing",
        Wheat: "lookWheatRipe",
        "Loot Chest": "lookRuinChest"
      },
      ZA = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      nA = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      DA = {
        "Loot Chest": `${xA}lookRuinChestName`
      };

    function TA(PP, JP) {
      var RP, AP, fP;
      let sP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JP;
      if ("Solar Panel" === vA(JP)) return {
        name: (0, KP.cf)(PP.displayName("Solar Panel")),
        detail: yA,
        detailItem: null
      };
      const SP = JP.endsWith(" Ore"),
        lP = (LA ??= new Set([...Object.keys((0, AR.e)()), ...Object.keys((0, fR.w)())].map((PP => PP.split("|")[0]))), LA).has(JP),
        wP = SP || lP ? null : function(PP) {
          var JP;
          return PP.endsWith(" Log") && !PP.startsWith("Barkless ") ? "lookLog" : PP.endsWith(" Sapling") ? "lookSapling" : PP.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (JP = HA[PP]) && void 0 !== JP ? JP : null
        }(JP);
      if (!PP.isBlock(JP) || !SP && !lP && null === wP) return null;
      const IP = null !== (RP = DA[JP]) && void 0 !== RP ? RP : (0, KP.gc)(JP, null !== (AP = PP.displayName(sP)) && void 0 !== AP ? AP : PP.displayName(JP));
      if (null !== wP) return {
        name: IP,
        detail: `${xA}${wP}`,
        detailItem: null
      };
      const gP = null !== (fP = ZA[JP]) && void 0 !== fP ? fP : GP() ? nA[JP] : void 0;
      if (lP && void 0 !== gP) return {
        name: IP,
        detail: `${xA}${gP}`,
        detailItem: null
      };
      const jP = bJ[JP];
      if (void 0 !== jP) return {
        name: IP,
        detail: `${xA}lookDeposit`,
        detailItem: (0, KP.gc)(jP, PP.displayName(jP))
      };
      const vP = PP.harvestLevel(JP);
      if (SP && "rock" === PP.harvestType(JP) && 0 !== vP) {
        const JP = pA(PP, null !== vP && void 0 !== vP ? vP : 0);
        if (JP === zA[0]) return {
          name: IP,
          detail: `${xA}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== JP) return {
          name: IP,
          detail: `${xA}lookPickaxe`,
          detailItem: (0, KP.gc)(JP, PP.displayName(JP))
        }
      }
      return {
        name: IP,
        detail: (0, KP.cf)(PP.description(JP)),
        detailItem: null
      }
    }

    function hA(PP) {
      return PP < RR.s - 24
    }
    const aA = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const YA = "Wrench",
      iA = "Nova Wrench";

    function WA(PP) {
      return PP === YA || PP === iA
    }
    const mA = [...RR.H, "Belt Lift", "Belt Drop"];
    const OA = ["Belt Lift", "Belt Drop"],
      rA = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function XA(PP) {
      return PP.split("|")[0]
    }

    function oA(PP) {
      const JP = /\|rot(\d)/.exec(PP);
      return JP ? Number(JP[1]) : 1
    }

    function NA(PP) {
      return PP % 4 + 1
    }

    function cA(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === JP && "" === RP ? PP : `${PP}|meta|rot${JP}${RP}`
    }

    function FA(PP) {
      return XA(PP) === RR.A ? (0, RR.M)(PP) ? "gateRight" : "gateLeft" : (0, RR.R)(PP)
    }

    function kA(PP) {
      const JP = XA(PP),
        RP = oA(PP);
      if (RR.H.includes(JP)) return (0, RR.I)(JP, NA(RP), null);
      if (JP === RR.k) return (0, RR.X)(NA(RP), (0, RR.P)(PP));
      if (JP === RR.C) {
        const AP = rA[(0, RR.R)(PP)];
        return null === AP ? cA(JP, NA(RP)) : cA(JP, RP, RR.E[AP])
      }
      return JP === RR.A ? (0, RR.M)(PP) ? cA(JP, NA(RP)) : cA(JP, RP, RR.o) : sR.d.includes(JP) && !OA.includes(JP) || uJ(JP) ? cA(JP, NA(RP)) : null
    }

    function qA(PP) {
      return sR.d.includes(PP) || uJ(PP) || null !== vA(PP)
    }

    function eA(PP) {
      return "Solar Panel" === vA(PP)
    }
    const dA = "buildAFactory2Game:",
      KA = {
        leftFront: `${dA}lookSplitDetail_leftFront`,
        frontRight: `${dA}lookSplitDetail_frontRight`,
        gateRight: `${dA}lookGateDetail_gateRight`
      };

    function BA(PP, JP) {
      var RP;
      let AP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fP = FA(PP),
        sP = null === fP ? null : `${dA}${fP.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${fP}`,
        SP = null === fP ? null : null !== (RP = KA[fP]) && void 0 !== RP ? RP : null;
      if (WA(JP) && AP) {
        const RP = XA(PP);
        return JP === iA && GP() && function(PP) {
          return mA.includes(XA(PP))
        }(PP) ? {
          mode: sP,
          detail: SP,
          next: `${dA}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: sP,
          detail: SP,
          next: qA(RP) && !eA(RP) ? `${dA}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const lP = WA(JP) ? kA(PP) : null;
      if (null === lP) return {
        mode: sP,
        detail: SP,
        next: null,
        nextState: null
      };
      const wP = FA(lP);
      return null === wP || oA(lP) !== oA(PP) ? {
        mode: sP,
        detail: SP,
        next: `${dA}lookWrenchTurn`,
        nextState: null
      } : {
        mode: sP,
        detail: SP,
        next: `${dA}lookWrenchNext`,
        nextState: `${dA}lookWrenchState_${wP}`
      }
    }
    const QA = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const CA = "Arc Caster",
      MA = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      UA = (Object.values(MA), "Jet Chestplate"),
      tA = "Nova Jet Chestplate",
      bA = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      VA = Object.values(bA);

    function EA(PP, JP, RP) {
      return Math.min(function(PP) {
        return GP() && gP(PP) >= 5 ? 20 : 10
      }(RP), Math.floor(function(PP, JP) {
        return Math.max(0, PP) + (GP() ? Math.max(0, JP) : 0)
      }(PP, JP) / 5))
    }

    function uA(PP, JP, RP) {
      const AP = EA(JP, RP, PP),
        fP = gP(PP),
        sP = (fP >= 3 ? 55 : fP >= 1 ? 50 : PP >= 8 ? 45 : 30) + AP,
        SP = Math.max(100 + AP, 2 * sP);
      return {
        arcDamage: sP,
        arcPierce: PP >= 7 ? 2 : 1,
        arcChain: PP >= 10,
        barrierMax: (fP >= 4 ? 100 : fP >= 2 ? 90 : PP >= 9 ? 80 : PP >= 6 ? 60 : 40) + 5 * AP,
        barrierRegenPerS: fP >= 5 ? 20 : PP >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * AP,
        novaShieldRegenPerS: 32,
        bladeDamage: SP,
        bladePunch: Math.round(.5 * SP),
        forgeRank: AP
      }
    }
    const Pf = {
      6: "gearPerkStage1",
      7: "gearPerkStage2",
      8: "gearPerkStage3",
      9: "gearPerkStage4",
      10: "gearPerkStage5",
      11: "gearPerkAtomic1",
      12: "gearPerkAtomic2",
      13: "gearPerkAtomic3",
      14: "gearPerkAtomic4",
      15: "gearPerkAtomic5"
    };
    var Jf = RP(40660),
      Rf = RP(3904),
      Af = RP(3902),
      ff = RP(16),
      sf = RP(1993),
      Sf = RP(1337),
      Gf = RP.n(Sf);

    function lf(PP) {
      return !0 === PP.field
    }
    const wf = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function If(PP) {
      return wf.has(PP) ? `buildAFactory2Game:itemPlural_${(0,KP.Xe)(PP)}` : null
    }
    var gf = RP(1442),
      jf = RP(1706),
      vf = RP(2537),
      yf = RP(2359),
      zf = RP(1729),
      pf = RP(40651),
      xf = RP(23),
      Lf = RP(40644),
      Hf = RP(42420);
    const Zf = "baf2QuestView",
      nf = "baf2PlayerY",
      Df = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Tf {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = PP, this.view = {
          name: null,
          rows: [],
          reward: null,
          goal: null,
          pulse: 0,
          itemNames: {},
          side: null,
          sideCameUpAt: 0,
          tier: null,
          core: null,
          chapters: null,
          also: [],
          depth: null,
          tutorial: "on",
          tutorialKnown: !1
        }, this.pickedTutorial = null, this.pickSeq = 0, this.serverTutorial = "on", this.pickTimer = null, this.clearTimer = null, this.sidesSeen = new Set, this.playerY = null
      }
      get() {
        return this.view
      }
      set(PP, JP) {
        var RP, AP, fP, sP, SP, GP, lP, wP;
        const IP = JSON.stringify(PP.baf2QuestName) === JSON.stringify(this.view.name),
          gP = new Set(this.view.rows.filter((PP => PP.done)).map((PP => PP.id))),
          jP = new Set(this.view.rows.filter((PP => PP.justFinished)).map((PP => PP.id))),
          vP = PP.baf2QuestSide,
          yP = null !== vP && !0 === PP.baf2QuestSideFocus;
        let zP = !1,
          pP = 0;
        const xP = PP.baf2QuestSteps.map((PP => {
            const JP = Xf(PP, Df.has(PP[0]) ? PP[0] : "" + pP++),
              RP = IP && JP.done && !gP.has(JP.id);
            return JP.justFinished = RP || IP && JP.done && jP.has(JP.id), zP ||= RP, JP
          })),
          LP = rf(xP);
        LP >= 0 && !yP && (xP[LP].current = !0);
        const HP = !IP && null !== PP.baf2QuestName,
          ZP = JSON.stringify(vP && [vP[0], vP[1]]),
          nP = ZP === JSON.stringify(null !== (RP = null === (AP = this.view.side) || void 0 === AP ? void 0 : AP.name) && void 0 !== RP ? RP : null),
          DP = null !== vP && !this.sidesSeen.has(ZP);
        DP && this.sidesSeen.add(ZP), this.serverTutorial = null !== (fP = PP.baf2QuestTutorial) && void 0 !== fP ? fP : "on", (null !== (sP = PP.baf2QuestTutorialSeq) && void 0 !== sP ? sP : 0) >= this.pickSeq && this.endPick();
        const TP = !IP || !nP || PP.baf2QuestTier !== this.view.tier;
        this.view = {
          name: PP.baf2QuestName,
          rows: xP,
          reward: PP.baf2QuestReward,
          goal: PP.baf2QuestGoal,
          pulse: this.view.pulse + (zP || HP ? 1 : 0),
          itemNames: JP,
          side: vP && {
            name: [vP[0], vP[1]],
            row: {
              ...Xf(vP[2], "side"),
              current: yP
            },
            goal: null !== (SP = vP[3]) && void 0 !== SP ? SP : null
          },
          sideCameUpAt: DP ? Date.now() : this.view.sideCameUpAt,
          tier: PP.baf2QuestTier,
          core: PP.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (GP = PP.baf2QuestAlso) && void 0 !== GP ? GP : [],
          depth: null !== (lP = PP.baf2QuestDepth) && void 0 !== lP ? lP : null,
          tutorial: null !== (wP = this.pickedTutorial) && void 0 !== wP ? wP : this.serverTutorial,
          tutorialKnown: !0
        }, this.lg(), zP && this.scheduleClear(), TP && this.requestBook()
      }
      setTutorial(PP) {
        return this.endPick(), this.pickedTutorial = PP, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.lg()
        }), Hf.b), this.view = {
          ...this.view,
          tutorial: PP
        }, this.lg(), this.pickSeq
      }
      onPlayerY(PP) {
        const JP = Math.floor(PP);
        JP !== this.playerY && (this.playerY = JP, this.view.depth && xf.m.lg(nf, JP))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(PP) {
        this.view = {
          ...this.view,
          chapters: PP.baf2BookChapters
        }, this.lg()
      }
      dispose() {
        this.stopClear(), this.endPick()
      }
      endPick() {
        this.pickedTutorial = null, null !== this.pickTimer && (clearTimeout(this.pickTimer), this.pickTimer = null)
      }
      stopClear() {
        null !== this.clearTimer && (clearTimeout(this.clearTimer), this.clearTimer = null)
      }
      scheduleClear() {
        this.stopClear(), this.clearTimer = setTimeout((() => {
          this.clearTimer = null, this.view = {
            ...this.view,
            rows: this.view.rows.map((PP => PP.justFinished ? {
              ...PP,
              justFinished: !1
            } : PP))
          }, this.lg()
        }), 2400)
      }
      lg() {
        xf.m.lg(Zf, this.view, !0)
      }
    }

    function hf(PP, JP) {
      return PP.sideCameUpAt > 0 && JP - PP.sideCameUpAt < 2400
    }

    function af(PP) {
      return (null === PP.name || Yf(PP)) && null === PP.side && null !== PP.chapters
    }

    function Yf(PP) {
      var JP;
      return "quest_forgeOngoing" === (null === (JP = PP.name) || void 0 === JP ? void 0 : JP[0])
    }

    function Wf(PP) {
      return PP.filter((PP => !Df.has(PP.key)))
    }

    function mf(PP) {
      return PP.key.startsWith("stepCraft")
    }

    function Of(PP, JP) {
      const RP = new Set,
        AP = PP.side ? [...PP.rows, PP.side.row] : PP.rows;
      for (const sP of AP)
        if (!sP.done) {
          !sP.item || JP && !mf(sP) || RP.add(sP.item);
          for (const [PP, JP, AP] of null !== (fP = sP.chips) && void 0 !== fP ? fP : []) {
            var fP;
            JP < AP && RP.add(PP)
          }
        } return RP
    }

    function rf(PP) {
      const JP = PP.findIndex((PP => !PP.done && !PP.away));
      return JP >= 0 ? JP : PP.findIndex((PP => !PP.done))
    }

    function Xf(PP, JP) {
      let [RP, AP, fP, sP, SP, GP, lP, wP, IP, gP] = PP;
      return {
        id: JP,
        key: RP,
        params: AP,
        item: fP,
        amount: sP,
        total: SP,
        done: GP,
        chips: null !== lP && void 0 !== lP ? lP : null,
        current: !1,
        away: !0 === wP,
        madeFor: null !== IP && void 0 !== IP ? IP : [],
        also: null !== gP && void 0 !== gP ? gP : [],
        justFinished: !1
      }
    }
    const of = "baf2QuestItems", Nf = new Set;
    let Ff = new Set,
      kf = null;

    function qf(PP) {
      const JP = mP(PP.tutorial),
        RP = JP ? Of(PP, !0) : Nf;
      "inventory" === ff.e.get("openInGameMenuName") ? (kf = null, (0, Lf.u)(RP)) : kf = RP;
      const AP = JP ? Of(PP, !1) : Nf;
      (0, pf.d)(AP, Ff) || (Ff = AP, xf.m.lg(of, Ff))
    }

    function ef() {
      return (0, zf.e)(of, (() => Ff))
    }
    var df = RP(42423);
    const Kf = [{
      item: "Relay Coil",
      amount: 1,
      weight: 25,
      fromTier: 1,
      untilTier: 2,
      prize: !0
    }, {
      item: "Iron Bar",
      amount: 4,
      weight: 12,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Bar",
      amount: 4,
      weight: 14,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Wire",
      amount: 6,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Iron Plate",
      amount: 3,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Gold Bar",
      amount: 2,
      weight: 10,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Motor",
      amount: 1,
      weight: 8,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Deposit Seed (Copper)",
      amount: 1,
      weight: 4,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 6
      },
      prize: !0
    }, {
      item: "Steel Bar",
      amount: 2,
      weight: 2,
      fromTier: 3
    }, {
      item: "Logic Board",
      amount: 1,
      weight: 6,
      fromTier: 3
    }, {
      item: "Raw Voltite",
      amount: 2,
      weight: 10,
      fromTier: 3,
      later: {
        tier: 4,
        weight: 3
      }
    }, {
      item: "Machine Hull",
      amount: 1,
      weight: 4,
      fromTier: 3
    }, {
      item: "Diamond",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Gold)",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Voltite)",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Voltite Cell",
      amount: 1,
      weight: 4,
      fromTier: 4
    }, {
      item: "Dusk Moss",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Moonstone",
      amount: 1,
      weight: 12,
      fromTier: 4,
      later: {
        tier: 5,
        weight: 6
      },
      prize: !0
    }, {
      item: "Comet Shard",
      amount: 2,
      weight: 12,
      fromTier: 5,
      prize: !0
    }];

    function Bf(PP, JP) {
      return [`Deposit Seed (${PP})`, {
        item: bJ[`${PP} Deposit`],
        amount: JP
      }]
    }
    const Qf = Object.fromEntries([Bf("Coal", 8), Bf("Iron", 8), Bf("Copper", 8), Bf("Gold", 6), Bf("Voltite", 4), Bf("Uranium", 4)]),
      Cf = "Relay Coil",
      Mf = new Map;

    function Uf(PP) {
      let JP = Mf.get(PP);
      if (!JP) {
        const RP = Math.max(1, PP);
        JP = Kf.filter((PP => {
          var JP;
          return RP >= PP.fromTier && RP <= (null !== (JP = PP.untilTier) && void 0 !== JP ? JP : 1 / 0)
        })).map((PP => PP.later && RP >= PP.later.tier ? {
          ...PP,
          weight: PP.later.weight
        } : PP)), Mf.set(PP, JP)
      }
      return JP
    }

    function tf(PP) {
      return Uf(PP).some((PP => {
        let {
          item: JP
        } = PP;
        return JP === Cf
      }))
    }

    function bf(PP) {
      return PP.startsWith("Deposit Seed (")
    }

    function Vf(PP, JP) {
      const RP = Uf(PP);
      return JP ? RP.filter((PP => JP(PP.item))) : RP
    }

    function Ef(PP) {
      return PP.reduce(((PP, JP) => PP + JP.weight), 0)
    }

    function uf(PP, JP) {
      const RP = Vf(PP, JP),
        AP = Ef(RP);
      return RP.map((PP => ({
        find: PP,
        chance: PP.weight / AP
      })))
    }
    const Ps = 6e4,
      Rs = new Intl.NumberFormat("en-US");

    function As(PP, JP) {
      const RP = PP >= 10 ? Math.round(PP) : Math.round(10 * PP) / 10;
      return 0 === RP ? "0" : `${JP}${Rs.format(RP)}`
    }

    function fs(PP) {
      return PP < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Rs.format(PP) : PP < 1e6 ? `${PP<1e5?Math.floor(PP/100)/10:Math.floor(PP/1e3)}k` : Math.floor(PP / 1e5) / 10 + "M"
    }

    function ss(PP) {
      return PP < 0 ? "\u2212" + -PP : String(PP)
    }

    function Ss(PP, JP) {
      const RP = Math.max(1, Math.round(JP));
      if (RP < 60) return PP("buildAFactory2Game:durationSeconds", {
        seconds: String(RP)
      });
      const AP = Math.round(RP / 60);
      if (AP < 60) return PP("buildAFactory2Game:durationMinutes", {
        minutes: String(AP)
      });
      const fP = String(Math.floor(AP / 60));
      return AP % 60 === 0 ? PP("buildAFactory2Game:durationWholeHours", {
        hours: fP
      }) : PP("buildAFactory2Game:durationHours", {
        hours: fP,
        minutes: String(AP % 60)
      })
    }
    var Gs = RP(42428),
      ls = RP(1536);

    function ws(PP, JP) {
      return null !== PP && PP > JP + 1
    }

    function Is(PP) {
      const JP = 100 * PP;
      return String(JP <= 0 || JP >= 1 ? Math.round(JP) : Math.max(.1, Math.round(10 * JP) / 10))
    }

    function gs(PP) {
      let {
        item: JP,
        amount: RP
      } = PP;
      return (0, ls.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, ls.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, ls.jsx)(vf.d, {
            itemName: JP,
            amount: 0
          })
        }), RP > 1 && (0, ls.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", RP]
        })]
      })
    }

    function vs(PP) {
      let {
        label: JP,
        names: RP
      } = PP;
      const [fP, sP] = (0, AP.useState)(!1), SP = RP.join(" / ");
      return (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: SP,
          "aria-expanded": fP,
          onClick: () => {
            sP(!fP)
          },
          children: JP
        }), fP && (0, ls.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: SP
        })]
      })
    }

    function ys(PP) {
      let {
        tier: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)(), {
        key: AP,
        params: fP
      } = vP(JP, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), sP = RP(`buildAFactory2Game:${AP}`, fP);
      return (0, ls.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, ls.jsx)(jf.b, {
          name: "lock"
        }), sP]
      })
    }
    const zs = (0, AP.createContext)(null);

    function ps() {
      const {
        t: PP
      } = (0, gf.A)(), JP = (0, AP.useContext)(zs);
      return (0, AP.useEffect)((() => null === JP || void 0 === JP ? void 0 : JP()), [JP]), (0, ls.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: PP("buildAFactory2Game:recipeForQuest"),
        "aria-label": PP("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function xs(PP) {
      let {
        title: JP,
        count: RP,
        children: fP,
        startOpen: sP = !0
      } = PP;
      const {
        t: SP
      } = (0, gf.A)(), [GP, lP] = (0, AP.useState)((() => sP && !(0, Gs.d)())), [wP, IP] = (0, AP.useState)(0), gP = (0, AP.useCallback)((() => (IP((PP => PP + 1)), () => {
        IP((PP => PP - 1))
      })), []);
      return (0, ls.jsxs)("div", {
        className: Gf()("Baf2Recipes", {
          Open: GP
        }),
        children: [(0, ls.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            lP(!GP)
          },
          "aria-expanded": GP,
          children: [SP("buildAFactory2Game:recipesToggle", {
            title: JP,
            count: String(RP)
          }), (0, ls.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: GP ? "\u25be" : "\u25b8"
          })]
        }), GP && (0, ls.jsxs)(zs.Provider, {
          value: gP,
          children: [(0, ls.jsx)("ul", {
            className: "Baf2RecipeList",
            children: fP
          }), wP > 0 && (0, ls.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, ls.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), SP("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Ls = "buildAFactory2Game:",
      Hs = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Zs = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      ns = {
        "Uranium Grit": sP,
        "Raw Uranium": sP
      };

    function Ds(PP) {
      var JP;
      return null !== (JP = ns[PP]) && void 0 !== JP ? JP : Math.max(AJ(PP), Zs[PP] ? AJ(Zs[PP]) : 1, function(PP) {
        const JP = fP.findIndex((JP => JP.cost.some((JP => JP.item === PP))));
        return JP > sP ? JP : 1
      }(PP))
    }

    function Ts(PP, JP) {
      return hs(JP) ? Ds(JP) : function(PP) {
        if (Hs.has(PP)) return 1;
        const JP = fP.findIndex((JP => JP.newDeposits.some((JP => {
          let {
            block: RP
          } = JP;
          return RP === PP
        }))));
        return JP < 0 ? 1 : JP + 1
      }(PP)
    }

    function hs(PP) {
      return PP in ns || gP(Ds(PP)) > 0
    }

    function as(PP, JP) {
      return eJ(PP, {
        coupled: !1,
        taught: null,
        atomic: GP() && JP >= 11
      }).recipes
    }

    function Ys(PP, JP) {
      const RP = jP(PP, JP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gP(PP) > 0);
      return "open" === RP || "locked" === RP
    }

    function is(PP, JP) {
      return PP.map(((PP, RP) => ({
        value: PP,
        idx: RP,
        tier: JP(PP)
      }))).sort(((PP, JP) => PP.tier - JP.tier || PP.idx - JP.idx)).map((PP => {
        let {
          value: JP
        } = PP;
        return JP
      }))
    }

    function Ws(PP, JP, RP) {
      const AP = jP(PP, JP);
      if ("hidden" === AP || "open" === AP) return null;
      if ("teaser" === AP) return {
        tag: {
          translationKey: `${Ls}${RP?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Ls}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const fP = vP(PP, {
          tier: RP ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        sP = vP(PP, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Ls}${fP.key}`,
          params: fP.params
        },
        reason: {
          translationKey: `${Ls}${sP.key}`,
          params: sP.params
        }
      }
    }

    function ms(PP) {
      return !bf(PP)
    }

    function Os(PP) {
      let {
        seconds: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)();
      return (0, ls.jsx)(xs, {
        title: RP("buildAFactory2Game:recipesCuts", {
          seconds: JP
        }),
        count: 1,
        children: (0, ls.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, ls.jsx)(gs, {
            item: "Maple Sapling",
            amount: 1
          }), (0, ls.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, ls.jsx)(gs, {
            item: "Maple Log",
            amount: 1
          }), (0, ls.jsx)("span", {
            className: "Baf2RecipeName",
            children: RP("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function rs(PP) {
      let {
        fertilised: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)();
      return (0, ls.jsxs)(xs, {
        title: RP("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, ls.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, ls.jsx)(gs, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, ls.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, ls.jsx)(gs, {
            item: "Wheat",
            amount: 1
          }), (0, ls.jsx)(gs, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, ls.jsx)("span", {
            className: "Baf2RecipeName",
            children: RP("buildAFactory2Game:recipeField")
          })]
        }), (0, ls.jsxs)("li", {
          className: Gf()("Baf2Recipe", {
            InUse: JP
          }),
          children: [(0, ls.jsx)(gs, {
            item: "Fertiliser",
            amount: 1
          }), (0, ls.jsx)("span", {
            className: "Baf2RecipeName",
            children: RP("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Xs(PP) {
      let {
        tier: JP,
        seconds: RP
      } = PP;
      const {
        t: AP
      } = (0, gf.A)(), fP = function(PP) {
        return PP >= 5 ? vJ : jJ
      }(JP);
      return (0, ls.jsx)(xs, {
        title: AP("buildAFactory2Game:recipesBringsUp", {
          seconds: RP
        }),
        count: fP.length,
        children: fP.map((PP => {
          let {
            item: JP,
            chance: RP
          } = PP;
          return (0, ls.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, ls.jsx)(gs, {
              item: JP,
              amount: 1
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, df.f)(AP, JP)
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: AP("buildAFactory2Game:recipeChance", {
                percent: Is(RP)
              })
            })]
          }, JP)
        }))
      })
    }

    function os(PP) {
      let {
        tier: JP,
        seconds: RP,
        noSeeds: AP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)(), sP = ef(), SP = uf(JP, AP ? ms : void 0), GP = AP && uf(JP).length > SP.length, lP = tf(JP);
      return (0, ls.jsxs)(xs, {
        title: fP("buildAFactory2Game:recipesRecycles", {
          seconds: RP
        }),
        count: SP.length,
        children: [SP.map((PP => {
          let {
            find: JP,
            chance: RP
          } = PP;
          return (0, ls.jsxs)("li", {
            className: "Baf2Recipe",
            children: [sP.has(JP.item) && (0, ls.jsx)(ps, {}), (0, ls.jsx)(gs, {
              item: JP.item,
              amount: JP.amount
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, df.f)(fP, JP.item)
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: fP("buildAFactory2Game:recipeChance", {
                percent: Is(RP)
              })
            })]
          }, JP.item)
        })), GP && (0, ls.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, ls.jsx)("span", {
            className: "Baf2RecipeName",
            children: fP("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), lP && (0, ls.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, ls.jsx)("span", {
            className: "Baf2RecipeName",
            children: fP("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Ns(PP) {
      let {
        tier: JP,
        seconds: RP
      } = PP;
      const {
        t: AP
      } = (0, gf.A)(), fP = Object.entries(Qf).filter((PP => {
        let [, {
          item: RP
        }] = PP;
        return Ys(Ds(RP), JP, hs(RP))
      }));
      return (0, ls.jsx)(xs, {
        title: AP("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: RP
        }),
        count: fP.length,
        children: fP.map((PP => {
          let [JP, {
            item: RP,
            amount: fP
          }] = PP;
          return (0, ls.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, ls.jsx)(gs, {
              item: JP,
              amount: 1
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, ls.jsx)(gs, {
              item: RP,
              amount: fP
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, df.f)(AP, RP)
            })]
          }, JP)
        }))
      })
    }

    function cs(PP) {
      let {
        tier: JP,
        seconds: RP
      } = PP;
      const {
        t: AP
      } = (0, gf.A)(), fP = ef(), sP = is(Object.entries(bJ).filter((PP => {
        let [RP, AP] = PP;
        return Ys(Ts(RP, AP), JP, hs(AP))
      })), (PP => {
        let [JP, RP] = PP;
        return Ts(JP, RP)
      }));
      return (0, ls.jsx)(xs, {
        title: AP("buildAFactory2Game:recipesDigs", {
          seconds: RP
        }),
        count: sP.length,
        children: sP.map((PP => {
          let [RP, sP] = PP;
          const SP = Ts(RP, sP),
            GP = SP > JP ? SP : null,
            lP = VJ[RP],
            wP = null === GP && fP.has(sP);
          return (0, ls.jsxs)("li", {
            className: Gf()("Baf2Recipe", {
              Locked: null !== GP,
              Far: ws(GP, JP)
            }),
            children: [wP && (0, ls.jsx)(ps, {}), (0, ls.jsx)(gs, {
              item: RP,
              amount: 1
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, ls.jsx)(gs, {
              item: sP,
              amount: 1
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, df.f)(AP, sP)
            }), void 0 !== lP && (0, ls.jsx)("span", {
              className: "Baf2RecipeMore",
              children: AP("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / lP)
              })
            }), null !== GP && (0, ls.jsx)(ys, {
              tier: GP
            })]
          }, RP)
        }))
      })
    }

    function Fs(PP) {
      var JP;
      let {
        def: RP,
        seconds: AP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)();
      return (0, ls.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, ls.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (JP = RP.fuels) && void 0 !== JP ? JP : []).map((PP => (0, ls.jsx)(gs, {
            item: PP,
            amount: 1
          }, PP))), (0, ls.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, ls.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, ls.jsx)(jf.b, {
              name: "bolt"
            }), fP("buildAFactory2Game:recipePower", {
              power: fJ(RP.powerMade),
              seconds: AP
            })]
          })]
        })
      })
    }

    function ks(PP) {
      let {
        def: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)();
      return (0, ls.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, ls.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, ls.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, ls.jsx)(jf.b, {
              name: "bolt"
            }), RP("buildAFactory2Game:recipeMixer", {
              cryo: As((0, sJ.I)(JP, JP.cryoMade), "")
            })]
          })
        })
      })
    }

    function qs(PP) {
      let {
        def: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)();
      return (0, ls.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, ls.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, ls.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, ls.jsx)(jf.b, {
              name: "bolt"
            }), RP("buildAFactory2Game:recipeCondenser", {
              power: As((0, sJ.I)(JP, JP.powerPerOp), ""),
              water: As((0, sJ.I)(JP, JP.fluidMade), "")
            })]
          })
        })
      })
    }

    function es(PP) {
      let {
        kind: JP,
        def: RP,
        input: AP,
        tier: fP,
        noSeeds: sP = !1
      } = PP;
      const SP = String(RP.opMs / 1e3);
      return CJ(RP) ? (0, ls.jsx)(Os, {
        seconds: SP
      }) : RP.field ? (0, ls.jsx)(rs, {
        fertilised: null !== AP
      }) : RP.table ? (0, ls.jsx)(Xs, {
        tier: fP,
        seconds: SP
      }) : RP.recycles ? (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)(os, {
          tier: fP,
          seconds: SP,
          noSeeds: sP
        }), (0, ls.jsx)(Ns, {
          tier: fP,
          seconds: SP
        })]
      }) : QJ(RP) ? (0, ls.jsx)(cs, {
        tier: fP,
        seconds: SP
      }) : void 0 !== RP.fluidMade ? (0, ls.jsx)(qs, {
        def: RP
      }) : void 0 !== RP.cryoMade ? (0, ls.jsx)(ks, {
        def: RP
      }) : void 0 !== RP.powerMade ? (0, ls.jsx)(Fs, {
        def: RP,
        seconds: SP
      }) : (0, ls.jsx)(ds, {
        kind: JP,
        input: AP,
        tier: fP,
        seconds: SP
      })
    }

    function ds(PP) {
      let {
        kind: JP,
        input: RP,
        tier: AP,
        seconds: fP
      } = PP;
      const {
        t: sP
      } = (0, gf.A)(), SP = ef(), GP = is(function(PP) {
        const JP = new Map;
        for (const fP of PP) {
          var RP, AP;
          const PP = [fP.output, fP.outputAmount, fP.inputAmount, null === (RP = fP.bonus) || void 0 === RP ? void 0 : RP.item, null === (AP = fP.bonus) || void 0 === AP ? void 0 : AP.chance].join("|"),
            sP = JP.get(PP);
          sP ? sP.inputs.push(fP.input) : JP.set(PP, {
            inputs: [fP.input],
            inputAmount: fP.inputAmount,
            output: fP.output,
            outputAmount: fP.outputAmount,
            bonus: fP.bonus
          })
        }
        return [...JP.values()]
      }(as(JP, AP).filter(PR)), (PP => Ds(PP.output))).filter((PP => Ys(Ds(PP.output), AP, hs(PP.output))));
      return (0, ls.jsx)(xs, {
        title: sP("buildAFactory2Game:recipesEach", {
          seconds: fP
        }),
        count: GP.length,
        children: GP.map((PP => {
          const JP = null !== RP && PP.inputs.includes(RP),
            fP = PP.inputs.length > 3 ? [JP ? RP : PP.inputs[0]] : PP.inputs,
            GP = Ds(PP.output) > AP ? Ds(PP.output) : null,
            lP = null === GP && SP.has(PP.output);
          return (0, ls.jsxs)("li", {
            className: Gf()("Baf2Recipe", {
              InUse: JP,
              Locked: null !== GP,
              Far: ws(GP, AP)
            }),
            children: [lP && (0, ls.jsx)(ps, {}), fP.map(((JP, RP) => (0, ls.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [RP > 0 && (0, ls.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, ls.jsx)(gs, {
                item: JP,
                amount: PP.inputAmount
              })]
            }, JP))), fP.length < PP.inputs.length && (0, ls.jsx)(vs, {
              label: sP("buildAFactory2Game:recipeMore", {
                count: String(PP.inputs.length - fP.length)
              }),
              names: PP.inputs.filter((PP => !fP.includes(PP))).map((PP => (0, df.f)(sP, PP)))
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, ls.jsx)(gs, {
              item: PP.output,
              amount: PP.outputAmount
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, df.f)(sP, PP.output)
            }), PP.bonus && (0, ls.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [sP("buildAFactory2Game:recipeBonus", {
                percent: Is(PP.bonus.chance)
              }), (0, ls.jsx)(gs, {
                item: PP.bonus.item,
                amount: 1
              })]
            }), null !== GP && (0, ls.jsx)(ys, {
              tier: GP
            })]
          }, `${PP.output}|${PP.inputs[0]}`)
        }))
      })
    }

    function Ks(PP) {
      let {
        taught: JP,
        tier: RP
      } = PP;
      const {
        t: AP
      } = (0, gf.A)(), fP = ef(), sP = is(Object.values(kJ), (PP => PP.tier)).filter((PP => Ys(PP.tier, RP)));
      return (0, ls.jsx)(xs, {
        title: AP("buildAFactory2Game:benchCanMake"),
        count: sP.length,
        startOpen: !1,
        children: sP.map((PP => {
          const sP = PP.tier > RP,
            SP = !sP && fP.has(PP.output);
          return (0, ls.jsxs)("li", {
            className: Gf()("Baf2Recipe", {
              InUse: PP.output === JP,
              Locked: sP,
              Far: ws(sP ? PP.tier : null, RP)
            }),
            children: [SP && (0, ls.jsx)(ps, {}), (0, ls.jsx)(gs, {
              item: PP.output,
              amount: PP.outputAmount
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, df.f)(AP, PP.output)
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), PP.inputs.map((PP => (0, ls.jsx)(gs, {
              item: PP.item,
              amount: PP.amount
            }, PP.item))), sP && (0, ls.jsx)(ys, {
              tier: PP.tier
            })]
          }, PP.output)
        }))
      })
    }
    var Bs, Qs, Cs, Ms, Us;
    const ts = TJ.Generator,
      bs = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Vs = 1e3 * (null !== (Bs = ts.powerMade) && void 0 !== Bs ? Bs : 0) / ts.opMs,
      Es = Math.min(...(null !== (Qs = ts.fuels) && void 0 !== Qs ? Qs : []).map((PP => tJ[PP]))) / 1e3,
      us = TJ["Volt Engine"],
      PS = 1e3 * (null !== (Cs = us.powerMade) && void 0 !== Cs ? Cs : 0) / us.opMs,
      JS = tJ[null !== (Ms = null === (Us = us.fuels) || void 0 === Us ? void 0 : Us[0]) && void 0 !== Ms ? Ms : ""] / 1e3;

    function RS(PP) {
      let {
        item: JP,
        label: RP,
        value: AP,
        note: fP,
        dim: sP
      } = PP;
      return (0, ls.jsxs)("li", {
        className: Gf()("Baf2PowerRow", {
          Dim: sP
        }),
        children: [(0, ls.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, ls.jsx)(vf.d, {
            itemName: JP,
            amount: 0
          })
        }), (0, ls.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, ls.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: RP
          }), fP && (0, ls.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: fP
          })]
        }), (0, ls.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: AP
        })]
      })
    }

    function AS(PP, JP, RP, AP) {
      var fP;
      const sP = void 0 === AP ? TJ[PP] : function(PP, JP) {
          if (null === JP) return PP;
          let RP = PJ.get(JP);
          return RP || (RP = {
            ...PP,
            powerPerOp: uP(PP, JP),
            farmMob: JP
          }, PJ.set(JP, RP)), RP
        }(TJ[PP], AP),
        SP = JP && sP.couplable ? rJ(sP, RP) : sP;
      return 1e3 * (null !== (fP = SP.powerPerOp) && void 0 !== fP ? fP : 0) / SP.opMs
    }

    function fS(PP) {
      var JP, RP, AP, fP, sP, SP, GP, lP;
      let {
        message: wP
      } = PP;
      const {
        t: IP
      } = (0, gf.A)(), gP = (PP, JP) => IP("buildAFactory2Game:powerPerSecond", {
        rate: As(PP, JP)
      }), [jP, vP] = wP.baf2PowerGenerators, yP = wP.baf2PowerGeneratorFuel, zP = wP.baf2PowerSunPanels, pP = null !== (JP = wP.baf2PowerSunShare) && void 0 !== JP ? JP : 1, xP = wP.baf2PowerVaults, LP = wP.baf2PowerUsers, [HP, ZP] = null !== (RP = wP.baf2PowerEngines) && void 0 !== RP ? RP : [0, 0], nP = null !== (AP = wP.baf2PowerEngineCells) && void 0 !== AP ? AP : 0, DP = null !== (fP = wP.baf2PowerPads) && void 0 !== fP ? fP : 0, TP = null !== (sP = wP.baf2PowerCharge) && void 0 !== sP ? sP : 0, [hP, aP] = null !== (SP = wP.baf2PowerReactors) && void 0 !== SP ? SP : [0, 0], [YP, iP] = null !== (GP = wP.baf2PowerBatteries) && void 0 !== GP ? GP : [0, 0];
      let WP = IP("buildAFactory2Game:powerEngineCells", {
        amount: String(nP)
      });
      nP > 0 && ZP > 0 && (WP = IP("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(nP),
        time: Ss(IP, nP * JS / ZP)
      }));
      let mP = IP("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(yP)
      });
      yP > 0 && vP > 0 && (mP = IP("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(yP),
        time: Ss(IP, yP * Es / vP)
      }));
      const OP = jP + HP + zP + hP;
      return (0, ls.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, ls.jsxs)("section", {
          children: [(0, ls.jsxs)("h3", {
            children: [IP("buildAFactory2Game:powerMaking"), (0, ls.jsx)("span", {
              children: gP(wP.baf2PowerMadePerS, "+")
            })]
          }), (0, ls.jsxs)("ul", {
            children: [0 === OP && (0, ls.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: IP("buildAFactory2Game:powerNoMakers")
            }), jP > 0 && (0, ls.jsx)(RS, {
              item: "Generator",
              label: `${(0,df.f)(IP,"Generator")} \xd7${jP}`,
              note: `${IP("buildAFactory2Game:powerRunning",{amount:String(vP)})} \xb7 ${mP}`,
              value: gP(vP * Vs, "+"),
              dim: 0 === vP
            }), HP > 0 && (0, ls.jsx)(RS, {
              item: "Volt Engine",
              label: `${(0,df.f)(IP,"Volt Engine")} \xd7${HP}`,
              note: `${IP("buildAFactory2Game:powerRunning",{amount:String(ZP)})} \xb7 ${WP}`,
              value: gP(ZP * PS, "+"),
              dim: 0 === ZP
            }), zP > 0 && (0, ls.jsx)(RS, {
              item: "Solar Panel",
              label: `${(0,df.f)(IP,"Solar Panel")} \xd7${zP}`,
              note: IP(pP < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: gP(4 * zP * pP, "+")
            }), hP > 0 && (0, ls.jsx)(RS, {
              item: "Reactor Frame",
              label: `${IP("buildAFactory2Game:powerReactors")} \xd7${hP}`,
              note: IP("buildAFactory2Game:powerRunning", {
                amount: String(aP)
              }),
              value: gP(null !== (lP = wP.baf2PowerReactorPerS) && void 0 !== lP ? lP : 0, "+"),
              dim: 0 === aP
            })]
          })]
        }), (0, ls.jsxs)("section", {
          children: [(0, ls.jsxs)("h3", {
            children: [IP("buildAFactory2Game:powerStorage"), (0, ls.jsx)("span", {
              children: fJ(wP.baf2PowerCap)
            })]
          }), (xP > 0 || YP > 0) && (0, ls.jsxs)("ul", {
            children: [xP > 0 && (0, ls.jsx)(RS, {
              item: "Charge Vault",
              label: `${(0,df.f)(IP,"Charge Vault")} \xd7${xP}`,
              value: `+${fJ(8e3*xP)}`
            }), YP > 0 && (0, ls.jsx)(RS, {
              item: "Battery Cell",
              label: `${IP("buildAFactory2Game:powerBatteries")} \xd7${YP}`,
              value: `+${fJ(iP)}`
            })]
          })]
        }), (0, ls.jsxs)("section", {
          children: [(0, ls.jsxs)("h3", {
            children: [IP("buildAFactory2Game:powerUsing"), (0, ls.jsx)("span", {
              children: gP(wP.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, ls.jsxs)("ul", {
            children: [0 === LP.length && 0 === DP && 0 === TP && (0, ls.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: IP("buildAFactory2Game:powerNoUsers")
            }), LP.map((PP => {
              let [JP, RP, AP, fP, sP = 1, SP] = PP, GP = RP ? IP(bs[sP - 1], {
                name: (0, df.f)(IP, JP)
              }) : (0, df.f)(IP, JP);
              return void 0 !== SP && (GP = IP("buildAFactory2Game:powerFarmName", {
                name: GP,
                mob: IP(bP(SP))
              })), (0, ls.jsx)(RS, {
                item: JP,
                label: `${GP} \xd7${AP}`,
                note: IP("buildAFactory2Game:powerRunning", {
                  amount: String(fP)
                }),
                value: fP > 0 ? gP(fP * AS(JP, RP, sP, SP), "\u2212") : IP("buildAFactory2Game:powerIdle"),
                dim: 0 === fP
              }, `${JP}|${RP}|${sP}|${SP}`)
            })), DP > 0 && (0, ls.jsx)(RS, {
              item: "Charging Pad",
              label: `${(0,df.f)(IP,"Charging Pad")} \xd7${DP}`,
              value: IP("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), TP > 0 && (0, ls.jsx)(RS, {
              item: "Homestead Core",
              label: IP("buildAFactory2Game:powerCharge"),
              value: gP(TP, "\u2212")
            }), wP.baf2PowerStarved > 0 && (0, ls.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, ls.jsx)(jf.b, {
                name: "triangle-exclamation"
              }), IP("buildAFactory2Game:powerStarved", {
                amount: String(wP.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var sS = RP(6166),
      SS = RP(1784),
      GS = RP(39959);
    class lS extends GS.b {}

    function wS(PP, JP) {
      const RP = () => {
          const RP = PP.get();
          if (!RP || !JP) return RP;
          const [AP, fP, sP] = RP.baf2PowerAt;
          return AP === JP[0] && fP === JP[1] && sP === JP[2] ? RP : null
        },
        [fP, sP] = (0, AP.useState)(RP);
      return (0, AP.useEffect)((() => (sP(RP()), PP.subscribe((() => {
        sP(RP())
      })))), [PP, ...null !== JP && void 0 !== JP ? JP : []]), fP
    }

    function IS(PP) {
      return {
        stored: PP.baf2PowerStored,
        cap: PP.baf2PowerCap,
        madePerS: PP.baf2PowerMadePerS,
        usedPerS: PP.baf2PowerUsedPerS
      }
    }

    function gS(PP) {
      let {
        stored: JP,
        cap: RP
      } = PP;
      return (0, ls.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, ls.jsx)("div", {
          style: {
            width: `${Math.min(100,100*JP/Math.max(1,RP))}%`
          }
        })
      })
    }

    function jS(PP) {
      let {
        figures: JP,
        labelled: RP = !1
      } = PP;
      const {
        t: AP
      } = (0, gf.A)(), fP = JP.madePerS - JP.usedPerS, {
        text: sP,
        draining: SP
      } = function(PP, JP) {
        let {
          stored: RP,
          cap: AP,
          madePerS: fP,
          usedPerS: sP
        } = JP;
        const SP = fP - sP;
        return RP >= AP ? {
          text: PP("buildAFactory2Game:powerFull"),
          draining: !1
        } : SP > .05 ? {
          text: PP("buildAFactory2Game:powerFullIn", {
            time: Ss(PP, (AP - RP) / SP)
          }),
          draining: !1
        } : SP < -.05 ? {
          text: PP("buildAFactory2Game:powerEmptyIn", {
            time: Ss(PP, RP / -SP)
          }),
          draining: !0
        } : {
          text: PP("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(AP, JP);
      return (0, ls.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, ls.jsx)(gS, {
          stored: JP.stored,
          cap: JP.cap
        }), (0, ls.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, ls.jsx)("span", {
            children: AP(RP ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: fJ(JP.stored),
              cap: fJ(JP.cap)
            })
          }), (0, ls.jsxs)("span", {
            className: Gf()("Baf2PowerNet", {
              Draining: SP
            }),
            children: [AP("buildAFactory2Game:powerPerSecond", {
              rate: As(Math.abs(fP), fP < 0 ? "\u2212" : "+")
            }), " \xb7 ", sP]
          })]
        })]
      })
    }

    function vS(PP) {
      let {
        stored: JP,
        cap: RP,
        rates: AP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)();
      return AP ? (0, ls.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, ls.jsx)(jS, {
          figures: {
            stored: JP,
            cap: RP,
            madePerS: AP[0],
            usedPerS: AP[1]
          },
          labelled: !0
        })
      }) : (0, ls.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, ls.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, ls.jsx)(gS, {
            stored: JP,
            cap: RP
          }), (0, ls.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, ls.jsx)("span", {
              children: fP("buildAFactory2Game:powerStoredLabelled", {
                stored: fJ(JP),
                cap: fJ(RP)
              })
            })
          })]
        })
      })
    }

    function yS(PP) {
      let {
        store: JP,
        close: RP
      } = PP;
      const {
        t: AP
      } = (0, gf.A)(), fP = wS(JP);
      return (0, ls.jsx)(sS.e, {
        close: RP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, ls.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              children: [(0, ls.jsx)("h2", {
                id: "baf2PowerTitle",
                children: AP("buildAFactory2Game:powerTitle")
              }), (0, ls.jsx)("p", {
                children: AP("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, ls.jsx)(SS.g, {
              onClick: RP
            })]
          }), fP && (0, ls.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, ls.jsx)(jS, {
              figures: IS(fP)
            }), (0, ls.jsx)(fS, {
              message: fP
            })]
          })]
        })
      })
    }

    function zS(PP) {
      var JP;
      let {
        kind: RP,
        def: fP,
        Ks: sP,
        power: SP,
        stored: GP,
        cap: lP
      } = PP;
      const {
        t: wP
      } = (0, gf.A)(), IP = wS(SP, sP), [gP, jP] = (0, AP.useState)(!1);
      return (0, ls.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, ls.jsx)(es, {
          kind: RP,
          def: fP,
          input: null,
          tier: null !== (JP = null === IP || void 0 === IP ? void 0 : IP.baf2PowerTier) && void 0 !== JP ? JP : 1
        }), (0, ls.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: wP("buildAFactory2Game:powerTitle")
        }), IP && (0, ls.jsx)(jS, {
          figures: IS(IP)
        }), !IP && (0, ls.jsx)(vS, {
          stored: GP,
          cap: lP,
          rates: null
        }), IP && (0, ls.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            jP(!gP)
          },
          "aria-expanded": gP,
          children: wP(gP ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), IP && gP && (0, ls.jsx)(fS, {
          message: IP
        })]
      })
    }
    class pS {
      constructor(PP) {
        this.sendMessageToServer = PP, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(PP, JP) {
        this.sendMessageToServer(PP, JP)
      }
      sendIslandEdit(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = RP, this.send(PP, JP), this.islandEdits.count
      }
      syncIslandEdits(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: RP
        } = this, AP = JP - RP.lastAtMs < Hf.b;
        RP.count = AP ? Math.max(RP.count, PP) : PP
      }
    }
    const xS = (0, AP.createContext)(null);

    function LS() {
      const PP = (0, AP.useContext)(xS);
      if (!PP) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return PP
    }

    function HS(PP, JP) {
      return null !== JP && void 0 !== JP ? JP : 1 === PP
    }

    function ZS(PP, JP) {
      return PP.every((PP => {
        var RP;
        let [AP, , fP] = PP;
        return !HS(fP, null === (RP = JP.get(AP)) || void 0 === RP ? void 0 : RP.jg)
      }))
    }

    function nS(PP, JP, RP) {
      if (0 === PP.size) return PP;
      const AP = new Map(PP);
      for (const [fP, sP] of PP) {
        const PP = JP.find((PP => {
          let [JP] = PP;
          return JP === fP
        }));
        (!PP || sP.jg === (1 === PP[2]) || sP.atMs < RP) && AP.delete(fP)
      }
      return AP
    }

    function DS(PP) {
      var JP;
      let {
        Ks: RP,
        input: fP,
        drops: sP,
        seconds: SP
      } = PP;
      const {
        t: GP
      } = (0, gf.A)(), lP = LS(), [wP, IP] = (0, AP.useState)(new Map);
      (0, AP.useEffect)((() => {
        sP && IP((PP => nS(PP, sP, Date.now() - Hf.b)))
      }), [sP]), (0, AP.useEffect)((() => {
        const PP = function(PP, JP) {
          let RP = null;
          for (const {
              atMs: AP
            }
            of PP.values()) RP = null === RP ? AP : Math.min(RP, AP);
          return null === RP ? null : RP + JP
        }(wP, Hf.b);
        if (null === PP || !sP) return;
        const JP = setTimeout((() => {
          IP((PP => nS(PP, sP, Date.now() - Hf.b)))
        }), Math.max(0, PP - Date.now()) + 1);
        return () => {
          clearTimeout(JP)
        }
      }), [wP, sP]);
      const gP = VP(fP),
        jP = null !== gP && null !== sP && ZS(sP, wP),
        vP = function(PP, JP, RP) {
          return null === PP || null === JP || ZS(JP, RP) ? 0 : MP[QP[PP]]
        }(gP, sP, wP);
      return (0, ls.jsxs)(xs, {
        title: GP("buildAFactory2Game:farmDropsTitle", {
          seconds: SP
        }),
        count: null !== (JP = null === sP || void 0 === sP ? void 0 : sP.length) && void 0 !== JP ? JP : 0,
        children: [vP > 0 && (0, ls.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: GP("buildAFactory2Game:farmDropsPower", {
            power: String(vP)
          })
        }), (null === gP || !sP) && (0, ls.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: GP("buildAFactory2Game:farmDropsEmpty")
        }), jP && (0, ls.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: GP("buildAFactory2Game:farmDropsAllVoided")
        }), null !== gP && (null === sP || void 0 === sP ? void 0 : sP.map((PP => {
          var JP;
          let [AP, fP, sP] = PP;
          const SP = fP < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            gP = HS(sP, null === (JP = wP.get(AP)) || void 0 === JP ? void 0 : JP.jg);
          return (0, ls.jsxs)("li", {
            className: Gf()("Baf2Recipe Baf2FarmDrop", {
              Voided: !gP
            }),
            children: [(0, ls.jsx)(gs, {
              item: AP,
              amount: 1
            }), (0, ls.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, df.f)(GP, AP)
            }), (0, ls.jsx)("span", {
              className: "Baf2FarmRate",
              children: GP(SP, {
                amount: String(fP)
              })
            }), (0, ls.jsx)("button", {
              type: "button",
              className: Gf()("Baf2FarmToggle SmallTextBold", {
                Kept: gP
              }),
              "aria-pressed": gP,
              onClick: () => {
                IP(new Map(wP).set(AP, {
                  jg: !gP,
                  atMs: Date.now()
                })), lP.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [RP[0], RP[1], RP[2]],
                  baf2FarmVoidItem: AP
                })
              },
              children: GP(gP ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, AP)
        })))]
      })
    }
    var TS;
    const hS = String(null !== (TS = TJ.Synthesizer.waterPerOp) && void 0 !== TS ? TS : 0);

    function aS(PP) {
      let {
        Ks: JP,
        taught: RP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)(), sP = LS(), [SP, GP] = (0, AP.useState)(null);
      (0, AP.useEffect)((() => {
        null !== SP && RP === SP && GP(null)
      }), [SP, RP]);
      const lP = null !== SP && void 0 !== SP ? SP : RP;
      let wP = fP("buildAFactory2Game:synthPick");
      return null !== lP && (wP = fP("buildAFactory2Game:synthGrows", {
        name: (0, df.f)(fP, lP),
        input: (0, df.f)(fP, yJ),
        water: hS
      })), (0, ls.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, ls.jsx)("div", {
          className: Gf()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === lP
          }),
          children: wP
        }), (0, ls.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: zJ.map(((PP, RP) => {
            const AP = (0, df.f)(fP, PP),
              SP = PP === lP;
            return (0, ls.jsx)("li", {
              children: (0, ls.jsx)("button", {
                type: "button",
                className: Gf()("Baf2SynthTile", {
                  Selected: SP
                }),
                title: AP,
                "aria-label": AP,
                "aria-pressed": SP,
                onClick: () => {
                  SP || (GP(PP), sP.send("baf2Synth", {
                    baf2SynthAt: [JP[0], JP[1], JP[2]],
                    baf2SynthChoice: RP
                  }))
                },
                children: (0, ls.jsx)(vf.d, {
                  itemName: PP,
                  amount: 0
                })
              })
            }, PP)
          }))
        })]
      })
    }
    const YS = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function iS(PP) {
      let {
        kind: JP,
        tier: RP,
        coupled: AP,
        level: fP,
        slot: sP
      } = PP;
      const {
        t: SP
      } = (0, gf.A)(), lP = AJ(aJ);
      if (!AP && null !== RP && RP < lP) return (0, ls.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, ls.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, ls.jsx)(jf.b, {
            name: "lock"
          })
        }), (0, ls.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: SP("buildAFactory2Game:upgradeLocked")
        }), (0, ls.jsx)("span", {
          className: "Baf2TierTag",
          children: SP("buildAFactory2Game:tierTag", {
            tier: String(lP)
          })
        })]
      });
      const wP = function(PP, JP) {
          if (GP() && "Crusher" !== PP && null !== JP) {
            if (WS(iJ, JP)) return {
              item: iJ,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (WS(YJ, JP)) return {
              item: YJ,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: aJ,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(JP, RP),
        IP = SP(AP ? YS[fP - 1] : wP.emptyKey),
        gP = null !== RP ? function(PP, JP, RP, AP) {
          if (!GP() || !RP || "Crusher" === PP || JP < 10) return null;
          const fP = AJ(iJ);
          if (AP < 3 && fP > 1 && (2 === AP || JP >= fP)) return {
            tier: fP,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const sP = AJ(YJ);
          if (1 === AP && sP > 1) return {
            tier: sP,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(JP, RP, AP, fP) : null;
      return (0, ls.jsxs)("div", {
        className: Gf()("Baf2UpgradeSocket", {
          Fitted: AP
        }),
        children: [(0, ls.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [AP && sP, !AP && (0, ls.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, ls.jsx)(vf.d, {
              itemName: wP.item,
              amount: 0
            })
          })]
        }), (0, ls.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, ls.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: SP("buildAFactory2Game:upgradeTitle")
          }), (0, ls.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: IP
          }), AP && fP >= 2 && "Crusher" === JP && (0, ls.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: SP("buildAFactory2Game:couplerCrusherHint")
          }), gP && null !== RP && RP < gP.tier && (0, ls.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, ls.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, ls.jsx)(jf.b, {
                name: "lock"
              })
            }), SP(gP.lockedKey), (0, ls.jsx)("span", {
              className: "Baf2TierTag",
              children: SP("buildAFactory2Game:tierTag", {
                tier: String(gP.tier)
              })
            })]
          }), gP && null !== RP && RP >= gP.tier && (0, ls.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: SP(gP.nextKey)
          })]
        })]
      })
    }

    function WS(PP, JP) {
      const RP = AJ(PP);
      return RP > 1 && JP >= RP
    }
    var mS = RP(40906);
    const OS = (0, sJ.I)(TJ.Condenser, TJ.Condenser.fluidMade),
      rS = .05;
    class XS extends GS.b {}

    function oS(PP) {
      return As(PP, "")
    }

    function NS(PP, JP, RP) {
      return PP(JP ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: RP
      })
    }

    function cS(PP, JP, RP, AP) {
      return RP <= rS && AP <= rS ? null : AP <= rS || RP <= rS ? NS(PP, JP, AP <= rS ? As(RP, "+") : As(AP, "\u2212")) : PP(JP ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: oS(RP),
        used: oS(AP)
      })
    }

    function FS(PP, JP) {
      return Math.min(100, 100 * PP / Math.max(1, JP))
    }

    function kS(PP) {
      let {
        stored: JP,
        cap: RP,
        netPerS: AP,
        rates: fP,
        cryo: sP
      } = PP;
      const {
        t: SP
      } = (0, gf.A)(), GP = function(PP, JP, RP, AP) {
        return RP <= 0 ? PP("buildAFactory2Game:waterNoStorage") : JP >= RP ? PP("buildAFactory2Game:powerFull") : AP > rS ? PP("buildAFactory2Game:powerFullIn", {
          time: Ss(PP, (RP - JP) / AP)
        }) : AP < -.05 ? JP <= 0 ? PP("buildAFactory2Game:waterEmpty") : PP("buildAFactory2Game:powerEmptyIn", {
          time: Ss(PP, JP / -AP)
        }) : PP("buildAFactory2Game:powerSteady")
      }(SP, JP, RP, AP), lP = RP > 0 && JP < RP && Math.abs(AP) <= rS, wP = SP(sP ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), IP = null !== fP ? `${fP} \xb7 ${GP}` : lP ? wP : `${wP} \xb7 ${GP}`;
      return (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, ls.jsx)("div", {
            style: {
              width: `${FS(JP,RP)}%`
            }
          })
        }), (0, ls.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, ls.jsx)("span", {
            children: RP > 0 && SP("buildAFactory2Game:powerStored", {
              stored: (0, sJ.T)(JP),
              cap: (0, sJ.T)(RP)
            })
          }), (0, ls.jsx)("span", {
            className: Gf()("Baf2WaterNet", {
              Draining: AP < -.05
            }),
            children: IP
          })]
        })]
      })
    }

    function qS(PP) {
      let {
        water: JP,
        at: RP,
        side: AP = null
      } = PP;
      const {
        t: fP
      } = (0, gf.A)(), sP = LS(), [SP, GP, lP] = JP;
      return (0, ls.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, ls.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, ls.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: fP(null === AP ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${AP}`)
          }), (0, ls.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              sP.send(sJ.D, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [RP[0], RP[1], RP[2]],
                baf2WaterOpenCryo: "cryoOut" === AP
              })
            },
            children: fP("buildAFactory2Game:waterDetails")
          })]
        }), (0, ls.jsx)(kS, {
          stored: SP,
          cap: GP,
          netPerS: lP,
          rates: NS(fP, "cryoOut" === AP, As(Math.abs(lP), lP < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === AP
        })]
      })
    }

    function eS(PP, JP) {
      var RP, AP, fP;
      const sP = !0 === JP.baf2WaterCryo,
        SP = null !== (RP = null === (AP = JP.baf2WaterMakers.find((PP => PP[0] === (sP ? sJ.c : "Condenser")))) || void 0 === AP ? void 0 : AP[1]) && void 0 !== RP ? RP : 0,
        GP = [],
        lP = (JP, RP, AP) => {
          JP > 0 && GP.push(PP(1 === JP ? RP : AP, {
            count: String(JP)
          }))
        };
      return sP ? lP(SP, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : lP(SP, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), lP(null !== (fP = JP.baf2WaterPipes) && void 0 !== fP ? fP : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), lP(JP.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), GP.join(" \xb7 ")
    }

    function dS(PP, JP) {
      if (!0 === JP.baf2WaterCryo) return function(PP, JP) {
        const RP = TJ[sJ.c];
        switch (JP.baf2WaterThis) {
          case "pipe":
            return {
              text: PP("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: PP("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: PP("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: PP("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: PP("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: PP("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: PP("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var AP;
            const [fP, sP] = null !== (AP = JP.baf2WaterThisRates) && void 0 !== AP ? AP : [(0, sJ.I)(RP, RP.cryoMade), (0, sJ.I)(RP, RP.powerPerOp)];
            return !0 === JP.baf2WaterDriven ? {
              text: PP("buildAFactory2Game:cryoThisMixerDriven", {
                rate: oS(fP)
              }),
              bad: !1
            } : {
              text: PP("buildAFactory2Game:cryoThisMixer", {
                rate: oS(fP),
                power: oS(sP)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: PP("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(PP, JP);
      const RP = !0 === JP.baf2WaterDriven,
        AP = TJ.Condenser;
      switch (JP.baf2WaterThis) {
        case "pipe":
          return {
            text: PP("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: PP("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: PP("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: PP("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: PP("buildAFactory2Game:waterThisTank", {
              tank: (0, sJ.T)(sJ.x),
              cap: (0, sJ.T)(JP.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var fP;
          const [sP, SP] = null !== (fP = JP.baf2WaterThisRates) && void 0 !== fP ? fP : [OS, (0, sJ.I)(AP, AP.powerPerOp)];
          return RP ? {
            text: PP("buildAFactory2Game:waterThisCondenserDriven", {
              rate: oS(sP)
            }),
            bad: !1
          } : {
            text: PP("buildAFactory2Game:waterThisCondenser", {
              rate: oS(sP),
              power: oS(SP)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: PP("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function KS(PP, JP) {
      const RP = JP.baf2WaterMakers.some((PP => !0 === PP[5]));
      if (!0 === JP.baf2WaterCryo) {
        const AP = JP.baf2WaterUsedPerS - JP.baf2WaterMadePerS,
          fP = RP || AP <= rS ? 0 : (0, sJ.G)(AP);
        return 0 === fP ? null : fP > 1 ? PP("buildAFactory2Game:cryoNextMixers", {
          mixers: String(fP)
        }) : PP("buildAFactory2Game:cryoNextOne")
      }
      const AP = RP ? null : function(PP, JP) {
        const RP = JP - PP;
        return RP <= rS ? null : Math.ceil(RP / OS)
      }(JP.baf2WaterMadePerS, JP.baf2WaterUsedPerS);
      return null === AP ? null : AP > 1 ? PP("buildAFactory2Game:waterNextCondensers", {
        condensers: String(AP)
      }) : PP("buildAFactory2Game:waterNextOne")
    }

    function BS(PP) {
      let {
        item: JP,
        label: RP,
        note: AP,
        value: fP,
        dim: sP,
        bad: SP
      } = PP;
      return (0, ls.jsxs)("li", {
        className: Gf()("Baf2WaterRow", {
          Dim: sP,
          Bad: SP
        }),
        children: [(0, ls.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, ls.jsx)(vf.d, {
            itemName: JP,
            amount: 0
          })
        }), (0, ls.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, ls.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: RP
          }), AP && (0, ls.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: AP
          })]
        }), (0, ls.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: fP
        })]
      })
    }

    function QS(PP) {
      return mS.p[PP] ? PP : "Reactor Port"
    }

    function CS(PP) {
      let {
        message: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)(), AP = !0 === JP.baf2WaterCryo, fP = (PP, JP) => NS(RP, AP, As(PP, JP));
      return (0, ls.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, ls.jsxs)("section", {
          children: [(0, ls.jsxs)("h3", {
            children: [RP("buildAFactory2Game:waterMakes"), (0, ls.jsx)("span", {
              children: fP(JP.baf2WaterMadePerS, "+")
            })]
          }), (0, ls.jsxs)("ul", {
            children: [0 === JP.baf2WaterMakers.length && (0, ls.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: RP(AP ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), JP.baf2WaterMakers.map((PP => {
              let [JP, AP, sP, SP, GP, lP] = PP;
              const wP = RP("buildAFactory2Game:powerRunning", {
                amount: String(sP)
              });
              let IP = GP > 0 ? RP("buildAFactory2Game:waterMakerPower", {
                running: wP,
                power: oS(GP)
              }) : wP;
              return lP && (IP = RP(0 === sP && SP <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, ls.jsx)(BS, {
                item: JP,
                label: `${(0,df.f)(RP,JP)} \xd7${AP}`,
                note: IP,
                value: sP > 0 || lP && SP > 0 ? fP(SP, "+") : RP("buildAFactory2Game:powerIdle"),
                dim: 0 === sP && !lP,
                bad: lP
              }, JP)
            }))]
          })]
        }), (0, ls.jsxs)("section", {
          children: [(0, ls.jsxs)("h3", {
            children: [RP("buildAFactory2Game:waterUses"), (0, ls.jsx)("span", {
              children: fP(JP.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, ls.jsxs)("ul", {
            children: [0 === JP.baf2WaterUsers.length && (0, ls.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: RP(AP ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), JP.baf2WaterUsers.map((PP => {
              let [JP, AP, sP, SP] = PP;
              const GP = mS.p[JP] ? (0, df.f)(RP, JP) : JP;
              return (0, ls.jsx)(BS, {
                item: QS(JP),
                label: AP > 1 ? `${GP} \xd7${AP}` : GP,
                note: SP ? RP("buildAFactory2Game:waterPortFirst") : void 0,
                value: sP > 0 ? fP(sP, "\u2212") : RP("buildAFactory2Game:powerIdle"),
                dim: 0 === sP
              }, JP)
            }))]
          })]
        })]
      })
    }

    function MS(PP) {
      var JP, RP, AP, fP, sP;
      let {
        store: SP,
        close: GP
      } = PP;
      const {
        t: lP
      } = (0, gf.A)(), wP = (0, GS.c)(SP), IP = null !== (JP = null === wP || void 0 === wP ? void 0 : wP.baf2WaterStored) && void 0 !== JP ? JP : 0, gP = null !== (RP = null === wP || void 0 === wP ? void 0 : wP.baf2WaterCap) && void 0 !== RP ? RP : 0, jP = null !== (AP = null === wP || void 0 === wP ? void 0 : wP.baf2WaterMadePerS) && void 0 !== AP ? AP : 0, vP = null !== (fP = null === wP || void 0 === wP ? void 0 : wP.baf2WaterUsedPerS) && void 0 !== fP ? fP : 0, yP = null !== (sP = null === wP || void 0 === wP ? void 0 : wP.baf2WaterNetPerS) && void 0 !== sP ? sP : jP - vP, zP = wP && dS(lP, wP), pP = wP && KS(lP, wP), xP = !0 === (null === wP || void 0 === wP ? void 0 : wP.baf2WaterCryo);
      return (0, ls.jsx)(sS.e, {
        close: GP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, ls.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== wP && gP <= 0 ? (0, ls.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, ls.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, ls.jsx)(vf.d, {
                  itemName: xP ? fR.g : sJ.l,
                  amount: 0
                })
              }), (0, ls.jsxs)("div", {
                children: [(0, ls.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: lP(xP ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), wP && (0, ls.jsx)("p", {
                  children: eS(lP, wP)
                })]
              })]
            }), (0, ls.jsx)(SS.g, {
              onClick: GP
            })]
          }), wP && zP && (0, ls.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, ls.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, ls.jsx)(kS, {
                stored: IP,
                cap: gP,
                netPerS: yP,
                cryo: xP,
                rates: cS(lP, xP, jP, vP)
              })
            }), (0, ls.jsx)("div", {
              className: Gf()("Baf2WaterThis", {
                Bad: zP.bad
              }),
              children: zP.text
            }), wP.baf2WaterDriven && (0, ls.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, ls.jsx)(jf.b, {
                name: "bolt"
              }), lP(xP ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), pP && (0, ls.jsx)("p", {
              className: "Baf2WaterNext",
              children: pP
            }), (0, ls.jsx)(CS, {
              message: wP
            })]
          })]
        })
      })
    }

    function US(PP) {
      let {
        requests: JP,
        children: RP
      } = PP;
      return (0, ls.jsx)(xS.Provider, {
        value: JP,
        children: (0, ls.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: PP => {
            PP.repeat && "Enter" === PP.key && (PP.preventDefault(), PP.stopPropagation())
          },
          children: RP
        })
      })
    }
    class tS {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(PP, JP) {
        const RP = this.get(PP);
        RP && null === JP.opLeftMs && null === JP.fuelLeftMs && JP.status === RP.status ? JP = {
          ...JP,
          opLeftMs: RP.opLeftMs,
          fuelLeftMs: RP.fuelLeftMs,
          burning: RP.burning
        } : this.updates++, this.pos = PP, this.view = JP;
        for (const AP of this.listeners) AP()
      }
      get(PP) {
        return null !== this.pos && this.pos[0] === PP[0] && this.pos[1] === PP[1] && this.pos[2] === PP[2] ? this.view : null
      }
      forget(PP) {
        null !== this.get(PP) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function bS(PP, JP, RP, AP) {
      return "noFuel" === JP && AP && !UJ(TJ[PP]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === JP && !0 === (null === RP || void 0 === RP ? void 0 : RP.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === JP && !0 === (null === RP || void 0 === RP ? void 0 : RP.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === JP && !0 === (null === RP || void 0 === RP ? void 0 : RP.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === JP && !0 === (null === RP || void 0 === RP ? void 0 : RP.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : VS(JP, RP) ? "buildAFactory2Game:machineStatus_noInputShort" : function(PP, JP) {
        const RP = TJ[PP];
        if ("noFuel" === JP && void 0 !== RP.fuels) return UJ(RP) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (RP.mobFarm && ("noInput" === JP || "badInput" === JP)) return `buildAFactory2Game:machineStatus_${JP}MobFarm`;
        if ("outputFull" === JP && (void 0 !== RP.table || RP.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === JP && cJ(RP)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== RP.cryoMade && ("noInput" === JP || "noOutlet" === JP || "fluidFull" === JP)) return `buildAFactory2Game:machineStatus_${JP}Mixer`;
        return `buildAFactory2Game:machineStatus_${JP}`
      }(PP, JP)
    }

    function VS(PP, JP) {
      return "noInput" === PP && null !== JP && void 0 !== JP && JP.input && JP.inputShort ? {
        input: JP.input,
        short: JP.inputShort
      } : null
    }

    function ES(PP) {
      return lf(PP) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== PP.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function uS(PP) {
      const JP = (0, KP.Xe)(PP);
      return `Baf2Pane Baf2Pane${JP.charAt(0).toUpperCase()}${JP.slice(1)}`
    }

    function PG(PP, JP) {
      const [RP, fP] = (0, AP.useState)((() => PP.get(JP)));
      return (0, AP.useEffect)((() => {
        fP(PP.get(JP));
        const RP = PP.subscribe((() => {
          fP(PP.get(JP))
        }));
        return () => {
          RP(), PP.forget(JP)
        }
      }), [PP, ...JP]), RP
    }

    function JG(PP, JP, RP, AP) {
      const fP = TJ[PP],
        sP = JP && fP.couplable ? rJ(fP, RP) : fP,
        SP = null !== AP && QJ(sP) ? function(PP, JP) {
          var RP;
          return null !== (RP = null !== JP && QJ(PP) ? VJ[JP] : void 0) && void 0 !== RP ? RP : PP.opMs
        }(sP, EJ(AP)) : sP.opMs;
      return SP === sP.opMs ? sP : {
        ...sP,
        opMs: SP
      }
    }

    function RG(PP) {
      let {
        running: JP,
        opMs: RP,
        opLeftMs: AP,
        updateCount: fP
      } = PP;
      return (0, ls.jsx)("div", {
        className: Gf()("Baf2MachineProgress", {
          Running: JP
        }),
        children: (0, ls.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: RP / 1e3 + "s",
            animationDelay: null === AP ? void 0 : (AP - RP) / 1e3 + "s"
          }
        }, fP)
      })
    }

    function AG(PP) {
      let {
        running: JP,
        leftMs: RP,
        periodMs: AP,
        updateCount: fP
      } = PP;
      const {
        t: sP
      } = (0, gf.A)(), SP = Math.min(Math.max(null !== RP && void 0 !== RP ? RP : 0, 0), AP), GP = JP && SP > 0, lP = sP("buildAFactory2Game:machineBarFuel");
      return (0, ls.jsx)("div", {
        className: Gf()("Baf2FuelBurn", {
          Draining: GP
        }),
        role: "img",
        title: lP,
        "aria-label": lP,
        children: (0, ls.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: GP ? {
            animationDuration: AP / 1e3 + "s",
            animationDelay: (SP - AP) / 1e3 + "s"
          } : {
            transform: `scaleY(${SP/AP})`
          }
        }, fP)
      })
    }

    function fG(PP, JP, RP) {
      let [AP, fP] = RP;
      const sP = 1 !== AP ? If(JP) : null;
      return {
        amount: AP,
        have: fP,
        item: PP(sP || (0, df.e)(JP))
      }
    }

    function sG(PP) {
      return QJ(PP) ? "buildAFactory2Game:machineBarMining" : CJ(PP) ? "buildAFactory2Game:machineBarCutting" : void 0 !== PP.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function SG(PP) {
      var JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP;
      let {
        kind: ZP,
        Ks: nP,
        store: DP,
        power: TP,
        renderSlot: hP
      } = PP;
      const {
        t: aP
      } = (0, gf.A)(), YP = PG(DP, nP), iP = TJ[ZP], WP = null !== (JP = null === YP || void 0 === YP ? void 0 : YP.coupled) && void 0 !== JP && JP, mP = null !== (RP = null === YP || void 0 === YP ? void 0 : YP.couplerLevel) && void 0 !== RP ? RP : 1, OP = JG(ZP, WP, mP, null !== (AP = null === YP || void 0 === YP || null === (fP = YP.dug) || void 0 === fP ? void 0 : fP.item) && void 0 !== AP ? AP : null), rP = null !== (sP = null === YP || void 0 === YP ? void 0 : YP.status) && void 0 !== sP ? sP : null, XP = null !== (SP = null === YP || void 0 === YP ? void 0 : YP.power) && void 0 !== SP ? SP : null, oP = null !== (GP = null === YP || void 0 === YP ? void 0 : YP.opLeftMs) && void 0 !== GP ? GP : null, NP = null !== (lP = null === YP || void 0 === YP ? void 0 : YP.dug) && void 0 !== lP ? lP : null, cP = null !== NP && QJ(iP) ? VJ[null !== (wP = EJ(NP.item)) && void 0 !== wP ? wP : ""] : void 0, FP = void 0 === cP ? null : 6e4 / cP, kP = null !== (IP = null === YP || void 0 === YP ? void 0 : YP.powerCap) && void 0 !== IP ? IP : 4e3, qP = null !== (gP = null === YP || void 0 === YP ? void 0 : YP.tier) && void 0 !== gP ? gP : null, eP = void 0 !== OP.powerMade, dP = null !== iP.fuelSlot ? hP(iP.fuelSlot) : null, KP = OJ(iP), BP = !WP && !0 === (null === YP || void 0 === YP ? void 0 : YP.fuelFed), QP = !WP && !0 === (null === YP || void 0 === YP ? void 0 : YP.fuelFeeds), CP = null !== iP.fuelSlot && !WP, MP = null !== (jP = null === YP || void 0 === YP ? void 0 : YP.fuelLeftMs) && void 0 !== jP ? jP : null, UP = function(PP, JP, RP) {
        var AP;
        const fP = null === JP ? void 0 : tJ[JP];
        return Math.max(null !== (AP = null !== fP && void 0 !== fP ? fP : RP) && void 0 !== AP ? AP : 0, PP.opMs)
      }(OP, null !== (vP = null === YP || void 0 === YP ? void 0 : YP.burning) && void 0 !== vP ? vP : null, MP), tP = null !== (yP = null === YP || void 0 === YP ? void 0 : YP.fuelKeep) && void 0 !== yP ? yP : null, bP = null === rP ? null : bS(ZP, rP, YP, BP), VP = null === rP ? null : VS(rP, YP);
      return (0, ls.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, ls.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, ls.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: aP((0, df.e)(ZP))
          }), NP && (0, ls.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [aP("Tree Cutter" === ZP ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, ls.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, ls.jsx)(vf.d, {
                itemName: NP.item,
                amount: 0
              })
            }), (0, ls.jsx)(yf.d, {
              text: NP.name
            })]
          }), null !== FP && (0, ls.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: aP("buildAFactory2Game:machineDigsFixed", {
              perMin: String(FP)
            })
          }), (null === YP || void 0 === YP ? void 0 : YP.field) && (0, ls.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, ls.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, ls.jsx)(vf.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), aP("buildAFactory2Game:machineField", {
              planted: String(YP.field[0]),
              ripe: String(YP.field[1])
            })]
          }), (0, ls.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, ls.jsxs)("div", {
              className: Gf()("Baf2MachineColumn", {
                Baf2Burns: CP
              }),
              children: [null !== OP.inputSlot && (0, ls.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, ls.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: aP(ES(OP))
                }), hP(OP.inputSlot)]
              }), null !== iP.fuelSlot && !WP && (0, ls.jsxs)("div", {
                className: Gf()("Baf2MachineSlot", {
                  Baf2FuelFed: BP
                }),
                children: [(0, ls.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [BP && (0, ls.jsx)(jf.b, {
                    name: "fire"
                  }), aP("buildAFactory2Game:machineFuel")]
                }), (0, ls.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, ls.jsx)(AG, {
                    running: "running" === rP,
                    leftMs: MP,
                    periodMs: UP,
                    updateCount: DP.updateCount
                  }), dP]
                })]
              }), null !== iP.fuelSlot && WP && (0, ls.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, ls.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: aP("buildAFactory2Game:machineFuel")
                }), (0, ls.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: aP("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": aP("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, ls.jsx)(jf.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, ls.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, ls.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: aP(sG(OP))
              }), (0, ls.jsx)(RG, {
                running: "running" === rP,
                opMs: OP.opMs,
                opLeftMs: oP,
                updateCount: DP.updateCount
              })]
            }), OP.outputSlots.length > 0 && (0, ls.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, ls.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: aP("buildAFactory2Game:machineOutput")
              }), (0, ls.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: OP.outputSlots.map((PP => (0, ls.jsx)("div", {
                  children: hP(PP)
                }, PP)))
              })]
            }), null !== XP && eP && (0, ls.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, ls.jsx)("div", {
                style: {
                  height: 100 * XP / kP + "%"
                }
              })
            })]
          }), CP && null !== tP && (0, ls.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, ls.jsx)(jf.b, {
              name: "arrows-rotate"
            }), aP(CJ(OP) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(tP)
            })]
          }), (BP || QP) && (0, ls.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, ls.jsx)(jf.b, {
              name: "fire"
            }), aP(BP ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), iP.couplable && (0, ls.jsx)(iS, {
            kind: ZP,
            tier: qP,
            coupled: WP,
            level: mP,
            slot: KP === iP.fuelSlot ? dP : null !== KP ? hP(KP) : null
          }), null !== XP && !eP && !0 === (null === YP || void 0 === YP ? void 0 : YP.reactorPowered) && (0, ls.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: aP("buildAFactory2Game:machineReactorPowered")
          }), null !== XP && !eP && !0 !== (null === YP || void 0 === YP ? void 0 : YP.reactorPowered) && (0, ls.jsx)(vS, {
            stored: XP,
            cap: kP,
            rates: null !== (zP = null === YP || void 0 === YP ? void 0 : YP.powerRates) && void 0 !== zP ? zP : null
          }), (null === YP || void 0 === YP ? void 0 : YP.water) && (0, ls.jsx)(qS, {
            water: YP.water,
            at: nP,
            side: YP.cryo ? "waterIn" : null
          }), (null === YP || void 0 === YP ? void 0 : YP.cryo) && (0, ls.jsx)(qS, {
            water: YP.cryo,
            at: nP,
            side: "cryoOut"
          }), null !== YP && void 0 !== YP && YP.inertCoupler ? (0, ls.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: aP("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, df.f)(aP, YP.inertCoupler)
            })
          }) : null !== bP && (0, ls.jsx)("div", {
            className: Gf()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== rP
            }),
            children: aP(bP, VP ? fG(aP, VP.input, VP.short) : void 0)
          })]
        }), (0, ls.jsxs)("div", {
          className: Gf()("Baf2MachineSide", {
            Baf2SynthSide: cJ(iP)
          }),
          children: [cJ(iP) && (0, ls.jsx)(aS, {
            Ks: nP,
            taught: null !== (pP = null === YP || void 0 === YP ? void 0 : YP.taught) && void 0 !== pP ? pP : null
          }, nP.join(",")), eP && (0, ls.jsx)(zS, {
            kind: ZP,
            def: OP,
            Ks: nP,
            power: TP,
            stored: null !== XP && void 0 !== XP ? XP : 0,
            cap: kP
          }), EP(iP) && (0, ls.jsx)(DS, {
            Ks: nP,
            input: null !== (xP = null === YP || void 0 === YP ? void 0 : YP.input) && void 0 !== xP ? xP : null,
            drops: null !== (LP = null === YP || void 0 === YP ? void 0 : YP.farm) && void 0 !== LP ? LP : null,
            seconds: String(OP.opMs / 1e3)
          }), !eP && !EP(iP) && !cJ(iP) && (0, ls.jsx)(es, {
            kind: ZP,
            def: OP,
            input: null !== (HP = null === YP || void 0 === YP ? void 0 : YP.input) && void 0 !== HP ? HP : null,
            tier: null !== qP && void 0 !== qP ? qP : 1,
            noSeeds: !0 === (null === YP || void 0 === YP ? void 0 : YP.noSeeds)
          })]
        })]
      })
    }

    function GG(PP, JP, RP, AP) {
      var fP;
      const sP = TJ[PP],
        SP = [sP.inputSlot, sP.fuelSlot, ...null !== (fP = sP.inputSlots) && void 0 !== fP ? fP : []].filter((PP => null !== PP));
      return {
        render: fP => {
          let {
            Ks: sP,
            renderSlot: SP
          } = fP;
          return (0, ls.jsx)(US, {
            requests: AP,
            children: (0, ls.jsx)(SG, {
              kind: PP,
              Ks: sP,
              store: JP,
              power: RP,
              renderSlot: SP
            })
          })
        },
        quickMoveRange: SP.length > 0 ? [Math.min(...SP), Math.max(...SP) + 1] : [0, 0],
        className: uS(PP)
      }
    }
    const lG = "Assembler";

    function wG(PP) {
      var JP, RP, AP, fP, sP, SP, GP, lP, wP;
      let {
        Ks: IP,
        store: gP,
        renderSlot: jP
      } = PP;
      const {
        t: vP
      } = (0, gf.A)(), yP = PG(gP, IP), zP = null !== (JP = null === yP || void 0 === yP ? void 0 : yP.tier) && void 0 !== JP ? JP : 1, pP = null !== (RP = null === yP || void 0 === yP ? void 0 : yP.taught) && void 0 !== RP ? RP : null, xP = eJ(lG, {
        coupled: !1,
        taught: pP
      }), LP = null !== (AP = xP.bench) && void 0 !== AP ? AP : null, HP = null !== (fP = null === yP || void 0 === yP ? void 0 : yP.status) && void 0 !== fP ? fP : null, ZP = null !== (sP = null === yP || void 0 === yP ? void 0 : yP.power) && void 0 !== sP ? sP : null, nP = null !== (SP = null === yP || void 0 === yP ? void 0 : yP.powerCap) && void 0 !== SP ? SP : 4e3;
      return (0, ls.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, ls.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, ls.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: vP((0, df.e)(lG))
          }), LP && (0, ls.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [vP("buildAFactory2Game:benchMakes"), (0, ls.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, ls.jsx)(vf.d, {
                itemName: LP.output,
                amount: 0
              })
            }), (null === yP || void 0 === yP ? void 0 : yP.taughtName) && (0, ls.jsx)(yf.d, {
              text: yP.taughtName
            }), LP.outputAmount > 1 && (0, ls.jsxs)("span", {
              children: ["\xd7", LP.outputAmount]
            })]
          }), !LP && (0, ls.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: vP("buildAFactory2Game:benchTeachHint")
          }), (0, ls.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, ls.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (GP = xP.inputSlots) && void 0 !== GP ? GP : []).map(((PP, JP) => {
                const RP = null === LP || void 0 === LP ? void 0 : LP.inputs[JP];
                return (0, ls.jsxs)("div", {
                  className: Gf()("Baf2BenchInput", {
                    Spare: !RP
                  }),
                  children: [(0, ls.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [jP(PP), RP && (0, ls.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, ls.jsx)(vf.d, {
                        itemName: RP.item,
                        amount: 0
                      })
                    })]
                  }), (0, ls.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: RP ? `\xd7${RP.amount}` : "\xa0"
                  })]
                }, PP)
              }))
            }), (0, ls.jsx)(RG, {
              running: "running" === HP,
              opMs: xP.opMs,
              opLeftMs: null !== (lP = null === yP || void 0 === yP ? void 0 : yP.opLeftMs) && void 0 !== lP ? lP : null,
              updateCount: gP.updateCount
            }), (0, ls.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, ls.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: vP("buildAFactory2Game:machineOutput")
              }), (0, ls.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: xP.outputSlots.map((PP => (0, ls.jsx)("div", {
                  children: jP(PP)
                }, PP)))
              })]
            })]
          }), null !== ZP && (0, ls.jsx)(vS, {
            stored: ZP,
            cap: nP,
            rates: null !== (wP = null === yP || void 0 === yP ? void 0 : yP.powerRates) && void 0 !== wP ? wP : null
          }), null !== HP && (0, ls.jsx)("div", {
            className: Gf()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== HP
            }),
            children: vP(bS(lG, HP, yP, !1))
          }), LP && LP.inputs.length > 1 && (0, ls.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: vP("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, ls.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, ls.jsx)(Ks, {
            taught: pP,
            tier: zP
          }), LP && (0, ls.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: vP("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function IG(PP) {
      var JP;
      const RP = null !== (JP = TJ[lG].inputSlots) && void 0 !== JP ? JP : [];
      return {
        render: JP => {
          let {
            Ks: RP,
            renderSlot: AP
          } = JP;
          return (0, ls.jsx)(wG, {
            Ks: RP,
            store: PP,
            renderSlot: AP
          })
        },
        quickMoveRange: [Math.min(...RP), Math.max(...RP) + 1],
        className: uS(lG)
      }
    }
    var gG = RP(115),
      jG = RP(1357),
      vG = RP(3587);
    const yG = 600,
      zG = .5,
      pG = 4,
      xG = 1200,
      LG = 140,
      HG = 100,
      ZG = 32,
      nG = 16,
      DG = 100.5,
      TG = 90,
      hG = 1.5,
      aG = 50;

    function YG(PP) {
      switch (ZR(PP)) {
        case "Fuel Rod":
          return 1;
        case "Graphite Block":
          return 2;
        case "Coolant Channel":
          return 3;
        default:
          return 0
      }
    }
    const iG = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function WG(PP) {
      const JP = Math.ceil(60 * PP / HG);
      return {
        fuel: Math.max(ZG, JP),
        waste: Math.max(nG, JP)
      }
    }

    function mG(PP, JP, RP) {
      const [AP, fP, sP] = [PP - 2, JP - 2, RP - 2];
      return 2 * (AP * fP + fP * sP + sP * AP) * LG
    }

    function OG(PP, JP, RP) {
      return Math.max(0, PP - 2) * Math.max(0, JP - 2) * Math.max(0, RP - 2)
    }

    function rG(PP, JP) {
      const [RP, AP, fP] = PP, sP = RP * AP * fP, SP = new Float32Array(sP);
      let GP = 0,
        lP = 0,
        wP = 0,
        IP = 0,
        gP = 0;
      const jP = (PP, sP, SP) => PP < 0 || PP >= RP || sP < 0 || sP >= AP || SP < 0 || SP >= fP ? 0 : JP[(sP * fP + SP) * RP + PP];
      for (let pP = 0; pP < AP; pP++)
        for (let PP = 0; PP < fP; PP++)
          for (let AP = 0; AP < RP; AP++) {
            const sP = (pP * fP + PP) * RP + AP,
              vP = JP[sP];
            if (1 === vP) {
              GP++;
              let JP = 0;
              for (const [RP, fP, sP] of iG) {
                const SP = jP(AP + RP, pP + fP, PP + sP);
                1 !== SP && 2 !== SP || JP++
              }
              SP[sP] = yG * (1 + zG * Math.min(JP, pG)), IP += SP[sP]
            } else if (2 === vP) lP++;
            else if (3 === vP) {
              wP++;
              iG.some((JP => {
                let [RP, fP, sP] = JP;
                return 1 === jP(AP + RP, pP + fP, PP + sP)
              })) && (gP += xG)
            }
          }
      const vP = mG(RP + 2, AP + 2, fP + 2),
        yP = Math.min(IP, gP, vP),
        zP = GP > 0 ? IP * HG / GP : 0;
      return {
        rods: GP,
        graphite: lP,
        channels: wP,
        fuelHeat: IP,
        cooling: gP,
        size: vP,
        max: yP,
        vol: sP,
        powerPerUnit: zP,
        pelletsPerMin: zP > 0 ? yP / zP * 60 : 0,
        waterPerS: yP * sJ.t,
        rodHeat: SP
      }
    }
    const XG = 0,
      oG = 1,
      NG = 6,
      cG = 7,
      FG = 8;

    function kG(PP, JP) {
      const [RP, AP, fP] = PP, sP = new Uint8Array(RP * AP * fP), SP = (PP, sP, SP) => PP < 0 || PP >= RP || sP < 0 || sP >= AP || SP < 0 || SP >= fP ? 0 : JP[(sP * fP + SP) * RP + PP];
      for (let GP = 0; GP < AP; GP++)
        for (let PP = 0; PP < fP; PP++)
          for (let AP = 0; AP < RP; AP++) {
            const lP = (GP * fP + PP) * RP + AP,
              wP = JP[lP];
            if (1 === wP) {
              let JP = 0;
              for (const [RP, fP, sP] of iG) {
                const lP = SP(AP + RP, GP + fP, PP + sP);
                JP += 1 === lP || 2 === lP ? 1 : 0
              }
              sP[lP] = oG + Math.min(JP, pG)
            } else if (3 === wP) {
              const JP = iG.some((JP => {
                let [RP, fP, sP] = JP;
                return 1 === SP(AP + RP, GP + fP, PP + sP)
              }));
              sP[lP] = JP ? NG : cG
            } else 2 === wP && (sP[lP] = FG)
          }
      return sP
    }

    function qG(PP) {
      return PP.fuelHeat <= PP.cooling && PP.fuelHeat <= PP.size ? "fuel" : PP.cooling <= PP.size ? "cooling" : "size"
    }
    const eG = TG;

    function dG(PP, JP, RP) {
      return Math.round(PP * JP * RP * 25e3 * (1 + .25 * (Math.min(PP, JP, RP) - 2)))
    }

    function KG(PP) {
      return Math.max(0, Math.min(sJ.e, PP))
    }

    function BG(PP, JP, RP) {
      const AP = JP * KG(RP);
      return PP <= 0 ? 0 : AP > 0 ? Math.min(200, 100 * PP / AP) : 200
    }

    function QG(PP, JP) {
      const RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? hG : 1;
      return Math.min(PP.fuelHeat * RP, PP.cooling * KG(JP), PP.size * RP)
    }

    function CG(PP) {
      return 2 + PP / 10
    }
    const MG = "buildAFactory2Game:";

    function UG(PP) {
      var JP;
      return null !== (JP = PP.baf2RxMood) && void 0 !== JP ? JP : function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const RP = [
          ["calm", 50],
          ["warm", eG],
          ["hot", DG]
        ];
        for (const [AP, fP] of RP)
          if (PP < fP + (AP === JP ? 3 : 0)) return AP;
        return "alarm"
      }(PP.baf2RxHeat)
    }
    const tG = 120;

    function bG(PP) {
      const JP = PP.baf2RxState;
      if ("running" === JP && PP.baf2RxHeat > DG) return {
        label: `${MG}rxState_tooHot`,
        tone: "bad",
        fix: `${MG}rxFix_tooHot`
      };
      switch (JP) {
        case "running":
          return {
            label: `${MG}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${MG}rxState_idle`, tone: "off", fix: `${MG}rxFix_idle`
          };
        case "scram":
          return {
            label: `${MG}rxState_scram`, tone: "off", fix: PP.baf2RxHeat < aG ? `${MG}rxFix_scramCool` : `${MG}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${MG}rxState_${JP}`, tone: "off", fix: `${MG}rxFix_${JP}`
          };
        case "melted":
          return {
            label: `${MG}rxState_melted`, tone: "bad", fix: `${MG}rxFix_melted`
          };
        default:
          return {
            label: `${MG}rxState_${JP}`, tone: "warn", fix: `${MG}rxFix_${JP}`
          }
      }
    }

    function VG(PP) {
      const [JP, RP, AP] = PP.baf2RxStats;
      return {
        fuelHeat: JP,
        cooling: RP * (PP.baf2RxCryo ? Math.max(1, KG(PP.baf2RxWater / 100)) : 1),
        size: AP
      }
    }

    function EG(PP) {
      var JP;
      const RP = "idle" === PP.baf2RxState || "running" === PP.baf2RxState && PP.baf2RxHeat <= DG || "scram" === PP.baf2RxState && PP.baf2RxHeat < aG;
      if (0 === (PP.baf2RxFlags & dP) || !PP.baf2RxFormed || !RP) return null;
      const {
        fuelHeat: AP,
        cooling: fP,
        size: sP
      } = VG(PP), SP = Math.min(AP, fP, sP), GP = qG({
        fuelHeat: AP,
        cooling: fP,
        size: sP
      }), lP = "cooling" === GP && !0 === PP.baf2RxCryoOpen && !PP.baf2RxCryo, wP = null !== (JP = PP.baf2RxCells) && void 0 !== JP ? JP : "", IP = ("fuel" === GP || "cooling" === GP && !0 === PP.baf2RxCryo) && wP.length > 0 && !wP.includes(String(0)), gP = lP ? "Cryo" : "scram" === PP.baf2RxState ? "Off" : "";
      return SP < 12e3 ? {
        key: `${MG}rxGrow_${IP?"full":GP}${gP}`,
        amount: SP
      } : null
    }

    function uG(PP, JP) {
      return PP[0] === JP[0] && PP[1] === JP[1] && PP[2] === JP[2]
    }

    function Pl(PP) {
      return [...PP].sort(((PP, JP) => Number(JP[2] < JP[1]) - Number(PP[2] < PP[1])))
    }

    function Jl(PP, JP) {
      return JP.some((JP => {
        let [RP, AP] = JP;
        return !(AP <= 0) && ["edge", "cap", "wall", "inside"].some((JP => RP === tR(PP, JP)))
      }))
    }

    function Rl(PP, JP, RP) {
      const AP = PP.baf2RxFuel - PP.baf2RxPu > 0 ? RP : 0;
      return {
        full: PP.baf2RxWaste > JP - 3,
        fullInS: AP > 0 ? Math.max(0, JP - PP.baf2RxWaste) / AP : null
      }
    }
    const Al = {
      frame: {
        size: .4,
        colour: [.2, .24, .32],
        alpha: .55
      },
      casing: {
        size: .4,
        colour: [.9, .94, 1],
        alpha: .55
      },
      cell: {
        size: .35,
        colour: [1, .82, .3],
        alpha: .55
      },
      rod: {
        size: .3,
        colour: [.71, 1, .23],
        alpha: .55
      },
      channel: {
        size: .3,
        colour: [.25, .82, .94],
        alpha: .55
      },
      graphite: {
        size: .3,
        colour: [.12, .12, .14],
        alpha: .6
      },
      wrong: {
        size: 1.04,
        colour: [1, .22, .18],
        alpha: .35
      }
    };

    function fl(PP) {
      return sl[PP]
    }
    const sl = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Sl(PP) {
      let [JP, RP, AP] = PP;
      return Math.ceil(mG(JP, RP, AP) * sJ.t)
    }

    function Gl(PP, JP) {
      return "battery" === PP ? JP[0] * JP[1] * JP[2] : function(PP) {
        let [JP, RP, AP] = PP;
        return JP * RP * AP - Math.max(0, JP - 2) * Math.max(0, RP - 2) * Math.max(0, AP - 2)
      }(JP) - 1
    }

    function ll(PP) {
      const JP = Math.max(0, PP);
      if (JP < 10) return String(Math.round(10 * JP) / 10);
      if (JP < 1e4) return Math.round(JP).toLocaleString("en-US");
      if (JP < 1e6) return `${JP<1e5?(Math.floor(JP/100)/10).toFixed(1):Math.floor(JP/1e3)}k`;
      const RP = JP / 1e6;
      return `${RP<10?(Math.floor(100*RP)/100).toFixed(2):RP<100?(Math.floor(10*RP)/10).toFixed(1):Math.floor(RP)}M`
    }

    function wl(PP) {
      return PP <= 0 ? "0" : PP >= 10 ? String(Math.round(PP)) : PP.toFixed(PP >= 1 ? 1 : 2)
    }

    function Il(PP) {
      const JP = dR(PP, 0),
        RP = dR(PP, FR(PP) - 1);
      return {
        lo: [Math.min(JP[0], RP[0]), Math.min(JP[1], RP[1]), Math.min(JP[2], RP[2])],
        hi: [Math.max(JP[0], RP[0]) + 1, Math.max(JP[1], RP[1]) + 1, Math.max(JP[2], RP[2]) + 1]
      }
    }
    const gl = "buildAFactory2Game:",
      jl = [`${gl}colNorth`, `${gl}colEast`, `${gl}colSouth`, `${gl}colWest`];

    function vl(PP) {
      return function(PP) {
        if (!Number.isFinite(PP)) return "";
        const JP = Math.max(1, Math.round(PP));
        if (JP < 60) return `${JP}s`;
        const RP = JP % 60;
        return 0 === RP ? JP / 60 + "m" : `${Math.floor(JP/60)}m ${RP}s`
      }(function(PP) {
        const JP = bR.FOCUS_BY_LASERS[Math.max(0, Math.min(4, PP))];
        return JP > 0 ? bR.NOVA_FOCUS / JP : 1 / 0
      }(PP))
    }

    function yl(PP) {
      const JP = Math.abs(Math.round(PP));
      return JP < 1e3 ? Math.round(PP).toLocaleString("en-US") : JP < 1e6 ? `${JP<1e5?(PP/1e3).toFixed(1).replace(/\.0$/,""):Math.round(PP/1e3)}k` : `${(PP/1e6).toFixed(JP<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function zl(PP, JP, RP) {
      if (RA(JP) >= 0) {
        const JP = function(PP, JP) {
          return PP.find((PP => {
            let {
              focus: RP
            } = PP;
            return RP[0] === JP[0] && RP[2] === JP[2] && (JP[1] === RP[1] || JP[1] === RP[1] - 1)
          }))
        }(PP, RP);
        if (!JP) return null;
        const fP = function(PP) {
          let JP = 0,
            RP = 0;
          for (let AP = 0; AP < 4; AP++) JP += PP.laser[AP] ? 1 : 0, RP += PP.live[AP] ? 1 : 0;
          return {
            lasers: JP,
            live: RP,
            focusPerS: bR.FOCUS_BY_LASERS[RP],
            drawPerS: bR.LASER_DRAW * RP
          }
        }({
          laser: JP.lasers,
          live: JP.live
        });
        if (0 === fP.lasers || "noLasers" === JP.state) return {
          key: `${gl}lookColNoLasers`
        };
        if (0 === fP.live) return {
          key: `${gl}lookColOff_blocked`
        };
        if (!(JP.on && fP.live > 0) && ("running" !== (AP = JP.state) && "slowed" !== AP)) return {
          key: `${gl}lookColOff_${JP.state}`
        };
        if (fP.live < fP.lasers) return {
          key: `${gl}lookColLasersSome`,
          params: {
            lasers: String(fP.lasers),
            live: String(fP.live)
          }
        };
        const sP = JP.open.filter(Boolean).length;
        return sP < 4 ? {
          key: `${gl}lookColLasersSpots`,
          params: {
            live: String(fP.live),
            spots: String(sP),
            time: vl(fP.live)
          }
        } : {
          key: `${gl}lookColLasers`,
          params: {
            live: String(fP.live),
            time: vl(fP.live)
          }
        }
      }
      var AP;
      if (!AA(JP)) return null;
      const fP = function(PP, JP) {
        for (const RP of PP) {
          const PP = GA(RP.focus, [JP[0], JP[1], JP[2]]);
          if (PP && PP.qS === bR.LASER_D && RP.lasers[PP.dir]) return {
            entry: RP,
            dir: PP.dir
          }
        }
        return null
      }(PP, RP);
      if (!fP) return {
        key: `${gl}lookLaserNoCollider`
      };
      const {
        entry: sP,
        dir: SP
      } = fP;
      return sP.open[SP] ? sP.live[SP] ? {
        key: sP.on ? `${gl}lookLaserFiring` : `${gl}lookLaserReady`
      } : {
        key: `${gl}lookLaserBlocked`
      } : {
        key: `${gl}lookLaserClosed`
      }
    }

    function pl(PP, JP) {
      const RP = [];
      for (let AP = 1; AP < bR.LASER_D; AP++) PP & 1 << JP * (bR.LASER_D - 1) + AP - 1 && RP.push(AP);
      return RP
    }
    const xl = {
      firing: `${gl}colSlotFiring`,
      ready: `${gl}colSlotReady`,
      blocked: `${gl}colSlotBlocked`,
      empty: `${gl}colSlotEmpty`,
      closed: `${gl}colSlotClosed`
    };

    function Ll(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const sP = wJ(PP),
        SP = wJ(JP),
        GP = wJ(RP),
        lP = GP.filter(Boolean).length,
        wP = sP.filter(Boolean).length,
        IP = [0, 1, 2, 3].map((PP => SP[PP] ? sP[PP] ? GP[PP] ? AP ? "firing" : "ready" : "blocked" : (PP => pl(fP, PP).length > 0)(PP) ? "blocked" : "empty" : "closed")),
        gP = IP.indexOf("blocked"),
        jP = gP < 0 && wP > 0 ? IP.indexOf("empty") : -1;
      return IP.map(((PP, JP) => {
        const RP = JP === gP ? {
          key: `${gl}colSlotClear`
        } : JP === jP ? {
          key: `${gl}colSlotAdd`,
          params: {
            time: vl(Math.min(4, lP + 1))
          }
        } : null;
        return {
          dir: JP,
          tone: PP,
          title: {
            key: "blocked" !== PP || sP[JP] ? xl[PP] : `${gl}colSlotGap`,
            keys: {
              dir: jl[JP]
            }
          },
          hint: RP
        }
      }))
    }

    function Hl(PP) {
      var JP;
      return "noPower" === PP.baf2ColState && PP.baf2ColRxState ? bG({
        baf2RxState: PP.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (JP = PP.baf2ColRxHeat) && void 0 !== JP ? JP : 0
      }) : null
    }

    function Zl(PP) {
      const JP = wJ(PP.baf2ColSpots).filter(Boolean).length,
        RP = wJ(PP.baf2ColLive);
      let AP = 0,
        fP = 0;
      return wJ(PP.baf2ColLasers).forEach(((PP, JP) => {
        PP && (AP++, fP += RP[JP] ? 0 : 1)
      })), fP > 0 ? {
        key: `${gl}colSubSome`,
        params: {
          blocked: String(fP),
          lasers: String(AP)
        }
      } : JP < 4 ? {
        key: `${gl}colSubSpots`,
        params: {
          lasers: String(AP),
          spots: String(JP)
        }
      } : {
        key: `${gl}colSub`,
        params: {
          lasers: String(AP)
        }
      }
    }

    function nl(PP) {
      const JP = Hl(PP);
      if ("idle" === PP.baf2ColRxState && JP) return {
        key: `${gl}colState_noPowerIdle`
      };
      if (JP) return {
        key: `${gl}colState_noPowerReactor`,
        keys: {
          state: JP.label
        }
      };
      if ("noInput" !== PP.baf2ColState) return {
        key: `${gl}colState_${PP.baf2ColState}`
      };
      const RP = String(Math.max(0, bR.NOVA_SA - PP.baf2ColSa)),
        AP = String(Math.max(0, bR.NOVA_GD - PP.baf2ColGd));
      return "0" !== RP && "0" !== AP ? {
        key: `${gl}colState_noInput`,
        params: {
          sa: RP,
          gd: AP
        }
      } : "0" !== RP ? {
        key: `${gl}colState_noStarAlloy`,
        params: {
          sa: RP
        }
      } : "0" !== AP ? {
        key: `${gl}colState_noGlowDust`,
        params: {
          gd: AP
        }
      } : {
        key: `${gl}colState_running`
      }
    }

    function Dl(PP) {
      return PP.baf2ColP < 0 ? `${gl}colNext` : function(PP) {
        const JP = PP.baf2ColState;
        return PP.baf2ColP >= 0 && ("blocked" === JP || "noLasers" === JP || "noPower" === JP)
      }(PP) ? `${gl}colStalled` : null === Tl(PP) ? `${gl}colMaking` : `${gl}colNovaIn`
    }

    function Tl(PP) {
      if (PP.baf2ColP < 0 || PP.baf2ColWant <= 0) return null;
      const JP = PP.baf2ColFocusPerS * Math.min(1, PP.baf2ColDraw / PP.baf2ColWant);
      return JP > 0 ? Math.max(0, bR.NOVA_FOCUS - PP.baf2ColP) / JP : null
    }

    function hl(PP, JP) {
      const RP = [];
      for (let AP = 1; AP <= 3; AP++) {
        const fP = [PP[0], PP[1] - AP, PP[2]];
        if (!JP(fP)) return RP;
        RP.push(fP)
      }
      return []
    }

    function al(PP, JP) {
      const RP = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let AP = 0; AP < 4; AP++) {
        const fP = AP,
          sP = SA(PP.focus, fP, bR.LASER_D);
        if (PP.lasers[AP] || !PP.open[AP] || !JP(sP)) continue;
        const SP = [];
        for (let RP = 1; RP < bR.LASER_D; RP++) {
          const AP = SA(PP.focus, fP, RP);
          JP(AP) || SP.push(AP)
        }
        RP.supports.push(...hl(sP, JP)), 0 === SP.length ? RP.free.push(sP) : (RP.blocked.push(sP), RP.gaps.push(...SP))
      }
      return RP
    }
    const Yl = bR.LASER_D - .25,
      il = 4,
      Wl = 2,
      ml = 16;
    const Ol = {
        colours: [
          [90, 255, 60],
          [30, 200, 40]
        ],
        alpha: .9,
        size: [.07, .14],
        life: [.8, 1.4],
        power: [.2, .45],
        lift: .5,
        spread: .35,
        count: 2,
        blendMode: vG.g.Standard,
        soft: !0
      },
      rl = {
        green: Ol,
        pink: {
          ...Ol,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Xl(PP, JP) {
      const RP = {
        ...JP.params
      };
      for (const [fP, sP] of Object.entries(null !== (AP = JP.keys) && void 0 !== AP ? AP : {})) {
        var AP;
        RP[fP] = PP(sP)
      }
      return RP
    }
    const ol = "buildAFactory2Game:",
      Nl = 2 * bR.LASER_D + 1,
      cl = bR.LASER_D;

    function Fl(PP) {
      return PP(`${ol}colFocusTip`, {
        need: yl(bR.NOVA_FOCUS)
      })
    }

    function kl(PP, JP) {
      return PP(JP.key, Xl(PP, JP))
    }

    function ql(PP) {
      const JP = PP.getStatus();
      return {
        status: JP,
        entry: JP ? PP.entryAtRoot(JP.baf2ColAt) : void 0
      }
    }

    function el(PP, JP) {
      return {
        left: 100 * (cl + PP) / Nl + "%",
        top: 100 * (cl + JP) / Nl + "%"
      }
    }

    function dl(PP) {
      let {
        status: JP,
        entry: RP
      } = PP;
      const AP = wJ(JP.baf2ColLasers),
        fP = wJ(JP.baf2ColSpots),
        sP = wJ(JP.baf2ColLive),
        SP = !0 === (null === RP || void 0 === RP ? void 0 : RP.on),
        GP = bR.LASER_D,
        lP = [];
      for (let vP = 0; vP < 4; vP++) {
        const [PP, , JP] = sA[vP];
        if (sP[vP]) {
          const RP = 100 * (GP - 1) / Nl,
            AP = PP + JP > 0 ? 100 * (cl + 1) / Nl : 100 * (cl - (GP - 1)) / Nl,
            fP = 100 * (cl + .35) / Nl,
            sP = 30 / Nl,
            wP = 0 !== PP ? {
              left: `${AP}%`,
              width: `${RP}%`,
              top: `${fP}%`,
              height: `${sP}%`
            } : {
              top: `${AP}%`,
              height: `${RP}%`,
              left: `${fP}%`,
              width: `${sP}%`
            };
          lP.push((0, ls.jsx)("i", {
            className: Gf()("Baf2ColDiagramBeam", {
              Off: !SP
            }),
            style: wP
          }, `beam${vP}`))
        }
        const RP = AP[vP] ? "Baf2ColDiagramLaser" : fP[vP] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        lP.push((0, ls.jsx)("i", {
          className: RP,
          style: el(PP * GP, JP * GP)
        }, `spot${vP}`))
      }
      for (let vP = 0; vP < 4; vP++) {
        if (AP[vP] || !fP[vP]) continue;
        const [PP, , RP] = sA[vP];
        for (const AP of pl(null !== (wP = JP.baf2ColGaps) && void 0 !== wP ? wP : 0, vP)) {
          var wP;
          lP.push((0, ls.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: el(PP * AP, RP * AP)
          }, `gap${vP},${AP}`))
        }
      }
      for (const [vP, , yP] of null !== (IP = null === RP || void 0 === RP ? void 0 : RP.blockers) && void 0 !== IP ? IP : []) {
        var IP, gP, jP;
        const PP = vP - (null !== (gP = null === RP || void 0 === RP ? void 0 : RP.focus[0]) && void 0 !== gP ? gP : 0),
          JP = yP - (null !== (jP = null === RP || void 0 === RP ? void 0 : RP.focus[2]) && void 0 !== jP ? jP : 0);
        lP.push((0, ls.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: el(PP, JP)
        }, `block${PP},${JP}`))
      }
      return (0, ls.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [lP, (0, ls.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Kl(PP) {
      let {
        status: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)(), AP = wJ(JP.baf2ColLive).filter(Boolean).length;
      return (0, ls.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, ls.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Fl(RP),
          children: RP(`${ol}colLadder`)
        }), (0, ls.jsx)("ul", {
          children: [1, 2, 3, 4].map((PP => (0, ls.jsx)("li", {
            className: Gf()({
              On: PP === AP
            }),
            children: RP(`${ol}colLadderChip`, {
              lasers: String(PP),
              time: vl(PP)
            })
          }, PP)))
        })]
      })
    }

    function Bl(PP) {
      let {
        item: JP,
        held: RP,
        need: AP,
        cap: fP
      } = PP;
      const {
        t: sP
      } = (0, gf.A)(), SP = Math.min(RP, AP);
      return (0, ls.jsxs)("li", {
        className: Gf()("Baf2ColTile", {
          Short: RP < AP
        }),
        children: [(0, ls.jsx)(Ql, {
          item: JP
        }), (0, ls.jsx)("b", {
          className: "Baf2ColTileValue",
          children: sP(`${ol}colOutOf`, {
            amount: String(SP),
            cap: String(AP)
          })
        }), (0, ls.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, ls.jsx)("i", {
            style: {
              width: 100 * SP / AP + "%"
            }
          })
        }), RP > AP && (0, ls.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: sP(`${ol}colIntakeHeld`, {
            amount: String(RP),
            cap: String(fP)
          })
        })]
      })
    }

    function Ql(PP) {
      let {
        item: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)();
      return (0, ls.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, ls.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, ls.jsx)(vf.d, {
            itemName: JP,
            amount: 0
          })
        }), (0, ls.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, df.f)(RP, JP)
        })]
      })
    }

    function Cl(PP) {
      switch (PP.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Ml(PP) {
      var JP, RP, fP;
      let {
        store: sP,
        close: SP
      } = PP;
      const {
        t: GP
      } = (0, gf.A)(), lP = LS(), {
        status: wP,
        entry: IP
      } = function(PP) {
        const [JP, RP] = (0, AP.useState)((() => ql(PP)));
        return (0, AP.useEffect)((() => (RP(ql(PP)), PP.subscribe((() => {
          RP(ql(PP))
        })))), [PP]), JP
      }(sP), [gP, jP] = (0, AP.useState)(null), vP = null === wP || void 0 === wP ? void 0 : wP.baf2ColHold;
      (0, AP.useEffect)((() => {
        jP(null)
      }), [vP]);
      const yP = (0, AP.useRef)({
          p: -1,
          n: 0
        }),
        zP = null !== (JP = null === wP || void 0 === wP ? void 0 : wP.baf2ColP) && void 0 !== JP ? JP : -1;
      zP < yP.current.p && yP.current.n++, yP.current.p = zP;
      const pP = (0, AP.useRef)(null),
        [xP] = (0, AP.useState)((() => {
          return (PP = sP.heldAtOpen()) === uR || PP === PA ? {
            key: `${gl}colBeltItIn`,
            item: PP
          } : null;
          var PP
        }));
      if (!wP) return null;
      const LP = wP.baf2ColMember,
        HP = wP.baf2ColP >= 0,
        ZP = function(PP, JP) {
          if (PP.baf2ColP >= 0 && PP.baf2ColDraw > 0) {
            const JP = PP.baf2ColWant > 0 ? Math.min(1, PP.baf2ColDraw / PP.baf2ColWant) : 0;
            return {
              focus: PP.baf2ColFocusPerS * JP,
              draw: PP.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === PP.baf2ColState && JP && JP.draw > 0 ? {
            ...JP,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(wP, pP.current);
      pP.current = ZP.draw > 0 ? ZP : null;
      const nP = "slowed" === wP.baf2ColState || "noPower" === wP.baf2ColState,
        DP = Tl(wP),
        TP = null !== gP && void 0 !== gP ? gP : wP.baf2ColHold,
        hP = function(PP) {
          var JP, RP;
          return "idle" === PP.baf2ColRxState ? null : null !== (JP = null === (RP = Hl(PP)) || void 0 === RP ? void 0 : RP.fix) && void 0 !== JP ? JP : null
        }(wP),
        aP = null === hP && null === xP ? function(PP) {
          var JP;
          const RP = PP.baf2ColSentTo;
          if (!RP) return null;
          const AP = null !== (JP = PP.baf2ColSentHeld) && void 0 !== JP ? JP : null;
          return {
            key: null === AP ? `${gl}colNovaSentToMachine` : `${gl}colNovaSentTo`,
            target: RP,
            held: AP
          }
        }(wP) : null,
        YP = HP ? GP(`${ol}colFocusOf`, {
          focus: yl(wP.baf2ColP),
          need: yl(bR.NOVA_FOCUS)
        }) : null;
      return (0, ls.jsx)(sS.e, {
        close: SP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, ls.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, ls.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, ls.jsx)(vf.d, {
                  itemName: VR,
                  amount: 0
                })
              }), (0, ls.jsxs)("div", {
                children: [(0, ls.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, df.f)(GP, VR)
                }), (0, ls.jsx)("p", {
                  children: kl(GP, Zl(wP))
                })]
              })]
            }), (0, ls.jsx)(SS.g, {
              onClick: SP
            })]
          }), (0, ls.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, ls.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, ls.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, ls.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: GP(Dl(wP), {
                    time: null === DP ? "" : Ss(GP, DP)
                  })
                }), (0, ls.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, ls.jsx)("i", {
                    style: {
                      width: (HP ? 100 * wP.baf2ColP / bR.NOVA_FOCUS : 0) + "%"
                    }
                  }, yP.current.n)
                }), (0, ls.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, ls.jsxs)("span", {
                    title: Fl(GP),
                    children: [(0, ls.jsx)("b", {
                      children: yl(ZP.focus)
                    }), " ", GP(`${ol}colFocusPerS`)]
                  }), (0, ls.jsxs)("span", {
                    className: Gf()("Baf2ColDraw", {
                      Short: nP
                    }),
                    children: [(0, ls.jsx)(jf.b, {
                      name: "bolt"
                    }), nP ? GP(`${ol}colDrawOf`, {
                      draw: yl(wP.baf2ColDraw),
                      want: yl(wP.baf2ColWant)
                    }) : GP(`${ol}colPowerPerS`, {
                      rate: yl(ZP.draw)
                    })]
                  }), null !== YP && (0, ls.jsx)("span", {
                    className: "Soft",
                    children: YP
                  })]
                })]
              }), (0, ls.jsx)("p", {
                className: Gf()("Baf2ColState", Cl(wP)),
                children: kl(GP, nl(wP))
              }), null !== hP && (0, ls.jsx)("p", {
                className: "Baf2ColStateFix",
                children: GP(hP)
              }), null === hP && null !== xP && (0, ls.jsx)("p", {
                className: "Baf2ColStateFix",
                children: GP(xP.key, {
                  item: (0, df.f)(GP, xP.item)
                })
              }), aP && (0, ls.jsx)("p", {
                className: "Baf2ColStateFix",
                children: GP(aP.key, {
                  target: (0, df.f)(GP, aP.target),
                  amount: String(null !== (RP = aP.held) && void 0 !== RP ? RP : 0)
                })
              }), (0, ls.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, ls.jsx)(Bl, {
                  item: uR,
                  held: wP.baf2ColSa,
                  need: bR.NOVA_SA,
                  cap: bR.SA_CAP
                }), (0, ls.jsx)(Bl, {
                  item: PA,
                  held: wP.baf2ColGd,
                  need: bR.NOVA_GD,
                  cap: bR.GD_CAP
                }), (0, ls.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, ls.jsx)(Ql, {
                    item: "Nova Matter"
                  }), (0, ls.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: GP(`${ol}colNovaHeld`, {
                      amount: String(wP.baf2ColOut),
                      cap: String(bR.OUT_CAP)
                    })
                  }), LP && (0, ls.jsx)(SS.j, {
                    className: "Baf2ColTake",
                    disabled: 0 === wP.baf2ColOut,
                    onClick: () => {
                      lP.send(gJ, {
                        baf2ColAt: wP.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: GP(`${ol}colTake`)
                  })]
                })]
              }), LP && (0, ls.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": TP,
                className: Gf()("Baf2ColHold", {
                  On: TP
                }),
                onClick: PP => {
                  PP.detail > 0 && PP.currentTarget.blur(), jP(!TP), lP.send(gJ, {
                    baf2ColAt: wP.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !TP
                  })
                },
                children: [(0, ls.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, ls.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, ls.jsx)("b", {
                    children: GP(`${ol}colHold`)
                  }), (0, ls.jsx)("span", {
                    children: GP(`${ol}colHoldNote`)
                  })]
                })]
              })]
            }), (0, ls.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, ls.jsx)(dl, {
                status: wP,
                entry: IP
              }), (0, ls.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Ll(wP.baf2ColLasers, wP.baf2ColSpots, wP.baf2ColLive, ZP.beamsOn, null !== (fP = wP.baf2ColGaps) && void 0 !== fP ? fP : 0).map((PP => (0, ls.jsxs)("li", {
                  className: PP.tone,
                  children: [(0, ls.jsx)("b", {
                    children: kl(GP, PP.title)
                  }), null !== PP.hint && (0, ls.jsx)("span", {
                    children: kl(GP, PP.hint)
                  })]
                }, PP.dir)))
              }), (0, ls.jsx)(Kl, {
                status: wP
              })]
            })]
          })]
        })
      })
    }
    const Ul = "buildAFactory2Game:",
      tl = 36e5,
      bl = 864e5;

    function Vl(PP, JP, RP) {
      return Math.max(0, Math.ceil((PP + JP - Math.max(RP, PP)) / 1e3))
    }

    function El(PP) {
      return PP.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function ul(PP) {
      return "Homestead" === PP
    }

    function Pw(PP) {
      return function(PP) {
        let JP = 0;
        for (const RP of PP) {
          const PP = /^Island ([1-9]\d{0,5})$/.exec(RP);
          PP && (JP = Math.max(JP, Number(PP[1])))
        }
        return `Island ${JP+1}`
      }(PP.map((PP => PP.baf2IslandName)))
    }

    function Jw(PP, JP) {
      return function(PP) {
        return `${Ul}islandsBlocked${PP[0].toUpperCase()}${PP.slice(1)}`
      }("degraded" === PP && 0 === JP ? "stuck" : PP)
    }

    function Rw(PP) {
      return PP.filter((PP => {
        var JP;
        return !PP.baf2IslandActive && void 0 === PP.baf2IslandUnreadable && void 0 === (null === (JP = PP.baf2IslandCoop) || void 0 === JP ? void 0 : JP.baf2CoopState)
      })).length
    }

    function Aw(PP) {
      return "coopMoving" === PP || "coopUnreachable" === PP
    }

    function fw(PP, JP) {
      const RP = JP > 0;
      return {
        change: null === PP && !RP,
        switch: (null === PP || "degraded" === PP || Aw(PP)) && !RP,
        rename: "loading" !== PP && "degraded" !== PP && "stuck" !== PP
      }
    }

    function sw(PP, JP) {
      return void 0 === PP || "corrupt" === PP && JP
    }
    const Sw = Hf.b + 15e3;

    function Gw(PP, JP, RP) {
      if (null !== PP && void 0 !== PP && PP.untilGone) {
        var AP;
        return !("dismiss" === PP.untilGone && void 0 === (null === (AP = JP.baf2IslandCoop) || void 0 === AP ? void 0 : AP.baf2CoopState)) && RP - PP.atMs < Sw
      }
      return void 0 !== PP && RP - PP.atMs < Hf.b && JP.baf2IslandName === PP.from
    }

    function lw(PP) {
      return "core" === (null === PP || void 0 === PP ? void 0 : PP.kind) ? PP.core : "islands" === (null === PP || void 0 === PP ? void 0 : PP.kind) ? PP.backToCore : void 0
    }

    function ww(PP) {
      return `\0${PP}\0`
    }

    function Iw(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AP = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const sP of Object.keys(RP)) AP[sP] = ww(sP);
      let fP = Object.keys(AP).length > 0 ? PP(JP, AP) : PP(JP);
      for (const [sP, SP] of Object.entries(RP)) fP = fP.split(ww(sP)).join(SP);
      return fP
    }

    function gw(PP, JP) {
      return PP ? JP ? "enabled" : "disabled" : "hidden"
    }
    const jw = {
      removed: `${Ul}islandsCoopRemoved`,
      deleted: `${Ul}islandsCoopDeleted`,
      notReady: `${Ul}islandsCoopNotReady`,
      gone: `${Ul}islandsCoopGone`
    };

    function vw(PP) {
      var JP;
      return "member" !== (null === (JP = PP.baf2IslandCoop) || void 0 === JP ? void 0 : JP.baf2CoopRole) && "newer" !== PP.baf2IslandUnreadable
    }

    function yw(PP, JP, RP, AP, fP, sP) {
      const SP = PP.baf2IslandActive,
        GP = PP.baf2IslandUnreadable,
        lP = PP.baf2IslandCoop,
        wP = function(PP, JP, RP) {
          return {
            switch: PP.switch && void 0 === JP,
            delete: PP.change && sw(JP, RP)
          }
        }(JP, GP, AP),
        IP = SP && void 0 !== lP && void 0 === lP.baf2CoopState && "coopUnreachable" === sP,
        gP = {
          switch: gw((!SP || IP) && void 0 === GP, IP || wP.switch),
          switchLabel: IP ? "tryAgain" : "switch",
          rename: gw(!0, JP.rename),
          delete: gw(!SP, wP.delete),
          deleteWaits: !SP && sw(GP, AP),
          people: gw(void 0 !== PP.baf2IslandInvitable || fP && SP && void 0 === GP && void 0 === lP, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        jP = !SP && wP.delete;
      if (void 0 === lP) return RP ? {
        ...gP,
        delete: gw(!SP, !1),
        deleteWaits: !1,
        note: jP ? {
          key: `${Ul}islandsCoopKeepOwn`
        } : null
      } : gP;
      const vP = lP.baf2CoopState,
        yP = lP.baf2CoopMembers.length > 1,
        zP = {
          ...gP,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== vP && "member" === lP.baf2CoopRole) return {
        ...zP,
        dismiss: gw(!0, JP.rename),
        note: {
          key: jw[vP],
          names: {
            owner: lP.baf2CoopOwner
          }
        }
      };
      if (void 0 !== vP) {
        let PP = {
          key: `${Ul}islandsCoopOwnLost`
        };
        return jP && yP ? PP = {
          key: `${Ul}islandsCoopDeleteMembers`
        } : jP && RP && (PP = {
          key: `${Ul}islandsCoopKeepOwn`
        }), {
          ...zP,
          delete: gw(!SP, wP.delete && !yP && !RP),
          deleteWaits: gP.deleteWaits && !yP && !RP,
          note: PP
        }
      }
      if ("member" === lP.baf2CoopRole) return {
        ...gP,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: gw(!0, SP ? JP.switch : JP.rename)
      };
      const pP = lP.baf2CoopManageHere;
      let xP = null;
      var LP;
      pP || SP ? jP && yP ? xP = {
        key: `${Ul}islandsCoopDeleteMembers`
      } : jP && RP && (xP = {
        key: `${Ul}islandsCoopKeepOwn`
      }) : xP = {
        key: null !== (LP = lP.baf2CoopLeft) && void 0 !== LP && LP.length ? `${Ul}islandsCoopManageThereClaim` : `${Ul}islandsCoopManageThere`
      };
      return {
        ...gP,
        rename: gw(!0, JP.rename && pP),
        delete: gw(!SP, wP.delete && !yP && !RP),
        deleteWaits: gP.deleteWaits && !yP && !RP,
        people: "enabled",
        peopleLabel: "players",
        unshare: gw(pP && SP && !yP, JP.change),
        remove: pP,
        note: xP
      }
    }

    function zw(PP) {
      var JP;
      const RP = PP.baf2IslandCoop;
      if ("owner" !== (null === RP || void 0 === RP ? void 0 : RP.baf2CoopRole) || void 0 !== RP.baf2CoopState || null === (JP = RP.baf2CoopLeft) || void 0 === JP || !JP.length) return null;
      const AP = PP.baf2IslandActive && RP.baf2CoopManageHere;
      return {
        left: RP.baf2CoopLeft,
        claim: AP,
        goThere: !AP && RP.baf2CoopManageHere
      }
    }

    function pw(PP) {
      return PP.baf2CoopMembers.length >= PP.baf2CoopMax
    }

    function xw(PP, JP, RP) {
      return void 0 !== PP && JP < PP.answer && RP - PP.atMs < Hf.b
    }
    const Lw = "buildAFactory2Game:";

    function Hw(PP, JP) {
      return {
        onKeyDown: RP => {
          RP.stopPropagation(), RP.nativeEvent.isComposing || 229 === RP.nativeEvent.keyCode || ("Enter" === RP.key ? (RP.preventDefault(), PP()) : "Escape" === RP.key && (RP.preventDefault(), JP()))
        }
      }
    }

    function Zw(PP) {
      return {
        onKeyDown: JP => {
          "Escape" !== JP.key || JP.nativeEvent.isComposing || (JP.preventDefault(), JP.stopPropagation(), PP())
        }
      }
    }

    function nw(PP) {
      PP.currentTarget.select()
    }

    function Dw(PP, JP) {
      (0, AP.useEffect)((() => {
        var RP;
        PP && (null === (RP = JP.current) || void 0 === RP || RP.scrollIntoView({
          block: "nearest"
        }))
      }), [PP, JP])
    }

    function Tw(PP) {
      const [JP, RP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        const JP = document.querySelector(".UiRequests"),
          AP = PP.current;
        if (!JP || !AP || "undefined" === typeof ResizeObserver) return;
        const fP = () => {
          const PP = JP.getBoundingClientRect(),
            fP = AP.getBoundingClientRect(),
            sP = AP.parentElement,
            SP = sP && parseFloat(getComputedStyle(sP).paddingTop) || 0,
            GP = function(PP, JP, RP, AP) {
              if (!PP || PP.height <= 0 || PP.right <= JP.left || PP.left >= JP.right) return null;
              const fP = Math.max(AP, PP.bottom + 8);
              return {
                marginTop: Math.round(fP - AP),
                maxHeight: Math.max(0, Math.floor(RP - fP - AP))
              }
            }(PP, fP, window.innerHeight, SP);
          RP((PP => (null === PP || void 0 === PP ? void 0 : PP.marginTop) === (null === GP || void 0 === GP ? void 0 : GP.marginTop) && (null === PP || void 0 === PP ? void 0 : PP.maxHeight) === (null === GP || void 0 === GP ? void 0 : GP.maxHeight) ? PP : GP))
        };
        fP();
        const sP = new ResizeObserver(fP);
        return sP.observe(JP), window.addEventListener("resize", fP), () => {
          sP.disconnect(), window.removeEventListener("resize", fP)
        }
      }), [PP]), JP
    }

    function hw() {
      (0, AP.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function aw(PP) {
      (0, AP.useEffect)((() => {
        var JP;
        null === (JP = PP.current) || void 0 === JP || JP.focus()
      }), [PP])
    }

    function Yw(PP) {
      const [JP, RP] = (0, AP.useState)(Date.now);
      return (0, AP.useEffect)((() => {
        const JP = window.setInterval((() => {
          RP(Date.now())
        }), PP);
        return () => {
          window.clearInterval(JP)
        }
      }), [PP]), JP
    }

    function iw(PP) {
      let {
        tier: JP,
        t: RP
      } = PP;
      const {
        kind: AP,
        short: fP
      } = pP(JP), sP = vP(JP, yP), SP = RP(`${Lw}${sP.key}`, {
        ...sP.params,
        name: RP(`${Lw}${xP(JP).nameKey}`)
      });
      return (0, ls.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, ls.jsx)("span", {
          className: Gf()("Baf2IslandTierPip", {
            Stage: "tier" !== AP
          }),
          "aria-hidden": "true",
          children: fP
        }), SP]
      })
    }

    function Ww(PP) {
      let {
        note: JP,
        className: RP,
        t: AP
      } = PP;
      return (0, ls.jsx)("p", {
        className: Gf()("Baf2IslandNote", RP),
        children: Iw(AP, JP.key, JP.names, JP.params)
      })
    }
    const mw = "buildAFactory2Game:";

    function Ow(PP) {
      let {
        message: JP,
        arrivedAtMs: RP,
        close: fP,
        leave: sP
      } = PP;
      const SP = LS(),
        {
          t: GP
        } = (0, gf.A)(),
        lP = Yw(1e3),
        wP = (0, AP.useRef)(null);
      hw(), (0, AP.useEffect)((() => {
        var PP;
        null === (PP = wP.current) || void 0 === PP || PP.focus()
      }), []);
      const IP = Vl(RP, JP.baf2TransferInMs, lP),
        gP = RP + JP.baf2TransferInMs - 1e3,
        [jP, vP] = (0, AP.useState)(null);
      (0, AP.useEffect)((() => {
        const PP = window.setTimeout((() => {
          vP(gP)
        }), Math.max(0, gP - Date.now()));
        return () => {
          window.clearTimeout(PP)
        }
      }), [gP]);
      const yP = jP === gP || lP >= gP,
        zP = JP.baf2TransferIsland,
        pP = JP.baf2TransferOwner;
      return (0, ls.jsx)(sS.e, {
        close: fP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, ls.jsxs)("section", {
          ref: wP,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              children: [(0, ls.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === pP ? Iw(GP, `${mw}islandsTransferOwn`, {
                  island: zP
                }) : Iw(GP, `${mw}islandsTransfer`, {
                  island: zP,
                  owner: pP
                })
              }), (0, ls.jsx)("p", {
                children: yP ? GP(`${mw}islandsTransferNow`) : GP(`${mw}islandsTransferIn`, {
                  time: Ss(GP, IP)
                })
              })]
            }), (0, ls.jsx)(SS.g, {
              ariaLabel: GP(`${mw}islandsClose`),
              onClick: fP
            })]
          }), !yP && (0, ls.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, ls.jsx)("p", {
              className: "Baf2TransferNote",
              children: GP(`${mw}islandsTransferNote`)
            }), (0, ls.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, ls.jsx)(SS.c, {
                onClick: () => {
                  SP.send(RJ, {
                    baf2CoopAction: "stay"
                  }), sP()
                },
                children: GP(`${mw}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var rw = RP(1781),
      Xw = RP(1370),
      ow = RP.n(Xw);
    const Nw = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Fw = "buildAFactory2Game:",
      kw = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function qw(PP, JP, RP) {
      return void 0 === JP ? RP : "string" === typeof JP ? JP : Array.isArray(JP) ? JP.map((JP => "string" === typeof JP ? JP : "translationKey" in JP ? PP(JP.translationKey) : "")).join("") : PP(JP.translationKey)
    }

    function ew(PP) {
      const JP = {};
      for (const [RP, AP] of Object.entries(null !== PP && void 0 !== PP ? PP : {})) JP[RP] = AP < 0 ? ss(AP) : AP.toLocaleString("en-US");
      return JP
    }

    function dw(PP, JP) {
      const RP = JP ? "touch" : "mouse";
      return {
        use: PP(`${Fw}lookUse_${RP}`),
        Use: PP(`${Fw}lookUseStart_${RP}`)
      }
    }
    const Kw = (0, AP.memo)((function(PP) {
      let {
        item: JP
      } = PP;
      return (0, ls.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, ls.jsx)(vf.d, {
          itemName: JP,
          amount: 0
        })
      })
    }));

    function Bw(PP) {
      let {
        label: JP,
        percent: RP,
        progress: AP
      } = PP;
      return (0, ls.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, ls.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${JP}: ${AP}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": RP,
          children: (0, ls.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${RP}%`
            }
          })
        }), (0, ls.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: AP
        })]
      })
    }

    function Qw(PP) {
      let {
        chips: JP
      } = PP;
      return (0, ls.jsx)("span", {
        className: "Baf2QuestChips",
        children: JP.map((PP => {
          let [JP, RP, AP] = PP;
          const fP = RP >= AP;
          return (0, ls.jsxs)("span", {
            className: Gf()("Baf2QuestChip", {
              Met: fP
            }),
            children: [(0, ls.jsx)(Kw, {
              item: JP
            }), (0, ls.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: fP ? `\u2713${AP}` : `${RP}/${AP}`
            })]
          }, JP)
        }))
      })
    }

    function Cw(PP, JP) {
      const {
        key: RP,
        params: AP
      } = vP(JP, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return PP(`${Fw}${RP}`, {
        ...AP,
        name: PP(`${Fw}${xP(JP).nameKey}`)
      })
    }

    function Mw(PP) {
      let {
        core: JP,
        t: RP
      } = PP;
      const [AP, fP] = JP, sP = fP > 0 ? Math.floor(100 * AP / fP) : 100;
      return (0, ls.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": RP(`${Fw}questCoreLabel`, {
          have: String(AP),
          need: String(fP)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": sP,
        children: [(0, ls.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: RP(`${Fw}questCore`, {
            percent: String(sP)
          })
        }), (0, ls.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, ls.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${sP}%`
            }
          })
        })]
      })
    }

    function Uw(PP) {
      let {
        rows: JP,
        t: RP
      } = PP;
      const AP = JP.filter((PP => PP.done)).length;
      return (0, ls.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": RP(`${Fw}questStepsProgress`, {
          done: String(AP),
          total: String(JP.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": JP.length,
        "aria-valuenow": AP,
        children: JP.map((PP => (0, ls.jsx)("span", {
          className: Gf()("Baf2QuestSegment", {
            Done: PP.done,
            Current: PP.current
          })
        }, PP.id)))
      })
    }
    const tw = (0, AP.memo)(Vw, bw);

    function bw(PP, JP) {
      const RP = RP => PP.view.itemNames[RP] === JP.view.itemNames[RP];
      return PP.t === JP.t && PP.extra === JP.extra && (null === PP.row.item || RP(PP.row.item)) && PP.row.madeFor.every(RP) && PP.row.also.every(RP) && ow()(PP.row, JP.row)
    }

    function Vw(PP) {
      let {
        row: JP,
        view: RP,
        t: AP,
        extra: fP
      } = PP;
      const {
        isTouchScreen: sP
      } = (0, ff.q)(["isTouchScreen"]), SP = JP.item ? function(PP, JP, RP) {
        return 1 !== RP && Nw.has(PP) ? If(JP) : null
      }(JP.key, JP.item, JP.total) : null, GP = SP ? AP(SP) : JP.item ? qw(AP, RP.itemNames[JP.item], JP.item) : "", lP = JP.also.map((PP => qw(AP, RP.itemNames[PP], PP))), wP = lP.join(", "), IP = function(PP, JP) {
        var RP;
        return JP.length < 2 ? null !== (RP = JP[0]) && void 0 !== RP ? RP : "" : PP(`${Fw}listAnd`, {
          rest: JP.slice(0, -1).join(PP(`${Fw}listComma`)),
          last: JP[JP.length - 1]
        })
      }(AP, [GP, ...lP]), gP = AP(`${Fw}${JP.key}`, {
        ...dw(AP, sP),
        ...ew(JP.params),
        item: GP,
        also: wP,
        itemList: IP,
        total: String(JP.total)
      }), [jP, ...vP] = gP.split("\n"), yP = JP.total > 1 && !JP.done && !JP.away;
      return (0, ls.jsxs)("li", {
        className: Gf()("Baf2QuestStep", {
          Done: JP.done,
          Current: JP.current,
          JustFinished: JP.justFinished,
          Away: JP.away
        }),
        children: [!JP.done && null !== JP.item && (0, ls.jsx)(Kw, {
          item: JP.item
        }), (JP.done || null === JP.item) && (0, ls.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: JP.done ? "\u2713" : "\u25cb"
        }), (0, ls.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, ls.jsx)("strong", {
            children: jP
          }), vP.length > 0 && (0, ls.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: vP.join(" ")
          }), !JP.done && JP.madeFor.length > 0 && (0, ls.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: AP("buildAFactory2Game:questRowFor", {
              items: JP.madeFor.map((PP => qw(AP, RP.itemNames[PP], PP))).join(" \u2192 ")
            })
          }), yP && (0, ls.jsx)(Bw, {
            label: jP,
            percent: Math.round(100 * JP.amount / JP.total),
            progress: `${JP.amount.toLocaleString("en-US")}/${JP.total.toLocaleString("en-US")}`
          }), !JP.done && !JP.away && JP.chips && JP.chips.length > 0 && (0, ls.jsx)(Qw, {
            chips: JP.chips
          }), fP]
        })]
      })
    }
    const Ew = "buildAFactory2Game:",
      uw = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      PI = {
        on: `${Ew}tutorialButtonOn`,
        hud: `${Ew}tutorialButtonHud`,
        off: `${Ew}tutorialButtonOff`
      },
      JI = {
        on: `${Ew}tutorialPickedOn`,
        hud: `${Ew}tutorialPickedHud`,
        off: `${Ew}tutorialPickedOff`
      };
    class RI {
      constructor(PP, JP, RP) {
        this.requests = PP, this.quests = JP, this.toasts = RP
      }
      next() {
        const PP = function(PP) {
            return WP[(WP.indexOf(PP) + 1) % WP.length]
          }(this.quests.get().tutorial),
          JP = this.quests.setTutorial(PP);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: PP,
          baf2TutorialSeq: JP
        }), this.toasts.show({
          baf2ToastText: [(0, KP.Ce)({
            translationKey: JI[PP]
          }, KP.M.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function AI(PP, JP) {
      let [RP, AP] = JP;
      return PP(`${Fw}${RP}`, ew(AP))
    }

    function fI(PP) {
      let [JP, RP] = PP;
      return JP + JSON.stringify(RP)
    }

    function sI(PP) {
      let {
        goal: JP,
        t: RP
      } = PP;
      return JP ? (0, ls.jsx)("span", {
        className: "Baf2BookGoal",
        children: RP(`${Fw}${JP}`)
      }) : null
    }

    function SI(PP) {
      let {
        view: JP,
        t: RP
      } = PP;
      if (!JP.name) return null;
      const AP = Wf(JP.rows);
      return (0, ls.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, ls.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: RP(`${Fw}currentQuest`)
        }), (0, ls.jsx)("strong", {
          className: "Baf2BookTitle",
          children: AI(RP, JP.name)
        }), (0, ls.jsx)(sI, {
          goal: JP.goal,
          t: RP
        }), AP.length > 1 && (0, ls.jsx)(Uw, {
          rows: AP,
          t: RP
        }), (0, ls.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: JP.rows.map((PP => (0, ls.jsx)(tw, {
            row: PP,
            view: JP,
            t: RP
          }, PP.id)))
        }), JP.reward && (0, ls.jsxs)("span", {
          className: "Baf2BookReward",
          children: [RP(`${Fw}questReward`), (0, ls.jsx)(Kw, {
            item: JP.reward
          }), qw(RP, JP.itemNames[JP.reward], JP.reward)]
        })]
      })
    }

    function GI(PP) {
      let {
        quest: JP,
        upcoming: RP,
        t: AP
      } = PP;
      return (0, ls.jsxs)("li", {
        className: Gf()("Baf2BookQuest", {
          Done: JP[3],
          Upcoming: RP
        }),
        children: [(0, ls.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: JP[3] ? "\u2713" : "\u25cb"
        }), (0, ls.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, ls.jsx)("strong", {
            className: "Baf2BookTitle",
            children: AI(AP, JP)
          }), (0, ls.jsx)(sI, {
            goal: JP[2],
            t: AP
          })]
        })]
      })
    }

    function lI(PP) {
      let {
        done: JP,
        total: RP,
        t: AP
      } = PP;
      const fP = RP > 0 ? Math.round(100 * JP / RP) : 0,
        sP = AP(`${Fw}questBookChapterProgress`, {
          done: String(JP),
          total: String(RP)
        });
      return (0, ls.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, ls.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": sP,
          "aria-valuemin": 0,
          "aria-valuemax": RP,
          "aria-valuenow": JP,
          children: (0, ls.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${fP}%`
            }
          })
        }), (0, ls.jsx)("span", {
          className: "Baf2BookProgressText",
          children: sP
        })]
      })
    }

    function wI(PP) {
      let {
        view: JP,
        tier: RP,
        quests: AP,
        t: fP
      } = PP;
      const sP = RP === JP.tier,
        SP = (null !== AP && void 0 !== AP ? AP : []).filter((PP => !PP[4])),
        GP = (null !== AP && void 0 !== AP ? AP : []).filter((PP => PP[4])),
        lP = SP.filter((PP => PP[3])).length,
        wP = sP && JP.name ? fI(JP.name) : null,
        IP = SP.findIndex((PP => !PP[3] && fI(PP) === wP));
      return (0, ls.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, ls.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, ls.jsx)("h3", {
            children: Cw(fP, RP)
          }), SP.length > 0 && (0, ls.jsx)(lI, {
            done: lP,
            total: SP.length,
            t: fP
          }), sP && JP.core && (0, ls.jsx)(Mw, {
            core: JP.core,
            t: fP
          })]
        }), (0, ls.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === AP && sP && (0, ls.jsx)(SI, {
            view: JP,
            t: fP
          }), SP.map(((PP, RP) => RP === IP ? (0, ls.jsx)(SI, {
            view: JP,
            t: fP
          }, fI(PP)) : (0, ls.jsx)(GI, {
            quest: PP,
            upcoming: !PP[3],
            t: fP
          }, fI(PP))))]
        }), sP && JP.side && (0, ls.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, ls.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: fP(`${Fw}questSide`)
          }), (0, ls.jsx)("strong", {
            className: "Baf2BookTitle",
            children: AI(fP, JP.side.name)
          }), (0, ls.jsx)(sI, {
            goal: JP.side.goal,
            t: fP
          }), (0, ls.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, ls.jsx)(tw, {
              row: JP.side.row,
              view: JP,
              t: fP
            })
          })]
        }), GP.length > 0 && (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: fP(`${Fw}questBookSidesDone`)
          }), (0, ls.jsx)("ol", {
            className: "Baf2BookQuests",
            children: GP.map((PP => (0, ls.jsx)(GI, {
              quest: PP,
              upcoming: !1,
              t: fP
            }, fI(PP))))
          })]
        })]
      })
    }

    function II(PP) {
      var JP, RP, sP;
      let {
        store: SP,
        tutorial: GP,
        close: lP
      } = PP;
      const {
        t: wP
      } = (0, gf.A)(), gP = (0, rw.l)(Zf, SP.get()), jP = null !== (JP = gP.tier) && void 0 !== JP ? JP : 1, [vP, yP] = (0, AP.useState)(null), xP = (null === vP || void 0 === vP ? void 0 : vP.at) === jP ? vP.tier : jP, LP = (0, AP.useRef)(null), HP = null !== gP.chapters;
      (0, AP.useEffect)((() => {
        var PP;
        LP.current && (LP.current.scrollTop = 0);
        const JP = null === (PP = LP.current) || void 0 === PP ? void 0 : PP.querySelector(".Baf2BookQuest.Current");
        if (LP.current && JP) {
          const PP = JP.getBoundingClientRect().bottom - LP.current.getBoundingClientRect().bottom;
          PP > 0 && (LP.current.scrollTop += Math.min(PP, JP.getBoundingClientRect().top - LP.current.getBoundingClientRect().top))
        }
      }), [xP, HP]);
      const ZP = null === (RP = gP.chapters) || void 0 === RP ? void 0 : RP.find((PP => {
        let [JP] = PP;
        return JP === xP
      }));
      return (0, ls.jsx)(sS.e, {
        close: lP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, ls.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: kw,
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: wP(`${Fw}questBookTitle`)
            }), (0, ls.jsx)(SS.j, {
              className: "Baf2BookTutorialButton",
              disabled: !gP.tutorialKnown,
              ariaLabel: wP(PI[gP.tutorial]),
              title: wP(PI[gP.tutorial]),
              onClick: () => {
                GP.next()
              },
              children: (0, ls.jsx)(jf.b, {
                name: uw[gP.tutorial]
              })
            }), (0, ls.jsx)(SS.g, {
              onClick: lP
            })]
          }), (0, ls.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": wP(`${Fw}questBookChapters`),
            "data-pad-initial-area": !0,
            children: fP.slice(0, IP()).map(((PP, JP) => {
              const RP = JP + 1,
                {
                  kind: AP,
                  short: fP
                } = pP(RP),
                sP = zP(RP, jP),
                SP = sP ? wP(`${Fw}coreAtomicHidden`) : Cw(wP, RP);
              return (0, ls.jsx)("li", {
                children: (0, ls.jsx)("button", {
                  type: "button",
                  className: Gf()({
                    Stage: "tier" !== AP,
                    Atomic: "atomic" === AP,
                    Current: RP === jP,
                    Selected: RP === xP
                  }),
                  disabled: RP > jP,
                  "aria-pressed": RP === xP,
                  "aria-label": SP,
                  title: sP ? void 0 : SP,
                  onClick: () => {
                    yP({
                      tier: RP,
                      at: jP
                    })
                  },
                  children: sP ? "?" : fP
                })
              }, PP.nameKey)
            }))
          }), (0, ls.jsxs)("div", {
            ref: LP,
            className: "Baf2BookBody",
            children: [af(gP) && xP === jP && (0, ls.jsx)("p", {
              className: "Baf2BookEmpty",
              children: wP(`${Fw}questBookAllDone`)
            }), (0, ls.jsx)(wI, {
              view: gP,
              tier: xP,
              quests: null !== (sP = null === ZP || void 0 === ZP ? void 0 : ZP[1]) && void 0 !== sP ? sP : null,
              t: wP
            })]
          })]
        })
      })
    }
    const gI = "buildAFactory2Game:";

    function jI(PP) {
      let {
        tiers: JP,
        from: RP,
        tier: AP,
        shown: fP,
        pv: sP
      } = PP;
      const {
        t: SP
      } = (0, gf.A)(), GP = JP.map(((PP, JP) => {
        const GP = RP + JP,
          {
            kind: lP,
            short: wP
          } = pP(GP),
          IP = zP(GP, AP);
        return (0, ls.jsx)("li", {
          children: (0, ls.jsx)("button", {
            type: "button",
            className: Gf()({
              Stage: "tier" !== lP,
              Silhouette: IP,
              Reached: GP <= AP,
              Current: GP === AP,
              Next: GP === AP + 1,
              Selected: GP === fP
            }),
            disabled: IP,
            "aria-pressed": GP === fP,
            "aria-label": IP ? SP(`${gI}coreAtomicHidden`) : void 0,
            title: IP ? void 0 : SP(`${gI}${PP.nameKey}`),
            onClick: () => {
              sP(GP)
            },
            children: IP ? "?" : wP
          })
        }, PP.nameKey)
      }));
      return (0, ls.jsx)(ls.Fragment, {
        children: GP
      })
    }

    function vI(PP) {
      let {
        id: JP,
        label: RP,
        tiers: AP,
        from: fP,
        ...sP
      } = PP;
      return (0, ls.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, ls.jsx)("span", {
          id: JP,
          className: "Baf2CoreLadderLabel",
          children: RP
        }), (0, ls.jsx)("ol", {
          "aria-labelledby": JP,
          children: (0, ls.jsx)(jI, {
            ...sP,
            tiers: AP,
            from: fP
          })
        })]
      })
    }

    function yI(PP) {
      const {
        t: JP
      } = (0, gf.A)(), RP = fP.findIndex((PP => void 0 !== PP.stage)), AP = fP.findIndex((PP => void 0 !== PP.reactorTier)), sP = RP < 0 ? fP : fP.slice(0, RP), SP = RP < 0 ? [] : fP.slice(RP, AP < 0 ? void 0 : AP), lP = AP < 0 || !GP() ? [] : fP.slice(AP);
      return (0, ls.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, ls.jsx)(vI, {
          ...PP,
          id: "baf2CoreTiersLabel",
          label: JP(`${gI}coreTiersLabel`),
          tiers: sP,
          from: 1
        }), SP.length > 0 && (0, ls.jsx)(vI, {
          ...PP,
          id: "baf2CoreStagesLabel",
          label: JP(`${gI}coreStagesLabel`),
          tiers: SP,
          from: RP + 1
        }), lP.length > 0 && (0, ls.jsx)(vI, {
          ...PP,
          id: "baf2CoreAtomicLabel",
          label: JP(`${gI}coreAtomicLabel`),
          tiers: lP,
          from: AP + 1
        })]
      })
    }
    const zI = "buildAFactory2Game:";

    function pI(PP) {
      let {
        item: JP,
        itemNames: RP,
        children: AP
      } = PP;
      return (0, ls.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, ls.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, ls.jsx)(vf.d, {
            itemName: JP,
            amount: 0
          })
        }), (0, ls.jsx)(yf.d, {
          text: RP[JP]
        }), AP]
      })
    }

    function xI(PP) {
      const JP = new Map;
      for (const {
          block: AP
        }
        of PP.newDeposits) {
        var RP;
        JP.set(AP, (null !== (RP = JP.get(AP)) && void 0 !== RP ? RP : 0) + 1)
      }
      return [...JP]
    }

    function LI(PP) {
      let {
        value: JP,
        label: RP,
        more: AP
      } = PP;
      return (0, ls.jsxs)("li", {
        children: [(0, ls.jsx)("strong", {
          children: JP
        }), (0, ls.jsx)("span", {
          children: RP
        }), AP > 0 && (0, ls.jsxs)("em", {
          children: ["+", AP]
        })]
      })
    }

    function HI(PP) {
      let {
        items: JP,
        itemNames: RP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)(), [sP, SP] = (0, AP.useState)(null), GP = null !== sP && JP.includes(sP) ? sP : null;
      return (0, ls.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, ls.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: fP(`${zI}coreRewardUnlocks`)
        }), (0, ls.jsx)("ul", {
          children: JP.map((PP => (0, ls.jsx)("li", {
            children: (0, ls.jsx)("button", {
              type: "button",
              className: Gf()("Baf2PanelIcon", {
                Picked: PP === GP
              }),
              title: (0, df.f)(fP, PP),
              "aria-label": (0, df.f)(fP, PP),
              "aria-pressed": PP === GP,
              onClick: () => {
                SP(PP === GP ? null : PP)
              },
              children: (0, ls.jsx)(vf.d, {
                itemName: PP,
                amount: 0
              })
            })
          }, PP)))
        }), (0, ls.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== GP && (0, ls.jsxs)(ls.Fragment, {
            children: [(0, ls.jsx)(yf.d, {
              text: RP[GP]
            }), " \xb7 ", (0, ls.jsx)(yf.d, {
              text: RP[YP(GP)]
            })]
          }), null === GP && fP(`${zI}coreRecipeTap`)]
        })]
      })
    }

    function ZI(PP) {
      var JP, RP;
      let {
        def: AP,
        tier: fP,
        itemNames: sP
      } = PP;
      const {
        t: SP
      } = (0, gf.A)(), GP = fP > 1 ? xP(fP - 1) : void 0, lP = Math.round(2 * AP.islandRadius), wP = GP ? Math.round(2 * GP.islandRadius) : lP, IP = fP >= 3 ? gA(fP) : null;
      return (0, ls.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, ls.jsxs)("ul", {
          className: Gf()("Baf2CoreStats", {
            Four: null !== IP
          }),
          children: [(0, ls.jsx)(LI, {
            value: `${lP}\xd7${lP}`,
            label: SP(`${zI}coreStatIsland`),
            more: lP - wP
          }), (0, ls.jsx)(LI, {
            value: String(AP.machineAllowance),
            label: SP(`${zI}coreStatMachines`),
            more: AP.machineAllowance - (null !== (JP = null === GP || void 0 === GP ? void 0 : GP.machineAllowance) && void 0 !== JP ? JP : AP.machineAllowance)
          }), (0, ls.jsx)(LI, {
            value: String(AP.beltAllowance),
            label: SP(`${zI}coreStatBelts`),
            more: AP.beltAllowance - (null !== (RP = null === GP || void 0 === GP ? void 0 : GP.beltAllowance) && void 0 !== RP ? RP : AP.beltAllowance)
          }), null !== IP && (0, ls.jsx)(LI, {
            value: String(IP),
            label: SP(`${zI}coreStatStorage`),
            more: IP - (GP ? gA(fP - 1) : IP)
          })]
        }), AP.reward && (0, ls.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, ls.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: SP(`${zI}coreRewardItem`)
          }), (0, ls.jsx)(pI, {
            item: AP.reward,
            itemNames: sP
          })]
        }), AP.newDeposits.length > 0 && (0, ls.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, ls.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: SP(AP.newDeposits.length > 1 ? `${zI}coreRewardDeposits` : `${zI}coreRewardDeposit`)
          }), xI(AP).map((PP => {
            let [JP, RP] = PP;
            return (0, ls.jsx)(pI, {
              item: JP,
              itemNames: sP,
              children: RP > 1 && ` \xd7${RP}`
            }, JP)
          }))]
        }), AP.unlocks.length > 0 && (0, ls.jsx)(HI, {
          items: AP.unlocks,
          itemNames: sP
        }), (0, ls.jsx)(nI, {
          tier: fP
        })]
      })
    }

    function nI(PP) {
      let {
        tier: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)(), AP = Pf[JP];
      if (!AP) return null;
      const fP = uA(JP, 0, 0).barrierMax !== uA(JP - 1, 0, 0).barrierMax;
      return (0, ls.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, ls.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, ls.jsx)(vf.d, {
            itemName: fP ? MA.Chestplate : CA,
            amount: 0
          })
        }), RP(`${zI}gearPerkLine`, {
          perk: RP(`${zI}${AP}`)
        })]
      })
    }

    function DI(PP, JP) {
      return null === PP ? JP : PP.value
    }

    function TI(PP, JP, RP, AP) {
      return null === PP || RP - PP.atMs >= AP ? null : Object.is(PP.value, JP) ? PP.armed ? null : PP : PP.armed ? PP : {
        ...PP,
        armed: !0
      }
    }

    function hI(PP, JP) {
      const RP = JP.filter((JP => {
        var RP;
        return !1 !== (null === (RP = PP.get(JP)) || void 0 === RP ? void 0 : RP.value)
      }));
      for (const [AP, fP] of PP) fP.value && !JP.includes(AP) && RP.push(AP);
      return RP
    }

    function aI(PP, JP) {
      const [RP, fP] = (0, AP.useState)((() => new Map)), sP = () => {
        fP((JP => function(PP, JP, RP, AP) {
          var fP;
          let sP = null;
          for (const [SP, GP] of PP) {
            const fP = TI(GP, JP(SP), RP, AP);
            fP !== GP && (sP ??= new Map(PP), null === fP ? sP.delete(SP) : sP.set(SP, fP))
          }
          return null !== (fP = sP) && void 0 !== fP ? fP : PP
        }(JP, PP, Date.now(), Hf.b)))
      };
      (0, AP.useEffect)((() => {
        sP()
      }), [JP]), (0, AP.useEffect)((() => {
        if (0 === RP.size) return;
        const PP = Math.min(...[...RP.values()].map((PP => PP.atMs))),
          JP = setTimeout(sP, Math.max(0, PP + Hf.b - Date.now()) + 1);
        return () => {
          clearTimeout(JP)
        }
      }), [RP, JP]);
      return [RP, (JP, RP) => {
        fP((AP => {
          const fP = new Map(AP);
          return fP.set(JP, function(PP, JP, RP) {
            return {
              value: PP,
              atMs: RP,
              armed: !Object.is(PP, JP)
            }
          }(RP, PP(JP), Date.now())), fP
        }))
      }]
    }
    const YI = "buildAFactory2Game:";

    function iI(PP) {
      let {
        message: JP,
        itemNames: RP
      } = PP;
      const fP = LS(),
        {
          t: sP
        } = (0, gf.A)(),
        [SP, GP] = (0, AP.useState)(!1),
        [lP, wP] = function(PP) {
          const [JP, RP] = aI((JP => PP.includes(JP)), PP);
          return [hI(JP, PP), RP]
        }(JP.baf2CoreBankPaused),
        IP = new Set(lP),
        gP = [...JP.baf2CoreBanked];
      for (const AP of IP) gP.some((PP => {
        let [JP] = PP;
        return JP === AP
      })) || gP.push([AP, 0]);
      return 0 === gP.length ? null : (0, ls.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, ls.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": SP,
          onClick: () => {
            GP(!SP)
          },
          children: [(0, ls.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: sP(`${YI}coreBankedLater`)
          }), (0, ls.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: gP.map((PP => {
              let [JP, RP] = PP;
              const AP = IP.has(JP);
              return (0, ls.jsxs)("span", {
                className: Gf()({
                  Paused: AP
                }),
                title: AP ? sP(`${YI}coreBankPausedTag`) : void 0,
                children: [(0, ls.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, ls.jsx)(vf.d, {
                    itemName: JP,
                    amount: 0
                  })
                }), RP, AP && (0, ls.jsx)(jf.b, {
                  name: "pause"
                })]
              }, JP)
            }))
          }), (0, ls.jsx)(jf.b, {
            name: SP ? "angle-up" : "angle-down"
          })]
        }), SP && (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)("ul", {
            children: gP.map((PP => {
              let [JP, AP] = PP;
              const SP = IP.has(JP);
              return (0, ls.jsxs)("li", {
                children: [(0, ls.jsxs)(pI, {
                  item: JP,
                  itemNames: RP,
                  children: [(0, ls.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: AP
                  }), SP && (0, ls.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: sP(`${YI}coreBankPausedTag`)
                  })]
                }), (0, ls.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, ls.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === AP,
                    onClick: () => {
                      fP.send(HP, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: JP,
                        baf2CoreAmount: AP
                      })
                    },
                    children: sP(`${YI}coreTake`)
                  }), (0, ls.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      fP.send(HP, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: JP
                      }), wP(JP, !SP)
                    },
                    children: sP(SP ? `${YI}coreBankResume` : `${YI}coreBankStop`)
                  })]
                })]
              }, JP)
            }))
          }), (0, ls.jsx)("p", {
            className: "Baf2CoreHint",
            children: sP(`${YI}coreBankNote`)
          })]
        })]
      })
    }
    const WI = "buildAFactory2Game:";

    function mI(PP) {
      const JP = Math.max(0, Math.floor(PP));
      return `${Math.floor(JP/60)}:${String(JP%60).padStart(2,"0")}`
    }

    function OI(PP) {
      let {
        item: JP
      } = PP;
      return (0, ls.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, ls.jsx)(vf.d, {
          itemName: JP,
          amount: 0
        })
      })
    }

    function rI() {
      return (0, ls.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, ls.jsx)(jf.b, {
          name: "bolt"
        })
      })
    }

    function XI(PP) {
      let {
        charge: JP,
        hint: RP,
        itemNames: AP
      } = PP;
      const fP = LS(),
        {
          t: sP
        } = (0, gf.A)(),
        [SP, GP, lP, wP, IP, gP, jP] = JP,
        [vP, yP] = function(PP) {
          var JP;
          const [RP, AP] = aI((() => PP), PP);
          return [DI(null !== (JP = RP.get("")) && void 0 !== JP ? JP : null, PP), PP => {
            AP("", PP)
          }]
        }(jP),
        zP = vP === jP ? gP : !vP,
        pP = wP >= IP,
        xP = SP.find((PP => {
          let [, JP, RP] = PP;
          return RP < .9 * JP
        }));
      let LP = `${WI}coreChargeWaiting`,
        ZP = {};
      return pP ? LP = `${WI}coreChargeDone` : vP ? LP = `${WI}coreChargeStopped` : zP && RP ? (LP = `${WI}${RP[0]}`, ZP = {
        item: (0, df.f)(sP, RP[1])
      }) : zP && xP ? (LP = `${WI}coreChargeShort`, ZP = {
        item: (0, df.f)(sP, xP[0])
      }) : zP && GP > 0 && !lP ? LP = `${WI}coreChargePower` : zP && (LP = `${WI}coreChargeRunning`), (0, ls.jsxs)("div", {
        className: Gf()("Baf2CoreCharge", {
          Waiting: !zP && !pP,
          Done: pP
        }),
        children: [(0, ls.jsxs)("h4", {
          children: [sP(`${WI}coreChargeTitle`), (0, ls.jsx)("span", {
            children: sP(`${WI}coreChargeProgress`, {
              done: mI(wP),
              need: mI(IP)
            })
          })]
        }), (0, ls.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, ls.jsx)("div", {
            style: {
              width: 100 * Math.min(wP, IP) / IP + "%"
            }
          })
        }), (0, ls.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [SP.map((PP => {
            var JP;
            let [RP, fP, SP] = PP;
            const GP = SP >= .9 * fP;
            return (0, ls.jsxs)("li", {
              className: Gf()({
                Done: GP,
                Short: zP && !GP
              }),
              children: [(0, ls.jsx)(OI, {
                item: RP
              }), (0, ls.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, ls.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, ls.jsx)(yf.d, {
                    text: null !== (JP = AP[RP]) && void 0 !== JP ? JP : RP
                  }), (0, ls.jsx)("span", {
                    children: sP(`${WI}coreChargeItem`, {
                      now: String(SP),
                      need: String(fP)
                    })
                  })]
                }), (0, ls.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, ls.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*SP/fP)}%`
                    }
                  })
                })]
              })]
            }, RP)
          })), GP > 0 && (0, ls.jsxs)("li", {
            className: Gf()("Baf2CoreChargePower", {
              Short: zP && !lP
            }),
            children: [(0, ls.jsx)(rI, {}), (0, ls.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, ls.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, ls.jsx)("span", {
                  children: sP(`${WI}coreChargePowerRow`, {
                    power: fJ(GP)
                  })
                })
              })
            })]
          })]
        }), (0, ls.jsx)("p", {
          className: "Baf2CoreHint",
          children: sP(LP, ZP)
        }), !pP && (zP || vP) && (0, ls.jsx)("button", {
          type: "button",
          className: Gf()("Baf2CoreChargeToggle", {
            Stopped: vP
          }),
          onClick: () => {
            fP.send(HP, {
              baf2CoreAction: "chargePause"
            }), yP(!vP)
          },
          children: sP(vP ? `${WI}coreChargeRestart` : `${WI}coreChargeStop`)
        })]
      })
    }

    function oI(PP) {
      let {
        charge: JP,
        reached: RP,
        itemNames: AP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)();
      return (0, ls.jsxs)("div", {
        className: Gf()("Baf2CoreCharge", {
          Done: RP
        }),
        children: [(0, ls.jsxs)("h4", {
          children: [fP(`${WI}coreChargeTitle`), (0, ls.jsx)("span", {
            children: fP(`${WI}coreChargeSpecTime`, {
              time: mI(JP.seconds)
            })
          })]
        }), (0, ls.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [JP.items.map((PP => {
            var JP;
            let {
              item: sP,
              amount: SP
            } = PP;
            return (0, ls.jsxs)("li", {
              className: Gf()({
                Done: RP
              }),
              children: [(0, ls.jsx)(OI, {
                item: sP
              }), (0, ls.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, ls.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, ls.jsx)(yf.d, {
                    text: null !== (JP = AP[sP]) && void 0 !== JP ? JP : sP
                  }), (0, ls.jsx)("span", {
                    children: fP(`${WI}coreChargeSpecItem`, {
                      need: String(SP)
                    })
                  })]
                })
              })]
            }, sP)
          })), JP.powerPerS > 0 && (0, ls.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, ls.jsx)(rI, {}), (0, ls.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, ls.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, ls.jsx)("span", {
                  children: fP(`${WI}coreChargePowerRow`, {
                    power: fJ(JP.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const NI = "buildAFactory2Game:";

    function cI(PP) {
      let {
        def: JP,
        reached: RP,
        banked: AP,
        itemNames: fP
      } = PP;
      const {
        t: sP
      } = (0, gf.A)();
      return (0, ls.jsx)("ul", {
        className: "Baf2CoreCost",
        children: JP.cost.map((PP => {
          let {
            item: JP,
            amount: SP
          } = PP;
          const GP = RP ? 0 : AP(JP);
          return (0, ls.jsx)("li", {
            children: (0, ls.jsx)(pI, {
              item: JP,
              itemNames: fP,
              children: (0, ls.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: GP > 0 ? sP(`${NI}coreBankedFor`, {
                  amount: String(GP),
                  total: String(SP)
                }) : `\xd7${SP}`
              })
            })
          }, JP)
        }))
      })
    }

    function FI(PP, JP) {
      if (JP >= IP()) return PP(`${NI}coreMaxTier`);
      const RP = wP[JP + 1];
      return RP && !RP.startsWith("upgradeCore") ? PP(`${NI}coreGateQuest`, {
        quest: PP(`${NI}quest_${RP}`)
      }) : PP(`${NI}coreGateClosed`)
    }

    function kI() {
      const {
        t: PP
      } = (0, gf.A)(), JP = LS(), RP = (0, AP.useRef)(null), fP = (0, AP.useRef)(Date.now());
      return Dw(!0, RP), (0, ls.jsx)("div", {
        ref: RP,
        className: "Baf2CoreGrow",
        children: (0, ls.jsx)(SS.j, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - fP.current >= 600 && JP.send(HP, {
              baf2CoreAction: "submit"
            })
          },
          children: PP(`${NI}coreGrow`)
        })
      })
    }

    function qI(PP) {
      let {
        message: JP,
        itemNames: RP,
        next: AP
      } = PP;
      const fP = LS(),
        {
          t: sP
        } = (0, gf.A)(),
        SP = JP.baf2CoreTier,
        GP = JP.baf2CoreReady,
        lP = JP.baf2CoreNeeds.filter((PP => {
          let [, JP, RP, AP] = PP;
          return AP > 0 && JP < RP
        })),
        wP = JP.baf2CoreNeeds.every((PP => {
          let [, JP, RP] = PP;
          return JP >= RP
        })),
        IP = JP.baf2CoreKeep;
      return (0, ls.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, ls.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [GP && (0, ls.jsx)(kI, {}), (0, ls.jsx)("h3", {
            children: sP(`${NI}coreBring`)
          }), (0, ls.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: JP.baf2CoreNeeds.map((PP => {
              let [JP, AP, SP, GP] = PP;
              return (0, ls.jsxs)("li", {
                className: Gf()({
                  Done: AP >= SP
                }),
                children: [(0, ls.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, ls.jsx)(vf.d, {
                    itemName: JP,
                    amount: 0
                  })
                }), (0, ls.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, ls.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, ls.jsx)(yf.d, {
                      text: RP[JP]
                    }), (0, ls.jsxs)("span", {
                      children: [AP, "/", SP]
                    })]
                  }), (0, ls.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, ls.jsx)("div", {
                      style: {
                        width: 100 * AP / SP + "%"
                      }
                    }), GP > 0 && (0, ls.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * GP / SP + "%"
                      }
                    })]
                  })]
                }), GP > 0 && AP < SP && (0, ls.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    fP.send(HP, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: JP
                    })
                  },
                  children: sP(`${NI}coreDeposit`, {
                    amount: String(GP)
                  })
                })]
              }, JP)
            }))
          }), JP.baf2CoreCharge && (0, ls.jsx)(XI, {
            charge: JP.baf2CoreCharge,
            hint: JP.baf2CoreChargeHint,
            itemNames: RP
          }), !GP && lP.length > 1 && (0, ls.jsx)(SS.j, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              fP.send(HP, {
                baf2CoreAction: "submit"
              })
            },
            children: sP(`${NI}coreHandOver`)
          }), !GP && void 0 !== IP && (0, ls.jsx)("p", {
            className: "Baf2CoreHint",
            children: sP(`${NI}coreKeepRest`, {
              item: (0, df.f)(sP, IP)
            })
          }), !GP && !wP && 0 === lP.length && void 0 === IP && (0, ls.jsx)("p", {
            className: "Baf2CoreHint",
            children: sP(`${NI}coreNothingHeld`)
          }), (0, ls.jsx)(iI, {
            message: JP,
            itemNames: RP
          })]
        }), (0, ls.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, ls.jsx)("h3", {
            children: sP(`${NI}coreRewards`)
          }), (0, ls.jsx)(ZI, {
            def: AP,
            tier: SP + 1,
            itemNames: RP
          })]
        })]
      })
    }

    function eI(PP) {
      let {
        message: JP,
        itemNames: RP,
        shown: AP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)(), sP = JP.baf2CoreTier, SP = xP(AP), GP = AP <= sP, lP = new Map(JP.baf2CoreBanked), wP = !LP(sP, ZP(JP)) && AP === sP;
      return (0, ls.jsxs)("div", {
        className: Gf()("Baf2CoreBody", {
          Locked: !GP
        }),
        children: [(0, ls.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, ls.jsx)("h3", {
            children: fP(GP ? `${NI}coreItTook` : `${NI}coreItNeeds`)
          }), 0 === SP.cost.length && (0, ls.jsx)("p", {
            className: "Baf2CoreHint",
            children: fP(`${NI}coreTierStart`)
          }), SP.cost.length > 0 && (0, ls.jsx)(cI, {
            def: SP,
            reached: GP,
            banked: PP => {
              var JP;
              return function(PP, JP, RP, AP) {
                let fP = PP;
                for (let SP = JP + 2; SP <= RP; SP++) {
                  var sP;
                  const PP = xP(SP).cost.find((PP => PP.item === AP)),
                    JP = Math.min(fP, null !== (sP = null === PP || void 0 === PP ? void 0 : PP.amount) && void 0 !== sP ? sP : 0);
                  if (SP === RP) return JP;
                  fP -= JP
                }
                return 0
              }(null !== (JP = lP.get(PP)) && void 0 !== JP ? JP : 0, sP, AP, PP)
            },
            itemNames: RP
          }), SP.charge && (0, ls.jsx)(oI, {
            charge: SP.charge,
            reached: GP,
            itemNames: RP
          }), wP && (0, ls.jsxs)(ls.Fragment, {
            children: [(0, ls.jsx)("p", {
              className: "Baf2CoreHint",
              children: FI(fP, sP)
            }), (0, ls.jsx)(iI, {
              message: JP,
              itemNames: RP
            })]
          })]
        }), (0, ls.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, ls.jsx)("h3", {
            children: fP(GP ? `${NI}coreGave` : `${NI}coreLockedRewards`)
          }), (0, ls.jsx)(ZI, {
            def: SP,
            tier: AP,
            itemNames: RP
          })]
        })]
      })
    }

    function dI(PP, JP) {
      const {
        key: RP,
        params: AP
      } = vP(JP - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return PP(`${NI}${RP}`, AP)
    }
    const KI = "buildAFactory2Game:",
      BI = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      QI = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function CI(PP) {
      let {
        view: JP,
        close: RP,
        askIslands: fP
      } = PP;
      const {
        t: sP
      } = (0, gf.A)(), [SP, GP] = (0, AP.useState)(!1);
      (0, AP.useEffect)((() => {
        if (!SP) return;
        const PP = window.setTimeout((() => {
          GP(!1)
        }), Hf.b);
        return () => {
          window.clearTimeout(PP)
        }
      }), [SP]);
      const {
        message: lP,
        itemNames: wP
      } = JP, IP = lP.baf2CoreTier, gP = xP(IP), jP = LP(IP, ZP(lP)), [zP, pP] = lP.baf2CoreMachines, [HP, nP] = lP.baf2CoreBelts, DP = lP.baf2CoreStorage, TP = lP.baf2CoreReady, [hP, aP] = (0, AP.useState)(null), YP = (null === hP || void 0 === hP ? void 0 : hP.at) === IP && hP.ready === TP ? hP.tier : jP ? IP + 1 : IP;
      let iP = "coreTierLocked";
      YP <= IP ? iP = "coreTierReached" : YP === IP + 1 && (iP = "coreTierNext");
      const WP = sP(`${KI}${xP(YP).nameKey}`),
        mP = YP === IP + 1 ? jP : null,
        OP = vP(YP, {
          tier: iP,
          stage: BI[iP],
          atomic: QI[iP]
        }),
        rP = sP(`${KI}${OP.key}`, {
          ...OP.params,
          name: WP
        }),
        XP = vP(IP, yP),
        oP = sP(`${KI}${XP.key}`, {
          ...XP.params,
          name: sP(`${KI}${gP.nameKey}`)
        });
      return (0, ls.jsx)(sS.e, {
        close: RP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, ls.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              children: [(0, ls.jsx)("h2", {
                id: "baf2CoreTitle",
                children: sP(`${KI}coreTitle`)
              }), void 0 !== lP.baf2CoreIslandName && (0, ls.jsx)("p", {
                className: "Baf2CoreIsland",
                children: lP.baf2CoreIslandName
              }), (0, ls.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, ls.jsx)("span", {
                  children: oP
                }), (0, ls.jsx)("span", {
                  className: Gf()({
                    Full: zP >= pP
                  }),
                  children: sP(`${KI}coreMachineCount`, {
                    amount: String(zP),
                    total: String(pP)
                  })
                }), (0, ls.jsx)("span", {
                  className: Gf()({
                    Full: HP >= nP
                  }),
                  children: sP(`${KI}coreBeltCount`, {
                    amount: String(HP),
                    total: String(nP)
                  })
                }), void 0 !== DP && (0, ls.jsx)("span", {
                  className: Gf()({
                    Full: DP[0] >= DP[1]
                  }),
                  children: sP(`${KI}coreStorageCount`, {
                    amount: String(DP[0]),
                    total: String(DP[1])
                  })
                })]
              })]
            }), (0, ls.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [lP.baf2CoreIslands && (0, ls.jsx)(SS.c, {
                className: "Baf2CoreIslandsButton",
                disabled: SP,
                onClick: () => {
                  GP(!0), fP()
                },
                children: sP(`${KI}islandsOpenButton`)
              }), (0, ls.jsx)(SS.g, {
                onClick: RP
              })]
            })]
          }), (0, ls.jsx)(yI, {
            tier: IP,
            shown: YP,
            pv: PP => {
              aP({
                tier: PP,
                at: IP,
                ready: TP
              })
            }
          }), (0, ls.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [rP, YP > IP + 1 && (0, ls.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: dI(sP, YP)
            })]
          }), 6 === YP && YP > IP && (0, ls.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: sP(`${KI}coreStagesNote`)
          }), 11 === YP && YP > IP && (0, ls.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: sP(`${KI}coreAtomicNote`)
          }), mP && (0, ls.jsx)(qI, {
            message: lP,
            itemNames: wP,
            next: mP
          }), !mP && (0, ls.jsx)(eI, {
            message: lP,
            itemNames: wP,
            shown: YP
          })]
        })
      })
    }
    const MI = {
      stepDropToRuin: "ruin",
      stepDropToOldWorks: "works",
      stepCometDrop: "comet",
      stepIsotopeAfterComet: "comet",
      stepCometOwedReady: "owed",
      stepIsotopeReady: "owed",
      stepIsotopeAgain: "owed",
      stepIsotopeAgainHome: "owed",
      stepCometThenDig: "owed",
      stepDropToDig: "dig"
    };
    const UI = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Cf,
      nameKey: "item:relayCoil",
      useKey: "buildAFactory2Game:dropSalvageCoil",
      params: {
        amount: String(2)
      }
    }, {
      item: "Deposit Seed (Copper)",
      nameKey: "buildAFactory2Game:dropSalvageSeedName",
      useKey: "buildAFactory2Game:dropSalvageSeed"
    }];

    function tI(PP) {
      return PP.baf2DropCometOreOnly ? "dropCometOre" : PP.baf2DropCometIsotope ? "seed" === PP.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function bI(PP) {
      let {
        message: JP,
        quests: RP,
        close: fP,
        leave: sP
      } = PP;
      const SP = LS(),
        {
          t: GP
        } = (0, gf.A)(),
        lP = (0, rw.l)(Zf, RP.get()),
        wP = function(PP) {
          var JP;
          if (!mP(PP.tutorial)) return null;
          const RP = PP.rows.find((PP => PP.current)),
            AP = RP ? MI[RP.key] : void 0;
          return null !== (JP = null !== AP && void 0 !== AP ? AP : PP.side ? MI[PP.side.row.key] : void 0) && void 0 !== JP ? JP : null
        }(lP),
        IP = null === lP.tier || tf(lP.tier),
        gP = IP ? UI : UI.filter((PP => {
          let {
            item: JP
          } = PP;
          return JP !== Cf
        })),
        [jP, vP] = (0, AP.useState)(null),
        yP = null !== jP && void 0 !== jP ? jP : !JP.baf2DropFoundSalvage && IP,
        zP = JP.baf2DropRuinDistance,
        pP = JP.baf2DropComet,
        xP = JP.baf2DropOldWorks,
        LP = JP.baf2DropGrove,
        HP = function(PP) {
          return 2 + Number(void 0 !== PP.baf2DropComet) + Number(!!PP.baf2DropOwedComet || void 0 !== PP.baf2DropOwedWaitMinutes) + Number(void 0 !== PP.baf2DropDigDistance) + Number(void 0 !== PP.baf2DropOldWorks) + Number(void 0 !== PP.baf2DropGrove)
        }(JP),
        ZP = PP => {
          SP.send("baf2Drop", {
            baf2DropTo: PP
          }), sP()
        };
      let nP = GP("buildAFactory2Game:dropRuinNone");
      if (null !== zP) {
        let PP = JP.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        JP.baf2DropRuinOldWorks && (PP = "dropRuinOldWorks");
        const RP = void 0 === JP.baf2DropRuinCluster ? GP("buildAFactory2Game:dropRuinOpen") : GP("buildAFactory2Game:dropRuinCluster", {
          count: String(JP.baf2DropRuinCluster)
        });
        nP = `${GP(`buildAFactory2Game:${PP}`,{distance:String(zP)})} ${RP}`
      }
      let DP = GP("buildAFactory2Game:dropBelowDescription");
      void 0 !== JP.baf2DropBelowLook && (DP = GP("buildAFactory2Game:dropBelowLook", {
        look: GP(JP.baf2DropBelowLook)
      }));
      const TP = "buildAFactory2Game:wildsRegion_survivorGrove" === JP.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        hP = Ss(GP, 60 * function(PP) {
          const [JP, RP] = (0, AP.useState)((() => Date.now())), [fP, sP] = (0, AP.useState)(JP);
          return (0, AP.useEffect)((() => {
            const PP = Date.now();
            RP(PP), sP(PP)
          }), [PP]), (0, AP.useEffect)((() => {
            const PP = window.setInterval((() => {
              sP(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(PP)
            }
          }), []), Math.max(1, PP.baf2DropRenewMinutes - Math.floor((fP - JP) / 6e4))
        }(JP)),
        aP = function(PP, JP, RP) {
          return "ruin" === PP && !RP || "owed" === PP && !JP.baf2DropOwedComet ? null : PP
        }(wP, JP, null !== zP),
        YP = function(PP) {
          for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
          return Gf()("Baf2DropTile", ...RP, {
            Wanted: aP === PP
          })
        };
      return (0, ls.jsx)(sS.e, {
        close: fP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, ls.jsxs)("section", {
          className: Gf()("Baf2Panel Baf2DropMap", {
            Many: HP >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              children: [(0, ls.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: GP("buildAFactory2Game:dropMapTitle")
              }), (0, ls.jsx)("p", {
                children: GP("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, ls.jsx)(SS.g, {
              onClick: fP
            })]
          }), (0, ls.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== pP && (0, ls.jsxs)(SS.v, {
              className: YP("comet", "Baf2DropComet"),
              onClick: () => {
                ZP("comet")
              },
              children: [(0, ls.jsx)("strong", {
                children: GP("buildAFactory2Game:dropComet")
              }), (0, ls.jsx)("span", {
                children: GP(`buildAFactory2Game:${tI(JP)}`, {
                  distance: String(pP)
                })
              })]
            }), JP.baf2DropOwedComet && (0, ls.jsxs)(SS.v, {
              className: YP("owed", "Baf2DropComet"),
              onClick: () => {
                ZP("owed")
              },
              children: [(0, ls.jsx)("strong", {
                children: GP("buildAFactory2Game:dropOwedComet")
              }), (0, ls.jsx)("span", {
                children: JP.baf2DropOwedIsotope ? GP("buildAFactory2Game:dropOwedIsotopeDescription") : GP("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== JP.baf2DropOwedWaitMinutes && (0, ls.jsxs)(SS.v, {
              className: YP("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, ls.jsx)("strong", {
                children: GP("buildAFactory2Game:dropOwedComet")
              }), (0, ls.jsx)("span", {
                children: GP("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(JP.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, ls.jsxs)(SS.c, {
              className: YP("below"),
              onClick: () => {
                ZP("below")
              },
              children: [(0, ls.jsx)("strong", {
                children: GP("buildAFactory2Game:dropBelow")
              }), (0, ls.jsx)("span", {
                children: DP
              })]
            }), void 0 !== JP.baf2DropDigDistance && (0, ls.jsxs)(SS.m, {
              className: YP("dig"),
              onClick: () => {
                ZP("dig")
              },
              children: [(0, ls.jsx)("strong", {
                children: GP("buildAFactory2Game:dropDig")
              }), (0, ls.jsx)("span", {
                children: GP("buildAFactory2Game:dropDigDescription", {
                  distance: String(JP.baf2DropDigDistance),
                  y: ss(JP.baf2DropDigY)
                })
              })]
            }), void 0 !== LP && (0, ls.jsxs)(SS.m, {
              className: YP("grove", "Baf2DropGrove"),
              onClick: () => {
                ZP("grove")
              },
              children: [(0, ls.jsx)("strong", {
                children: GP("buildAFactory2Game:dropGrove")
              }), (0, ls.jsx)("span", {
                children: GP(`buildAFactory2Game:${TP}`, {
                  distance: String(LP)
                })
              })]
            }), (0, ls.jsxs)(SS.j, {
              className: YP("ruin"),
              disabled: null === zP,
              onClick: () => {
                ZP("ruin")
              },
              children: [(0, ls.jsx)("strong", {
                children: GP("buildAFactory2Game:dropRuin")
              }), (0, ls.jsx)("span", {
                children: nP
              })]
            }), void 0 !== xP && (0, ls.jsxs)(SS.J, {
              className: YP("works"),
              onClick: () => {
                ZP("works")
              },
              children: [(0, ls.jsx)("strong", {
                children: GP("buildAFactory2Game:dropOldWorks")
              }), (0, ls.jsx)("span", {
                children: GP("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(xP)
                })
              })]
            })]
          }), (0, ls.jsx)("p", {
            className: "Baf2DropRenew",
            children: GP("buildAFactory2Game:dropRenew", {
              time: hP
            })
          }), (0, ls.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: yP,
            onToggle: PP => {
              PP.currentTarget.open !== yP && vP(PP.currentTarget.open)
            },
            children: [(0, ls.jsx)("summary", {
              children: GP("buildAFactory2Game:dropSalvageWhat")
            }), (0, ls.jsx)("p", {
              children: GP("buildAFactory2Game:dropSalvageIntro")
            }), (0, ls.jsx)("ul", {
              children: gP.map((PP => {
                let {
                  item: JP,
                  nameKey: RP,
                  useKey: AP,
                  params: fP
                } = PP;
                return (0, ls.jsxs)("li", {
                  children: [(0, ls.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, ls.jsx)(vf.d, {
                      itemName: JP,
                      amount: 0
                    })
                  }), (0, ls.jsxs)("span", {
                    children: [(0, ls.jsx)("strong", {
                      children: GP(RP)
                    }), ": ", GP(AP, fP)]
                  })]
                }, JP)
              }))
            })]
          })]
        })
      })
    }
    const VI = "buildAFactory2Game:";

    function EI(PP, JP) {
      return PP.sendIslandEdit(RJ, {
        baf2CoopAction: "leave",
        baf2IslandId: JP.baf2IslandId
      })
    }

    function uI(PP) {
      let {
        card: JP,
        canRename: RP,
        done: fP,
        t: sP
      } = PP;
      const SP = LS(),
        [GP, lP] = (0, AP.useState)(JP.baf2IslandName),
        wP = El(GP),
        IP = "" === wP || ul(wP),
        gP = () => {
          !IP && RP && (wP !== JP.baf2IslandName ? fP(SP.sendIslandEdit(JJ, {
            baf2IslandsAction: "rename",
            baf2IslandId: JP.baf2IslandId,
            baf2IslandName: wP
          })) : fP(null))
        },
        jP = () => {
          fP(null)
        };
      return (0, ls.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Zw(jP),
        children: [(0, ls.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [sP(`${VI}islandsRenameLabel`), (0, ls.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: GP,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: nw,
            onChange: PP => {
              lP(PP.target.value)
            },
            ...Hw(gP, jP)
          })]
        }), "" === wP && (0, ls.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: sP(`${VI}islandsRenameEmpty`)
        }), ul(wP) && (0, ls.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: sP(`${VI}islandsNameReserved`)
        }), (0, ls.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, ls.jsx)(SS.m, {
            disabled: IP || !RP,
            onClick: gP,
            children: sP(`${VI}islandsRenameSave`)
          }), (0, ls.jsx)(SS.c, {
            onClick: jP,
            children: sP(`${VI}islandsCancel`)
          })]
        })]
      })
    }

    function Pg(PP) {
      let {
        card: JP,
        canDelete: RP,
        done: fP,
        t: sP
      } = PP;
      const SP = LS(),
        [GP, lP] = (0, AP.useState)(""),
        wP = function(PP, JP) {
          return El(PP).toLowerCase() === El(JP).toLowerCase()
        }(GP, JP.baf2IslandName),
        IP = () => {
          wP && RP && fP(SP.sendIslandEdit(JJ, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: JP.baf2IslandId
          }))
        },
        gP = () => {
          fP(null)
        },
        jP = ww("name"),
        [vP, yP = ""] = sP(`${VI}islandsDeleteConfirm`, {
          name: jP
        }).split(jP);
      return (0, ls.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Zw(gP),
        children: [(0, ls.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, ls.jsxs)("span", {
            children: [vP, (0, ls.jsx)("strong", {
              children: JP.baf2IslandName
            }), yP]
          }), (0, ls.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: GP,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: nw,
            onChange: PP => {
              lP(PP.target.value)
            },
            ...Hw(IP, gP)
          })]
        }), zw(JP) && (0, ls.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: sP(`${VI}islandsDeleteLeftBack`)
        }), (0, ls.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, ls.jsx)(SS.J, {
            disabled: !wP || !RP,
            onClick: IP,
            children: sP(`${VI}islandsDeleteForGood`)
          }), (0, ls.jsx)(SS.c, {
            onClick: gP,
            children: sP(`${VI}islandsCancel`)
          })]
        })]
      })
    }

    function Jg(PP) {
      let {
        members: JP,
        t: RP
      } = PP;
      const AP = JP.length;
      return (0, ls.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, ls.jsxs)("span", {
          children: [1 === AP ? RP(`${VI}islandsPlayersOne`) : RP(`${VI}islandsPlayers`, {
            count: String(AP)
          }), " "]
        }), JP.map(((PP, JP) => (0, ls.jsxs)("span", {
          className: Gf()("Baf2IslandMember", {
            Here: PP.baf2MemberHere
          }),
          title: PP.baf2MemberHere ? RP(`${VI}islandsPlayerHere`) : void 0,
          children: [PP.baf2MemberName, JP < AP - 1 ? ", " : ""]
        }, PP.baf2MemberKey)))]
      })
    }

    function Rg(PP) {
      let {
        card: JP,
        answered: RP,
        nowMs: fP,
        t: sP
      } = PP;
      const SP = LS(),
        [GP, lP] = (0, AP.useState)(new Map),
        wP = zw(JP);
      if (!wP) return null;
      return (0, ls.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, ls.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: sP(`${VI}islandsLeftTitle`)
        }), (0, ls.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: wP.left.map((PP => {
            const AP = PP.baf2LeftKey,
              IP = xw(GP.get(AP), RP, fP),
              gP = function(PP) {
                return 1 === PP ? [`${Ul}islandsLeftItemsOne`] : [`${Ul}islandsLeftItems`, {
                  count: String(PP)
                }]
              }(PP.baf2LeftItems);
            return (0, ls.jsx)("li", {
              className: Gf()("Baf2IslandPerson", {
                Pending: IP
              }),
              children: (0, ls.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, ls.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: PP.baf2LeftName
                }), (0, ls.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: sP(gP[0], gP[1])
                }), wP.claim && (0, ls.jsx)(SS.m, {
                  className: "Baf2IslandPersonButton",
                  disabled: IP,
                  onClick: () => {
                    (PP => {
                      const RP = SP.sendIslandEdit(RJ, {
                        baf2CoopAction: "claim",
                        baf2IslandId: JP.baf2IslandId,
                        baf2LeftKey: PP
                      });
                      lP((JP => new Map(JP).set(PP, {
                        atMs: Date.now(),
                        answer: RP
                      })))
                    })(AP)
                  },
                  children: sP(`${VI}islandsClaim`)
                })]
              })
            }, AP)
          }))
        }), wP.goThere && (0, ls.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: sP(`${VI}islandsClaimGoThere`)
        })]
      })
    }

    function Ag(PP) {
      let {
        card: JP,
        view: RP,
        blocked: fP,
        maxIslands: sP,
        answered: SP,
        nowMs: GP,
        done: lP,
        openSocial: wP,
        t: IP
      } = PP;
      const gP = LS(),
        [jP, vP] = (0, AP.useState)(new Map),
        [yP, zP] = (0, AP.useState)(new Map),
        [pP, xP] = (0, AP.useState)(null),
        LP = (0, AP.useRef)(null);
      aw(LP);
      const HP = JP.baf2IslandId,
        ZP = JP.baf2IslandCoop,
        nP = null !== ZP && void 0 !== ZP && ZP.baf2CoopMembers.some((PP => PP.baf2MemberKey === pP)) ? pP : null,
        DP = function(PP, JP) {
          const RP = PP.baf2IslandCoop;
          return RP && pw(RP) || null !== JP ? void 0 : PP.baf2IslandInvitable
        }(JP, fP),
        TP = function(PP, JP) {
          const RP = PP.baf2IslandCoop;
          return RP && pw(RP) ? {
            key: `${Ul}islandsCoopFull`,
            params: {
              max: String(RP.baf2CoopMax)
            }
          } : void 0 !== PP.baf2IslandInvitable && null === JP || RP && !RP.baf2CoopManageHere ? null : "degraded" === JP || "stuck" === JP ? {
            key: `${Ul}islandsInviteNotLoaded`
          } : null === JP || function(PP) {
            return "notHome" === PP || "wilds" === PP || "visiting" === PP
          }(JP) || Aw(JP) ? {
            key: `${Ul}islandsInviteGoThere`
          } : {
            key: `${Ul}islandsInviteBusy`
          }
        }(JP, fP),
        hP = () => {
          var PP;
          xP(null), null === (PP = LP.current) || void 0 === PP || PP.focus()
        };
      return (0, ls.jsxs)("div", {
        ref: LP,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Zw(null === nP ? lP : hP),
        children: [ZP && (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: IP(`${VI}islandsPlayersTitle`, {
              count: String(ZP.baf2CoopMembers.length),
              max: String(ZP.baf2CoopMax)
            })
          }), (0, ls.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: ZP.baf2CoopMembers.map(((PP, JP) => {
              const AP = PP.baf2MemberKey,
                fP = xw(jP.get(AP), SP, GP);
              return (0, ls.jsxs)("li", {
                className: Gf()("Baf2IslandPerson", {
                  Pending: fP
                }),
                children: [(0, ls.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, ls.jsx)("span", {
                    className: Gf()("Baf2IslandPersonName", {
                      Here: PP.baf2MemberHere
                    }),
                    children: PP.baf2MemberName
                  }), PP.baf2MemberHere && (0, ls.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: IP(`${VI}islandsPlayerHere`)
                  }), 0 === JP && (0, ls.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: IP(`${VI}islandsPlayerOwner`)
                  }), RP.remove && JP > 0 && !fP && nP !== AP && (0, ls.jsx)(SS.M, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var PP;
                      xP(AP), null === (PP = LP.current) || void 0 === PP || PP.focus()
                    },
                    children: IP(`${VI}islandsRemove`)
                  })]
                }), nP === AP && (0, ls.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, ls.jsx)("p", {
                    children: Iw(IP, `${VI}islandsRemoveConfirm`, {
                      player: PP.baf2MemberName
                    })
                  }), (0, ls.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, ls.jsx)(SS.J, {
                      onClick: () => {
                        (PP => {
                          const JP = gP.sendIslandEdit(RJ, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: HP,
                            baf2MemberKey: PP.baf2MemberKey
                          });
                          vP((RP => new Map(RP).set(PP.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: JP
                          }))), hP()
                        })(PP)
                      },
                      children: IP(`${VI}islandsRemoveYes`)
                    }), (0, ls.jsx)(SS.c, {
                      onClick: hP,
                      children: IP(`${VI}islandsCancel`)
                    })]
                  })]
                })]
              }, AP)
            }))
          })]
        }), (void 0 !== DP || null !== TP) && (0, ls.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: IP(`${VI}islandsInviteTitle`)
        }), !ZP && (void 0 !== DP || null !== TP) && (0, ls.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: IP(`${VI}islandsInviteShareNote`)
        }), 0 === (null === DP || void 0 === DP ? void 0 : DP.length) && (0, ls.jsx)(fg, {
          openSocial: wP,
          t: IP
        }), void 0 !== DP && DP.length > 0 && (0, ls.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: DP.map((PP => {
            const JP = !0 === PP.baf2InvitableSent || xw(yP.get(PP.baf2InvitableId), SP, GP);
            return (0, ls.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, ls.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, ls.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: PP.baf2InvitableName
                }), PP.baf2InvitableFull && !JP && (0, ls.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: IP(`${VI}islandsInviteTheirFull`, {
                    max: String(sP)
                  })
                }), (JP || !PP.baf2InvitableFull) && (0, ls.jsx)(SS.m, {
                  className: "Baf2IslandPersonButton",
                  disabled: JP,
                  onClick: () => {
                    (PP => {
                      const JP = gP.sendIslandEdit(RJ, {
                        baf2CoopAction: "invite",
                        baf2IslandId: HP,
                        baf2InvitableId: PP
                      });
                      zP((RP => new Map(RP).set(PP, {
                        atMs: Date.now(),
                        answer: JP
                      })))
                    })(PP.baf2InvitableId)
                  },
                  children: IP(JP ? `${VI}islandsInvited` : `${VI}islandsInvite`)
                })]
              })
            }, PP.baf2InvitableId)
          }))
        }), TP && (0, ls.jsx)(Ww, {
          note: TP,
          t: IP
        }), (0, ls.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, ls.jsx)(SS.c, {
            onClick: lP,
            children: IP(`${VI}islandsDone`)
          })
        })]
      })
    }

    function fg(PP) {
      let {
        openSocial: JP,
        t: RP
      } = PP;
      return (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: RP(JP ? `${VI}islandsInviteNobody` : `${VI}islandsInviteNobodyGuest`)
        }), JP && (0, ls.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, ls.jsx)(SS.c, {
            onClick: JP,
            children: RP("socialBar:social")
          })
        })]
      })
    }

    function sg(PP) {
      let {
        className: JP,
        text: RP,
        ConfirmButton: fP,
        confirmLabel: sP,
        canConfirm: SP,
        send: GP,
        done: lP,
        t: wP
      } = PP;
      const IP = (0, AP.useRef)(null);
      aw(IP);
      const gP = () => {
        lP(null)
      };
      return (0, ls.jsxs)("div", {
        ref: IP,
        tabIndex: -1,
        className: Gf()("Baf2IslandForm", JP),
        ...Zw(gP),
        children: [(0, ls.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: RP
        }), (0, ls.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, ls.jsx)(fP, {
            disabled: !SP,
            onClick: () => {
              SP && lP(GP())
            },
            children: sP
          }), (0, ls.jsx)(SS.c, {
            onClick: gP,
            children: wP(`${VI}islandsCancel`)
          })]
        })]
      })
    }

    function Sg(PP) {
      return "hidden" !== PP
    }

    function Gg(PP) {
      var JP, RP;
      let {
        card: fP,
        keepOwn: sP,
        blocked: SP,
        maxIslands: GP,
        serverNowMs: lP,
        nowMs: wP,
        actions: IP,
        full: gP,
        waits: jP,
        answered: vP,
        mode: yP,
        setMode: zP,
        pending: pP,
        onSent: xP,
        switchTo: LP,
        leave: HP,
        coopOn: ZP,
        openSocial: nP,
        t: DP
      } = PP;
      const TP = LS(),
        hP = fP.baf2IslandActive,
        aP = hP ? null : function(PP, JP) {
          if (PP <= 0) return null;
          const RP = JP - PP;
          if (RP < Ps) return [`${Ul}islandsPlayedJustNow`];
          if (RP < tl) return [`${Ul}islandsPlayedMinutes`, {
            minutes: String(Math.floor(RP / Ps))
          }];
          if (RP < bl) return [`${Ul}islandsPlayedHours`, {
            hours: String(Math.floor(RP / tl))
          }];
          const AP = Math.floor(RP / bl);
          return 1 === AP ? [`${Ul}islandsPlayedDay`] : [`${Ul}islandsPlayedDays`, {
            days: String(AP)
          }]
        }(fP.baf2IslandLastPlayedMs, lP),
        YP = void 0 === (iP = fP.baf2IslandItems) ? null : 0 === iP ? [`${Ul}islandsItemsNone`] : 1 === iP ? [`${Ul}islandsItemsOne`] : [`${Ul}islandsItems`, {
          count: String(iP)
        }];
      var iP;
      const WP = function(PP) {
          return PP ? 1 === PP ? [`${Ul}islandsWaitingOne`] : [`${Ul}islandsWaiting`, {
            count: String(PP)
          }] : null
        }(fP.baf2IslandWaiting),
        mP = fP.baf2IslandUnreadable,
        OP = fP.baf2IslandCoop,
        rP = yw(fP, IP, sP, gP, ZP, SP),
        XP = (0, AP.useRef)(null);
      Dw(null !== yP, XP);
      const oP = () => {
          var PP;
          zP(null), null === (PP = XP.current) || void 0 === PP || PP.focus()
        },
        NP = (PP, JP) => {
          oP(), null !== PP && xP(PP, JP)
        },
        cP = (PP, JP) => DP(`${VI}${PP}`, {
          time: Ss(DP, JP)
        });
      return (0, ls.jsxs)("li", {
        ref: XP,
        tabIndex: -1,
        className: Gf()("Baf2IslandCard", {
          Active: hP,
          Pending: pP,
          Shared: void 0 !== OP
        }),
        children: [(0, ls.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, ls.jsx)("strong", {
            className: "Baf2IslandName",
            children: fP.baf2IslandName
          }), hP && (0, ls.jsx)("span", {
            className: "Baf2IslandBadge",
            children: DP(`${VI}islandsOnThis`)
          }), OP && (0, ls.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: DP(`${VI}islandsShared`)
          })]
        }), "member" === (null === OP || void 0 === OP ? void 0 : OP.baf2CoopRole) && (0, ls.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Iw(DP, `${VI}islandsSharedBy`, {
            owner: OP.baf2CoopOwner
          })
        }), void 0 !== mP && (0, ls.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: DP("newer" === mP ? `${VI}islandsUnreadable` : `${VI}islandsDamaged`)
        }), "corrupt" === mP && gP && (0, ls.jsx)("p", {
          className: "Baf2IslandStats",
          children: DP(`${VI}islandsDamagedFull`)
        }), void 0 === mP && (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)(iw, {
            tier: fP.baf2IslandTier,
            t: DP
          }), (0, ls.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, ls.jsx)("span", {
              children: 1 === fP.baf2IslandQuestsDone ? DP(`${VI}islandsQuestsDoneOne`) : DP(`${VI}islandsQuestsDone`, {
                count: String(fP.baf2IslandQuestsDone)
              })
            }), (0, ls.jsx)("span", {
              children: 1 === fP.baf2IslandMachines ? DP(`${VI}islandsMachinesOne`) : DP(`${VI}islandsMachines`, {
                count: String(fP.baf2IslandMachines)
              })
            }), YP && (0, ls.jsx)("span", {
              children: DP(YP[0], YP[1])
            }), WP && (0, ls.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: DP(WP[0], WP[1])
            }), aP && (0, ls.jsx)("span", {
              children: DP(aP[0], aP[1])
            })]
          })]
        }), OP && void 0 === OP.baf2CoopState && "people" !== yP && (0, ls.jsx)(Jg, {
          members: OP.baf2CoopMembers,
          t: DP
        }), null === yP && (0, ls.jsx)(Rg, {
          card: fP,
          answered: vP,
          nowMs: wP,
          t: DP
        }), rP.note && (0, ls.jsx)(Ww, {
          note: rP.note,
          className: Gf()({
            Unreachable: void 0 !== (null === OP || void 0 === OP ? void 0 : OP.baf2CoopState)
          }),
          t: DP
        }), "rename" === yP && (0, ls.jsx)(uI, {
          card: fP,
          canRename: "enabled" === rP.rename,
          done: NP,
          t: DP
        }), "delete" === yP && (0, ls.jsx)(Pg, {
          card: fP,
          canDelete: "enabled" === rP.delete,
          done: PP => {
            NP(PP, OP ? "delete" : void 0)
          },
          t: DP
        }), "people" === yP && (0, ls.jsx)(Ag, {
          card: fP,
          view: rP,
          blocked: SP,
          maxIslands: GP,
          answered: vP,
          nowMs: wP,
          done: oP,
          openSocial: nP,
          t: DP
        }), "leave" === yP && (0, ls.jsx)(sg, {
          className: "Leave",
          text: Iw(DP, `${VI}islandsLeaveConfirm`, {
            island: fP.baf2IslandName,
            owner: null !== (JP = null === (RP = fP.baf2IslandCoop) || void 0 === RP ? void 0 : RP.baf2CoopOwner) && void 0 !== JP ? JP : ""
          }),
          ConfirmButton: SS.J,
          confirmLabel: DP(`${VI}islandsLeaveYes`),
          canConfirm: "enabled" === rP.leave,
          send: () => EI(TP, fP),
          done: PP => {
            NP(PP, "leave"), null !== PP && hP && HP()
          },
          t: DP
        }), "unshare" === yP && (0, ls.jsx)(sg, {
          className: "Unshare",
          text: Iw(DP, `${VI}islandsStopSharingConfirm`, {
            island: fP.baf2IslandName
          }),
          ConfirmButton: SS.m,
          confirmLabel: DP(`${VI}islandsStopSharing`),
          canConfirm: "enabled" === rP.unshare,
          send: () => TP.sendIslandEdit(RJ, {
            baf2CoopAction: "unshare",
            baf2IslandId: fP.baf2IslandId
          }),
          done: PP => {
            NP(PP), null !== PP && HP()
          },
          t: DP
        }), null === yP && !pP && (0, ls.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": fP.baf2IslandName,
          children: [Sg(rP.switch) && (0, ls.jsx)(SS.m, {
            disabled: "enabled" !== rP.switch,
            onClick: LP,
            children: "tryAgain" === rP.switchLabel ? DP(`${VI}islandsTryAgain`) : jP.switch > 0 ? cP("islandsSwitchIn", jP.switch) : DP(`${VI}islandsSwitch`)
          }), Sg(rP.rename) && (0, ls.jsx)(SS.c, {
            disabled: "enabled" !== rP.rename,
            onClick: () => {
              zP("rename")
            },
            children: DP(`${VI}islandsRename`)
          }), Sg(rP.people) && (0, ls.jsx)(SS.c, {
            disabled: "enabled" !== rP.people,
            onClick: () => {
              zP("people")
            },
            children: DP("players" === rP.peopleLabel ? `${VI}islandsPlayersButton` : `${VI}islandsInviteButton`)
          }), Sg(rP.unshare) && (0, ls.jsx)(SS.c, {
            disabled: "enabled" !== rP.unshare,
            onClick: () => {
              zP("unshare")
            },
            children: DP(`${VI}islandsStopSharing`)
          }), Sg(rP.dismiss) && (0, ls.jsx)(SS.c, {
            disabled: "enabled" !== rP.dismiss,
            onClick: () => {
              xP(EI(TP, fP), "dismiss"), hP && HP()
            },
            children: DP(`${VI}islandsDismiss`)
          }), Sg(rP.leave) && (0, ls.jsx)(SS.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== rP.leave,
            onClick: () => {
              zP("leave")
            },
            children: hP && jP.switch > 0 ? cP("islandsLeaveIn", jP.switch) : DP(`${VI}islandsLeave`)
          }), Sg(rP.delete) && (0, ls.jsx)(SS.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== rP.delete,
            onClick: () => {
              zP("delete")
            },
            children: jP.change > 0 && rP.deleteWaits ? cP("islandsDeleteIn", jP.change) : DP(`${VI}islandsDelete`)
          })]
        })]
      })
    }
    const lg = "buildAFactory2Game:";

    function wg(PP) {
      let {
        invite: JP,
        actions: RP,
        full: fP,
        maxIslands: sP,
        waitSeconds: SP,
        focus: GP,
        focused: lP,
        join: wP,
        decline: IP,
        t: gP
      } = PP;
      const [jP, vP] = (0, AP.useState)(!1), yP = (0, AP.useRef)(null);
      Dw(jP, yP), (0, AP.useEffect)((() => {
        var PP;
        GP && (vP(!0), null === (PP = yP.current) || void 0 === PP || PP.focus(), lP())
      }), [GP, lP]);
      const zP = function(PP, JP, RP, AP, fP) {
          return RP ? {
            join: !1,
            note: {
              key: `${Ul}islandsJoinTooMany`,
              params: {
                max: String(AP)
              }
            }
          } : PP.baf2InvitePlayers >= fP ? {
            join: !1,
            note: {
              key: `${Ul}islandsJoinFull`
            }
          } : {
            join: JP.switch,
            note: null
          }
        }(JP, RP, fP, sP, 10),
        pP = JP.baf2InviteIsland,
        xP = JP.baf2InvitePlayers,
        LP = () => {
          var PP;
          vP(!1), null === (PP = yP.current) || void 0 === PP || PP.focus()
        },
        HP = SP > 0 && null === zP.note ? gP(`${lg}islandsJoinIn`, {
          time: Ss(gP, SP)
        }) : gP(`${lg}islandsJoin`);
      return (0, ls.jsxs)("li", {
        ref: yP,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...jP ? Zw(LP) : {},
        children: [(0, ls.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, ls.jsx)("strong", {
            className: "Baf2IslandName",
            children: pP
          })
        }), (0, ls.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Iw(gP, `${lg}islandsInvitedBy`, {
            owner: JP.baf2InviteOwner
          })
        }), (0, ls.jsx)(iw, {
          tier: JP.baf2InviteTier,
          t: gP
        }), (0, ls.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, ls.jsx)("span", {
            children: 1 === xP ? gP(`${lg}islandsPlayersCountOne`) : gP(`${lg}islandsPlayersCount`, {
              count: String(xP)
            })
          })
        }), zP.note && (0, ls.jsx)(Ww, {
          note: zP.note,
          t: gP
        }), jP && (0, ls.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Iw(gP, `${lg}islandsJoinConfirm`, {
            island: pP
          })
        }), !jP && (0, ls.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": pP,
          children: [(0, ls.jsx)(SS.m, {
            disabled: !zP.join,
            onClick: () => {
              var PP;
              vP(!0), null === (PP = yP.current) || void 0 === PP || PP.focus()
            },
            children: HP
          }), (0, ls.jsx)(SS.c, {
            onClick: IP,
            children: gP(`${lg}islandsDecline`)
          })]
        }), jP && (0, ls.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, ls.jsx)(SS.m, {
            disabled: !zP.join,
            onClick: wP,
            children: gP(`${lg}islandsJoinYes`)
          }), (0, ls.jsx)(SS.c, {
            onClick: LP,
            children: gP(`${lg}islandsCancel`)
          })]
        })]
      })
    }

    function Ig(PP) {
      let {
        invites: JP,
        actions: RP,
        full: AP,
        maxIslands: fP,
        waitSeconds: sP,
        focus: SP,
        focused: GP,
        leave: lP,
        declined: wP,
        t: IP
      } = PP;
      const gP = LS();
      return (0, ls.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, ls.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: IP(`${lg}islandsInvitesTitle`)
        }), (0, ls.jsx)("ul", {
          className: "Baf2IslandCards",
          children: JP.map((PP => {
            const JP = PP.baf2InviteId;
            return (0, ls.jsx)(wg, {
              invite: PP,
              actions: RP,
              full: AP,
              maxIslands: fP,
              waitSeconds: sP,
              focus: SP === JP,
              focused: GP,
              join: () => {
                gP.send(RJ, {
                  baf2CoopAction: "accept",
                  baf2InviteId: JP
                }), lP()
              },
              decline: () => {
                gP.send(RJ, {
                  baf2CoopAction: "decline",
                  baf2InviteId: JP
                }), wP(JP)
              },
              t: IP
            }, JP)
          }))
        })]
      })
    }
    const gg = "buildAFactory2Game:";

    function jg(PP) {
      let {
        cards: JP,
        activeName: RP,
        canStart: fP,
        waitSeconds: sP,
        leave: SP,
        t: GP
      } = PP;
      const lP = LS(),
        [wP, IP] = (0, AP.useState)(!1),
        [gP, jP] = (0, AP.useState)(""),
        vP = (0, AP.useRef)(null);
      Dw(wP, vP), (0, AP.useEffect)((() => {
        var PP;
        wP && (null === (PP = vP.current) || void 0 === PP || PP.focus())
      }), [wP]);
      const yP = Pw(JP),
        zP = El(gP),
        pP = ul(zP),
        xP = () => {
          fP && !pP && (lP.send(JJ, {
            baf2IslandsAction: "new",
            baf2IslandName: zP === yP ? "" : zP
          }), SP())
        },
        LP = () => {
          var PP;
          IP(!1), null === (PP = vP.current) || void 0 === PP || PP.focus()
        };
      return (0, ls.jsxs)("li", {
        ref: vP,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...wP ? Zw(LP) : {},
        children: [(0, ls.jsx)("strong", {
          className: "Baf2IslandName",
          children: GP(`${gg}islandsNewTitle`)
        }), !wP && (0, ls.jsx)("p", {
          className: "Baf2IslandStats",
          children: GP(`${gg}islandsNewNote`)
        }), wP && (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Iw(GP, `${gg}islandsNewConfirm`, {
              name: RP
            })
          }), (0, ls.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [GP(`${gg}islandsNewNameLabel`), (0, ls.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: gP,
              placeholder: yP,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: nw,
              onChange: PP => {
                jP(PP.target.value)
              },
              ...Hw(xP, LP)
            })]
          }), pP && (0, ls.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: GP(`${gg}islandsNameReserved`)
          })]
        }), (0, ls.jsxs)("div", {
          className: Gf()("Baf2IslandButtons", {
            Stacked: wP
          }),
          children: [(0, ls.jsx)(SS.m, {
            disabled: !fP || wP && pP,
            onClick: () => {
              if (!wP) return jP(yP), void IP(!0);
              xP()
            },
            children: sP > 0 ? GP(`${gg}islandsNewIn`, {
              time: Ss(GP, sP)
            }) : GP(wP ? `${gg}islandsNewConfirmButton` : `${gg}islandsNew`)
          }), wP && (0, ls.jsx)(SS.c, {
            onClick: LP,
            children: GP(`${gg}islandsCancel`)
          })]
        })]
      })
    }

    function vg(PP) {
      var JP, RP;
      let {
        message: fP,
        arrivedAtMs: sP,
        close: SP,
        leave: GP,
        openSocial: lP
      } = PP;
      const wP = LS(),
        {
          t: IP
        } = (0, gf.A)(),
        gP = Yw(1e3),
        [jP, vP] = (0, AP.useState)(null),
        [yP, zP] = (0, AP.useState)(new Map),
        [pP, xP] = (0, AP.useState)(new Set),
        LP = fP.baf2IslandCards,
        HP = function(PP, JP, RP, AP) {
          return (null !== PP && void 0 !== PP ? PP : []).filter((PP => JP + PP.baf2InviteLeftMs > RP && !AP.has(PP.baf2InviteId)))
        }(fP.baf2IslandsInvites, sP, gP, pP),
        ZP = HP.map((PP => PP.baf2InviteId)).join(" "),
        nP = (0, AP.useRef)(null),
        DP = Tw(nP);
      hw(), (0, AP.useEffect)((() => {
        var PP, JP;
        null !== (PP = nP.current) && void 0 !== PP && PP.contains(document.activeElement) || (null === (JP = nP.current) || void 0 === JP || JP.focus())
      }), [fP, ZP]), (0, AP.useEffect)((() => {
        zP((PP => function(PP, JP, RP, AP) {
          const fP = new Map;
          for (const sP of JP) {
            const JP = PP.get(sP.baf2IslandId);
            JP && (void 0 !== JP.untilGone || AP < JP.answer) && Gw(JP, sP, RP) && fP.set(sP.baf2IslandId, JP)
          }
          return fP.size === PP.size ? PP : fP
        }(PP, fP.baf2IslandCards, Date.now(), fP.baf2IslandsAnswered)))
      }), [fP]);
      const TP = Vl(sP, fP.baf2IslandsWaitMs, gP),
        hP = fP.baf2IslandsBlocked,
        aP = fw(hP, TP),
        YP = function(PP, JP) {
          const RP = fw(PP, 0);
          return {
            switch: RP.switch ? JP : 0,
            change: RP.change ? JP : 0
          }
        }(hP, TP),
        iP = LP.length >= fP.baf2IslandsMax,
        WP = LP.length > 0,
        mP = function(PP, JP, RP) {
          return PP + Math.max(0, RP - JP)
        }(fP.baf2IslandsNowMs, sP, gP),
        OP = null !== (JP = null === (RP = LP.find((PP => PP.baf2IslandActive))) || void 0 === RP ? void 0 : RP.baf2IslandName) && void 0 !== JP ? JP : "",
        rP = function(PP) {
          const JP = PP.filter(vw).length;
          return JP <= 1 && JP < PP.length
        }(LP),
        XP = !0 === fP.baf2IslandsCoop,
        oP = function(PP, JP) {
          const RP = PP.find((PP => PP.baf2IslandActive)),
            AP = null === RP || void 0 === RP ? void 0 : RP.baf2IslandCoop;
          return RP && "member" === (null === AP || void 0 === AP ? void 0 : AP.baf2CoopRole) ? {
            key: `${Ul}islandsKeepOwnMember`,
            names: {
              owner: AP.baf2CoopOwner,
              island: RP.baf2IslandName
            }
          } : {
            key: JP ? `${Ul}islandsKeepOwn` : `${Ul}islandsKeepOwnSolo`
          }
        }(LP, XP),
        [NP, cP] = (0, AP.useState)(null);
      (0, AP.useEffect)((() => {
        void 0 !== fP.baf2IslandsFocusInvite && cP(fP.baf2IslandsFocusInvite)
      }), [fP]);
      const FP = (0, AP.useCallback)((() => {
          cP(null)
        }), []),
        kP = jP ? LP.find((PP => PP.baf2IslandId === jP.id)) : void 0,
        qP = jP && kP && "hidden" !== yw(kP, aP, rP, iP, XP, hP)[jP.mode] ? jP : null;
      return (0, ls.jsx)(sS.e, {
        close: SP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, ls.jsxs)("section", {
          ref: nP,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: DP ? {
            marginTop: `${DP.marginTop}px`,
            maxHeight: `${DP.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              children: [(0, ls.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: IP(`${gg}islandsTitle`)
              }), WP && (0, ls.jsx)("p", {
                children: IP(`${gg}islandsSubtitle`, {
                  count: String(LP.length),
                  max: String(fP.baf2IslandsMax)
                })
              })]
            }), (0, ls.jsx)(SS.g, {
              ariaLabel: IP(`${gg}islandsClose`),
              onClick: SP
            })]
          }), (0, ls.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== hP && (0, ls.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Iw(IP, Jw(hP, Rw(LP)), {
                island: OP
              })
            }), WP && HP.length > 0 && (0, ls.jsx)(Ig, {
              invites: HP,
              actions: aP,
              full: iP,
              maxIslands: fP.baf2IslandsMax,
              waitSeconds: YP.switch,
              focus: NP,
              focused: FP,
              leave: GP,
              declined: PP => {
                xP((JP => new Set(JP).add(PP)))
              },
              t: IP
            }), WP && (0, ls.jsxs)(ls.Fragment, {
              children: [iP && (0, ls.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: IP(`${gg}islandsFull`, {
                  max: String(fP.baf2IslandsMax)
                })
              }), (0, ls.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Iw(IP, oP.key, oP.names)
              }), (0, ls.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [LP.map((PP => {
                  const JP = PP.baf2IslandId;
                  return (0, ls.jsx)(Gg, {
                    card: PP,
                    keepOwn: rP,
                    coopOn: XP,
                    openSocial: lP,
                    blocked: hP,
                    maxIslands: fP.baf2IslandsMax,
                    serverNowMs: mP,
                    nowMs: gP,
                    actions: aP,
                    full: iP,
                    waits: YP,
                    answered: fP.baf2IslandsAnswered,
                    mode: (null === qP || void 0 === qP ? void 0 : qP.id) === JP ? qP.mode : null,
                    setMode: PP => {
                      vP(null === PP ? null : {
                        id: JP,
                        mode: PP
                      })
                    },
                    pending: Gw(yP.get(JP), PP, gP),
                    onSent: (RP, AP) => {
                      zP((fP => {
                        const sP = {
                          atMs: Date.now(),
                          from: PP.baf2IslandName,
                          answer: RP
                        };
                        return new Map(fP).set(JP, AP ? {
                          ...sP,
                          untilGone: AP
                        } : sP)
                      }))
                    },
                    leave: GP,
                    switchTo: () => {
                      wP.send(JJ, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: JP
                      }), GP()
                    },
                    t: IP
                  }, JP)
                })), !iP && (0, ls.jsx)(jg, {
                  cards: LP,
                  activeName: OP,
                  canStart: aP.change,
                  waitSeconds: YP.change,
                  leave: GP,
                  t: IP
                })]
              })]
            })]
          })]
        })
      })
    }
    var yg = RP(4538);
    const zg = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        wf: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      pg = Object.keys(zg),
      xg = new Set([...Object.keys(kJ), ...[...TJ.Press.recipes, ...TJ["Wire Mill"].recipes].map((PP => PP.output))]),
      Lg = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Hg = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Zg = / Bar$|Alloy$/,
      ng = /Porkchop|Beef|Mutton|Venison|Steak/,
      Dg = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Tg = (0, AP.memo)((function(PP) {
      let {
        item: JP,
        name: RP,
        amount: AP,
        selected: fP,
        small: sP,
        onPick: SP
      } = PP;
      return (0, ls.jsxs)("button", {
        type: "button",
        className: Gf()("Baf2TermTile", {
          On: fP,
          Small: sP
        }),
        "aria-label": `${RP}: ${AP}`,
        "aria-pressed": fP,
        onClick: () => {
          SP(JP)
        },
        children: [(0, ls.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, ls.jsx)(vf.d, {
            itemName: JP,
            amount: 0
          })
        }), (0, ls.jsx)("span", {
          className: "Baf2TermCount",
          children: fs(AP, 1e4)
        }), !sP && (0, ls.jsx)("span", {
          className: "Baf2TermName",
          children: RP
        })]
      })
    }));

    function hg(PP) {
      let {
        store: JP,
        close: RP,
        send: fP
      } = PP;
      const {
        t: sP
      } = (0, gf.A)(), {
        isTouchScreen: SP
      } = (0, ff.q)(["isTouchScreen"]);
      ! function(PP) {
        const [JP, RP] = (0, AP.useState)(PP.version);
        (0, AP.useEffect)((() => (RP(PP.version), PP.subscribe((() => {
          RP(PP.version)
        })))), [PP])
      }(JP);
      const [GP, lP] = (0, AP.useState)("all"), [wP, IP] = (0, AP.useState)(!1), [gP, jP] = (0, AP.useState)(""), [vP, yP] = (0, AP.useState)(""), [zP, pP] = (0, AP.useState)(null), [xP, LP] = (0, AP.useState)(!1), [HP, ZP, nP] = function() {
        const PP = (0, AP.useRef)(null),
          [JP, RP] = (0, AP.useState)(!1),
          fP = () => {
            const JP = PP.current;
            RP(null !== JP && JP.scrollLeft + JP.clientWidth < JP.scrollWidth - 1)
          };
        return (0, AP.useEffect)(fP), (0, AP.useEffect)((() => {
          const JP = PP.current;
          if (!JP) return;
          const RP = new ResizeObserver(fP);
          return RP.observe(JP), () => {
            RP.disconnect()
          }
        }), []), [PP, JP, fP]
      }(), DP = (0, AP.useMemo)((() => new Map), [sP]), TP = PP => {
        let JP = DP.get(PP);
        return void 0 === JP && (JP = function(PP, JP) {
          const RP = /^(.+) \((.+)\)$/.exec(PP);
          return RP ? JP(RP[2], RP[1]) : PP
        }((0, df.f)(sP, PP), ((PP, JP) => sP("buildAFactory2Game:terminalTileKind", {
          kind: PP,
          base: JP
        }))), DP.set(PP, JP)), JP
      }, hP = JP.isReadOnly(), aP = xP && !hP, YP = JP.recent(), iP = JP.items(), WP = vP.trim().toLowerCase(), mP = aP ? JP.heldItems(zP) : ("recent" === GP ? YP : iP).filter((PP => {
        const JP = TP(PP);
        return ("all" === GP || "recent" === GP || function(PP) {
          return bf(PP) ? "farm" : Lg.test(PP) ? "nuclear" : Zg.test(PP) ? "bars" : ng.test(PP) ? "farm" : Hg.test(PP) ? "wf" : xg.has(PP) ? "parts" : Dg.test(PP) ? "farm" : "other"
        }(PP) === GP) && ("" === WP || JP.toLowerCase().includes(WP)) && ("" === gP || JP.toUpperCase().startsWith(gP))
      })), OP = new Set(iP.map((PP => TP(PP).charAt(0).toUpperCase()))), rP = PP => aP ? JP.heldAmount(PP) : JP.amount(PP), XP = !aP && "recent" !== GP && YP.length > 0, oP = function(PP, JP) {
        return null !== PP && JP.includes(PP) ? PP : null
      }(zP, XP ? [...mP, ...YP] : mP), NP = null === oP ? 0 : JP.amount(oP), cP = null === oP ? 0 : rP(oP), FP = (0, AP.useCallback)((PP => {
        pP((JP => JP === PP ? null : PP))
      }), []), kP = PP => cP > 0 || aP && null === oP && "fill" === PP && mP.length > 0, qP = aP ? [
        ["one", sP("buildAFactory2Game:terminalStoreOne")],
        ["stack", sP("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", sP(null === oP ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", sP("buildAFactory2Game:terminalTakeOne")],
        ["stack", sP("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", sP("buildAFactory2Game:terminalFill")]
      ], eP = aP ? sP("buildAFactory2Game:terminalStoreEmpty") : "" !== gP ? sP("buildAFactory2Game:terminalEmptyLetter", {
        letter: gP
      }) : "" !== WP ? sP("buildAFactory2Game:terminalEmptySearch", {
        query: vP
      }) : sP("buildAFactory2Game:terminalEmpty");
      return (0, ls.jsx)(sS.e, {
        close: RP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, ls.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              children: [(0, ls.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: sP(JP.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, ls.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, ls.jsx)("span", {
                  className: Gf()({
                    Off: aP
                  }),
                  children: sP("buildAFactory2Game:terminalSubtitle", {
                    count: String(JP.siloCount())
                  })
                }), !hP && (0, ls.jsx)("span", {
                  className: Gf()({
                    Off: !aP
                  }),
                  children: sP("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !hP && (0, ls.jsx)(yg.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: sP("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: sP("buildAFactory2Game:terminalModeStore")
              }],
              value: aP ? "store" : "take",
              onChange: PP => {
                LP("store" === PP), pP(null)
              },
              ariaLabel: sP("buildAFactory2Game:terminalModes")
            }), (0, ls.jsx)(SS.g, {
              onClick: RP
            })]
          }), (0, ls.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, ls.jsxs)("div", {
              className: Gf()("Baf2TermTools", {
                Hidden: aP
              }),
              children: [(0, ls.jsx)("div", {
                ref: HP,
                className: Gf()("Baf2TermChips", {
                  MoreRight: ZP
                }),
                onScroll: nP,
                children: wP ? (0, ls.jsxs)(ls.Fragment, {
                  children: [(0, ls.jsx)("button", {
                    type: "button",
                    "aria-label": sP("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      IP(!1), jP("")
                    },
                    children: "\u2190"
                  }), [...OP].sort().map((PP => (0, ls.jsx)("button", {
                    type: "button",
                    className: Gf()({
                      On: gP === PP
                    }),
                    onClick: () => {
                      jP(gP === PP ? "" : PP)
                    },
                    children: PP
                  }, PP)))]
                }) : (0, ls.jsxs)(ls.Fragment, {
                  children: [(0, ls.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      IP(!0)
                    },
                    children: sP("buildAFactory2Game:terminalLetters")
                  }), pg.map((PP => (0, ls.jsx)("button", {
                    type: "button",
                    className: Gf()({
                      On: GP === PP
                    }),
                    onClick: () => {
                      lP(PP)
                    },
                    children: sP(zg[PP])
                  }, PP)))]
                })
              }), !SP && (0, ls.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: vP,
                placeholder: sP("buildAFactory2Game:terminalSearch"),
                "aria-label": sP("buildAFactory2Game:terminalSearch"),
                onChange: PP => {
                  yP(PP.target.value)
                },
                onKeyDown: PP => {
                  PP.stopPropagation()
                }
              }), (0, ls.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": sP("buildAFactory2Game:terminalResort"),
                title: sP("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  JP.resort()
                },
                children: "\u21c5"
              })]
            }), XP && (0, ls.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, ls.jsx)("span", {
                children: sP(zg.recent)
              }), YP.map((PP => (0, ls.jsx)(Tg, {
                item: PP,
                name: TP(PP),
                amount: JP.amount(PP),
                selected: oP === PP,
                small: !0,
                onPick: FP
              }, PP)))]
            }), (0, ls.jsx)("div", {
              className: "Baf2TermTiles",
              children: mP.length > 0 ? mP.map((PP => (0, ls.jsx)(Tg, {
                item: PP,
                name: TP(PP),
                amount: rP(PP),
                selected: oP === PP,
                onPick: FP
              }, PP))) : (0, ls.jsx)("p", {
                className: "Baf2TermEmpty",
                children: eP
              })
            }), (0, ls.jsxs)("div", {
              className: Gf()("Baf2TermActions", {
                Hidden: aP && 0 === mP.length
              }),
              children: [(0, ls.jsx)("span", {
                className: "Baf2TermPicked",
                children: hP ? (0, ls.jsxs)(ls.Fragment, {
                  children: [null !== oP && NP > 0 ? TP(oP) : sP("buildAFactory2Game:terminalVisiting"), (0, ls.jsx)("small", {
                    children: sP("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== oP ? (0, ls.jsxs)(ls.Fragment, {
                  children: [TP(oP), (0, ls.jsx)("small", {
                    children: sP("buildAFactory2Game:terminalStored", {
                      amount: NP.toLocaleString()
                    })
                  })]
                }) : sP(aP ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !hP && qP.map((PP => {
                let [RP, AP] = PP;
                const sP = "fill" === RP ? SS.j : SS.c;
                return (0, ls.jsx)(sP, {
                  className: "Baf2TermTake",
                  disabled: !kP(RP),
                  onClick: () => {
                    (PP => {
                      kP(PP) && fP(null === oP ? JP.putAll() : aP ? JP.put(PP, oP) : JP.take(PP, oP))
                    })(RP)
                  },
                  children: AP
                }, RP)
              }))]
            })]
          })]
        })
      })
    }

    function ag(PP) {
      let {
        kind: JP,
        icon: RP,
        label: AP,
        number: fP,
        preview: sP,
        note: SP,
        tone: GP = null,
        share: lP,
        onExplain: wP
      } = PP;
      return (0, ls.jsxs)("button", {
        type: "button",
        className: Gf()("NxLane", JP, {
          Warn: "warn" === GP,
          Danger: "danger" === GP
        }),
        onClick: wP,
        children: [(0, ls.jsxs)("span", {
          className: "NxLaneHead",
          children: [RP, (0, ls.jsx)("span", {
            className: "NxLaneLabel",
            children: AP
          })]
        }), (0, ls.jsxs)("span", {
          className: "NxLaneNum",
          children: [fP, sP && (0, ls.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", sP]
          })]
        }), (0, ls.jsx)("span", {
          className: "NxLaneNote",
          children: SP
        }), void 0 !== lP && (0, ls.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, lP)) + "%"
          }
        })]
      })
    }

    function Yg(PP) {
      let {
        kind: JP,
        step: RP,
        short: AP,
        planned: fP
      } = PP;
      return (0, ls.jsx)("i", {
        className: Gf()("NxPipe", JP, `Step${RP}`, {
          Short: AP,
          Planned: fP
        }),
        "aria-hidden": "true"
      })
    }

    function ig(PP) {
      let {
        max: JP,
        bands: RP,
        ticks: AP,
        now: fP,
        settle: sP,
        settleTone: SP,
        onExplain: GP
      } = PP;
      const lP = PP => Math.max(0, Math.min(JP, PP)) / JP * 100 + "%";
      let wP = 0;
      return (0, ls.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: GP,
        children: [(0, ls.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [RP.map((PP => {
            const JP = {
              bottom: lP(wP),
              height: `calc(${lP(PP.upTo)} - ${lP(wP)})`
            };
            return wP = PP.upTo, (0, ls.jsx)("i", {
              className: Gf()("NxGaugeBand", PP.kind),
              style: JP
            }, PP.kind)
          })), null !== fP && (0, ls.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: lP(fP)
            }
          }), void 0 !== sP && null !== sP && (0, ls.jsx)("i", {
            className: Gf()("NxGaugeSettle", {
              Bad: "bad" === SP
            }),
            style: {
              bottom: lP(sP)
            }
          })]
        }), (0, ls.jsx)("span", {
          className: "NxGaugeTicks",
          children: AP.map((PP => (0, ls.jsx)("small", {
            style: {
              bottom: lP(PP)
            },
            children: PP
          }, PP)))
        })]
      })
    }

    function Wg(PP) {
      const [JP, RP] = (0, AP.useState)(null), [fP, sP] = (0, AP.useState)((() => {
        try {
          return null === window.localStorage.getItem(PP)
        } catch {
          return !1
        }
      })), SP = (0, AP.useRef)(null);
      (0, AP.useEffect)((() => () => {
        null !== SP.current && clearTimeout(SP.current)
      }), []);
      const GP = (0, AP.useCallback)((JP => {
          RP(JP), sP(!1);
          try {
            window.localStorage.setItem(PP, "1")
          } catch {}
          null !== SP.current && clearTimeout(SP.current), SP.current = setTimeout((() => {
            SP.current = null, RP(null)
          }), 5e3)
        }), [PP]),
        lP = (0, AP.useCallback)(((JP, RP) => {
          const AP = `${PP}:${JP}`;
          try {
            if (null !== window.localStorage.getItem(AP)) return;
            window.localStorage.setItem(AP, "1")
          } catch {
            return
          }
          GP(RP)
        }), [GP, PP]);
      return {
        explained: JP,
        hinting: fP,
        explain: GP,
        explainOnce: lP
      }
    }

    function mg(PP) {
      let {
        text: JP,
        tone: RP,
        explained: AP
      } = PP;
      return (0, ls.jsxs)("p", {
        className: Gf()("NxStatus", null === AP ? RP : "Explain"),
        "aria-live": "polite",
        children: [null !== AP && (0, ls.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== AP && void 0 !== AP ? AP : JP]
      })
    }
    const Og = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function rg(PP, JP) {
      const RP = Number(PP[JP]);
      return 1 === RP || 2 === RP || 3 === RP ? RP : 0
    }

    function Xg(PP) {
      return !!Jl("reactor", PP.baf2RxNeed) || void 0 !== PP.baf2RxLayout && PP.baf2RxNeed.some((PP => {
        let [JP, RP] = PP;
        return RP > 0 && Og.includes(JP)
      }))
    }
    const og = "buildAFactory2Game:";

    function Ng(PP) {
      let {
        status: JP,
        store: RP,
        busy: AP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)();
      return function(PP) {
        return 0 !== (PP.baf2RxFlags & cP) && (!PP.baf2RxFormed || void 0 !== PP.baf2RxLayout)
      }(JP) ? (0, ls.jsx)(SS.j, {
        disabled: !Xg(JP) || AP,
        onClick: () => {
          RP.tap("fill", (() => {
            RP.send("fill")
          }))
        },
        children: fP(void 0 !== JP.baf2RxLayout ? `${og}rxFillLayout` : `${og}rxFill`)
      }) : null
    }

    function cg(PP) {
      let {
        status: JP,
        store: RP,
        readOnly: fP,
        bare: sP = !1
      } = PP;
      const {
        t: SP
      } = (0, gf.A)(), GP = JP.baf2RxLayout, [lP, wP, IP] = JP.baf2RxDims, gP = (0, AP.useMemo)((() => {
        if (void 0 === GP) return 0;
        const PP = Uint8Array.from(GP, ((PP, JP) => rg(GP, JP)));
        return rG([lP - 2, wP - 2, IP - 2], PP).max
      }), [GP, lP, wP, IP]);
      return void 0 === GP ? null : (0, ls.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!sP && (0, ls.jsx)("span", {
          className: "Baf2RxHint",
          children: SP(`${og}rxLayoutLine`, {
            amount: ll(gP)
          })
        }), !fP && (0, ls.jsx)(SS.c, {
          onClick: () => {
            RP.send("layout", 0)
          },
          children: SP(`${og}rxLayoutHide`)
        })]
      })
    }
    const Fg = "buildAFactory2Game:",
      kg = {
        off: {
          colour: "#6b717c",
          rows: ["........", "........", ".oo..oo.", "........", "........", "..oooo..", "........", "........"]
        },
        calm: {
          colour: "#5aa9ff",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", ".o....o.", "..oooo..", "........", "........"]
        },
        warm: {
          colour: "#ffb020",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", "........", ".oooooo.", "........", "........"]
        },
        hot: {
          colour: "#ff7a2b",
          rows: [".......w", "oo....ow", ".oo..oo.", "........", "..oooo..", ".o....o.", "........", "........"]
        },
        alarm: {
          colour: "#ff3b30",
          rows: ["o......o", ".oo..oo.", ".oo..oo.", "........", "..oooo..", "..o..o..", "..oooo..", "........"]
        }
      };

    function qg(PP) {
      let {
        id: JP,
        title: RP,
        body: AP,
        bodyParams: fP,
        yes: sP,
        cancel: SP,
        confirm: GP
      } = PP;
      const {
        t: lP
      } = (0, gf.A)();
      return (0, ls.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": JP,
        children: [(0, ls.jsx)("h3", {
          id: JP,
          children: lP(RP)
        }), (0, ls.jsx)("p", {
          children: lP(AP, fP)
        }), (0, ls.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, ls.jsx)(SS.f, {
            onClick: SP,
            children: lP(`${Fg}rxCancel`)
          }), (0, ls.jsx)(SS.J, {
            onClick: GP,
            children: lP(sP)
          })]
        })]
      })
    }

    function eg(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }

    function dg(PP) {
      let {
        kind: JP,
        cap: RP,
        busy: fP = !1,
        whyNot: sP = null,
        apart: SP
      } = PP;
      const {
        t: GP
      } = (0, gf.A)(), [lP, wP] = (0, AP.useState)(!1), IP = null !== sP, gP = (0, AP.useRef)(null);
      if ((0, AP.useEffect)((() => {
          IP && wP(!1)
        }), [IP]), (0, AP.useLayoutEffect)((() => {
          var PP;
          const JP = null === (PP = gP.current) || void 0 === PP ? void 0 : PP.firstElementChild;
          IP ? null === JP || void 0 === JP || JP.setAttribute("aria-disabled", "true") : fP || null === JP || void 0 === JP || JP.removeAttribute("aria-disabled")
        })), !lP || IP) return (0, ls.jsx)("span", {
        ref: gP,
        className: "Baf2RxApartWrap",
        children: (0, ls.jsx)(SS.f, {
          disabled: fP,
          className: Gf()({
            Baf2RxNotYet: IP
          }),
          onClick: () => {
            sP ? sP() : wP(!0)
          },
          children: GP(`${Fg}rxApart`)
        })
      });
      const jP = "battery" === JP,
        vP = void 0 === RP ? `${Fg}batApartConfirmBodyPlan` : `${Fg}batApartConfirmBody`;
      return (0, ls.jsx)(qg, {
        id: `baf2ApartTitle_${JP}`,
        title: jP ? `${Fg}batApartConfirmTitle` : `${Fg}rxApartConfirmTitle`,
        body: jP ? vP : `${Fg}rxApartConfirmBody`,
        bodyParams: void 0 === RP ? void 0 : {
          cap: RP
        },
        yes: `${Fg}rxApart`,
        cancel: () => {
          wP(!1)
        },
        confirm: () => {
          wP(!1), SP()
        }
      })
    }

    function Kg(PP) {
      let {
        mood: JP,
        big: RP
      } = PP;
      const AP = kg[JP],
        fP = [];
      return AP.rows.forEach(((PP, JP) => {
        for (let RP = 0; RP < PP.length; RP++) "." !== PP[RP] && fP.push((0, ls.jsx)("rect", {
          x: RP + 1,
          y: JP + 1,
          width: 1,
          height: 1,
          fill: "w" === PP[RP] ? "#8fd3ff" : AP.colour
        }, `${RP},${JP}`))
      })), (0, ls.jsxs)("svg", {
        className: Gf()("Baf2RxFace", {
          Big: RP,
          Alarm: "alarm" === JP
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, ls.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, ls.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), fP]
      })
    }

    function Bg(PP) {
      return As(PP, "+").replace("+", "")
    }

    function Qg(PP) {
      let {
        kind: JP,
        dims: RP,
        cap: AP,
        disabled: fP,
        compact: sP,
        resize: SP
      } = PP;
      const {
        t: GP
      } = (0, gf.A)(), {
        min: lP,
        max: wP
      } = WR(JP), IP = Math.min(AP, wP), gP = [`${Fg}rxWide`, `${Fg}rxTall`, `${Fg}rxDeep`], jP = {
        w: String(RP[0]),
        h: String(RP[1]),
        d: String(RP[2]),
        blocks: String(Gl(JP, RP))
      };
      return (0, ls.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, ls.jsx)("div", {
          className: "Baf2RxSteppers",
          children: RP.map(((PP, JP) => {
            const sP = AP => {
                const fP = [RP[0], RP[1], RP[2]];
                fP[JP] = PP + AP, SP(fP)
              },
              jP = PP >= IP;
            return (0, ls.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, ls.jsx)("button", {
                type: "button",
                "aria-label": GP(`${Fg}rxSmaller`),
                disabled: fP || PP <= lP,
                onClick: () => {
                  sP(-1)
                },
                children: "\u2212"
              }), (0, ls.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [PP, (0, ls.jsx)("small", {
                  children: GP(gP[JP])
                })]
              }), (0, ls.jsx)("button", {
                type: "button",
                "aria-label": GP(`${Fg}rxBigger`),
                disabled: fP || jP,
                onClick: () => {
                  sP(1)
                },
                children: jP && AP < wP ? "\ud83d\udd12" : "+"
              })]
            }, gP[JP])
          }))
        }), !sP && (0, ls.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === JP ? GP(`${Fg}rxSizeLine`, {
            ...jP,
            water: String(Sl(RP))
          }) : GP(`${Fg}batSizeLine`, jP)
        })]
      })
    }

    function Cg(PP) {
      let {
        on: JP,
        label: RP,
        disabled: AP,
        locked: fP,
        pending: sP,
        toggle: SP
      } = PP;
      return (0, ls.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": JP,
        disabled: AP,
        "aria-disabled": fP || void 0,
        className: Gf()("Baf2RxSwitch", {
          On: JP,
          Locked: fP,
          Pending: sP
        }),
        onClick: SP,
        children: [(0, ls.jsx)("span", {
          className: "Baf2RxKnob"
        }), RP]
      })
    }
    const Mg = "buildAFactory2Game:",
      Ug = .95;

    function tg(PP, JP) {
      return 0 !== (PP.baf2RxFlags & JP)
    }

    function bg(PP) {
      return "cryo" === PP ? sJ.p : sJ.t
    }

    function Vg(PP) {
      var JP, RP, AP, fP, sP, SP, GP, lP, wP;
      return PP.baf2RxCryo ? {
        Tv: "cryo",
        usePerS: null !== (fP = PP.baf2RxCryoUse) && void 0 !== fP ? fP : 0,
        needPerS: null !== (sP = PP.baf2RxCryoNeed) && void 0 !== sP ? sP : 0,
        inPerS: null !== (SP = PP.baf2RxCryoIn) && void 0 !== SP ? SP : 0,
        stored: null !== (GP = PP.baf2RxCryoStored) && void 0 !== GP ? GP : 0,
        makersShort: null !== (lP = PP.baf2RxMixersShort) && void 0 !== lP ? lP : 0,
        waterBeside: null !== (wP = PP.baf2RxWaterUse) && void 0 !== wP ? wP : 0,
        pct: PP.baf2RxWater
      } : {
        Tv: "water",
        usePerS: null !== (JP = PP.baf2RxWaterUse) && void 0 !== JP ? JP : 0,
        needPerS: null !== (RP = PP.baf2RxWaterNeed) && void 0 !== RP ? RP : 0,
        inPerS: PP.baf2RxWaterIn,
        stored: PP.baf2RxWaterStored,
        makersShort: null !== (AP = PP.baf2RxCondensersShort) && void 0 !== AP ? AP : 0,
        waterBeside: 0,
        pct: PP.baf2RxWater
      }
    }

    function Eg(PP) {
      const JP = "running" === PP.baf2RxState || "idle" === PP.baf2RxState;
      return PP.baf2RxFormed && PP.baf2RxTarget !== PP.baf2RxThrottle && JP ? ug(PP, PP.baf2RxTarget) : null
    }

    function ug(PP, JP) {
      const [RP, AP, fP, , , , sP, , SP] = PP.baf2RxStats, GP = tg(PP, oP), lP = Vg(PP), wP = lP.pct / 100, {
        gen: IP,
        out: gP,
        load: jP
      } = function(PP, JP, RP, AP) {
        const fP = RP ? hG : 1,
          sP = Math.min(PP.fuelHeat * fP * Math.max(0, Math.min(1, JP)), PP.size * fP);
        return {
          gen: sP,
          out: sP,
          load: BG(sP, PP.cooling, AP)
        }
      }({
        fuelHeat: RP,
        cooling: AP,
        size: fP
      }, JP / 100, GP, wP), vP = CG(sP || OG(...PP.baf2RxDims)), yP = PP.baf2RxHeat, zP = Math.abs(jP - yP), pP = function(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sJ.t;
        const sP = RP ? hG : 1,
          SP = Math.min(PP.fuelHeat * sP * JP / 100, PP.size * sP),
          GP = SP,
          lP = PP.fuelHeat * sP,
          wP = PP.cooling * KG(AP.pct / 100),
          IP = lP > 0 && wP < PP.size * sP ? Math.floor(100 * wP / lP) : 100,
          gP = SP * fP - AP.inPerS;
        return {
          out: GP,
          hotAbove: IP >= 100 ? null : Math.max(0, IP),
          waterSecs: AP.pct >= 100 && gP > 1e-6 ? Math.max(0, AP.stored) / gP : null
        }
      }({
        fuelHeat: RP,
        cooling: AP,
        size: fP
      }, JP, GP, {
        pct: lP.pct,
        inPerS: lP.inPerS,
        stored: lP.stored
      }, bg(lP.Tv));
      return {
        pct: JP,
        out: gP,
        coolPerS: IP * bg(lP.Tv),
        pelletsPerMin: SP > 0 ? gP / SP * 60 : 0,
        settle: jP,
        settleS: zP > 2 ? vP * Math.log(zP / 2) : 0,
        overheatS: jP > 100 && yP < 100 ? vP * Math.log((jP - yP) / (jP - 100)) : null,
        hotAbove: pP.hotAbove,
        coolantSecs: pP.waterSecs
      }
    }

    function Pj(PP) {
      return PP.baf2RxThrottle <= 0 && "running" !== PP.baf2RxState ? 0 : ug(PP, PP.baf2RxTarget).pelletsPerMin / 60
    }

    function Jj(PP, JP) {
      if (PP <= 0 || JP <= 0) return 0;
      const RP = PP / JP;
      return RP < .25 ? 1 : RP < .5 ? 2 : RP < .8 ? 3 : 4
    }

    function Rj(PP, JP) {
      const RP = {};
      for (const [AP, fP] of Object.entries(JP.params)) RP[AP] = "time" === AP ? Ss(PP, fP) : "amount" === AP ? ll(fP) : String(Math.round(fP));
      return PP(JP.key, RP)
    }

    function Aj(PP, JP) {
      return {
        key: `${Mg}${PP}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: JP
      }
    }

    function fj(PP) {
      var JP;
      const RP = tg(PP, oP),
        AP = "running" === PP.baf2RxState,
        fP = bG(PP),
        sP = PP.baf2RxHeat;
      var SP;
      if (AP && sP > DG) return {
        key: null !== (SP = fP.fix) && void 0 !== SP ? SP : `${Mg}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const GP = AP ? ug(PP, PP.baf2RxTarget).coolantSecs : null,
        lP = "cryo" === Vg(PP).Tv;
      if (null !== GP && GP >= 1 && GP <= 30) return Aj(lP ? "rxWarnCryo" : "rxWarnWater", "bad");
      const wP = WG(OG(...PP.baf2RxDims)).waste,
        IP = AP ? Rl(PP, wP, Pj(PP)).fullInS : null;
      if (null !== IP && IP <= 120 && PP.baf2RxWaste >= .5 * wP) return Aj("rxWarnWaste", "warn");
      if (null !== GP && GP >= 1) return Aj(lP ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: GP
      });
      const gP = "noWater" === PP.baf2RxState && sP > DG;
      if (PP.baf2RxDamage >= 1 && !gP) return Aj("rxDamagedHeals", "warn", {
        pct: PP.baf2RxDamage
      });
      if (PP.baf2RxCryoCut) return Aj("rxFix_cryoCut", "warn");
      const jP = Vg(PP);
      if ("noWater" === PP.baf2RxState && "cryo" === jP.Tv) return Aj("noWater" === PP.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const vP = fP.fix === `${Mg}rxFix_scramCool` || "idle" === PP.baf2RxState && PP.baf2RxTarget <= 0;
      if (vP && PP.baf2RxFuel <= 0) return Aj("rxFix_noFuel", "warn");
      if (vP && PP.baf2RxWaterIn <= 0 && (null !== (JP = PP.baf2RxCryoIn) && void 0 !== JP ? JP : 0) <= 0) return Aj("rxFix_noWater", "warn");
      const yP = fP.fix === `${Mg}rxFix_scramCool` ? EG(PP) : null;
      if (null !== yP) return {
        key: yP.key,
        params: {
          amount: yP.amount
        },
        tone: "info"
      };
      if ("running" !== PP.baf2RxState && "idle" !== PP.baf2RxState && null !== fP.fix) return {
        key: fP.fix,
        params: {},
        tone: "scram" === PP.baf2RxState ? "info" : gP ? "bad" : "warn"
      };
      var zP;
      if ("idle" === PP.baf2RxState && PP.baf2RxTarget <= 0) return {
        key: null !== (zP = fP.fix) && void 0 !== zP ? zP : `${Mg}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const pP = PP.baf2RxCryoStarved;
      if ("cryo" === jP.Tv && pP && jP.needPerS > 0 && jP.usePerS < Ug * jP.needPerS) return Aj("noWater" === pP ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const xP = "cryo" === jP.Tv,
        LP = jP.needPerS > 0 && jP.usePerS < Ug * jP.needPerS;
      if (xP ? LP || jP.makersShort > 0 && jP.pct < 100 : jP.pct < 100) {
        const JP = xP && LP ? Math.floor(100 * jP.usePerS / jP.needPerS) : Math.min(100, jP.pct);
        if (jP.makersShort > 0) {
          return Aj(`${xP?"rxCryoShortLine":"rxWaterShortLine"}${1===jP.makersShort?"One":""}${!xP&&PP.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: JP,
            count: jP.makersShort
          })
        }
        return Aj(xP ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: JP
        })
      }
      const HP = function(PP) {
        const [JP, RP, AP] = PP.baf2RxStats, fP = Vg(PP), sP = QG({
          fuelHeat: JP,
          cooling: RP,
          size: AP
        }, "cryo" === fP.Tv ? sJ.e : 1, !0);
        return Math.max(0, sP * bg(fP.Tv) - fP.inPerS)
      }(PP);
      if (RP && HP > 0) return Aj("cryo" === jP.Tv ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(HP)
      });
      if (sP >= eG) return Aj("rxHotLine", "warn");
      const ZP = ug(PP, PP.baf2RxTarget);
      var nP;
      if (null !== ZP.overheatS) return Aj("rxWillOverheat", "bad", {
        pct: PP.baf2RxTarget,
        time: ZP.overheatS,
        safe: null !== (nP = ZP.hotAbove) && void 0 !== nP ? nP : 100
      });
      if (Math.abs(ZP.settle - sP) >= 3) return Aj("rxSettling", "info", {
        pct: PP.baf2RxTarget,
        heat: Math.round(ZP.settle),
        time: ZP.settleS
      });
      const DP = EG(PP);
      if (null !== DP) return {
        key: DP.key,
        params: {
          amount: DP.amount
        },
        tone: "info"
      };
      const TP = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== JP && ("running" !== JP || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === PP.rods ? `${MG}rxLimitNoRods` : `${MG}rxLimit_${qG(PP)}`
      }({
        rods: PP.baf2RxStats[3],
        ...VG(PP)
      }, PP.baf2RxState, PP.baf2RxOut >= Ug * PP.baf2RxMaxNow, !1);
      if (TP === `${Mg}rxLimit_size`) {
        const [JP, , RP, AP] = PP.baf2RxStats, fP = AP > 0 && JP > 0 ? Math.ceil(RP / (JP / AP) - 1e-9) : AP, sP = PP.baf2RxDims.every((PP => PP >= WR("reactor").max));
        if (fP < AP) return Aj(sP ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: fP,
          have: AP
        });
        if (sP) return Aj("rxLimit_sizeMax", "info")
      }
      return null !== TP ? {
        key: TP,
        params: {},
        tone: "info"
      } : Aj("rxSteady", "ok", {
        pct: PP.baf2RxTarget
      })
    }

    function sj(PP) {
      var JP;
      if (PP.melted) return Aj("rxMeltedBody", "bad");
      if (-1 === PP.bad) return Aj("rxFix_noRoom", "warn");
      if (PP.bad > 0) return Aj(1 === PP.bad ? "rxBadOne" : "rxBad", "warn", {
        count: PP.bad
      });
      if (PP.left > 0) {
        const JP = 1 === PP.left ? "One" : "";
        return Aj(PP.canFill ? `rxPlanLeft${JP}` : `rxPlanLeftNoFill${JP}`, "info", {
          count: PP.left
        })
      }
      if (0 === PP.rods) return Aj("rxLimitNoRods", "warn");
      const RP = null !== (JP = PP.idle) && void 0 !== JP ? JP : 0;
      return RP > 0 ? Aj(1 === RP ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: RP
      }) : Aj("rxPlanReady", "ok")
    }

    function Sj(PP) {
      return Math.floor(Math.max(0, PP[1] - 1) / 2)
    }

    function Gj(PP) {
      if (PP >= oG && PP < NG) {
        const JP = PP - oG;
        return {
          key: 0 === JP ? `${Mg}rxWhy_rodAlone` : 1 === JP ? `${Mg}rxWhy_rodOne` : `${Mg}rxWhy_rod`,
          params: {
            count: String(JP),
            heat: String(yG * (1 + zG * JP))
          }
        }
      }
      return PP === NG ? {
        key: `${Mg}rxWhy_channel`,
        params: {
          amount: String(xG)
        }
      } : PP === cG ? {
        key: `${Mg}rxWhy_deadChannel`,
        params: {}
      } : PP === FG ? {
        key: `${Mg}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Mg}rxWhy_core`,
        params: {}
      }
    }
    const lj = "buildAFactory2Game:";

    function wj(PP, JP) {
      return 0 !== (PP.baf2RxFlags & JP)
    }

    function Ij(PP) {
      let {
        status: JP,
        pending: RP,
        store: AP,
        explain: fP
      } = PP;
      const {
        t: sP
      } = (0, gf.A)(), SP = wj(JP, XP), GP = JP.baf2RxTarget, lP = JP.baf2RxThrottle, wP = function(PP) {
        return {
          press: () => {
            PP.throttlePress()
          },
          drag: JP => {
            PP.throttleDrag(JP)
          },
          release: () => {
            PP.throttleRelease()
          }
        }
      }(AP), IP = null === (gP = ug(JP, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, gP - 10),
        red: gP
      };
      var gP;
      return (0, ls.jsxs)("div", {
        className: Gf()("Baf2RxThrottle", {
          Off: SP
        }),
        onClick: () => {
          SP && fP(`${lj}rxWhy_startFirst`)
        },
        children: [(0, ls.jsx)("span", {
          className: "HideNarrow",
          children: sP(`${lj}rxThrottle`)
        }), (0, ls.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, ls.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: GP,
            disabled: SP,
            style: SP ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": sP(`${lj}rxThrottle`),
            onPointerDown: () => {
              wP.press();
              const PP = () => {
                window.removeEventListener("pointerup", PP), window.removeEventListener("pointercancel", PP), wP.release()
              };
              window.addEventListener("pointerup", PP), window.addEventListener("pointercancel", PP)
            },
            onKeyUp: wP.release,
            onChange: PP => {
              wP.drag(Number(PP.target.value))
            }
          }), (0, ls.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${IP.amber}%, #ffb020 ${IP.amber}% ${IP.red}%, #ff3b30 ${IP.red}%)`
            },
            "aria-hidden": "true"
          }), (0, ls.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${lP}% + ${8*(1-lP/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, ls.jsxs)("b", {
          children: [`${GP}%`, (0, ls.jsx)("i", {
            className: Gf()("Baf2RxPendingDot", {
              On: RP
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function gj(PP) {
      let {
        status: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)(), AP = ug(JP, JP.baf2RxTarget), fP = Vg(JP).Tv, sP = RP("cryo" === fP ? `${lj}rxRateCryo` : `${lj}rxRateWater`, {
        rate: Bg(AP.coolPerS)
      }), SP = RP(`${lj}rxChain`, {
        pct: String(JP.baf2RxTarget),
        out: ll(AP.out),
        heat: String(Math.round(AP.settle)),
        coolant: sP
      }), GP = null !== AP.coolantSecs ? AP.coolantSecs >= 1 ? RP("cryo" === fP ? `${lj}rxThrottleCryoOut` : `${lj}rxThrottleWaterOut`, {
        time: Ss(RP, AP.coolantSecs)
      }) : RP("cryo" === fP ? `${lj}rxThrottleCryoDry` : `${lj}rxThrottleWaterDry`) : null;
      return (0, ls.jsxs)("p", {
        className: "Baf2RxChain",
        children: [SP, null !== GP ? (0, ls.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", GP]
        }) : (0, ls.jsxs)("span", {
          children: [" \xb7 ", RP(`${lj}rxChainPellets`, {
            amount: wl(AP.pelletsPerMin)
          })]
        })]
      })
    }

    function jj(PP) {
      let {
        view: JP,
        store: RP,
        explain: fP,
        explainOnce: sP
      } = PP;
      const {
        t: SP
      } = (0, gf.A)(), {
        status: GP
      } = JP, [lP, wP] = (0, AP.useState)(!1), IP = wj(GP, XP), jP = wj(GP, oP), vP = !wj(GP, FP), yP = GP.baf2RxHeat > 100;
      return (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, ls.jsx)(Ij, {
            status: GP,
            pending: JP.throttlePending,
            store: RP,
            explain: fP
          }), (0, ls.jsx)(Cg, {
            on: jP,
            label: jP ? SP(`${lj}rxOdLeft`, {
              time: Ss(SP, GP.baf2RxOdLeft)
            }) : SP(`${lj}rxOverdrive`),
            locked: vP,
            pending: 0 !== (JP.pendingFlags & oP),
            toggle: () => {
              vP ? fP(`${lj}rxOverdriveTier`, {
                amount: String(gP(13))
              }) : jP ? RP.setFlag(oP, !1) : JP.odConfirmed ? RP.setFlag(oP, !0) : wP(!0)
            }
          }), IP || JP.startGuard ? (0, ls.jsx)(SS.m, {
            disabled: JP.busy.has("start") || JP.startGuard,
            onClick: () => {
              RP.tap("start", (() => {
                RP.setFlag(XP, !1)
              }))
            },
            children: SP(JP.startGuard ? `${lj}rxStarting` : `${lj}rxStart`)
          }) : (0, ls.jsx)("span", {
            className: Gf()("Baf2RxScram", {
              Pulse: yP
            }),
            children: (0, ls.jsx)(SS.J, {
              onClick: () => {
                RP.shutDown()
              },
              children: SP(`${lj}rxScram`)
            })
          })]
        }), (0, ls.jsx)(gj, {
          status: GP
        }), lP && (0, ls.jsx)(qg, {
          id: "baf2RxOdTitle",
          title: `${lj}rxOdConfirmTitle`,
          body: `${lj}rxOdConfirmBody`,
          yes: `${lj}rxOdConfirm`,
          cancel: () => {
            wP(!1)
          },
          confirm: () => {
            wP(!1), RP.tap("odConfirm", (() => {
              RP.confirmOverdrive(), RP.setFlag(oP, !0)
            })), sP(`${lj}rxWhy_overdrive`)
          }
        })]
      })
    }

    function vj(PP) {
      let {
        view: JP,
        store: RP,
        keepSize: AP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)(), {
        status: sP
      } = JP;
      return (0, ls.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, ls.jsx)(Qg, {
          kind: "reactor",
          dims: JP.dims,
          cap: sP.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: PP => {
            RP.resize(PP)
          }
        }), AP ? (0, ls.jsx)(SS.f, {
          onClick: AP,
          children: fP(`${lj}rxKeepSize`)
        }) : (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)(Cg, {
            on: JP.guide,
            label: fP(`${lj}rxGuide`),
            toggle: () => {
              RP.toggleGuide()
            }
          }), wj(sP, qP) && (0, ls.jsx)(Cg, {
            on: JP.starter,
            label: fP(`${lj}rxStarter`),
            toggle: () => {
              RP.toggleStarter()
            }
          }), (0, ls.jsx)(Ng, {
            status: sP,
            store: RP,
            busy: JP.busy.has("fill")
          })]
        })]
      })
    }

    function yj(PP) {
      let {
        need: JP,
        kind: RP = "reactor",
        explain: AP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)(), sP = JP.length <= 3, SP = JP.reduce(((PP, JP) => {
        let [, RP] = JP;
        return PP + RP
      }), 0);
      return (0, ls.jsxs)("div", {
        className: Gf()("Baf2RxParts", {
          Compact: !sP
        }),
        onClick: () => {
          AP("battery" === RP ? `${lj}batWhy_store` : `${lj}rxShellHint`)
        },
        children: [SP > 0 && (0, ls.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === SP ? fP(`${lj}rxBlocksOne`) : fP(`${lj}rxBlocks`, {
            blocks: String(SP)
          })
        }), 0 === JP.length ? (0, ls.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: fP("battery" === RP ? `${lj}batPartsDone` : `${lj}rxShellDone`)
        }) : Pl(JP).map((PP => {
          let [JP, RP, AP] = PP;
          const SP = function(PP) {
            const JP = sl[PP];
            if (void 0 === JP) return null;
            const [RP, AP, fP] = Al[JP].colour.map((PP => Math.round(255 * PP)));
            return `rgb(${RP}, ${AP}, ${fP})`
          }(JP);
          return (0, ls.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, df.f)(fP, JP),
            children: [(0, ls.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === SP ? {
                visibility: "hidden"
              } : {
                background: SP
              },
              title: fP(`${lj}rxShopGhost`)
            }), (0, ls.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, ls.jsx)(vf.d, {
                itemName: JP,
                amount: 0
              })
            }), (0, ls.jsx)("span", {
              className: "Baf2RxChipName",
              children: sP ? `${RP} ${GP=(0,df.f)(fP,JP),GP.replace(/^(Reactor|Battery) (?=\S)/,"")}` : RP
            }), AP >= RP ? (0, ls.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, ls.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: sP ? fP(`${lj}rxShopShort`, {
                count: String(RP - AP)
              }) : "\u2212" + (RP - AP)
            })]
          }, JP);
          var GP
        }))]
      })
    }
    const zj = "buildAFactory2Game:";

    function pj(PP) {
      var JP, RP, fP, sP, SP, GP, lP;
      let {
        store: wP,
        close: IP
      } = PP;
      const {
        t: gP
      } = (0, gf.A)(), jP = LS(), vP = eg(wP), {
        explained: yP,
        explain: zP
      } = Wg("baf2RxExplained"), pP = (0, AP.useCallback)(((PP, JP) => {
        zP(gP(PP, JP))
      }), [zP, gP]), xP = null === vP || void 0 === vP ? void 0 : vP.status, LP = !0 === (null === xP || void 0 === xP ? void 0 : xP.baf2BatReadOnly), HP = PP => {
        xP && jP.send(OP, rP(xP.baf2BatAt, PP))
      }, [ZP, nP, DP] = null !== (JP = null === vP || void 0 === vP ? void 0 : vP.dims) && void 0 !== JP ? JP : [0, 0, 0], TP = ll(null !== (RP = null === vP || void 0 === vP ? void 0 : vP.capacity) && void 0 !== RP ? RP : 0), hP = !0 === (null === xP || void 0 === xP ? void 0 : xP.baf2BatFormed), aP = null !== (fP = null === xP || void 0 === xP ? void 0 : xP.baf2BatStored) && void 0 !== fP ? fP : 0, YP = Math.max(1, null !== (sP = null === xP || void 0 === xP ? void 0 : xP.baf2BatIslandCap) && void 0 !== sP ? sP : 1), iP = Math.min(100, 100 * aP / YP), WP = null === xP || void 0 === xP ? void 0 : xP.baf2BatNetPerS, mP = function(PP, JP, RP) {
        return RP > 0 && JP >= RP ? "full" : void 0 !== PP && PP >= .05 ? "charging" : void 0 !== PP && PP <= -.05 && JP > 0 ? "draining" : "steady"
      }(WP, aP, null !== (SP = null === xP || void 0 === xP ? void 0 : xP.baf2BatIslandCap) && void 0 !== SP ? SP : 0), XP = null !== (GP = null === xP || void 0 === xP ? void 0 : xP.baf2BatMadePerS) && void 0 !== GP ? GP : 0, oP = null !== (lP = null === xP || void 0 === xP ? void 0 : xP.baf2BatUsedPerS) && void 0 !== lP ? lP : 0;
      let NP, cP = {},
        FP = "info";
      if (xP)
        if (hP) "charging" === mP ? (NP = `${zj}batLine_charging`, cP = {
          time: Ss(gP, (YP - aP) / Math.max(.05, null !== WP && void 0 !== WP ? WP : 0))
        }, FP = "ok") : "draining" === mP ? (NP = `${zj}batLine_draining`, cP = {
          time: Ss(gP, aP / Math.max(.05, -(null !== WP && void 0 !== WP ? WP : 0)))
        }, FP = "warn") : NP = "full" === mP ? `${zj}batLine_full` : aP <= 0 && oP > 0 ? `${zj}batLine_empty` : `${zj}batLine_steady`;
        else {
          var kP;
          const PP = sj({
            left: xP.baf2BatNeed.reduce(((PP, JP) => {
              let [, RP] = JP;
              return PP + RP
            }), 0),
            bad: xP.baf2BatBad,
            rods: 1,
            canFill: !0 === xP.baf2BatCanFill,
            melted: !1
          });
          NP = PP.key, cP = {
            count: String(null !== (kP = PP.params.count) && void 0 !== kP ? kP : 0)
          }, FP = PP.tone
        }
      else NP = `${zj}batLine_steady`;
      const qP = Math.max(XP, oP, 1);
      return (0, ls.jsx)(sS.e, {
        close: IP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, ls.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, ls.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, ls.jsx)(vf.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, ls.jsxs)("div", {
                children: [(0, ls.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: gP(`${zj}batTitle`)
                }), xP && (0, ls.jsxs)("p", {
                  className: Gf()("Baf2RxSubtitle", {
                    good: hP && "charging" === mP,
                    warn: hP && "draining" === mP
                  }),
                  children: [ZP, "\xd7", nP, "\xd7", DP, " \xb7 ", gP(hP ? `${zj}batState_${mP}` : `${zj}rxSubPlanShort`)]
                })]
              })]
            }), (0, ls.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [xP && !LP && (0, ls.jsx)(dg, {
                kind: "battery",
                cap: hP ? TP : void 0,
                busy: null === vP || void 0 === vP ? void 0 : vP.busy.has("apart"),
                apart: () => {
                  wP.tap("apart", (() => {
                    HP("apart")
                  }))
                }
              }), (0, ls.jsx)(SS.g, {
                onClick: IP
              })]
            })]
          }), vP && xP && (0, ls.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, ls.jsxs)("div", {
              className: Gf()("Baf2RxFlow Baf2BatFlow", {
                Plan: !hP
              }),
              children: [(0, ls.jsx)(ag, {
                kind: "Power",
                label: gP(`${zj}batMade`),
                number: hP ? `\u26a1 ${ll(XP)}/s` : "\u2014",
                note: gP(`${zj}batMadeNote`),
                share: hP ? XP / qP : void 0,
                onExplain: () => {
                  pP(`${zj}batWhy_made`)
                }
              }), (0, ls.jsx)(Yg, {
                kind: "Power",
                step: hP ? Jj(XP, qP) : 0,
                planned: !hP
              }), (0, ls.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  pP(`${zj}batWhy_store`)
                },
                children: [(0, ls.jsx)(ig, {
                  max: 100,
                  bands: [{
                    upTo: hP ? iP : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, ls.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, ls.jsx)("b", {
                    className: "Baf2BatStored",
                    children: hP ? gP(`${zj}batStoredOf`, {
                      amount: ll(aP),
                      cap: ll(xP.baf2BatIslandCap)
                    }) : gP(`${zj}batWillHold`, {
                      cap: TP
                    })
                  }), (0, ls.jsx)("span", {
                    children: gP(`${zj}batAdds`, {
                      cap: TP
                    })
                  }), hP && (0, ls.jsx)("small", {
                    children: gP(`${zj}batBreakNote`, {
                      cap: TP
                    })
                  })]
                })]
              }), (0, ls.jsx)(Yg, {
                kind: "Power",
                step: hP ? Jj(oP, qP) : 0,
                planned: !hP
              }), (0, ls.jsx)(ag, {
                kind: "Power",
                label: gP(`${zj}batUsed`),
                number: hP ? `\u26a1 ${ll(oP)}/s` : "\u2014",
                note: gP(`${zj}batUsedNote`),
                share: hP ? oP / qP : void 0,
                onExplain: () => {
                  pP(`${zj}batWhy_used`)
                }
              })]
            }), (0, ls.jsx)(mg, {
              text: gP(NP, cP),
              tone: FP,
              explained: yP
            }), LP ? (0, ls.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: gP(`${zj}rxNotYours`)
            }) : !hP && (0, ls.jsxs)(ls.Fragment, {
              children: [(0, ls.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, ls.jsx)(Qg, {
                  kind: "battery",
                  dims: vP.dims,
                  cap: xP.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: PP => {
                    wP.resize(PP)
                  }
                }), (0, ls.jsx)(Cg, {
                  on: vP.guide,
                  label: gP(`${zj}rxGuide`),
                  toggle: () => {
                    wP.toggleGuide()
                  }
                }), xP.baf2BatCanFill && (0, ls.jsx)(SS.j, {
                  disabled: !Jl("battery", xP.baf2BatNeed) || vP.busy.has("fill"),
                  onClick: () => {
                    wP.tap("fill", (() => {
                      HP("fill")
                    }))
                  },
                  children: gP(`${zj}rxFill`)
                })]
              }), (0, ls.jsx)(yj, {
                need: xP.baf2BatNeed,
                kind: "battery",
                explain: pP
              })]
            })]
          })]
        })
      })
    }
    const xj = "buildAFactory2Game:",
      Lj = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Hj(PP, JP) {
      return PP === XG ? null : JP ? "#4a4440" : PP < NG ? Lj[PP - oG] : PP === NG ? "#3fd0f0" : PP === cG ? "#2c3e4c" : "#55585e"
    }

    function Zj(PP) {
      let {
        inner: JP,
        looks: RP,
        layer: AP,
        setLayer: fP,
        glow: sP,
        melted: SP,
        explain: GP
      } = PP;
      const {
        t: lP
      } = (0, gf.A)(), [wP, IP, gP] = JP, jP = Math.max(0, Math.min(IP - 1, AP)), vP = [];
      for (let zP = 0; zP < gP; zP++)
        for (let PP = 0; PP < wP; PP++) {
          var yP;
          const JP = null !== (yP = RP[(jP * gP + zP) * wP + PP]) && void 0 !== yP ? yP : XG,
            AP = Hj(JP, SP),
            fP = JP >= oG && JP < NG;
          vP.push(null === AP ? (0, ls.jsx)("circle", {
            cx: PP + .5,
            cy: zP + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${PP},${zP}`) : (0, ls.jsx)("rect", {
            x: PP + .06,
            y: zP + .06,
            width: .88,
            height: .88,
            fill: AP,
            opacity: fP && !SP ? .5 + .5 * sP : 1,
            onClick: PP => {
              PP.stopPropagation();
              const RP = Gj(JP);
              GP(RP.key, RP.params)
            }
          }, `${PP},${zP}`))
        }
      return (0, ls.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, ls.jsx)("svg", {
          className: Gf()("Baf2RxMapGrid", {
            Melted: SP
          }),
          viewBox: `0 0 ${Math.max(1,wP)} ${Math.max(1,gP)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": lP(`${xj}rxWhy_core`),
          onClick: () => {
            GP(`${xj}rxWhy_core`, {})
          },
          children: vP
        }), IP > 1 && (0, ls.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, ls.jsx)("button", {
            type: "button",
            "aria-label": lP(`${xj}rxLayerDown`),
            disabled: jP <= 0,
            onClick: () => {
              fP(jP - 1)
            },
            children: "\u25bc"
          }), (0, ls.jsxs)("span", {
            children: [(0, ls.jsx)("span", {
              className: "HideNarrow",
              children: lP(`${xj}rxLayer`, {
                n: String(jP + 1),
                of: String(IP)
              })
            }), (0, ls.jsx)("span", {
              className: "ShowNarrow",
              children: lP(`${xj}rxLayerShort`, {
                n: String(jP + 1),
                of: String(IP)
              })
            })]
          }), (0, ls.jsx)("button", {
            type: "button",
            "aria-label": lP(`${xj}rxLayerUp`),
            disabled: jP >= IP - 1,
            onClick: () => {
              fP(jP + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const nj = "buildAFactory2Game:",
      Dj = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: TG,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: tG,
        kind: "red"
      }],
      Tj = [50, TG, 100];

    function hj(PP) {
      let {
        stats: JP,
        t: RP,
        explain: AP
      } = PP;
      const fP = qG(JP),
        sP = Math.max(1, JP.fuelHeat, JP.cooling, JP.size),
        SP = [
          ["fuel", `${nj}rxBarRods`, JP.fuelHeat],
          ["cooling", `${nj}rxBarCooling`, JP.cooling],
          ["size", `${nj}rxBarSize`, JP.size]
        ];
      return (0, ls.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          AP(`${nj}rxWhy_bars`)
        },
        children: [(0, ls.jsx)("span", {
          className: "Baf2RxMostLine",
          children: RP(`${nj}rxMost`, {
            amount: ll(Math.min(JP.fuelHeat, JP.cooling, JP.size))
          })
        }), (0, ls.jsx)("span", {
          className: "Baf2RxMostBars",
          children: SP.map((PP => {
            let [JP, AP, SP] = PP;
            return (0, ls.jsxs)("span", {
              className: Gf()("Baf2RxMostBar", JP, {
                Low: JP === fP
              }),
              children: [(0, ls.jsx)("small", {
                children: RP(AP)
              }), (0, ls.jsx)("i", {
                children: (0, ls.jsx)("b", {
                  style: {
                    width: 100 * SP / sP + "%"
                  }
                })
              })]
            }, JP)
          }))
        })]
      })
    }

    function aj(PP) {
      var JP;
      let {
        view: RP,
        heat: fP,
        settle: sP,
        settleLine: SP,
        settleBad: GP,
        explain: lP
      } = PP;
      const {
        t: wP
      } = (0, gf.A)(), {
        status: IP
      } = RP, gP = IP.baf2RxAt.join(","), [jP, vP] = (0, AP.useState)((() => Sj(RP.inner)));
      (0, AP.useEffect)((() => {
        vP(Sj(RP.inner))
      }), [gP, RP.inner[1]]);
      const yP = null !== (JP = RP.plan) && void 0 !== JP ? JP : VG(IP),
        zP = RP.plan ? RP.plan.powerPerUnit : IP.baf2RxStats[8],
        pP = null === fP ? null : "alarm" === (xP = UG(IP)) ? "red" : "hot" === xP ? "hot" : "warm" === xP ? "warm" : "cold";
      var xP;
      const LP = !IP.baf2RxFormed && function(PP, JP) {
          return 0 !== (PP.baf2RxFlags & JP)
        }(IP, NP),
        HP = IP.baf2RxDamage,
        ZP = IP.baf2RxDamageTrend;
      return (0, ls.jsxs)("div", {
        className: Gf()("Baf2RxCore", null !== pP && void 0 !== pP ? pP : "plan"),
        children: [(0, ls.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, ls.jsx)(Zj, {
            inner: RP.inner,
            looks: RP.looks,
            layer: jP,
            setLayer: vP,
            glow: IP.baf2RxFormed ? IP.baf2RxThrottle / 100 : 1,
            melted: LP,
            explain: lP
          }), (0, ls.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              lP(`${nj}rxWhy_heat`)
            },
            children: [null !== fP ? (0, ls.jsxs)(ls.Fragment, {
              children: [(0, ls.jsx)("b", {
                children: wP(`${nj}rxHeatPct`, {
                  pct: String(fP)
                })
              }), (0, ls.jsx)("span", {
                className: Gf()("Baf2RxBand", pP),
                children: wP(`${nj}rxBand_${pP}`)
              })]
            }) : (0, ls.jsx)("b", {
              children: wP(`${nj}rxHeat`)
            }), null !== SP && (0, ls.jsx)("span", {
              className: Gf()("Baf2RxSettle", {
                Bad: GP
              }),
              children: SP
            }), HP >= 1 && (0, ls.jsxs)("span", {
              className: Gf()("Baf2RxDamage", ZP),
              children: [wP(`${nj}rxDamageLine`, {
                pct: String(HP)
              }), " \xb7 ", wP(`${nj}rxDamage_${ZP}`), (0, ls.jsx)("i", {
                children: (0, ls.jsx)("b", {
                  style: {
                    width: `${Math.min(100,HP)}%`
                  }
                })
              })]
            })]
          }), (0, ls.jsx)(ig, {
            max: tG,
            bands: Dj,
            ticks: Tj,
            now: fP,
            settle: sP,
            settleTone: GP ? "bad" : null,
            onExplain: () => {
              lP(`${nj}rxWhy_heat`)
            }
          })]
        }), (0, ls.jsx)(hj, {
          stats: yP,
          t: wP,
          explain: lP
        }), zP > 0 && (0, ls.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            lP(`${nj}rxWhy_perPellet`)
          },
          children: wP(`${nj}rxPerPellet`, {
            amount: ll(zP)
          })
        })]
      })
    }

    function Yj(PP, JP) {
      var RP;
      if (!PP.baf2RxStore) return {
        note: JP(`${nj}rxUpTo`, {
          amount: ll(PP.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [AP, fP] = PP.baf2RxStore, sP = fP > 0 ? AP / fP : 0, SP = String(Math.floor(100 * sP)), GP = null !== (RP = PP.baf2RxStoreNetPerS) && void 0 !== RP ? RP : 0, lP = function(PP) {
        var JP, RP;
        const [AP, fP] = null !== (JP = PP.baf2RxStore) && void 0 !== JP ? JP : [0, 0], sP = null !== (RP = PP.baf2RxStoreNetPerS) && void 0 !== RP ? RP : 0;
        return fP > 0 && AP >= fP - 1 ? "running" === PP.baf2RxState ? `${Mg}rxStoreFull` : `${Mg}rxStoreFullOnly` : sP > .05 ? `${Mg}rxStoreLine` : sP < -.05 ? "running" === PP.baf2RxState ? `${Mg}rxStoreUsesMore` : `${Mg}rxStoreDraining` : `${Mg}rxStorePct`
      }(PP);
      return {
        note: JP(lP, lP === `${nj}rxStoreLine` ? {
          pct: SP,
          time: Ss(JP, (fP - AP) / GP)
        } : {
          pct: SP
        }),
        share: sP
      }
    }

    function ij(PP) {
      let {
        view: JP,
        explain: RP,
        preview: AP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)(), {
        status: sP
      } = JP, SP = WG(OG(...JP.dims)), GP = Pj(sP), lP = Math.min(Math.round(sP.baf2RxFuel), SP.fuel), wP = "running" === sP.baf2RxState, IP = wP ? Jj(sP.baf2RxOut, sP.baf2RxMaxNow) : 0, gP = function(PP, JP, RP) {
        const AP = Vg(PP),
          fP = "cryo" === AP.Tv,
          sP = RP ? RP.coolantSecs : AP.pct >= 100 && PP.baf2RxOut >= 1 ? ug(PP, PP.baf2RxThrottle).coolantSecs : null;
        let SP, GP = !1;
        if (AP.pct < 100) {
          const RP = 1 === AP.makersShort,
            sP = !fP && PP.baf2RxCryoOpen ? "OrCryo" : "";
          SP = AP.makersShort > 0 ? JP(fP ? `${nj}rxCryoAddMixer${RP?"":"s"}` : `${nj}rxWaterAddCondenser${RP?"":"s"}${sP}`, {
            count: String(AP.makersShort)
          }) : JP(`${nj}rxWaterNeeds`, {
            rate: Bg(AP.needPerS)
          })
        } else if (null !== sP) SP = JP(`${nj}rxWaterRunsOut`, {
          time: Ss(JP, sP)
        });
        else if (AP.waterBeside > 0) SP = JP(`${nj}rxCryoPlusWater`, {
          rate: Bg(AP.waterBeside)
        });
        else {
          const PP = function(PP) {
            return PP.inPerS <= 0 ? "rxWaterNoSupply" : PP.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(AP);
          GP = "rxWaterNoSupply" === PP, SP = JP(`${nj}${PP}`, {
            amount: ll(AP.stored)
          })
        }
        return {
          kind: fP ? "Cryo" : "Water",
          label: JP(fP ? `${nj}rxCryo` : `${nj}rxWater`),
          number: `${Bg(AP.usePerS)}/s`,
          preview: RP ? `${Bg(RP.coolPerS)}/s` : null,
          note: SP,
          tone: "noWater" === PP.baf2RxState ? "danger" : GP ? "warn" : (lP = AP.pct, wP = sP, lP < 100 ? "danger" : null === wP ? null : wP < 300 ? "danger" : "warn"),
          share: AP.pct / 100,
          why: fP ? `${nj}rxWhy_cryo` : `${nj}rxWhy_water`,
          short: AP.pct < 100
        };
        var lP, wP
      }(sP, fP, AP), jP = Rl(sP, SP.waste, GP), vP = Yj(sP, fP), yP = ug(sP, sP.baf2RxTarget), zP = wP && Math.abs(yP.settle - sP.baf2RxHeat) >= 3, pP = AP ? AP.pelletsPerMin / 60 : null;
      return (0, ls.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, ls.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, ls.jsx)(ag, {
            kind: "Fuel",
            label: fP(`${nj}rxFuel`),
            number: String(lP),
            preview: null !== pP && pP > 0 && sP.baf2RxFuel > 0 ? Ss(fP, sP.baf2RxFuel / pP) : null,
            note: sP.baf2RxFuel <= 0 ? fP(`${nj}rxFuelEmpty`) : GP > 0 ? fP(`${nj}rxFuelLeft`, {
              time: Ss(fP, sP.baf2RxFuel / GP)
            }) : fP(1 === lP ? `${nj}rxFuelPellet` : `${nj}rxFuelPellets`),
            tone: "noFuel" === sP.baf2RxState ? "danger" : sP.baf2RxFuel < 2 ? "warn" : null,
            share: sP.baf2RxFuel / SP.fuel,
            onExplain: () => {
              RP(`${nj}rxWhy_fuel`)
            }
          }), (0, ls.jsx)(ag, {
            kind: gP.kind,
            label: gP.label,
            number: gP.number,
            preview: gP.preview,
            note: gP.note,
            tone: gP.tone,
            share: gP.share,
            onExplain: () => {
              RP(gP.why)
            }
          })]
        }), (0, ls.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, ls.jsx)(Yg, {
            kind: "Fuel",
            step: IP,
            short: "noFuel" === sP.baf2RxState
          }), (0, ls.jsx)(Yg, {
            kind: gP.kind,
            step: IP,
            short: gP.short || "noWater" === sP.baf2RxState
          })]
        }), (0, ls.jsx)(aj, {
          view: JP,
          heat: sP.baf2RxHeat,
          settle: Math.min(tG, yP.settle),
          settleLine: zP ? fP(`${nj}rxHeatSettles`, {
            pct: String(Math.round(yP.settle)),
            time: Ss(fP, yP.settleS)
          }) : null,
          settleBad: yP.settle > 100,
          explain: RP
        }), (0, ls.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, ls.jsx)(Yg, {
            kind: "Power",
            step: IP
          }), (0, ls.jsx)(Yg, {
            kind: "Waste",
            step: wP && sP.baf2RxFuel - sP.baf2RxPu > 0 ? IP : 0,
            short: jP.full
          })]
        }), (0, ls.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, ls.jsx)(ag, {
            kind: "Power",
            label: fP(`${nj}rxPowerOut`),
            number: `\u26a1 ${ll(sP.baf2RxOut)}/s`,
            preview: AP ? ll(AP.out) : null,
            note: vP.note,
            share: vP.share,
            onExplain: () => {
              RP(`${nj}rxWhy_power`)
            }
          }), (0, ls.jsx)(ag, {
            kind: "Waste",
            label: fP(`${nj}rxWaste`),
            number: `${Math.floor(sP.baf2RxWaste)}/${SP.waste}`,
            note: jP.full ? fP(`${nj}rxWasteFull`) : null !== jP.fullInS ? fP(`${nj}rxWasteFullIn`, {
              time: Ss(fP, jP.fullInS)
            }) : fP(`${nj}rxWasteSpent`),
            tone: "wasteFull" === sP.baf2RxState ? "danger" : jP.full ? "warn" : null,
            share: sP.baf2RxWaste / SP.waste,
            onExplain: () => {
              RP(`${nj}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Wj(PP) {
      let {
        view: JP,
        explain: RP
      } = PP;
      const {
        t: AP
      } = (0, gf.A)(), fP = JP.plan;
      if (!fP) return null;
      const sP = fP.fuelHeat <= 0 ? null : fP.cooling > 0 ? Math.min(tG, 100 * fP.fuelHeat / fP.cooling) : tG,
        SP = AP(`${nj}rxPlanAtFull`);
      return (0, ls.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, ls.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, ls.jsx)(ag, {
            kind: "Fuel",
            label: AP(`${nj}rxFuel`),
            number: AP(`${nj}rxPlanPerMin`, {
              amount: wl(fP.pelletsPerMin)
            }),
            note: AP(`${nj}rxPlanPellets`),
            onExplain: () => {
              RP(`${nj}rxWhy_fuel`)
            }
          }), (0, ls.jsx)(ag, {
            kind: "Water",
            label: AP(`${nj}rxWater`),
            number: `${Bg(fP.waterPerS)}/s`,
            note: JP.status.baf2RxCryoOpen && fP.waterPerS > 0 ? AP(`${nj}rxPlanOrCryo`, {
              rate: Bg(QG(fP, sJ.e) * sJ.p)
            }) : SP,
            onExplain: () => {
              RP(`${nj}rxWhy_water`)
            }
          })]
        }), (0, ls.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, ls.jsx)(Yg, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, ls.jsx)(Yg, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, ls.jsx)(aj, {
          view: JP,
          heat: null,
          settle: sP,
          settleLine: null === sP ? null : AP(`${nj}rxPlanHeat`, {
            pct: String(Math.round(sP))
          }),
          settleBad: null !== sP && sP > 100,
          explain: RP
        }), (0, ls.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, ls.jsx)(Yg, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, ls.jsx)(Yg, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, ls.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, ls.jsx)(ag, {
            kind: "Power",
            label: AP(`${nj}rxPowerOut`),
            number: `\u26a1 ${ll(fP.max)}/s`,
            note: SP,
            onExplain: () => {
              RP(`${nj}rxWhy_power`)
            }
          }), (0, ls.jsx)(ag, {
            kind: "Waste",
            label: AP(`${nj}rxWaste`),
            number: AP(`${nj}rxPlanPerMin`, {
              amount: wl(fP.pelletsPerMin)
            }),
            note: AP(`${nj}rxWasteSpent`),
            onExplain: () => {
              RP(`${nj}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const mj = "buildAFactory2Game:";

    function Oj(PP, JP) {
      return 0 !== (PP.baf2RxFlags & JP)
    }

    function rj(PP) {
      var JP, RP;
      let {
        store: fP,
        close: sP
      } = PP;
      const {
        t: SP
      } = (0, gf.A)(), GP = eg(fP), {
        explained: lP,
        hinting: wP,
        explain: IP,
        explainOnce: gP
      } = Wg("baf2RxExplained"), jP = (0, AP.useCallback)(((PP, JP) => {
        IP(SP(PP, JP))
      }), [IP, SP]), vP = (0, AP.useCallback)(((PP, JP) => {
        gP(PP, SP(PP, JP))
      }), [gP, SP]), [yP, zP] = (0, AP.useState)(!1), [pP, xP] = (0, AP.useState)(!1), LP = null === GP || void 0 === GP ? void 0 : GP.status, HP = null === LP || void 0 === LP ? void 0 : LP.baf2RxAt.join(","), ZP = !0 === (null === LP || void 0 === LP ? void 0 : LP.baf2RxFormed);
      (0, AP.useEffect)((() => {
        xP(!1), zP(!1)
      }), [HP, ZP]), (0, AP.useEffect)((() => () => {
        fP.closed()
      }), [fP]);
      const nP = void 0 !== LP && Oj(LP, kP),
        DP = LP ? ZP ? UG(LP) : null !== GP && void 0 !== GP && GP.plan ? function(PP, JP) {
          if (PP <= 0) return "off";
          if (JP <= 0) return "alarm";
          const RP = 100 * PP / JP;
          return RP < 50 ? "calm" : RP < eG ? "warm" : RP <= 100 ? "hot" : "alarm"
        }(GP.plan.fuelHeat, GP.plan.cooling) : "off" : "off",
        TP = LP ? bG(LP) : null,
        hP = GP ? ZP ? fj(GP.status) : function(PP) {
          var JP, RP;
          const {
            status: AP
          } = PP;
          return sj({
            left: AP.baf2RxNeed.reduce(((PP, JP) => {
              let [, RP] = JP;
              return PP + RP
            }), 0),
            bad: AP.baf2RxBad,
            rods: null !== (JP = null === (RP = PP.plan) || void 0 === RP ? void 0 : RP.rods) && void 0 !== JP ? JP : 0,
            canFill: Oj(AP, cP),
            melted: Oj(AP, NP),
            idle: PP.looks.reduce(((PP, JP) => PP + (JP === cG ? 1 : 0)), 0)
          })
        }(GP) : null,
        aP = wP && null !== hP && ("ok" === hP.tone || "info" === hP.tone),
        YP = LP ? function(PP) {
          const JP = 0 !== (PP.baf2RxFlags & XP),
            RP = PP.baf2RxHeat < aG;
          return 0 !== (PP.baf2RxFlags & NP) || RP && (JP || !PP.baf2RxFormed) ? null : PP.baf2RxFormed && !JP ? {
            key: `${MG}rxApartScram`,
            params: {}
          } : {
            key: `${MG}rxApartCooling`,
            params: {
              pct: String(aG)
            }
          }
        }(LP) : null,
        [iP, WP, mP] = null !== (JP = null === GP || void 0 === GP ? void 0 : GP.dims) && void 0 !== JP ? JP : [0, 0, 0],
        OP = `${iP}\xd7${WP}\xd7${mP}`;
      return (0, ls.jsx)(sS.e, {
        close: sP,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, ls.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, ls.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ls.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, ls.jsx)(Kg, {
                mood: DP
              }), (0, ls.jsxs)("div", {
                children: [(0, ls.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: SP(`${mj}rxTitle`)
                }), GP && (0, ls.jsxs)("p", {
                  className: Gf()("Baf2RxSubtitle", ZP && (null === TP || void 0 === TP ? void 0 : TP.tone)),
                  children: [ZP && !nP ? (0, ls.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": SP(`${mj}rxChangeSize`),
                    onClick: () => {
                      if (!LP) return;
                      const PP = Oj(LP, XP);
                      var JP;
                      (JP = {
                        scram: PP,
                        heat: LP.baf2RxHeat
                      }).scram && JP.heat < aG ? zP(!0) : jP(PP ? `${mj}rxResizeCooling` : `${mj}rxResizeHot`, {
                        pct: String(aG)
                      })
                    },
                    children: [OP, " \u270e"]
                  }) : OP, " \xb7 ", SP(ZP ? null !== (RP = null === TP || void 0 === TP ? void 0 : TP.label) && void 0 !== RP ? RP : `${mj}rxState_running` : `${mj}rxSubPlanShort`)]
                })]
              })]
            }), (0, ls.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [GP && !nP && (0, ls.jsx)(dg, {
                kind: "reactor",
                busy: GP.busy.has("apart"),
                whyNot: YP ? () => {
                  jP(YP.key, YP.params)
                } : null,
                apart: () => {
                  fP.tap("apart", (() => {
                    fP.send("apart")
                  }))
                }
              }), (0, ls.jsx)(SS.g, {
                onClick: sP
              })]
            })]
          }), GP && hP && (0, ls.jsxs)("div", {
            className: "Baf2RxBody",
            children: [ZP ? (0, ls.jsx)(ij, {
              view: GP,
              explain: jP,
              preview: Eg(GP.status)
            }) : (0, ls.jsx)(Wj, {
              view: GP,
              explain: jP
            }), (0, ls.jsx)(mg, {
              text: aP ? `${Rj(SP,hP)} ${SP(`${mj}rxTapHint`)}` : Rj(SP, hP),
              tone: hP.tone,
              explained: lP
            }), nP ? (0, ls.jsxs)(ls.Fragment, {
              children: [(0, ls.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: SP(`${mj}rxNotYours`)
              }), (0, ls.jsx)(cg, {
                status: GP.status,
                store: fP,
                readOnly: !0
              })]
            }) : ZP && !pP ? (0, ls.jsxs)(ls.Fragment, {
              children: [(0, ls.jsx)(jj, {
                view: GP,
                store: fP,
                explain: jP,
                explainOnce: vP
              }), void 0 !== GP.status.baf2RxLayout && Xg(GP.status) && (0, ls.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, ls.jsx)(cg, {
                  status: GP.status,
                  store: fP,
                  readOnly: !1,
                  bare: !0
                }), (0, ls.jsx)(Ng, {
                  status: GP.status,
                  store: fP,
                  busy: GP.busy.has("fill")
                })]
              })]
            }) : (0, ls.jsxs)(ls.Fragment, {
              children: [(0, ls.jsx)(vj, {
                view: GP,
                store: fP,
                keepSize: ZP ? () => {
                  xP(!1)
                } : void 0
              }), uG(GP.dims, GP.status.baf2RxDims) && (0, ls.jsx)(yj, {
                need: GP.status.baf2RxNeed,
                explain: jP
              }), (0, ls.jsx)(cg, {
                status: GP.status,
                store: fP,
                readOnly: !1
              })]
            }), yP && (0, ls.jsx)(qg, {
              id: "baf2ResizeTitle",
              title: `${mj}rxResizeConfirmTitle`,
              body: `${mj}rxResizeConfirmBody`,
              yes: `${mj}rxChangeSize`,
              cancel: () => {
                zP(!1)
              },
              confirm: () => {
                zP(!1), xP(!0)
              }
            })]
          })]
        })
      })
    }
    class Xj {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(PP) {
        this.view = PP;
        for (const JP of this.listeners) JP()
      }
      get() {
        return this.view
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function oj(PP) {
      let {
        requests: JP,
        store: RP,
        power: fP,
        water: sP,
        reactor: SP,
        battery: GP,
        collider: lP,
        terminal: wP,
        quests: IP,
        tutorial: gP,
        close: jP,
        leave: vP,
        askIslands: yP,
        showCore: zP,
        openSocial: pP
      } = PP;
      const {
        userContext: xP
      } = (0, jG.e)(), LP = gG.featureFlags.useSocialFeatures && xP.isLoggedIn(), [HP, ZP] = (0, AP.useState)((() => RP.get()));
      (0, AP.useEffect)((() => RP.subscribe((() => {
        ZP(RP.get())
      }))), [RP]);
      const nP = "islands" === (null === HP || void 0 === HP ? void 0 : HP.kind) ? HP.backToCore : void 0;
      return (0, ls.jsxs)(US, {
        requests: JP,
        children: ["core" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(CI, {
          view: HP.core,
          close: jP,
          askIslands: yP
        }), "dropMap" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(bI, {
          message: HP.dropMap,
          quests: IP,
          close: jP,
          leave: vP
        }), "islands" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(vg, {
          message: HP.islands,
          arrivedAtMs: HP.arrivedAtMs,
          close: nP ? () => {
            zP(nP)
          } : jP,
          leave: vP,
          openSocial: LP ? pP : null
        }), "quests" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(II, {
          store: IP,
          tutorial: gP,
          close: jP
        }), "transfer" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(Ow, {
          message: HP.transfer,
          arrivedAtMs: HP.arrivedAtMs,
          close: jP,
          leave: vP
        }), "power" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(yS, {
          store: fP,
          close: jP
        }), "water" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(MS, {
          store: sP,
          close: jP
        }), "reactor" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(rj, {
          store: SP,
          close: jP
        }), "battery" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(pj, {
          store: GP,
          close: jP
        }), "collider" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(Ml, {
          store: lP,
          close: jP
        }), "terminal" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (0, ls.jsx)(hg, {
          store: wP,
          close: jP,
          send: PP => {
            JP.send(SJ, PP)
          }
        })]
      })
    }
    var Nj = RP(42437);

    function cj(PP, JP) {
      return PP.distSq - JP.distSq
    }
    class Fj {
      constructor() {
        this.list = [], this.pool = []
      }
      add(PP, JP, RP, AP) {
        let fP = this.pool[this.list.length];
        fP || (fP = {
          x: 0,
          y: 0,
          distSq: 0,
          element: JP,
          liftRem: RP,
          dot: AP
        }, this.pool.push(fP)), fP.x = PP.x, fP.y = PP.y, fP.distSq = PP.distSq, fP.element = JP, fP.liftRem = RP, fP.dot = AP, this.list.push(fP)
      }
    }
    class kj {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = PP, this.sizes = new WeakMap, this.observer = new ResizeObserver((PP => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const JP of PP) {
            const PP = JP.borderBoxSize[0];
            "dot" !== JP.target.dataset.crowded && 0 !== PP.inlineSize && 0 !== PP.blockSize && this.sizes.set(JP.target, {
              width: PP.inlineSize,
              height: PP.blockSize
            })
          }
        })), this.remPx = 16, this.jg = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.ZH = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.ZH)
      }
      observe(PP) {
        this.observer.observe(PP)
      }
      unobserve(PP) {
        this.observer.unobserve(PP)
      }
      run(PP) {
        const JP = PP.list;
        JP.sort(cj);
        const RP = this.pxPerVw,
          AP = this.pxPerVh;
        this.jg.length = 0, this.hud && this.jg.push(...this.hud.boxes(performance.now()));
        for (const sP of JP) {
          var fP;
          const PP = this.sizes.get(sP.element);
          let JP = "no";
          if (PP && PP.width > 0) {
            const fP = sP.x * RP,
              SP = sP.y * AP - sP.liftRem * this.remPx;
            this.fit(fP, SP, PP.width, PP.height) || (JP = sP.dot && this.fit(fP, SP, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (fP = sP.element.dataset.crowded) && void 0 !== fP ? fP : "no") !== JP && ("no" === JP ? delete sP.element.dataset.crowded : sP.element.dataset.crowded = JP), "hidden" !== JP && (0, Nj.b)(sP.element, sP.x, sP.y)
        }
        JP.length = 0
      }
      fit(PP, JP, RP, AP) {
        const fP = PP - RP / 2,
          sP = PP + RP / 2,
          SP = JP - AP,
          GP = this.jg;
        for (let lP = 0; lP < GP.length; lP += 4)
          if (fP < GP[lP + 1] - 2 && sP > GP[lP] + 2 && SP < GP[lP + 3] - 2 && JP > GP[lP + 2] + 2) return !1;
        return GP.push(fP, sP, SP, JP), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.ZH)
      }
    }
    const qj = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class ej {
      constructor() {
        this.cards = qj.map((PP => document.getElementsByClassName(PP))), this.watched = qj.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(PP) {
        PP - this.refreshedAt > 1e3 && (this.refreshedAt = PP, this.stale = !0);
        for (let RP = 0; RP < this.cards.length; RP++) {
          var JP;
          const PP = null !== (JP = this.cards[RP][0]) && void 0 !== JP ? JP : null;
          PP !== this.watched[RP] && this.watch(RP, PP)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let PP = 0; PP < this.watched.length; PP++) this.watch(PP, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const PP = this.list;
        PP.length = 0;
        for (const JP of this.watched) {
          if (!JP || JP.closest(".NoRoom")) continue;
          const RP = JP.getBoundingClientRect();
          let AP = RP.top,
            fP = RP.bottom;
          if (JP === this.watched[0] && this.hud) {
            const PP = this.hud.getBoundingClientRect();
            AP = Math.max(AP, PP.top), fP = Math.min(fP, PP.bottom)
          }
          RP.width > 0 && fP > AP && PP.push(RP.left, RP.right, AP, fP)
        }
      }
      watch(PP, JP) {
        const RP = this.watched[PP];
        var AP, fP;
        (RP && this.sizes.unobserve(RP), this.watched[PP] = JP, this.stale = !0, JP && this.sizes.observe(JP), 0 === PP) && (null === (AP = this.hud) || void 0 === AP || AP.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (fP = null === JP || void 0 === JP ? void 0 : JP.closest(".Baf2QuestHud")) && void 0 !== fP ? fP : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var dj = RP(42439);
    class Kj {
      constructor(PP) {
        this.onElement = PP, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(PP) {
        const JP = [];
        for (let RP = 0; RP + 4 < PP.length; RP += 5) {
          const AP = [PP[RP], PP[RP + 1], PP[RP + 2]];
          JP.push({
            key: AP.join(","),
            pos: AP,
            status: QA[PP[RP + 3]],
            kind: xJ[PP[RP + 4]]
          })
        }
        this.markers = JP, this.keys = new Set(JP.map((PP => {
          let {
            key: JP
          } = PP;
          return JP
        }))), this.notify()
      }
      covers(PP) {
        return this.keys.has(PP)
      }
      get() {
        return this.markers
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      bind(PP) {
        let JP = this.refs.get(PP);
        return JP || (JP = JP => {
          const RP = this.elements.get(PP);
          var AP, fP;
          RP && (null === (AP = this.onElement) || void 0 === AP || AP.call(this, RP, !1));
          JP ? (this.elements.set(PP, JP), null === (fP = this.onElement) || void 0 === fP || fP.call(this, JP, !0)) : (this.elements.delete(PP), this.refs.delete(PP))
        }, this.refs.set(PP, JP)), JP
      }
      onAfterRender(PP, JP, RP) {
        for (const AP of this.markers) {
          const fP = this.elements.get(AP.key);
          if (!fP) continue;
          const sP = (0, dj.b)(fP, PP, JP, AP.pos, 1.05, 24);
          sP && RP.add(sP, fP, .45, !0)
        }
      }
      notify() {
        for (const PP of this.listeners) PP()
      }
    }
    const Bj = {
      noFuel: "Coal",
      outputFull: "Chest",
      noDeposit: "Iron Deposit",
      noPower: "Generator",
      noTree: "Maple Log",
      noSky: "Sky Tap",
      noCrops: "Wheat Seeds",
      noWater: "Fluid Tank",
      noOutlet: "Fluid Pipe"
    };
    const Qj = (0, AP.memo)((function(PP) {
        let {
          status: JP,
          kind: RP,
          bindRef: AP
        } = PP;
        const {
          t: fP
        } = (0, gf.A)(), sP = function(PP, JP) {
          var RP;
          if ("noFuel" === PP) {
            var AP, fP;
            const PP = null === (AP = TJ[JP]) || void 0 === AP || null === (fP = AP.fuels) || void 0 === fP ? void 0 : fP.find((PP => MJ.includes(PP)));
            return null !== PP && void 0 !== PP ? PP : Bj.noFuel
          }
          return void 0 !== (null === (RP = TJ[JP]) || void 0 === RP ? void 0 : RP.cryoMade) ? "noOutlet" === PP ? "Fluid Pipe" : "noInput" === PP ? "Biomass" : Bj[PP] : Bj[PP]
        }(JP, RP);
        return (0, ls.jsxs)("div", {
          className: Gf()("Baf2StallMarker", JP),
          ref: AP,
          hidden: !0,
          children: [sP && (0, ls.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, ls.jsx)(vf.d, {
              itemName: sP,
              amount: 0
            })
          }), (0, ls.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === JP ? "?" : "!"
          }), (0, ls.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: fP(`buildAFactory2Game:stallTag_${JP}`)
          })]
        })
      })),
      Cj = (0, AP.memo)((function(PP) {
        let {
          controller: JP
        } = PP;
        const [RP, fP] = (0, AP.useState)((() => JP.get()));
        return (0, AP.useEffect)((() => (fP(JP.get()), JP.subscribe((() => {
          fP(JP.get())
        })))), [JP]), (0, ls.jsx)("div", {
          className: "Baf2StallMarkers",
          children: RP.map((PP => (0, ls.jsx)(Qj, {
            status: PP.status,
            kind: PP.kind,
            bindRef: JP.bind(PP.key)
          }, PP.key)))
        })
      })),
      Mj = sR.k + 150;
    class Uj {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(PP, JP) {
        const RP = JP - PP;
        null === this.offset || RP < this.offset ? this.offset = RP : this.offset = Math.min(RP, this.offset + .02 * (JP - this.sampledAt)), this.sampledAt = JP
      }
      toLocal(PP) {
        var JP;
        return PP + (null !== (JP = this.offset) && void 0 !== JP ? JP : 0) + Mj
      }
    }
    var tj = RP(42443);
    const bj = 15 * Math.PI / 180,
      Vj = Math.SQRT2,
      Ej = [4, 2];

    function uj(PP, JP) {
      const RP = [1 / 0, 1 / 0, 1 / 0],
        AP = [-1 / 0, -1 / 0, -1 / 0];
      for (const lP of PP)
        for (let PP = 0; PP < 3; PP++) RP[PP] = Math.min(RP[PP], lP[PP]), AP[PP] = Math.max(AP[PP], lP[PP]);
      const fP = (RP[0] + AP[0]) / 2,
        sP = (RP[1] + AP[1]) / 2,
        SP = (RP[2] + AP[2]) / 2;
      let GP = 0;
      for (const lP of PP) GP = Math.max(GP, Math.hypot(lP[0] - fP, lP[1] - sP, lP[2] - SP));
      return {
        x: fP,
        y: sP,
        z: SP,
        r: GP + JP
      }
    }

    function Pv(PP, JP, RP) {
      const AP = JP.x - PP.x,
        fP = JP.y - PP.y,
        sP = JP.z - PP.z,
        SP = Math.sqrt(AP * AP + fP * fP + sP * sP);
      if (SP <= JP.r + 8) return 1;
      const GP = JP.r / SP,
        lP = Math.sqrt(1 - GP * GP),
        wP = lP < -PP.cosHalf,
        IP = (AP * PP.dx + fP * PP.dy + sP * PP.dz) / SP;
      if (!wP && IP < PP.cosHalf * lP - PP.sinHalf * GP) return 0;
      const gP = RP * Vj * PP.frameMs * PP.pxPerBlock / (SP - JP.r);
      for (let jP = 0; jP < Ej.length; jP++)
        if (gP * Ej[jP] <= 1) return Ej[jP];
      return 1
    }

    function Jv(PP, JP) {
      return {
        name: PP,
        at: JP,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Rv = [0, 0, 0];

    function Av(PP, JP, RP) {
      let [, AP, fP, sP, SP, GP] = JP;
      const lP = sR.f * (null !== SP && void 0 !== SP ? SP : 1),
        wP = [];
      for (let vP = 0; vP < AP.length; vP += 3) wP.push([AP[vP] + .5, AP[vP + 1] + .65, AP[vP + 2] + .5]);
      const IP = [];
      for (let vP = 0; vP < wP.length - 1; vP++) {
        const [PP, JP] = [wP[vP], wP[vP + 1]];
        IP.push([(PP[0] + JP[0]) / 2, (PP[1] + JP[1]) / 2, (PP[2] + JP[2]) / 2])
      }
      const gP = wP.slice(1, -1),
        jP = new Uint8Array(gP.length);
      for (const vP of null !== GP && void 0 !== GP ? GP : []) jP[vP >> 1] |= 1 & vP ? 2 : 1;
      return {
        island: PP,
        length: gP.length,
        loop: sP,
        cellsPerMs: lP,
        edges: IP,
        pp: gP,
        bounds: uj([...IP, ...gP], .3),
        changed: !0,
        culled: !1,
        hide: jP,
        items: fP.map((PP => {
          let [JP, AP] = PP;
          return Jv(JP, (0, sR.D)(JP, AP, RP, lP).at)
        }))
      }
    }

    function fv(PP, JP) {
      const {
        items: RP
      } = PP;
      if (0 === RP.length) return;
      const AP = PP.length / PP.cellsPerMs,
        fP = Math.floor((JP - RP[0].at) / AP) - 1;
      if (fP > 0)
        for (const sP of RP) sP.at += fP * AP
    }

    function sv(PP, JP) {
      const RP = Math.min(Math.floor(JP), PP.length - 1),
        AP = PP.hide[RP];
      return 0 !== AP && 0 !== (AP & (JP - RP < .5 ? 1 : 2))
    }

    function Sv(PP, JP) {
      const RP = Math.min(Math.floor(JP), PP.length - 1),
        AP = JP - RP,
        fP = AP < .5,
        sP = fP ? PP.edges[RP] : PP.pp[RP],
        SP = fP ? PP.pp[RP] : PP.edges[RP + 1],
        GP = fP ? 2 * AP : 2 * AP - 1;
      Rv[0] = sP[0] + (SP[0] - sP[0]) * GP, Rv[1] = sP[1] + (SP[1] - sP[1]) * GP, Rv[2] = sP[2] + (SP[2] - sP[2]) * GP
    }
    const Gv = Math.PI / 4;
    class lv {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Uj, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
          x: 0,
          y: 0,
          z: 0,
          dx: 0,
          dy: 0,
          dz: 1,
          cosHalf: -1,
          sinHalf: 0,
          pxPerBlock: 0,
          frameMs: 0
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.ZH = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(PP) {
        const JP = performance.now();
        this.clock.sample(PP.baf2BeltLinesAt, JP), this.queue(PP.baf2BeltLinesAt, PP, 0, null, null, 0), this.applyDue(JP)
      }
      onMoves(PP) {
        const JP = performance.now(),
          RP = PP.baf2BeltMovesAt;
        this.clock.sample(RP, JP);
        for (const [AP, fP, sP, SP] of PP.baf2BeltMoveList) null === fP ? this.queue(RP - sP, null, AP, null, null, null !== SP && void 0 !== SP ? SP : 0) : this.queue(RP - sP, null, AP, fP, null !== SP && void 0 !== SP ? SP : null, 0);
        this.applyDue(JP)
      }
      start(PP) {
        this.pool = new tj.c(PP, {
          scale: .3,
          yaw: Gv
        }, 64), this.ZH(), window.addEventListener("resize", this.ZH)
      }
      onAfterRender(PP) {
        const {
          pool: JP
        } = this;
        if (!JP) return;
        const RP = performance.now(),
          AP = RP - this.lastRenderAt;
        this.lastRenderAt = RP, AP < 100 && (this.frameMs += .1 * (AP - this.frameMs));
        const fP = RP + this.frameMs;
        this.applyDue(fP);
        const sP = PP.cameraPosition,
          SP = JP.follow(sP);
        this.setView(PP, sP);
        const GP = this.frame++;
        for (let lP = 0; lP < this.shown.length; lP++) {
          const PP = this.shown[lP],
            RP = Pv(this.view, PP.bounds, PP.cellsPerMs),
            AP = PP.culled && 0 !== RP;
          if (PP.culled = 0 === RP, !SP && !PP.changed && !AP && (0 === RP || (GP + lP) % RP !== 0)) continue;
          PP.changed = !1, PP.loop && (fv(PP, fP), (0, sR.z)(PP.items, PP.length, fP, PP.cellsPerMs));
          let sP = PP.length;
          for (let GP = 0; GP < PP.items.length; GP++) {
            const RP = PP.items[GP],
              AP = (0, sR.G)(RP.at, sP, fP, PP.cellsPerMs);
            if (sP = AP - sR.p, sv(PP, AP)) {
              null === RP.kind || RP.hidden || (RP.kind.hide(RP.slot), RP.hidden = !0);
              continue
            }
            let lP = RP.kind;
            if (null === lP) {
              if (lP = JP.kindOf(RP.name), null === lP) continue;
              RP.kind = lP, RP.slot = lP.take(), RP.hidden = !0, RP.drawn = NaN
            } else if (AP === RP.drawn && !RP.hidden && !SP) continue;
            Sv(PP, AP), lP.write(RP.slot, Rv[0], Rv[1], Rv[2]), RP.hidden = !1, RP.drawn = AP
          }
        }
        JP.commit()
      }
      dispose() {
        var PP;
        window.removeEventListener("resize", this.ZH), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (PP = this.pool) || void 0 === PP || PP.dispose(), this.pool = null
      }
      setView(PP, JP) {
        const {
          cameraDir: RP,
          lastDir: AP
        } = this, fP = PP.cameraDirection;
        for (let IP = 0; IP < 3; IP++) AP[IP] = RP[IP], RP[IP] = fP[IP];
        const sP = RP[0] * AP[0] + RP[1] * AP[1] + RP[2] * AP[2],
          SP = Number.isNaN(sP) ? 0 : Math.acos(Math.min(1, Math.max(-1, sP))),
          {
            width: GP,
            height: lP
          } = this,
          wP = PP.tanHalfFovX;
        ! function(PP, JP, RP, AP, fP, sP, SP) {
          let GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          PP.x = JP[0], PP.y = JP[1], PP.z = JP[2], PP.dx = RP[0], PP.dy = RP[1], PP.dz = RP[2];
          const lP = Math.min(Math.PI, Math.atan(Math.sqrt(AP * AP + fP * fP)) + bj + GP);
          PP.cosHalf = Math.cos(lP), PP.sinHalf = Math.sin(lP), PP.pxPerBlock = sP / (2 * fP), PP.frameMs = SP
        }(this.view, JP, RP, wP, wP * lP / GP, lP * window.devicePixelRatio, this.frameMs, SP)
      }
      queue(PP, JP, RP, AP, fP, sP) {
        const SP = Math.max(this.clock.toLocal(PP), this.lastPendingAt);
        this.lastPendingAt = SP, this.pending.push({
          at: SP,
          lines: JP,
          line: RP,
          name: AP,
          pos: fP,
          idx: sP
        })
      }
      applyDue(PP) {
        const {
          pending: JP
        } = this;
        for (; this.pendingHead < JP.length && JP[this.pendingHead].at <= PP;) {
          const PP = JP[this.pendingHead++];
          if (PP.lines) this.applyLines(PP.lines, PP.at), PP.lines = null;
          else {
            const JP = this.lines.get(PP.line);
            JP && this.applyMove(JP, PP, PP.at)
          }
        }
        this.pendingHead === JP.length ? (JP.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > JP.length && (JP.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(PP, JP) {
        this.clearIsland(PP.baf2BeltIsland);
        for (const RP of PP.baf2BeltLineList) this.lines.set(RP[0], Av(PP.baf2BeltIsland, RP, JP));
        this.shown = [...this.lines.values()]
      }
      applyMove(PP, JP, RP) {
        let {
          name: AP,
          pos: fP,
          idx: sP
        } = JP;
        PP.changed = !0, PP.loop && (fv(PP, RP), (0, sR.z)(PP.items, PP.length, RP, PP.cellsPerMs)), null !== AP && null !== fP ? (0, sR.A)(PP.items, PP.length, Jv(AP, RP), fP, RP, PP.cellsPerMs) : null !== AP ? PP.items.push(Jv(AP, RP)) : PP.items.length > sP && this.release((0, sR.I)(PP.items, PP.length, RP, PP.cellsPerMs, sP))
      }
      clearIsland(PP) {
        for (const [JP, RP] of this.lines)
          if (RP.island === PP) {
            for (const PP of RP.items) this.release(PP);
            this.lines.delete(JP)
          }
      }
      release(PP) {
        null !== PP.kind && (PP.kind.release(PP.slot), PP.kind = null, PP.slot = -1, PP.hidden = !0, PP.drawn = NaN)
      }
    }
    var wv = RP(40473),
      Iv = RP(42452);

    function gv(PP) {
      let {
        depth: JP,
        store: RP,
        t: fP
      } = PP;
      const sP = function(PP) {
        const [JP, RP] = (0, AP.useState)(PP.lastPlayerY());
        return (0, rw.h)(nf, RP), (0, AP.useEffect)((() => {
          RP(PP.lastPlayerY())
        }), [PP]), JP
      }(RP);
      if (null === sP) return null;
      const [SP, GP] = JP, lP = sP > SP ? SP : null !== GP && sP < GP ? GP : null, wP = {
        y: ss(sP),
        target: null === lP ? "" : ss(lP)
      };
      return (0, ls.jsx)("span", {
        className: Gf()("Baf2QuestDepth", {
          Reached: null === lP
        }),
        children: fP(`${Fw}${null===lP?"questDepthReached":"questDepth"}`, wP)
      })
    }

    function jv(PP) {
      let {
        also: JP,
        view: RP,
        t: AP
      } = PP;
      return (0, ls.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, ls.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, ls.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, ls.jsx)("strong", {
            children: AP(`${Fw}questAlsoDownHere`)
          }), (0, ls.jsx)("span", {
            className: "Baf2QuestChips",
            children: JP.map((PP => {
              let [JP, fP, sP, SP] = PP;
              return (0, ls.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": AP(`${Fw}questAlsoItem`, {
                  item: qw(AP, RP.itemNames[JP], JP),
                  have: String(fP),
                  need: String(sP)
                }),
                children: [(0, ls.jsx)(Kw, {
                  item: JP
                }), (0, ls.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${fP}/${sP}`
                }), null !== SP && (0, ls.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: AP(`${Fw}questAlsoDepth`, {
                    y: ss(SP)
                  })
                })]
              }, JP)
            }))
          })]
        })]
      })
    }
    var vv = RP(5573);

    function yv(PP) {
      let {
        expanded: JP,
        inventoryOpen: RP,
        children: fP
      } = PP;
      const sP = (0, AP.useRef)(null);
      return (0, AP.useEffect)((() => {
        const PP = sP.current,
          JP = null === PP || void 0 === PP ? void 0 : PP.closest(".RightElements"),
          AP = null === PP || void 0 === PP ? void 0 : PP.firstElementChild;
        if (!PP || !JP || !AP) return;
        return (0, Iv.d)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [JP, AP], (() => {
          const fP = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === fP.length) return;
          const sP = Math.max(...fP.map((PP => PP.getBoundingClientRect().bottom))),
            SP = JP.getBoundingClientRect(),
            GP = RP ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (GP) {
            const JP = parseFloat(getComputedStyle(AP).marginLeft) + parseFloat(getComputedStyle(AP).marginRight),
              RP = SP.right - GP.getBoundingClientRect().right - 8 - JP;
            PP.style.setProperty("--baf2-quest-room", `${RP}px`), PP.classList.toggle("NoRoom", RP < 150)
          } else PP.style.removeProperty("--baf2-quest-room"), PP.classList.remove("NoRoom");
          const lP = sP - SP.top + 8,
            wP = function(PP, JP, RP) {
              const AP = JP.getBoundingClientRect(),
                fP = PP.getBoundingClientRect(),
                sP = (0, vv.j)(fP.left, fP.right, AP.top + RP);
              if (null !== sP && sP < AP.bottom) return sP - AP.top;
              return AP.height - (parseFloat(getComputedStyle(JP).paddingBottom) || 0)
            }(PP, JP, lP) - 8,
            IP = window.innerHeight / 2 - SP.top,
            {
              top: gP,
              maxHeight: jP
            } = function(PP, JP, RP, AP, fP) {
              const sP = Math.min(RP, Math.max(0, JP - PP)),
                SP = fP ? PP : Math.max(PP, Math.min(AP - sP / 2, JP - sP));
              return {
                top: SP,
                maxHeight: Math.max(0, JP - SP)
              }
            }(lP, wP, function(PP) {
              const JP = PP.firstElementChild,
                RP = JP ? JP.scrollHeight - JP.clientHeight : 0;
              return PP.getBoundingClientRect().height + Math.max(0, RP)
            }(AP), IP, (0, Gs.d)());
          PP.style.top = `${gP}px`, PP.style.maxHeight = `${jP}px`
        }))
      }), [RP]), (0, ls.jsx)("div", {
        ref: sP,
        className: Gf()("Baf2QuestHud", {
          Expanded: JP
        }),
        children: fP
      })
    }

    function zv(PP) {
      let {
        amount: JP,
        t: RP
      } = PP;
      return (0, ls.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, ls.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, ls.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: RP(`${Fw}questStepsDone`, {
            amount: String(JP)
          })
        })]
      })
    }

    function pv(PP) {
      let {
        pulse: JP
      } = PP;
      return 0 === JP ? null : (0, ls.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, JP)
    }

    function xv(PP) {
      var JP;
      let {
        store: RP
      } = PP;
      const fP = (0, rw.l)(Zf, RP.get()),
        [sP, SP] = (0, AP.useState)(!1),
        {
          t: GP
        } = (0, gf.A)(),
        lP = (0, Gs.e)(),
        {
          openInGameMenuName: wP,
          openEverythingMenuName: IP
        } = (0, ff.q)(["openInGameMenuName", "openEverythingMenuName"]),
        gP = "inventory" === wP && null === IP,
        jP = null !== wP && !gP || null !== IP;
      if (! function(PP) {
          return null !== PP.name || null !== PP.side
        }(fP) || jP || "off" === fP.tutorial) return null;
      const vP = Wf(fP.rows),
        yP = vP.filter((PP => PP.done)).length,
        zP = function(PP, JP) {
          const RP = rf(PP);
          let AP = 0;
          return PP.filter(((PP, fP) => !!PP.justFinished || !(PP.done || fP < RP || AP > JP) && (AP++, !0)))
        }(fP.rows, lP ? 0 : 2),
        pP = lP ? zP : function(PP, JP) {
          const RP = JP.filter((PP => !PP.justFinished));
          if (RP.length < 2) return [...JP];
          const AP = PP.indexOf(RP[0]),
            fP = PP.indexOf(RP[RP.length - 1]),
            sP = new Set(Wf(PP));
          return PP.filter(((PP, RP) => JP.includes(PP) || PP.done && sP.has(PP) && RP > AP && RP < fP))
        }(fP.rows, zP),
        xP = sP ? fP.rows : pP,
        LP = sP || lP ? [] : function(PP, JP) {
          const RP = new Array(JP.length + 1).fill(0),
            AP = new Set(Wf(PP));
          let fP = 0;
          for (const sP of PP) fP < JP.length && sP === JP[fP] ? fP++ : sP.done && AP.has(sP) && RP[fP]++;
          return RP
        }(fP.rows, pP),
        HP = sP || pP.length < fP.rows.length || null !== fP.reward,
        ZP = Yf(fP),
        nP = ZP ? GP(`${Fw}questLineComplete`) : fP.tier ? Cw(GP, fP.tier) : GP(`${Fw}currentQuest`),
        DP = function(PP) {
          var JP, RP;
          if (Yf(PP)) return null;
          const AP = null === (JP = PP.chapters) || void 0 === JP ? void 0 : JP.find((JP => {
            let [RP] = JP;
            return RP === PP.tier
          }));
          if (!AP) return null;
          const fP = AP[1].filter((PP => !PP[4]));
          if (0 === fP.length) return null;
          const sP = null === (RP = PP.name) || void 0 === RP ? void 0 : RP[0],
            SP = PP => fP.findIndex((JP => JP[0] === sP && (!PP || !JP[3]))),
            GP = SP(!0),
            lP = GP >= 0 ? GP : SP(!1);
          if (lP >= 0) return [lP + 1, fP.length];
          const wP = fP.filter((PP => PP[3])).length;
          return [Math.min(wP + 1, fP.length), fP.length]
        }(fP);
      return (0, ls.jsx)(wv.f, {
        placement: "topRight",
        children: (0, ls.jsx)(yv, {
          expanded: sP,
          inventoryOpen: gP,
          children: (0, ls.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: kw,
            children: [null !== fP.name && (0, ls.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, ls.jsx)(pv, {
                pulse: fP.pulse
              }), (0, ls.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, ls.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [nP, DP && (0, ls.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": GP(`${Fw}questPlaceLabel`, {
                      n: String(DP[0]),
                      total: String(DP[1])
                    }),
                    children: GP(`${Fw}questPlace`, {
                      n: String(DP[0]),
                      total: String(DP[1])
                    })
                  }), fP.tier && fP.core && !ZP && (0, ls.jsx)(Mw, {
                    core: fP.core,
                    t: GP
                  })]
                })
              }), (0, ls.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: GP(`${Fw}${fP.name[0]}`, ew(fP.name[1]))
              }), (vP.length > 1 || HP) && (0, ls.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [vP.length > 1 && (0, ls.jsx)(Uw, {
                  rows: vP,
                  t: GP
                }), HP && (0, ls.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": sP,
                  onClick: () => {
                    SP(!sP)
                  },
                  children: [(0, ls.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: GP(`${Fw}questStepsToggle`, {
                      done: String(yP),
                      total: String(vP.length)
                    })
                  }), (0, ls.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: sP ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, ls.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [xP.map(((PP, JP) => {
                  var sP;
                  const SP = PP.current && fP.depth;
                  return (0, ls.jsxs)(AP.Fragment, {
                    children: [(null !== (sP = LP[JP]) && void 0 !== sP ? sP : 0) > 0 && (0, ls.jsx)(zv, {
                      amount: LP[JP],
                      t: GP
                    }), (0, ls.jsx)(tw, {
                      row: PP,
                      view: fP,
                      t: GP,
                      extra: SP && (0, ls.jsx)(gv, {
                        depth: SP,
                        store: RP,
                        t: GP
                      })
                    })]
                  }, PP.id)
                })), (null !== (JP = LP[xP.length]) && void 0 !== JP ? JP : 0) > 0 && (0, ls.jsx)(zv, {
                  amount: LP[xP.length],
                  t: GP
                }), fP.also.length > 0 && (0, ls.jsx)(jv, {
                  also: fP.also,
                  view: fP,
                  t: GP
                })]
              }), sP && fP.reward && (0, ls.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [GP(`${Fw}questReward`), (0, ls.jsx)(Kw, {
                  item: fP.reward
                }), qw(GP, fP.itemNames[fP.reward], fP.reward)]
              })]
            }), fP.side && (0, ls.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [hf(fP, Date.now()) && (0, ls.jsx)(pv, {
                pulse: fP.sideCameUpAt
              }), (0, ls.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: GP(`${Fw}questSide`)
              }), (0, ls.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: GP(`${Fw}${fP.side.name[0]}`, ew(fP.side.name[1]))
              }), (0, ls.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, ls.jsx)(tw, {
                  row: fP.side.row,
                  view: fP,
                  t: GP
                })
              })]
            })]
          })
        })
      })
    }
    const Lv = "baf2ToastView";
    class Hv {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = PP, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: PP,
          holdMs: JP
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const PP = this.dropCovered();
          PP && this.show(PP.message, PP.holdMs)
        }), 250));
        const RP = this.dropCovered();
        null !== RP && (RP.holdMs > 0 || "baf2ToastCelebrate" === RP.message.baf2ToastStyle) && "baf2ToastCelebrate" !== PP.baf2ToastStyle && this.show(RP.message, RP.holdMs);
        const AP = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== PP.baf2ToastStyle && AP > 0) return this.pending = {
          message: PP,
          holdMs: JP
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const PP = this.pending;
          this.pending = null, PP && this.present(PP.message, PP.holdMs)
        }), AP));
        this.present(PP, JP)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(PP, JP) {
        this.clearTimers(), this.pending = null;
        const RP = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: PP.baf2ToastText,
          style: PP.baf2ToastStyle,
          swapped: RP,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === PP.baf2ToastStyle ? 1500 : JP), this.lg();
        const AP = Math.min(8e3, Math.max(1e3, PP.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), AP)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.lg(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.lg()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const PP = this.covering;
        return this.covering = null, PP
      }
      lg() {
        xf.m.lg(Lv, this.view, !0)
      }
    }
    var Zv = RP(93);
    const nv = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Dv(PP) {
      let {
        store: JP
      } = PP;
      const RP = (0, rw.l)(Lv, JP.get()),
        {
          openInGameMenuName: AP,
          openEverythingMenuName: fP
        } = (0, ff.q)(["openInGameMenuName", "openEverythingMenuName"]),
        sP = RP && (0, ls.jsxs)("div", {
          className: Gf()("Baf2Toast", nv[RP.style], {
            Swapped: RP.swapped,
            Leaving: RP.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === RP.style && (0, ls.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, ls.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, ls.jsx)(yf.d, {
              text: RP.text
            })
          })]
        }, RP.id);
      return null !== AP && null === fP ? (0, Zv.createPortal)((0, ls.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: sP
      }), document.body) : (0, ls.jsx)(wv.f, {
        children: sP
      })
    }
    const Tv = "baf2AreaView";
    class hv {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(PP, JP) {
        JP && function(PP) {
          return "home" === PP.baf2AreaPlace && void 0 !== PP.baf2AreaNameText
        }(PP) ? this.held = PP : this.show(PP)
      }
      release() {
        const PP = this.held;
        null !== PP && this.show(PP)
      }
      show(PP) {
        this.clearTimer(), this.held = null;
        const JP = void 0 === PP.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: PP,
          ms: JP
        }, this.lg(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.lg()
        }), JP)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      lg() {
        xf.m.lg(Tv, this.view, !0)
      }
    }

    function av(PP) {
      var JP;
      let {
        store: RP
      } = PP;
      const {
        t: AP
      } = (0, gf.A)(), fP = (0, rw.l)(Tv, RP.get());
      if (!fP) return null;
      const {
        area: sP
      } = fP, SP = sP.baf2AreaResetMinutes;
      return (0, ls.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": sP.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${fP.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ls.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), sP.baf2AreaHeading && (0, ls.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: AP(sP.baf2AreaHeading)
        }), (0, ls.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (JP = sP.baf2AreaNameText) && void 0 !== JP ? JP : AP(sP.baf2AreaName)
        }), sP.baf2AreaNote && (0, ls.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: AP(sP.baf2AreaNote)
        }), void 0 !== SP && (0, ls.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: AP("buildAFactory2Game:areaWildsReset", {
            time: Ss(AP, 60 * SP)
          })
        })]
      }, fP.id)
    }
    const Yv = "baf2GearGauge";
    class iv {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Up(PP) {
        var JP;
        if (this.clearLinger(), null === PP.gearPowerKind) return void this.set(null);
        const RP = "jetpack" === PP.gearPowerKind && (AP = PP.gearChargeState, fP = PP.gearCharge, "flying" === AP || "charging" === AP || "outOfCharge" === AP || "ceiling" === AP || "offPlot" === AP || "noPower" === AP && fP <= 0);
        var AP, fP;
        const sP = !0 === (null === (JP = this.view) || void 0 === JP ? void 0 : JP.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          SP = RP || "jetpack" === PP.gearPowerKind && sP;
        this.set({
          gauge: PP,
          jetShown: SP
        }), SP && !RP && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(PP) {
        this.view = PP, xf.m.lg(Yv, PP, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Wv = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function mv(PP) {
      let {
        store: JP
      } = PP;
      const RP = (0, rw.l)(Yv, JP.get());
      return RP ? "jetpack" === RP.gauge.gearPowerKind ? (0, ls.jsx)(Ov, {
        view: RP
      }) : (0, ls.jsx)(rv, {
        gauge: RP.gauge
      }) : null
    }

    function Ov(PP) {
      let {
        view: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)(), {
        gauge: AP
      } = JP, fP = AP.gearChargeMax > 0 ? Math.max(0, Math.min(1, AP.gearCharge / AP.gearChargeMax)) : 0, sP = Wv[AP.gearChargeState], SP = sP ? RP(sP) : null;
      return (0, ls.jsxs)("div", {
        className: Gf()("Baf2JetArc", {
          Shown: JP.jetShown,
          Low: fP < .2,
          Warm: fP >= .2 && fP < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - fP)
        },
        "aria-hidden": !JP.jetShown,
        children: [(0, ls.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, ls.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: Xv,
            pathLength: 100
          }), (0, ls.jsx)("path", {
            className: "Baf2JetArcFill",
            d: Xv,
            pathLength: 100
          })]
        }), (0, ls.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * fP), "%"]
        }), SP && (0, ls.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: SP
        })]
      })
    }

    function rv(PP) {
      let {
        gauge: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)(), AP = function(PP, JP) {
        switch (JP.gearPowerKind) {
          case "skyPack":
            return PP("buildAFactory2Game:gearSkyPack", {
              charge: JP.gearCharge,
              max: JP.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return PP("buildAFactory2Game:gearIslandDraw", {
              power: fJ(JP.gearIslandPower),
              cost: fJ(JP.gearCostPerUse)
            });
          case "barrier":
            return PP("buildAFactory2Game:gearBarrier", {
              shield: Math.round(JP.gearCharge),
              max: JP.gearChargeMax,
              power: fJ(JP.gearIslandPower)
            });
          default:
            return null
        }
      }(RP, JP);
      return null === AP ? null : (0, ls.jsx)(wv.f, {
        children: (0, ls.jsx)("div", {
          className: Gf()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === JP.gearChargeState || "outOfCharge" === JP.gearChargeState
          }),
          role: "status",
          children: AP
        })
      })
    }
    const Xv = (() => {
      const PP = PP => {
        const JP = PP * Math.PI / 180;
        return `${(40*Math.cos(JP)).toFixed(2)} ${(40*Math.sin(JP)).toFixed(2)}`
      };
      return `M ${PP(160)} A 40 40 0 1 1 ${PP(380)}`
    })();
    class ov {
      constructor(PP) {
        this.onElement = PP, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Up(PP) {
        let JP = PP.baf2LabelsReset || PP.baf2LabelsIsland !== this.island;
        JP && (this.labels.clear(), this.island = PP.baf2LabelsIsland);
        for (const [RP, AP, fP, sP, SP] of PP.baf2LabelsList) {
          const PP = `${RP},${AP},${fP}`,
            GP = this.labels.get(PP);
          null === sP ? JP = this.labels.delete(PP) || JP : GP && GP.item === sP && (GP.count === SP || GP.count >= 0 && SP >= 0) ? GP.count !== SP && (GP.count = SP, this.writeCount(PP, SP)) : (this.labels.set(PP, {
            key: PP,
            pos: [RP, AP, fP],
            item: sP,
            count: SP
          }), this.writeCount(PP, SP), JP = !0)
        }
        if (this.changes++, JP) {
          this.snapshot = [...this.labels.values()];
          for (const PP of this.listeners) PP()
        }
      }
      bindCount(PP) {
        const JP = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${PP}`;
        let RP = this.countRefs.get(JP);
        return RP || (RP = RP => {
          var AP, fP;
          RP ? (this.countElements.set(JP, RP), this.writeCount(PP, null !== (AP = null === (fP = this.labels.get(PP)) || void 0 === fP ? void 0 : fP.count) && void 0 !== AP ? AP : -1)) : (this.countElements.delete(JP), this.countRefs.delete(JP))
        }, this.countRefs.set(JP, RP)), RP
      }
      setCountWords(PP) {
        this.countWords = PP;
        for (const [JP, RP] of this.labels) this.writePart(`words|${JP}`, PP(RP.count), RP.count)
      }
      writeCount(PP, JP) {
        this.writePart(`bare|${PP}`, fs(JP), JP), this.countElements.has(`words|${PP}`) && this.writePart(`words|${PP}`, this.countWords(JP), JP)
      }
      writePart(PP, JP, RP) {
        const AP = this.countElements.get(PP);
        if (!AP || RP < 0) return;
        const fP = AP.firstChild;
        fP && 3 === fP.nodeType && !fP.nextSibling ? fP.nodeValue !== JP && (fP.nodeValue = JP) : AP.textContent !== JP && (AP.textContent = JP)
      }
      list() {
        return this.snapshot
      }
      at(PP) {
        return this.labels.get(`${PP[0]},${PP[1]},${PP[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      bind(PP) {
        let JP = this.refs.get(PP);
        return JP || (JP = JP => {
          const RP = this.elements.get(PP);
          var AP, fP;
          RP && (null === (AP = this.onElement) || void 0 === AP || AP.call(this, RP, !1));
          JP ? (this.elements.set(PP, JP), null === (fP = this.onElement) || void 0 === fP || fP.call(this, JP, !0)) : (this.elements.delete(PP), this.refs.delete(PP))
        }, this.refs.set(PP, JP)), JP
      }
      onAfterRender(PP, JP, RP, AP) {
        for (const fP of this.snapshot) {
          const sP = this.elements.get(fP.key);
          if (!sP) continue;
          if (AP(fP.key)) {
            (0, Nj.e)(sP, !0);
            continue
          }
          const SP = (0, dj.b)(sP, PP, JP, fP.pos, 1.1, 24);
          SP && RP.add(SP, sP, 0, !1)
        }
      }
    }
    const Nv = (0, AP.memo)((function(PP) {
        let {
          item: JP
        } = PP;
        return (0, ls.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, ls.jsx)(vf.d, {
            itemName: JP,
            amount: 0
          })
        })
      })),
      cv = (0, AP.memo)((function(PP) {
        let {
          label: JP,
          bindRef: RP,
          countRef: AP,
          wordsRef: fP
        } = PP;
        return (0, ls.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: RP,
          hidden: !0,
          children: [(0, ls.jsx)(Nv, {
            item: JP.item
          }), JP.count >= 0 && (0, ls.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, ls.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: fP
            }), (0, ls.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: AP
            })]
          })]
        })
      })),
      Fv = (0, AP.memo)((function(PP) {
        let {
          store: JP
        } = PP;
        const {
          t: RP
        } = (0, gf.A)(), [fP, sP] = (0, AP.useState)((() => JP.list()));
        return (0, AP.useEffect)((() => (sP(JP.list()), JP.subscribe((() => {
          sP(JP.list())
        })))), [JP]), (0, AP.useEffect)((() => {
          JP.setCountWords((PP => RP("buildAFactory2Game:labelSiloCount", {
            count: fs(PP)
          })))
        }), [JP, RP]), (0, ls.jsx)("div", {
          className: "Baf2IslandLabels",
          children: fP.map((PP => -2 === PP.count ? null : (0, ls.jsx)(cv, {
            label: PP,
            bindRef: JP.bind(PP.key),
            countRef: JP.bindCount(PP.key),
            wordsRef: JP.bindCount(PP.key, "words")
          }, PP.key)))
        })
      })),
      kv = {
        read: () => !0,
        write: () => {}
      };

    function qv(PP) {
      return `${PP[0]},${PP[1]},${PP[2]}`
    }

    function ev(PP) {
      let [JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP] = PP;
      const vP = void 0 === gP || void 0 === jP ? function(PP) {
        return [Math.floor((PP - 1) / 2), 0]
      }(sP) : [gP, jP];
      return {
        kind: 0 === lP ? "reactor" : "battery",
        box: rR([JP, RP, AP], fP, sP, SP, GP, vP),
        formed: 1 === wP,
        level: IP
      }
    }
    class dv {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kv;
        this.guideSetting = PP, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = PP.read()
      }
      Up(PP) {
        var JP;
        const RP = new Map;
        for (const AP of PP.baf2RxPlanList) {
          const PP = ev(AP);
          RP.set(qv(PP.box.ctrl), PP)
        }
        this.plans = RP, this.layouts = new Map((null !== (JP = PP.baf2RxLayouts) && void 0 !== JP ? JP : []).map((PP => {
          let [JP, RP, AP, fP] = PP;
          return [qv([JP, RP, AP]), fP]
        }))), this.predicted.clear(), PP.baf2RxFormedAt && (this.formed = {
          ctrl: PP.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const AP of [...this.startersOff]) {
          const PP = RP.get(AP);
          PP && !PP.formed || this.startersOff.delete(AP)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((PP => this.planByKey(PP)))
      }
      planAt(PP) {
        return this.planByKey(qv(PP))
      }
      predictSize(PP, JP) {
        this.predicted.set(qv(PP), JP), this.changed()
      }
      unpredict(PP) {
        this.predicted.delete(qv(PP)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(PP) {
        var JP;
        const RP = qv(PP);
        return this.predicted.has(RP) ? null : null !== (JP = this.layouts.get(RP)) && void 0 !== JP ? JP : null
      }
      showsStarter(PP) {
        return !this.startersOff.has(qv(PP))
      }
      setStarter(PP, JP) {
        const RP = qv(PP);
        JP ? this.startersOff.delete(RP) : this.startersOff.add(RP), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(PP) {
        this.guide = PP, this.guideSetting.write(PP), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(PP) {
        const JP = this.plans.get(PP);
        if (!JP) return null;
        const RP = this.predicted.get(PP);
        return RP ? {
          ...JP,
          box: oR(JP.box, JP.kind, RP[0], RP[1], RP[2])
        } : JP
      }
      changed() {
        this.version++;
        for (const PP of this.listeners) PP()
      }
    }
    var Kv = RP(898),
      Bv = RP(42461);

    function Qv(PP, JP) {
      const RP = PP.w - 2,
        AP = PP.d - 2;
      return 1 === function(PP, JP, RP, AP) {
        const [fP, sP, SP] = PP;
        if (Number(fP <= 2) + Number(sP <= 2) + Number(SP <= 2) >= 2) return function(PP, JP, RP) {
          return (PP + JP + RP) % 2 === 0 ? 1 : 3
        }(JP, RP, AP);
        const [GP, lP] = fP >= sP && fP >= SP ? [RP, AP] : sP >= SP ? [JP, AP] : [JP, RP];
        return GP % 2 === 0 && lP % 2 === 0 ? 1 : 3
      }([RP, PP.h - 2, AP], JP % RP, Math.floor(JP / (RP * AP)), Math.floor(JP / RP) % AP) ? "rod" : "channel"
    }

    function Cv(PP, JP, RP) {
      if ("reactor" !== PP.kind || PP.formed || !JP) return !1;
      const AP = FR(PP.box);
      for (let fP = 0; fP < AP; fP++) {
        const PP = RP(fP);
        if (null !== PP && HR(PP)) return !1
      }
      return !0
    }

    function Mv(PP, JP, RP, AP, fP) {
      var sP;
      let SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const GP = BR(PP.box, JP),
        lP = UR(PP.kind, GP, RP);
      if ("wrong" === lP || "blocked" === lP) return "wrong";
      if (!fP) return null;
      if ("inside" === GP && "reactor" === PP.kind && "Air" === ZR(RP)) {
        if (null !== SP) {
          var wP;
          const RP = Og[rg(SP, QR(PP.box, JP))];
          return RP && null !== (wP = fl(RP)) && void 0 !== wP ? wP : null
        }
        if (AP) return Qv(PP.box, QR(PP.box, JP))
      }
      if ("missing" !== lP) return null;
      const IP = tR(PP.kind, GP);
      return null === IP ? null : null !== (sP = fl(IP)) && void 0 !== sP ? sP : null
    }
    const Uv = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function tv(PP, JP, RP) {
      const AP = RP => {
        const AP = JP(dR(PP.box, RP));
        return null !== AP && function(PP, JP) {
          return "reactor" !== PP.kind || JP !== qR(PP.box) && "inside" !== BR(PP.box, JP)
        }(PP, RP) && "ok" !== UR(PP.kind, BR(PP.box, RP), AP)
      };
      if (RP) {
        const sP = KR(PP.box, [Math.floor(RP[0]), Math.floor(RP[1]), Math.floor(RP[2])]);
        if (sP >= 0 && (AP(sP) || (fP = sP, "reactor" === PP.kind && "inside" === BR(PP.box, fP) && "Air" === JP(dR(PP.box, fP))))) return sP
      }
      var fP;
      const sP = FR(PP.box);
      for (let SP = 0; SP < sP; SP++)
        if (AP(SP)) return SP;
      return -1
    }

    function bv(PP, JP) {
      return Math.floor(JP / (PP.w * PP.d))
    }

    function Vv(PP, JP, RP) {
      return RP >= 0 && bv(PP, JP) > bv(PP, RP)
    }

    function Ev(PP, JP) {
      return JP >= 0 && PP.h >= 3 && bv(PP, JP) === PP.h - 1
    }

    function uv(PP) {
      const JP = ZR(PP);
      return JP === lR || "Collider" === JP || "Laser" === JP || JP.startsWith("_Collider ")
    }

    function Py(PP, JP, RP, AP) {
      if (AP(PP)) return null;
      if (!Uv.every((JP => {
          let [AP, fP, sP] = JP;
          const SP = RP([PP[0] + AP, PP[1] + fP, PP[2] + sP]);
          return null !== SP && !iR("reactor", SP) && "reactor" !== nR(SP)
        }))) return null;
      const fP = WR("reactor").min,
        sP = rR([PP[0], PP[1], PP[2]], function(PP, JP) {
          const RP = JP[0] - (PP[0] + .5),
            AP = JP[2] - (PP[2] + .5);
          return Math.abs(RP) >= Math.abs(AP) ? RP >= 0 ? 2 : 4 : AP >= 0 ? 1 : 3
        }(PP, JP), fP, fP, fP, XR("reactor", fP)),
        SP = qR(sP);
      let GP = !0;
      for (let lP = 0; lP < FR(sP) && GP; lP++) {
        if (lP === SP) continue;
        const PP = dR(sP, lP),
          JP = RP(PP);
        GP = !AP(PP) && (null === JP || !uv(JP))
      }
      return {
        box: sP,
        fits: GP
      }
    }
    const Jy = Al,
      Ry = "baf2Goal",
      Ay = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      fy = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      sy = .4;

    function Sy(PP, JP) {
      let [RP, AP, fP] = PP;
      const sP = (0, Bv.r)([RP - .02, AP - .02, fP - .02], [RP + 1.02, AP + 1.02, fP + 1.02], .07);
      return JP && (sP.push([
        [RP + .5, AP + 1 + .7, fP + .5],
        [.08, 1.4, .08]
      ]), sP.push([
        [RP + .5, AP + 1 + 1.4 + .2, fP + .5],
        [sy, sy, sy]
      ])), sP
    }

    function Gy(PP, JP) {
      let [RP, AP, fP] = JP;
      return PP.isBlockInLoadedChunk(RP, AP, fP) ? PP.blockIdToBlockName(PP.getBlockId(RP, AP, fP)) : null
    }
    let ly = null;
    const wy = new Set;
    let Iy = null;

    function gy(PP) {
      ly = PP;
      for (const JP of wy) JP(PP)
    }
    class jy {
      constructor(PP) {
        var JP;
        this.plans = PP, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (JP = PP => {
          var JP, RP;
          this.setGoal(null !== (JP = null === PP || void 0 === PP ? void 0 : PP.goal) && void 0 !== JP ? JP : null, null !== (RP = null === PP || void 0 === PP ? void 0 : PP.startsBattery) && void 0 !== RP && RP)
        }, Iy ??= [xf.m.subscribe("setDirectionArrow", (PP => {
          let {
            id: JP,
            position: RP,
            text: AP
          } = PP;
          JP === Ry && gy({
            goal: [Math.floor(RP[0]), Math.floor(RP[1]), Math.floor(RP[2])],
            startsBattery: JSON.stringify(null !== AP && void 0 !== AP ? AP : null).includes("arrowStartBattery")
          })
        })), xf.m.subscribe("clearDirectionArrow", (PP => {
          let {
            id: JP
          } = PP;
          null !== JP && JP !== Ry || gy(null)
        }))], wy.add(JP), JP(ly), () => {
          wy.delete(JP)
        })
      }
      onAfterRender(PP, JP) {
        const RP = performance.now();
        if (this.cues.length > 0) {
          const JP = .55 + .45 * Math.sin(RP / 1100 * Math.PI * 2);
          for (const RP of this.cues) PP.setGameMesh(RP, {
            visibility: JP
          })
        }
        if (RP - this.lastCheckMs < 150) return;
        this.lastCheckMs = RP;
        const AP = this.plans.all().filter((PP => {
            const [RP, AP, fP] = PP.box.ctrl;
            return (!PP.formed || null !== this.plans.layoutOf(PP.box.ctrl)) && (RP - JP[0]) ** 2 + (AP - JP[1]) ** 2 + (fP - JP[2]) ** 2 <= 2304
          })),
          fP = function(PP, JP) {
            const RP = Kv.d.hg,
              AP = new Map;
            for (const sP of JP) {
              const JP = dR(sP.box, 0),
                SP = dR(sP.box, FR(sP.box) - 1),
                GP = [Math.min(JP[0], SP[0]), Math.min(JP[1], SP[1]), Math.min(JP[2], SP[2])].map((PP => Math.floor(PP / RP))),
                lP = [Math.max(JP[0], SP[0]), Math.max(JP[1], SP[1]), Math.max(JP[2], SP[2])].map((PP => Math.floor(PP / RP)));
              for (let RP = GP[0]; RP <= lP[0]; RP++)
                for (let JP = GP[1]; JP <= lP[1]; JP++)
                  for (let sP = GP[2]; sP <= lP[2]; sP++) {
                    var fP;
                    AP.set(`${RP},${JP},${sP}`, null !== (fP = PP.getChunkVersion(RP, JP, sP)) && void 0 !== fP ? fP : -1)
                  }
            }
            return AP
          }(PP, AP);
        this.plans.getVersion() === this.storeVersion && (function(PP, JP) {
          if (PP.size !== JP.size) return !1;
          for (const [RP, AP] of PP)
            if (JP.get(RP) !== AP) return !1;
          return !0
        }(fP, this.chunkVersions) || RP - this.lastRescanMs < 600) || (this.lastRescanMs = RP, this.storeVersion = this.plans.getVersion(), this.chunkVersions = fP, this.redraw(PP, AP))
      }
      dispose(PP) {
        this.unwatch(), ly = null, this.clearMeshes(PP), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(PP, JP) {
        var RP;
        (null === PP || void 0 === PP ? void 0 : PP.join()) === (null === (RP = this.goal) || void 0 === RP ? void 0 : RP.join()) && JP === this.startsBattery || (this.goal = PP, this.startsBattery = JP, this.storeVersion = -1)
      }
      redraw(PP, JP) {
        const RP = JP => Gy(PP, JP),
          AP = new Map,
          fP = [],
          sP = this.plans.guideOn();
        for (const wP of JP) {
          const PP = sP && Cv(wP, this.plans.showsStarter(wP.box.ctrl), (PP => RP(dR(wP.box, PP)))),
            JP = "reactor" === wP.kind ? this.plans.layoutOf(wP.box.ctrl) : null,
            SP = sP && !wP.formed ? tv(wP, RP, this.goal) : -1;
          SP >= 0 && fP.push([dR(wP.box, SP), Ev(wP.box, SP)]);
          const GP = FR(wP.box);
          for (let fP = 0; fP < GP; fP++) {
            const GP = dR(wP.box, fP),
              lP = RP(GP),
              IP = null === lP ? null : Mv(wP, fP, lP, PP, sP, JP);
            if (null !== IP) {
              const PP = "wrong" !== IP && Vv(wP.box, fP, SP),
                JP = PP ? `${IP}Dim` : IP;
              let RP = AP.get(JP);
              RP || (RP = {
                draw: {
                  ghost: IP,
                  dim: PP
                },
                list: []
              }, AP.set(JP, RP)), RP.list.push(GP)
            }
          }
        }
        if (sP && this.startsBattery && this.goal) {
          const [PP, JP, fP] = this.goal, sP = [];
          for (const [AP, SP, GP] of Ay) {
            const lP = [PP + AP, JP + SP, fP + GP];
            "Air" === RP(lP) && sP.push(lP)
          }
          if (sP.length > 0) {
            var SP;
            const PP = null !== (SP = AP.get("cell")) && void 0 !== SP ? SP : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            PP.list.push(...sP), AP.set("cell", PP)
          }
        }
        const GP = [...AP.keys()].sort(),
          lP = [...GP.map((PP => `${PP}:${AP.get(PP).list.join(";")}`)), `cue:${fP.join(";")}`].join("|");
        if (lP !== this.shownKey) {
          this.shownKey = lP, this.clearMeshes(PP);
          for (const JP of GP) {
            const {
              draw: RP,
              list: fP
            } = AP.get(JP);
            this.meshes.push(this.build(PP, RP, fP))
          }
          for (const [JP, RP] of fP) this.cues.push((0, Bv.m)(PP, Sy(JP, RP), fy))
        }
      }
      build(PP, JP, RP) {
        let {
          ghost: AP,
          dim: fP
        } = JP;
        const {
          size: sP,
          colour: SP,
          alpha: GP
        } = Jy[AP], lP = RP[0], wP = [], IP = [];
        for (const [gP, jP, vP] of RP)(0, Bv.i)(wP, IP, [gP - lP[0] + .5, jP - lP[1] + .5, vP - lP[2] + .5], [sP, sP, sP]);
        return PP.createGameMesh({
          positions: wP,
          indices: IP
        }, {
          rgb: SP,
          alpha: GP * (fP ? .3 : 1)
        }, lP)
      }
      clearMeshes(PP) {
        for (const JP of [...this.meshes, ...this.cues]) PP.disposeGameMesh(JP);
        this.meshes = [], this.cues = []
      }
    }
    const vy = [.56, .83, 1],
      yy = [1, .3, .25];
    class zy {
      constructor(PP) {
        this.plans = PP, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(PP, JP, RP) {
        var AP;
        const fP = performance.now();
        if (fP - this.lastCheckMs < 150) return;
        this.lastCheckMs = fP;
        const sP = JP => Gy(PP, JP),
          SP = null === (AP = PP.hsP(JP)) || void 0 === AP ? void 0 : AP.name,
          GP = SP && "Reactor Frame" === ZR(SP) ? PP.getTargetedBlock() : null,
          lP = GP ? [GP.np[0], GP.np[1], GP.np[2]] : null,
          wP = null !== lP && "Air" === sP(lP) && lP.every(((PP, JP) => Math.abs(PP + .5 - RP[JP]) <= 8)) ? Py(lP, RP, sP, (PP => this.inPlan(PP))) : null,
          IP = wP ? `${wP.box.ctrl.join()}|${wP.box.rot}|${wP.fits}` : "";
        IP !== this.shownKey && this.show(PP, IP, wP)
      }
      dispose(PP) {
        this.clear(PP), this.shownKey = ""
      }
      inPlan(PP) {
        return this.plans.all().some((JP => KR(JP.box, PP) >= 0))
      }
      show(PP, JP, RP) {
        if (this.clear(PP), this.shownKey = JP, !RP) return;
        const {
          box: AP,
          fits: fP
        } = RP, sP = fP ? vy : yy, {
          lo: SP,
          hi: GP
        } = Il(AP);
        this.meshes.push((0, Bv.m)(PP, (0, Bv.r)(SP, GP, .05), {
          rgb: sP,
          alpha: 1
        }));
        const lP = [],
          wP = dR(AP, 0)[1];
        for (let IP = 0; IP < AP.w * AP.d; IP++) {
          const [PP, , JP] = dR(AP, IP);
          lP.push([
            [PP + .5, wP + .02 + .01, JP + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, Bv.m)(PP, lP, {
          rgb: sP,
          alpha: .25
        }))
      }
      clear(PP) {
        for (const JP of this.meshes) PP.disposeGameMesh(JP);
        this.meshes = []
      }
    }
    const py = "buildAFactory2Game:";

    function xy(PP, JP, RP) {
      const AP = PP => {
          const [RP, AP, fP] = PP.box.ctrl;
          return RP === JP[0] && AP === JP[1] && fP === JP[2]
        },
        fP = PP.find((PP => AP(PP) || KR(PP.box, JP) >= 0));
      if (!fP) return null;
      const sP = function(PP, JP, RP) {
        const {
          w: AP,
          h: fP,
          d: sP
        } = PP.box, SP = "reactor" === PP.kind ? `${py}rxTitle` : `${py}batTitle`;
        if (PP.formed) return {
          key: `${py}lookPlanFormed`,
          kindKey: SP,
          w: AP,
          h: fP,
          d: sP,
          count: 0
        };
        let GP = 0,
          lP = 0;
        for (let IP = 0; IP < FR(PP.box); IP++) {
          const JP = RP(dR(PP.box, IP)),
            AP = null === JP ? "ok" : UR(PP.kind, BR(PP.box, IP), JP);
          GP += "missing" === AP ? 1 : 0, lP += "wrong" === AP || "blocked" === AP ? 1 : 0
        }
        const wP = function(PP, JP, RP) {
          if (JP < 0 || null === RP) return;
          const AP = BR(PP.box, JP),
            fP = UR(PP.kind, AP, RP);
          return "blocked" === fP ? `${py}lookWhy_blocked` : "wrong" === fP ? "ctrl" === AP ? `${py}lookWhy_ctrl` : `${py}lookWhy_reactor_${AP}` : void 0
        }(PP, KR(PP.box, JP), RP([JP[0], JP[1], JP[2]]));
        if (GP > 0) return {
          key: `${py}lookPlanToBuild`,
          kindKey: SP,
          w: AP,
          h: fP,
          d: sP,
          count: GP,
          why: wP
        };
        if (lP > 0) return {
          key: `${py}lookPlanTakeOut`,
          kindKey: SP,
          w: AP,
          h: fP,
          d: sP,
          count: lP,
          why: wP
        };
        return {
          key: "reactor" === PP.kind ? `${py}lookPlanNoRods` : `${py}lookPlanDone`,
          kindKey: SP,
          w: AP,
          h: fP,
          d: sP,
          count: 0
        }
      }(fP, JP, RP);
      return "reactor" === fP.kind && AP(fP) ? {
        ...sP,
        ctrl: !0
      } : sP
    }

    function Ly(PP, JP) {
      return PP === JP || null !== PP && null !== JP && PP.key === JP.key && PP.kindKey === JP.kindKey && PP.w === JP.w && PP.h === JP.h && PP.d === JP.d && PP.count === JP.count && PP.why === JP.why && PP.ctrl === JP.ctrl
    }

    function Hy() {
      return performance.now()
    }
    class Zy {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hy;
        this.now = PP, this.sentAt = void 0, this.sentAt = PP()
      }
      answered() {
        return this.age() > Hf.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class ny {
      constructor() {
        this.echoes = []
      }
      add(PP) {
        this.echoes = this.echoes.filter((PP => !PP.answered())), this.echoes.push(PP)
      }
      answered() {
        var PP, JP;
        return null === (PP = null === (JP = this.echoes.at(-1)) || void 0 === JP ? void 0 : JP.answered()) || void 0 === PP || PP
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((PP => PP.answered()))
      }
      age() {
        var PP, JP;
        return null !== (PP = null === (JP = this.echoes.at(-1)) || void 0 === JP ? void 0 : JP.age()) && void 0 !== PP ? PP : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Dy {
      constructor(PP) {
        this.send = PP, this.value = null, this.sent = null, this.echoes = new ny, this.down = !1, this.timer = null
      }
      shown(PP) {
        return null === this.value ? PP : this.down || this.value !== this.sent ? this.value : PP === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), PP) : this.value
      }
      pendingFor(PP) {
        return null !== this.value && this.value === this.sent && PP !== this.value ? this.echoes.age() : null
      }
      assume(PP, JP) {
        this.disarm(), this.down = !1, this.value = PP, this.sent = PP, this.echoes.clear(), this.echoes.add(JP)
      }
      press() {
        this.down = !0
      }
      drag(PP) {
        this.value = PP, this.arm(this.down ? 1e3 : 400)
      }
      release() {
        this.down = !1, this.flush()
      }
      flush() {
        this.disarm(), null !== this.value && this.value !== this.sent && (this.sent = this.value, this.echoes.add(this.send(this.value)))
      }
      clear() {
        this.disarm(), this.value = null, this.sent = null, this.echoes.clear(), this.down = !1
      }
      arm(PP) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), PP)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Ty {
      constructor() {
        this.pending = new Map
      }
      set(PP, JP, RP) {
        var AP;
        const fP = null !== (AP = this.pending.get(PP)) && void 0 !== AP ? AP : {
          on: JP,
          echoes: new ny
        };
        fP.on = JP, fP.echoes.add(RP), this.pending.set(PP, fP)
      }
      shown(PP) {
        let JP = PP;
        for (const [RP, {
            on: AP,
            echoes: fP
          }] of this.pending) 0 !== (PP & RP) === AP && fP.agreeCounts() || fP.answered() ? this.pending.delete(RP) : JP = AP ? JP | RP : JP & ~RP;
        return JP
      }
      pendingMask() {
        let PP = 0;
        for (const JP of this.pending.keys()) PP |= JP;
        return PP
      }
      pendingFor(PP) {
        let JP = null;
        for (const [AP, {
            on: fP,
            echoes: sP
          }] of this.pending) {
          if (void 0 !== PP && 0 !== (PP & AP) === fP) continue;
          const SP = sP.age();
          var RP;
          if (null !== SP) JP = Math.max(null !== (RP = JP) && void 0 !== RP ? RP : 0, SP)
        }
        return JP
      }
      clear() {
        this.pending.clear()
      }
    }
    class hy {
      constructor() {
        this.dims = null, this.echoes = new ny, this.unmet = null
      }
      shown(PP) {
        var JP;
        return this.dims && (ay(this.dims, PP) && this.echoes.agreeCounts() || this.echoes.answered()) && (ay(this.dims, PP) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (JP = this.dims) && void 0 !== JP ? JP : PP
      }
      takeUnmet() {
        const PP = this.unmet;
        return this.unmet = null, PP
      }
      set(PP, JP) {
        this.dims = PP, this.echoes.add(JP)
      }
      pendingFor(PP) {
        return null === this.dims || PP && ay(this.dims, PP) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function ay(PP, JP) {
      return PP[0] === JP[0] && PP[1] === JP[1] && PP[2] === JP[2]
    }
    class Yy {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hy;
        this.now = PP, this.taps = new Map
      }
      tap(PP, JP, RP) {
        return !this.busy(PP) && (this.taps.set(PP, {
          at: this.now(),
          done: JP
        }), RP(), !0)
      }
      settle(PP) {
        for (const [JP, RP] of [...this.taps]) RP.done(PP) && this.taps.delete(JP)
      }
      busy(PP) {
        const JP = this.taps.get(PP);
        return !!JP && (!(this.now() - JP.at >= Hf.b) || (this.taps.delete(PP), !1))
      }
      busyIds() {
        const PP = new Set;
        for (const JP of [...this.taps.keys()]) this.busy(JP) && PP.add(JP);
        return PP
      }
      clear() {
        this.taps.clear()
      }
    }

    function iy() {
      return performance.now()
    }

    function Wy(PP) {
      const JP = PP.baf2RxNeed.map((PP => {
        let [JP, RP] = PP;
        return [JP, RP]
      }));
      return JSON.stringify([PP.baf2RxFormed, JP, PP.baf2RxBad, PP.baf2RxCells])
    }

    function my(PP, JP) {
      const RP = 0 !== (JP & XP),
        AP = 0 !== (PP.baf2RxFlags & XP);
      return !RP || AP || "running" !== PP.baf2RxState && "idle" !== PP.baf2RxState ? !RP && AP && "scram" === PP.baf2RxState && PP.baf2RxFuel > 0 ? "idle" : PP.baf2RxState : "scram"
    }

    function Oy(PP) {
      return JSON.stringify([PP.baf2BatFormed, PP.baf2BatNeed, PP.baf2BatBad])
    }

    function ry(PP) {
      return PP.join(",")
    }
    class Xy {
      constructor() {
        this.listeners = new Set
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      notify() {
        for (const PP of this.listeners) PP()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class oy {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(PP, JP) {
        this.lastAt = PP, this.lastUntil = PP + JP
      }
      answered(PP) {
        return this.lastAt >= PP || PP < this.lastUntil
      }
    }
    class Ny {
      constructor(PP, JP) {
        this.send = PP, this.now = JP, this.hold = new hy, this.picked = null, this.notTaken = null
      }
      shown(PP) {
        const JP = this.hold.shown(PP);
        if (this.hold.takeUnmet() && this.picked) {
          var RP;
          const {
            plans: JP,
            ctrl: AP,
            at: fP
          } = this.picked;
          this.picked = null, JP.unpredict(AP), null === (RP = this.notTaken) || void 0 === RP || RP.call(this, PP, fP)
        }
        return JP
      }
      pendingFor(PP) {
        return this.hold.pendingFor(PP)
      }
      pv(PP, JP, RP) {
        PP.predictSize(JP, RP), this.picked = {
          plans: PP,
          ctrl: JP,
          at: this.now()
        }, this.send(rP(JP, "plan", ...RP)), this.hold.set(RP, new Zy(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class cy {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iy;
        this.plans = PP, this.readInterior = JP, this.sendRequest = RP, this.now = AP, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new Ty, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Xy, this.redraw = null, this.size = new Ny(RP, AP), this.oneShots = new Yy(AP), this.throttle = new Dy((PP => this.sendEchoed("throttle", PP)))
      }
      set(PP) {
        !PP.baf2RxOpen && this.raw && ry(this.raw.baf2RxAt) === ry(PP.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(PP), this.lg(PP)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(PP) {
        this.size.notTaken = PP
      }
      resize(PP) {
        this.raw && (this.size.pv(this.plans, this.raw.baf2RxAt, PP), this.lg(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const PP = this.raw.baf2RxAt;
        this.plans.setStarter(PP, !this.plans.showsStarter(PP)), this.lg(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.lg(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.lg(this.raw)
      }
      send(PP) {
        if (this.raw) {
          for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
          this.sendRequest(rP(this.raw.baf2RxAt, PP, ...RP))
        }
      }
      tap(PP, JP) {
        this.raw && this.oneShots.tap(PP, function(PP, JP) {
          if ("start" === PP) return PP => 0 === (PP.baf2RxFlags & XP);
          if ("odConfirm" === PP) return PP => 0 !== (PP.baf2RxFlags & oP);
          const RP = Wy(JP);
          return PP => Wy(PP) !== RP
        }(PP, this.raw), JP) && ("start" === PP && (this.startedAt = this.now()), this.lg(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(XP, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(PP, JP) {
        if (!this.raw) return;
        const RP = PP === XP ? this.sendEchoed(JP ? "scram" : "start") : this.sendEchoed("od", JP ? 1 : 0);
        this.flags.set(PP, JP, RP), JP && PP === XP && this.throttle.assume(0, RP), this.lg(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(PP) {
        this.throttle.drag(PP), this.raw && this.lg(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.lg(this.raw)
      }
      subscribe(PP) {
        return this.listeners.subscribe(PP)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(PP) {
        for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
        return this.sendRequest(rP(this.raw.baf2RxAt, PP, ...RP)), new Zy(this.now)
      }
      lg(PP) {
        var JP;
        this.raw = PP;
        const RP = this.flags.shown(PP.baf2RxFlags),
          AP = {
            ...PP,
            baf2RxFlags: RP,
            baf2RxTarget: this.throttle.shown(PP.baf2RxTarget),
            baf2RxState: my(PP, RP)
          },
          fP = this.size.shown(AP.baf2RxDims),
          sP = this.throttle.pendingFor(),
          SP = [this.throttle.pendingFor(PP.baf2RxTarget), this.flags.pendingFor(PP.baf2RxFlags), this.size.pendingFor(PP.baf2RxDims)].some((PP => null !== PP)),
          GP = this.oneShots.busyIds(),
          lP = AP.baf2RxAt;
        let wP, IP, gP = null,
          jP = [Math.max(0, fP[0] - 2), Math.max(0, fP[1] - 2), Math.max(0, fP[2] - 2)];
        if (AP.baf2RxFormed) {
          const [PP, JP, RP] = AP.baf2RxDims;
          jP = [Math.max(0, PP - 2), Math.max(0, JP - 2), Math.max(0, RP - 2)], wP = Array.from(AP.baf2RxCells, Number), IP = `${jP.join(",")}:${AP.baf2RxCells}`
        } else {
          var vP;
          const PP = null === (vP = this.plans.planAt(lP)) || void 0 === vP ? void 0 : vP.box,
            JP = PP ? oR(PP, "reactor", ...fP) : rR(lP, 1, ...fP, XR("reactor", fP[0])),
            RP = this.readInterior(JP);
          gP = rG(jP, RP), wP = RP, IP = `${jP.join(",")}:${RP.join("")}`
        }(null === (JP = this.looksOf) || void 0 === JP ? void 0 : JP.key) !== IP && (this.looksOf = {
          key: IP,
          looks: kG(jP, wP)
        }), this.view = {
          status: AP,
          dims: fP,
          plan: gP,
          inner: jP,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(lP),
          odConfirmed: this.odConfirmed || 0 !== (AP.baf2RxFlags & eP),
          guide: this.plans.guideOn(),
          throttlePending: null !== sP,
          pendingFlags: this.flags.pendingMask(),
          busy: GP,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (SP || GP.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.lg(this.raw)
        }), 250))
      }
    }
    class Fy {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iy;
        this.plans = PP, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Xy, this.redraw = null, this.size = new Ny(JP, RP), this.oneShots = new Yy(RP)
      }
      set(PP) {
        !PP.baf2BatOpen && this.view && ry(this.view.status.baf2BatAt) === ry(PP.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(PP), this.lg(PP)
      }
      tap(PP, JP) {
        if (!this.view) return;
        const RP = Oy(this.view.status);
        this.oneShots.tap(PP, (PP => Oy(PP) !== RP), JP) && this.lg(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(PP) {
        this.size.notTaken = PP
      }
      resize(PP) {
        this.view && (this.size.pv(this.plans, this.view.status.baf2BatAt, PP), this.lg(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.lg(this.view.status)
      }
      subscribe(PP) {
        return this.listeners.subscribe(PP)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      lg(PP) {
        const JP = this.size.shown(PP.baf2BatDims),
          RP = this.oneShots.busyIds();
        this.view = {
          status: PP,
          dims: JP,
          capacity: uG(JP, PP.baf2BatDims) ? PP.baf2BatCapacity : dG(...JP),
          guide: this.plans.guideOn(),
          busy: RP
        }, this.listeners.notify(), RP.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.lg(this.view.status)
        }), 250))
      }
    }
    const ky = "buildAFactory2Game:";

    function qy() {
      var PP;
      const JP = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!JP) return null;
      const RP = JP.querySelector(".ExitButton");
      return function(PP, JP) {
        const RP = JP ? JP.left - 8 : PP.right;
        return {
          left: PP.left,
          top: PP.top,
          width: Math.max(0, RP - PP.left),
          height: PP.height
        }
      }(JP.getBoundingClientRect(), null !== (PP = null === RP || void 0 === RP ? void 0 : RP.getBoundingClientRect()) && void 0 !== PP ? PP : null)
    }
    const ey = (0, AP.memo)((function(PP) {
      let {
        store: JP
      } = PP;
      const {
        t: RP
      } = (0, gf.A)(), [fP, sP] = (0, AP.useState)((() => JP.get())), [SP, GP] = (0, AP.useState)((() => performance.now()));
      (0, AP.useEffect)((() => (sP(JP.get()), JP.subscribe((() => {
        sP(JP.get()), GP(performance.now())
      })))), [JP]);
      const {
        alarm: lP,
        boomAt: wP
      } = fP, IP = null !== lP && null !== lP.secs, [gP, jP] = (0, AP.useState)(null);
      (0, AP.useEffect)((() => {
        if (!IP) return;
        jP(qy());
        const PP = setInterval((() => {
          GP(performance.now()), jP(qy())
        }), 250);
        return () => {
          clearInterval(PP)
        }
      }), [IP]);
      const [vP, yP] = (0, AP.useState)(!1);
      return (0, AP.useEffect)((() => {
        if (wP === -1 / 0) return;
        yP(!0);
        const PP = setTimeout((() => {
          yP(!1)
        }), 1300);
        return () => {
          clearTimeout(PP)
        }
      }), [wP]), (0, ls.jsxs)(ls.Fragment, {
        children: [null !== lP && (0, ls.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: RP(lP.hot ? `${ky}rxAlarmSiren` : `${ky}rxAlarmDamaged`, {
            amount: String(lP.damage)
          })
        }), null !== lP && null !== lP.secs && (0, ls.jsx)("div", {
          className: gP ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== gP && void 0 !== gP ? gP : void 0,
          "aria-live": "assertive",
          children: RP(`${ky}rxAlarmCountdown`, {
            amount: String((zP = lP.secs, pP = SP - lP.receivedAt, Math.max(1, Math.ceil(zP - pP / 1e3))))
          })
        }), vP && (0, ls.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var zP, pP
    }));
    class dy {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Up(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const RP = PP.baf2RxAlarmAt.join(",");
        let AP = this.snapshot.boomAt;
        if (PP.baf2RxAlarmBoom) this.byReactor.delete(RP), AP = JP;
        else if (PP.baf2RxAlarmDamage <= 0) this.byReactor.delete(RP);
        else {
          var fP;
          this.byReactor.set(RP, {
            damage: PP.baf2RxAlarmDamage,
            secs: null !== (fP = PP.baf2RxAlarmSecs) && void 0 !== fP ? fP : null,
            hot: !0 === PP.baf2RxAlarmHot,
            receivedAt: JP
          })
        }
        this.lg(AP)
      }
      retain(PP) {
        let JP = !1;
        for (const RP of [...this.byReactor.keys()]) PP.has(RP) || (this.byReactor.delete(RP), JP = !0);
        JP && this.lg(this.snapshot.boomAt)
      }
      has(PP) {
        return this.byReactor.has(PP)
      }
      get() {
        return this.snapshot
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      lg(PP) {
        let JP = null;
        for (const RP of this.byReactor.values())(!JP || RP.damage > JP.damage) && (JP = RP);
        this.snapshot = {
          alarm: JP,
          boomAt: PP
        };
        for (const RP of this.listeners) RP()
      }
    }
    const Ky = {
      formed: {
        colour: [1, 1, .85],
        ms: 1200,
        thick: .18
      },
      on: {
        colour: [.45, 1, .35],
        ms: 900,
        thick: .14
      }
    };

    function By(PP) {
      return [PP[0], PP[1], PP[2]]
    }

    function Qy(PP) {
      return `${PP[0]},${PP[1]},${PP[2]}`
    }
    class Cy {
      constructor(PP) {
        if (this.plans = PP, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var PP;
            return {
              active: this.glows.flatMap((PP => {
                let {
                  record: JP
                } = PP;
                return JP ? [JP] : []
              })),
              log: [...null !== (PP = this.devLog) && void 0 !== PP ? PP : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var PP;
        return null !== (PP = this.devLog) && void 0 !== PP ? PP : []
      }
      check(PP, JP, RP) {
        const AP = new Set(JP.map((PP => Qy(PP.box.ctrl))));
        for (const SP of function(PP, JP) {
            const RP = [],
              AP = new Map(PP);
            PP.clear();
            for (const fP of JP) {
              const JP = qv(fP.box.ctrl),
                sP = fP.formed ? fP.level : 0;
              PP.set(JP, sP), sP > 0 && 0 === AP.get(JP) && RP.push(fP)
            }
            return RP
          }(this.levels, this.plans.all())) AP.has(Qy(SP.box.ctrl)) && this.show(PP, SP, "on", RP);
        const fP = this.plans.lastFormed();
        if (null === fP || fP.receivedAt <= this.flashedAt) return null;
        this.flashedAt = fP.receivedAt;
        const sP = function(PP, JP) {
          var RP;
          const AP = qv(PP);
          return null !== (RP = JP.find((PP => qv(PP.box.ctrl) === AP))) && void 0 !== RP ? RP : null
        }(fP.ctrl, JP);
        return sP && this.show(PP, sP, "formed", RP), sP
      }
      fade(PP, JP) {
        0 !== this.glows.length && (this.glows = this.glows.filter((RP => {
          let {
            mesh: AP,
            glow: fP,
            startMs: sP,
            record: SP
          } = RP;
          const GP = (JP - sP) / Ky[fP].ms;
          return GP >= 1 ? (PP.disposeGameMesh(AP), SP && (SP.endMs = JP), !1) : (PP.setGameMesh(AP, {
            visibility: "formed" === fP ? 1 - GP : Math.sin(Math.PI * GP)
          }), !0)
        })))
      }
      dispose(PP) {
        for (const {
            mesh: RP
          }
          of this.glows) PP.disposeGameMesh(RP);
        this.glows = [], this.levels.clear();
        const JP = "undefined" !== typeof window ? window : null;
        (null === JP || void 0 === JP ? void 0 : JP.baf2Glows) === this.devAccessor && delete JP.baf2Glows
      }
      show(PP, JP, RP, AP) {
        const {
          lo: fP,
          hi: sP
        } = Il(JP.box);
        let SP = null;
        this.devLog && (SP = {
          glow: RP,
          ctrl: By(JP.box.ctrl),
          lo: By(fP),
          hi: By(sP),
          startMs: AP,
          endMs: null
        }, this.devLog.push(SP), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(PP, RP, (0, Bv.r)(fP, sP, Ky[RP].thick)),
          glow: RP,
          startMs: AP,
          record: SP
        })
      }
      build(PP, JP, RP) {
        const AP = (0, Bv.m)(PP, RP, {
          rgb: Ky[JP].colour,
          alpha: 1
        });
        return PP.setGameMesh(AP, {
          visibility: 0
        }), AP
      }
    }
    const My = 1 / .6,
      Uy = {
        colours: [
          [150, 150, 156],
          [104, 104, 110]
        ],
        alpha: .55,
        size: [.16, .3],
        life: [1.2, 2],
        power: [.3, .6],
        lift: .15,
        spread: .15,
        count: 1,
        blendMode: vG.g.Standard,
        soft: !0
      },
      ty = {
        ...Uy,
        size: [.25, .4],
        count: 2
      };

    function by(PP) {
      return {
        colours: [PP, PP],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: vG.g.Add,
        soft: !1
      }
    }
    const Vy = by([150, 225, 255]),
      Ey = by([185, 145, 255]),
      uy = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Pz(PP) {
      const JP = TJ[PP];
      return null === JP.fuelSlot || UJ(JP) ? uy.includes(PP) ? Ey : Vy : Uy
    }
    const Jz = {
        kind: "smokePuff"
      },
      Rz = [.2, .025, .2];

    function Az(PP, JP) {
      const [
        [RP, AP, fP],
        [sP, SP, GP]
      ] = PP.colours;
      return {
        texture: PP.soft ? Jz : "square_particle",
        capacity: JP,
        minLifeTime: PP.life[0] / My,
        maxLifeTime: PP.life[1] / My,
        minEmitPower: PP.power[0] * My,
        maxEmitPower: PP.power[1] * My,
        minSize: PP.size[0],
        maxSize: PP.size[1],
        emitRate: 0,
        gravity: [0, PP.lift * My * My, 0],
        dir1: [-PP.spread, 1, -PP.spread],
        dir2: [PP.spread, 1, PP.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [RP, AP, fP, PP.alpha],
          maxColor: [sP, SP, GP, PP.alpha]
        }, {
          timeFraction: 1,
          minColor: [RP, AP, fP, 0],
          maxColor: [sP, SP, GP, 0]
        }],
        blendMode: PP.blendMode
      }
    }
    class fz {
      constructor(PP) {
        this.fixed = PP, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(PP, JP, RP) {
        var AP;
        if (RP === this.lastFrame) return !1;
        this.lastFrame = RP;
        const fP = this.at;
        fP[0] = JP[0] + .5, fP[1] = JP[1] + 1.025, fP[2] = JP[2] + .5;
        const sP = null !== (AP = this.fixed) && void 0 !== AP ? AP : GP() ? ty : Uy;
        let SP = this.particles.get(sP);
        return SP || (SP = PP.createParticles(function(PP) {
          return Az(PP, Math.ceil(12 * PP.count * PP.life[1]) + PP.count)
        }(sP), {
          pos: fP,
          half: Rz
        }), this.particles.set(sP, SP)), SP.moveTo(fP), SP.emit(sP.count), !0
      }
      dispose() {
        for (const PP of this.particles.values()) PP.stop();
        this.particles.clear()
      }
    }
    class sz {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(PP) {
        this.indexed = !0;
        for (const JP of xJ) {
          const RP = Pz(JP);
          for (let AP = 1; AP <= 4; AP++) {
            const fP = PP.blockNameToBlockId(`${JP}|meta|rot${AP}|Running`, !0);
            if (null === fP) continue;
            let sP = this.pufferIndexByStyle.get(RP);
            void 0 === sP && (sP = this.pufferList.push(new fz(RP === Uy ? null : RP)) - 1, this.pufferIndexByStyle.set(RP, sP)), this.pufferIndexById[fP] = sP + 1
          }
        }
      }
      onAfterRender(PP, JP) {
        this.indexed || this.index(PP);
        const RP = performance.now(),
          AP = 0 === this.lastMs ? 0 : Math.min(RP - this.lastMs, 250) / 1e3;
        this.lastMs = RP, this.frame++, PP.particlesEnabled() ? (this.scan(PP, JP), this.puff(PP, AP)) : this.sources = []
      }
      dispose() {
        for (const PP of this.pufferList) PP.dispose();
        this.sources = [], this.found = []
      }
      scan(PP, JP) {
        0 === this.scanRow && (this.origin = [Math.floor(JP[0]) - 12, Math.floor(JP[1]) - 6, Math.floor(JP[2]) - 12]);
        const RP = Math.min(this.scanRow + 16, 325),
          [AP, fP, sP] = this.origin,
          SP = this.hits;
        SP.length = 0;
        for (let GP = this.scanRow; GP < RP; GP++) {
          const JP = AP + GP % 25,
            RP = fP + Math.floor(GP / 25);
          PP.scanBlocks(JP, RP, sP, JP + 1, RP + 1, sP + 25, this.pufferIndexById, SP)
        }
        for (let GP = 0; GP < SP.length; GP += 4) {
          const PP = SP[GP + 3];
          this.found.push({
            pos: [SP[GP], SP[GP + 1], SP[GP + 2]],
            lG: PP,
            puffer: this.pufferList[this.pufferIndexById[PP] - 1]
          })
        }
        this.scanRow = RP, 325 === RP && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(PP, JP) {
        const RP = this.sources.length;
        if (0 !== RP) {
          this.budget = Math.min(this.budget + Math.min(RP / 1.2, 12) * JP, 2);
          for (let JP = 0; JP < RP && this.budget >= 1; JP++) {
            const JP = this.sources[this.cursor % RP];
            this.cursor = (this.cursor + 1) % RP, PP.getBlockId(JP.pos[0], JP.pos[1], JP.pos[2]) === JP.lG && (JP.puffer.puff(PP, JP.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Sz = {
        ...by([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Gz = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function lz(PP) {
      return 0 === PP.spots.length ? 0 : Math.min(1 * PP.level, 4)
    }

    function wz(PP) {
      return 0 === PP.glass.length ? 0 : Math.min(.75 * PP.level, 3)
    }

    function Iz(PP) {
      return `${PP.ctrl.join(",")}:${PP.rot}:${PP.cu},${PP.cv}:${PP.w},${PP.h},${PP.d}`
    }

    function gz(PP, JP) {
      const RP = JP.w - 2,
        AP = JP.h - 2,
        fP = JP.d - 2,
        sP = [];
      for (let SP = 0; SP < RP * AP * fP; SP++) {
        const GP = SP % RP,
          lP = Math.floor(SP / RP) % fP,
          wP = Math.floor(SP / (RP * fP));
        if (GP > 0 && GP < RP - 1 && lP > 0 && lP < fP - 1 && wP > 0 && wP < AP - 1) continue;
        const IP = dR(JP, CR(JP, SP)),
          gP = Gy(PP, IP);
        if (null !== gP && "Fuel Rod" === ZR(gP))
          for (const JP of Gz) {
            const RP = [IP[0] + JP[0], IP[1] + JP[1], IP[2] + JP[2]];
            vz(PP, RP) && sP.push(yz(RP, JP))
          }
      }
      return sP
    }

    function jz(PP, JP) {
      const {
        lo: RP,
        hi: AP
      } = Il(JP), fP = [];
      for (let sP = RP[0]; sP < AP[0]; sP++)
        for (let JP = RP[1]; JP < AP[1]; JP++) {
          const SP = sP === RP[0] || sP === AP[0] - 1 || JP === RP[1] || JP === AP[1] - 1 ? 1 : Math.max(1, AP[2] - 1 - RP[2]);
          for (let GP = RP[2]; GP < AP[2]; GP += SP) {
            const SP = [sP, JP, GP];
            if (!vz(PP, SP)) continue;
            const lP = sP === RP[0] ? Gz[1] : sP === AP[0] - 1 ? Gz[0] : GP === RP[2] ? Gz[5] : GP === AP[2] - 1 ? Gz[4] : JP === RP[1] ? Gz[3] : Gz[2];
            fP.push(yz(SP, lP))
          }
        }
      return fP
    }

    function vz(PP, JP) {
      const RP = Gy(PP, JP);
      return null !== RP && "Reactor Glass" === ZR(RP)
    }

    function yz(PP, JP) {
      return [
        [PP[0] + .5 + .55 * JP[0], PP[1] + .5 + .55 * JP[1], PP[2] + .5 + .55 * JP[2]],
        [0 === JP[0] ? .4 : .02, 0 === JP[1] ? .4 : .02, 0 === JP[2] ? .4 : .02]
      ]
    }
    class zz {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(PP, JP, RP, AP) {
        const fP = [],
          sP = new Set;
        for (const wP of JP) {
          var SP, GP, lP;
          const {
            box: JP
          } = wP;
          if ("reactor" !== wP.kind || wP.level <= 0 || (JP.ctrl[0] - RP[0]) ** 2 + (JP.ctrl[1] - RP[1]) ** 2 + (JP.ctrl[2] - RP[2]) ** 2 > 576) continue;
          const IP = Iz(JP);
          sP.add(IP);
          let gP = this.spots.get(IP);
          if ((!gP || AP - gP.at > 3e3) && (gP = {
              at: AP,
              spots: gz(PP, JP),
              glass: jz(PP, JP)
            }, this.spots.set(IP, gP)), 0 === gP.spots.length && 0 === gP.glass.length) continue;
          const jP = this.sparking.find((PP => PP.key === IP));
          fP.push({
            key: IP,
            level: wP.level,
            spots: gP.spots,
            glass: gP.glass,
            budget: null !== (SP = null === jP || void 0 === jP ? void 0 : jP.budget) && void 0 !== SP ? SP : 0,
            cursor: null !== (GP = null === jP || void 0 === jP ? void 0 : jP.cursor) && void 0 !== GP ? GP : 0,
            glassBudget: null !== (lP = null === jP || void 0 === jP ? void 0 : jP.glassBudget) && void 0 !== lP ? lP : 0
          })
        }
        for (const wP of this.spots.keys()) sP.has(wP) || this.spots.delete(wP);
        this.sparking = fP
      }
      emit(PP, JP, RP) {
        var AP;
        if (0 === this.sparking.length || !PP.particlesEnabled() || RP === this.lastFrame) return;
        this.lastFrame = RP;
        let fP = 0,
          sP = 0;
        for (const yP of this.sparking) fP += lz(yP), sP += wz(yP);
        const SP = fP > 8 ? 8 / fP : 1,
          GP = sP > 6 ? 6 / sP : 1;
        let lP, wP = null,
          IP = null;
        for (const yP of this.sparking) yP.budget = Math.min(yP.budget + lz(yP) * SP * JP, 2), yP.budget >= 1 && (!wP || yP.budget > wP.budget) && (wP = yP), yP.glassBudget = Math.min(yP.glassBudget + wz(yP) * GP * JP, 2), yP.glassBudget >= 1 && (!IP || yP.glassBudget > IP.glassBudget) && (IP = yP);
        if (wP) wP.budget--, lP = wP.spots[wP.cursor++ % wP.spots.length];
        else {
          if (!IP) return;
          IP.glassBudget--, lP = IP.glass[Math.floor(Math.random() * IP.glass.length)]
        }
        const [gP, jP] = lP, vP = null !== (AP = this.emitter) && void 0 !== AP ? AP : this.create(PP, gP, jP);
        vP.moveTo(gP, jP), vP.emit(Sz.count)
      }
      dispose() {
        var PP;
        null === (PP = this.emitter) || void 0 === PP || PP.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(PP, JP, RP) {
        const AP = Math.ceil(14 * Sz.count * Sz.life[1]) + Sz.count;
        return this.emitter = PP.createParticles(Az(Sz, AP), {
          pos: JP,
          half: RP
        }), this.emitter
      }
    }
    const pz = [2, 3.2],
      xz = 1 / 3,
      Lz = 1 / .6,
      Hz = {
        texture: Jz,
        capacity: Math.ceil(18 * pz[1]) + 4,
        minLifeTime: pz[0] / Lz,
        maxLifeTime: pz[1] / Lz,
        minEmitPower: 1,
        maxEmitPower: 1.8333333333333335,
        minSize: .5,
        maxSize: .9,
        emitRate: 0,
        gravity: [0, .6944444444444445, 0],
        dir1: [-.2, 1, -.2],
        dir2: [.2, 1, .2],
        colorGradients: [{
          timeFraction: 0,
          minColor: [235, 245, 240, .55],
          maxColor: [215, 232, 226, .5]
        }, {
          timeFraction: 1,
          minColor: [235, 245, 240, 0],
          maxColor: [215, 232, 226, 0]
        }],
        blendMode: vG.g.Standard
      };
    class Zz {
      constructor(PP) {
        this.plans = PP, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new zz, this.frame = 0, this.outline = new Cy(PP)
      }
      onAfterRender(PP, JP, RP) {
        const AP = performance.now(),
          fP = 0 === this.lastMs ? 0 : Math.min(AP - this.lastMs, 250) / 1e3;
        if (this.lastMs = AP, this.outline.fade(PP, AP), this.puff(PP, fP, RP), this.sparks.emit(PP, fP, this.frame++), AP - this.lastCheckMs < 150) return;
        this.lastCheckMs = AP;
        const sP = this.plans.all().filter((PP => PP.formed && nz(PP.box.ctrl, RP) <= 4096));
        this.plumes = sP.filter((PP => "reactor" === PP.kind && PP.level > 0)).map((PP => ({
          box: PP.box,
          level: PP.level
        }))), this.updateHums(PP, JP, sP, RP), this.sparks.update(PP, sP, RP, AP), this.chimeFormed(PP, JP, sP, AP)
      }
      dispose(PP) {
        var JP;
        this.outline.dispose(PP), null === (JP = this.steam) || void 0 === JP || JP.dispose(), this.steam = null, this.sparks.dispose();
        for (const RP of this.hums.values()) RP.stop();
        this.hums.clear()
      }
      chimeFormed(PP, JP, RP, AP) {
        const fP = this.outline.check(PP, RP, AP);
        fP && PP.playSound(JP, "exp_levelup", .6, 1, {
          aJ: [fP.box.ctrl[0] + .5, fP.box.ctrl[1], fP.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(PP, JP, RP) {
        const AP = this.plumes;
        if (0 === AP.length || !PP.particlesEnabled()) return void(this.plumeBudget = 0);
        const fP = AP.reduce(((PP, JP) => PP + 3 * JP.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + fP * JP, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let sP = this.plumeCursor % (fP / 3);
        this.plumeCursor++;
        let SP = AP[0];
        for (const gP of AP) {
          if (sP < gP.level) {
            SP = gP;
            break
          }
          sP -= gP.level
        }
        const {
          lo: GP,
          hi: lP
        } = Il(SP.box);
        if (function(PP, JP, RP) {
            const AP = Math.max(PP[0] - RP[0], 0, RP[0] - JP[0]),
              fP = Math.max(PP[2] - RP[2], 0, RP[2] - JP[2]);
            return Math.hypot(AP, RP[1] - JP[1], fP)
          }(GP, lP, RP) < 6 && Math.random() > xz) return;
        const wP = [(GP[0] + lP[0]) / 2, lP[1] + .05, (GP[2] + lP[2]) / 2],
          IP = [(lP[0] - GP[0]) / 2 - .5, .05, (lP[2] - GP[2]) / 2 - .5];
        this.steam ??= PP.createParticles(Hz, {
          pos: wP,
          half: IP
        }), this.steam.moveTo(wP, IP), this.steam.emit(1)
      }
      updateHums(PP, JP, RP, AP) {
        const fP = new Map;
        for (const SP of RP) "reactor" === SP.kind && SP.level > 0 && nz(SP.box.ctrl, AP) <= 576 && fP.set(`${sP=SP.box.ctrl,`${sP[0]},${sP[1]},${sP[2]}`}:${SP.level}`, SP);
        var sP;
        for (const [SP, GP] of this.hums) fP.has(SP) || (GP.stop(), this.hums.delete(SP));
        for (const [SP, GP] of fP) {
          if (this.hums.has(SP)) continue;
          const {
            lo: RP,
            hi: AP
          } = Il(GP.box), fP = [(RP[0] + AP[0]) / 2, RP[1], (RP[2] + AP[2]) / 2], sP = PP.playSound(JP, "rocketEngineLoop", .08 + .06 * GP.level, .55, {
            aJ: fP,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          sP && this.hums.set(SP, sP)
        }
      }
    }

    function nz(PP, JP) {
      return (PP[0] - JP[0]) ** 2 + (PP[1] - JP[1]) ** 2 + (PP[2] - JP[2]) ** 2
    }
    class Dz {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Up(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const AP = [PP.baf2BombAt[0], PP.baf2BombAt[1], PP.baf2BombAt[2]],
          fP = PP.baf2BombR;
        if (PP.baf2BombBoom) {
          const PP = Math.hypot(JP[0] - AP[0], JP[1] - AP[1], JP[2] - AP[2]);
          this.lg({
            fuse: null,
            blast: {
              at: AP,
              r: fP,
              receivedAt: RP,
              distance: PP,
              flash: PP <= 3 * fP
            }
          })
        } else this.lg({
          ...this.snapshot,
          fuse: PP.baf2BombMs > 0 ? {
            at: AP,
            r: fP,
            endsAt: RP + PP.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      lg(PP) {
        this.snapshot = PP;
        for (const JP of this.listeners) JP()
      }
    }
    const Tz = (0, AP.memo)((function(PP) {
      var JP;
      let {
        store: RP
      } = PP;
      const {
        t: fP
      } = (0, gf.A)(), [sP, SP] = (0, AP.useState)((() => RP.get())), [GP, lP] = (0, AP.useState)((() => performance.now()));
      (0, AP.useEffect)((() => (SP(RP.get()), RP.subscribe((() => {
        SP(RP.get()), lP(performance.now())
      })))), [RP]);
      const {
        fuse: wP,
        blast: IP
      } = sP;
      (0, AP.useEffect)((() => {
        if (!wP) return;
        const PP = setInterval((() => {
          lP(performance.now())
        }), 250);
        return () => {
          clearInterval(PP)
        }
      }), [wP]);
      const [gP, jP] = (0, AP.useState)(!1);
      (0, AP.useEffect)((() => {
        if (null === IP || void 0 === IP || !IP.flash) return;
        jP(!0);
        const PP = setTimeout((() => {
          jP(!1)
        }), 2500);
        return () => {
          clearTimeout(PP)
        }
      }), [IP]);
      const vP = wP ? function(PP, JP) {
        return PP.endsAt <= JP ? 0 : Math.ceil((PP.endsAt - JP) / 1e3)
      }(wP, GP) : 0;
      return (0, ls.jsxs)(ls.Fragment, {
        children: [vP > 0 && (0, ls.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: fP("buildAFactory2Game:bombCountdown", {
            amount: String(vP),
            radius: String(null !== (JP = null === wP || void 0 === wP ? void 0 : wP.r) && void 0 !== JP ? JP : 0)
          })
        }), gP && (0, ls.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function hz(PP) {
      const JP = Math.min(4, Math.max(1, PP / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * PP / 4)),
        capSpread: Math.min(5 * PP / 8, 24 * JP),
        capThick: 6 * JP,
        stemHalfWidth: 3 * JP,
        puffScale: JP
      }
    }
    class az {
      constructor() {
        this.held = !1
      }
      hold(PP) {
        PP.getCameraFar() < 1e3 && (PP.setCameraFar(1e3), this.held = !0)
      }
      release(PP) {
        this.held && (this.held = !1, PP.setCameraFar(null))
      }
    }
    const Yz = 1 / .6,
      iz = [.2, .1, .2],
      Wz = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      mz = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: vG.g.Standard,
        from: [
          [255, 170, 60, .95],
          [255, 120, 40, .9]
        ],
        to: [
          [90, 85, 80, 0],
          [70, 66, 62, 0]
        ],
        gravity: 0
      },
      Oz = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: vG.g.Standard,
        from: [
          [255, 190, 110, .9],
          [200, 150, 110, .85]
        ],
        to: [
          [80, 76, 72, 0],
          [60, 58, 56, 0]
        ],
        gravity: .08
      },
      rz = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: vG.g.Standard,
        from: [
          [220, 200, 160, .85],
          [200, 180, 140, .8]
        ],
        to: [
          [170, 150, 120, 0],
          [150, 130, 110, 0]
        ],
        gravity: 0
      },
      Xz = {
        texture: Jz,
        capacity: Math.ceil(120) + 4,
        minLifeTime: 1.62,
        maxLifeTime: 1.7999999999999998,
        minEmitPower: 33.333333333333336,
        maxEmitPower: 33.333333333333336,
        minSize: .6,
        maxSize: 1,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [140, 255, 100, .95],
          maxColor: [90, 255, 120, .9]
        }, {
          timeFraction: 1,
          minColor: [60, 200, 80, 0],
          maxColor: [40, 160, 60, 0]
        }],
        blendMode: vG.g.Add
      };
    class oz {
      constructor(PP) {
        this.store = PP, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new az, this.timers = []
      }
      onAfterRender(PP, JP) {
        const RP = performance.now(),
          AP = 0 === this.lastMs ? 0 : Math.min(RP - this.lastMs, 250) / 1e3;
        this.lastMs = RP;
        const {
          fuse: fP,
          blast: sP
        } = this.store.get();
        null !== sP && sP !== this.shownBlast && (this.shownBlast = sP, this.startBlast(PP, JP, sP, RP));
        const SP = PP.particlesEnabled();
        null !== fP && fP.endsAt > RP && SP ? this.emitBeacon(PP, fP, AP, RP) : this.beaconBudget = 0, null !== this.cloud && (RP - this.cloud.startMs > 33e3 ? this.disposeCloud(PP) : (this.far.hold(PP), SP && this.emitCloud(PP, AP, RP)))
      }
      dispose(PP) {
        var JP;
        null === (JP = this.beacon) || void 0 === JP || JP.dispose(), this.beacon = null, this.disposeCloud(PP);
        for (const RP of this.timers) clearTimeout(RP);
        this.timers.length = 0
      }
      emitBeacon(PP, JP, RP, AP) {
        const fP = JP.endsAt - AP < 5e3 ? 350 : 1e3,
          sP = .5 + .5 * Math.sin(2 * Math.PI * AP / fP);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * sP * RP, 4), this.beaconBudget < 1) return;
        const SP = Math.floor(this.beaconBudget);
        this.beaconBudget -= SP;
        const [GP, lP, wP] = JP.at, IP = [GP + .5, lP + 1.1, wP + .5];
        this.beacon ??= PP.createParticles(Xz, {
          pos: IP,
          half: iz
        }), this.beacon.moveTo(IP), this.beacon.emit(SP)
      }
      startBlast(PP, JP, RP, AP) {
        var fP;
        null === (fP = this.beacon) || void 0 === fP || fP.dispose(), this.beacon = null, this.disposeCloud(PP);
        const sP = (0, gG.isMobile)() ? .5 : 1;
        this.streams = [mz, Oz, rz].map((PP => {
          const JP = Math.round(PP.count * sP);
          return {
            spec: PP,
            particles: null,
            rate: JP / ((PP.toMs - PP.fromMs) / 1e3),
            budget: 0,
            left: JP
          }
        })), this.cloud = {
          blast: RP,
          startMs: AP
        };
        const SP = Math.max(.25, 1 - RP.distance / (6 * RP.r)),
          GP = RP.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [RP, AP, fP] of Wz) cz(PP, JP, RP, SP * AP, fP)
        }), GP))
      }
      emitCloud(PP, JP, RP) {
        const {
          blast: AP,
          startMs: fP
        } = this.cloud, sP = RP - fP, [SP, GP, lP] = AP.at, wP = hz(AP.r);
        for (const IP of this.streams) {
          const {
            spec: RP
          } = IP;
          if (IP.left <= 0 || sP < RP.fromMs) continue;
          IP.budget += IP.rate * JP;
          const fP = Math.min(Math.floor(IP.budget), IP.left);
          if (fP < 1) continue;
          IP.budget -= fP, IP.left -= fP;
          const gP = IP.particles ??= this.createStream(PP, RP, AP);
          if (RP === mz) {
            const PP = wP.stemHalfWidth;
            gP.moveTo([SP, GP + 1, lP], [PP, 1, PP])
          } else if (RP === Oz) {
            const PP = wP.capSpread * Math.min(1, (sP - RP.fromMs) / 3e3),
              JP = Math.sqrt(Math.random()),
              AP = 2 * Math.random() * Math.PI,
              fP = Math.cos(AP) * JP,
              IP = Math.sin(AP) * JP,
              jP = SP + fP * PP,
              vP = lP + IP * PP,
              yP = wP.capThick,
              zP = GP + wP.capHeight + yP * (1 - JP * JP) * 2;
            gP.setDirections([.7 * fP, .05, .7 * IP], [fP, .2, IP]), gP.moveTo([jP, zP, vP], [yP, yP, yP])
          } else {
            this.ringAngle += 2.39996;
            const PP = Math.cos(this.ringAngle),
              JP = Math.sin(this.ringAngle);
            gP.setDirections([PP, .05, JP], [PP, .1, JP]), gP.moveTo([SP + 2 * PP, GP + .5, lP + 2 * JP], [0, .5, 0])
          }
          gP.emit(fP)
        }
      }
      createStream(PP, JP, RP) {
        const {
          r: AP
        } = RP, fP = Math.max(JP.life[0], AP / 25), sP = JP === rz ? [.9 * fP, fP] : JP.life, SP = hz(AP), GP = JP === rz ? 1 : SP.puffScale, lP = {
          texture: Jz,
          capacity: JP.count + 4,
          minLifeTime: sP[0] / Yz,
          maxLifeTime: sP[1] / Yz,
          minSize: JP.size[0] * GP,
          maxSize: JP.size[1] * GP,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, JP.gravity * Yz * Yz, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: JP.from[0],
            maxColor: JP.from[1]
          }, {
            timeFraction: .6,
            minColor: Nz(JP.from[0], JP.to[0]),
            maxColor: Nz(JP.from[1], JP.to[1])
          }, {
            timeFraction: 1,
            minColor: JP.to[0],
            maxColor: JP.to[1]
          }],
          blendMode: JP.blend
        };
        if (JP === mz) {
          const PP = SP.capHeight / ((sP[0] + sP[1]) / 2);
          lP.minEmitPower = .9 * PP * Yz, lP.maxEmitPower = 1.05 * PP * Yz, lP.dir1 = [-.1, 1, -.1], lP.dir2 = [.1, 1, .1]
        } else JP === Oz ? (lP.minEmitPower = 1.2, lP.maxEmitPower = 2, lP.dir1 = [-1, .05, -1], lP.dir2 = [1, .2, 1]) : (lP.minEmitPower = 39.583333333333336, lP.maxEmitPower = 41.66666666666667, lP.dir1 = [1, 0, 0], lP.dir2 = [1, 0, 0]);
        return PP.createParticles(lP, {
          pos: RP.at
        })
      }
      disposeCloud(PP) {
        for (const RP of this.streams) {
          var JP;
          null === (JP = RP.particles) || void 0 === JP || JP.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(PP)
      }
    }

    function Nz(PP, JP) {
      return [(PP[0] + JP[0]) / 2, (PP[1] + JP[1]) / 2, (PP[2] + JP[2]) / 2, .75 * PP[3]]
    }

    function cz(PP, JP, RP, AP, fP) {
      try {
        PP.playSound(JP, RP, AP, fP)
      } catch (sP) {
        console.error(sP)
      }
    }
    const Fz = {
        capacity: 720,
        perS: 100
      },
      kz = {
        capacity: 320,
        perS: 44
      };
    class qz {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(PP, JP) {
        this.zone = {
          centre: [...PP.centre],
          r: PP.r,
          band: PP.band ? [PP.band[0], PP.band[1]] : void 0
        }, this.endsAt = JP
      }
      stop() {
        this.zone = null
      }
      Up(PP, JP) {
        const {
          baf2FalloutMs: RP,
          baf2FalloutAt: AP,
          baf2FalloutR: fP,
          baf2FalloutY: sP
        } = PP;
        RP > 0 && AP && void 0 !== fP ? this.start({
          centre: AP,
          r: fP,
          band: sP
        }, JP + RP) : this.stop()
      }
      perS(PP, JP, RP) {
        const AP = this.zone;
        if (!AP) return 0;
        const fP = this.endsAt - PP;
        return fP <= 0 ? (this.zone = null, 0) : AP.band && (JP[1] < AP.band[0] || JP[1] > AP.band[1]) || Math.hypot(JP[0] - AP.centre[0], JP[2] - AP.centre[2]) > AP.r ? 0 : RP.perS * Math.min(1, fP / 5e3)
      }
    }
    const ez = [5, 7],
      dz = [24, 8, 24],
      Kz = .5,
      Bz = 1 / .6,
      Qz = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Cz {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, gG.isMobile)();
        this.state = new qz, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(PP) {
          return PP ? kz : Fz
        }(PP)
      }
      startFallout(PP, JP) {
        this.state.start(PP, JP)
      }
      stopFallout() {
        this.state.stop()
      }
      Up(PP) {
        this.state.Up(PP, performance.now())
      }
      onAfterRender(PP, JP) {
        var RP;
        const AP = performance.now(),
          fP = 0 === this.lastMs ? 0 : Math.min(AP - this.lastMs, 250) / 1e3;
        this.lastMs = AP;
        const sP = this.state.perS(AP, JP, this.tier);
        if (sP <= 0 || !PP.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + sP * fP, sP / 4);
        const SP = Math.floor(this.budget);
        if (SP < 1) return;
        this.budget -= SP;
        const GP = this.at;
        GP[0] = JP[0], GP[1] = JP[1] + 12, GP[2] = JP[2];
        const lP = null !== (RP = this.systems) && void 0 !== RP ? RP : this.create(PP, GP),
          wP = this.amounts;
        wP[0] = 0, wP[1] = 0;
        for (let IP = 0; IP < SP; IP++) wP[Math.random() < .3 ? 1 : 0]++;
        for (let IP = 0; IP < lP.length; IP++) wP[IP] > 0 && (lP[IP].moveTo(GP, dz), lP[IP].emit(wP[IP]))
      }
      dispose() {
        for (const JP of null !== (PP = this.systems) && void 0 !== PP ? PP : []) {
          var PP;
          JP.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(PP, JP) {
        return this.systems = Qz.map((RP => {
          let {
            rgba: [AP, fP, sP, SP],
            share: GP
          } = RP;
          const lP = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * GP),
            minLifeTime: ez[0] / Bz,
            maxLifeTime: ez[1] / Bz,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Kz, -1, Kz],
            colorGradients: [{
              timeFraction: 0,
              minColor: [AP, fP, sP, 0]
            }, {
              timeFraction: .15,
              minColor: [AP, fP, sP, SP]
            }, {
              timeFraction: .8,
              minColor: [AP, fP, sP, SP]
            }, {
              timeFraction: 1,
              minColor: [AP, fP, sP, 0]
            }],
            blendMode: vG.g.Standard
          };
          return PP.createParticles(lP, {
            pos: JP,
            half: dz
          })
        })), this.systems
      }
    }
    const Mz = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Uz(PP) {
      const JP = /\|rot(\d)/.exec(PP);
      return Mz[JP ? Number(JP[1]) : 1]
    }
    var tz = RP(762),
      bz = RP(42399);
    const Vz = new Set(tz.m);

    function Ez(PP) {
      if (-2 !== PP.count) return null;
      const JP = VP(PP.item);
      return null !== JP && Vz.has(JP) ? JP : null
    }

    function uz(PP) {
      const {
        width: JP,
        height: RP
      } = (0, bz.g)(PP).hitBoxDimensions;
      return .55 / Math.max(JP, RP)
    }

    function Pp(PP, JP, RP) {
      if (!RP) return !1;
      const AP = PP[0] + .5 - JP[0],
        fP = PP[1] + .5 - JP[1],
        sP = PP[2] + .5 - JP[2];
      return AP * AP + fP * fP + sP * sP <= 576
    }

    function Jp(PP, JP) {
      return Math.atan2(PP[0], PP[2]) + Math.PI + JP
    }

    function Rp(PP, JP) {
      const RP = 2 * Math.PI;
      return (PP + RP * JP / 1e4) % RP
    }
    class Ap {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = PP, this.now = JP, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = PP.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(PP, JP) {
        if (0 === this.farms.size) return;
        const RP = this.now(),
          AP = Number.isNaN(this.frameMs) ? 0 : Math.min(RP - this.frameMs, 100);
        this.frameMs = RP, RP - this.checkedMs >= 1e3 && (this.checkedMs = RP, this.check(PP, JP));
        for (const fP of this.farms.values()) fP.shown && fP.running && null !== fP.model && AP > 0 && (fP.spin = Rp(fP.spin, AP), fP.model.setPose(fP.feet, Jp(fP.front, fP.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const PP of this.farms.values()) this.drop(PP);
        this.farms.clear()
      }
      sync() {
        const PP = new Set;
        for (const JP of this.labels.list()) {
          const RP = Ez(JP);
          if (null === RP) continue;
          PP.add(JP.key);
          const AP = this.farms.get(JP.key);
          if ((null === AP || void 0 === AP ? void 0 : AP.mob) === RP) continue;
          AP && this.drop(AP);
          const [fP, sP, SP] = JP.pos;
          this.farms.set(JP.key, {
            pos: JP.pos,
            feet: [fP + .5, sP + 1, SP + .5],
            mob: RP,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [JP, RP] of this.farms) PP.has(JP) || (this.drop(RP), this.farms.delete(JP));
        this.checkedMs = -1 / 0
      }
      check(PP, JP) {
        for (const RP of this.farms.values()) {
          const [AP, fP, sP] = RP.pos, SP = Gy(PP, RP.pos);
          null !== SP && ZR(SP) === BP && Pp(RP.pos, JP, "Air" === Gy(PP, [AP, fP + 1, sP])) ? (RP.running = SP.endsWith("|Running"), RP.front = Uz(SP), null === RP.model && (RP.model = PP.createMobModel(RP.mob, uz(RP.mob)), null === RP.model) || (RP.model.setPose(RP.feet, Jp(RP.front, RP.spin)), RP.shown || (RP.model.setVisible(!0), RP.shown = !0))) : (RP.shown && null !== RP.model && RP.model.setVisible(!1), RP.shown = !1)
        }
      }
      drop(PP) {
        var JP;
        null === (JP = PP.model) || void 0 === JP || JP.dispose(), PP.model = null, PP.shown = !1
      }
    }
    class fp {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(PP) {
        var JP;
        this.island = PP.baf2ColIsland, this.islandSite = (JP = PP.baf2ColSite) && 8 === JP.length ? {
          spawnXZ: [JP[0], JP[1]],
          coreXZ: [JP[2], JP[3]],
          minXZ: [JP[4], JP[5]],
          maxXZ: [JP[6], JP[7]]
        } : null, this.views = PP.baf2ColList.map((PP => ({
          entry: IJ(PP)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(PP) {
        this.status = PP, this.emit()
      }
      onOpen(PP) {
        this.openHeld = PP
      }
      heldAtOpen() {
        return this.openHeld
      }
      site() {
        return this.islandSite
      }
      colliders() {
        return this.views
      }
      entries() {
        return this.views.map((PP => PP.entry))
      }
      entryAtRoot(PP) {
        var JP;
        return null === (JP = this.views.find((JP => {
          let {
            entry: RP
          } = JP;
          return RP.focus[0] === PP[0] && RP.focus[1] === PP[1] + 1 && RP.focus[2] === PP[2]
        }))) || void 0 === JP ? void 0 : JP.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(PP, JP) {
        return zl(this.entries(), PP, JP)
      }
      lookSource() {
        return {
          handles: PP => RA(PP) >= 0 || AA(PP),
          line: (PP, JP) => this.lookLine(PP, JP),
          version: () => this.beamsVersion
        }
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const PP of this.listeners) PP()
      }
    }
    const sp = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((PP => PP / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((PP => [PP, PP + 1, PP + 2, PP, PP + 2, PP + 3]))
    };

    function Sp(PP, JP, RP, AP, fP, sP, SP) {
      let GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const lP = Math.cos(GP),
        wP = Math.sin(GP),
        IP = PP.positions.length / 3,
        {
          positions: gP,
          indices: jP
        } = sp;
      for (let vP = 0; vP < gP.length; vP += 3) {
        const GP = gP[vP] * fP,
          IP = gP[vP + 2] * SP;
        PP.positions.push(JP + GP * lP + IP * wP, RP + gP[vP + 1] * sP, AP - GP * wP + IP * lP)
      }
      for (const vP of jP) PP.indices.push(IP + vP)
    }

    function Gp(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return JP < 1 ? {
        rgb: PP,
        alpha: JP
      } : {
        rgb: PP,
        alpha: 1,
        opaque: !0
      }
    }
    class lp {
      constructor(PP, JP) {
        this.style = PP, this.perSource = JP, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(PP) {
        this.sources = PP, 0 === PP.length && (this.budget = 0)
      }
      cg(PP, JP, RP) {
        const AP = this.sources.length;
        if (0 !== AP) {
          var fP, sP;
          this.budget = Math.min(this.budget + (fP = AP, sP = this.perSource, Math.min(fP * sP, ml) * JP), 2);
          for (let JP = 0; JP < AP && this.budget >= 1; JP++) {
            const JP = this.sources[this.cursor % AP];
            this.cursor = (this.cursor + 1) % AP;
            if (!(Math.max(Math.abs(JP.x - RP[0]), Math.abs(JP.y - RP[1]), Math.abs(JP.z - RP[2])) > 32)) return this.puff(PP, JP), void this.budget--
          }
        }
      }
      dispose() {
        var PP;
        null === (PP = this.particles) || void 0 === PP || PP.dispose(), this.particles = null, this.sources = []
      }
      puff(PP, JP) {
        let {
          x: RP,
          y: AP,
          z: fP,
          h: sP,
          faces: SP
        } = JP;
        const GP = function(PP, JP, RP, AP, fP) {
            const [sP, SP, GP] = fP[Math.floor(Math.random() * fP.length)], lP = .04, wP = (PP, JP, RP) => PP > 0 ? JP + RP + lP : PP < 0 ? JP - lP : JP + .1, IP = (PP, JP, RP) => PP > 0 ? JP + RP + lP : PP < 0 ? JP - lP : JP + RP - .1, gP = [wP(sP, PP, 1), wP(SP, JP, AP), wP(GP, RP, 1)], jP = [IP(sP, PP, 1), IP(SP, JP, AP), IP(GP, RP, 1)];
            return {
              pos: [(gP[0] + jP[0]) / 2, (gP[1] + jP[1]) / 2, (gP[2] + jP[2]) / 2],
              half: [(jP[0] - gP[0]) / 2, (jP[1] - gP[1]) / 2, (jP[2] - gP[2]) / 2],
              out: [sP, SP, GP]
            }
          }(RP, AP, fP, sP, SP),
          {
            style: lP
          } = this,
          wP = this.particles ??= PP.createParticles(Az(lP, Math.ceil(lP.count * ml * lP.life[1]) + 4), GP);
        wP.moveTo(GP.pos, GP.half);
        const [IP, gP, jP] = GP.out, vP = lP.spread;
        wP.setDirections([IP - vP, .6 + gP, jP - vP], [IP + vP, 1 + gP, jP + vP]), wP.emit(lP.count)
      }
    }
    const wp = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Ip {
      constructor() {
        this.green = new lp(rl.green, il), this.pink = new lp(rl.pink, Wl), this.colliders = [], this.lastMs = 0
      }
      setSources(PP) {
        this.colliders = PP;
        const JP = [],
          RP = [];
        for (const AP of PP) {
          const [PP, fP, sP] = AP.focus;
          JP.push({
            x: PP,
            y: fP - 1,
            z: sP,
            h: 2,
            faces: wp
          });
          for (let JP = 0; JP < 4; JP++) {
            if (!AP.live[JP]) continue;
            const [PP, fP, sP] = SA(AP.focus, JP, bR.LASER_D), [SP, , GP] = sA[JP], lP = wp.filter((PP => PP[0] !== SP || PP[2] !== GP || 0 !== PP[1]));
            RP.push({
              x: PP,
              y: fP,
              z: sP,
              h: 1,
              faces: lP
            })
          }
        }
        this.green.setSources(JP), this.pink.setSources(RP)
      }
      onAfterRender(PP) {
        const JP = performance.now(),
          RP = 0 === this.lastMs ? 0 : Math.min(JP - this.lastMs, 250) / 1e3;
        if (this.lastMs = JP, 0 === this.colliders.length || !PP.particlesEnabled()) return;
        const AP = PP.getCameraPosition();
        this.green.cg(PP, RP, AP), this.pink.cg(PP, RP, AP)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const gp = 1.04,
      jp = Gp([1, 120 / 255, 220 / 255]),
      vp = Gp([1, .25, .25], .35);
    class yp {
      constructor(PP) {
        this.store = PP, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Ip
      }
      onAfterRender(PP) {
        this.store.version() !== this.builtVersion && this.rebuild(PP);
        const JP = performance.now();
        for (const RP of this.beams) {
          const AP = 1 + .35 * Math.sin(JP / 700 * Math.PI * 2 + RP.phase);
          PP.setGameMesh(RP.mesh, {
            scale: [RP.alongX ? 1 : AP, AP, RP.alongX ? AP : 1]
          })
        }
        this.glow.onAfterRender(PP)
      }
      dispose(PP) {
        this.clear(PP), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(PP) {
        this.clear(PP), this.builtVersion = this.store.version();
        const JP = [];
        for (const {
            entry: RP
          }
          of this.store.colliders()) RP.on && RP.live.some(Boolean) && (this.addBeams(PP, RP), JP.push(RP)), RP.blockers.length > 0 && this.addMarkers(PP, RP);
        this.glow.setSources(JP)
      }
      addBeams(PP, JP) {
        const [RP, AP, fP] = JP.focus, sP = Yl - .25, SP = (.25 + Yl) / 2;
        for (let GP = 0; GP < 4; GP++) {
          if (!JP.live[GP]) continue;
          const [lP, , wP] = sA[GP], IP = 0 !== lP, gP = {
            positions: [],
            indices: []
          };
          Sp(gP, 0, 0, 0, IP ? sP : .2, .2, IP ? .2 : sP);
          const jP = [RP + .5 + lP * SP, AP + .5, fP + .5 + wP * SP],
            vP = PP.createGameMesh(gP, jp, jP);
          this.meshes.push(vP), this.beams.push({
            mesh: vP,
            alongX: IP,
            phase: GP * Math.PI / 2
          })
        }
      }
      addMarkers(PP, JP) {
        const RP = JP.blockers[0],
          AP = {
            positions: [],
            indices: []
          };
        for (const [fP, sP, SP] of JP.blockers) Sp(AP, fP - RP[0] + .5, sP - RP[1] + .5, SP - RP[2] + .5, gp, gp, gp);
        this.meshes.push(PP.createGameMesh(AP, vp, RP))
      }
      clear(PP) {
        for (const JP of this.meshes) PP.disposeGameMesh(JP);
        this.meshes = [], this.beams = []
      }
    }
    const zp = [.56, .83, 1],
      pp = [1, .73, .08],
      xp = [1, .25, .25],
      Lp = [.85, .85, .85],
      Hp = [.3, .45, .6];

    function Zp(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const SP = fP / 2,
        GP = fP + sP;
      for (const lP of [-SP, SP])
        for (const fP of [-SP, SP]) Sp(PP, JP, RP + lP, AP + fP, GP, sP, sP), Sp(PP, JP + lP, RP, AP + fP, sP, GP, sP), Sp(PP, JP + lP, RP + fP, AP, sP, sP, GP)
    }

    function np(PP) {
      return JP => PP.isBlockInLoadedChunk(JP[0], JP[1], JP[2]) && 0 === PP.getBlockId(JP[0], JP[1], JP[2])
    }

    function Dp(PP) {
      return PP.map((PP => {
        let {
          free: JP,
          blocked: RP,
          gaps: AP,
          supports: fP
        } = PP;
        return `${JP.join(";")}|${RP.join(";")}|${AP.join(";")}|${fP.join(";")}`
      })).join("/")
    }

    function Tp(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const sP = JP[0],
        SP = {
          positions: [],
          indices: []
        };
      for (const [GP, lP, wP] of JP) Zp(SP, GP - sP[0] + .5, lP - sP[1] + .5, wP - sP[2] + .5, AP, fP);
      return PP.createGameMesh(SP, RP, sP)
    }
    class hp {
      constructor(PP) {
        this.store = PP, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(PP, JP, RP) {
        var AP;
        const fP = null === (AP = PP.hsP(JP)) || void 0 === AP ? void 0 : AP.name;
        if (fP !== ER && fP !== VR) return void("" !== this.shownKey && this.show(PP, "", []));
        const sP = performance.now();
        if (sP - this.lastCheckMs >= 200 && (this.lastCheckMs = sP, fP === ER ? this.check(PP, RP) : this.preview(PP, RP)), this.pulses.length > 0) {
          const JP = 1 + .12 * Math.sin(sP / 1e3 * 1.25 * Math.PI * 2),
            RP = [JP, JP, JP];
          for (const AP of this.pulses) PP.setGameMesh(AP, {
            scale: RP
          })
        }
      }
      dispose(PP) {
        this.clear(PP), this.shownKey = ""
      }
      check(PP, JP) {
        const RP = np(PP),
          AP = [];
        for (const {
            entry: sP
          }
          of this.store.colliders()) {
          sP.focus.every(((PP, RP) => Math.abs(PP + .5 - JP[RP]) <= bR.GHOST_REACH)) && AP.push(al(sP, RP))
        }
        const fP = Dp(AP);
        fP !== this.shownKey && this.show(PP, fP, AP)
      }
      preview(PP, JP) {
        const RP = PP.getTargetedBlock(),
          AP = RP ? [RP.np[0], RP.np[1], RP.np[2]] : null,
          fP = null !== AP && AP.every(((PP, RP) => Math.abs(PP + .5 - JP[RP]) <= 8)),
          sP = this.store.site(),
          SP = fP && sP ? function(PP, JP, RP) {
            const AP = fA(PP);
            if (!AP.every(JP)) return null;
            const fP = wA(PP, RP);
            return {
              column: AP,
              spots: al({
                focus: AP[1],
                lasers: [!1, !1, !1, !1],
                open: fP,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, JP),
              fits: fP.filter(Boolean).length >= bR.MIN_SPOTS
            }
          }(AP, np(PP), sP) : null,
          GP = SP ? [SP.spots] : [],
          lP = SP ? `preview ${AP.join(",")}|${SP.fits}|${Dp(GP)}` : "";
        var wP, IP;
        lP !== this.shownKey && this.show(PP, lP, GP, null !== (wP = null === SP || void 0 === SP ? void 0 : SP.column) && void 0 !== wP ? wP : [], null === (IP = null === SP || void 0 === SP ? void 0 : SP.fits) || void 0 === IP || IP)
      }
      show(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(PP), this.shownKey = JP, AP.length > 0 && this.meshes.push(Tp(PP, AP, Gp(fP ? Lp : xp)));
        for (const {
            free: sP,
            blocked: SP,
            gaps: GP,
            supports: lP
          }
          of RP) {
          for (const [JP, RP, AP] of sP) {
            const fP = {
              positions: [],
              indices: []
            };
            Zp(fP, 0, 0, 0);
            const sP = PP.createGameMesh(fP, Gp(zp), [JP + .5, RP + .5, AP + .5]);
            this.meshes.push(sP), this.pulses.push(sP)
          }
          SP.length > 0 && this.meshes.push(Tp(PP, SP, Gp(pp))), GP.length > 0 && this.meshes.push(Tp(PP, GP, Gp(xp), 1.06, .07)), lP.length > 0 && this.meshes.push(Tp(PP, lP, Gp(Hp)))
        }
      }
      clear(PP) {
        for (const JP of this.meshes) PP.disposeGameMesh(JP);
        this.meshes = [], this.pulses = []
      }
    }
    class ap {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(PP) {
        if (!PP.baf2TermOpen) return !1;
        PP.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [JP, RP] of PP.baf2TermItems) RP > 0 ? this.stored.set(JP, RP) : this.stored.delete(JP);
        if (PP.baf2TermHeld && (this.held = new Map(PP.baf2TermHeld)), this.pending = this.pending.filter((JP => JP.seq > PP.baf2TermAcked)), this.silos = PP.baf2TermSilos, this.readOnly = PP.baf2TermReadOnly, this.pocket = !0 === PP.baf2TermPocket, PP.baf2TermReset) this.resort();
        else {
          const PP = new Set(this.order);
          for (const JP of this.stored.keys()) PP.has(JP) || this.order.push(JP)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((PP, JP) => this.amount(JP) - this.amount(PP) || PP.localeCompare(JP))), this.changed()
      }
      take(PP, JP) {
        const RP = GJ(PP, this.amount(JP));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: JP,
          amount: RP,
          put: !1
        }), this.recents = [JP, ...this.recents.filter((PP => PP !== JP))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: PP,
          baf2TerminalItem: JP
        }
      }
      put(PP, JP) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: JP,
          amount: GJ(PP, this.heldAmount(JP)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: PP,
          baf2TerminalItem: JP
        }
      }
      putAll() {
        this.seq++;
        for (const PP of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: PP,
          amount: this.heldAmount(PP),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(PP) {
        var JP;
        let RP = null !== (JP = this.stored.get(PP)) && void 0 !== JP ? JP : 0;
        for (const AP of this.pending) AP.item === PP && (RP += AP.put ? AP.amount : -AP.amount);
        return Math.max(0, RP)
      }
      heldAmount(PP) {
        var JP;
        let RP = null !== (JP = this.held.get(PP)) && void 0 !== JP ? JP : 0;
        for (const AP of this.pending) AP.put && AP.item === PP && (RP -= AP.amount);
        return Math.max(0, RP)
      }
      heldItems() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((JP => JP === PP || this.heldAmount(JP) > 0))
      }
      items() {
        return this.order.filter((PP => this.amount(PP) > 0))
      }
      recent() {
        return this.recents.filter((PP => this.amount(PP) > 0))
      }
      siloCount() {
        return this.silos
      }
      isReadOnly() {
        return this.readOnly
      }
      isPocket() {
        return this.pocket
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      changed() {
        this.version++;
        for (const PP of this.listeners) PP()
      }
    }
    var Yp = RP(42349);
    const ip = {
      isBlock: PP => void 0 !== iP.f[PP],
      harvestType: PP => {
        var JP;
        return null === (JP = iP.f[PP]) || void 0 === JP ? void 0 : JP.harvestType
      },
      harvestLevel: PP => {
        var JP;
        return null === (JP = iP.f[PP]) || void 0 === JP ? void 0 : JP.harvestLevel
      },
      dropsNothing: PP => {
        var JP;
        return null === (null === (JP = iP.f[PP]) || void 0 === JP ? void 0 : JP.drops)
      },
      displayName: PP => {
        var JP;
        return null === (JP = mS.p[PP]) || void 0 === JP ? void 0 : JP.displayName
      },
      description: PP => {
        var JP;
        return null === (JP = mS.p[PP]) || void 0 === JP ? void 0 : JP.description
      },
      harvests: PP => {
        var JP;
        return null === (JP = mS.p[PP]) || void 0 === JP ? void 0 : JP.harvests
      },
      level: PP => {
        var JP;
        return null === (JP = mS.p[PP]) || void 0 === JP ? void 0 : JP.level
      }
    };

    function Wp(PP, JP, RP) {
      return function(PP, JP, RP, AP) {
        var fP, sP;
        const SP = JP.split("|")[0],
          GP = PP.isBlock(JP) ? JP : PP.isBlock(SP) ? SP : null;
        if (null === GP || "rock" !== PP.harvestType(GP) || PP.dropsNothing(GP) && !aA.has(SP)) return null;
        const lP = RP && "rock" === PP.harvests(RP) ? null !== (fP = PP.level(RP)) && void 0 !== fP ? fP : 0 : null,
          wP = null !== (sP = null !== AP && void 0 !== AP ? AP : PP.harvestLevel(GP)) && void 0 !== sP ? sP : 0;
        return (null !== lP ? wP <= lP : 0 === PP.harvestLevel(GP)) ? null : pA(PP, wP)
      }(ip, PP, JP, RP)
    }

    function mp(PP, JP) {
      return function(PP, JP, RP) {
        if (JP === zA[0]) return [(0, KP.Ce)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, KP.M.whiteUiText)];
        const AP = RP.split("|")[0],
          fP = PP.isBlock(AP) ? PP.displayName(AP) : void 0,
          sP = "string" === typeof fP ? fP : fP && "translationKey" in fP ? `$t(${fP.translationKey})` : AP;
        return [(0, KP.Ce)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: sP
          }
        }, KP.M.whiteUiText), (0, KP.Ce)({
          translationKey: `item:${(0,KP.Xe)(JP)}`
        }, KP.M.yellowUiText)]
      }(ip, PP, JP)
    }
    const Op = "buildAFactory2Game:";
    const rp = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Xp(PP) {
      return PP.endsWith(" Ore")
    }
    const op = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Np = [],
      cp = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: op,
        plan: null,
        atomic: Np
      },
      Fp = "buildAFactory2Game:",
      kp = new Set(["Splitter", "Sorting Gate"]),
      qp = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class ep {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = PP, this.planAt = JP, this.tierOf = RP, this.lG = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = cp, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(PP, JP, RP) {
        var AP, fP, sP;
        let SP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const GP = null !== (AP = null === (fP = PP.hsP(JP)) || void 0 === fP ? void 0 : fP.name) && void 0 !== AP ? AP : null,
          lP = PP.isPlayerCrouching(JP),
          wP = 0 === RP ? null : this.resolve(PP, RP),
          IP = null !== wP && null !== SP && kp.has(wP.rootName) && function(PP, JP) {
            return qp.some((RP => {
              let [AP, fP] = RP;
              const sP = PP.getBlockId(JP[0] + AP, JP[1], JP[2] + fP);
              return 0 !== sP && "Express Belt" === PP.getMetaInfo(sP).rootName
            }))
          }(PP, SP),
          gP = this.updatePlan(0 === RP ? null : SP),
          jP = this.tierOf(),
          vP = null === SP ? null : (0, Yp.g)(RP),
          yP = null !== vP && null !== SP && (0, Yp.h)(function(PP) {
            return (JP, RP, AP) => PP.getBlockId(JP, RP, AP)
          }(PP), SP[0], SP[1], SP[2], vP),
          zP = this.readAfloat(PP, RP, SP);
        if (RP === this.lG && yP === this.missesMaker && zP === this.afloat && GP === this.held && lP === this.crouching && IP === this.express && jP === this.tier && !gP && (!this.targetsLive || !this.liveMoved(SP))) return;
        this.lG = RP, this.missesMaker = yP, this.afloat = zP, this.held = GP, this.crouching = lP, this.express = IP;
        const pP = IP && wP ? function(PP) {
          if (null === PP.info) return null;
          return PP.express ??= {
            ...PP.info,
            detail: `${Fp}lookKeepsUpExpress`,
            detailItem: null
          }, PP.express
        }(wP) : null !== wP && yP && null !== vP ? this.besideMaker(wP, RP, vP) : null !== wP && zP ? this.hanging(wP) : null !== (sP = null === wP || void 0 === wP ? void 0 : wP.info) && void 0 !== sP ? sP : null;
        this.tier = jP;
        const xP = wP && pP ? function(PP, JP) {
          var RP, AP;
          const fP = iP.f[PP];
          if (!PP.endsWith(" Ore") || "rock" !== (null === fP || void 0 === fP ? void 0 : fP.harvestType) || 0 === fP.harvestLevel) return null;
          const sP = null !== (RP = fP.harvestLevel) && void 0 !== RP ? RP : 0,
            SP = JP ? mS.p[JP] : void 0;
          if ("rock" === (null === SP || void 0 === SP ? void 0 : SP.harvests) && (null !== (AP = SP.level) && void 0 !== AP ? AP : 0) >= sP) return null;
          const GP = (lP = sP, pA(ip, lP));
          var lP;
          if (null === GP) return null;
          const wP = (0, df.e)(GP),
            IP = /^[AEIOU]/.test(GP) ? "An" : "";
          if ("rock" === (null === SP || void 0 === SP ? void 0 : SP.harvests) && JP) return {
            key: `${Fp}lookToolTooWeak${IP}`,
            held: (0, df.e)(JP),
            needed: wP
          };
          return {
            key: GP === zA[0] ? `${Fp}lookNeedAnyPickaxe` : `${Fp}lookNeedPickaxe${IP}`,
            held: null,
            needed: wP
          }
        }(wP.rootName, GP) : null;
        this.targetsLive = !0 === (null === wP || void 0 === wP ? void 0 : wP.live) && null !== SP;
        let LP = null;
        this.targetsLive && wP && SP && this.live && (this.livePos[0] = SP[0], this.livePos[1] = SP[1], this.livePos[2] = SP[2], this.liveVersion = this.live.version(), LP = this.live.line(wP.rootName, SP));
        const HP = null === pP ? op : function(PP, JP, RP) {
            const AP = function(PP, JP, RP) {
              const AP = DR(PP);
              if (null === AP) return null;
              const fP = `${Op}lookPortMode_${AP}`,
                sP = WA(JP);
              if (sP && RP) return {
                mode: null,
                detail: fP,
                next: `${Op}lookWrenchPickUp`,
                nextState: null
              };
              const SP = TR(PP),
                GP = null === SP ? null : DR(SP);
              return null === GP ? {
                mode: null,
                detail: fP,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: fP,
                next: sP ? `${Op}lookWrenchNext` : `${Op}lookPortWrench`,
                nextState: `${Op}lookPortState_${GP}`
              }
            }(PP, JP, RP);
            if (null !== AP) return AP;
            const fP = BA(PP, JP, RP);
            return null === fP.mode && null === fP.next ? op : fP
          }(PP.blockIdToBlockName(RP), GP, lP),
          ZP = this.plan,
          nP = wP && pP ? this.rowsOf(wP.rootName, jP) : Np,
          DP = this.snapshot;
        if (!(null === pP ? !DP.visible : DP.visible && pP === DP.info && (TP = xP, hP = DP.tool, TP === hP || null !== TP && null !== hP && TP.key === hP.key && TP.held === hP.held && TP.needed === hP.needed) && function(PP, JP) {
            return PP === JP || null !== PP && null !== JP && PP.key === JP.key && JSON.stringify([PP.params, PP.keys]) === JSON.stringify([JP.params, JP.keys])
          }(LP, DP.live) && function(PP, JP) {
            return PP.mode === JP.mode && PP.detail === JP.detail && PP.next === JP.next && PP.nextState === JP.nextState
          }(HP, DP.wrench) && Ly(ZP, DP.plan) && nP === DP.atomic)) {
          var TP, hP;
          this.snapshot = null === pP ? {
            ...DP,
            visible: !1
          } : {
            info: pP,
            visible: !0,
            tool: xP,
            live: LP,
            wrench: HP,
            plan: ZP,
            atomic: nP
          };
          for (const PP of this.listeners) PP()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = cp, this.lG = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(PP, JP, RP) {
        if (null === RP || 0 === JP || !GP() || !Xp(this.resolve(PP, JP).rootName)) return !1;
        const AP = `${RP[0]},${RP[1]},${RP[2]},${JP}`,
          fP = performance.now();
        return AP === this.afloatKey && fP - this.afloatAt < dp ? this.afloat : (this.afloatKey = AP, this.afloatAt = fP, function(PP, JP) {
          for (const [RP, AP, fP] of rp) {
            const sP = JP(PP[0] + RP, PP[1] + AP, PP[2] + fP);
            if (void 0 === sP || null !== sP && !Xp(sP)) return !1
          }
          return !0
        }(RP, ((JP, RP, AP) => function(PP, JP, RP, AP) {
          if (!PP.isBlockInLoadedChunk(JP, RP, AP)) return;
          const fP = PP.getBlockId(JP, RP, AP);
          return 0 === fP ? null : PP.getMetaInfo(fP).rootName
        }(PP, JP, RP, AP))))
      }
      liveMoved(PP) {
        var JP;
        const {
          livePos: RP
        } = this;
        return null === PP || PP[0] !== RP[0] || PP[1] !== RP[1] || PP[2] !== RP[2] || (null === (JP = this.live) || void 0 === JP ? void 0 : JP.version()) !== this.liveVersion
      }
      updatePlan(PP) {
        const JP = null === PP ? "" : PP.join(","),
          RP = performance.now();
        if (JP === this.planPos && RP - this.planMs < 250) return !1;
        this.planPos = JP, this.planMs = RP;
        const AP = null === PP ? null : this.planAt([PP[0], PP[1], PP[2]]),
          fP = !Ly(AP, this.plan);
        return this.plan = AP, fP
      }
      besideMaker(PP, JP, RP) {
        let {
          info: AP
        } = PP;
        if (null === AP) return null;
        let fP = this.besideMakerById.get(JP);
        if (void 0 === fP) {
          const PP = "cryo" === RP ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          fP = {
            ...AP,
            detail: `${Fp}${PP}`,
            detailItem: null
          }, this.besideMakerById.set(JP, fP)
        }
        return fP
      }
      hanging(PP) {
        let {
          info: JP,
          rootName: RP
        } = PP;
        if (null === JP) return null;
        let AP = this.afloatByRoot.get(RP);
        return void 0 === AP && (AP = {
          ...JP,
          detail: `${Fp}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(RP, AP)), AP
      }
      rowsOf(PP, JP) {
        if (null === JP) return Np;
        const RP = `${PP}|${JP}`;
        let AP = this.rowsByKey.get(RP);
        if (void 0 === AP) {
          const fP = function(PP, JP) {
            var RP;
            if (!(PP in TJ)) return [];
            const AP = null !== (RP = hJ[PP]) && void 0 !== RP ? RP : [],
              fP = new Map;
            for (const SP of as(PP, JP))
              if ((AP.includes(SP) || hs(SP.output) && Ds(SP.output) > AJ(PP)) && Ds(SP.output) <= JP) {
                var sP;
                const PP = null !== (sP = fP.get(SP.output)) && void 0 !== sP ? sP : [];
                PP.push(SP.input), fP.set(SP.output, PP)
              } return is([...fP], (PP => {
              let [JP] = PP;
              return -Ds(JP)
            })).map((PP => {
              let [JP, RP] = PP;
              return {
                output: JP,
                inputs: RP
              }
            }))
          }(PP, JP);
          AP = fP.length > 0 ? fP : Np, this.rowsByKey.set(RP, AP)
        }
        return AP
      }
      resolve(PP, JP) {
        const {
          rootId: RP,
          rootName: AP
        } = PP.getMetaInfo(JP), fP = (0, fR.o)(AP) ? JP : RP;
        let sP = this.byRootId.get(fP);
        const SP = GP();
        if (void 0 === sP || sP.nuclear !== SP) {
          var lP;
          const RP = function(PP) {
            return TA(ip, PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP)
          }(AP, PP.blockIdToBlockName(JP));
          sP = {
            info: RP,
            rootName: AP,
            live: null !== RP && !0 === (null === (lP = this.live) || void 0 === lP ? void 0 : lP.handles(AP)),
            nuclear: SP
          }, this.byRootId.set(fP, sP)
        }
        return sP
      }
    }
    const dp = 500;
    const Kp = (0, AP.memo)((function(PP) {
        var JP, RP;
        let {
          store: fP
        } = PP;
        const {
          t: sP
        } = (0, gf.A)(), [SP, GP] = (0, AP.useState)((() => fP.get()));
        (0, AP.useEffect)((() => (GP(fP.get()), fP.subscribe((() => {
          GP(fP.get())
        })))), [fP]);
        const {
          openInGameMenuName: lP,
          openEverythingMenuName: wP,
          isTouchScreen: IP
        } = (0, ff.q)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: gP,
          tool: jP,
          live: vP,
          wrench: yP,
          atomic: zP
        } = SP, pP = SP.visible && null === lP && null === wP;
        if (null === gP) return null;
        const xP = null !== yP.detail ? sP(yP.detail) : null !== (JP = SP.plan) && void 0 !== JP && JP.ctrl ? sP("buildAFactory2Game:lookPlanCtrl") : null !== gP.detail ? sP(gP.detail, null === gP.detailItem ? void 0 : {
          item: sP(gP.detailItem)
        }) : null;
        return (0, ls.jsxs)("div", {
          className: Gf()("Baf2LookTarget", {
            Visible: pP
          }),
          "aria-hidden": !pP,
          children: [(0, ls.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: sP(gP.name)
          }), null !== SP.plan && (0, ls.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: sP(SP.plan.key, {
              kind: sP(SP.plan.kindKey),
              w: String(SP.plan.w),
              h: String(SP.plan.h),
              d: String(SP.plan.d),
              count: String(SP.plan.count)
            })
          }), void 0 !== (null === (RP = SP.plan) || void 0 === RP ? void 0 : RP.why) && (0, ls.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: sP(SP.plan.why)
          }), null !== yP.mode && (0, ls.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: sP(yP.mode)
          }), null !== jP ? (0, ls.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: sP(jP.key, {
              item: sP(jP.needed),
              held: null === jP.held ? "" : sP(jP.held)
            })
          }) : null !== vP ? (0, ls.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: sP(vP.key, Xl(sP, vP))
          }) : null !== xP && (0, ls.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: xP
          }), zP.length > 0 && (0, ls.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: sP("buildAFactory2Game:lookAtomicRecipes", {
              list: zP.map((PP => {
                let {
                  output: JP,
                  inputs: RP
                } = PP;
                const AP = RP.length > 1 ? ` ${sP("buildAFactory2Game:recipeMore",{count:String(RP.length-1)})}` : "";
                return `${sP((0,df.e)(RP[0]))}${AP} \u2192 ${sP((0,df.e)(JP))}`
              })).join(", ")
            })
          }), null !== yP.next && (0, ls.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: sP(yP.next, {
              state: null === yP.nextState ? "" : sP(yP.nextState),
              use: sP(IP ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Bp = [],
      Qp = [
        [0, -1, 0]
      ];

    function Cp(PP) {
      const JP = [PP];
      for (let RP = 1; RP <= 4; RP++) RP > 1 && JP.push(`${PP}|meta|rot${RP}`), JP.push(`${PP}|meta|rot${RP}|Running`);
      return JP
    }

    function Mp(PP, JP) {
      return [Math.floor(PP[0] / JP), Math.floor(PP[1] / JP), Math.floor(PP[2] / JP)]
    }

    function Up(PP, JP, RP) {
      return `${PP},${JP},${RP}`
    }

    function tp(PP) {
      const JP = PP.split("|")[0];
      if (!uJ(JP)) return Bp;
      const RP = TJ[JP];
      if (QJ(RP)) return Qp;
      const AP = Uz(PP);
      return CJ(RP) ? [
        [-AP[0], -AP[1], -AP[2]]
      ] : lf(RP) ? function(PP, JP) {
        const RP = PP[0] - 2 * JP[0],
          AP = PP[2] - 2 * JP[2],
          fP = [];
        for (let sP = -1; sP <= 1; sP++)
          for (let JP = -1; JP <= 1; JP++) fP.push([RP + sP, PP[1], AP + JP]);
        return fP
      }([0, 0, 0], AP) : Bp
    }
    const bp = [.5, .5, .5],
      Vp = [.2, .8, .3],
      Ep = [.45, 1, .5];
    class Px {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(PP) {
        this.indexed = !0;
        for (const JP of xJ)
          for (const RP of Cp(JP)) {
            const JP = PP.blockNameToBlockId(RP, !0),
              AP = tp(RP);
            null !== JP && AP.length > 0 && (this.offsetsList.push(AP), this.offsetsIndexById[JP] = this.offsetsList.length)
          }
      }
      onAfterRender(PP, JP) {
        this.indexed || this.index(PP);
        const RP = performance.now();
        if (RP - this.lastCheckMs < 100) return;
        this.lastCheckMs = RP, this.checks++;
        const AP = Kv.d.hg,
          [fP, sP, SP] = Mp(JP, AP);
        let GP = !1;
        const lP = [];
        let wP = 0;
        for (let IP = fP - 2; IP <= fP + 2; IP++)
          for (let JP = sP - 1; JP <= sP + 1; JP++)
            for (let fP = SP - 2; fP <= SP + 2; fP++) {
              const sP = wP++,
                SP = Up(IP, JP, fP),
                gP = PP.getChunkVersion(IP, JP, fP);
              let jP = this.chunks.get(SP);
              null !== gP ? (jP || (jP = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(SP, jP)), jP.seenAt = this.checks, jP.checkedVersion !== gP && (jP.checkedVersion = gP, GP = !0), jP.scannedVersion !== gP && RP - jP.scannedAt >= 500 && lP.push({
                slot: sP,
                entry: jP,
                origin: [IP * AP, JP * AP, fP * AP]
              })) : (GP ||= void 0 !== jP, this.chunks.delete(SP))
            }
        this.scanDue(PP, lP) && (GP = !0);
        for (const [IP, gP] of this.chunks) gP.seenAt !== this.checks && (GP ||= gP.machines.length > 0, this.chunks.delete(IP));
        for (const IP of this.chunks.values())
          for (const [JP, RP, AP] of IP.cellChunks)(Math.abs(JP - fP) > 2 || Math.abs(RP - sP) > 1 || Math.abs(AP - SP) > 2) && this.watchCellChunk(PP, JP, RP, AP) && (GP = !0);
        for (const [IP, gP] of this.cellChunks) gP.seenAt !== this.checks && this.cellChunks.delete(IP);
        GP && this.refresh(PP)
      }
      dispose(PP) {
        this.clearMeshes(PP), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(PP, JP) {
        const RP = Math.max(JP.findIndex((PP => {
          let {
            slot: JP
          } = PP;
          return JP >= this.scanFrom
        })), 0);
        let AP = 96;
        for (let fP = 0; fP < JP.length; fP++) {
          const {
            slot: sP,
            entry: SP,
            origin: GP
          } = JP[(RP + fP) % JP.length];
          if (AP -= this.scan(PP, SP, GP), AP <= 0) {
            this.scanFrom = sP + 1;
            break
          }
        }
        return JP.length > 0
      }
      scan(PP, JP, RP) {
        let [AP, fP, sP] = RP;
        const SP = Kv.d.hg,
          GP = this.hits;
        GP.length = 0;
        const lP = PP.scanBlocks(AP, fP, sP, AP + SP, fP + SP, sP + SP, this.offsetsIndexById, GP),
          wP = [];
        for (let IP = 0; IP < GP.length; IP += 4) wP.push({
          pos: [GP[IP], GP[IP + 1], GP[IP + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[GP[IP + 3]] - 1]
        });
        return JP.machines = wP, JP.cellChunks = function(PP, JP) {
          const RP = new Set,
            AP = [];
          for (const {
              pos: fP,
              offsets: sP
            }
            of PP)
            for (const [PP, SP, GP] of sP) {
              const sP = Mp([fP[0] + PP, fP[1] + SP, fP[2] + GP], JP),
                lP = Up(...sP);
              RP.has(lP) || (RP.add(lP), AP.push(sP))
            }
          return AP
        }(wP, SP), JP.scannedVersion = JP.checkedVersion, JP.scannedAt = performance.now(), Math.max(lP, 1)
      }
      watchCellChunk(PP, JP, RP, AP) {
        const fP = Up(JP, RP, AP),
          sP = PP.getChunkVersion(JP, RP, AP),
          SP = this.cellChunks.get(fP);
        return null === sP ? this.cellChunks.delete(fP) : (null === SP || void 0 === SP ? void 0 : SP.version) === sP ? (SP.seenAt = this.checks, !1) : (this.cellChunks.set(fP, {
          version: sP,
          seenAt: this.checks
        }), !0)
      }
      refresh(PP) {
        const JP = function(PP, JP) {
            const RP = new Set,
              AP = [];
            for (const {
                pos: fP,
                offsets: sP
              }
              of PP)
              for (const [PP, SP, GP] of sP) {
                const sP = fP[0] + PP,
                  lP = fP[1] + SP,
                  wP = fP[2] + GP,
                  IP = `${sP},${lP},${wP}`;
                RP.has(IP) || (RP.add(IP), JP(sP, lP, wP) && AP.push([sP, lP, wP]))
              }
            return AP
          }([...this.chunks.values()].flatMap((PP => PP.machines)), ((JP, RP, AP) => PP.isBlockInLoadedChunk(JP, RP, AP) && 0 === PP.getBlockId(JP, RP, AP))),
          RP = JP.join(";");
        RP !== this.shownKey && (this.shownKey = RP, this.clearMeshes(PP), JP.length > 0 && (this.meshes = [this.build(PP, JP, !1), this.build(PP, JP, !0)]))
      }
      build(PP, JP, RP) {
        const AP = JP[0],
          fP = [],
          sP = [];
        for (const [SP, GP, lP] of JP)(0, Bv.f)(fP, sP, [SP - AP[0] + .5, GP - AP[1] + .5, lP - AP[2] + .5], bp, RP);
        return PP.createGameMesh({
          positions: fP,
          indices: sP
        }, {
          rgb: RP ? Ep : Vp,
          alpha: .4
        }, AP)
      }
      clearMeshes(PP) {
        for (const JP of this.meshes) PP.disposeGameMesh(JP);
        this.meshes = []
      }
    }
    const Jx = 1 / .6,
      Rx = 200,
      Ax = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      fx = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      sx = 2 * Math.PI / 3;
    class Sx {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ax;
        this.style = PP, this.particles = null, this.points = new Float32Array(800), this.budget = Rx, this.lastMs = 0
      }
      static blade() {
        return new Sx(fx)
      }
      Up(PP, JP) {
        const RP = Math.min(JP.arcStruck, JP.arcPoints.length);
        this.draw(PP, [JP.arcFrom, ...JP.arcPoints], JP.arcPoints.slice(0, RP))
      }
      onBlade(PP, JP) {
        const [RP, AP, fP] = JP.bladeCentre, [sP, SP] = JP.bladeFacing, GP = RP - 1.5 * sP, lP = fP - 1.5 * SP, wP = Math.atan2(SP, sP), IP = [];
        for (let gP = 0; gP <= 8; gP++) {
          const PP = wP - sx / 2 + sx * gP / 8;
          IP.push([GP + 2.5 * Math.cos(PP), AP, lP + 2.5 * Math.sin(PP)])
        }
        this.draw(PP, IP, JP.bladeStruck)
      }
      dispose() {
        var PP;
        null === (PP = this.particles) || void 0 === PP || PP.stop(), this.particles = null
      }
      draw(PP, JP, RP) {
        if (!PP.particlesEnabled() || JP.length < 2) return;
        const AP = performance.now();
        this.budget = Math.min(Rx, this.budget + (AP - this.lastMs) / 1e3 * Rx), this.lastMs = AP;
        const fP = [];
        let sP = 0,
          SP = JP[0];
        for (const xP of JP.slice(1)) {
          const PP = Math.min(48, Math.round(Math.hypot(xP[0] - SP[0], xP[1] - SP[1], xP[2] - SP[2]) * this.style.perBlock));
          fP.push([SP, xP, PP]), sP += PP, SP = xP
        }
        const GP = RP.length;
        sP += 10 * GP;
        const lP = sP > this.budget ? this.budget / sP : 1;
        if (0 === sP || lP * sP < 1) return;
        const wP = JP[0],
          [IP, gP, jP] = wP,
          vP = this.points;
        let yP = 0;
        const zP = (PP, JP, RP, AP) => {
          const fP = 4 * yP;
          vP[fP] = PP - IP, vP[fP + 1] = JP - gP, vP[fP + 2] = RP - jP, vP[fP + 3] = AP, yP++
        };
        fP.forEach(((PP, JP) => {
          let [RP, AP, fP] = PP;
          const sP = Math.min(Math.floor(fP * lP), Rx - yP),
            SP = Math.hypot(AP[0] - RP[0], AP[1] - RP[1], AP[2] - RP[2]),
            GP = 0 === JP && SP > 0 ? Math.min(.5, .1 * SP) / SP : 0;
          for (let lP = 0; lP < sP; lP++) {
            const PP = GP + (lP + .5) / sP * (1 - GP);
            zP(RP[0] + (AP[0] - RP[0]) * PP, RP[1] + (AP[1] - RP[1]) * PP, RP[2] + (AP[2] - RP[2]) * PP, .15)
          }
        }));
        const pP = Math.floor(10 * lP);
        for (let xP = 0; xP < GP; xP++) {
          const [PP, JP, AP] = RP[xP];
          for (let RP = 0; RP < pP && yP < Rx; RP++) zP(PP, JP, AP, 2.5)
        }
        this.budget -= yP, this.particles ??= PP.createParticles(function(PP) {
          const [JP, RP] = PP.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: PP.life[0] / Jx,
            maxLifeTime: PP.life[1] / Jx,
            minSize: PP.size[0],
            maxSize: PP.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [JP[0], JP[1], JP[2], 1],
              maxColor: [RP[0], RP[1], RP[2], 1]
            }, {
              timeFraction: 1,
              minColor: [JP[0], JP[1], JP[2], 0],
              maxColor: [RP[0], RP[1], RP[2], 0]
            }],
            blendMode: vG.g.Add
          }
        }(this.style), {
          pos: wP
        }), this.particles.emitPoints(wP, vP, yP)
      }
    }
    const Gx = new Set(["Sky Spring"]);

    function lx(PP, JP, RP) {
      const AP = PP.split("|")[0];
      return "Air" !== JP || RP || ! function(PP) {
        const JP = PP.split("|")[0];
        return void 0 !== bJ[JP] || Gx.has(JP)
      }(AP) ? null : PP
    }
    class wx {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(PP) {
        const JP = PP - this.lastTapAt >= 300;
        return this.lastTapAt = PP, JP
      }
    }
    class Ix {
      constructor() {
        this.presses = new wx, this.predicted = null
      }
      tap(PP, JP) {
        const RP = this.presses.isNewPress(JP);
        return RP && (this.predicted = {
          station: PP,
          at: JP
        }), RP
      }
      consumeServerOpen(PP, JP) {
        const RP = this.predicted;
        return !(null === RP || RP.station !== PP || JP - RP.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class gx {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(PP, JP) {
        return PP && (this.thrustAt = JP), JP - this.thrustAt < 200
      }
    }
    const jx = [.1, .05, .1],
      vx = {
        texture: "effect_5",
        capacity: Math.ceil(48),
        minLifeTime: .35,
        maxLifeTime: .8,
        minEmitPower: 1,
        maxEmitPower: 2,
        minSize: .2,
        maxSize: .45,
        emitRate: 0,
        gravity: [0, -2, 0],
        dir1: [-.15, -1, -.15],
        dir2: [.15, -1, .15],
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 217, 77, 1],
          maxColor: [255, 242, 128, 1]
        }, {
          timeFraction: 1,
          minColor: [120, 30, 0, 1],
          maxColor: [150, 45, 5, 1]
        }],
        blendMode: vG.g.OneOne
      };
    class yx {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new gx, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Up(PP, JP) {
        for (const [RP, AP] of JP.baf2JetFlames) PP.isLocalPlayer(RP) || (AP ? this.lit.add(RP) : this.lit.delete(RP))
      }
      onAfterRender(PP, JP) {
        const RP = performance.now(),
          AP = this.hold.lit(this.selfThrusting(PP, JP), RP);
        for (const [fP, sP] of this.flames)(fP === JP ? AP : this.lit.has(fP)) || this.setEmitting(sP, !1), fP === JP || PP.getPositionView(fP) ? !sP.emitting && RP - sP.offAt >= 1300 && (sP.particles.stop(), this.flames.delete(fP)) : (sP.particles.dispose(), this.flames.delete(fP), this.lit.delete(fP));
        AP && this.draw(PP, JP, JP);
        for (const fP of this.lit) this.draw(PP, JP, fP)
      }
      dispose() {
        for (const PP of this.flames.values()) PP.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(PP, JP) {
        var RP;
        const AP = PP.getLocalPlayerMovement();
        return !!AP && (null !== (fP = {
          option: null !== (RP = PP.getClientOption(JP, "jumpHoldThrust")) && void 0 !== RP ? RP : null,
          jumping: AP.jumpHeld,
          onGround: AP.onGround,
          alive: PP.isAlive(JP)
        }).option && fP.option.maxUpSpeed >= 0 && fP.jumping && !fP.onGround && fP.alive);
        var fP
      }
      draw(PP, JP, RP) {
        var AP, fP;
        const sP = this.pos;
        if (!PP.readDrawnPosition(RP, sP)) return;
        const SP = PP.readDrawnPosition(JP, this.camera) ? this.camera : sP;
        if (!((sP[0] - SP[0]) ** 2 + (sP[1] - SP[1]) ** 2 + (sP[2] - SP[2]) ** 2 < 1600) || !PP.particlesEnabled()) {
          const PP = this.flames.get(RP);
          return void(PP && this.setEmitting(PP, !1))
        }
        const GP = null !== (AP = this.flames.get(RP)) && void 0 !== AP ? AP : this.create(PP, RP, sP),
          lP = null !== (fP = PP.getDrawnHeading(RP)) && void 0 !== fP ? fP : 0,
          wP = this.at;
        wP[0] = sP[0] - .35 * Math.sin(lP), wP[1] = sP[1] + 1.05, wP[2] = sP[2] - .35 * Math.cos(lP), GP.particles.moveTo(wP), this.setEmitting(GP, !0)
      }
      setEmitting(PP, JP) {
        PP.emitting !== JP && (PP.emitting = JP, JP || (PP.offAt = performance.now()), PP.particles.setEmitRate(JP ? 60 : 0))
      }
      create(PP, JP, RP) {
        const AP = {
          particles: PP.createParticles(vx, {
            pos: RP,
            half: jx
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(JP, AP), AP
      }
    }

    function zx(PP) {
      return "Reactor Frame" === MR("reactor", PP)
    }

    function px(PP) {
      return iR("reactor", PP) && !zx(PP) && (PP.startsWith("Reactor Glass") || PP.startsWith("Reactor Port"))
    }
    const xx = "baf2Goal";
    class Lx {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [xf.m.subscribe("setDirectionArrow", (PP => {
          let {
            id: JP,
            position: RP
          } = PP;
          JP === xx && (this.goal = RP, this.checkedAt = -1 / 0)
        })), xf.m.subscribe("clearDirectionArrow", (PP => {
          let {
            id: JP
          } = PP;
          null !== JP && JP !== xx || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const PP of this.subs) xf.m.unsubscribe(PP)
      }
      sideOf(PP, JP, RP, AP) {
        const fP = this.goal;
        if (!fP) return 0;
        RP - this.checkedAt > 1e3 && (this.checkedAt = RP, this.open = function(PP, JP) {
          const [RP, AP, fP] = PP.map(Math.floor);
          if (!px(JP(RP, AP, fP))) return null;
          for (const [sP, SP] of [
              [1, 0],
              [0, 1]
            ]) {
            const PP = JP(RP + sP, AP, fP + SP),
              GP = JP(RP - sP, AP, fP - SP);
            if (zx(GP) && px(PP)) return [sP, 0, SP];
            if (zx(PP) && px(GP)) return [0 - sP, 0, 0 - SP]
          }
          return null
        }(fP, ((JP, RP, AP) => PP.blockIdToBlockName(PP.getBlockId(JP, RP, AP)))));
        const sP = this.open;
        if (!sP) return 0;
        const SP = AP(fP);
        if (Math.abs(SP.x - JP.x) > .05 || Math.abs(SP.y - JP.y) > .05) return 0;
        const GP = AP([fP[0] + sP[0], fP[1], fP[2] + sP[2]]).x - SP.x;
        return Math.abs(GP) < .3 ? 0 : GP > 0 ? 1 : -1
      }
    }
    class Hx {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Lx, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Yy = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.ZH = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((PP => {
          for (const JP of PP) JP.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(JP.target, JP.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Yy || this.clear()
        }, window.addEventListener("resize", this.ZH)
      }
      onAfterRender(PP, JP) {
        var RP;
        this.api = PP, this.project = null !== (RP = null === JP || void 0 === JP ? void 0 : JP.projectWorldPosToScreenPos) && void 0 !== RP ? RP : null, this.queued || this.Yy || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Yy = !0;
        for (const PP of this.moved.keys()) PP.style.transform = "";
        this.moved.clear();
        for (const PP of this.sideLabels.keys()) PP.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.ZH)
      }
      clear() {
        for (const sP of this.moved.keys()) sP.isConnected || this.moved.delete(sP);
        for (const sP of this.sideLabels.keys()) sP.isConnected || this.sideLabels.delete(sP);
        if (0 === this.arrows.length) return;
        const PP = performance.now(),
          JP = PP - this.refreshedAt > 1e3;
        JP && (this.refreshedAt = PP, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const RP = this.trackerBox(),
          AP = this.barsBox(),
          fP = this.toastBox(JP);
        (RP || AP || fP) && JP && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let sP = 0; sP < this.arrows.length; sP++) {
          const JP = this.arrows[sP];
          this.labelOffsets.set(JP, this.runLabelAside(JP, PP));
          const SP = (RP ? this.shiftLeftOf(JP, RP) : 0) || this.shiftOnScreen(JP),
            GP = Math.min(AP ? this.liftAbove(JP, AP, SP) : 0, fP ? this.liftAbove(JP, fP, SP) : 0),
            lP = this.moved.get(JP);
          if (0 !== SP || 0 !== GP) {
            const PP = 0 === GP ? `translateX(${SP}px)` : `translate(${SP}px, ${GP}px)`;
            lP !== PP && (JP.style.transform = PP, this.moved.set(JP, PP))
          } else void 0 !== lP && (JP.style.transform = "", this.moved.delete(JP))
        }
      }
      trackerBox() {
        var PP, JP;
        const RP = null !== (PP = this.tracker) && void 0 !== PP && PP.isConnected ? this.tracker : null !== (JP = this.trackers[0]) && void 0 !== JP ? JP : null;
        if (RP !== this.tracker && this.watch(RP), this.boxStale && RP) {
          var AP, fP, sP;
          this.boxStale = !1;
          const PP = RP.closest(".NoRoom") ? null : RP.getBoundingClientRect(),
            JP = PP && PP.width > 0 ? null === (AP = this.hud) || void 0 === AP ? void 0 : AP.getBoundingClientRect() : void 0,
            SP = PP && JP ? Math.max(PP.top, JP.top) : null !== (fP = null === PP || void 0 === PP ? void 0 : PP.top) && void 0 !== fP ? fP : 0,
            GP = PP && JP ? Math.min(PP.bottom, JP.bottom) : null !== (sP = null === PP || void 0 === PP ? void 0 : PP.bottom) && void 0 !== sP ? sP : 0;
          this.box = PP && PP.width > 0 && GP > SP ? {
            left: PP.left,
            top: SP,
            right: PP.right,
            bottom: GP
          } : null
        }
        return RP ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var PP;
          this.barsStale = !1;
          const JP = null === (PP = this.statBars[0]) || void 0 === PP ? void 0 : PP.getBoundingClientRect();
          this.bars = JP && JP.width > 0 && JP.height > 0 ? {
            left: JP.left,
            top: JP.top,
            right: JP.right,
            bottom: JP.bottom
          } : null
        }
        return this.bars
      }
      toastBox(PP) {
        var JP;
        const RP = null !== (JP = this.toasts[0]) && void 0 !== JP ? JP : null;
        if (RP !== this.toastEl || PP && RP) {
          this.toastEl = RP;
          const PP = null === RP || void 0 === RP ? void 0 : RP.getBoundingClientRect();
          this.toast = PP && PP.width > 0 && PP.height > 0 ? {
            left: PP.left,
            top: PP.top,
            right: PP.right,
            bottom: PP.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(PP, JP, RP) {
        var AP;
        const fP = this.anchorOf(PP);
        if (!fP) return 0;
        const sP = fP.x + RP + (null !== (AP = this.labelOffsets.get(PP)) && void 0 !== AP ? AP : 0),
          {
            halfWidth: SP,
            labelled: GP
          } = this.extentOf(PP),
          lP = fP.y + this.em * (GP ? 6.2 : 3);
        return lP < JP.top - 6 || sP + SP < JP.left - 6 || sP - SP > JP.right + 6 ? 0 : JP.top - 6 - lP
      }
      watch(PP) {
        var JP, RP;
        this.tracker && this.sizes.unobserve(this.tracker), null === (JP = this.hud) || void 0 === JP || JP.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = PP, this.hud = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.closest(".Baf2QuestHud")) && void 0 !== RP ? RP : null, this.box = null, this.boxStale = !0, PP && this.sizes.observe(PP), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(PP, JP) {
        var RP;
        const AP = this.anchorOf(PP);
        if (!AP) return 0;
        const {
          y: fP
        } = AP, sP = AP.x + (null !== (RP = this.labelOffsets.get(PP)) && void 0 !== RP ? RP : 0), SP = this.em, {
          halfWidth: GP,
          labelled: lP
        } = this.extentOf(PP), wP = fP - SP, IP = sP + GP;
        return fP + SP * (lP ? 6.2 : 3) < JP.top || wP > JP.bottom || IP < JP.left - 6 || sP - GP > JP.right ? 0 : Math.max(JP.left - 6 - IP, 6 - (sP - GP))
      }
      shiftOnScreen(PP) {
        var JP;
        const RP = this.anchorOf(PP);
        if (!RP) return 0;
        const {
          halfWidth: AP
        } = this.extentOf(PP), fP = RP.x + (null !== (JP = this.labelOffsets.get(PP)) && void 0 !== JP ? JP : 0), sP = fP + AP - (this.innerWidth - 6);
        return sP > 0 ? -sP : Math.max(0, 6 - (fP - AP))
      }
      runLabelAside(PP, JP) {
        var RP;
        let AP = null;
        for (let SP = 0; SP < PP.children.length; SP++) PP.children[SP].classList.contains("DirectionArrowLabel") && (AP = PP.children[SP]);
        if (!AP) return 0;
        const fP = PP.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(PP) : null,
          sP = (fP && this.api ? this.side.sideOf(this.api, {
            x: fP.x / this.innerWidth * 100,
            y: fP.y / this.innerHeight * 100
          }, JP, this.project) : 0) * this.halfWidthOf(AP);
        return sP !== (null !== (RP = this.sideLabels.get(AP)) && void 0 !== RP ? RP : 0) && (AP.style.transform = 0 === sP ? "" : `translateX(-50%) translateX(${sP}px)`, 0 === sP ? this.sideLabels.delete(AP) : this.sideLabels.set(AP, sP)), sP
      }
      extentOf(PP) {
        let JP = this.em,
          RP = !1;
        for (let AP = 0; AP < PP.children.length; AP++) {
          const fP = PP.children[AP],
            sP = fP.classList.contains("DirectionArrowLabel");
          RP ||= sP, (sP || fP.classList.contains("DirectionArrowDistance")) && (JP = Math.max(JP, this.halfWidthOf(fP)))
        }
        return {
          halfWidth: JP,
          labelled: RP
        }
      }
      halfWidthOf(PP) {
        let JP = this.halfWidths.get(PP);
        return void 0 === JP && (JP = PP.offsetWidth / 2, this.halfWidths.set(PP, JP), this.sizes.observe(PP), this.labels.add(PP)), JP
      }
      forgetGoneLabels() {
        for (const PP of this.labels) PP.isConnected || (this.sizes.unobserve(PP), this.halfWidths.delete(PP), this.labels.delete(PP))
      }
      anchorOf(PP) {
        const JP = PP.style.translate,
          RP = this.anchors.get(PP);
        if (RP && RP.translate === JP && RP.innerWidth === this.innerWidth && RP.innerHeight === this.innerHeight) return RP;
        const AP = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(JP);
        if (!AP) return null;
        const fP = {
          translate: JP,
          x: parseFloat(AP[1]) / 100 * this.innerWidth,
          y: parseFloat(AP[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(PP, fP), fP
      }
    }
    const Zx = "Baf2ArrowText";

    function nx(PP, JP) {
      const RP = PP.rows.find((PP => PP.current));
      return mP(PP.tutorial) && null !== RP && void 0 !== RP && RP.item && mf(RP) && aP(RP.item).includes(JP) ? RP.item : null
    }
    const Dx = new class {
      constructor(PP) {
        this.select = PP, this.picks = new Map
      }
      open(PP, JP, RP) {
        const AP = nx(JP, PP);
        null !== AP && this.pv(PP, AP, RP)
      }
      follow(PP, JP) {
        if (GP())
          for (const [RP, {
              item: AP,
              had: fP
            }] of this.picks) {
            const sP = nx(PP, RP);
            sP !== AP && (null !== sP && JP(AP) > fP ? this.pv(RP, sP, JP) : this.picks.delete(RP))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      pv(PP, JP, RP) {
        this.picks.set(PP, {
          item: JP,
          had: RP(JP)
        }), this.select(PP, JP)
      }
    }(Lf.p);

    function Tx(PP) {
      return JP => {
        let RP = 0;
        for (const AP of PP.getInventoryItems())(null === AP || void 0 === AP ? void 0 : AP.name) === JP && (RP += null === AP.amount ? 1 : Math.max(AP.amount, 0));
        return RP
      }
    }

    function hx(PP, JP, RP, AP) {
      PP.getClientOption(JP, "canCraft") && "inventory" !== ff.e.get("openInGameMenuName") && (Dx.open(RP, AP.get(), Tx(PP)), xf.m.lg("toggleMenu", `inventory|${RP}`))
    }
    let ax = null,
      Yx = !1;

    function ix(PP) {
      const JP = (0, Gs.d)();
      PP === ax && JP === Yx || (ax = PP, Yx = JP, (0, Lf.r)(function(PP, JP) {
        const RP = new Map;
        for (let AP = PP + 1; AP <= fP.length; AP++) {
          const fP = Ws(AP, PP, JP);
          if (fP)
            for (const JP of xP(AP).unlocks) RP.set(JP, {
              ...fP,
              stepsAway: AP - PP
            })
        }
        return RP
      }(PP, JP)))
    }

    function Wx() {
      return (0, Lf.w)(is(Object.keys(hP), Ds)), () => {
        (0, Lf.w)([])
      }
    }

    function mx(PP, JP, RP) {
      var AP, fP;
      const sP = PP.getTargetedBlock();
      if (!sP || ! function(PP, JP, RP) {
          if ("Chest" !== JP) return !1;
          const AP = PP.split("|")[0];
          if (!uJ(AP) || 0 === TJ[AP].outputSlots.length) return !1;
          const fP = Uz(PP);
          return RP[0] === fP[0] && RP[1] === fP[1] && RP[2] === fP[2]
        }(RP, null === (AP = PP.hsP(JP)) || void 0 === AP ? void 0 : AP.name, sP.normal)) return !1;
      const [SP, GP, lP] = sP.np, wP = PP.getBlockId(SP, GP, lP);
      return 0 === wP || !0 === (null === (fP = iP.f[wP]) || void 0 === fP ? void 0 : fP.canBePlacedOver)
    }
    var Ox = RP(40004);
    const rx = new Set(sR.d);
    class Xx {
      constructor(PP) {
        this.toasts = PP, this.lastAt = -1 / 0
      }
      onAltAction(PP, JP, RP) {
        const AP = PP.getTargetedBlock();
        if (!AP || function(PP) {
            const JP = PP.split("|")[0];
            return uJ(JP) || null !== vA(JP) || DP(JP) || sR.d.includes(JP)
          }(RP) && !rx.has(RP.split("|")[0])) return;
        const fP = PP.hsP(JP);
        if (!fP || !rx.has(fP.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const sP = fP.typeObj.id,
          [SP, GP, lP] = AP.np,
          wP = PP.getBlockId(SP, GP, lP),
          IP = iP.f[wP];
        (0 === wP || null !== IP && void 0 !== IP && IP.Tv || null !== IP && void 0 !== IP && IP.canBePlacedOver) && PP.isSolidToPlayerBlockId(sP) && PP.canModifyBlockAt(SP, GP, lP) && PP.CfP(SP, GP, lP, sP) && !PP.CfP(SP, GP, lP, sP, JP) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, KP.Ce)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, KP.M.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class ox {
      constructor(PP) {
        this.show = PP, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(PP, JP, RP) {
        var AP;
        if (!JP) return this.started = null, void this.gatedThisHold.clear();
        if (!PP) return void(this.started = null);
        const fP = `${PP.x},${PP.y},${PP.z},${PP.held}`;
        if (fP === this.started) return;
        this.started = fP;
        const sP = hA(PP.y) ? Wp(PP.block, PP.held, PP.level) : null;
        if (null === sP || this.gatedThisHold.has(fP)) return;
        this.gatedThisHold.add(fP);
        const SP = PP.block.split("|")[0];
        RP - (null !== (AP = this.hintedAt.get(SP)) && void 0 !== AP ? AP : -1 / 0) < 5e3 || (this.hintedAt.set(SP, RP), this.show({
          baf2ToastText: mp(sP, PP.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Nx = RP(36);

    function cx(PP, JP) {
      const RP = [...PP.baf2CoreBankPaused];
      for (const [fP] of PP.baf2CoreBanked) RP.push(fP);
      for (const SP of fP) {
        for (const {
            item: PP
          }
          of SP.cost) RP.push(PP);
        for (const PP of SP.newDeposits) RP.push(PP.block);
        for (const PP of SP.unlocks) RP.push(PP, YP(PP));
        SP.reward && RP.push(SP.reward);
        for (const {
            item: PP
          }
          of null !== (AP = null === (sP = SP.charge) || void 0 === sP ? void 0 : sP.items) && void 0 !== AP ? AP : []) {
          var AP, sP;
          RP.push(PP)
        }
      }
      return {
        message: PP,
        itemNames: JP([...new Set(RP)])
      }
    }
    const Fx = "baf2MultiblockGuide";
    const kx = new Map;
    const qx = function(PP, JP, RP, fP) {
      let {
        localPlayerId: sP
      } = fP;
      const SP = new tS,
        GP = new Xj,
        wP = new ej,
        IP = new kj(wP),
        gP = (PP, JP) => {
          JP ? IP.observe(PP) : IP.unobserve(PP)
        },
        jP = new Fj,
        vP = new Kj(gP),
        yP = PP => vP.covers(PP),
        zP = new lv;
      let pP;
      const xP = new pS(((PP, JP) => {
          pP.sendMessageToServer(PP, JP)
        })),
        LP = () => {
          xP.send("baf2QuestBookRequest", null)
        },
        ZP = PP => {
          xP.send(OP, PP)
        },
        nP = PP => function(PP, JP, RP) {
          const AP = {};
          for (const fP of RP) {
            let RP = kx.get(fP);
            void 0 === RP && (RP = PP.getItemStat(JP, fP, "displayName"), kx.set(fP, RP)), AP[fP] = RP
          }
          return AP
        }(pP, sP, PP),
        TP = new Tf(LP),
        hP = new Hv((() => ff.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        aP = new RI(xP, TP, hP),
        YP = new hv,
        WP = new Xx(hP),
        mP = new ox((PP => {
          hP.show(PP, PP.baf2ToastMs)
        })),
        XP = new ov(gP),
        oP = new Ap(XP),
        NP = new lS,
        cP = new ap,
        FP = new XS,
        kP = new dv({
          read: () => !1 !== Nx.h.getItem(Fx),
          write: PP => {
            Nx.h.setItem(Fx, PP)
          }
        }),
        qP = new jy(kP),
        eP = new zy(kP),
        dP = new cy(kP, (PP => function(PP, JP) {
          const RP = OG(JP.w, JP.h, JP.d),
            AP = new Uint8Array(RP);
          for (let fP = 0; fP < RP; fP++) {
            const RP = Gy(PP, dR(JP, CR(JP, fP)));
            AP[fP] = null === RP ? 0 : YG(RP)
          }
          return AP
        }(pP, PP)), ZP),
        QP = new Fy(kP, ZP),
        CP = new oy,
        MP = (PP, JP) => {
          let [RP, AP, fP] = PP;
          CP.answered(JP) || hP.show({
            baf2ToastText: [(0, KP.Ce)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: RP,
                h: AP,
                d: fP
              }
            }, KP.M.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      dP.onSizeNotTaken(MP), QP.onSizeNotTaken(MP);
      const UP = new dy,
        tP = new Zz(kP),
        EP = new Dz,
        uP = new oz(EP),
        PJ = new Cz,
        RJ = new fp,
        AJ = new yp(RJ),
        fJ = new hp(RJ),
        GJ = RJ.lookSource(),
        lJ = new ep({
          handles: PP => GJ.handles(PP) || PP === BP,
          line: (PP, JP) => PP === BP ? function(PP, JP, RP) {
            var AP;
            const fP = VP(null === (AP = JP.at(RP)) || void 0 === AP ? void 0 : AP.item);
            return null === fP ? {
              key: `${Fp}lookFarmEmpty`
            } : {
              key: PP.blockIdToBlockName(PP.getBlockId(RP[0], RP[1], RP[2])).endsWith("|Running") ? `${Fp}lookFarmRunning` : `${Fp}lookFarmWaiting`,
              keys: {
                mob: bP(fP)
              }
            }
          }(pP, XP, JP) : GJ.line(PP, JP),
          version: () => GJ.version() + XP.version()
        }, (PP => xy(kP.all(), PP, (PP => Gy(pP, PP)))), (() => TP.get().tier)),
        wJ = new sz,
        IJ = new Px,
        jJ = new Sx,
        vJ = Sx.blade(),
        yJ = new yx,
        zJ = new iv,
        pJ = new Hx,
        LJ = new Ix,
        HJ = new wx;
      let ZJ = -1 / 0,
        nJ = -1 / 0,
        DJ = -1 / 0;
      const hJ = () => {
          xP.send(JJ, {
            baf2IslandsAction: "close"
          }), DJ = Date.now()
        },
        aJ = [];

      function YJ(PP) {
        var JP, RP, AP, fP, sP, SP, lP;
        "core" === (null === (JP = GP.get()) || void 0 === JP ? void 0 : JP.kind) && "core" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send(HP, {
          baf2CoreAction: "close"
        }), "power" === (null === (RP = GP.get()) || void 0 === RP ? void 0 : RP.kind) && "power" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send("baf2PowerClose", null), "water" === (null === (AP = GP.get()) || void 0 === AP ? void 0 : AP.kind) && "water" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send(sJ.D, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (fP = GP.get()) || void 0 === fP ? void 0 : fP.kind) && "terminal" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send(SJ, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (sP = GP.get()) || void 0 === sP ? void 0 : sP.kind) && "islands" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && hJ();
        const wP = RJ.getStatus();
        "collider" === (null === (SP = GP.get()) || void 0 === SP ? void 0 : SP.kind) && "collider" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && wP && xP.send(gJ, {
          baf2ColAt: wP.baf2ColAt,
          baf2ColAction: "close"
        });
        const IP = PP => "reactor" === PP || "battery" === PP;
        if (IP(null === (lP = GP.get()) || void 0 === lP ? void 0 : lP.kind) && !IP(null === PP || void 0 === PP ? void 0 : PP.kind)) {
          var gP, jP, vP;
          const PP = "reactor" === (null === (gP = GP.get()) || void 0 === gP ? void 0 : gP.kind) ? null === (jP = dP.get()) || void 0 === jP ? void 0 : jP.status.baf2RxAt : null === (vP = QP.get()) || void 0 === vP ? void 0 : vP.status.baf2BatAt;
          PP && ZP(rP(PP, "close"))
        }
        "quests" === (null === PP || void 0 === PP ? void 0 : PP.kind) && LP(), GP.set(PP), null === PP && YP.release()
      }

      function iJ() {
        (0, Af.q)(), YJ(null)
      }
      let WJ = new Set,
        mJ = !1;
      const OJ = {
        onCreate: PP => {
          pP = PP, pP.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const JP of xJ) {
            const PP = TJ[JP].inputSlots ? IG(SP) : GG(JP, SP, NP, xP);
            aJ.push((0, Jf.c)(JP, PP))
          }
          aJ.push((0, Af.R)((0, AP.createElement)(AP.Fragment, null, (0, AP.createElement)(Cj, {
            controller: vP
          }), (0, AP.createElement)(Fv, {
            store: XP
          }), (0, AP.createElement)(Kp, {
            store: lJ
          }), (0, AP.createElement)(xv, {
            store: TP
          }), (0, AP.createElement)(Dv, {
            store: hP
          }), (0, AP.createElement)(av, {
            store: YP
          }), (0, AP.createElement)(mv, {
            store: zJ
          }), (0, AP.createElement)(ey, {
            store: UP
          }), (0, AP.createElement)(Tz, {
            store: EP
          })), {
            content: (0, AP.createElement)(oj, {
              requests: xP,
              store: GP,
              power: NP,
              water: FP,
              reactor: dP,
              battery: QP,
              collider: RJ,
              terminal: cP,
              quests: TP,
              tutorial: aP,
              close: Af.s,
              leave: () => {
                YP.dropHeld(), (0, Af.q)()
              },
              askIslands: () => {
                DJ = -1 / 0, ZJ = Date.now(), xP.send(JJ, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Af.q)(), ff.e.set({
                  openEverythingMenuName: JR.r.SOCIAL
                })
              },
              showCore: PP => {
                YJ({
                  kind: "core",
                  core: PP
                }), xP.send(HP, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              YJ(null)
            }
          })), aJ.push((0, Rf.B)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              YJ({
                kind: "quests"
              }), (0, Af.E)()
            }
          })), aJ.push(function(PP, JP) {
            let RP = null,
              AP = () => {};
            const fP = JP => {
              var fP;
              let {
                tutorial: sP,
                tutorialKnown: SP
              } = JP;
              (null === (fP = RP) || void 0 === fP ? void 0 : fP.tutorial) === sP && RP.tutorialKnown === SP || (RP = {
                tutorial: sP,
                tutorialKnown: SP
              }, AP = (0, Rf.B)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: PI[sP],
                icon: {
                  kind: "icon",
                  name: uw[sP]
                },
                iconOnly: !0,
                disabled: !SP,
                className: "Baf2TutorialButton",
                onClick: () => {
                  PP.next()
                }
              }))
            };
            fP(JP.get());
            const sP = xf.m.subscribe(Zf, fP);
            return () => {
              xf.m.unsubscribe(sP), AP()
            }
          }(aP, TP)), mJ = !1, aJ.push((0, Gs.h)((() => {
            null !== ax && ix(ax)
          }))), aJ.push(Wx()), aJ.push(function() {
            const PP = xf.m.subscribe(Zf, qf),
              JP = () => {
                if (kf) {
                  const PP = kf;
                  kf = null, (0, Lf.u)(PP)
                }
              },
              RP = xf.m.subscribe("toggleMenu", (PP => {
                "inventory" === (null === PP || void 0 === PP ? void 0 : PP.split("|")[0]) && JP()
              })),
              AP = xf.m.subscribe("appManagerUpdated|openInGameMenuName", (PP => {
                "inventory" === PP && JP()
              }));
            return () => {
              xf.m.unsubscribe(PP), xf.m.unsubscribe(RP), xf.m.unsubscribe(AP)
            }
          }()), aJ.push(function(PP) {
            const JP = Tx(PP),
              RP = xf.m.subscribe(Zf, (PP => {
                Dx.follow(PP, JP)
              }));
            return () => {
              xf.m.unsubscribe(RP), Dx.clear()
            }
          }(pP)), aJ.push(function() {
            const PP = document.documentElement,
              JP = (0, Iv.d)(".InvenBodyRight", [], (() => {
                const JP = document.querySelector(".InvenBodyRight");
                JP && PP.style.setProperty("--baf2-backpack-width", `${JP.offsetWidth}px`)
              }));
            return () => {
              JP(), PP.style.removeProperty("--baf2-backpack-width")
            }
          }()), aJ.push(function() {
            const PP = document.documentElement;
            return PP.classList.add(Zx), () => {
              PP.classList.remove(Zx)
            }
          }()), aJ.push((() => {
            IP.dispose(), wP.dispose()
          })), zP.start(pP), aJ.push((() => {
            zP.dispose(), yJ.dispose(), oP.dispose()
          }))
        },
        onClose: () => {
          (0, Lf.u)([]), kf = null, Ff = new Set, ax = null, (0, Lf.r)(new Map), kx.clear();
          for (const PP of aJ) PP();
          TP.dispose(), lJ.dispose(), hP.dispose(), YP.dispose(), wJ.dispose(), IJ.dispose(pP), qP.dispose(pP), eP.dispose(pP), tP.dispose(pP), uP.dispose(pP), EP.dispose(), PJ.dispose(), kP.dispose(), dP.dispose(), QP.dispose(), UP.dispose(), jJ.dispose(), vJ.dispose(), zJ.dispose(), AJ.dispose(pP), fJ.dispose(pP), RJ.dispose(), pJ.dispose()
        },
        onAfterRender: (PP, JP) => {
          var RP, AP, fP;
          try {
            zP.onAfterRender(JP)
          } catch (wP) {
            console.error("Error drawing BAF2 belt items", wP)
          }
          try {
            yJ.onAfterRender(pP, sP)
          } catch (wP) {
            console.error("Error drawing BAF2 jet flames", wP)
          }
          mJ || (mJ = !0, xP.send("baf2ClientReady", null));
          const SP = pP.getPositionView(sP);
          vP.onAfterRender(JP, SP, jP), XP.onAfterRender(JP, SP, jP, yP), IP.run(jP), wJ.onAfterRender(pP, SP), IJ.onAfterRender(pP, SP), oP.onAfterRender(pP, SP), qP.onAfterRender(pP, SP), eP.onAfterRender(pP, sP, SP), tP.onAfterRender(pP, sP, SP), uP.onAfterRender(pP, sP), PJ.onAfterRender(pP, SP), TP.onPlayerY(SP[1]), AJ.onAfterRender(pP), fJ.onAfterRender(pP, sP, SP);
          const lP = pP.getTargetedBlock();
          lJ.onAfterRender(pP, sP, null !== (RP = null === lP || void 0 === lP ? void 0 : lP.BJP) && void 0 !== RP ? RP : 0, null !== (AP = null === lP || void 0 === lP ? void 0 : lP.position) && void 0 !== AP ? AP : null), pJ.onAfterRender(pP, JP), mP.onMining(function(PP, JP) {
            var RP, AP;
            const fP = PP.getMiningBlock();
            if (!fP) return null;
            const sP = (0, iP.d)(PP.getBlockId(fP[0], fP[1], fP[2])),
              SP = null !== (RP = null === (AP = PP.hsP(JP)) || void 0 === AP ? void 0 : AP.name) && void 0 !== RP ? RP : null,
              GP = PP.getItemStat(JP, sP.split("|")[0], "harvestLevel");
            return {
              block: sP,
              x: fP[0],
              y: fP[1],
              z: fP[2],
              held: SP,
              level: GP
            }
          }(pP, sP), pP.isMining(), performance.now()), "dropMap" === (null === (fP = GP.get()) || void 0 === fP ? void 0 : fP.kind) && hA(SP[1]) && iJ()
        },
        onPlayerChangeBlock: (PP, JP, RP, AP, fP, SP) => {
          PP === sP && function(PP, JP, RP, AP, fP, sP, SP) {
            const GP = lx(sP, SP, PP.isPlayerCrouching(JP));
            if (null === GP) return;
            if (PP.Vp(RP, AP, fP, GP), !PP.getClientOption(JP, "canPickUpItems")) return;
            const lP = bJ[GP.split("|")[0]];
            var wP, IP, gP;
            void 0 !== lP && (wP = PP.getInventoryItems(), IP = lP, gP = Kv.d.maxItemStackSize, PP.getInventoryFreeSlotCount(JP) > 0 || wP.some((PP => null !== PP && PP.name === IP && null !== PP.amount && PP.amount < gP))) && PP.playSound(JP, (0, Ox.h)("pickUp"), .5, 1)
          }(pP, PP, JP, RP, AP, fP, SP)
        },
        onPlayerAltAction: (PP, JP, RP, AP, fP) => {
          var SP, GP;
          if (!pP.getClientOption(sP, "canPickUpItems")) return;
          const lP = null !== (SP = null === (GP = pP.hsP(sP)) || void 0 === GP ? void 0 : GP.name) && void 0 !== SP ? SP : null,
            wP = function(PP, JP) {
              const RP = PP.split("|")[0];
              return DP(RP) && JP !== CA && "Sky Pack" !== JP ? RP : null
            }(fP, lP);
          if (null !== wP) return void(LJ.tap(wP, performance.now()) && hx(pP, sP, wP, TP));
          if (!WA(lP)) return;
          const IP = HJ.isNewPress(performance.now()),
            gP = function(PP, JP, RP) {
              return !WA(JP) || RP ? null : kA(PP)
            }(fP, lP, pP.isPlayerCrouching(sP));
          null !== gP && IP && pP.Vp(JP, RP, AP, gP)
        },
        onPlayerAttemptAltAction: (PP, JP, RP, AP, fP) => {
          if (function(PP, JP, RP, AP, fP) {
              "Workbench" === AP.split("|")[0] && PP.getClientOption(RP, "canCraft") && (Dx.open("Workbench", fP.get(), Tx(PP)), JP.send("baf2WorkbenchOpened", null))
            }(pP, xP, sP, fP, TP), mx(pP, sP, fP)) return "preventAction";
          WP.onAltAction(pP, sP, fP)
        },
        onReceivedMessageFromServer: (PP, JP) => {
          if ("baf2MachineStatus" === PP) {
            var RP, AP, fP, wP, IP, gP, jP, yP, LP, HP, ZP, DP, aP, iP, WP, mP;
            const PP = JP,
              sP = PP.baf2MachineTaught;
            SP.set(PP.baf2MachinePos, {
              status: PP.baf2MachineStatus,
              power: null !== (RP = PP.baf2MachinePower) && void 0 !== RP ? RP : null,
              opLeftMs: null !== (AP = PP.baf2MachineOpLeftMs) && void 0 !== AP ? AP : null,
              dug: PP.baf2MachineYield ? {
                item: PP.baf2MachineYield,
                name: nP([PP.baf2MachineYield])[PP.baf2MachineYield]
              } : null,
              powerCap: null !== (fP = PP.baf2MachinePowerCap) && void 0 !== fP ? fP : null,
              powerRates: null !== (wP = PP.baf2MachinePowerRates) && void 0 !== wP ? wP : null,
              coupled: !0 === PP.baf2MachineCoupled,
              couplerLevel: null !== (IP = PP.baf2MachineCoupler) && void 0 !== IP ? IP : 1,
              taught: sP,
              taughtName: sP ? nP([sP])[sP] : null,
              tier: null !== (gP = PP.baf2MachineTier) && void 0 !== gP ? gP : null,
              input: null !== (jP = PP.baf2MachineInput) && void 0 !== jP ? jP : null,
              inertCoupler: null !== (yP = PP.baf2MachineInertCoupler) && void 0 !== yP ? yP : null,
              inputShort: null !== (LP = PP.baf2MachineInputShort) && void 0 !== LP ? LP : null,
              field: null !== (HP = PP.baf2MachineField) && void 0 !== HP ? HP : null,
              noSeeds: !0 === PP.baf2MachineNoSeeds,
              fuelFed: !0 === PP.baf2MachineFuelFed,
              fuelFeeds: !0 === PP.baf2MachineFuelFeeds,
              coreFull: !0 === PP.baf2MachineCoreFull,
              waterUnpowered: !0 === PP.baf2MachineWaterUnpowered,
              powerShort: !0 === PP.baf2MachinePowerShort,
              powerWait: !0 === PP.baf2MachinePowerWait,
              reactorPowered: !0 === PP.baf2MachineReactorPowered,
              fuelLeftMs: null !== (ZP = PP.baf2MachineFuelLeftMs) && void 0 !== ZP ? ZP : null,
              burning: null !== (DP = PP.baf2MachineBurning) && void 0 !== DP ? DP : null,
              fuelKeep: null !== (aP = PP.baf2MachineFuelKeep) && void 0 !== aP ? aP : null,
              water: null !== (iP = PP.baf2MachineWater) && void 0 !== iP ? iP : null,
              farm: null !== (WP = PP.baf2MachineFarm) && void 0 !== WP ? WP : null,
              cryo: null !== (mP = PP.baf2MachineCryo) && void 0 !== mP ? mP : null
            })
          } else if ("baf2StationOpen" === PP) {
            const PP = JP.baf2Station;
            LJ.consumeServerOpen(PP, performance.now()) || hx(pP, sP, PP, TP)
          } else if ("baf2Power" === PP) {
            const PP = JP;
            NP.set(PP), PP.baf2PowerOpen && (YJ({
              kind: "power"
            }), (0, Af.E)())
          } else if (PP === sJ.B) {
            const PP = JP;
            FP.set(PP), PP.baf2WaterOpen && (YJ({
              kind: "water"
            }), (0, Af.E)())
          } else if ("baf2RxPlans" === PP) {
            var OP, rP, oP;
            const PP = JP;
            kP.Up(PP);
            const RP = new Set(PP.baf2RxPlanList.map((PP => {
              let [JP, RP, AP] = PP;
              return `${JP},${RP},${AP}`
            })));
            UP.retain(RP);
            const AP = null === (OP = GP.get()) || void 0 === OP ? void 0 : OP.kind,
              fP = "reactor" === AP ? null === (rP = dP.get()) || void 0 === rP ? void 0 : rP.status.baf2RxAt : "battery" === AP ? null === (oP = QP.get()) || void 0 === oP ? void 0 : oP.status.baf2BatAt : void 0;
            fP && WJ.has(fP.join(",")) && !RP.has(fP.join(",")) && iJ(), WJ = RP
          } else if ("baf2RxStatus" === PP) {
            const PP = JP;
            dP.set(PP), PP.baf2RxOpen && (YJ({
              kind: "reactor"
            }), (0, Af.E)())
          } else if ("baf2BatStatus" === PP) {
            const PP = JP;
            QP.set(PP), PP.baf2BatOpen && (YJ({
              kind: "battery"
            }), (0, Af.E)())
          } else if ("baf2RxAlarm" === PP) UP.Up(JP);
          else if ("baf2Bomb" === PP) EP.Up(JP, pP.getPositionView(sP));
          else if ("baf2Fallout" === PP) PJ.Up(JP);
          else if ("baf2ColBeams" === PP) RJ.onBeams(JP);
          else if ("baf2ColStatus" === PP) {
            const PP = JP;
            var qP, eP;
            if (RJ.onStatus(PP), PP.baf2ColOpen) RJ.onOpen(null !== (qP = null === (eP = pP.hsP(sP)) || void 0 === eP ? void 0 : eP.name) && void 0 !== qP ? qP : null), YJ({
              kind: "collider"
            }), (0, Af.E)()
          } else if ("baf2Terminal" === PP) {
            const PP = JP;
            var KP;
            if (cP.apply(PP)) PP.baf2TermReset && (YJ({
              kind: "terminal"
            }), (0, Af.E)());
            else "terminal" === (null === (KP = GP.get()) || void 0 === KP ? void 0 : KP.kind) && (GP.set(null), (0, Af.q)())
          } else if ("baf2Core" === PP) {
            var BP;
            const PP = JP;
            if (lP(!0 === PP.baf2CoreNuclear), function(PP, JP) {
                return "core" === (null === PP || void 0 === PP ? void 0 : PP.kind) && JP.baf2CoreTier > PP.core.message.baf2CoreTier
              }(GP.get(), PP)) return void(0, Af.q)();
            if (PP.baf2CoreRefresh && "core" !== (null === (BP = GP.get()) || void 0 === BP ? void 0 : BP.kind)) return;
            YJ({
              kind: "core",
              core: cx(PP, nP)
            }), PP.baf2CoreRefresh || (0, Af.E)()
          } else if ("baf2WrenchUndo" === PP) {
            const {
              baf2WrenchPos: PP,
              baf2WrenchBlock: RP
            } = JP;
            pP.Vp(PP[0], PP[1], PP[2], RP)
          } else if ("baf2Toast" === PP) {
            const PP = JP;
            CP.heard(performance.now(), PP.baf2ToastMs), hP.show(PP)
          } else if ("baf2Area" === PP) YP.arrive(JP, null !== GP.get());
          else if ("baf2Quest" === PP) {
            const PP = JP;
            lP(!0 === PP.baf2QuestNuclear), TP.set(PP, function(PP, JP) {
              var RP, AP, fP, sP, SP;
              const GP = [];
              for (const [, , IP, , , , , , gP, jP] of PP.baf2QuestSteps) null !== IP && GP.push(IP), GP.push(...null !== gP && void 0 !== gP ? gP : [], ...null !== jP && void 0 !== jP ? jP : []);
              PP.baf2QuestReward && GP.push(PP.baf2QuestReward);
              const lP = null === (RP = PP.baf2QuestSide) || void 0 === RP ? void 0 : RP[2][2];
              lP && GP.push(lP), GP.push(...null !== (AP = null === (fP = PP.baf2QuestSide) || void 0 === fP ? void 0 : fP[2][8]) && void 0 !== AP ? AP : [], ...null !== (sP = null === (SP = PP.baf2QuestSide) || void 0 === SP ? void 0 : SP[2][9]) && void 0 !== sP ? sP : []);
              for (const [IP] of null !== (wP = PP.baf2QuestAlso) && void 0 !== wP ? wP : []) {
                var wP;
                GP.push(IP)
              }
              return JP(GP)
            }(PP, nP)), ix(PP.baf2QuestTier)
          } else if ("baf2Route" === PP) ! function(PP, JP) {
            let {
              baf2RouteCells: RP,
              baf2RouteInto: AP
            } = JP;
            0 !== RP.length && AP ? PP.setRouteChevrons({
              cells: RP.map(((PP, JP) => {
                const [fP, , sP] = function(PP, JP, RP) {
                  const AP = RP + 1 < PP.length ? PP[RP + 1] : JP;
                  return [AP[0] - PP[RP][0], 0, AP[2] - PP[RP][2]]
                }(RP, AP, JP);
                return {
                  pos: PP,
                  way: [fP, sP]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : PP.setRouteChevrons(null)
          }(pP, JP);
          else if ("baf2QuestBook" === PP) TP.setBook(JP);
          else if ("baf2Stalls" === PP) vP.set(JP.baf2StallCells);
          else if (PP === sR.l) zP.onMoves(JP);
          else if (PP === sR.g) zP.onLines(JP);
          else if ("baf2Labels" === PP) XP.Up(JP);
          else if ("baf2DropMap" === PP) YJ({
            kind: "dropMap",
            dropMap: JP
          }), (0, Af.E)();
          else if ("baf2Islands" === PP) {
            var MP, tP;
            const PP = JP;
            if (xP.syncIslandEdits(PP.baf2IslandsAnswered), !PP.baf2IslandsOpen && "islands" !== (null === (MP = GP.get()) || void 0 === MP ? void 0 : MP.kind)) return;
            if (PP.baf2IslandsOpen) {
              var bP, VP;
              const JP = ff.e.get("openEverythingMenuName"),
                RP = "other" !== (lJ = {
                  askedAtMs: ZJ,
                  reaskedAtMs: nJ,
                  nowMs: Date.now(),
                  panel: null !== (bP = null === (VP = GP.get()) || void 0 === VP ? void 0 : VP.kind) && void 0 !== bP ? bP : null,
                  inGameMenu: ff.e.get("openInGameMenuName"),
                  everythingMenu: null === JP ? null : JP === JR.r.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== PP.baf2IslandsFocusInvite
                }).everythingMenu && (!!lJ.focusInvite || "islands" === lJ.panel && "clientGame" === lJ.inGameMenu || !(lJ.nowMs - lJ.reaskedAtMs < Hf.b) && (lJ.nowMs - lJ.askedAtMs < Hf.b ? "core" === lJ.panel && "clientGame" === lJ.inGameMenu && null === lJ.everythingMenu : "shop" === lJ.everythingMenu || null === lJ.inGameMenu));
              if (ZJ = -1 / 0, nJ = -1 / 0, !RP) return void hJ()
            }
            const RP = (AJ = PP.baf2IslandsOpen, fJ = "islands" === (null === (tP = GP.get()) || void 0 === tP ? void 0 : tP.kind), SJ = DJ, GJ = Date.now(), AJ && !fJ && GJ - SJ < Hf.b);
            YJ({
              kind: "islands",
              islands: PP,
              arrivedAtMs: Date.now(),
              backToCore: lw(GP.get())
            }), RP && (DJ = -1 / 0, nJ = Date.now(), xP.send(JJ, {
              baf2IslandsAction: "open"
            })), PP.baf2IslandsOpen && ("clientGame" !== ff.e.get("openInGameMenuName") && (0, sf.f)(), (0, Af.E)())
          } else if ("baf2CoopTransfer" === PP) {
            var uP;
            const PP = JP;
            PP.baf2TransferOn ? (YJ({
              kind: "transfer",
              transfer: PP,
              arrivedAtMs: Date.now()
            }), (0, Af.E)()) : "transfer" === (null === (uP = GP.get()) || void 0 === uP ? void 0 : uP.kind) && (0, Af.q)()
          } else "baf2IslandLeft" === PP ? (YP.dropHeld(), null !== GP.get() && iJ(), "inventory" === ff.e.get("openInGameMenuName") && (0, sf.f)()) : "baf2Arc" === PP ? jJ.Up(pP, JP) : "baf2Blade" === PP ? vJ.onBlade(pP, JP) : "baf2JetFlame" === PP ? yJ.Up(pP, JP) : "baf2GearPower" === PP && zJ.Up(JP);
          var AJ, fJ, SJ, GJ, lJ
        }
      };
      return OJ
    }
  },
  42423: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      f: () => GP
    });
    var AP = RP(457),
      fP = RP(37124),
      sP = RP(5441);

    function SP(PP) {
      const JP = (0, sP.b)(PP);
      return (0, AP.gc)(PP, void 0 === JP ? void 0 : (0, fP.displayNameOf)(JP))
    }

    function GP(PP, JP) {
      return PP(SP(JP))
    }
  },
  42452: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      const AP = new Set,
        fP = new ResizeObserver(RP),
        sP = () => {
          const JP = new Set(document.querySelectorAll(PP));
          let sP = !1;
          for (const PP of AP) JP.has(PP) || (fP.unobserve(PP), AP.delete(PP), sP = !0);
          for (const PP of JP) AP.has(PP) || (fP.observe(PP), SP.observe(PP, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), AP.add(PP));
          sP && RP()
        },
        SP = new MutationObserver((JP => {
          JP.some((PP => "attributes" === PP.type)) && RP(), JP.some((JP => function(PP, JP, RP) {
            if ("childList" !== PP.type) return !1;
            for (const AP of PP.addedNodes)
              if (AP instanceof Element && (AP.matches(JP) || AP.querySelector(JP))) return !0;
            for (const AP of PP.removedNodes)
              if (AP instanceof Element)
                for (const PP of RP)
                  if (AP.contains(PP)) return !0;
            return !1
          }(JP, PP, AP))) && sP()
        }));
      SP.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const GP of JP) fP.observe(GP);
      return window.addEventListener("resize", RP), sP(), RP(), () => {
        fP.disconnect(), SP.disconnect(), window.removeEventListener("resize", RP)
      }
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  42439: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP
    });
    var AP = RP(42437);
    const fP = 5,
      sP = [0, 0, 0],
      SP = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function GP(PP, JP, RP, GP, lP, wP) {
      let [IP, gP, jP] = GP;
      const vP = (IP + .5 - RP[0]) ** 2 + (gP - RP[1]) ** 2 + (jP + .5 - RP[2]) ** 2;
      let yP = null;
      vP <= wP ** 2 && (sP[0] = IP + .5, sP[1] = gP + lP, sP[2] = jP + .5, yP = JP.projectWorldPosToViewport(sP));
      const zP = null !== yP && yP.x > -fP && yP.x < 100 + fP && yP.y > -fP && yP.y < 100 + fP;
      return (0, AP.e)(PP, !zP), zP ? (SP.x = yP.x, SP.y = yP.y, SP.distSq = vP, SP) : null
    }
  },
  42428: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => GP,
      h: () => SP
    });
    var AP = RP(1227);
    const fP = "(max-height: 420px), (max-width: 650px)";

    function sP() {
      return (0, AP.d)(fP)
    }

    function SP(PP) {
      return (0, AP.i)(fP, PP)
    }

    function GP() {
      return (0, AP.g)(fP)
    }
  },
  42437: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => sP
    });
    const AP = new WeakMap;

    function fP(PP) {
      let JP = AP.get(PP);
      return JP || (JP = {
        hidden: PP.hidden,
        x: NaN,
        y: NaN
      }, AP.set(PP, JP)), JP
    }

    function sP(PP, JP) {
      const RP = fP(PP);
      RP.hidden !== JP && (RP.hidden = JP, PP.hidden = JP)
    }

    function SP(PP, JP, RP) {
      const AP = fP(PP);
      AP.x === JP && AP.y === RP || (AP.x = JP, AP.y = RP, PP.style.translate = `${JP}vw ${RP}vh`)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);