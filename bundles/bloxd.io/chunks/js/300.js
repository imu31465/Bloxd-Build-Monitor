export const id = 300;
export const ids = [300];
export const modules = {
  41536: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      d: () => uF,
      g: () => iF,
      j: () => oF,
      k: () => GF,
      m: () => kF,
      n: () => rF
    });
    const KF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sF = [0, 1, 2, 0, 2, 3],
      AF = [4, 5];

    function uF(FF, cF, IF, KF, sF) {
      for (let uF = 0; uF < 6; uF++) AF.includes(uF) === sF && QF(FF, cF, IF, KF, uF)
    }

    function iF(FF, cF, IF, KF) {
      for (let sF = 0; sF < 6; sF++) QF(FF, cF, IF, KF, sF)
    }

    function bF(FF, cF, IF, KF, sF) {
      for (let AF = 0; AF < 3; AF++) {
        const [uF, bF] = [(AF + 1) % 3, (AF + 2) % 3];
        for (const oF of [-1, 1])
          for (const rF of [-1, 1]) {
            const GF = [IF[0], IF[1], IF[2]];
            GF[uF] += oF * KF[uF] / 2, GF[bF] += rF * KF[bF] / 2;
            const kF = [sF, sF, sF];
            kF[AF] = KF[AF] + sF, iF(FF, cF, GF, kF)
          }
      }
    }

    function oF(FF, cF, IF, AF, uF) {
      for (let iF = 0; iF < 6; iF++)
        for (const bF of [0, 1]) {
          const [oF, rF, GF] = [bF + 2, bF + 1, (bF + 3) % 4], kF = FF.length / 3;
          for (const [cF, sF] of [
              [bF, rF],
              [oF, rF],
              [oF, GF],
              [bF, GF]
            ])
            for (let bF = 0; bF < 3; bF++) {
              const oF = KF[3 * (4 * iF + cF) + bF],
                rF = KF[3 * (4 * iF + sF) + bF];
              FF.push((oF + (rF - oF) * uF) * AF / 2 + IF[bF])
            }
          for (const FF of sF) cF.push(kF + FF)
        }
    }

    function rF(FF, cF, IF) {
      const KF = [cF[0] - FF[0], cF[1] - FF[1], cF[2] - FF[2]],
        sF = [(FF[0] + cF[0]) / 2, (FF[1] + cF[1]) / 2, (FF[2] + cF[2]) / 2],
        AF = [];
      for (let uF = 0; uF < 3; uF++) {
        const iF = (uF + 1) % 3,
          bF = (uF + 2) % 3;
        for (const oF of [FF[iF], cF[iF]])
          for (const rF of [FF[bF], cF[bF]]) {
            const FF = [0, 0, 0],
              cF = [IF, IF, IF];
            FF[uF] = sF[uF], cF[uF] = KF[uF] + IF, FF[iF] = oF, FF[bF] = rF, AF.push([FF, cF])
          }
      }
      return AF
    }

    function GF(FF, cF, IF) {
      const KF = cF[0][0],
        sF = [],
        AF = [];
      for (const [uF, bF] of cF) iF(sF, AF, [uF[0] - KF[0], uF[1] - KF[1], uF[2] - KF[2]], bF);
      return FF.createGameMesh({
        positions: sF,
        indices: AF
      }, IF, KF)
    }

    function kF(FF, cF, IF, KF) {
      const sF = [],
        AF = [];
      for (const [uF, bF, oF, rF, GF, kF] of cF) iF(sF, AF, [rF + .5, GF + .5, kF + .5], [uF, bF, oF]);
      return FF.createGameMesh({
        positions: sF,
        indices: AF
      }, IF, KF)
    }

    function QF(FF, cF, IF, AF, uF) {
      let [iF, bF, oF] = IF, [rF, GF, kF] = AF;
      const QF = FF.length / 3;
      for (let sF = 4 * uF; sF < 4 * uF + 4; sF++) FF.push(KF[3 * sF] * rF / 2 + iF, KF[3 * sF + 1] * GF / 2 + bF, KF[3 * sF + 2] * kF / 2 + oF);
      for (const KF of sF) cF.push(QF + KF)
    }
  },
  41495: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => OJ
    });
    var KF = IF(83);
    const sF = [{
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
      AF = 10;
    let uF = !0;

    function iF() {
      return uF
    }

    function bF(FF) {
      uF = FF
    }
    const oF = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function rF() {
      return uF ? sF.length : AF
    }

    function GF(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = sF[FF - 1]) || void 0 === IF ? void 0 : IF.reactorTier) && void 0 !== cF ? cF : 0
    }

    function kF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GF(FF) > 0;
      return IF && !uF ? "hidden" : FF <= cF ? "open" : IF ? cF < 5 ? "hidden" : cF < AF ? "teaser" : "locked" : "locked"
    }

    function QF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: KF,
        n: sF
      } = BF(FF);
      return {
        key: cF[KF],
        params: {
          [KF]: IF ? String(sF) : sF
        }
      }
    }
    const YF = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function zF(FF, cF) {
      return GF(FF) > 0 && cF < AF
    }

    function BF(FF) {
      const cF = GF(FF);
      if (cF > 0) return {
        kind: "atomic",
        n: cF,
        short: `A${cF}`
      };
      const IF = function(FF) {
        return FF >= 6 && FF <= 10 ? FF - 6 + 1 : 0
      }(FF);
      return IF > 0 ? {
        kind: "stage",
        n: IF,
        short: `S${IF}`
      } : {
        kind: "tier",
        n: FF,
        short: String(FF)
      }
    }

    function JF(FF) {
      return sF[Math.max(1, Math.min(FF, sF.length)) - 1]
    }

    function SF(FF, cF) {
      return FF < cF ? function(FF) {
        var cF;
        return null !== (cF = sF[FF]) && void 0 !== cF ? cF : null
      }(FF) : null
    }
    const VF = "baf2CoreRequest";

    function tF(FF) {
      var cF;
      return null !== (cF = FF.baf2CoreOpen) && void 0 !== cF ? cF : AF
    }
    const RF = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function pF(FF) {
      return RF.includes(FF)
    }
    const fF = (FF, cF) => cF.map((cF => [cF, [FF]])),
      MF = Object.fromEntries([...fF("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...fF("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...fF("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...fF("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...fF("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...fF("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...fF("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...fF("Parts Bench", ["Focus Lens"]), ...fF("Machine Bench", ["Laser", "Collider"]), ...fF("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...fF("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...fF("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...fF("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...fF("Tool Bench", ["Mob Cage"]), ...fF("Tool Bench", ["Pocket Terminal"]), ...fF("Tool Bench", ["Comet Beacon"]), ...fF("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function eF(FF) {
      var cF;
      return null !== (cF = MF[FF]) && void 0 !== cF ? cF : ["Workbench"]
    }

    function DF(FF) {
      return eF(FF)[0]
    }
    sF.slice(1).map(((FF, cF) => `Core Tier ${cF+2}`));
    var LF = IF(11284);
    const CF = ["on", "hud", "off"];

    function xF(FF) {
      return "on" === FF
    }
    const aF = "baf2RxRequest";

    function qF(FF, cF) {
      for (var IF = arguments.length, KF = new Array(IF > 2 ? IF - 2 : 0), sF = 2; sF < IF; sF++) KF[sF - 2] = arguments[sF];
      return {
        baf2RxAt: [FF[0], FF[1], FF[2]],
        baf2RxVerb: cF,
        baf2RxArgs: KF
      }
    }
    const PF = 2,
      TF = 4,
      dF = 8,
      XF = 16,
      yF = 32,
      lF = 64,
      HF = 128,
      OF = 256,
      UF = 512;
    var hF = IF(450);
    const mF = "Mob Farm",
      nF = {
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
      ZF = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      jF = {
        1: 20,
        2: 60,
        3: 120
      },
      NF = "Caged ",
      wF = " Spawner Block";

    function EF(FF) {
      return `lifeform:${(0,hF.Xe)(FF)}`
    }

    function gF(FF) {
      if (!FF) return null;
      if (FF.startsWith(NF)) {
        const cF = FF.slice(6);
        return ZF.includes(cF) ? cF : null
      }
      if (FF.endsWith(wF)) {
        const cF = FF.slice(0, -14);
        return void 0 !== nF[cF] ? cF : null
      }
      return null
    }

    function WF(FF) {
      return !0 === FF.mobFarm
    }

    function vF(FF, cF) {
      return jF[nF[cF]] * FF.opMs / 1e3
    }
    const Fc = new Map;
    const cc = "baf2IslandsRequest",
      Ic = "baf2CoopRequest";

    function Kc(FF) {
      const cF = sF.findIndex((cF => cF.unlocks.includes(FF)));
      return cF < 0 ? 1 : cF + 1
    }

    function sc(FF) {
      return Math.floor(FF).toLocaleString("en-US")
    }
    var Ac = IF(41425);
    const uc = "baf2TerminalRequest";

    function ic(FF, cF) {
      const IF = "number" === typeof FF ? FF : "one" === FF ? 1 : "stack" === FF ? 99 : cF;
      return Math.min(cF, IF)
    }
    const bc = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function oc(FF) {
      return [0, 1, 2, 3].map((cF => 0 !== (FF & 1 << cF)))
    }

    function rc(FF) {
      const cF = [];
      for (let IF = 8; IF + 2 < FF.length; IF += 3) cF.push([FF[IF], FF[IF + 1], FF[IF + 2]]);
      return {
        focus: [FF[0], FF[1], FF[2]],
        lasers: oc(FF[3]),
        open: oc(FF[4]),
        live: oc(FF[5]),
        on: 1 === FF[6],
        state: bc[FF[7]],
        blockers: cF
      }
    }
    const Gc = "baf2ColRequest",
      kc = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Qc = [{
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
    const Yc = "Biomass",
      zc = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Bc(FF) {
      return {
        input: Yc,
        inputAmount: 1,
        output: FF,
        outputAmount: 1
      }
    }
    const Jc = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Sc = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Vc = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      tc = function(FF, cF) {
        return {
          input: FF,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: cF,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Rc = function(FF, cF) {
        return {
          ...tc(FF, cF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      pc = Sc.map((FF => Rc(FF, "Biomass", 2))),
      fc = {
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
          recipes: [tc("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), tc("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), tc("Raw Gold", "Gold Grit", 2), tc("Messy Stone", "Sand"), tc("Gravel", "Sand"), tc("Raw Voltite", "Voltite Dust", 2), tc("Moonstone", "Moonstone Dust", 4), tc("Wheat Seeds", "Fertiliser"), tc("Raw Uranium", "Uranium Grit", 2), Rc("Mossy Messy Stone", "Sand"), ...pc],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [tc("Iron Grit", "Iron Bar"), tc("Copper Grit", "Copper Bar"), tc("Gold Grit", "Gold Bar"), tc("Raw Iron", "Iron Bar"), tc("Raw Copper", "Copper Bar"), tc("Raw Gold", "Gold Bar"), tc("Sand", "Glass"), tc("Messy Stone", "Stone"), ...hF.td.map((FF => tc(FF, "Charcoal", 1, 4))), tc("Wheat", "Bread", 1, 2), ...Sc.map(((FF, cF) => Rc(FF, Vc[cF])))],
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
          recipes: [tc("Iron Bar", "Iron Plate"), tc("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [tc("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [tc("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [tc("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), tc("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), tc("Raw Gold", "Gold Grit", 3), tc("Raw Voltite", "Voltite Dust", 3), tc("Messy Stone", "Sand", 2), tc("Gravel", "Sand", 2), tc("Moonstone", "Moonstone Dust", 6), tc("Raw Uranium", "Uranium Grit", 3), Rc("Mossy Messy Stone", "Sand", 2), ...pc],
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
          table: kc
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [tc("Coal", "Diamond", 1, 24), tc("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Ac.f
      },
      Mc = {
        Crusher: [tc("Spent Pellet", "Glow Dust"), tc("Wheat Seeds", "Biomass"), tc("Wheat", "Biomass"), tc("Dead Bush", "Biomass"), tc("Dusk Moss", "Biomass"), tc("Rotten Flesh", "Biomass"), tc("Bone", "Biomass", 2)],
        "Shatter Mill": [tc("Spent Pellet", "Glow Dust"), tc("Wheat Seeds", "Biomass"), tc("Wheat", "Biomass"), tc("Dead Bush", "Biomass"), tc("Dusk Moss", "Biomass"), tc("Rotten Flesh", "Biomass"), tc("Bone", "Biomass", 2), ...hF.td.map((FF => tc(FF, "Biomass")))],
        Smelter: [tc("Biomass", "Fertiliser", 2)],
        Press: [tc("Coal", "Graphite", 1, 4)]
      },
      ec = "Power Coupler",
      Dc = "Advanced Coupler",
      Lc = "Nova Coupler",
      Cc = [{
        item: ec,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Dc,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Lc,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const xc = new Map;

    function ac(FF) {
      var cF, IF;
      return null !== (cF = null !== (IF = FF.fuelSlot) && void 0 !== IF ? IF : FF.couplerSlot) && void 0 !== cF ? cF : null
    }

    function qc(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!FF.couplable) throw new Error(`${FF.kind} takes no Power Coupler`);
      let IF = xc.get(FF);
      IF || (IF = [], xc.set(FF, IF));
      let KF = IF[cF];
      if (!KF) {
        var sF;
        const {
          divisor: AF,
          powerPerS: uF
        } = Cc[cF - 1], iF = FF.opMs / AF, bF = void 0 !== FF.fluidMade || void 0 !== FF.cryoMade ? FF.powerPerOp : uF * iF / 1e3;
        KF = {
          ...FF,
          fuelSlot: null,
          couplerSlot: null !== (sF = ac(FF)) && void 0 !== sF ? sF : void 0,
          opMs: iF,
          powerPerOp: bF,
          coupled: !0
        }, cF > 1 && (KF = {
          ...KF,
          couplerLevel: cF
        }), IF[cF] = KF
      }
      return KF
    }
    const Pc = new Map;
    const Tc = new Map;

    function dc(FF, cF) {
      if (null === cF || (IF = cF, !zc.includes(IF))) return FF;
      var IF;
      let KF = Tc.get(cF);
      return KF || (KF = {
        ...FF,
        recipes: [Bc(cF)]
      }, Tc.set(cF, KF)), KF
    }

    function Xc(FF) {
      return !0 === FF.synth
    }
    const yc = (FF, cF, IF, KF) => ({
        output: FF,
        outputAmount: cF,
        tier: IF,
        inputs: KF.map((FF => {
          let [cF, IF] = FF;
          return {
            item: cF,
            amount: IF
          }
        }))
      }),
      lc = Object.fromEntries([yc("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), yc("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), yc("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), yc("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), yc("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), yc("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), yc("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), yc("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), yc("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), yc("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), yc("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), yc("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), yc("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), yc("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), yc("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), yc("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), yc("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), yc("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), yc("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), yc("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), yc("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), yc("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), yc("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), yc("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), yc("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), yc("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), yc("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), yc("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), yc("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), yc("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((FF => [FF.output, FF]))),
      Hc = new Map;

    function Oc(FF, cF) {
      let IF = fc[FF];
      if (cF.atomic && (IF = function(FF) {
          const cF = Mc[FF.kind];
          if (!cF) return FF;
          let IF = Pc.get(FF.kind);
          if (!IF) {
            const KF = new Set(cF.map((FF => FF.input))),
              sF = FF.recipes.filter((FF => !KF.has(FF.input)));
            IF = {
              ...FF,
              recipes: [...sF, ...cF]
            }, Pc.set(FF.kind, IF)
          }
          return IF
        }(IF)), IF.synth) return dc(IF, cF.taught);
      if (cF.coupled && IF.couplable) return qc(IF, cF.level);
      const KF = IF.inputSlots && null !== cF.taught ? lc[cF.taught] : void 0;
      if (!KF) return IF;
      const sF = `${FF}|${KF.output}`;
      let AF = Hc.get(sF);
      return AF || (AF = {
        ...IF,
        bench: KF
      }, Hc.set(sF, AF)), AF
    }
    const Uc = ["Diamond", "Moonstone"];

    function hc(FF) {
      return new Set(FF.flatMap((FF => FF.bonus ? [FF.output, FF.bonus.item] : [FF.output])).filter((FF => !Uc.includes(FF))))
    }
    const mc = Object.values(fc).flatMap((FF => FF.recipes));
    hc(mc.filter((FF => !0 !== FF.nuclear))), hc([...mc.filter((FF => !0 === FF.nuclear)), ...Object.values(Mc).flat()]);

    function nc(FF) {
      return null === FF.inputSlot && void 0 === FF.inputSlots && void 0 === FF.powerMade && void 0 === FF.fluidMade && !FF.treeCutter && void 0 === FF.table
    }

    function Zc(FF) {
      return !0 === FF.treeCutter
    }
    const jc = ["Voltite Cell"];

    function Nc(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = FF.fuels) || void 0 === IF ? void 0 : IF.some((FF => jc.includes(FF)))) && void 0 !== cF && cF
    }
    const wc = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(hF.td.map((FF => [FF, 8e3]))),
        ...Object.fromEntries(hF.ae.map((FF => [FF, 2e3]))),
        "Voltite Cell": 12e4
      },
      Ec = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      gc = {
        "Uranium Deposit": 4e3
      };

    function Wc(FF) {
      var cF;
      return null !== (cF = Object.keys(Ec).find((cF => Ec[cF] === FF))) && void 0 !== cF ? cF : null
    }

    function vc(FF) {
      return Jc.includes(FF)
    }

    function FI(FF) {
      return !0 !== FF.nuclear || iF()
    }
    var cI = IF(440);
    var II = IF(11370),
      KI = IF(11292),
      sI = IF(11373),
      AI = IF(11368);
    const uI = "Reactor Controller",
      iI = "Reactor Port",
      bI = "Battery Cell",
      oI = ["fuel", "water", "waste"],
      rI = {
        fuel: iI,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      GI = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      kI = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      QI = "Reactor Frame",
      YI = "Reactor Glass",
      zI = {
        edge: [QI],
        cap: [YI, iI],
        wall: [YI, iI],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [uI]
      },
      BI = {
        edge: [bI],
        cap: [bI],
        wall: [bI],
        inside: [bI],
        ctrl: [bI]
      },
      JI = ["edge", "cap", "wall", "inside"],
      SI = ["Reactor Slag"];

    function VI(FF) {
      return SI.includes(tI(FF))
    }

    function tI(FF) {
      const cF = FF.indexOf("|");
      return cF < 0 ? FF : FF.slice(0, cF)
    }

    function RI(FF) {
      return tI(FF) === uI ? "reactor" : null
    }

    function pI(FF) {
      return tI(FF) !== iI ? null : FF.endsWith("|Water") ? "water" : FF.endsWith("|Waste") ? "waste" : "fuel"
    }

    function fI(FF) {
      const cF = pI(FF);
      return null === cF ? null : DI(rI[oI[(oI.indexOf(cF) + 1) % oI.length]], function(FF) {
        return FF.includes(MI)
      }(FF))
    }
    const MI = "|meta|rot1|Formed",
      eI = new Set([QI, YI, iI]);

    function DI(FF, cF) {
      var IF;
      const KF = tI(FF);
      if (!eI.has(KF)) return FF;
      if (KF !== iI) return cF ? KF + MI : KF;
      const sF = null !== (IF = pI(FF)) && void 0 !== IF ? IF : "fuel";
      return cF ? "fuel" === sF ? KF + MI : `${KF}${MI}|${"water"===sF?"Water":"Waste"}` : rI[sF]
    }

    function LI(FF, cF) {
      const IF = jI(FF, cF);
      if ("Air" === IF) return !1;
      const KF = "reactor" === FF ? zI : BI;
      return JI.some((FF => KF[FF].includes(IF))) || "reactor" === FF && SI.includes(IF)
    }

    function CI(FF) {
      return kI[FF]
    }

    function xI(FF) {
      var cF;
      return null !== (cF = GI[FF]) && void 0 !== cF ? cF : GI[1]
    }

    function aI(FF) {
      const [cF, , IF] = xI(FF);
      return [IF, 0, -cF]
    }

    function qI(FF, cF, IF, KF, sF, AF) {
      return {
        ctrl: [FF[0], FF[1], FF[2]],
        rot: GI[cF] ? cF : 1,
        w: IF,
        h: KF,
        d: sF,
        cu: AF[0],
        cv: AF[1]
      }
    }

    function PI(FF, cF) {
      return "reactor" === FF ? [Math.floor((cF - 1) / 2), 0] : [0, 0]
    }

    function TI(FF, cF, IF, KF, sF) {
      let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF.rot;
      if (IF === FF.w && KF === FF.h && sF === FF.d && AF === FF.rot) return FF;
      const [uF] = PI(cF, FF.w);
      if (FF.cu === uF && FF.cv <= 1) return qI(FF.ctrl, AF, IF, KF, sF, PI(cF, IF));
      const iF = (FF, cF) => Math.max(1, Math.min(cF, FF));
      return qI(FF.ctrl, AF, IF, KF, sF, [iF(FF.cu, IF - 2), 0 === FF.cv ? 0 : iF(FF.cv, KF - 2)])
    }
    const dI = 11,
      XI = 2 * dI + 1;
    new Uint8Array(XI * XI * XI);

    function yI(FF) {
      return FF.w * FF.h * FF.d
    }

    function lI(FF) {
      const cF = aI(FF.rot);
      return [FF.ctrl[0] - cF[0] * FF.cu, FF.ctrl[1] - FF.cv, FF.ctrl[2] - cF[2] * FF.cu]
    }

    function HI(FF) {
      return FF.cv * FF.d * FF.w + FF.cu
    }

    function OI(FF, cF) {
      const IF = cF % FF.w,
        KF = Math.floor(cF / FF.w) % FF.d;
      return [IF, Math.floor(cF / (FF.w * FF.d)), KF]
    }

    function UI(FF, cF) {
      const [IF, KF, sF] = OI(FF, cF), AF = lI(FF), uF = xI(FF.rot), iF = aI(FF.rot);
      return [AF[0] + iF[0] * IF - uF[0] * sF, AF[1] + KF, AF[2] + iF[2] * IF - uF[2] * sF]
    }

    function hI(FF, cF) {
      const IF = lI(FF),
        KF = xI(FF.rot),
        sF = aI(FF.rot),
        AF = cF[0] - IF[0],
        uF = cF[2] - IF[2],
        iF = AF * sF[0] + uF * sF[2],
        bF = -(AF * KF[0] + uF * KF[2]),
        oF = cF[1] - IF[1];
      return iF < 0 || iF >= FF.w || oF < 0 || oF >= FF.h || bF < 0 || bF >= FF.d ? -1 : (oF * FF.d + bF) * FF.w + iF
    }

    function mI(FF, cF) {
      if (cF === HI(FF)) return "ctrl";
      const [IF, KF, sF] = OI(FF, cF), AF = 0 === KF || KF === FF.h - 1, uF = Number(0 === IF || IF === FF.w - 1) + Number(AF) + Number(0 === sF || sF === FF.d - 1);
      return uF >= 2 ? "edge" : 1 === uF ? AF ? "cap" : "wall" : "inside"
    }

    function nI(FF, cF) {
      const [IF, KF, sF] = OI(FF, cF);
      return 0 === IF || IF === FF.w - 1 || 0 === KF || KF === FF.h - 1 || 0 === sF || sF === FF.d - 1 ? -1 : ((KF - 1) * (FF.d - 2) + (sF - 1)) * (FF.w - 2) + (IF - 1)
    }

    function ZI(FF, cF) {
      const IF = FF.w - 2,
        KF = FF.d - 2,
        sF = cF % IF + 1,
        AF = Math.floor(cF / IF) % KF + 1;
      return ((Math.floor(cF / (IF * KF)) + 1) * FF.d + AF) * FF.w + sF
    }

    function jI(FF, cF) {
      const IF = tI(cF);
      return "reactor" === FF && IF === uI ? QI : IF
    }

    function NI(FF, cF, IF) {
      const KF = "ctrl" === cF ? tI(IF) : jI(FF, IF);
      return ("reactor" === FF ? zI : BI)[cF].includes(KF) ? "ok" : "Air" === KF ? "missing" : LI(FF, IF) ? "wrong" : "blocked"
    }

    function wI(FF, cF) {
      return "battery" === FF ? bI : "inside" === cF ? null : function(FF, cF) {
        if ("inside" === cF || "ctrl" === cF || "battery" === FF) return null;
        return "edge" === cF ? QI : YI
      }(FF, cF)
    }
    const EI = {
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
      gI = "Collider",
      WI = "Laser",
      vI = "Star Alloy",
      FK = "Glow Dust",
      cK = [gI, "_Collider Focus"];

    function IK(FF) {
      return cK.indexOf(tI(FF))
    }

    function KK(FF) {
      return tI(FF) === WI
    }

    function sK(FF) {
      return [
        [FF[0], FF[1], FF[2]],
        [FF[0], FF[1] + 1, FF[2]]
      ]
    }
    const AK = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function uK(FF, cF, IF) {
      const KF = AK[cF];
      return [FF[0] + KF[0] * IF, FF[1], FF[2] + KF[2] * IF]
    }

    function iK(FF, cF) {
      if (cF[1] !== FF[1]) return null;
      const IF = cF[0] - FF[0],
        KF = cF[2] - FF[2];
      if (0 !== IF === (0 !== KF)) return null;
      const sF = Math.abs(IF + KF);
      if (sF > EI.LASER_D) return null;
      return {
        dir: KF < 0 ? 0 : IF > 0 ? 1 : KF > 0 ? 2 : 3,
        wr: sF
      }
    }

    function bK(FF, cF, IF) {
      const KF = cF => Math.abs(FF[0] - cF[0]) <= 1 && Math.abs(FF[1] - cF[1]) <= 1;
      return KF(cF) || KF(IF)
    }

    function oK(FF, cF) {
      return function(FF, cF, IF, KF) {
        return [0, 1, 2, 3].map((sF => {
          for (let AF = 1; AF <= EI.LASER_D; AF++) {
            const uF = uK(FF, sF, AF);
            if (bK([uF[0], uF[2]], cF, IF) || !KF(uF)) return !1
          }
          return !0
        }))
      }(sK(FF)[1], cF.spawnXZ, cF.coreXZ, (FF => FF[1] >= II.p && FF[1] < II.p + II.s && FF[0] >= cF.minXZ[0] && FF[0] <= cF.maxXZ[0] && FF[2] >= cF.minXZ[1] && FF[2] <= cF.maxXZ[1]))
    }
    const rK = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function GK(FF) {
      return Math.max(48 + 16 * FF, JF(FF).machineAllowance)
    }
    const kK = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function QK(FF) {
      const cF = FF.split("|")[0];
      return kK.includes(cF) ? "Solar Panel" : cF === sI.c ? "Fluid Pipe" : IK(cF) >= 0 ? "Collider" : (IF = cF, rK.includes(IF) ? cF : null);
      var IF
    }
    const YK = "buildAFactory2Game:solarPanelDescription";
    const zK = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function BK(FF, cF) {
      var IF;
      return null !== (IF = zK.find((IF => {
        var KF;
        return (null !== (KF = FF.level(IF)) && void 0 !== KF ? KF : 0) >= cF
      }))) && void 0 !== IF ? IF : null
    }
    const JK = "buildAFactory2Game:";
    let SK = null;
    const VK = {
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
      tK = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      RK = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      pK = {
        "Loot Chest": `${JK}lookRuinChestName`
      };

    function fK(FF, cF) {
      var IF, KF, sF;
      let AF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cF;
      if ("Solar Panel" === QK(cF)) return {
        name: (0, hF.cf)(FF.displayName("Solar Panel")),
        detail: YK,
        detailItem: null
      };
      const uF = cF.endsWith(" Ore"),
        bF = (SK ??= new Set([...Object.keys((0, KI.j)()), ...Object.keys((0, sI.p)())].map((FF => FF.split("|")[0]))), SK).has(cF),
        oF = uF || bF ? null : function(FF) {
          var cF;
          return FF.endsWith(" Log") && !FF.startsWith("Barkless ") ? "lookLog" : FF.endsWith(" Sapling") ? "lookSapling" : FF.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (cF = VK[FF]) && void 0 !== cF ? cF : null
        }(cF);
      if (!FF.isBlock(cF) || !uF && !bF && null === oF) return null;
      const rF = null !== (IF = pK[cF]) && void 0 !== IF ? IF : (0, hF.jc)(cF, null !== (KF = FF.displayName(AF)) && void 0 !== KF ? KF : FF.displayName(cF));
      if (null !== oF) return {
        name: rF,
        detail: `${JK}${oF}`,
        detailItem: null
      };
      const GF = null !== (sF = tK[cF]) && void 0 !== sF ? sF : iF() ? RK[cF] : void 0;
      if (bF && void 0 !== GF) return {
        name: rF,
        detail: `${JK}${GF}`,
        detailItem: null
      };
      const kF = Ec[cF];
      if (void 0 !== kF) return {
        name: rF,
        detail: `${JK}lookDeposit`,
        detailItem: (0, hF.jc)(kF, FF.displayName(kF))
      };
      const QF = FF.harvestLevel(cF);
      if (uF && "rock" === FF.harvestType(cF) && 0 !== QF) {
        const cF = BK(FF, null !== QF && void 0 !== QF ? QF : 0);
        if (cF === zK[0]) return {
          name: rF,
          detail: `${JK}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== cF) return {
          name: rF,
          detail: `${JK}lookPickaxe`,
          detailItem: (0, hF.jc)(cF, FF.displayName(cF))
        }
      }
      return {
        name: rF,
        detail: (0, hF.cf)(FF.description(cF)),
        detailItem: null
      }
    }

    function MK(FF) {
      return FF < II.p - 24
    }
    const eK = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const DK = "Wrench",
      LK = "Nova Wrench";

    function CK(FF) {
      return FF === DK || FF === LK
    }
    const xK = [...II.T, "Belt Lift", "Belt Drop"];
    const aK = ["Belt Lift", "Belt Drop"],
      qK = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function PK(FF) {
      return FF.split("|")[0]
    }

    function TK(FF) {
      const cF = /\|rot(\d)/.exec(FF);
      return cF ? Number(cF[1]) : 1
    }

    function dK(FF) {
      return FF % 4 + 1
    }

    function XK(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === cF && "" === IF ? FF : `${FF}|meta|rot${cF}${IF}`
    }

    function yK(FF) {
      return PK(FF) === II.D ? (0, II._)(FF) ? "gateRight" : "gateLeft" : (0, II.db)(FF)
    }

    function lK(FF) {
      const cF = PK(FF),
        IF = TK(FF);
      if (II.T.includes(cF)) return (0, II.W)(cF, dK(IF), null);
      if (cF === II.h) return (0, II.kb)(dK(IF), (0, II.$)(FF));
      if (cF === II.H) {
        const KF = qK[(0, II.db)(FF)];
        return null === KF ? XK(cF, dK(IF)) : XK(cF, IF, II.L[KF])
      }
      return cF === II.D ? (0, II._)(FF) ? XK(cF, dK(IF)) : XK(cF, IF, II.l) : AI.e.includes(cF) && !aK.includes(cF) || vc(cF) ? XK(cF, dK(IF)) : null
    }

    function HK(FF) {
      return AI.e.includes(FF) || vc(FF) || null !== QK(FF)
    }

    function OK(FF) {
      return "Solar Panel" === QK(FF)
    }
    const UK = "buildAFactory2Game:",
      hK = {
        leftFront: `${UK}lookSplitDetail_leftFront`,
        frontRight: `${UK}lookSplitDetail_frontRight`,
        gateRight: `${UK}lookGateDetail_gateRight`
      };

    function mK(FF, cF) {
      var IF;
      let KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sF = yK(FF),
        AF = null === sF ? null : `${UK}${sF.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${sF}`,
        uF = null === sF ? null : null !== (IF = hK[sF]) && void 0 !== IF ? IF : null;
      if (CK(cF) && KF) {
        const IF = PK(FF);
        return cF === LK && iF() && function(FF) {
          return xK.includes(PK(FF))
        }(FF) ? {
          mode: AF,
          detail: uF,
          next: `${UK}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: AF,
          detail: uF,
          next: HK(IF) && !OK(IF) ? `${UK}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const bF = CK(cF) ? lK(FF) : null;
      if (null === bF) return {
        mode: AF,
        detail: uF,
        next: null,
        nextState: null
      };
      const oF = yK(bF);
      return null === oF || TK(bF) !== TK(FF) ? {
        mode: AF,
        detail: uF,
        next: `${UK}lookWrenchTurn`,
        nextState: null
      } : {
        mode: AF,
        detail: uF,
        next: `${UK}lookWrenchNext`,
        nextState: `${UK}lookWrenchState_${oF}`
      }
    }
    const nK = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const ZK = "Arc Caster",
      jK = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      NK = (Object.values(jK), "Jet Chestplate"),
      wK = "Nova Jet Chestplate",
      EK = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      gK = Object.values(EK);

    function WK(FF, cF, IF) {
      return Math.min(function(FF) {
        return iF() && GF(FF) >= 5 ? 20 : 10
      }(IF), Math.floor(function(FF, cF) {
        return Math.max(0, FF) + (iF() ? Math.max(0, cF) : 0)
      }(FF, cF) / 5))
    }

    function vK(FF, cF, IF) {
      const KF = WK(cF, IF, FF),
        sF = GF(FF),
        AF = (sF >= 3 ? 55 : sF >= 1 ? 50 : FF >= 8 ? 45 : 30) + KF,
        uF = Math.max(100 + KF, 2 * AF);
      return {
        arcDamage: AF,
        arcPierce: FF >= 7 ? 2 : 1,
        arcChain: FF >= 10,
        barrierMax: (sF >= 4 ? 100 : sF >= 2 ? 90 : FF >= 9 ? 80 : FF >= 6 ? 60 : 40) + 5 * KF,
        barrierRegenPerS: sF >= 5 ? 20 : FF >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * KF,
        novaShieldRegenPerS: 32,
        bladeDamage: uF,
        bladePunch: Math.round(.5 * uF),
        forgeRank: KF
      }
    }
    const Fs = {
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
    var cs = IF(39817),
      Is = IF(3798),
      Ks = IF(3793),
      ss = IF(26),
      As = IF(1905),
      us = IF(1294),
      is = IF.n(us);

    function bs(FF) {
      return !0 === FF.field
    }
    const os = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function rs(FF) {
      return os.has(FF) ? `buildAFactory2Game:itemPlural_${(0,hF.Xe)(FF)}` : null
    }
    var Gs = IF(1393),
      ks = IF(1625),
      Qs = IF(2441),
      Ys = IF(2249),
      zs = IF(1657),
      Bs = IF(39813),
      Ss = IF(34),
      Vs = IF(39808),
      ts = IF(41499);
    const Rs = "baf2QuestView",
      ps = "baf2PlayerY",
      fs = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Ms {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = FF, this.view = {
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
      set(FF, cF) {
        var IF, KF, sF, AF, uF, iF, bF, oF;
        const rF = JSON.stringify(FF.baf2QuestName) === JSON.stringify(this.view.name),
          GF = new Set(this.view.rows.filter((FF => FF.done)).map((FF => FF.id))),
          kF = new Set(this.view.rows.filter((FF => FF.justFinished)).map((FF => FF.id))),
          QF = FF.baf2QuestSide,
          YF = null !== QF && !0 === FF.baf2QuestSideFocus;
        let zF = !1,
          BF = 0;
        const JF = FF.baf2QuestSteps.map((FF => {
            const cF = Ps(FF, fs.has(FF[0]) ? FF[0] : "" + BF++),
              IF = rF && cF.done && !GF.has(cF.id);
            return cF.justFinished = IF || rF && cF.done && kF.has(cF.id), zF ||= IF, cF
          })),
          SF = qs(JF);
        SF >= 0 && !YF && (JF[SF].current = !0);
        const VF = !rF && null !== FF.baf2QuestName,
          tF = JSON.stringify(QF && [QF[0], QF[1]]),
          RF = tF === JSON.stringify(null !== (IF = null === (KF = this.view.side) || void 0 === KF ? void 0 : KF.name) && void 0 !== IF ? IF : null),
          pF = null !== QF && !this.sidesSeen.has(tF);
        pF && this.sidesSeen.add(tF), this.serverTutorial = null !== (sF = FF.baf2QuestTutorial) && void 0 !== sF ? sF : "on", (null !== (AF = FF.baf2QuestTutorialSeq) && void 0 !== AF ? AF : 0) >= this.pickSeq && this.endPick();
        const fF = !rF || !RF || FF.baf2QuestTier !== this.view.tier;
        this.view = {
          name: FF.baf2QuestName,
          rows: JF,
          reward: FF.baf2QuestReward,
          goal: FF.baf2QuestGoal,
          pulse: this.view.pulse + (zF || VF ? 1 : 0),
          itemNames: cF,
          side: QF && {
            name: [QF[0], QF[1]],
            row: {
              ...Ps(QF[2], "side"),
              current: YF
            },
            goal: null !== (uF = QF[3]) && void 0 !== uF ? uF : null
          },
          sideCameUpAt: pF ? Date.now() : this.view.sideCameUpAt,
          tier: FF.baf2QuestTier,
          core: FF.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (iF = FF.baf2QuestAlso) && void 0 !== iF ? iF : [],
          depth: null !== (bF = FF.baf2QuestDepth) && void 0 !== bF ? bF : null,
          tutorial: null !== (oF = this.pickedTutorial) && void 0 !== oF ? oF : this.serverTutorial,
          tutorialKnown: !0
        }, this.YG(), zF && this.scheduleClear(), fF && this.requestBook()
      }
      setTutorial(FF) {
        return this.endPick(), this.pickedTutorial = FF, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.YG()
        }), ts.c), this.view = {
          ...this.view,
          tutorial: FF
        }, this.YG(), this.pickSeq
      }
      onPlayerY(FF) {
        const cF = Math.floor(FF);
        cF !== this.playerY && (this.playerY = cF, this.view.depth && Ss.k.YG(ps, cF))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(FF) {
        this.view = {
          ...this.view,
          chapters: FF.baf2BookChapters
        }, this.YG()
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
            rows: this.view.rows.map((FF => FF.justFinished ? {
              ...FF,
              justFinished: !1
            } : FF))
          }, this.YG()
        }), 2400)
      }
      YG() {
        Ss.k.YG(Rs, this.view, !0)
      }
    }

    function es(FF, cF) {
      return FF.sideCameUpAt > 0 && cF - FF.sideCameUpAt < 2400
    }

    function Ds(FF) {
      return (null === FF.name || Ls(FF)) && null === FF.side && null !== FF.chapters
    }

    function Ls(FF) {
      var cF;
      return "quest_forgeOngoing" === (null === (cF = FF.name) || void 0 === cF ? void 0 : cF[0])
    }

    function Cs(FF) {
      return FF.filter((FF => !fs.has(FF.key)))
    }

    function xs(FF) {
      return FF.key.startsWith("stepCraft")
    }

    function as(FF, cF) {
      const IF = new Set,
        KF = FF.side ? [...FF.rows, FF.side.row] : FF.rows;
      for (const AF of KF)
        if (!AF.done) {
          !AF.item || cF && !xs(AF) || IF.add(AF.item);
          for (const [FF, cF, KF] of null !== (sF = AF.chips) && void 0 !== sF ? sF : []) {
            var sF;
            cF < KF && IF.add(FF)
          }
        } return IF
    }

    function qs(FF) {
      const cF = FF.findIndex((FF => !FF.done && !FF.away));
      return cF >= 0 ? cF : FF.findIndex((FF => !FF.done))
    }

    function Ps(FF, cF) {
      let [IF, KF, sF, AF, uF, iF, bF, oF, rF, GF] = FF;
      return {
        id: cF,
        key: IF,
        params: KF,
        item: sF,
        amount: AF,
        total: uF,
        done: iF,
        chips: null !== bF && void 0 !== bF ? bF : null,
        current: !1,
        away: !0 === oF,
        madeFor: null !== rF && void 0 !== rF ? rF : [],
        also: null !== GF && void 0 !== GF ? GF : [],
        justFinished: !1
      }
    }
    const Ts = "baf2QuestItems",
      ds = new Set;
    let Xs = new Set,
      ys = null;

    function ls(FF) {
      const cF = xF(FF.tutorial),
        IF = cF ? as(FF, !0) : ds;
      "inventory" === ss.c.get("openInGameMenuName") ? (ys = null, (0, Vs.n)(IF)) : ys = IF;
      const KF = cF ? as(FF, !1) : ds;
      (0, Bs.d)(KF, Xs) || (Xs = KF, Ss.k.YG(Ts, Xs))
    }

    function Hs() {
      return (0, zs.c)(Ts, (() => Xs))
    }
    var Os = IF(41505);
    const Us = [{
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

    function hs(FF, cF) {
      return [`Deposit Seed (${FF})`, {
        item: Ec[`${FF} Deposit`],
        amount: cF
      }]
    }
    const ms = Object.fromEntries([hs("Coal", 8), hs("Iron", 8), hs("Copper", 8), hs("Gold", 6), hs("Voltite", 4), hs("Uranium", 4)]),
      ns = "Relay Coil",
      Zs = new Map;

    function Ns(FF) {
      let cF = Zs.get(FF);
      if (!cF) {
        const IF = Math.max(1, FF);
        cF = Us.filter((FF => {
          var cF;
          return IF >= FF.fromTier && IF <= (null !== (cF = FF.untilTier) && void 0 !== cF ? cF : 1 / 0)
        })).map((FF => FF.later && IF >= FF.later.tier ? {
          ...FF,
          weight: FF.later.weight
        } : FF)), Zs.set(FF, cF)
      }
      return cF
    }

    function ws(FF) {
      return Ns(FF).some((FF => {
        let {
          item: cF
        } = FF;
        return cF === ns
      }))
    }

    function Es(FF) {
      return FF.startsWith("Deposit Seed (")
    }

    function gs(FF, cF) {
      const IF = Ns(FF);
      return cF ? IF.filter((FF => cF(FF.item))) : IF
    }

    function Ws(FF) {
      return FF.reduce(((FF, cF) => FF + cF.weight), 0)
    }

    function vs(FF, cF) {
      const IF = gs(FF, cF),
        KF = Ws(IF);
      return IF.map((FF => ({
        find: FF,
        chance: FF.weight / KF
      })))
    }
    const FA = 6e4,
      cA = new Intl.NumberFormat("en-US");

    function IA(FF, cF) {
      const IF = FF >= 10 ? Math.round(FF) : Math.round(10 * FF) / 10;
      return 0 === IF ? "0" : `${cF}${cA.format(IF)}`
    }

    function KA(FF) {
      return FF < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? cA.format(FF) : FF < 1e6 ? `${FF<1e5?Math.floor(FF/100)/10:Math.floor(FF/1e3)}k` : Math.floor(FF / 1e5) / 10 + "M"
    }

    function sA(FF) {
      return FF < 0 ? "\u2212" + -FF : String(FF)
    }

    function AA(FF, cF) {
      const IF = Math.max(1, Math.round(cF));
      if (IF < 60) return FF("buildAFactory2Game:durationSeconds", {
        seconds: String(IF)
      });
      const KF = Math.round(IF / 60);
      if (KF < 60) return FF("buildAFactory2Game:durationMinutes", {
        minutes: String(KF)
      });
      const sF = String(Math.floor(KF / 60));
      return KF % 60 === 0 ? FF("buildAFactory2Game:durationWholeHours", {
        hours: sF
      }) : FF("buildAFactory2Game:durationHours", {
        hours: sF,
        minutes: String(KF % 60)
      })
    }
    var uA = IF(41509),
      iA = IF(1490);

    function bA(FF, cF) {
      return null !== FF && FF > cF + 1
    }

    function oA(FF) {
      const cF = 100 * FF;
      return String(cF <= 0 || cF >= 1 ? Math.round(cF) : Math.max(.1, Math.round(10 * cF) / 10))
    }

    function rA(FF) {
      let {
        item: cF,
        amount: IF
      } = FF;
      return (0, iA.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, iA.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, iA.jsx)(Qs.c, {
            itemName: cF,
            amount: 0
          })
        }), IF > 1 && (0, iA.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", IF]
        })]
      })
    }

    function GA(FF) {
      let {
        label: cF,
        names: IF
      } = FF;
      const [sF, AF] = (0, KF.useState)(!1), uF = IF.join(" / ");
      return (0, iA.jsxs)(iA.Fragment, {
        children: [(0, iA.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: uF,
          "aria-expanded": sF,
          onClick: () => {
            AF(!sF)
          },
          children: cF
        }), sF && (0, iA.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: uF
        })]
      })
    }

    function kA(FF) {
      let {
        tier: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)(), {
        key: KF,
        params: sF
      } = QF(cF, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), AF = IF(`buildAFactory2Game:${KF}`, sF);
      return (0, iA.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, iA.jsx)(ks.b, {
          name: "lock"
        }), AF]
      })
    }
    const QA = (0, KF.createContext)(null);

    function YA() {
      const {
        t: FF
      } = (0, Gs.F)(), cF = (0, KF.useContext)(QA);
      return (0, KF.useEffect)((() => null === cF || void 0 === cF ? void 0 : cF()), [cF]), (0, iA.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: FF("buildAFactory2Game:recipeForQuest"),
        "aria-label": FF("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function zA(FF) {
      let {
        title: cF,
        count: IF,
        children: sF,
        startOpen: AF = !0
      } = FF;
      const {
        t: uF
      } = (0, Gs.F)(), [iF, bF] = (0, KF.useState)((() => AF && !(0, uA.e)())), [oF, rF] = (0, KF.useState)(0), GF = (0, KF.useCallback)((() => (rF((FF => FF + 1)), () => {
        rF((FF => FF - 1))
      })), []);
      return (0, iA.jsxs)("div", {
        className: is()("Baf2Recipes", {
          Open: iF
        }),
        children: [(0, iA.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            bF(!iF)
          },
          "aria-expanded": iF,
          children: [uF("buildAFactory2Game:recipesToggle", {
            title: cF,
            count: String(IF)
          }), (0, iA.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: iF ? "\u25be" : "\u25b8"
          })]
        }), iF && (0, iA.jsxs)(QA.Provider, {
          value: GF,
          children: [(0, iA.jsx)("ul", {
            className: "Baf2RecipeList",
            children: sF
          }), oF > 0 && (0, iA.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, iA.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), uF("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const BA = "buildAFactory2Game:",
      JA = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const SA = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      VA = {
        "Uranium Grit": AF,
        "Raw Uranium": AF
      };

    function tA(FF) {
      var cF;
      return null !== (cF = VA[FF]) && void 0 !== cF ? cF : Math.max(Kc(FF), SA[FF] ? Kc(SA[FF]) : 1, function(FF) {
        const cF = sF.findIndex((cF => cF.cost.some((cF => cF.item === FF))));
        return cF > AF ? cF : 1
      }(FF))
    }

    function RA(FF, cF) {
      return pA(cF) ? tA(cF) : function(FF) {
        if (JA.has(FF)) return 1;
        const cF = sF.findIndex((cF => cF.newDeposits.some((cF => {
          let {
            block: IF
          } = cF;
          return IF === FF
        }))));
        return cF < 0 ? 1 : cF + 1
      }(FF)
    }

    function pA(FF) {
      return FF in VA || GF(tA(FF)) > 0
    }

    function fA(FF, cF) {
      return Oc(FF, {
        coupled: !1,
        taught: null,
        atomic: iF() && cF >= 11
      }).recipes
    }

    function MA(FF, cF) {
      const IF = kF(FF, cF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GF(FF) > 0);
      return "open" === IF || "locked" === IF
    }

    function eA(FF, cF) {
      return FF.map(((FF, IF) => ({
        value: FF,
        idx: IF,
        tier: cF(FF)
      }))).sort(((FF, cF) => FF.tier - cF.tier || FF.idx - cF.idx)).map((FF => {
        let {
          value: cF
        } = FF;
        return cF
      }))
    }

    function DA(FF, cF, IF) {
      const KF = kF(FF, cF);
      if ("hidden" === KF || "open" === KF) return null;
      if ("teaser" === KF) return {
        tag: {
          translationKey: `${BA}${IF?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${BA}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const sF = QF(FF, {
          tier: IF ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        AF = QF(FF, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${BA}${sF.key}`,
          params: sF.params
        },
        reason: {
          translationKey: `${BA}${AF.key}`,
          params: AF.params
        }
      }
    }

    function LA(FF) {
      return !Es(FF)
    }

    function CA(FF) {
      let {
        seconds: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)();
      return (0, iA.jsx)(zA, {
        title: IF("buildAFactory2Game:recipesCuts", {
          seconds: cF
        }),
        count: 1,
        children: (0, iA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, iA.jsx)(rA, {
            item: "Maple Sapling",
            amount: 1
          }), (0, iA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, iA.jsx)(rA, {
            item: "Maple Log",
            amount: 1
          }), (0, iA.jsx)("span", {
            className: "Baf2RecipeName",
            children: IF("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function xA(FF) {
      let {
        fertilised: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)();
      return (0, iA.jsxs)(zA, {
        title: IF("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, iA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, iA.jsx)(rA, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, iA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, iA.jsx)(rA, {
            item: "Wheat",
            amount: 1
          }), (0, iA.jsx)(rA, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, iA.jsx)("span", {
            className: "Baf2RecipeName",
            children: IF("buildAFactory2Game:recipeField")
          })]
        }), (0, iA.jsxs)("li", {
          className: is()("Baf2Recipe", {
            InUse: cF
          }),
          children: [(0, iA.jsx)(rA, {
            item: "Fertiliser",
            amount: 1
          }), (0, iA.jsx)("span", {
            className: "Baf2RecipeName",
            children: IF("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function aA(FF) {
      let {
        tier: cF,
        seconds: IF
      } = FF;
      const {
        t: KF
      } = (0, Gs.F)(), sF = function(FF) {
        return FF >= 5 ? Qc : kc
      }(cF);
      return (0, iA.jsx)(zA, {
        title: KF("buildAFactory2Game:recipesBringsUp", {
          seconds: IF
        }),
        count: sF.length,
        children: sF.map((FF => {
          let {
            item: cF,
            chance: IF
          } = FF;
          return (0, iA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, iA.jsx)(rA, {
              item: cF,
              amount: 1
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Os.e)(KF, cF)
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: KF("buildAFactory2Game:recipeChance", {
                percent: oA(IF)
              })
            })]
          }, cF)
        }))
      })
    }

    function qA(FF) {
      let {
        tier: cF,
        seconds: IF,
        noSeeds: KF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)(), AF = Hs(), uF = vs(cF, KF ? LA : void 0), iF = KF && vs(cF).length > uF.length, bF = ws(cF);
      return (0, iA.jsxs)(zA, {
        title: sF("buildAFactory2Game:recipesRecycles", {
          seconds: IF
        }),
        count: uF.length,
        children: [uF.map((FF => {
          let {
            find: cF,
            chance: IF
          } = FF;
          return (0, iA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [AF.has(cF.item) && (0, iA.jsx)(YA, {}), (0, iA.jsx)(rA, {
              item: cF.item,
              amount: cF.amount
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Os.e)(sF, cF.item)
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: sF("buildAFactory2Game:recipeChance", {
                percent: oA(IF)
              })
            })]
          }, cF.item)
        })), iF && (0, iA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, iA.jsx)("span", {
            className: "Baf2RecipeName",
            children: sF("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), bF && (0, iA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, iA.jsx)("span", {
            className: "Baf2RecipeName",
            children: sF("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function PA(FF) {
      let {
        tier: cF,
        seconds: IF
      } = FF;
      const {
        t: KF
      } = (0, Gs.F)(), sF = Object.entries(ms).filter((FF => {
        let [, {
          item: IF
        }] = FF;
        return MA(tA(IF), cF, pA(IF))
      }));
      return (0, iA.jsx)(zA, {
        title: KF("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: IF
        }),
        count: sF.length,
        children: sF.map((FF => {
          let [cF, {
            item: IF,
            amount: sF
          }] = FF;
          return (0, iA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, iA.jsx)(rA, {
              item: cF,
              amount: 1
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, iA.jsx)(rA, {
              item: IF,
              amount: sF
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Os.e)(KF, IF)
            })]
          }, cF)
        }))
      })
    }

    function TA(FF) {
      let {
        tier: cF,
        seconds: IF
      } = FF;
      const {
        t: KF
      } = (0, Gs.F)(), sF = Hs(), AF = eA(Object.entries(Ec).filter((FF => {
        let [IF, KF] = FF;
        return MA(RA(IF, KF), cF, pA(KF))
      })), (FF => {
        let [cF, IF] = FF;
        return RA(cF, IF)
      }));
      return (0, iA.jsx)(zA, {
        title: KF("buildAFactory2Game:recipesDigs", {
          seconds: IF
        }),
        count: AF.length,
        children: AF.map((FF => {
          let [IF, AF] = FF;
          const uF = RA(IF, AF),
            iF = uF > cF ? uF : null,
            bF = gc[IF],
            oF = null === iF && sF.has(AF);
          return (0, iA.jsxs)("li", {
            className: is()("Baf2Recipe", {
              Locked: null !== iF,
              Far: bA(iF, cF)
            }),
            children: [oF && (0, iA.jsx)(YA, {}), (0, iA.jsx)(rA, {
              item: IF,
              amount: 1
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, iA.jsx)(rA, {
              item: AF,
              amount: 1
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Os.e)(KF, AF)
            }), void 0 !== bF && (0, iA.jsx)("span", {
              className: "Baf2RecipeMore",
              children: KF("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / bF)
              })
            }), null !== iF && (0, iA.jsx)(kA, {
              tier: iF
            })]
          }, IF)
        }))
      })
    }

    function dA(FF) {
      var cF;
      let {
        def: IF,
        seconds: KF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)();
      return (0, iA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, iA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (cF = IF.fuels) && void 0 !== cF ? cF : []).map((FF => (0, iA.jsx)(rA, {
            item: FF,
            amount: 1
          }, FF))), (0, iA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, iA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, iA.jsx)(ks.b, {
              name: "bolt"
            }), sF("buildAFactory2Game:recipePower", {
              power: sc(IF.powerMade),
              seconds: KF
            })]
          })]
        })
      })
    }

    function XA(FF) {
      let {
        def: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)();
      return (0, iA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, iA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, iA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, iA.jsx)(ks.b, {
              name: "bolt"
            }), IF("buildAFactory2Game:recipeMixer", {
              cryo: IA((0, Ac.B)(cF, cF.cryoMade), "")
            })]
          })
        })
      })
    }

    function yA(FF) {
      let {
        def: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)();
      return (0, iA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, iA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, iA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, iA.jsx)(ks.b, {
              name: "bolt"
            }), IF("buildAFactory2Game:recipeCondenser", {
              power: IA((0, Ac.B)(cF, cF.powerPerOp), ""),
              water: IA((0, Ac.B)(cF, cF.fluidMade), "")
            })]
          })
        })
      })
    }

    function lA(FF) {
      let {
        kind: cF,
        def: IF,
        input: KF,
        tier: sF,
        noSeeds: AF = !1
      } = FF;
      const uF = String(IF.opMs / 1e3);
      return Zc(IF) ? (0, iA.jsx)(CA, {
        seconds: uF
      }) : IF.field ? (0, iA.jsx)(xA, {
        fertilised: null !== KF
      }) : IF.table ? (0, iA.jsx)(aA, {
        tier: sF,
        seconds: uF
      }) : IF.recycles ? (0, iA.jsxs)(iA.Fragment, {
        children: [(0, iA.jsx)(qA, {
          tier: sF,
          seconds: uF,
          noSeeds: AF
        }), (0, iA.jsx)(PA, {
          tier: sF,
          seconds: uF
        })]
      }) : nc(IF) ? (0, iA.jsx)(TA, {
        tier: sF,
        seconds: uF
      }) : void 0 !== IF.fluidMade ? (0, iA.jsx)(yA, {
        def: IF
      }) : void 0 !== IF.cryoMade ? (0, iA.jsx)(XA, {
        def: IF
      }) : void 0 !== IF.powerMade ? (0, iA.jsx)(dA, {
        def: IF,
        seconds: uF
      }) : (0, iA.jsx)(HA, {
        kind: cF,
        input: KF,
        tier: sF,
        seconds: uF
      })
    }

    function HA(FF) {
      let {
        kind: cF,
        input: IF,
        tier: KF,
        seconds: sF
      } = FF;
      const {
        t: AF
      } = (0, Gs.F)(), uF = Hs(), iF = eA(function(FF) {
        const cF = new Map;
        for (const sF of FF) {
          var IF, KF;
          const FF = [sF.output, sF.outputAmount, sF.inputAmount, null === (IF = sF.bonus) || void 0 === IF ? void 0 : IF.item, null === (KF = sF.bonus) || void 0 === KF ? void 0 : KF.chance].join("|"),
            AF = cF.get(FF);
          AF ? AF.inputs.push(sF.input) : cF.set(FF, {
            inputs: [sF.input],
            inputAmount: sF.inputAmount,
            output: sF.output,
            outputAmount: sF.outputAmount,
            bonus: sF.bonus
          })
        }
        return [...cF.values()]
      }(fA(cF, KF).filter(FI)), (FF => tA(FF.output))).filter((FF => MA(tA(FF.output), KF, pA(FF.output))));
      return (0, iA.jsx)(zA, {
        title: AF("buildAFactory2Game:recipesEach", {
          seconds: sF
        }),
        count: iF.length,
        children: iF.map((FF => {
          const cF = null !== IF && FF.inputs.includes(IF),
            sF = FF.inputs.length > 3 ? [cF ? IF : FF.inputs[0]] : FF.inputs,
            iF = tA(FF.output) > KF ? tA(FF.output) : null,
            bF = null === iF && uF.has(FF.output);
          return (0, iA.jsxs)("li", {
            className: is()("Baf2Recipe", {
              InUse: cF,
              Locked: null !== iF,
              Far: bA(iF, KF)
            }),
            children: [bF && (0, iA.jsx)(YA, {}), sF.map(((cF, IF) => (0, iA.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [IF > 0 && (0, iA.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, iA.jsx)(rA, {
                item: cF,
                amount: FF.inputAmount
              })]
            }, cF))), sF.length < FF.inputs.length && (0, iA.jsx)(GA, {
              label: AF("buildAFactory2Game:recipeMore", {
                count: String(FF.inputs.length - sF.length)
              }),
              names: FF.inputs.filter((FF => !sF.includes(FF))).map((FF => (0, Os.e)(AF, FF)))
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, iA.jsx)(rA, {
              item: FF.output,
              amount: FF.outputAmount
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Os.e)(AF, FF.output)
            }), FF.bonus && (0, iA.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [AF("buildAFactory2Game:recipeBonus", {
                percent: oA(FF.bonus.chance)
              }), (0, iA.jsx)(rA, {
                item: FF.bonus.item,
                amount: 1
              })]
            }), null !== iF && (0, iA.jsx)(kA, {
              tier: iF
            })]
          }, `${FF.output}|${FF.inputs[0]}`)
        }))
      })
    }

    function OA(FF) {
      let {
        taught: cF,
        tier: IF
      } = FF;
      const {
        t: KF
      } = (0, Gs.F)(), sF = Hs(), AF = eA(Object.values(lc), (FF => FF.tier)).filter((FF => MA(FF.tier, IF)));
      return (0, iA.jsx)(zA, {
        title: KF("buildAFactory2Game:benchCanMake"),
        count: AF.length,
        startOpen: !1,
        children: AF.map((FF => {
          const AF = FF.tier > IF,
            uF = !AF && sF.has(FF.output);
          return (0, iA.jsxs)("li", {
            className: is()("Baf2Recipe", {
              InUse: FF.output === cF,
              Locked: AF,
              Far: bA(AF ? FF.tier : null, IF)
            }),
            children: [uF && (0, iA.jsx)(YA, {}), (0, iA.jsx)(rA, {
              item: FF.output,
              amount: FF.outputAmount
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Os.e)(KF, FF.output)
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), FF.inputs.map((FF => (0, iA.jsx)(rA, {
              item: FF.item,
              amount: FF.amount
            }, FF.item))), AF && (0, iA.jsx)(kA, {
              tier: FF.tier
            })]
          }, FF.output)
        }))
      })
    }
    var UA, hA, mA, nA, ZA;
    const jA = fc.Generator,
      NA = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      wA = 1e3 * (null !== (UA = jA.powerMade) && void 0 !== UA ? UA : 0) / jA.opMs,
      EA = Math.min(...(null !== (hA = jA.fuels) && void 0 !== hA ? hA : []).map((FF => wc[FF]))) / 1e3,
      gA = fc["Volt Engine"],
      WA = 1e3 * (null !== (mA = gA.powerMade) && void 0 !== mA ? mA : 0) / gA.opMs,
      vA = wc[null !== (nA = null === (ZA = gA.fuels) || void 0 === ZA ? void 0 : ZA[0]) && void 0 !== nA ? nA : ""] / 1e3;

    function Fu(FF) {
      let {
        item: cF,
        label: IF,
        value: KF,
        note: sF,
        dim: AF
      } = FF;
      return (0, iA.jsxs)("li", {
        className: is()("Baf2PowerRow", {
          Dim: AF
        }),
        children: [(0, iA.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, iA.jsx)(Qs.c, {
            itemName: cF,
            amount: 0
          })
        }), (0, iA.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, iA.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: IF
          }), sF && (0, iA.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: sF
          })]
        }), (0, iA.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: KF
        })]
      })
    }

    function cu(FF, cF, IF, KF) {
      var sF;
      const AF = void 0 === KF ? fc[FF] : function(FF, cF) {
          if (null === cF) return FF;
          let IF = Fc.get(cF);
          return IF || (IF = {
            ...FF,
            powerPerOp: vF(FF, cF),
            farmMob: cF
          }, Fc.set(cF, IF)), IF
        }(fc[FF], KF),
        uF = cF && AF.couplable ? qc(AF, IF) : AF;
      return 1e3 * (null !== (sF = uF.powerPerOp) && void 0 !== sF ? sF : 0) / uF.opMs
    }

    function Iu(FF) {
      var cF, IF, KF, sF, AF, uF, iF, bF;
      let {
        message: oF
      } = FF;
      const {
        t: rF
      } = (0, Gs.F)(), GF = (FF, cF) => rF("buildAFactory2Game:powerPerSecond", {
        rate: IA(FF, cF)
      }), [kF, QF] = oF.baf2PowerGenerators, YF = oF.baf2PowerGeneratorFuel, zF = oF.baf2PowerSunPanels, BF = null !== (cF = oF.baf2PowerSunShare) && void 0 !== cF ? cF : 1, JF = oF.baf2PowerVaults, SF = oF.baf2PowerUsers, [VF, tF] = null !== (IF = oF.baf2PowerEngines) && void 0 !== IF ? IF : [0, 0], RF = null !== (KF = oF.baf2PowerEngineCells) && void 0 !== KF ? KF : 0, pF = null !== (sF = oF.baf2PowerPads) && void 0 !== sF ? sF : 0, fF = null !== (AF = oF.baf2PowerCharge) && void 0 !== AF ? AF : 0, [MF, eF] = null !== (uF = oF.baf2PowerReactors) && void 0 !== uF ? uF : [0, 0], [DF, LF] = null !== (iF = oF.baf2PowerBatteries) && void 0 !== iF ? iF : [0, 0];
      let CF = rF("buildAFactory2Game:powerEngineCells", {
        amount: String(RF)
      });
      RF > 0 && tF > 0 && (CF = rF("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(RF),
        time: AA(rF, RF * vA / tF)
      }));
      let xF = rF("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(YF)
      });
      YF > 0 && QF > 0 && (xF = rF("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(YF),
        time: AA(rF, YF * EA / QF)
      }));
      const aF = kF + VF + zF + MF;
      return (0, iA.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, iA.jsxs)("section", {
          children: [(0, iA.jsxs)("h3", {
            children: [rF("buildAFactory2Game:powerMaking"), (0, iA.jsx)("span", {
              children: GF(oF.baf2PowerMadePerS, "+")
            })]
          }), (0, iA.jsxs)("ul", {
            children: [0 === aF && (0, iA.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: rF("buildAFactory2Game:powerNoMakers")
            }), kF > 0 && (0, iA.jsx)(Fu, {
              item: "Generator",
              label: `${(0,Os.e)(rF,"Generator")} \xd7${kF}`,
              note: `${rF("buildAFactory2Game:powerRunning",{amount:String(QF)})} \xb7 ${xF}`,
              value: GF(QF * wA, "+"),
              dim: 0 === QF
            }), VF > 0 && (0, iA.jsx)(Fu, {
              item: "Volt Engine",
              label: `${(0,Os.e)(rF,"Volt Engine")} \xd7${VF}`,
              note: `${rF("buildAFactory2Game:powerRunning",{amount:String(tF)})} \xb7 ${CF}`,
              value: GF(tF * WA, "+"),
              dim: 0 === tF
            }), zF > 0 && (0, iA.jsx)(Fu, {
              item: "Solar Panel",
              label: `${(0,Os.e)(rF,"Solar Panel")} \xd7${zF}`,
              note: rF(BF < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: GF(4 * zF * BF, "+")
            }), MF > 0 && (0, iA.jsx)(Fu, {
              item: "Reactor Frame",
              label: `${rF("buildAFactory2Game:powerReactors")} \xd7${MF}`,
              note: rF("buildAFactory2Game:powerRunning", {
                amount: String(eF)
              }),
              value: GF(null !== (bF = oF.baf2PowerReactorPerS) && void 0 !== bF ? bF : 0, "+"),
              dim: 0 === eF
            })]
          })]
        }), (0, iA.jsxs)("section", {
          children: [(0, iA.jsxs)("h3", {
            children: [rF("buildAFactory2Game:powerStorage"), (0, iA.jsx)("span", {
              children: sc(oF.baf2PowerCap)
            })]
          }), (JF > 0 || DF > 0) && (0, iA.jsxs)("ul", {
            children: [JF > 0 && (0, iA.jsx)(Fu, {
              item: "Charge Vault",
              label: `${(0,Os.e)(rF,"Charge Vault")} \xd7${JF}`,
              value: `+${sc(8e3*JF)}`
            }), DF > 0 && (0, iA.jsx)(Fu, {
              item: "Battery Cell",
              label: `${rF("buildAFactory2Game:powerBatteries")} \xd7${DF}`,
              value: `+${sc(LF)}`
            })]
          })]
        }), (0, iA.jsxs)("section", {
          children: [(0, iA.jsxs)("h3", {
            children: [rF("buildAFactory2Game:powerUsing"), (0, iA.jsx)("span", {
              children: GF(oF.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, iA.jsxs)("ul", {
            children: [0 === SF.length && 0 === pF && 0 === fF && (0, iA.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: rF("buildAFactory2Game:powerNoUsers")
            }), SF.map((FF => {
              let [cF, IF, KF, sF, AF = 1, uF] = FF, iF = IF ? rF(NA[AF - 1], {
                name: (0, Os.e)(rF, cF)
              }) : (0, Os.e)(rF, cF);
              return void 0 !== uF && (iF = rF("buildAFactory2Game:powerFarmName", {
                name: iF,
                mob: rF(EF(uF))
              })), (0, iA.jsx)(Fu, {
                item: cF,
                label: `${iF} \xd7${KF}`,
                note: rF("buildAFactory2Game:powerRunning", {
                  amount: String(sF)
                }),
                value: sF > 0 ? GF(sF * cu(cF, IF, AF, uF), "\u2212") : rF("buildAFactory2Game:powerIdle"),
                dim: 0 === sF
              }, `${cF}|${IF}|${AF}|${uF}`)
            })), pF > 0 && (0, iA.jsx)(Fu, {
              item: "Charging Pad",
              label: `${(0,Os.e)(rF,"Charging Pad")} \xd7${pF}`,
              value: rF("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), fF > 0 && (0, iA.jsx)(Fu, {
              item: "Homestead Core",
              label: rF("buildAFactory2Game:powerCharge"),
              value: GF(fF, "\u2212")
            }), oF.baf2PowerStarved > 0 && (0, iA.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, iA.jsx)(ks.b, {
                name: "triangle-exclamation"
              }), rF("buildAFactory2Game:powerStarved", {
                amount: String(oF.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Ku = IF(5858),
      su = IF(1714),
      Au = IF(39656);
    class uu extends Au.b {}

    function iu(FF, cF) {
      const IF = () => {
          const IF = FF.get();
          if (!IF || !cF) return IF;
          const [KF, sF, AF] = IF.baf2PowerAt;
          return KF === cF[0] && sF === cF[1] && AF === cF[2] ? IF : null
        },
        [sF, AF] = (0, KF.useState)(IF);
      return (0, KF.useEffect)((() => (AF(IF()), FF.subscribe((() => {
        AF(IF())
      })))), [FF, ...null !== cF && void 0 !== cF ? cF : []]), sF
    }

    function bu(FF) {
      return {
        stored: FF.baf2PowerStored,
        cap: FF.baf2PowerCap,
        madePerS: FF.baf2PowerMadePerS,
        usedPerS: FF.baf2PowerUsedPerS
      }
    }

    function ou(FF) {
      let {
        stored: cF,
        cap: IF
      } = FF;
      return (0, iA.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, iA.jsx)("div", {
          style: {
            width: `${Math.min(100,100*cF/Math.max(1,IF))}%`
          }
        })
      })
    }

    function ru(FF) {
      let {
        figures: cF,
        labelled: IF = !1
      } = FF;
      const {
        t: KF
      } = (0, Gs.F)(), sF = cF.madePerS - cF.usedPerS, {
        text: AF,
        draining: uF
      } = function(FF, cF) {
        let {
          stored: IF,
          cap: KF,
          madePerS: sF,
          usedPerS: AF
        } = cF;
        const uF = sF - AF;
        return IF >= KF ? {
          text: FF("buildAFactory2Game:powerFull"),
          draining: !1
        } : uF > .05 ? {
          text: FF("buildAFactory2Game:powerFullIn", {
            time: AA(FF, (KF - IF) / uF)
          }),
          draining: !1
        } : uF < -.05 ? {
          text: FF("buildAFactory2Game:powerEmptyIn", {
            time: AA(FF, IF / -uF)
          }),
          draining: !0
        } : {
          text: FF("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(KF, cF);
      return (0, iA.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, iA.jsx)(ou, {
          stored: cF.stored,
          cap: cF.cap
        }), (0, iA.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, iA.jsx)("span", {
            children: KF(IF ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: sc(cF.stored),
              cap: sc(cF.cap)
            })
          }), (0, iA.jsxs)("span", {
            className: is()("Baf2PowerNet", {
              Draining: uF
            }),
            children: [KF("buildAFactory2Game:powerPerSecond", {
              rate: IA(Math.abs(sF), sF < 0 ? "\u2212" : "+")
            }), " \xb7 ", AF]
          })]
        })]
      })
    }

    function Gu(FF) {
      let {
        stored: cF,
        cap: IF,
        rates: KF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)();
      return KF ? (0, iA.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, iA.jsx)(ru, {
          figures: {
            stored: cF,
            cap: IF,
            madePerS: KF[0],
            usedPerS: KF[1]
          },
          labelled: !0
        })
      }) : (0, iA.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, iA.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, iA.jsx)(ou, {
            stored: cF,
            cap: IF
          }), (0, iA.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, iA.jsx)("span", {
              children: sF("buildAFactory2Game:powerStoredLabelled", {
                stored: sc(cF),
                cap: sc(IF)
              })
            })
          })]
        })
      })
    }

    function ku(FF) {
      let {
        store: cF,
        close: IF
      } = FF;
      const {
        t: KF
      } = (0, Gs.F)(), sF = iu(cF);
      return (0, iA.jsx)(Ku.c, {
        close: IF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, iA.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              children: [(0, iA.jsx)("h2", {
                id: "baf2PowerTitle",
                children: KF("buildAFactory2Game:powerTitle")
              }), (0, iA.jsx)("p", {
                children: KF("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, iA.jsx)(su.j, {
              onClick: IF
            })]
          }), sF && (0, iA.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, iA.jsx)(ru, {
              figures: bu(sF)
            }), (0, iA.jsx)(Iu, {
              message: sF
            })]
          })]
        })
      })
    }

    function Qu(FF) {
      var cF;
      let {
        kind: IF,
        def: sF,
        Cc: AF,
        power: uF,
        stored: iF,
        cap: bF
      } = FF;
      const {
        t: oF
      } = (0, Gs.F)(), rF = iu(uF, AF), [GF, kF] = (0, KF.useState)(!1);
      return (0, iA.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, iA.jsx)(lA, {
          kind: IF,
          def: sF,
          input: null,
          tier: null !== (cF = null === rF || void 0 === rF ? void 0 : rF.baf2PowerTier) && void 0 !== cF ? cF : 1
        }), (0, iA.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: oF("buildAFactory2Game:powerTitle")
        }), rF && (0, iA.jsx)(ru, {
          figures: bu(rF)
        }), !rF && (0, iA.jsx)(Gu, {
          stored: iF,
          cap: bF,
          rates: null
        }), rF && (0, iA.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            kF(!GF)
          },
          "aria-expanded": GF,
          children: oF(GF ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), rF && GF && (0, iA.jsx)(Iu, {
          message: rF
        })]
      })
    }
    class Yu {
      constructor(FF) {
        this.sendMessageToServer = FF, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(FF, cF) {
        this.sendMessageToServer(FF, cF)
      }
      sendIslandEdit(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = IF, this.send(FF, cF), this.islandEdits.count
      }
      syncIslandEdits(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: IF
        } = this, KF = cF - IF.lastAtMs < ts.c;
        IF.count = KF ? Math.max(IF.count, FF) : FF
      }
    }
    const zu = (0, KF.createContext)(null);

    function Bu() {
      const FF = (0, KF.useContext)(zu);
      if (!FF) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return FF
    }

    function Ju(FF, cF) {
      return null !== cF && void 0 !== cF ? cF : 1 === FF
    }

    function Su(FF, cF) {
      return FF.every((FF => {
        var IF;
        let [KF, , sF] = FF;
        return !Ju(sF, null === (IF = cF.get(KF)) || void 0 === IF ? void 0 : IF.SG)
      }))
    }

    function Vu(FF, cF, IF) {
      if (0 === FF.size) return FF;
      const KF = new Map(FF);
      for (const [sF, AF] of FF) {
        const FF = cF.find((FF => {
          let [cF] = FF;
          return cF === sF
        }));
        (!FF || AF.SG === (1 === FF[2]) || AF.atMs < IF) && KF.delete(sF)
      }
      return KF
    }

    function tu(FF) {
      var cF;
      let {
        Cc: IF,
        input: sF,
        drops: AF,
        seconds: uF
      } = FF;
      const {
        t: iF
      } = (0, Gs.F)(), bF = Bu(), [oF, rF] = (0, KF.useState)(new Map);
      (0, KF.useEffect)((() => {
        AF && rF((FF => Vu(FF, AF, Date.now() - ts.c)))
      }), [AF]), (0, KF.useEffect)((() => {
        const FF = function(FF, cF) {
          let IF = null;
          for (const {
              atMs: KF
            }
            of FF.values()) IF = null === IF ? KF : Math.min(IF, KF);
          return null === IF ? null : IF + cF
        }(oF, ts.c);
        if (null === FF || !AF) return;
        const cF = setTimeout((() => {
          rF((FF => Vu(FF, AF, Date.now() - ts.c)))
        }), Math.max(0, FF - Date.now()) + 1);
        return () => {
          clearTimeout(cF)
        }
      }), [oF, AF]);
      const GF = gF(sF),
        kF = null !== GF && null !== AF && Su(AF, oF),
        QF = function(FF, cF, IF) {
          return null === FF || null === cF || Su(cF, IF) ? 0 : jF[nF[FF]]
        }(GF, AF, oF);
      return (0, iA.jsxs)(zA, {
        title: iF("buildAFactory2Game:farmDropsTitle", {
          seconds: uF
        }),
        count: null !== (cF = null === AF || void 0 === AF ? void 0 : AF.length) && void 0 !== cF ? cF : 0,
        children: [QF > 0 && (0, iA.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: iF("buildAFactory2Game:farmDropsPower", {
            power: String(QF)
          })
        }), (null === GF || !AF) && (0, iA.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: iF("buildAFactory2Game:farmDropsEmpty")
        }), kF && (0, iA.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: iF("buildAFactory2Game:farmDropsAllVoided")
        }), null !== GF && (null === AF || void 0 === AF ? void 0 : AF.map((FF => {
          var cF;
          let [KF, sF, AF] = FF;
          const uF = sF < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            GF = Ju(AF, null === (cF = oF.get(KF)) || void 0 === cF ? void 0 : cF.SG);
          return (0, iA.jsxs)("li", {
            className: is()("Baf2Recipe Baf2FarmDrop", {
              Voided: !GF
            }),
            children: [(0, iA.jsx)(rA, {
              item: KF,
              amount: 1
            }), (0, iA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Os.e)(iF, KF)
            }), (0, iA.jsx)("span", {
              className: "Baf2FarmRate",
              children: iF(uF, {
                amount: String(sF)
              })
            }), (0, iA.jsx)("button", {
              type: "button",
              className: is()("Baf2FarmToggle SmallTextBold", {
                Kept: GF
              }),
              "aria-pressed": GF,
              onClick: () => {
                rF(new Map(oF).set(KF, {
                  SG: !GF,
                  atMs: Date.now()
                })), bF.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [IF[0], IF[1], IF[2]],
                  baf2FarmVoidItem: KF
                })
              },
              children: iF(GF ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, KF)
        })))]
      })
    }
    var Ru;
    const pu = String(null !== (Ru = fc.Synthesizer.waterPerOp) && void 0 !== Ru ? Ru : 0);

    function fu(FF) {
      let {
        Cc: cF,
        taught: IF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)(), AF = Bu(), [uF, iF] = (0, KF.useState)(null);
      (0, KF.useEffect)((() => {
        null !== uF && IF === uF && iF(null)
      }), [uF, IF]);
      const bF = null !== uF && void 0 !== uF ? uF : IF;
      let oF = sF("buildAFactory2Game:synthPick");
      return null !== bF && (oF = sF("buildAFactory2Game:synthGrows", {
        name: (0, Os.e)(sF, bF),
        input: (0, Os.e)(sF, Yc),
        water: pu
      })), (0, iA.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, iA.jsx)("div", {
          className: is()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === bF
          }),
          children: oF
        }), (0, iA.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: zc.map(((FF, IF) => {
            const KF = (0, Os.e)(sF, FF),
              uF = FF === bF;
            return (0, iA.jsx)("li", {
              children: (0, iA.jsx)("button", {
                type: "button",
                className: is()("Baf2SynthTile", {
                  Selected: uF
                }),
                title: KF,
                "aria-label": KF,
                "aria-pressed": uF,
                onClick: () => {
                  uF || (iF(FF), AF.send("baf2Synth", {
                    baf2SynthAt: [cF[0], cF[1], cF[2]],
                    baf2SynthChoice: IF
                  }))
                },
                children: (0, iA.jsx)(Qs.c, {
                  itemName: FF,
                  amount: 0
                })
              })
            }, FF)
          }))
        })]
      })
    }
    const Mu = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function eu(FF) {
      let {
        kind: cF,
        tier: IF,
        coupled: KF,
        level: sF,
        slot: AF
      } = FF;
      const {
        t: uF
      } = (0, Gs.F)(), bF = Kc(ec);
      if (!KF && null !== IF && IF < bF) return (0, iA.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, iA.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, iA.jsx)(ks.b, {
            name: "lock"
          })
        }), (0, iA.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: uF("buildAFactory2Game:upgradeLocked")
        }), (0, iA.jsx)("span", {
          className: "Baf2TierTag",
          children: uF("buildAFactory2Game:tierTag", {
            tier: String(bF)
          })
        })]
      });
      const oF = function(FF, cF) {
          if (iF() && "Crusher" !== FF && null !== cF) {
            if (Du(Lc, cF)) return {
              item: Lc,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Du(Dc, cF)) return {
              item: Dc,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: ec,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(cF, IF),
        rF = uF(KF ? Mu[sF - 1] : oF.emptyKey),
        GF = null !== IF ? function(FF, cF, IF, KF) {
          if (!iF() || !IF || "Crusher" === FF || cF < 10) return null;
          const sF = Kc(Lc);
          if (KF < 3 && sF > 1 && (2 === KF || cF >= sF)) return {
            tier: sF,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const AF = Kc(Dc);
          if (1 === KF && AF > 1) return {
            tier: AF,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(cF, IF, KF, sF) : null;
      return (0, iA.jsxs)("div", {
        className: is()("Baf2UpgradeSocket", {
          Fitted: KF
        }),
        children: [(0, iA.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [KF && AF, !KF && (0, iA.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, iA.jsx)(Qs.c, {
              itemName: oF.item,
              amount: 0
            })
          })]
        }), (0, iA.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, iA.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: uF("buildAFactory2Game:upgradeTitle")
          }), (0, iA.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: rF
          }), KF && sF >= 2 && "Crusher" === cF && (0, iA.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: uF("buildAFactory2Game:couplerCrusherHint")
          }), GF && null !== IF && IF < GF.tier && (0, iA.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, iA.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, iA.jsx)(ks.b, {
                name: "lock"
              })
            }), uF(GF.lockedKey), (0, iA.jsx)("span", {
              className: "Baf2TierTag",
              children: uF("buildAFactory2Game:tierTag", {
                tier: String(GF.tier)
              })
            })]
          }), GF && null !== IF && IF >= GF.tier && (0, iA.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: uF(GF.nextKey)
          })]
        })]
      })
    }

    function Du(FF, cF) {
      const IF = Kc(FF);
      return IF > 1 && cF >= IF
    }
    var Lu = IF(40013);
    const Cu = (0, Ac.B)(fc.Condenser, fc.Condenser.fluidMade),
      xu = .05;
    class au extends Au.b {}

    function qu(FF) {
      return IA(FF, "")
    }

    function Pu(FF, cF, IF) {
      return FF(cF ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: IF
      })
    }

    function Tu(FF, cF, IF, KF) {
      return IF <= xu && KF <= xu ? null : KF <= xu || IF <= xu ? Pu(FF, cF, KF <= xu ? IA(IF, "+") : IA(KF, "\u2212")) : FF(cF ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: qu(IF),
        used: qu(KF)
      })
    }

    function du(FF, cF) {
      return Math.min(100, 100 * FF / Math.max(1, cF))
    }

    function Xu(FF) {
      let {
        stored: cF,
        cap: IF,
        netPerS: KF,
        rates: sF,
        cryo: AF
      } = FF;
      const {
        t: uF
      } = (0, Gs.F)(), iF = function(FF, cF, IF, KF) {
        return IF <= 0 ? FF("buildAFactory2Game:waterNoStorage") : cF >= IF ? FF("buildAFactory2Game:powerFull") : KF > xu ? FF("buildAFactory2Game:powerFullIn", {
          time: AA(FF, (IF - cF) / KF)
        }) : KF < -.05 ? cF <= 0 ? FF("buildAFactory2Game:waterEmpty") : FF("buildAFactory2Game:powerEmptyIn", {
          time: AA(FF, cF / -KF)
        }) : FF("buildAFactory2Game:powerSteady")
      }(uF, cF, IF, KF), bF = IF > 0 && cF < IF && Math.abs(KF) <= xu, oF = uF(AF ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), rF = null !== sF ? `${sF} \xb7 ${iF}` : bF ? oF : `${oF} \xb7 ${iF}`;
      return (0, iA.jsxs)(iA.Fragment, {
        children: [(0, iA.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, iA.jsx)("div", {
            style: {
              width: `${du(cF,IF)}%`
            }
          })
        }), (0, iA.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, iA.jsx)("span", {
            children: IF > 0 && uF("buildAFactory2Game:powerStored", {
              stored: (0, Ac.K)(cF),
              cap: (0, Ac.K)(IF)
            })
          }), (0, iA.jsx)("span", {
            className: is()("Baf2WaterNet", {
              Draining: KF < -.05
            }),
            children: rF
          })]
        })]
      })
    }

    function yu(FF) {
      let {
        water: cF,
        at: IF,
        side: KF = null
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)(), AF = Bu(), [uF, iF, bF] = cF;
      return (0, iA.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, iA.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, iA.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: sF(null === KF ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${KF}`)
          }), (0, iA.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              AF.send(Ac.v, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [IF[0], IF[1], IF[2]],
                baf2WaterOpenCryo: "cryoOut" === KF
              })
            },
            children: sF("buildAFactory2Game:waterDetails")
          })]
        }), (0, iA.jsx)(Xu, {
          stored: uF,
          cap: iF,
          netPerS: bF,
          rates: Pu(sF, "cryoOut" === KF, IA(Math.abs(bF), bF < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === KF
        })]
      })
    }

    function lu(FF, cF) {
      var IF, KF, sF;
      const AF = !0 === cF.baf2WaterCryo,
        uF = null !== (IF = null === (KF = cF.baf2WaterMakers.find((FF => FF[0] === (AF ? Ac.b : "Condenser")))) || void 0 === KF ? void 0 : KF[1]) && void 0 !== IF ? IF : 0,
        iF = [],
        bF = (cF, IF, KF) => {
          cF > 0 && iF.push(FF(1 === cF ? IF : KF, {
            count: String(cF)
          }))
        };
      return AF ? bF(uF, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : bF(uF, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), bF(null !== (sF = cF.baf2WaterPipes) && void 0 !== sF ? sF : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), bF(cF.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), iF.join(" \xb7 ")
    }

    function Hu(FF, cF) {
      if (!0 === cF.baf2WaterCryo) return function(FF, cF) {
        const IF = fc[Ac.b];
        switch (cF.baf2WaterThis) {
          case "pipe":
            return {
              text: FF("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var KF;
            const [sF, AF] = null !== (KF = cF.baf2WaterThisRates) && void 0 !== KF ? KF : [(0, Ac.B)(IF, IF.cryoMade), (0, Ac.B)(IF, IF.powerPerOp)];
            return !0 === cF.baf2WaterDriven ? {
              text: FF("buildAFactory2Game:cryoThisMixerDriven", {
                rate: qu(sF)
              }),
              bad: !1
            } : {
              text: FF("buildAFactory2Game:cryoThisMixer", {
                rate: qu(sF),
                power: qu(AF)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: FF("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(FF, cF);
      const IF = !0 === cF.baf2WaterDriven,
        KF = fc.Condenser;
      switch (cF.baf2WaterThis) {
        case "pipe":
          return {
            text: FF("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: FF("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: FF("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: FF("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: FF("buildAFactory2Game:waterThisTank", {
              tank: (0, Ac.K)(Ac.p),
              cap: (0, Ac.K)(cF.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var sF;
          const [AF, uF] = null !== (sF = cF.baf2WaterThisRates) && void 0 !== sF ? sF : [Cu, (0, Ac.B)(KF, KF.powerPerOp)];
          return IF ? {
            text: FF("buildAFactory2Game:waterThisCondenserDriven", {
              rate: qu(AF)
            }),
            bad: !1
          } : {
            text: FF("buildAFactory2Game:waterThisCondenser", {
              rate: qu(AF),
              power: qu(uF)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: FF("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Ou(FF, cF) {
      const IF = cF.baf2WaterMakers.some((FF => !0 === FF[5]));
      if (!0 === cF.baf2WaterCryo) {
        const KF = cF.baf2WaterUsedPerS - cF.baf2WaterMadePerS,
          sF = IF || KF <= xu ? 0 : (0, Ac.y)(KF);
        return 0 === sF ? null : sF > 1 ? FF("buildAFactory2Game:cryoNextMixers", {
          mixers: String(sF)
        }) : FF("buildAFactory2Game:cryoNextOne")
      }
      const KF = IF ? null : function(FF, cF) {
        const IF = cF - FF;
        return IF <= xu ? null : Math.ceil(IF / Cu)
      }(cF.baf2WaterMadePerS, cF.baf2WaterUsedPerS);
      return null === KF ? null : KF > 1 ? FF("buildAFactory2Game:waterNextCondensers", {
        condensers: String(KF)
      }) : FF("buildAFactory2Game:waterNextOne")
    }

    function Uu(FF) {
      let {
        item: cF,
        label: IF,
        note: KF,
        value: sF,
        dim: AF,
        bad: uF
      } = FF;
      return (0, iA.jsxs)("li", {
        className: is()("Baf2WaterRow", {
          Dim: AF,
          Bad: uF
        }),
        children: [(0, iA.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, iA.jsx)(Qs.c, {
            itemName: cF,
            amount: 0
          })
        }), (0, iA.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, iA.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: IF
          }), KF && (0, iA.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: KF
          })]
        }), (0, iA.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: sF
        })]
      })
    }

    function hu(FF) {
      return Lu.m[FF] ? FF : "Reactor Port"
    }

    function mu(FF) {
      let {
        message: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)(), KF = !0 === cF.baf2WaterCryo, sF = (FF, cF) => Pu(IF, KF, IA(FF, cF));
      return (0, iA.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, iA.jsxs)("section", {
          children: [(0, iA.jsxs)("h3", {
            children: [IF("buildAFactory2Game:waterMakes"), (0, iA.jsx)("span", {
              children: sF(cF.baf2WaterMadePerS, "+")
            })]
          }), (0, iA.jsxs)("ul", {
            children: [0 === cF.baf2WaterMakers.length && (0, iA.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: IF(KF ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), cF.baf2WaterMakers.map((FF => {
              let [cF, KF, AF, uF, iF, bF] = FF;
              const oF = IF("buildAFactory2Game:powerRunning", {
                amount: String(AF)
              });
              let rF = iF > 0 ? IF("buildAFactory2Game:waterMakerPower", {
                running: oF,
                power: qu(iF)
              }) : oF;
              return bF && (rF = IF(0 === AF && uF <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, iA.jsx)(Uu, {
                item: cF,
                label: `${(0,Os.e)(IF,cF)} \xd7${KF}`,
                note: rF,
                value: AF > 0 || bF && uF > 0 ? sF(uF, "+") : IF("buildAFactory2Game:powerIdle"),
                dim: 0 === AF && !bF,
                bad: bF
              }, cF)
            }))]
          })]
        }), (0, iA.jsxs)("section", {
          children: [(0, iA.jsxs)("h3", {
            children: [IF("buildAFactory2Game:waterUses"), (0, iA.jsx)("span", {
              children: sF(cF.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, iA.jsxs)("ul", {
            children: [0 === cF.baf2WaterUsers.length && (0, iA.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: IF(KF ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), cF.baf2WaterUsers.map((FF => {
              let [cF, KF, AF, uF] = FF;
              const iF = Lu.m[cF] ? (0, Os.e)(IF, cF) : cF;
              return (0, iA.jsx)(Uu, {
                item: hu(cF),
                label: KF > 1 ? `${iF} \xd7${KF}` : iF,
                note: uF ? IF("buildAFactory2Game:waterPortFirst") : void 0,
                value: AF > 0 ? sF(AF, "\u2212") : IF("buildAFactory2Game:powerIdle"),
                dim: 0 === AF
              }, cF)
            }))]
          })]
        })]
      })
    }

    function nu(FF) {
      var cF, IF, KF, sF, AF;
      let {
        store: uF,
        close: iF
      } = FF;
      const {
        t: bF
      } = (0, Gs.F)(), oF = (0, Au.f)(uF), rF = null !== (cF = null === oF || void 0 === oF ? void 0 : oF.baf2WaterStored) && void 0 !== cF ? cF : 0, GF = null !== (IF = null === oF || void 0 === oF ? void 0 : oF.baf2WaterCap) && void 0 !== IF ? IF : 0, kF = null !== (KF = null === oF || void 0 === oF ? void 0 : oF.baf2WaterMadePerS) && void 0 !== KF ? KF : 0, QF = null !== (sF = null === oF || void 0 === oF ? void 0 : oF.baf2WaterUsedPerS) && void 0 !== sF ? sF : 0, YF = null !== (AF = null === oF || void 0 === oF ? void 0 : oF.baf2WaterNetPerS) && void 0 !== AF ? AF : kF - QF, zF = oF && Hu(bF, oF), BF = oF && Ou(bF, oF), JF = !0 === (null === oF || void 0 === oF ? void 0 : oF.baf2WaterCryo);
      return (0, iA.jsx)(Ku.c, {
        close: iF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, iA.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== oF && GF <= 0 ? (0, iA.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, iA.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, iA.jsx)(Qs.c, {
                  itemName: JF ? sI.e : Ac.i,
                  amount: 0
                })
              }), (0, iA.jsxs)("div", {
                children: [(0, iA.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: bF(JF ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), oF && (0, iA.jsx)("p", {
                  children: lu(bF, oF)
                })]
              })]
            }), (0, iA.jsx)(su.j, {
              onClick: iF
            })]
          }), oF && zF && (0, iA.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, iA.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, iA.jsx)(Xu, {
                stored: rF,
                cap: GF,
                netPerS: YF,
                cryo: JF,
                rates: Tu(bF, JF, kF, QF)
              })
            }), (0, iA.jsx)("div", {
              className: is()("Baf2WaterThis", {
                Bad: zF.bad
              }),
              children: zF.text
            }), oF.baf2WaterDriven && (0, iA.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, iA.jsx)(ks.b, {
                name: "bolt"
              }), bF(JF ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), BF && (0, iA.jsx)("p", {
              className: "Baf2WaterNext",
              children: BF
            }), (0, iA.jsx)(mu, {
              message: oF
            })]
          })]
        })
      })
    }

    function Zu(FF) {
      let {
        requests: cF,
        children: IF
      } = FF;
      return (0, iA.jsx)(zu.Provider, {
        value: cF,
        children: (0, iA.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: FF => {
            FF.repeat && "Enter" === FF.key && (FF.preventDefault(), FF.stopPropagation())
          },
          children: IF
        })
      })
    }
    class ju {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(FF, cF) {
        const IF = this.get(FF);
        IF && null === cF.opLeftMs && null === cF.fuelLeftMs && cF.status === IF.status ? cF = {
          ...cF,
          opLeftMs: IF.opLeftMs,
          fuelLeftMs: IF.fuelLeftMs,
          burning: IF.burning
        } : this.updates++, this.pos = FF, this.view = cF;
        for (const KF of this.listeners) KF()
      }
      get(FF) {
        return null !== this.pos && this.pos[0] === FF[0] && this.pos[1] === FF[1] && this.pos[2] === FF[2] ? this.view : null
      }
      forget(FF) {
        null !== this.get(FF) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function Nu(FF, cF, IF, KF) {
      return "noFuel" === cF && KF && !Nc(fc[FF]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === cF && !0 === (null === IF || void 0 === IF ? void 0 : IF.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === cF && !0 === (null === IF || void 0 === IF ? void 0 : IF.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === cF && !0 === (null === IF || void 0 === IF ? void 0 : IF.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === cF && !0 === (null === IF || void 0 === IF ? void 0 : IF.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : wu(cF, IF) ? "buildAFactory2Game:machineStatus_noInputShort" : function(FF, cF) {
        const IF = fc[FF];
        if ("noFuel" === cF && void 0 !== IF.fuels) return Nc(IF) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (IF.mobFarm && ("noInput" === cF || "badInput" === cF)) return `buildAFactory2Game:machineStatus_${cF}MobFarm`;
        if ("outputFull" === cF && (void 0 !== IF.table || IF.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === cF && Xc(IF)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== IF.cryoMade && ("noInput" === cF || "noOutlet" === cF || "fluidFull" === cF)) return `buildAFactory2Game:machineStatus_${cF}Mixer`;
        return `buildAFactory2Game:machineStatus_${cF}`
      }(FF, cF)
    }

    function wu(FF, cF) {
      return "noInput" === FF && null !== cF && void 0 !== cF && cF.input && cF.inputShort ? {
        input: cF.input,
        short: cF.inputShort
      } : null
    }

    function Eu(FF) {
      return bs(FF) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== FF.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function gu(FF) {
      const cF = (0, hF.Xe)(FF);
      return `Baf2Pane Baf2Pane${cF.charAt(0).toUpperCase()}${cF.slice(1)}`
    }

    function Wu(FF, cF) {
      const [IF, sF] = (0, KF.useState)((() => FF.get(cF)));
      return (0, KF.useEffect)((() => {
        sF(FF.get(cF));
        const IF = FF.subscribe((() => {
          sF(FF.get(cF))
        }));
        return () => {
          IF(), FF.forget(cF)
        }
      }), [FF, ...cF]), IF
    }

    function vu(FF, cF, IF, KF) {
      const sF = fc[FF],
        AF = cF && sF.couplable ? qc(sF, IF) : sF,
        uF = null !== KF && nc(AF) ? function(FF, cF) {
          var IF;
          return null !== (IF = null !== cF && nc(FF) ? gc[cF] : void 0) && void 0 !== IF ? IF : FF.opMs
        }(AF, Wc(KF)) : AF.opMs;
      return uF === AF.opMs ? AF : {
        ...AF,
        opMs: uF
      }
    }

    function Fi(FF) {
      let {
        running: cF,
        opMs: IF,
        opLeftMs: KF,
        updateCount: sF
      } = FF;
      return (0, iA.jsx)("div", {
        className: is()("Baf2MachineProgress", {
          Running: cF
        }),
        children: (0, iA.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: IF / 1e3 + "s",
            animationDelay: null === KF ? void 0 : (KF - IF) / 1e3 + "s"
          }
        }, sF)
      })
    }

    function ci(FF) {
      let {
        running: cF,
        leftMs: IF,
        periodMs: KF,
        updateCount: sF
      } = FF;
      const {
        t: AF
      } = (0, Gs.F)(), uF = Math.min(Math.max(null !== IF && void 0 !== IF ? IF : 0, 0), KF), iF = cF && uF > 0, bF = AF("buildAFactory2Game:machineBarFuel");
      return (0, iA.jsx)("div", {
        className: is()("Baf2FuelBurn", {
          Draining: iF
        }),
        role: "img",
        title: bF,
        "aria-label": bF,
        children: (0, iA.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: iF ? {
            animationDuration: KF / 1e3 + "s",
            animationDelay: (uF - KF) / 1e3 + "s"
          } : {
            transform: `scaleY(${uF/KF})`
          }
        }, sF)
      })
    }

    function Ii(FF, cF, IF) {
      let [KF, sF] = IF;
      const AF = 1 !== KF ? rs(cF) : null;
      return {
        amount: KF,
        have: sF,
        item: FF(AF || (0, Os.b)(cF))
      }
    }

    function Ki(FF) {
      return nc(FF) ? "buildAFactory2Game:machineBarMining" : Zc(FF) ? "buildAFactory2Game:machineBarCutting" : void 0 !== FF.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function si(FF) {
      var cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF;
      let {
        kind: tF,
        Cc: RF,
        store: pF,
        power: fF,
        renderSlot: MF
      } = FF;
      const {
        t: eF
      } = (0, Gs.F)(), DF = Wu(pF, RF), LF = fc[tF], CF = null !== (cF = null === DF || void 0 === DF ? void 0 : DF.coupled) && void 0 !== cF && cF, xF = null !== (IF = null === DF || void 0 === DF ? void 0 : DF.couplerLevel) && void 0 !== IF ? IF : 1, aF = vu(tF, CF, xF, null !== (KF = null === DF || void 0 === DF || null === (sF = DF.dug) || void 0 === sF ? void 0 : sF.item) && void 0 !== KF ? KF : null), qF = null !== (AF = null === DF || void 0 === DF ? void 0 : DF.status) && void 0 !== AF ? AF : null, PF = null !== (uF = null === DF || void 0 === DF ? void 0 : DF.power) && void 0 !== uF ? uF : null, TF = null !== (iF = null === DF || void 0 === DF ? void 0 : DF.opLeftMs) && void 0 !== iF ? iF : null, dF = null !== (bF = null === DF || void 0 === DF ? void 0 : DF.dug) && void 0 !== bF ? bF : null, XF = null !== dF && nc(LF) ? gc[null !== (oF = Wc(dF.item)) && void 0 !== oF ? oF : ""] : void 0, yF = void 0 === XF ? null : 6e4 / XF, lF = null !== (rF = null === DF || void 0 === DF ? void 0 : DF.powerCap) && void 0 !== rF ? rF : 4e3, HF = null !== (GF = null === DF || void 0 === DF ? void 0 : DF.tier) && void 0 !== GF ? GF : null, OF = void 0 !== aF.powerMade, UF = null !== LF.fuelSlot ? MF(LF.fuelSlot) : null, hF = ac(LF), mF = !CF && !0 === (null === DF || void 0 === DF ? void 0 : DF.fuelFed), nF = !CF && !0 === (null === DF || void 0 === DF ? void 0 : DF.fuelFeeds), ZF = null !== LF.fuelSlot && !CF, jF = null !== (kF = null === DF || void 0 === DF ? void 0 : DF.fuelLeftMs) && void 0 !== kF ? kF : null, NF = function(FF, cF, IF) {
        var KF;
        const sF = null === cF ? void 0 : wc[cF];
        return Math.max(null !== (KF = null !== sF && void 0 !== sF ? sF : IF) && void 0 !== KF ? KF : 0, FF.opMs)
      }(aF, null !== (QF = null === DF || void 0 === DF ? void 0 : DF.burning) && void 0 !== QF ? QF : null, jF), wF = null !== (YF = null === DF || void 0 === DF ? void 0 : DF.fuelKeep) && void 0 !== YF ? YF : null, EF = null === qF ? null : Nu(tF, qF, DF, mF), gF = null === qF ? null : wu(qF, DF);
      return (0, iA.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, iA.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, iA.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: eF((0, Os.b)(tF))
          }), dF && (0, iA.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [eF("Tree Cutter" === tF ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, iA.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, iA.jsx)(Qs.c, {
                itemName: dF.item,
                amount: 0
              })
            }), (0, iA.jsx)(Ys.d, {
              text: dF.name
            })]
          }), null !== yF && (0, iA.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: eF("buildAFactory2Game:machineDigsFixed", {
              perMin: String(yF)
            })
          }), (null === DF || void 0 === DF ? void 0 : DF.field) && (0, iA.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, iA.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, iA.jsx)(Qs.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), eF("buildAFactory2Game:machineField", {
              planted: String(DF.field[0]),
              ripe: String(DF.field[1])
            })]
          }), (0, iA.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, iA.jsxs)("div", {
              className: is()("Baf2MachineColumn", {
                Baf2Burns: ZF
              }),
              children: [null !== aF.inputSlot && (0, iA.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, iA.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: eF(Eu(aF))
                }), MF(aF.inputSlot)]
              }), null !== LF.fuelSlot && !CF && (0, iA.jsxs)("div", {
                className: is()("Baf2MachineSlot", {
                  Baf2FuelFed: mF
                }),
                children: [(0, iA.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [mF && (0, iA.jsx)(ks.b, {
                    name: "fire"
                  }), eF("buildAFactory2Game:machineFuel")]
                }), (0, iA.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, iA.jsx)(ci, {
                    running: "running" === qF,
                    leftMs: jF,
                    periodMs: NF,
                    updateCount: pF.updateCount
                  }), UF]
                })]
              }), null !== LF.fuelSlot && CF && (0, iA.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, iA.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: eF("buildAFactory2Game:machineFuel")
                }), (0, iA.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: eF("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": eF("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, iA.jsx)(ks.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, iA.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, iA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: eF(Ki(aF))
              }), (0, iA.jsx)(Fi, {
                running: "running" === qF,
                opMs: aF.opMs,
                opLeftMs: TF,
                updateCount: pF.updateCount
              })]
            }), aF.outputSlots.length > 0 && (0, iA.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, iA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: eF("buildAFactory2Game:machineOutput")
              }), (0, iA.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: aF.outputSlots.map((FF => (0, iA.jsx)("div", {
                  children: MF(FF)
                }, FF)))
              })]
            }), null !== PF && OF && (0, iA.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, iA.jsx)("div", {
                style: {
                  height: 100 * PF / lF + "%"
                }
              })
            })]
          }), ZF && null !== wF && (0, iA.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, iA.jsx)(ks.b, {
              name: "arrows-rotate"
            }), eF(Zc(aF) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(wF)
            })]
          }), (mF || nF) && (0, iA.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, iA.jsx)(ks.b, {
              name: "fire"
            }), eF(mF ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), LF.couplable && (0, iA.jsx)(eu, {
            kind: tF,
            tier: HF,
            coupled: CF,
            level: xF,
            slot: hF === LF.fuelSlot ? UF : null !== hF ? MF(hF) : null
          }), null !== PF && !OF && !0 === (null === DF || void 0 === DF ? void 0 : DF.reactorPowered) && (0, iA.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: eF("buildAFactory2Game:machineReactorPowered")
          }), null !== PF && !OF && !0 !== (null === DF || void 0 === DF ? void 0 : DF.reactorPowered) && (0, iA.jsx)(Gu, {
            stored: PF,
            cap: lF,
            rates: null !== (zF = null === DF || void 0 === DF ? void 0 : DF.powerRates) && void 0 !== zF ? zF : null
          }), (null === DF || void 0 === DF ? void 0 : DF.water) && (0, iA.jsx)(yu, {
            water: DF.water,
            at: RF,
            side: DF.cryo ? "waterIn" : null
          }), (null === DF || void 0 === DF ? void 0 : DF.cryo) && (0, iA.jsx)(yu, {
            water: DF.cryo,
            at: RF,
            side: "cryoOut"
          }), null !== DF && void 0 !== DF && DF.inertCoupler ? (0, iA.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: eF("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Os.e)(eF, DF.inertCoupler)
            })
          }) : null !== EF && (0, iA.jsx)("div", {
            className: is()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== qF
            }),
            children: eF(EF, gF ? Ii(eF, gF.input, gF.short) : void 0)
          })]
        }), (0, iA.jsxs)("div", {
          className: is()("Baf2MachineSide", {
            Baf2SynthSide: Xc(LF)
          }),
          children: [Xc(LF) && (0, iA.jsx)(fu, {
            Cc: RF,
            taught: null !== (BF = null === DF || void 0 === DF ? void 0 : DF.taught) && void 0 !== BF ? BF : null
          }, RF.join(",")), OF && (0, iA.jsx)(Qu, {
            kind: tF,
            def: aF,
            Cc: RF,
            power: fF,
            stored: null !== PF && void 0 !== PF ? PF : 0,
            cap: lF
          }), WF(LF) && (0, iA.jsx)(tu, {
            Cc: RF,
            input: null !== (JF = null === DF || void 0 === DF ? void 0 : DF.input) && void 0 !== JF ? JF : null,
            drops: null !== (SF = null === DF || void 0 === DF ? void 0 : DF.farm) && void 0 !== SF ? SF : null,
            seconds: String(aF.opMs / 1e3)
          }), !OF && !WF(LF) && !Xc(LF) && (0, iA.jsx)(lA, {
            kind: tF,
            def: aF,
            input: null !== (VF = null === DF || void 0 === DF ? void 0 : DF.input) && void 0 !== VF ? VF : null,
            tier: null !== HF && void 0 !== HF ? HF : 1,
            noSeeds: !0 === (null === DF || void 0 === DF ? void 0 : DF.noSeeds)
          })]
        })]
      })
    }

    function Ai(FF, cF, IF, KF) {
      var sF;
      const AF = fc[FF],
        uF = [AF.inputSlot, AF.fuelSlot, ...null !== (sF = AF.inputSlots) && void 0 !== sF ? sF : []].filter((FF => null !== FF));
      return {
        render: sF => {
          let {
            Cc: AF,
            renderSlot: uF
          } = sF;
          return (0, iA.jsx)(Zu, {
            requests: KF,
            children: (0, iA.jsx)(si, {
              kind: FF,
              Cc: AF,
              store: cF,
              power: IF,
              renderSlot: uF
            })
          })
        },
        quickMoveRange: uF.length > 0 ? [Math.min(...uF), Math.max(...uF) + 1] : [0, 0],
        className: gu(FF)
      }
    }
    const ui = "Assembler";

    function ii(FF) {
      var cF, IF, KF, sF, AF, uF, iF, bF, oF;
      let {
        Cc: rF,
        store: GF,
        renderSlot: kF
      } = FF;
      const {
        t: QF
      } = (0, Gs.F)(), YF = Wu(GF, rF), zF = null !== (cF = null === YF || void 0 === YF ? void 0 : YF.tier) && void 0 !== cF ? cF : 1, BF = null !== (IF = null === YF || void 0 === YF ? void 0 : YF.taught) && void 0 !== IF ? IF : null, JF = Oc(ui, {
        coupled: !1,
        taught: BF
      }), SF = null !== (KF = JF.bench) && void 0 !== KF ? KF : null, VF = null !== (sF = null === YF || void 0 === YF ? void 0 : YF.status) && void 0 !== sF ? sF : null, tF = null !== (AF = null === YF || void 0 === YF ? void 0 : YF.power) && void 0 !== AF ? AF : null, RF = null !== (uF = null === YF || void 0 === YF ? void 0 : YF.powerCap) && void 0 !== uF ? uF : 4e3;
      return (0, iA.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, iA.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, iA.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: QF((0, Os.b)(ui))
          }), SF && (0, iA.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [QF("buildAFactory2Game:benchMakes"), (0, iA.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, iA.jsx)(Qs.c, {
                itemName: SF.output,
                amount: 0
              })
            }), (null === YF || void 0 === YF ? void 0 : YF.taughtName) && (0, iA.jsx)(Ys.d, {
              text: YF.taughtName
            }), SF.outputAmount > 1 && (0, iA.jsxs)("span", {
              children: ["\xd7", SF.outputAmount]
            })]
          }), !SF && (0, iA.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: QF("buildAFactory2Game:benchTeachHint")
          }), (0, iA.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, iA.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (iF = JF.inputSlots) && void 0 !== iF ? iF : []).map(((FF, cF) => {
                const IF = null === SF || void 0 === SF ? void 0 : SF.inputs[cF];
                return (0, iA.jsxs)("div", {
                  className: is()("Baf2BenchInput", {
                    Spare: !IF
                  }),
                  children: [(0, iA.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [kF(FF), IF && (0, iA.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, iA.jsx)(Qs.c, {
                        itemName: IF.item,
                        amount: 0
                      })
                    })]
                  }), (0, iA.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: IF ? `\xd7${IF.amount}` : "\xa0"
                  })]
                }, FF)
              }))
            }), (0, iA.jsx)(Fi, {
              running: "running" === VF,
              opMs: JF.opMs,
              opLeftMs: null !== (bF = null === YF || void 0 === YF ? void 0 : YF.opLeftMs) && void 0 !== bF ? bF : null,
              updateCount: GF.updateCount
            }), (0, iA.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, iA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: QF("buildAFactory2Game:machineOutput")
              }), (0, iA.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: JF.outputSlots.map((FF => (0, iA.jsx)("div", {
                  children: kF(FF)
                }, FF)))
              })]
            })]
          }), null !== tF && (0, iA.jsx)(Gu, {
            stored: tF,
            cap: RF,
            rates: null !== (oF = null === YF || void 0 === YF ? void 0 : YF.powerRates) && void 0 !== oF ? oF : null
          }), null !== VF && (0, iA.jsx)("div", {
            className: is()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== VF
            }),
            children: QF(Nu(ui, VF, YF, !1))
          }), SF && SF.inputs.length > 1 && (0, iA.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: QF("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, iA.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, iA.jsx)(OA, {
            taught: BF,
            tier: zF
          }), SF && (0, iA.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: QF("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function bi(FF) {
      var cF;
      const IF = null !== (cF = fc[ui].inputSlots) && void 0 !== cF ? cF : [];
      return {
        render: cF => {
          let {
            Cc: IF,
            renderSlot: KF
          } = cF;
          return (0, iA.jsx)(ii, {
            Cc: IF,
            store: FF,
            renderSlot: KF
          })
        },
        quickMoveRange: [Math.min(...IF), Math.max(...IF) + 1],
        className: gu(ui)
      }
    }
    var oi = IF(120),
      ri = IF(1316),
      Gi = IF(3339);
    const ki = 600,
      Qi = .5,
      Yi = 4,
      zi = 1200,
      Bi = 140,
      Ji = 100,
      Si = 32,
      Vi = 16,
      ti = 100.5,
      Ri = 90,
      fi = 1.5,
      Mi = 50;

    function ei(FF) {
      switch (tI(FF)) {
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
    const Di = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Li(FF) {
      const cF = Math.ceil(60 * FF / Ji);
      return {
        fuel: Math.max(Si, cF),
        waste: Math.max(Vi, cF)
      }
    }

    function Ci(FF, cF, IF) {
      const [KF, sF, AF] = [FF - 2, cF - 2, IF - 2];
      return 2 * (KF * sF + sF * AF + AF * KF) * Bi
    }

    function xi(FF, cF, IF) {
      return Math.max(0, FF - 2) * Math.max(0, cF - 2) * Math.max(0, IF - 2)
    }

    function ai(FF, cF) {
      const [IF, KF, sF] = FF, AF = IF * KF * sF, uF = new Float32Array(AF);
      let iF = 0,
        bF = 0,
        oF = 0,
        rF = 0,
        GF = 0;
      const kF = (FF, AF, uF) => FF < 0 || FF >= IF || AF < 0 || AF >= KF || uF < 0 || uF >= sF ? 0 : cF[(AF * sF + uF) * IF + FF];
      for (let BF = 0; BF < KF; BF++)
        for (let FF = 0; FF < sF; FF++)
          for (let KF = 0; KF < IF; KF++) {
            const AF = (BF * sF + FF) * IF + KF,
              QF = cF[AF];
            if (1 === QF) {
              iF++;
              let cF = 0;
              for (const [IF, sF, AF] of Di) {
                const uF = kF(KF + IF, BF + sF, FF + AF);
                1 !== uF && 2 !== uF || cF++
              }
              uF[AF] = ki * (1 + Qi * Math.min(cF, Yi)), rF += uF[AF]
            } else if (2 === QF) bF++;
            else if (3 === QF) {
              oF++;
              Di.some((cF => {
                let [IF, sF, AF] = cF;
                return 1 === kF(KF + IF, BF + sF, FF + AF)
              })) && (GF += zi)
            }
          }
      const QF = Ci(IF + 2, KF + 2, sF + 2),
        YF = Math.min(rF, GF, QF),
        zF = iF > 0 ? rF * Ji / iF : 0;
      return {
        rods: iF,
        graphite: bF,
        channels: oF,
        fuelHeat: rF,
        cooling: GF,
        size: QF,
        max: YF,
        vol: AF,
        powerPerUnit: zF,
        pelletsPerMin: zF > 0 ? YF / zF * 60 : 0,
        waterPerS: YF * Ac.n,
        rodHeat: uF
      }
    }
    const qi = 0,
      Pi = 1,
      Ti = 6,
      di = 7,
      Xi = 8;

    function yi(FF, cF) {
      const [IF, KF, sF] = FF, AF = new Uint8Array(IF * KF * sF), uF = (FF, AF, uF) => FF < 0 || FF >= IF || AF < 0 || AF >= KF || uF < 0 || uF >= sF ? 0 : cF[(AF * sF + uF) * IF + FF];
      for (let iF = 0; iF < KF; iF++)
        for (let FF = 0; FF < sF; FF++)
          for (let KF = 0; KF < IF; KF++) {
            const bF = (iF * sF + FF) * IF + KF,
              oF = cF[bF];
            if (1 === oF) {
              let cF = 0;
              for (const [IF, sF, AF] of Di) {
                const bF = uF(KF + IF, iF + sF, FF + AF);
                cF += 1 === bF || 2 === bF ? 1 : 0
              }
              AF[bF] = Pi + Math.min(cF, Yi)
            } else if (3 === oF) {
              const cF = Di.some((cF => {
                let [IF, sF, AF] = cF;
                return 1 === uF(KF + IF, iF + sF, FF + AF)
              }));
              AF[bF] = cF ? Ti : di
            } else 2 === oF && (AF[bF] = Xi)
          }
      return AF
    }

    function li(FF) {
      return FF.fuelHeat <= FF.cooling && FF.fuelHeat <= FF.size ? "fuel" : FF.cooling <= FF.size ? "cooling" : "size"
    }
    const Hi = Ri;

    function Oi(FF, cF, IF) {
      return Math.round(FF * cF * IF * 25e3 * (1 + .25 * (Math.min(FF, cF, IF) - 2)))
    }

    function Ui(FF) {
      return Math.max(0, Math.min(Ac.d, FF))
    }

    function mi(FF, cF, IF) {
      const KF = cF * Ui(IF);
      return FF <= 0 ? 0 : KF > 0 ? Math.min(200, 100 * FF / KF) : 200
    }

    function ni(FF, cF) {
      const IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? fi : 1;
      return Math.min(FF.fuelHeat * IF, FF.cooling * Ui(cF), FF.size * IF)
    }

    function Zi(FF) {
      return 2 + FF / 10
    }
    const ji = "buildAFactory2Game:";

    function Ni(FF) {
      var cF;
      return null !== (cF = FF.baf2RxMood) && void 0 !== cF ? cF : function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const IF = [
          ["calm", 50],
          ["warm", Hi],
          ["hot", ti]
        ];
        for (const [KF, sF] of IF)
          if (FF < sF + (KF === cF ? 3 : 0)) return KF;
        return "alarm"
      }(FF.baf2RxHeat)
    }
    const wi = 120;

    function Ei(FF) {
      const cF = FF.baf2RxState;
      if ("running" === cF && FF.baf2RxHeat > ti) return {
        label: `${ji}rxState_tooHot`,
        tone: "bad",
        fix: `${ji}rxFix_tooHot`
      };
      switch (cF) {
        case "running":
          return {
            label: `${ji}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${ji}rxState_idle`, tone: "off", fix: `${ji}rxFix_idle`
          };
        case "scram":
          return {
            label: `${ji}rxState_scram`, tone: "off", fix: FF.baf2RxHeat < Mi ? `${ji}rxFix_scramCool` : `${ji}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${ji}rxState_${cF}`, tone: "off", fix: `${ji}rxFix_${cF}`
          };
        case "melted":
          return {
            label: `${ji}rxState_melted`, tone: "bad", fix: `${ji}rxFix_melted`
          };
        default:
          return {
            label: `${ji}rxState_${cF}`, tone: "warn", fix: `${ji}rxFix_${cF}`
          }
      }
    }

    function gi(FF) {
      const [cF, IF, KF] = FF.baf2RxStats;
      return {
        fuelHeat: cF,
        cooling: IF * (FF.baf2RxCryo ? Math.max(1, Ui(FF.baf2RxWater / 100)) : 1),
        size: KF
      }
    }

    function Wi(FF) {
      var cF;
      const IF = "idle" === FF.baf2RxState || "running" === FF.baf2RxState && FF.baf2RxHeat <= ti || "scram" === FF.baf2RxState && FF.baf2RxHeat < Mi;
      if (0 === (FF.baf2RxFlags & UF) || !FF.baf2RxFormed || !IF) return null;
      const {
        fuelHeat: KF,
        cooling: sF,
        size: AF
      } = gi(FF), uF = Math.min(KF, sF, AF), iF = li({
        fuelHeat: KF,
        cooling: sF,
        size: AF
      }), bF = "cooling" === iF && !0 === FF.baf2RxCryoOpen && !FF.baf2RxCryo, oF = null !== (cF = FF.baf2RxCells) && void 0 !== cF ? cF : "", rF = ("fuel" === iF || "cooling" === iF && !0 === FF.baf2RxCryo) && oF.length > 0 && !oF.includes(String(0)), GF = bF ? "Cryo" : "scram" === FF.baf2RxState ? "Off" : "";
      return uF < 12e3 ? {
        key: `${ji}rxGrow_${rF?"full":iF}${GF}`,
        amount: uF
      } : null
    }

    function vi(FF, cF) {
      return FF[0] === cF[0] && FF[1] === cF[1] && FF[2] === cF[2]
    }

    function Fb(FF) {
      return [...FF].sort(((FF, cF) => Number(cF[2] < cF[1]) - Number(FF[2] < FF[1])))
    }

    function cb(FF, cF) {
      return cF.some((cF => {
        let [IF, KF] = cF;
        return !(KF <= 0) && ["edge", "cap", "wall", "inside"].some((cF => IF === wI(FF, cF)))
      }))
    }

    function Ib(FF, cF, IF) {
      const KF = FF.baf2RxFuel - FF.baf2RxPu > 0 ? IF : 0;
      return {
        full: FF.baf2RxWaste > cF - 3,
        fullInS: KF > 0 ? Math.max(0, cF - FF.baf2RxWaste) / KF : null
      }
    }
    const Kb = {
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

    function sb(FF) {
      return Ab[FF]
    }
    const Ab = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function ub(FF) {
      let [cF, IF, KF] = FF;
      return Math.ceil(Ci(cF, IF, KF) * Ac.n)
    }

    function ib(FF, cF) {
      return "battery" === FF ? cF[0] * cF[1] * cF[2] : function(FF) {
        let [cF, IF, KF] = FF;
        return cF * IF * KF - Math.max(0, cF - 2) * Math.max(0, IF - 2) * Math.max(0, KF - 2)
      }(cF) - 1
    }

    function bb(FF) {
      const cF = Math.max(0, FF);
      if (cF < 10) return String(Math.round(10 * cF) / 10);
      if (cF < 1e4) return Math.round(cF).toLocaleString("en-US");
      if (cF < 1e6) return `${cF<1e5?(Math.floor(cF/100)/10).toFixed(1):Math.floor(cF/1e3)}k`;
      const IF = cF / 1e6;
      return `${IF<10?(Math.floor(100*IF)/100).toFixed(2):IF<100?(Math.floor(10*IF)/10).toFixed(1):Math.floor(IF)}M`
    }

    function ob(FF) {
      return FF <= 0 ? "0" : FF >= 10 ? String(Math.round(FF)) : FF.toFixed(FF >= 1 ? 1 : 2)
    }

    function rb(FF) {
      const cF = UI(FF, 0),
        IF = UI(FF, yI(FF) - 1);
      return {
        lo: [Math.min(cF[0], IF[0]), Math.min(cF[1], IF[1]), Math.min(cF[2], IF[2])],
        hi: [Math.max(cF[0], IF[0]) + 1, Math.max(cF[1], IF[1]) + 1, Math.max(cF[2], IF[2]) + 1]
      }
    }
    const Gb = "buildAFactory2Game:",
      kb = [`${Gb}colNorth`, `${Gb}colEast`, `${Gb}colSouth`, `${Gb}colWest`];

    function Qb(FF) {
      return function(FF) {
        if (!Number.isFinite(FF)) return "";
        const cF = Math.max(1, Math.round(FF));
        if (cF < 60) return `${cF}s`;
        const IF = cF % 60;
        return 0 === IF ? cF / 60 + "m" : `${Math.floor(cF/60)}m ${IF}s`
      }(function(FF) {
        const cF = EI.FOCUS_BY_LASERS[Math.max(0, Math.min(4, FF))];
        return cF > 0 ? EI.NOVA_FOCUS / cF : 1 / 0
      }(FF))
    }

    function Yb(FF) {
      const cF = Math.abs(Math.round(FF));
      return cF < 1e3 ? Math.round(FF).toLocaleString("en-US") : cF < 1e6 ? `${cF<1e5?(FF/1e3).toFixed(1).replace(/\.0$/,""):Math.round(FF/1e3)}k` : `${(FF/1e6).toFixed(cF<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function zb(FF, cF, IF) {
      if (IK(cF) >= 0) {
        const cF = function(FF, cF) {
          return FF.find((FF => {
            let {
              focus: IF
            } = FF;
            return IF[0] === cF[0] && IF[2] === cF[2] && (cF[1] === IF[1] || cF[1] === IF[1] - 1)
          }))
        }(FF, IF);
        if (!cF) return null;
        const sF = function(FF) {
          let cF = 0,
            IF = 0;
          for (let KF = 0; KF < 4; KF++) cF += FF.laser[KF] ? 1 : 0, IF += FF.live[KF] ? 1 : 0;
          return {
            lasers: cF,
            live: IF,
            focusPerS: EI.FOCUS_BY_LASERS[IF],
            drawPerS: EI.LASER_DRAW * IF
          }
        }({
          laser: cF.lasers,
          live: cF.live
        });
        if (0 === sF.lasers || "noLasers" === cF.state) return {
          key: `${Gb}lookColNoLasers`
        };
        if (0 === sF.live) return {
          key: `${Gb}lookColOff_blocked`
        };
        if (!(cF.on && sF.live > 0) && ("running" !== (KF = cF.state) && "slowed" !== KF)) return {
          key: `${Gb}lookColOff_${cF.state}`
        };
        if (sF.live < sF.lasers) return {
          key: `${Gb}lookColLasersSome`,
          params: {
            lasers: String(sF.lasers),
            live: String(sF.live)
          }
        };
        const AF = cF.open.filter(Boolean).length;
        return AF < 4 ? {
          key: `${Gb}lookColLasersSpots`,
          params: {
            live: String(sF.live),
            spots: String(AF),
            time: Qb(sF.live)
          }
        } : {
          key: `${Gb}lookColLasers`,
          params: {
            live: String(sF.live),
            time: Qb(sF.live)
          }
        }
      }
      var KF;
      if (!KK(cF)) return null;
      const sF = function(FF, cF) {
        for (const IF of FF) {
          const FF = iK(IF.focus, [cF[0], cF[1], cF[2]]);
          if (FF && FF.wr === EI.LASER_D && IF.lasers[FF.dir]) return {
            entry: IF,
            dir: FF.dir
          }
        }
        return null
      }(FF, IF);
      if (!sF) return {
        key: `${Gb}lookLaserNoCollider`
      };
      const {
        entry: AF,
        dir: uF
      } = sF;
      return AF.open[uF] ? AF.live[uF] ? {
        key: AF.on ? `${Gb}lookLaserFiring` : `${Gb}lookLaserReady`
      } : {
        key: `${Gb}lookLaserBlocked`
      } : {
        key: `${Gb}lookLaserClosed`
      }
    }

    function Bb(FF, cF) {
      const IF = [];
      for (let KF = 1; KF < EI.LASER_D; KF++) FF & 1 << cF * (EI.LASER_D - 1) + KF - 1 && IF.push(KF);
      return IF
    }
    const Jb = {
      firing: `${Gb}colSlotFiring`,
      ready: `${Gb}colSlotReady`,
      blocked: `${Gb}colSlotBlocked`,
      empty: `${Gb}colSlotEmpty`,
      closed: `${Gb}colSlotClosed`
    };

    function Sb(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const AF = oc(FF),
        uF = oc(cF),
        iF = oc(IF),
        bF = iF.filter(Boolean).length,
        oF = AF.filter(Boolean).length,
        rF = [0, 1, 2, 3].map((FF => uF[FF] ? AF[FF] ? iF[FF] ? KF ? "firing" : "ready" : "blocked" : (FF => Bb(sF, FF).length > 0)(FF) ? "blocked" : "empty" : "closed")),
        GF = rF.indexOf("blocked"),
        kF = GF < 0 && oF > 0 ? rF.indexOf("empty") : -1;
      return rF.map(((FF, cF) => {
        const IF = cF === GF ? {
          key: `${Gb}colSlotClear`
        } : cF === kF ? {
          key: `${Gb}colSlotAdd`,
          params: {
            time: Qb(Math.min(4, bF + 1))
          }
        } : null;
        return {
          dir: cF,
          tone: FF,
          title: {
            key: "blocked" !== FF || AF[cF] ? Jb[FF] : `${Gb}colSlotGap`,
            keys: {
              dir: kb[cF]
            }
          },
          hint: IF
        }
      }))
    }

    function Vb(FF) {
      var cF;
      return "noPower" === FF.baf2ColState && FF.baf2ColRxState ? Ei({
        baf2RxState: FF.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (cF = FF.baf2ColRxHeat) && void 0 !== cF ? cF : 0
      }) : null
    }

    function tb(FF) {
      const cF = oc(FF.baf2ColSpots).filter(Boolean).length,
        IF = oc(FF.baf2ColLive);
      let KF = 0,
        sF = 0;
      return oc(FF.baf2ColLasers).forEach(((FF, cF) => {
        FF && (KF++, sF += IF[cF] ? 0 : 1)
      })), sF > 0 ? {
        key: `${Gb}colSubSome`,
        params: {
          blocked: String(sF),
          lasers: String(KF)
        }
      } : cF < 4 ? {
        key: `${Gb}colSubSpots`,
        params: {
          lasers: String(KF),
          spots: String(cF)
        }
      } : {
        key: `${Gb}colSub`,
        params: {
          lasers: String(KF)
        }
      }
    }

    function Rb(FF) {
      const cF = Vb(FF);
      if ("idle" === FF.baf2ColRxState && cF) return {
        key: `${Gb}colState_noPowerIdle`
      };
      if (cF) return {
        key: `${Gb}colState_noPowerReactor`,
        keys: {
          state: cF.label
        }
      };
      if ("noInput" !== FF.baf2ColState) return {
        key: `${Gb}colState_${FF.baf2ColState}`
      };
      const IF = String(Math.max(0, EI.NOVA_SA - FF.baf2ColSa)),
        KF = String(Math.max(0, EI.NOVA_GD - FF.baf2ColGd));
      return "0" !== IF && "0" !== KF ? {
        key: `${Gb}colState_noInput`,
        params: {
          sa: IF,
          gd: KF
        }
      } : "0" !== IF ? {
        key: `${Gb}colState_noStarAlloy`,
        params: {
          sa: IF
        }
      } : "0" !== KF ? {
        key: `${Gb}colState_noGlowDust`,
        params: {
          gd: KF
        }
      } : {
        key: `${Gb}colState_running`
      }
    }

    function pb(FF) {
      return FF.baf2ColP < 0 ? `${Gb}colNext` : function(FF) {
        const cF = FF.baf2ColState;
        return FF.baf2ColP >= 0 && ("blocked" === cF || "noLasers" === cF || "noPower" === cF)
      }(FF) ? `${Gb}colStalled` : null === fb(FF) ? `${Gb}colMaking` : `${Gb}colNovaIn`
    }

    function fb(FF) {
      if (FF.baf2ColP < 0 || FF.baf2ColWant <= 0) return null;
      const cF = FF.baf2ColFocusPerS * Math.min(1, FF.baf2ColDraw / FF.baf2ColWant);
      return cF > 0 ? Math.max(0, EI.NOVA_FOCUS - FF.baf2ColP) / cF : null
    }

    function Mb(FF, cF) {
      const IF = [];
      for (let KF = 1; KF <= 3; KF++) {
        const sF = [FF[0], FF[1] - KF, FF[2]];
        if (!cF(sF)) return IF;
        IF.push(sF)
      }
      return []
    }

    function eb(FF, cF) {
      const IF = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let KF = 0; KF < 4; KF++) {
        const sF = KF,
          AF = uK(FF.focus, sF, EI.LASER_D);
        if (FF.lasers[KF] || !FF.open[KF] || !cF(AF)) continue;
        const uF = [];
        for (let IF = 1; IF < EI.LASER_D; IF++) {
          const KF = uK(FF.focus, sF, IF);
          cF(KF) || uF.push(KF)
        }
        IF.supports.push(...Mb(AF, cF)), 0 === uF.length ? IF.free.push(AF) : (IF.blocked.push(AF), IF.gaps.push(...uF))
      }
      return IF
    }
    const Db = EI.LASER_D - .25,
      Lb = 4,
      Cb = 2,
      xb = 16;
    const ab = {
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
        blendMode: Gi.g.Standard,
        soft: !0
      },
      qb = {
        green: ab,
        pink: {
          ...ab,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Pb(FF, cF) {
      const IF = {
        ...cF.params
      };
      for (const [sF, AF] of Object.entries(null !== (KF = cF.keys) && void 0 !== KF ? KF : {})) {
        var KF;
        IF[sF] = FF(AF)
      }
      return IF
    }
    const Tb = "buildAFactory2Game:",
      db = 2 * EI.LASER_D + 1,
      Xb = EI.LASER_D;

    function yb(FF) {
      return FF(`${Tb}colFocusTip`, {
        need: Yb(EI.NOVA_FOCUS)
      })
    }

    function lb(FF, cF) {
      return FF(cF.key, Pb(FF, cF))
    }

    function Hb(FF) {
      const cF = FF.getStatus();
      return {
        status: cF,
        entry: cF ? FF.entryAtRoot(cF.baf2ColAt) : void 0
      }
    }

    function Ob(FF, cF) {
      return {
        left: 100 * (Xb + FF) / db + "%",
        top: 100 * (Xb + cF) / db + "%"
      }
    }

    function Ub(FF) {
      let {
        status: cF,
        entry: IF
      } = FF;
      const KF = oc(cF.baf2ColLasers),
        sF = oc(cF.baf2ColSpots),
        AF = oc(cF.baf2ColLive),
        uF = !0 === (null === IF || void 0 === IF ? void 0 : IF.on),
        iF = EI.LASER_D,
        bF = [];
      for (let QF = 0; QF < 4; QF++) {
        const [FF, , cF] = AK[QF];
        if (AF[QF]) {
          const IF = 100 * (iF - 1) / db,
            KF = FF + cF > 0 ? 100 * (Xb + 1) / db : 100 * (Xb - (iF - 1)) / db,
            sF = 100 * (Xb + .35) / db,
            AF = 30 / db,
            oF = 0 !== FF ? {
              left: `${KF}%`,
              width: `${IF}%`,
              top: `${sF}%`,
              height: `${AF}%`
            } : {
              top: `${KF}%`,
              height: `${IF}%`,
              left: `${sF}%`,
              width: `${AF}%`
            };
          bF.push((0, iA.jsx)("i", {
            className: is()("Baf2ColDiagramBeam", {
              Off: !uF
            }),
            style: oF
          }, `beam${QF}`))
        }
        const IF = KF[QF] ? "Baf2ColDiagramLaser" : sF[QF] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        bF.push((0, iA.jsx)("i", {
          className: IF,
          style: Ob(FF * iF, cF * iF)
        }, `spot${QF}`))
      }
      for (let QF = 0; QF < 4; QF++) {
        if (KF[QF] || !sF[QF]) continue;
        const [FF, , IF] = AK[QF];
        for (const KF of Bb(null !== (oF = cF.baf2ColGaps) && void 0 !== oF ? oF : 0, QF)) {
          var oF;
          bF.push((0, iA.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Ob(FF * KF, IF * KF)
          }, `gap${QF},${KF}`))
        }
      }
      for (const [QF, , YF] of null !== (rF = null === IF || void 0 === IF ? void 0 : IF.blockers) && void 0 !== rF ? rF : []) {
        var rF, GF, kF;
        const FF = QF - (null !== (GF = null === IF || void 0 === IF ? void 0 : IF.focus[0]) && void 0 !== GF ? GF : 0),
          cF = YF - (null !== (kF = null === IF || void 0 === IF ? void 0 : IF.focus[2]) && void 0 !== kF ? kF : 0);
        bF.push((0, iA.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Ob(FF, cF)
        }, `block${FF},${cF}`))
      }
      return (0, iA.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [bF, (0, iA.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function hb(FF) {
      let {
        status: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)(), KF = oc(cF.baf2ColLive).filter(Boolean).length;
      return (0, iA.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, iA.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: yb(IF),
          children: IF(`${Tb}colLadder`)
        }), (0, iA.jsx)("ul", {
          children: [1, 2, 3, 4].map((FF => (0, iA.jsx)("li", {
            className: is()({
              On: FF === KF
            }),
            children: IF(`${Tb}colLadderChip`, {
              lasers: String(FF),
              time: Qb(FF)
            })
          }, FF)))
        })]
      })
    }

    function mb(FF) {
      let {
        item: cF,
        nu: IF,
        need: KF,
        cap: sF
      } = FF;
      const {
        t: AF
      } = (0, Gs.F)(), uF = Math.min(IF, KF);
      return (0, iA.jsxs)("li", {
        className: is()("Baf2ColTile", {
          Short: IF < KF
        }),
        children: [(0, iA.jsx)(nb, {
          item: cF
        }), (0, iA.jsx)("b", {
          className: "Baf2ColTileValue",
          children: AF(`${Tb}colOutOf`, {
            amount: String(uF),
            cap: String(KF)
          })
        }), (0, iA.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, iA.jsx)("i", {
            style: {
              width: 100 * uF / KF + "%"
            }
          })
        }), IF > KF && (0, iA.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: AF(`${Tb}colIntakeHeld`, {
            amount: String(IF),
            cap: String(sF)
          })
        })]
      })
    }

    function nb(FF) {
      let {
        item: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)();
      return (0, iA.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, iA.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, iA.jsx)(Qs.c, {
            itemName: cF,
            amount: 0
          })
        }), (0, iA.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Os.e)(IF, cF)
        })]
      })
    }

    function Zb(FF) {
      switch (FF.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function jb(FF) {
      var cF, IF, sF;
      let {
        store: AF,
        close: uF
      } = FF;
      const {
        t: iF
      } = (0, Gs.F)(), bF = Bu(), {
        status: oF,
        entry: rF
      } = function(FF) {
        const [cF, IF] = (0, KF.useState)((() => Hb(FF)));
        return (0, KF.useEffect)((() => (IF(Hb(FF)), FF.subscribe((() => {
          IF(Hb(FF))
        })))), [FF]), cF
      }(AF), [GF, kF] = (0, KF.useState)(null), QF = null === oF || void 0 === oF ? void 0 : oF.baf2ColHold;
      (0, KF.useEffect)((() => {
        kF(null)
      }), [QF]);
      const YF = (0, KF.useRef)({
          p: -1,
          n: 0
        }),
        zF = null !== (cF = null === oF || void 0 === oF ? void 0 : oF.baf2ColP) && void 0 !== cF ? cF : -1;
      zF < YF.current.p && YF.current.n++, YF.current.p = zF;
      const BF = (0, KF.useRef)(null),
        [JF] = (0, KF.useState)((() => {
          return (FF = AF.heldAtOpen()) === vI || FF === FK ? {
            key: `${Gb}colBeltItIn`,
            item: FF
          } : null;
          var FF
        }));
      if (!oF) return null;
      const SF = oF.baf2ColMember,
        VF = oF.baf2ColP >= 0,
        tF = function(FF, cF) {
          if (FF.baf2ColP >= 0 && FF.baf2ColDraw > 0) {
            const cF = FF.baf2ColWant > 0 ? Math.min(1, FF.baf2ColDraw / FF.baf2ColWant) : 0;
            return {
              focus: FF.baf2ColFocusPerS * cF,
              draw: FF.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === FF.baf2ColState && cF && cF.draw > 0 ? {
            ...cF,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(oF, BF.current);
      BF.current = tF.draw > 0 ? tF : null;
      const RF = "slowed" === oF.baf2ColState || "noPower" === oF.baf2ColState,
        pF = fb(oF),
        fF = null !== GF && void 0 !== GF ? GF : oF.baf2ColHold,
        MF = function(FF) {
          var cF, IF;
          return "idle" === FF.baf2ColRxState ? null : null !== (cF = null === (IF = Vb(FF)) || void 0 === IF ? void 0 : IF.fix) && void 0 !== cF ? cF : null
        }(oF),
        eF = null === MF && null === JF ? function(FF) {
          var cF;
          const IF = FF.baf2ColSentTo;
          if (!IF) return null;
          const KF = null !== (cF = FF.baf2ColSentHeld) && void 0 !== cF ? cF : null;
          return {
            key: null === KF ? `${Gb}colNovaSentToMachine` : `${Gb}colNovaSentTo`,
            target: IF,
            nu: KF
          }
        }(oF) : null,
        DF = VF ? iF(`${Tb}colFocusOf`, {
          focus: Yb(oF.baf2ColP),
          need: Yb(EI.NOVA_FOCUS)
        }) : null;
      return (0, iA.jsx)(Ku.c, {
        close: uF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, iA.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, iA.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, iA.jsx)(Qs.c, {
                  itemName: gI,
                  amount: 0
                })
              }), (0, iA.jsxs)("div", {
                children: [(0, iA.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Os.e)(iF, gI)
                }), (0, iA.jsx)("p", {
                  children: lb(iF, tb(oF))
                })]
              })]
            }), (0, iA.jsx)(su.j, {
              onClick: uF
            })]
          }), (0, iA.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, iA.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, iA.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, iA.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: iF(pb(oF), {
                    time: null === pF ? "" : AA(iF, pF)
                  })
                }), (0, iA.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, iA.jsx)("i", {
                    style: {
                      width: (VF ? 100 * oF.baf2ColP / EI.NOVA_FOCUS : 0) + "%"
                    }
                  }, YF.current.n)
                }), (0, iA.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, iA.jsxs)("span", {
                    title: yb(iF),
                    children: [(0, iA.jsx)("b", {
                      children: Yb(tF.focus)
                    }), " ", iF(`${Tb}colFocusPerS`)]
                  }), (0, iA.jsxs)("span", {
                    className: is()("Baf2ColDraw", {
                      Short: RF
                    }),
                    children: [(0, iA.jsx)(ks.b, {
                      name: "bolt"
                    }), RF ? iF(`${Tb}colDrawOf`, {
                      draw: Yb(oF.baf2ColDraw),
                      want: Yb(oF.baf2ColWant)
                    }) : iF(`${Tb}colPowerPerS`, {
                      rate: Yb(tF.draw)
                    })]
                  }), null !== DF && (0, iA.jsx)("span", {
                    className: "Soft",
                    children: DF
                  })]
                })]
              }), (0, iA.jsx)("p", {
                className: is()("Baf2ColState", Zb(oF)),
                children: lb(iF, Rb(oF))
              }), null !== MF && (0, iA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: iF(MF)
              }), null === MF && null !== JF && (0, iA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: iF(JF.key, {
                  item: (0, Os.e)(iF, JF.item)
                })
              }), eF && (0, iA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: iF(eF.key, {
                  target: (0, Os.e)(iF, eF.target),
                  amount: String(null !== (IF = eF.nu) && void 0 !== IF ? IF : 0)
                })
              }), (0, iA.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, iA.jsx)(mb, {
                  item: vI,
                  nu: oF.baf2ColSa,
                  need: EI.NOVA_SA,
                  cap: EI.SA_CAP
                }), (0, iA.jsx)(mb, {
                  item: FK,
                  nu: oF.baf2ColGd,
                  need: EI.NOVA_GD,
                  cap: EI.GD_CAP
                }), (0, iA.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, iA.jsx)(nb, {
                    item: "Nova Matter"
                  }), (0, iA.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: iF(`${Tb}colNovaHeld`, {
                      amount: String(oF.baf2ColOut),
                      cap: String(EI.OUT_CAP)
                    })
                  }), SF && (0, iA.jsx)(su.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === oF.baf2ColOut,
                    onClick: () => {
                      bF.send(Gc, {
                        baf2ColAt: oF.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: iF(`${Tb}colTake`)
                  })]
                })]
              }), SF && (0, iA.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": fF,
                className: is()("Baf2ColHold", {
                  On: fF
                }),
                onClick: FF => {
                  FF.detail > 0 && FF.currentTarget.blur(), kF(!fF), bF.send(Gc, {
                    baf2ColAt: oF.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !fF
                  })
                },
                children: [(0, iA.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, iA.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, iA.jsx)("b", {
                    children: iF(`${Tb}colHold`)
                  }), (0, iA.jsx)("span", {
                    children: iF(`${Tb}colHoldNote`)
                  })]
                })]
              })]
            }), (0, iA.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, iA.jsx)(Ub, {
                status: oF,
                entry: rF
              }), (0, iA.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Sb(oF.baf2ColLasers, oF.baf2ColSpots, oF.baf2ColLive, tF.beamsOn, null !== (sF = oF.baf2ColGaps) && void 0 !== sF ? sF : 0).map((FF => (0, iA.jsxs)("li", {
                  className: FF.tone,
                  children: [(0, iA.jsx)("b", {
                    children: lb(iF, FF.title)
                  }), null !== FF.hint && (0, iA.jsx)("span", {
                    children: lb(iF, FF.hint)
                  })]
                }, FF.dir)))
              }), (0, iA.jsx)(hb, {
                status: oF
              })]
            })]
          })]
        })
      })
    }
    const Nb = "buildAFactory2Game:",
      wb = 36e5,
      Eb = 864e5;

    function gb(FF, cF, IF) {
      return Math.max(0, Math.ceil((FF + cF - Math.max(IF, FF)) / 1e3))
    }

    function Wb(FF) {
      return FF.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function vb(FF) {
      return "Homestead" === FF
    }

    function Fo(FF) {
      return function(FF) {
        let cF = 0;
        for (const IF of FF) {
          const FF = /^Island ([1-9]\d{0,5})$/.exec(IF);
          FF && (cF = Math.max(cF, Number(FF[1])))
        }
        return `Island ${cF+1}`
      }(FF.map((FF => FF.baf2IslandName)))
    }

    function co(FF, cF) {
      return function(FF) {
        return `${Nb}islandsBlocked${FF[0].toUpperCase()}${FF.slice(1)}`
      }("degraded" === FF && 0 === cF ? "stuck" : FF)
    }

    function Io(FF) {
      return FF.filter((FF => {
        var cF;
        return !FF.baf2IslandActive && void 0 === FF.baf2IslandUnreadable && void 0 === (null === (cF = FF.baf2IslandCoop) || void 0 === cF ? void 0 : cF.baf2CoopState)
      })).length
    }

    function Ko(FF) {
      return "coopMoving" === FF || "coopUnreachable" === FF
    }

    function so(FF, cF) {
      const IF = cF > 0;
      return {
        change: null === FF && !IF,
        switch: (null === FF || "degraded" === FF || Ko(FF)) && !IF,
        rename: "loading" !== FF && "degraded" !== FF && "stuck" !== FF
      }
    }

    function Ao(FF, cF) {
      return void 0 === FF || "corrupt" === FF && cF
    }
    const uo = ts.c + 15e3;

    function io(FF, cF, IF) {
      if (null !== FF && void 0 !== FF && FF.untilGone) {
        var KF;
        return !("dismiss" === FF.untilGone && void 0 === (null === (KF = cF.baf2IslandCoop) || void 0 === KF ? void 0 : KF.baf2CoopState)) && IF - FF.atMs < uo
      }
      return void 0 !== FF && IF - FF.atMs < ts.c && cF.baf2IslandName === FF.from
    }

    function bo(FF) {
      return "core" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.core : "islands" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.backToCore : void 0
    }

    function oo(FF) {
      return `\0${FF}\0`
    }

    function ro(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const KF = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const AF of Object.keys(IF)) KF[AF] = oo(AF);
      let sF = Object.keys(KF).length > 0 ? FF(cF, KF) : FF(cF);
      for (const [AF, uF] of Object.entries(IF)) sF = sF.split(oo(AF)).join(uF);
      return sF
    }

    function Go(FF, cF) {
      return FF ? cF ? "enabled" : "disabled" : "hidden"
    }
    const ko = {
      removed: `${Nb}islandsCoopRemoved`,
      deleted: `${Nb}islandsCoopDeleted`,
      notReady: `${Nb}islandsCoopNotReady`,
      gone: `${Nb}islandsCoopGone`
    };

    function Qo(FF) {
      var cF;
      return "member" !== (null === (cF = FF.baf2IslandCoop) || void 0 === cF ? void 0 : cF.baf2CoopRole) && "newer" !== FF.baf2IslandUnreadable
    }

    function Yo(FF, cF, IF, KF, sF, AF) {
      const uF = FF.baf2IslandActive,
        iF = FF.baf2IslandUnreadable,
        bF = FF.baf2IslandCoop,
        oF = function(FF, cF, IF) {
          return {
            switch: FF.switch && void 0 === cF,
            delete: FF.change && Ao(cF, IF)
          }
        }(cF, iF, KF),
        rF = uF && void 0 !== bF && void 0 === bF.baf2CoopState && "coopUnreachable" === AF,
        GF = {
          switch: Go((!uF || rF) && void 0 === iF, rF || oF.switch),
          switchLabel: rF ? "tryAgain" : "switch",
          rename: Go(!0, cF.rename),
          delete: Go(!uF, oF.delete),
          deleteWaits: !uF && Ao(iF, KF),
          people: Go(void 0 !== FF.baf2IslandInvitable || sF && uF && void 0 === iF && void 0 === bF, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        kF = !uF && oF.delete;
      if (void 0 === bF) return IF ? {
        ...GF,
        delete: Go(!uF, !1),
        deleteWaits: !1,
        note: kF ? {
          key: `${Nb}islandsCoopKeepOwn`
        } : null
      } : GF;
      const QF = bF.baf2CoopState,
        YF = bF.baf2CoopMembers.length > 1,
        zF = {
          ...GF,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== QF && "member" === bF.baf2CoopRole) return {
        ...zF,
        dismiss: Go(!0, cF.rename),
        note: {
          key: ko[QF],
          names: {
            owner: bF.baf2CoopOwner
          }
        }
      };
      if (void 0 !== QF) {
        let FF = {
          key: `${Nb}islandsCoopOwnLost`
        };
        return kF && YF ? FF = {
          key: `${Nb}islandsCoopDeleteMembers`
        } : kF && IF && (FF = {
          key: `${Nb}islandsCoopKeepOwn`
        }), {
          ...zF,
          delete: Go(!uF, oF.delete && !YF && !IF),
          deleteWaits: GF.deleteWaits && !YF && !IF,
          note: FF
        }
      }
      if ("member" === bF.baf2CoopRole) return {
        ...GF,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Go(!0, uF ? cF.switch : cF.rename)
      };
      const BF = bF.baf2CoopManageHere;
      let JF = null;
      var SF;
      BF || uF ? kF && YF ? JF = {
        key: `${Nb}islandsCoopDeleteMembers`
      } : kF && IF && (JF = {
        key: `${Nb}islandsCoopKeepOwn`
      }) : JF = {
        key: null !== (SF = bF.baf2CoopLeft) && void 0 !== SF && SF.length ? `${Nb}islandsCoopManageThereClaim` : `${Nb}islandsCoopManageThere`
      };
      return {
        ...GF,
        rename: Go(!0, cF.rename && BF),
        delete: Go(!uF, oF.delete && !YF && !IF),
        deleteWaits: GF.deleteWaits && !YF && !IF,
        people: "enabled",
        peopleLabel: "players",
        unshare: Go(BF && uF && !YF, cF.change),
        remove: BF,
        note: JF
      }
    }

    function zo(FF) {
      var cF;
      const IF = FF.baf2IslandCoop;
      if ("owner" !== (null === IF || void 0 === IF ? void 0 : IF.baf2CoopRole) || void 0 !== IF.baf2CoopState || null === (cF = IF.baf2CoopLeft) || void 0 === cF || !cF.length) return null;
      const KF = FF.baf2IslandActive && IF.baf2CoopManageHere;
      return {
        left: IF.baf2CoopLeft,
        claim: KF,
        goThere: !KF && IF.baf2CoopManageHere
      }
    }

    function Bo(FF) {
      return FF.baf2CoopMembers.length >= FF.baf2CoopMax
    }

    function Jo(FF, cF, IF) {
      return void 0 !== FF && cF < FF.answer && IF - FF.atMs < ts.c
    }
    const So = "buildAFactory2Game:";

    function Vo(FF, cF) {
      return {
        onKeyDown: IF => {
          IF.stopPropagation(), IF.nativeEvent.isComposing || 229 === IF.nativeEvent.keyCode || ("Enter" === IF.key ? (IF.preventDefault(), FF()) : "Escape" === IF.key && (IF.preventDefault(), cF()))
        }
      }
    }

    function to(FF) {
      return {
        onKeyDown: cF => {
          "Escape" !== cF.key || cF.nativeEvent.isComposing || (cF.preventDefault(), cF.stopPropagation(), FF())
        }
      }
    }

    function Ro(FF) {
      FF.currentTarget.select()
    }

    function po(FF, cF) {
      (0, KF.useEffect)((() => {
        var IF;
        FF && (null === (IF = cF.current) || void 0 === IF || IF.scrollIntoView({
          block: "nearest"
        }))
      }), [FF, cF])
    }

    function fo(FF) {
      const [cF, IF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        const cF = document.querySelector(".UiRequests"),
          KF = FF.current;
        if (!cF || !KF || "undefined" === typeof ResizeObserver) return;
        const sF = () => {
          const FF = cF.getBoundingClientRect(),
            sF = KF.getBoundingClientRect(),
            AF = KF.parentElement,
            uF = AF && parseFloat(getComputedStyle(AF).paddingTop) || 0,
            iF = function(FF, cF, IF, KF) {
              if (!FF || FF.height <= 0 || FF.right <= cF.left || FF.left >= cF.right) return null;
              const sF = Math.max(KF, FF.bottom + 8);
              return {
                marginTop: Math.round(sF - KF),
                maxHeight: Math.max(0, Math.floor(IF - sF - KF))
              }
            }(FF, sF, window.innerHeight, uF);
          IF((FF => (null === FF || void 0 === FF ? void 0 : FF.marginTop) === (null === iF || void 0 === iF ? void 0 : iF.marginTop) && (null === FF || void 0 === FF ? void 0 : FF.maxHeight) === (null === iF || void 0 === iF ? void 0 : iF.maxHeight) ? FF : iF))
        };
        sF();
        const AF = new ResizeObserver(sF);
        return AF.observe(cF), window.addEventListener("resize", sF), () => {
          AF.disconnect(), window.removeEventListener("resize", sF)
        }
      }), [FF]), cF
    }

    function Mo() {
      (0, KF.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function eo(FF) {
      (0, KF.useEffect)((() => {
        var cF;
        null === (cF = FF.current) || void 0 === cF || cF.focus()
      }), [FF])
    }

    function Do(FF) {
      const [cF, IF] = (0, KF.useState)(Date.now);
      return (0, KF.useEffect)((() => {
        const cF = window.setInterval((() => {
          IF(Date.now())
        }), FF);
        return () => {
          window.clearInterval(cF)
        }
      }), [FF]), cF
    }

    function Lo(FF) {
      let {
        tier: cF,
        t: IF
      } = FF;
      const {
        kind: KF,
        short: sF
      } = BF(cF), AF = QF(cF, YF), uF = IF(`${So}${AF.key}`, {
        ...AF.params,
        name: IF(`${So}${JF(cF).nameKey}`)
      });
      return (0, iA.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, iA.jsx)("span", {
          className: is()("Baf2IslandTierPip", {
            Stage: "tier" !== KF
          }),
          "aria-hidden": "true",
          children: sF
        }), uF]
      })
    }

    function Co(FF) {
      let {
        note: cF,
        className: IF,
        t: KF
      } = FF;
      return (0, iA.jsx)("p", {
        className: is()("Baf2IslandNote", IF),
        children: ro(KF, cF.key, cF.names, cF.params)
      })
    }
    const xo = "buildAFactory2Game:";

    function ao(FF) {
      let {
        message: cF,
        arrivedAtMs: IF,
        close: sF,
        leave: AF
      } = FF;
      const uF = Bu(),
        {
          t: iF
        } = (0, Gs.F)(),
        bF = Do(1e3),
        oF = (0, KF.useRef)(null);
      Mo(), (0, KF.useEffect)((() => {
        var FF;
        null === (FF = oF.current) || void 0 === FF || FF.focus()
      }), []);
      const rF = gb(IF, cF.baf2TransferInMs, bF),
        GF = IF + cF.baf2TransferInMs - 1e3,
        [kF, QF] = (0, KF.useState)(null);
      (0, KF.useEffect)((() => {
        const FF = window.setTimeout((() => {
          QF(GF)
        }), Math.max(0, GF - Date.now()));
        return () => {
          window.clearTimeout(FF)
        }
      }), [GF]);
      const YF = kF === GF || bF >= GF,
        zF = cF.baf2TransferIsland,
        BF = cF.baf2TransferOwner;
      return (0, iA.jsx)(Ku.c, {
        close: sF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, iA.jsxs)("section", {
          ref: oF,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              children: [(0, iA.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === BF ? ro(iF, `${xo}islandsTransferOwn`, {
                  island: zF
                }) : ro(iF, `${xo}islandsTransfer`, {
                  island: zF,
                  owner: BF
                })
              }), (0, iA.jsx)("p", {
                children: YF ? iF(`${xo}islandsTransferNow`) : iF(`${xo}islandsTransferIn`, {
                  time: AA(iF, rF)
                })
              })]
            }), (0, iA.jsx)(su.j, {
              ariaLabel: iF(`${xo}islandsClose`),
              onClick: sF
            })]
          }), !YF && (0, iA.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, iA.jsx)("p", {
              className: "Baf2TransferNote",
              children: iF(`${xo}islandsTransferNote`)
            }), (0, iA.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, iA.jsx)(su.e, {
                onClick: () => {
                  uF.send(Ic, {
                    baf2CoopAction: "stay"
                  }), AF()
                },
                children: iF(`${xo}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var qo = IF(1710),
      Po = IF(1326),
      To = IF.n(Po);
    const Xo = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const yo = "buildAFactory2Game:",
      Ho = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Oo(FF, cF, IF) {
      return void 0 === cF ? IF : "string" === typeof cF ? cF : Array.isArray(cF) ? cF.map((cF => "string" === typeof cF ? cF : "translationKey" in cF ? FF(cF.translationKey) : "")).join("") : FF(cF.translationKey)
    }

    function Uo(FF) {
      const cF = {};
      for (const [IF, KF] of Object.entries(null !== FF && void 0 !== FF ? FF : {})) cF[IF] = KF < 0 ? sA(KF) : KF.toLocaleString("en-US");
      return cF
    }

    function ho(FF, cF) {
      const IF = cF ? "touch" : "mouse";
      return {
        use: FF(`${yo}lookUse_${IF}`),
        Use: FF(`${yo}lookUseStart_${IF}`)
      }
    }
    const mo = (0, KF.memo)((function(FF) {
      let {
        item: cF
      } = FF;
      return (0, iA.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, iA.jsx)(Qs.c, {
          itemName: cF,
          amount: 0
        })
      })
    }));

    function no(FF) {
      let {
        label: cF,
        percent: IF,
        progress: KF
      } = FF;
      return (0, iA.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, iA.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${cF}: ${KF}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": IF,
          children: (0, iA.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${IF}%`
            }
          })
        }), (0, iA.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: KF
        })]
      })
    }

    function Zo(FF) {
      let {
        chips: cF
      } = FF;
      return (0, iA.jsx)("span", {
        className: "Baf2QuestChips",
        children: cF.map((FF => {
          let [cF, IF, KF] = FF;
          const sF = IF >= KF;
          return (0, iA.jsxs)("span", {
            className: is()("Baf2QuestChip", {
              Met: sF
            }),
            children: [(0, iA.jsx)(mo, {
              item: cF
            }), (0, iA.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: sF ? `\u2713${KF}` : `${IF}/${KF}`
            })]
          }, cF)
        }))
      })
    }

    function jo(FF, cF) {
      const {
        key: IF,
        params: KF
      } = QF(cF, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return FF(`${yo}${IF}`, {
        ...KF,
        name: FF(`${yo}${JF(cF).nameKey}`)
      })
    }

    function No(FF) {
      let {
        core: cF,
        t: IF
      } = FF;
      const [KF, sF] = cF, AF = sF > 0 ? Math.floor(100 * KF / sF) : 100;
      return (0, iA.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": IF(`${yo}questCoreLabel`, {
          have: String(KF),
          need: String(sF)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": AF,
        children: [(0, iA.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: IF(`${yo}questCore`, {
            percent: String(AF)
          })
        }), (0, iA.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, iA.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${AF}%`
            }
          })
        })]
      })
    }

    function wo(FF) {
      let {
        rows: cF,
        t: IF
      } = FF;
      const KF = cF.filter((FF => FF.done)).length;
      return (0, iA.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": IF(`${yo}questStepsProgress`, {
          done: String(KF),
          total: String(cF.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": cF.length,
        "aria-valuenow": KF,
        children: cF.map((FF => (0, iA.jsx)("span", {
          className: is()("Baf2QuestSegment", {
            Done: FF.done,
            Current: FF.current
          })
        }, FF.id)))
      })
    }
    const Eo = (0, KF.memo)(Wo, go);

    function go(FF, cF) {
      const IF = IF => FF.view.itemNames[IF] === cF.view.itemNames[IF];
      return FF.t === cF.t && FF.extra === cF.extra && (null === FF.row.item || IF(FF.row.item)) && FF.row.madeFor.every(IF) && FF.row.also.every(IF) && To()(FF.row, cF.row)
    }

    function Wo(FF) {
      let {
        row: cF,
        view: IF,
        t: KF,
        extra: sF
      } = FF;
      const {
        isTouchScreen: AF
      } = (0, ss.n)(["isTouchScreen"]), uF = cF.item ? function(FF, cF, IF) {
        return 1 !== IF && Xo.has(FF) ? rs(cF) : null
      }(cF.key, cF.item, cF.total) : null, iF = uF ? KF(uF) : cF.item ? Oo(KF, IF.itemNames[cF.item], cF.item) : "", bF = cF.also.map((FF => Oo(KF, IF.itemNames[FF], FF))), oF = bF.join(", "), rF = function(FF, cF) {
        var IF;
        return cF.length < 2 ? null !== (IF = cF[0]) && void 0 !== IF ? IF : "" : FF(`${yo}listAnd`, {
          rest: cF.slice(0, -1).join(FF(`${yo}listComma`)),
          last: cF[cF.length - 1]
        })
      }(KF, [iF, ...bF]), GF = KF(`${yo}${cF.key}`, {
        ...ho(KF, AF),
        ...Uo(cF.params),
        item: iF,
        also: oF,
        itemList: rF,
        total: String(cF.total)
      }), [kF, ...QF] = GF.split("\n"), YF = cF.total > 1 && !cF.done && !cF.away;
      return (0, iA.jsxs)("li", {
        className: is()("Baf2QuestStep", {
          Done: cF.done,
          Current: cF.current,
          JustFinished: cF.justFinished,
          Away: cF.away
        }),
        children: [!cF.done && null !== cF.item && (0, iA.jsx)(mo, {
          item: cF.item
        }), (cF.done || null === cF.item) && (0, iA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: cF.done ? "\u2713" : "\u25cb"
        }), (0, iA.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, iA.jsx)("strong", {
            children: kF
          }), QF.length > 0 && (0, iA.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: QF.join(" ")
          }), !cF.done && cF.madeFor.length > 0 && (0, iA.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: KF("buildAFactory2Game:questRowFor", {
              items: cF.madeFor.map((FF => Oo(KF, IF.itemNames[FF], FF))).join(" \u2192 ")
            })
          }), YF && (0, iA.jsx)(no, {
            label: kF,
            percent: Math.round(100 * cF.amount / cF.total),
            progress: `${cF.amount.toLocaleString("en-US")}/${cF.total.toLocaleString("en-US")}`
          }), !cF.done && !cF.away && cF.chips && cF.chips.length > 0 && (0, iA.jsx)(Zo, {
            chips: cF.chips
          }), sF]
        })]
      })
    }
    const vo = "buildAFactory2Game:",
      Fr = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      cr = {
        on: `${vo}tutorialButtonOn`,
        hud: `${vo}tutorialButtonHud`,
        off: `${vo}tutorialButtonOff`
      },
      Ir = {
        on: `${vo}tutorialPickedOn`,
        hud: `${vo}tutorialPickedHud`,
        off: `${vo}tutorialPickedOff`
      };
    class Kr {
      constructor(FF, cF, IF) {
        this.requests = FF, this.quests = cF, this.toasts = IF
      }
      next() {
        const FF = function(FF) {
            return CF[(CF.indexOf(FF) + 1) % CF.length]
          }(this.quests.get().tutorial),
          cF = this.quests.setTutorial(FF);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: FF,
          baf2TutorialSeq: cF
        }), this.toasts.show({
          baf2ToastText: [(0, hF.ze)({
            translationKey: Ir[FF]
          }, hF.M.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function sr(FF, cF) {
      let [IF, KF] = cF;
      return FF(`${yo}${IF}`, Uo(KF))
    }

    function Ar(FF) {
      let [cF, IF] = FF;
      return cF + JSON.stringify(IF)
    }

    function ur(FF) {
      let {
        goal: cF,
        t: IF
      } = FF;
      return cF ? (0, iA.jsx)("span", {
        className: "Baf2BookGoal",
        children: IF(`${yo}${cF}`)
      }) : null
    }

    function ir(FF) {
      let {
        view: cF,
        t: IF
      } = FF;
      if (!cF.name) return null;
      const KF = Cs(cF.rows);
      return (0, iA.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, iA.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: IF(`${yo}currentQuest`)
        }), (0, iA.jsx)("strong", {
          className: "Baf2BookTitle",
          children: sr(IF, cF.name)
        }), (0, iA.jsx)(ur, {
          goal: cF.goal,
          t: IF
        }), KF.length > 1 && (0, iA.jsx)(wo, {
          rows: KF,
          t: IF
        }), (0, iA.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: cF.rows.map((FF => (0, iA.jsx)(Eo, {
            row: FF,
            view: cF,
            t: IF
          }, FF.id)))
        }), cF.reward && (0, iA.jsxs)("span", {
          className: "Baf2BookReward",
          children: [IF(`${yo}questReward`), (0, iA.jsx)(mo, {
            item: cF.reward
          }), Oo(IF, cF.itemNames[cF.reward], cF.reward)]
        })]
      })
    }

    function br(FF) {
      let {
        quest: cF,
        upcoming: IF,
        t: KF
      } = FF;
      return (0, iA.jsxs)("li", {
        className: is()("Baf2BookQuest", {
          Done: cF[3],
          Upcoming: IF
        }),
        children: [(0, iA.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: cF[3] ? "\u2713" : "\u25cb"
        }), (0, iA.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, iA.jsx)("strong", {
            className: "Baf2BookTitle",
            children: sr(KF, cF)
          }), (0, iA.jsx)(ur, {
            goal: cF[2],
            t: KF
          })]
        })]
      })
    }

    function or(FF) {
      let {
        done: cF,
        total: IF,
        t: KF
      } = FF;
      const sF = IF > 0 ? Math.round(100 * cF / IF) : 0,
        AF = KF(`${yo}questBookChapterProgress`, {
          done: String(cF),
          total: String(IF)
        });
      return (0, iA.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, iA.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": AF,
          "aria-valuemin": 0,
          "aria-valuemax": IF,
          "aria-valuenow": cF,
          children: (0, iA.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${sF}%`
            }
          })
        }), (0, iA.jsx)("span", {
          className: "Baf2BookProgressText",
          children: AF
        })]
      })
    }

    function rr(FF) {
      let {
        view: cF,
        tier: IF,
        quests: KF,
        t: sF
      } = FF;
      const AF = IF === cF.tier,
        uF = (null !== KF && void 0 !== KF ? KF : []).filter((FF => !FF[4])),
        iF = (null !== KF && void 0 !== KF ? KF : []).filter((FF => FF[4])),
        bF = uF.filter((FF => FF[3])).length,
        oF = AF && cF.name ? Ar(cF.name) : null,
        rF = uF.findIndex((FF => !FF[3] && Ar(FF) === oF));
      return (0, iA.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, iA.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, iA.jsx)("h3", {
            children: jo(sF, IF)
          }), uF.length > 0 && (0, iA.jsx)(or, {
            done: bF,
            total: uF.length,
            t: sF
          }), AF && cF.core && (0, iA.jsx)(No, {
            core: cF.core,
            t: sF
          })]
        }), (0, iA.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === KF && AF && (0, iA.jsx)(ir, {
            view: cF,
            t: sF
          }), uF.map(((FF, IF) => IF === rF ? (0, iA.jsx)(ir, {
            view: cF,
            t: sF
          }, Ar(FF)) : (0, iA.jsx)(br, {
            quest: FF,
            upcoming: !FF[3],
            t: sF
          }, Ar(FF))))]
        }), AF && cF.side && (0, iA.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, iA.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: sF(`${yo}questSide`)
          }), (0, iA.jsx)("strong", {
            className: "Baf2BookTitle",
            children: sr(sF, cF.side.name)
          }), (0, iA.jsx)(ur, {
            goal: cF.side.goal,
            t: sF
          }), (0, iA.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, iA.jsx)(Eo, {
              row: cF.side.row,
              view: cF,
              t: sF
            })
          })]
        }), iF.length > 0 && (0, iA.jsxs)(iA.Fragment, {
          children: [(0, iA.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: sF(`${yo}questBookSidesDone`)
          }), (0, iA.jsx)("ol", {
            className: "Baf2BookQuests",
            children: iF.map((FF => (0, iA.jsx)(br, {
              quest: FF,
              upcoming: !1,
              t: sF
            }, Ar(FF))))
          })]
        })]
      })
    }

    function Gr(FF) {
      var cF, IF, AF;
      let {
        store: uF,
        tutorial: iF,
        close: bF
      } = FF;
      const {
        t: oF
      } = (0, Gs.F)(), GF = (0, qo.g)(Rs, uF.get()), kF = null !== (cF = GF.tier) && void 0 !== cF ? cF : 1, [QF, YF] = (0, KF.useState)(null), JF = (null === QF || void 0 === QF ? void 0 : QF.at) === kF ? QF.tier : kF, SF = (0, KF.useRef)(null), VF = null !== GF.chapters;
      (0, KF.useEffect)((() => {
        var FF;
        SF.current && (SF.current.scrollTop = 0);
        const cF = null === (FF = SF.current) || void 0 === FF ? void 0 : FF.querySelector(".Baf2BookQuest.Current");
        if (SF.current && cF) {
          const FF = cF.getBoundingClientRect().bottom - SF.current.getBoundingClientRect().bottom;
          FF > 0 && (SF.current.scrollTop += Math.min(FF, cF.getBoundingClientRect().top - SF.current.getBoundingClientRect().top))
        }
      }), [JF, VF]);
      const tF = null === (IF = GF.chapters) || void 0 === IF ? void 0 : IF.find((FF => {
        let [cF] = FF;
        return cF === JF
      }));
      return (0, iA.jsx)(Ku.c, {
        close: bF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, iA.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Ho,
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: oF(`${yo}questBookTitle`)
            }), (0, iA.jsx)(su.m, {
              className: "Baf2BookTutorialButton",
              disabled: !GF.tutorialKnown,
              ariaLabel: oF(cr[GF.tutorial]),
              title: oF(cr[GF.tutorial]),
              onClick: () => {
                iF.next()
              },
              children: (0, iA.jsx)(ks.b, {
                name: Fr[GF.tutorial]
              })
            }), (0, iA.jsx)(su.j, {
              onClick: bF
            })]
          }), (0, iA.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": oF(`${yo}questBookChapters`),
            "data-pad-initial-area": !0,
            children: sF.slice(0, rF()).map(((FF, cF) => {
              const IF = cF + 1,
                {
                  kind: KF,
                  short: sF
                } = BF(IF),
                AF = zF(IF, kF),
                uF = AF ? oF(`${yo}coreAtomicHidden`) : jo(oF, IF);
              return (0, iA.jsx)("li", {
                children: (0, iA.jsx)("button", {
                  type: "button",
                  className: is()({
                    Stage: "tier" !== KF,
                    Atomic: "atomic" === KF,
                    Current: IF === kF,
                    Selected: IF === JF
                  }),
                  disabled: IF > kF,
                  "aria-pressed": IF === JF,
                  "aria-label": uF,
                  title: AF ? void 0 : uF,
                  onClick: () => {
                    YF({
                      tier: IF,
                      at: kF
                    })
                  },
                  children: AF ? "?" : sF
                })
              }, FF.nameKey)
            }))
          }), (0, iA.jsxs)("div", {
            ref: SF,
            className: "Baf2BookBody",
            children: [Ds(GF) && JF === kF && (0, iA.jsx)("p", {
              className: "Baf2BookEmpty",
              children: oF(`${yo}questBookAllDone`)
            }), (0, iA.jsx)(rr, {
              view: GF,
              tier: JF,
              quests: null !== (AF = null === tF || void 0 === tF ? void 0 : tF[1]) && void 0 !== AF ? AF : null,
              t: oF
            })]
          })]
        })
      })
    }
    const kr = "buildAFactory2Game:";

    function Qr(FF) {
      let {
        tiers: cF,
        from: IF,
        tier: KF,
        shown: sF,
        qQ: AF
      } = FF;
      const {
        t: uF
      } = (0, Gs.F)(), iF = cF.map(((FF, cF) => {
        const iF = IF + cF,
          {
            kind: bF,
            short: oF
          } = BF(iF),
          rF = zF(iF, KF);
        return (0, iA.jsx)("li", {
          children: (0, iA.jsx)("button", {
            type: "button",
            className: is()({
              Stage: "tier" !== bF,
              Silhouette: rF,
              Reached: iF <= KF,
              Current: iF === KF,
              Next: iF === KF + 1,
              Selected: iF === sF
            }),
            disabled: rF,
            "aria-pressed": iF === sF,
            "aria-label": rF ? uF(`${kr}coreAtomicHidden`) : void 0,
            title: rF ? void 0 : uF(`${kr}${FF.nameKey}`),
            onClick: () => {
              AF(iF)
            },
            children: rF ? "?" : oF
          })
        }, FF.nameKey)
      }));
      return (0, iA.jsx)(iA.Fragment, {
        children: iF
      })
    }

    function Yr(FF) {
      let {
        id: cF,
        label: IF,
        tiers: KF,
        from: sF,
        ...AF
      } = FF;
      return (0, iA.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, iA.jsx)("span", {
          id: cF,
          className: "Baf2CoreLadderLabel",
          children: IF
        }), (0, iA.jsx)("ol", {
          "aria-labelledby": cF,
          children: (0, iA.jsx)(Qr, {
            ...AF,
            tiers: KF,
            from: sF
          })
        })]
      })
    }

    function zr(FF) {
      const {
        t: cF
      } = (0, Gs.F)(), IF = sF.findIndex((FF => void 0 !== FF.stage)), KF = sF.findIndex((FF => void 0 !== FF.reactorTier)), AF = IF < 0 ? sF : sF.slice(0, IF), uF = IF < 0 ? [] : sF.slice(IF, KF < 0 ? void 0 : KF), bF = KF < 0 || !iF() ? [] : sF.slice(KF);
      return (0, iA.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, iA.jsx)(Yr, {
          ...FF,
          id: "baf2CoreTiersLabel",
          label: cF(`${kr}coreTiersLabel`),
          tiers: AF,
          from: 1
        }), uF.length > 0 && (0, iA.jsx)(Yr, {
          ...FF,
          id: "baf2CoreStagesLabel",
          label: cF(`${kr}coreStagesLabel`),
          tiers: uF,
          from: IF + 1
        }), bF.length > 0 && (0, iA.jsx)(Yr, {
          ...FF,
          id: "baf2CoreAtomicLabel",
          label: cF(`${kr}coreAtomicLabel`),
          tiers: bF,
          from: KF + 1
        })]
      })
    }
    const Br = "buildAFactory2Game:";

    function Jr(FF) {
      let {
        item: cF,
        itemNames: IF,
        children: KF
      } = FF;
      return (0, iA.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, iA.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, iA.jsx)(Qs.c, {
            itemName: cF,
            amount: 0
          })
        }), (0, iA.jsx)(Ys.d, {
          text: IF[cF]
        }), KF]
      })
    }

    function Sr(FF) {
      const cF = new Map;
      for (const {
          block: KF
        }
        of FF.newDeposits) {
        var IF;
        cF.set(KF, (null !== (IF = cF.get(KF)) && void 0 !== IF ? IF : 0) + 1)
      }
      return [...cF]
    }

    function Vr(FF) {
      let {
        value: cF,
        label: IF,
        more: KF
      } = FF;
      return (0, iA.jsxs)("li", {
        children: [(0, iA.jsx)("strong", {
          children: cF
        }), (0, iA.jsx)("span", {
          children: IF
        }), KF > 0 && (0, iA.jsxs)("em", {
          children: ["+", KF]
        })]
      })
    }

    function tr(FF) {
      let {
        items: cF,
        itemNames: IF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)(), [AF, uF] = (0, KF.useState)(null), iF = null !== AF && cF.includes(AF) ? AF : null;
      return (0, iA.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, iA.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: sF(`${Br}coreRewardUnlocks`)
        }), (0, iA.jsx)("ul", {
          children: cF.map((FF => (0, iA.jsx)("li", {
            children: (0, iA.jsx)("button", {
              type: "button",
              className: is()("Baf2PanelIcon", {
                Picked: FF === iF
              }),
              title: (0, Os.e)(sF, FF),
              "aria-label": (0, Os.e)(sF, FF),
              "aria-pressed": FF === iF,
              onClick: () => {
                uF(FF === iF ? null : FF)
              },
              children: (0, iA.jsx)(Qs.c, {
                itemName: FF,
                amount: 0
              })
            })
          }, FF)))
        }), (0, iA.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== iF && (0, iA.jsxs)(iA.Fragment, {
            children: [(0, iA.jsx)(Ys.d, {
              text: IF[iF]
            }), " \xb7 ", (0, iA.jsx)(Ys.d, {
              text: IF[DF(iF)]
            })]
          }), null === iF && sF(`${Br}coreRecipeTap`)]
        })]
      })
    }

    function Rr(FF) {
      var cF, IF;
      let {
        def: KF,
        tier: sF,
        itemNames: AF
      } = FF;
      const {
        t: uF
      } = (0, Gs.F)(), iF = sF > 1 ? JF(sF - 1) : void 0, bF = Math.round(2 * KF.islandRadius), oF = iF ? Math.round(2 * iF.islandRadius) : bF, rF = sF >= 3 ? GK(sF) : null;
      return (0, iA.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, iA.jsxs)("ul", {
          className: is()("Baf2CoreStats", {
            Four: null !== rF
          }),
          children: [(0, iA.jsx)(Vr, {
            value: `${bF}\xd7${bF}`,
            label: uF(`${Br}coreStatIsland`),
            more: bF - oF
          }), (0, iA.jsx)(Vr, {
            value: String(KF.machineAllowance),
            label: uF(`${Br}coreStatMachines`),
            more: KF.machineAllowance - (null !== (cF = null === iF || void 0 === iF ? void 0 : iF.machineAllowance) && void 0 !== cF ? cF : KF.machineAllowance)
          }), (0, iA.jsx)(Vr, {
            value: String(KF.beltAllowance),
            label: uF(`${Br}coreStatBelts`),
            more: KF.beltAllowance - (null !== (IF = null === iF || void 0 === iF ? void 0 : iF.beltAllowance) && void 0 !== IF ? IF : KF.beltAllowance)
          }), null !== rF && (0, iA.jsx)(Vr, {
            value: String(rF),
            label: uF(`${Br}coreStatStorage`),
            more: rF - (iF ? GK(sF - 1) : rF)
          })]
        }), KF.reward && (0, iA.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, iA.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: uF(`${Br}coreRewardItem`)
          }), (0, iA.jsx)(Jr, {
            item: KF.reward,
            itemNames: AF
          })]
        }), KF.newDeposits.length > 0 && (0, iA.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, iA.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: uF(KF.newDeposits.length > 1 ? `${Br}coreRewardDeposits` : `${Br}coreRewardDeposit`)
          }), Sr(KF).map((FF => {
            let [cF, IF] = FF;
            return (0, iA.jsx)(Jr, {
              item: cF,
              itemNames: AF,
              children: IF > 1 && ` \xd7${IF}`
            }, cF)
          }))]
        }), KF.unlocks.length > 0 && (0, iA.jsx)(tr, {
          items: KF.unlocks,
          itemNames: AF
        }), (0, iA.jsx)(pr, {
          tier: sF
        })]
      })
    }

    function pr(FF) {
      let {
        tier: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)(), KF = Fs[cF];
      if (!KF) return null;
      const sF = vK(cF, 0, 0).barrierMax !== vK(cF - 1, 0, 0).barrierMax;
      return (0, iA.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, iA.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, iA.jsx)(Qs.c, {
            itemName: sF ? jK.Chestplate : ZK,
            amount: 0
          })
        }), IF(`${Br}gearPerkLine`, {
          perk: IF(`${Br}${KF}`)
        })]
      })
    }

    function fr(FF, cF) {
      return null === FF ? cF : FF.value
    }

    function Mr(FF, cF, IF, KF) {
      return null === FF || IF - FF.atMs >= KF ? null : Object.is(FF.value, cF) ? FF.armed ? null : FF : FF.armed ? FF : {
        ...FF,
        armed: !0
      }
    }

    function er(FF, cF) {
      const IF = cF.filter((cF => {
        var IF;
        return !1 !== (null === (IF = FF.get(cF)) || void 0 === IF ? void 0 : IF.value)
      }));
      for (const [KF, sF] of FF) sF.value && !cF.includes(KF) && IF.push(KF);
      return IF
    }

    function Dr(FF, cF) {
      const [IF, sF] = (0, KF.useState)((() => new Map)), AF = () => {
        sF((cF => function(FF, cF, IF, KF) {
          var sF;
          let AF = null;
          for (const [uF, iF] of FF) {
            const sF = Mr(iF, cF(uF), IF, KF);
            sF !== iF && (AF ??= new Map(FF), null === sF ? AF.delete(uF) : AF.set(uF, sF))
          }
          return null !== (sF = AF) && void 0 !== sF ? sF : FF
        }(cF, FF, Date.now(), ts.c)))
      };
      (0, KF.useEffect)((() => {
        AF()
      }), [cF]), (0, KF.useEffect)((() => {
        if (0 === IF.size) return;
        const FF = Math.min(...[...IF.values()].map((FF => FF.atMs))),
          cF = setTimeout(AF, Math.max(0, FF + ts.c - Date.now()) + 1);
        return () => {
          clearTimeout(cF)
        }
      }), [IF, cF]);
      return [IF, (cF, IF) => {
        sF((KF => {
          const sF = new Map(KF);
          return sF.set(cF, function(FF, cF, IF) {
            return {
              value: FF,
              atMs: IF,
              armed: !Object.is(FF, cF)
            }
          }(IF, FF(cF), Date.now())), sF
        }))
      }]
    }
    const Lr = "buildAFactory2Game:";

    function Cr(FF) {
      let {
        message: cF,
        itemNames: IF
      } = FF;
      const sF = Bu(),
        {
          t: AF
        } = (0, Gs.F)(),
        [uF, iF] = (0, KF.useState)(!1),
        [bF, oF] = function(FF) {
          const [cF, IF] = Dr((cF => FF.includes(cF)), FF);
          return [er(cF, FF), IF]
        }(cF.baf2CoreBankPaused),
        rF = new Set(bF),
        GF = [...cF.baf2CoreBanked];
      for (const KF of rF) GF.some((FF => {
        let [cF] = FF;
        return cF === KF
      })) || GF.push([KF, 0]);
      return 0 === GF.length ? null : (0, iA.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, iA.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": uF,
          onClick: () => {
            iF(!uF)
          },
          children: [(0, iA.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: AF(`${Lr}coreBankedLater`)
          }), (0, iA.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: GF.map((FF => {
              let [cF, IF] = FF;
              const KF = rF.has(cF);
              return (0, iA.jsxs)("span", {
                className: is()({
                  Paused: KF
                }),
                title: KF ? AF(`${Lr}coreBankPausedTag`) : void 0,
                children: [(0, iA.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, iA.jsx)(Qs.c, {
                    itemName: cF,
                    amount: 0
                  })
                }), IF, KF && (0, iA.jsx)(ks.b, {
                  name: "pause"
                })]
              }, cF)
            }))
          }), (0, iA.jsx)(ks.b, {
            name: uF ? "angle-up" : "angle-down"
          })]
        }), uF && (0, iA.jsxs)(iA.Fragment, {
          children: [(0, iA.jsx)("ul", {
            children: GF.map((FF => {
              let [cF, KF] = FF;
              const uF = rF.has(cF);
              return (0, iA.jsxs)("li", {
                children: [(0, iA.jsxs)(Jr, {
                  item: cF,
                  itemNames: IF,
                  children: [(0, iA.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: KF
                  }), uF && (0, iA.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: AF(`${Lr}coreBankPausedTag`)
                  })]
                }), (0, iA.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, iA.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === KF,
                    onClick: () => {
                      sF.send(VF, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: cF,
                        baf2CoreAmount: KF
                      })
                    },
                    children: AF(`${Lr}coreTake`)
                  }), (0, iA.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      sF.send(VF, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: cF
                      }), oF(cF, !uF)
                    },
                    children: AF(uF ? `${Lr}coreBankResume` : `${Lr}coreBankStop`)
                  })]
                })]
              }, cF)
            }))
          }), (0, iA.jsx)("p", {
            className: "Baf2CoreHint",
            children: AF(`${Lr}coreBankNote`)
          })]
        })]
      })
    }
    const xr = "buildAFactory2Game:";

    function ar(FF) {
      const cF = Math.max(0, Math.floor(FF));
      return `${Math.floor(cF/60)}:${String(cF%60).padStart(2,"0")}`
    }

    function qr(FF) {
      let {
        item: cF
      } = FF;
      return (0, iA.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, iA.jsx)(Qs.c, {
          itemName: cF,
          amount: 0
        })
      })
    }

    function Pr() {
      return (0, iA.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, iA.jsx)(ks.b, {
          name: "bolt"
        })
      })
    }

    function Tr(FF) {
      let {
        charge: cF,
        hint: IF,
        itemNames: KF
      } = FF;
      const sF = Bu(),
        {
          t: AF
        } = (0, Gs.F)(),
        [uF, iF, bF, oF, rF, GF, kF] = cF,
        [QF, YF] = function(FF) {
          var cF;
          const [IF, KF] = Dr((() => FF), FF);
          return [fr(null !== (cF = IF.get("")) && void 0 !== cF ? cF : null, FF), FF => {
            KF("", FF)
          }]
        }(kF),
        zF = QF === kF ? GF : !QF,
        BF = oF >= rF,
        JF = uF.find((FF => {
          let [, cF, IF] = FF;
          return IF < .9 * cF
        }));
      let SF = `${xr}coreChargeWaiting`,
        tF = {};
      return BF ? SF = `${xr}coreChargeDone` : QF ? SF = `${xr}coreChargeStopped` : zF && IF ? (SF = `${xr}${IF[0]}`, tF = {
        item: (0, Os.e)(AF, IF[1])
      }) : zF && JF ? (SF = `${xr}coreChargeShort`, tF = {
        item: (0, Os.e)(AF, JF[0])
      }) : zF && iF > 0 && !bF ? SF = `${xr}coreChargePower` : zF && (SF = `${xr}coreChargeRunning`), (0, iA.jsxs)("div", {
        className: is()("Baf2CoreCharge", {
          Waiting: !zF && !BF,
          Done: BF
        }),
        children: [(0, iA.jsxs)("h4", {
          children: [AF(`${xr}coreChargeTitle`), (0, iA.jsx)("span", {
            children: AF(`${xr}coreChargeProgress`, {
              done: ar(oF),
              need: ar(rF)
            })
          })]
        }), (0, iA.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, iA.jsx)("div", {
            style: {
              width: 100 * Math.min(oF, rF) / rF + "%"
            }
          })
        }), (0, iA.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [uF.map((FF => {
            var cF;
            let [IF, sF, uF] = FF;
            const iF = uF >= .9 * sF;
            return (0, iA.jsxs)("li", {
              className: is()({
                Done: iF,
                Short: zF && !iF
              }),
              children: [(0, iA.jsx)(qr, {
                item: IF
              }), (0, iA.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, iA.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, iA.jsx)(Ys.d, {
                    text: null !== (cF = KF[IF]) && void 0 !== cF ? cF : IF
                  }), (0, iA.jsx)("span", {
                    children: AF(`${xr}coreChargeItem`, {
                      now: String(uF),
                      need: String(sF)
                    })
                  })]
                }), (0, iA.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, iA.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*uF/sF)}%`
                    }
                  })
                })]
              })]
            }, IF)
          })), iF > 0 && (0, iA.jsxs)("li", {
            className: is()("Baf2CoreChargePower", {
              Short: zF && !bF
            }),
            children: [(0, iA.jsx)(Pr, {}), (0, iA.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, iA.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, iA.jsx)("span", {
                  children: AF(`${xr}coreChargePowerRow`, {
                    power: sc(iF)
                  })
                })
              })
            })]
          })]
        }), (0, iA.jsx)("p", {
          className: "Baf2CoreHint",
          children: AF(SF, tF)
        }), !BF && (zF || QF) && (0, iA.jsx)("button", {
          type: "button",
          className: is()("Baf2CoreChargeToggle", {
            Stopped: QF
          }),
          onClick: () => {
            sF.send(VF, {
              baf2CoreAction: "chargePause"
            }), YF(!QF)
          },
          children: AF(QF ? `${xr}coreChargeRestart` : `${xr}coreChargeStop`)
        })]
      })
    }

    function dr(FF) {
      let {
        charge: cF,
        reached: IF,
        itemNames: KF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)();
      return (0, iA.jsxs)("div", {
        className: is()("Baf2CoreCharge", {
          Done: IF
        }),
        children: [(0, iA.jsxs)("h4", {
          children: [sF(`${xr}coreChargeTitle`), (0, iA.jsx)("span", {
            children: sF(`${xr}coreChargeSpecTime`, {
              time: ar(cF.seconds)
            })
          })]
        }), (0, iA.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [cF.items.map((FF => {
            var cF;
            let {
              item: AF,
              amount: uF
            } = FF;
            return (0, iA.jsxs)("li", {
              className: is()({
                Done: IF
              }),
              children: [(0, iA.jsx)(qr, {
                item: AF
              }), (0, iA.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, iA.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, iA.jsx)(Ys.d, {
                    text: null !== (cF = KF[AF]) && void 0 !== cF ? cF : AF
                  }), (0, iA.jsx)("span", {
                    children: sF(`${xr}coreChargeSpecItem`, {
                      need: String(uF)
                    })
                  })]
                })
              })]
            }, AF)
          })), cF.powerPerS > 0 && (0, iA.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, iA.jsx)(Pr, {}), (0, iA.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, iA.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, iA.jsx)("span", {
                  children: sF(`${xr}coreChargePowerRow`, {
                    power: sc(cF.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Xr = "buildAFactory2Game:";

    function yr(FF) {
      let {
        def: cF,
        reached: IF,
        banked: KF,
        itemNames: sF
      } = FF;
      const {
        t: AF
      } = (0, Gs.F)();
      return (0, iA.jsx)("ul", {
        className: "Baf2CoreCost",
        children: cF.cost.map((FF => {
          let {
            item: cF,
            amount: uF
          } = FF;
          const iF = IF ? 0 : KF(cF);
          return (0, iA.jsx)("li", {
            children: (0, iA.jsx)(Jr, {
              item: cF,
              itemNames: sF,
              children: (0, iA.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: iF > 0 ? AF(`${Xr}coreBankedFor`, {
                  amount: String(iF),
                  total: String(uF)
                }) : `\xd7${uF}`
              })
            })
          }, cF)
        }))
      })
    }

    function lr(FF, cF) {
      if (cF >= rF()) return FF(`${Xr}coreMaxTier`);
      const IF = oF[cF + 1];
      return IF && !IF.startsWith("upgradeCore") ? FF(`${Xr}coreGateQuest`, {
        quest: FF(`${Xr}quest_${IF}`)
      }) : FF(`${Xr}coreGateClosed`)
    }

    function Hr() {
      const {
        t: FF
      } = (0, Gs.F)(), cF = Bu(), IF = (0, KF.useRef)(null), sF = (0, KF.useRef)(Date.now());
      return po(!0, IF), (0, iA.jsx)("div", {
        ref: IF,
        className: "Baf2CoreGrow",
        children: (0, iA.jsx)(su.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - sF.current >= 600 && cF.send(VF, {
              baf2CoreAction: "submit"
            })
          },
          children: FF(`${Xr}coreGrow`)
        })
      })
    }

    function Or(FF) {
      let {
        message: cF,
        itemNames: IF,
        next: KF
      } = FF;
      const sF = Bu(),
        {
          t: AF
        } = (0, Gs.F)(),
        uF = cF.baf2CoreTier,
        iF = cF.baf2CoreReady,
        bF = cF.baf2CoreNeeds.filter((FF => {
          let [, cF, IF, KF] = FF;
          return KF > 0 && cF < IF
        })),
        oF = cF.baf2CoreNeeds.every((FF => {
          let [, cF, IF] = FF;
          return cF >= IF
        })),
        rF = cF.baf2CoreKeep;
      return (0, iA.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, iA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [iF && (0, iA.jsx)(Hr, {}), (0, iA.jsx)("h3", {
            children: AF(`${Xr}coreBring`)
          }), (0, iA.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: cF.baf2CoreNeeds.map((FF => {
              let [cF, KF, uF, iF] = FF;
              return (0, iA.jsxs)("li", {
                className: is()({
                  Done: KF >= uF
                }),
                children: [(0, iA.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, iA.jsx)(Qs.c, {
                    itemName: cF,
                    amount: 0
                  })
                }), (0, iA.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, iA.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, iA.jsx)(Ys.d, {
                      text: IF[cF]
                    }), (0, iA.jsxs)("span", {
                      children: [KF, "/", uF]
                    })]
                  }), (0, iA.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, iA.jsx)("div", {
                      style: {
                        width: 100 * KF / uF + "%"
                      }
                    }), iF > 0 && (0, iA.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * iF / uF + "%"
                      }
                    })]
                  })]
                }), iF > 0 && KF < uF && (0, iA.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    sF.send(VF, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: cF
                    })
                  },
                  children: AF(`${Xr}coreDeposit`, {
                    amount: String(iF)
                  })
                })]
              }, cF)
            }))
          }), cF.baf2CoreCharge && (0, iA.jsx)(Tr, {
            charge: cF.baf2CoreCharge,
            hint: cF.baf2CoreChargeHint,
            itemNames: IF
          }), !iF && bF.length > 1 && (0, iA.jsx)(su.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              sF.send(VF, {
                baf2CoreAction: "submit"
              })
            },
            children: AF(`${Xr}coreHandOver`)
          }), !iF && void 0 !== rF && (0, iA.jsx)("p", {
            className: "Baf2CoreHint",
            children: AF(`${Xr}coreKeepRest`, {
              item: (0, Os.e)(AF, rF)
            })
          }), !iF && !oF && 0 === bF.length && void 0 === rF && (0, iA.jsx)("p", {
            className: "Baf2CoreHint",
            children: AF(`${Xr}coreNothingHeld`)
          }), (0, iA.jsx)(Cr, {
            message: cF,
            itemNames: IF
          })]
        }), (0, iA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, iA.jsx)("h3", {
            children: AF(`${Xr}coreRewards`)
          }), (0, iA.jsx)(Rr, {
            def: KF,
            tier: uF + 1,
            itemNames: IF
          })]
        })]
      })
    }

    function Ur(FF) {
      let {
        message: cF,
        itemNames: IF,
        shown: KF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)(), AF = cF.baf2CoreTier, uF = JF(KF), iF = KF <= AF, bF = new Map(cF.baf2CoreBanked), oF = !SF(AF, tF(cF)) && KF === AF;
      return (0, iA.jsxs)("div", {
        className: is()("Baf2CoreBody", {
          Locked: !iF
        }),
        children: [(0, iA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, iA.jsx)("h3", {
            children: sF(iF ? `${Xr}coreItTook` : `${Xr}coreItNeeds`)
          }), 0 === uF.cost.length && (0, iA.jsx)("p", {
            className: "Baf2CoreHint",
            children: sF(`${Xr}coreTierStart`)
          }), uF.cost.length > 0 && (0, iA.jsx)(yr, {
            def: uF,
            reached: iF,
            banked: FF => {
              var cF;
              return function(FF, cF, IF, KF) {
                let sF = FF;
                for (let uF = cF + 2; uF <= IF; uF++) {
                  var AF;
                  const FF = JF(uF).cost.find((FF => FF.item === KF)),
                    cF = Math.min(sF, null !== (AF = null === FF || void 0 === FF ? void 0 : FF.amount) && void 0 !== AF ? AF : 0);
                  if (uF === IF) return cF;
                  sF -= cF
                }
                return 0
              }(null !== (cF = bF.get(FF)) && void 0 !== cF ? cF : 0, AF, KF, FF)
            },
            itemNames: IF
          }), uF.charge && (0, iA.jsx)(dr, {
            charge: uF.charge,
            reached: iF,
            itemNames: IF
          }), oF && (0, iA.jsxs)(iA.Fragment, {
            children: [(0, iA.jsx)("p", {
              className: "Baf2CoreHint",
              children: lr(sF, AF)
            }), (0, iA.jsx)(Cr, {
              message: cF,
              itemNames: IF
            })]
          })]
        }), (0, iA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, iA.jsx)("h3", {
            children: sF(iF ? `${Xr}coreGave` : `${Xr}coreLockedRewards`)
          }), (0, iA.jsx)(Rr, {
            def: uF,
            tier: KF,
            itemNames: IF
          })]
        })]
      })
    }

    function hr(FF, cF) {
      const {
        key: IF,
        params: KF
      } = QF(cF - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return FF(`${Xr}${IF}`, KF)
    }
    const mr = "buildAFactory2Game:",
      nr = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Zr = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function jr(FF) {
      let {
        view: cF,
        close: IF,
        askIslands: sF
      } = FF;
      const {
        t: AF
      } = (0, Gs.F)(), [uF, iF] = (0, KF.useState)(!1);
      (0, KF.useEffect)((() => {
        if (!uF) return;
        const FF = window.setTimeout((() => {
          iF(!1)
        }), ts.c);
        return () => {
          window.clearTimeout(FF)
        }
      }), [uF]);
      const {
        message: bF,
        itemNames: oF
      } = cF, rF = bF.baf2CoreTier, GF = JF(rF), kF = SF(rF, tF(bF)), [zF, BF] = bF.baf2CoreMachines, [VF, RF] = bF.baf2CoreBelts, pF = bF.baf2CoreStorage, fF = bF.baf2CoreReady, [MF, eF] = (0, KF.useState)(null), DF = (null === MF || void 0 === MF ? void 0 : MF.at) === rF && MF.ready === fF ? MF.tier : kF ? rF + 1 : rF;
      let LF = "coreTierLocked";
      DF <= rF ? LF = "coreTierReached" : DF === rF + 1 && (LF = "coreTierNext");
      const CF = AF(`${mr}${JF(DF).nameKey}`),
        xF = DF === rF + 1 ? kF : null,
        aF = QF(DF, {
          tier: LF,
          stage: nr[LF],
          atomic: Zr[LF]
        }),
        qF = AF(`${mr}${aF.key}`, {
          ...aF.params,
          name: CF
        }),
        PF = QF(rF, YF),
        TF = AF(`${mr}${PF.key}`, {
          ...PF.params,
          name: AF(`${mr}${GF.nameKey}`)
        });
      return (0, iA.jsx)(Ku.c, {
        close: IF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, iA.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              children: [(0, iA.jsx)("h2", {
                id: "baf2CoreTitle",
                children: AF(`${mr}coreTitle`)
              }), void 0 !== bF.baf2CoreIslandName && (0, iA.jsx)("p", {
                className: "Baf2CoreIsland",
                children: bF.baf2CoreIslandName
              }), (0, iA.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, iA.jsx)("span", {
                  children: TF
                }), (0, iA.jsx)("span", {
                  className: is()({
                    Full: zF >= BF
                  }),
                  children: AF(`${mr}coreMachineCount`, {
                    amount: String(zF),
                    total: String(BF)
                  })
                }), (0, iA.jsx)("span", {
                  className: is()({
                    Full: VF >= RF
                  }),
                  children: AF(`${mr}coreBeltCount`, {
                    amount: String(VF),
                    total: String(RF)
                  })
                }), void 0 !== pF && (0, iA.jsx)("span", {
                  className: is()({
                    Full: pF[0] >= pF[1]
                  }),
                  children: AF(`${mr}coreStorageCount`, {
                    amount: String(pF[0]),
                    total: String(pF[1])
                  })
                })]
              })]
            }), (0, iA.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [bF.baf2CoreIslands && (0, iA.jsx)(su.e, {
                className: "Baf2CoreIslandsButton",
                disabled: uF,
                onClick: () => {
                  iF(!0), sF()
                },
                children: AF(`${mr}islandsOpenButton`)
              }), (0, iA.jsx)(su.j, {
                onClick: IF
              })]
            })]
          }), (0, iA.jsx)(zr, {
            tier: rF,
            shown: DF,
            qQ: FF => {
              eF({
                tier: FF,
                at: rF,
                ready: fF
              })
            }
          }), (0, iA.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [qF, DF > rF + 1 && (0, iA.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: hr(AF, DF)
            })]
          }), 6 === DF && DF > rF && (0, iA.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: AF(`${mr}coreStagesNote`)
          }), 11 === DF && DF > rF && (0, iA.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: AF(`${mr}coreAtomicNote`)
          }), xF && (0, iA.jsx)(Or, {
            message: bF,
            itemNames: oF,
            next: xF
          }), !xF && (0, iA.jsx)(Ur, {
            message: bF,
            itemNames: oF,
            shown: DF
          })]
        })
      })
    }
    const Nr = {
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
    const wr = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: ns,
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

    function Er(FF) {
      return FF.baf2DropCometOreOnly ? "dropCometOre" : FF.baf2DropCometIsotope ? "seed" === FF.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function gr(FF) {
      let {
        message: cF,
        quests: IF,
        close: sF,
        leave: AF
      } = FF;
      const uF = Bu(),
        {
          t: iF
        } = (0, Gs.F)(),
        bF = (0, qo.g)(Rs, IF.get()),
        oF = function(FF) {
          var cF;
          if (!xF(FF.tutorial)) return null;
          const IF = FF.rows.find((FF => FF.current)),
            KF = IF ? Nr[IF.key] : void 0;
          return null !== (cF = null !== KF && void 0 !== KF ? KF : FF.side ? Nr[FF.side.row.key] : void 0) && void 0 !== cF ? cF : null
        }(bF),
        rF = null === bF.tier || ws(bF.tier),
        GF = rF ? wr : wr.filter((FF => {
          let {
            item: cF
          } = FF;
          return cF !== ns
        })),
        [kF, QF] = (0, KF.useState)(null),
        YF = null !== kF && void 0 !== kF ? kF : !cF.baf2DropFoundSalvage && rF,
        zF = cF.baf2DropRuinDistance,
        BF = cF.baf2DropComet,
        JF = cF.baf2DropOldWorks,
        SF = cF.baf2DropGrove,
        VF = function(FF) {
          return 2 + Number(void 0 !== FF.baf2DropComet) + Number(!!FF.baf2DropOwedComet || void 0 !== FF.baf2DropOwedWaitMinutes) + Number(void 0 !== FF.baf2DropDigDistance) + Number(void 0 !== FF.baf2DropOldWorks) + Number(void 0 !== FF.baf2DropGrove)
        }(cF),
        tF = FF => {
          uF.send("baf2Drop", {
            baf2DropTo: FF
          }), AF()
        };
      let RF = iF("buildAFactory2Game:dropRuinNone");
      if (null !== zF) {
        let FF = cF.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        cF.baf2DropRuinOldWorks && (FF = "dropRuinOldWorks");
        const IF = void 0 === cF.baf2DropRuinCluster ? iF("buildAFactory2Game:dropRuinOpen") : iF("buildAFactory2Game:dropRuinCluster", {
          count: String(cF.baf2DropRuinCluster)
        });
        RF = `${iF(`buildAFactory2Game:${FF}`,{distance:String(zF)})} ${IF}`
      }
      let pF = iF("buildAFactory2Game:dropBelowDescription");
      void 0 !== cF.baf2DropBelowLook && (pF = iF("buildAFactory2Game:dropBelowLook", {
        look: iF(cF.baf2DropBelowLook)
      }));
      const fF = "buildAFactory2Game:wildsRegion_survivorGrove" === cF.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        MF = AA(iF, 60 * function(FF) {
          const [cF, IF] = (0, KF.useState)((() => Date.now())), [sF, AF] = (0, KF.useState)(cF);
          return (0, KF.useEffect)((() => {
            const FF = Date.now();
            IF(FF), AF(FF)
          }), [FF]), (0, KF.useEffect)((() => {
            const FF = window.setInterval((() => {
              AF(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(FF)
            }
          }), []), Math.max(1, FF.baf2DropRenewMinutes - Math.floor((sF - cF) / 6e4))
        }(cF)),
        eF = function(FF, cF, IF) {
          return "ruin" === FF && !IF || "owed" === FF && !cF.baf2DropOwedComet ? null : FF
        }(oF, cF, null !== zF),
        DF = function(FF) {
          for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
          return is()("Baf2DropTile", ...IF, {
            Wanted: eF === FF
          })
        };
      return (0, iA.jsx)(Ku.c, {
        close: sF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, iA.jsxs)("section", {
          className: is()("Baf2Panel Baf2DropMap", {
            Many: VF >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              children: [(0, iA.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: iF("buildAFactory2Game:dropMapTitle")
              }), (0, iA.jsx)("p", {
                children: iF("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, iA.jsx)(su.j, {
              onClick: sF
            })]
          }), (0, iA.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== BF && (0, iA.jsxs)(su.z, {
              className: DF("comet", "Baf2DropComet"),
              onClick: () => {
                tF("comet")
              },
              children: [(0, iA.jsx)("strong", {
                children: iF("buildAFactory2Game:dropComet")
              }), (0, iA.jsx)("span", {
                children: iF(`buildAFactory2Game:${Er(cF)}`, {
                  distance: String(BF)
                })
              })]
            }), cF.baf2DropOwedComet && (0, iA.jsxs)(su.z, {
              className: DF("owed", "Baf2DropComet"),
              onClick: () => {
                tF("owed")
              },
              children: [(0, iA.jsx)("strong", {
                children: iF("buildAFactory2Game:dropOwedComet")
              }), (0, iA.jsx)("span", {
                children: cF.baf2DropOwedIsotope ? iF("buildAFactory2Game:dropOwedIsotopeDescription") : iF("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== cF.baf2DropOwedWaitMinutes && (0, iA.jsxs)(su.z, {
              className: DF("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, iA.jsx)("strong", {
                children: iF("buildAFactory2Game:dropOwedComet")
              }), (0, iA.jsx)("span", {
                children: iF("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(cF.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, iA.jsxs)(su.e, {
              className: DF("below"),
              onClick: () => {
                tF("below")
              },
              children: [(0, iA.jsx)("strong", {
                children: iF("buildAFactory2Game:dropBelow")
              }), (0, iA.jsx)("span", {
                children: pF
              })]
            }), void 0 !== cF.baf2DropDigDistance && (0, iA.jsxs)(su.p, {
              className: DF("dig"),
              onClick: () => {
                tF("dig")
              },
              children: [(0, iA.jsx)("strong", {
                children: iF("buildAFactory2Game:dropDig")
              }), (0, iA.jsx)("span", {
                children: iF("buildAFactory2Game:dropDigDescription", {
                  distance: String(cF.baf2DropDigDistance),
                  y: sA(cF.baf2DropDigY)
                })
              })]
            }), void 0 !== SF && (0, iA.jsxs)(su.p, {
              className: DF("grove", "Baf2DropGrove"),
              onClick: () => {
                tF("grove")
              },
              children: [(0, iA.jsx)("strong", {
                children: iF("buildAFactory2Game:dropGrove")
              }), (0, iA.jsx)("span", {
                children: iF(`buildAFactory2Game:${fF}`, {
                  distance: String(SF)
                })
              })]
            }), (0, iA.jsxs)(su.m, {
              className: DF("ruin"),
              disabled: null === zF,
              onClick: () => {
                tF("ruin")
              },
              children: [(0, iA.jsx)("strong", {
                children: iF("buildAFactory2Game:dropRuin")
              }), (0, iA.jsx)("span", {
                children: RF
              })]
            }), void 0 !== JF && (0, iA.jsxs)(su.J, {
              className: DF("works"),
              onClick: () => {
                tF("works")
              },
              children: [(0, iA.jsx)("strong", {
                children: iF("buildAFactory2Game:dropOldWorks")
              }), (0, iA.jsx)("span", {
                children: iF("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(JF)
                })
              })]
            })]
          }), (0, iA.jsx)("p", {
            className: "Baf2DropRenew",
            children: iF("buildAFactory2Game:dropRenew", {
              time: MF
            })
          }), (0, iA.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: YF,
            onToggle: FF => {
              FF.currentTarget.open !== YF && QF(FF.currentTarget.open)
            },
            children: [(0, iA.jsx)("summary", {
              children: iF("buildAFactory2Game:dropSalvageWhat")
            }), (0, iA.jsx)("p", {
              children: iF("buildAFactory2Game:dropSalvageIntro")
            }), (0, iA.jsx)("ul", {
              children: GF.map((FF => {
                let {
                  item: cF,
                  nameKey: IF,
                  useKey: KF,
                  params: sF
                } = FF;
                return (0, iA.jsxs)("li", {
                  children: [(0, iA.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, iA.jsx)(Qs.c, {
                      itemName: cF,
                      amount: 0
                    })
                  }), (0, iA.jsxs)("span", {
                    children: [(0, iA.jsx)("strong", {
                      children: iF(IF)
                    }), ": ", iF(KF, sF)]
                  })]
                }, cF)
              }))
            })]
          })]
        })
      })
    }
    const Wr = "buildAFactory2Game:";

    function vr(FF, cF) {
      return FF.sendIslandEdit(Ic, {
        baf2CoopAction: "leave",
        baf2IslandId: cF.baf2IslandId
      })
    }

    function FG(FF) {
      let {
        card: cF,
        canRename: IF,
        done: sF,
        t: AF
      } = FF;
      const uF = Bu(),
        [iF, bF] = (0, KF.useState)(cF.baf2IslandName),
        oF = Wb(iF),
        rF = "" === oF || vb(oF),
        GF = () => {
          !rF && IF && (oF !== cF.baf2IslandName ? sF(uF.sendIslandEdit(cc, {
            baf2IslandsAction: "rename",
            baf2IslandId: cF.baf2IslandId,
            baf2IslandName: oF
          })) : sF(null))
        },
        kF = () => {
          sF(null)
        };
      return (0, iA.jsxs)("div", {
        className: "Baf2IslandForm",
        ...to(kF),
        children: [(0, iA.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [AF(`${Wr}islandsRenameLabel`), (0, iA.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: iF,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Ro,
            onChange: FF => {
              bF(FF.target.value)
            },
            ...Vo(GF, kF)
          })]
        }), "" === oF && (0, iA.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: AF(`${Wr}islandsRenameEmpty`)
        }), vb(oF) && (0, iA.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: AF(`${Wr}islandsNameReserved`)
        }), (0, iA.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, iA.jsx)(su.p, {
            disabled: rF || !IF,
            onClick: GF,
            children: AF(`${Wr}islandsRenameSave`)
          }), (0, iA.jsx)(su.e, {
            onClick: kF,
            children: AF(`${Wr}islandsCancel`)
          })]
        })]
      })
    }

    function cG(FF) {
      let {
        card: cF,
        canDelete: IF,
        done: sF,
        t: AF
      } = FF;
      const uF = Bu(),
        [iF, bF] = (0, KF.useState)(""),
        oF = function(FF, cF) {
          return Wb(FF).toLowerCase() === Wb(cF).toLowerCase()
        }(iF, cF.baf2IslandName),
        rF = () => {
          oF && IF && sF(uF.sendIslandEdit(cc, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: cF.baf2IslandId
          }))
        },
        GF = () => {
          sF(null)
        },
        kF = oo("name"),
        [QF, YF = ""] = AF(`${Wr}islandsDeleteConfirm`, {
          name: kF
        }).split(kF);
      return (0, iA.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...to(GF),
        children: [(0, iA.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, iA.jsxs)("span", {
            children: [QF, (0, iA.jsx)("strong", {
              children: cF.baf2IslandName
            }), YF]
          }), (0, iA.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: iF,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Ro,
            onChange: FF => {
              bF(FF.target.value)
            },
            ...Vo(rF, GF)
          })]
        }), zo(cF) && (0, iA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: AF(`${Wr}islandsDeleteLeftBack`)
        }), (0, iA.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, iA.jsx)(su.J, {
            disabled: !oF || !IF,
            onClick: rF,
            children: AF(`${Wr}islandsDeleteForGood`)
          }), (0, iA.jsx)(su.e, {
            onClick: GF,
            children: AF(`${Wr}islandsCancel`)
          })]
        })]
      })
    }

    function IG(FF) {
      let {
        members: cF,
        t: IF
      } = FF;
      const KF = cF.length;
      return (0, iA.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, iA.jsxs)("span", {
          children: [1 === KF ? IF(`${Wr}islandsPlayersOne`) : IF(`${Wr}islandsPlayers`, {
            count: String(KF)
          }), " "]
        }), cF.map(((FF, cF) => (0, iA.jsxs)("span", {
          className: is()("Baf2IslandMember", {
            Here: FF.baf2MemberHere
          }),
          title: FF.baf2MemberHere ? IF(`${Wr}islandsPlayerHere`) : void 0,
          children: [FF.baf2MemberName, cF < KF - 1 ? ", " : ""]
        }, FF.baf2MemberKey)))]
      })
    }

    function KG(FF) {
      let {
        card: cF,
        answered: IF,
        nowMs: sF,
        t: AF
      } = FF;
      const uF = Bu(),
        [iF, bF] = (0, KF.useState)(new Map),
        oF = zo(cF);
      if (!oF) return null;
      return (0, iA.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, iA.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: AF(`${Wr}islandsLeftTitle`)
        }), (0, iA.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: oF.left.map((FF => {
            const KF = FF.baf2LeftKey,
              rF = Jo(iF.get(KF), IF, sF),
              GF = function(FF) {
                return 1 === FF ? [`${Nb}islandsLeftItemsOne`] : [`${Nb}islandsLeftItems`, {
                  count: String(FF)
                }]
              }(FF.baf2LeftItems);
            return (0, iA.jsx)("li", {
              className: is()("Baf2IslandPerson", {
                Pending: rF
              }),
              children: (0, iA.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, iA.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: FF.baf2LeftName
                }), (0, iA.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: AF(GF[0], GF[1])
                }), oF.claim && (0, iA.jsx)(su.p, {
                  className: "Baf2IslandPersonButton",
                  disabled: rF,
                  onClick: () => {
                    (FF => {
                      const IF = uF.sendIslandEdit(Ic, {
                        baf2CoopAction: "claim",
                        baf2IslandId: cF.baf2IslandId,
                        baf2LeftKey: FF
                      });
                      bF((cF => new Map(cF).set(FF, {
                        atMs: Date.now(),
                        answer: IF
                      })))
                    })(KF)
                  },
                  children: AF(`${Wr}islandsClaim`)
                })]
              })
            }, KF)
          }))
        }), oF.goThere && (0, iA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: AF(`${Wr}islandsClaimGoThere`)
        })]
      })
    }

    function sG(FF) {
      let {
        card: cF,
        view: IF,
        blocked: sF,
        maxIslands: AF,
        answered: uF,
        nowMs: iF,
        done: bF,
        openSocial: oF,
        t: rF
      } = FF;
      const GF = Bu(),
        [kF, QF] = (0, KF.useState)(new Map),
        [YF, zF] = (0, KF.useState)(new Map),
        [BF, JF] = (0, KF.useState)(null),
        SF = (0, KF.useRef)(null);
      eo(SF);
      const VF = cF.baf2IslandId,
        tF = cF.baf2IslandCoop,
        RF = null !== tF && void 0 !== tF && tF.baf2CoopMembers.some((FF => FF.baf2MemberKey === BF)) ? BF : null,
        pF = function(FF, cF) {
          const IF = FF.baf2IslandCoop;
          return IF && Bo(IF) || null !== cF ? void 0 : FF.baf2IslandInvitable
        }(cF, sF),
        fF = function(FF, cF) {
          const IF = FF.baf2IslandCoop;
          return IF && Bo(IF) ? {
            key: `${Nb}islandsCoopFull`,
            params: {
              max: String(IF.baf2CoopMax)
            }
          } : void 0 !== FF.baf2IslandInvitable && null === cF || IF && !IF.baf2CoopManageHere ? null : "degraded" === cF || "stuck" === cF ? {
            key: `${Nb}islandsInviteNotLoaded`
          } : null === cF || function(FF) {
            return "notHome" === FF || "wilds" === FF || "visiting" === FF
          }(cF) || Ko(cF) ? {
            key: `${Nb}islandsInviteGoThere`
          } : {
            key: `${Nb}islandsInviteBusy`
          }
        }(cF, sF),
        MF = () => {
          var FF;
          JF(null), null === (FF = SF.current) || void 0 === FF || FF.focus()
        };
      return (0, iA.jsxs)("div", {
        ref: SF,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...to(null === RF ? bF : MF),
        children: [tF && (0, iA.jsxs)(iA.Fragment, {
          children: [(0, iA.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: rF(`${Wr}islandsPlayersTitle`, {
              count: String(tF.baf2CoopMembers.length),
              max: String(tF.baf2CoopMax)
            })
          }), (0, iA.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: tF.baf2CoopMembers.map(((FF, cF) => {
              const KF = FF.baf2MemberKey,
                sF = Jo(kF.get(KF), uF, iF);
              return (0, iA.jsxs)("li", {
                className: is()("Baf2IslandPerson", {
                  Pending: sF
                }),
                children: [(0, iA.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, iA.jsx)("span", {
                    className: is()("Baf2IslandPersonName", {
                      Here: FF.baf2MemberHere
                    }),
                    children: FF.baf2MemberName
                  }), FF.baf2MemberHere && (0, iA.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: rF(`${Wr}islandsPlayerHere`)
                  }), 0 === cF && (0, iA.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: rF(`${Wr}islandsPlayerOwner`)
                  }), IF.remove && cF > 0 && !sF && RF !== KF && (0, iA.jsx)(su.M, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var FF;
                      JF(KF), null === (FF = SF.current) || void 0 === FF || FF.focus()
                    },
                    children: rF(`${Wr}islandsRemove`)
                  })]
                }), RF === KF && (0, iA.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, iA.jsx)("p", {
                    children: ro(rF, `${Wr}islandsRemoveConfirm`, {
                      player: FF.baf2MemberName
                    })
                  }), (0, iA.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, iA.jsx)(su.J, {
                      onClick: () => {
                        (FF => {
                          const cF = GF.sendIslandEdit(Ic, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: VF,
                            baf2MemberKey: FF.baf2MemberKey
                          });
                          QF((IF => new Map(IF).set(FF.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: cF
                          }))), MF()
                        })(FF)
                      },
                      children: rF(`${Wr}islandsRemoveYes`)
                    }), (0, iA.jsx)(su.e, {
                      onClick: MF,
                      children: rF(`${Wr}islandsCancel`)
                    })]
                  })]
                })]
              }, KF)
            }))
          })]
        }), (void 0 !== pF || null !== fF) && (0, iA.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: rF(`${Wr}islandsInviteTitle`)
        }), !tF && (void 0 !== pF || null !== fF) && (0, iA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: rF(`${Wr}islandsInviteShareNote`)
        }), 0 === (null === pF || void 0 === pF ? void 0 : pF.length) && (0, iA.jsx)(AG, {
          openSocial: oF,
          t: rF
        }), void 0 !== pF && pF.length > 0 && (0, iA.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: pF.map((FF => {
            const cF = !0 === FF.baf2InvitableSent || Jo(YF.get(FF.baf2InvitableId), uF, iF);
            return (0, iA.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, iA.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, iA.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: FF.baf2InvitableName
                }), FF.baf2InvitableFull && !cF && (0, iA.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: rF(`${Wr}islandsInviteTheirFull`, {
                    max: String(AF)
                  })
                }), (cF || !FF.baf2InvitableFull) && (0, iA.jsx)(su.p, {
                  className: "Baf2IslandPersonButton",
                  disabled: cF,
                  onClick: () => {
                    (FF => {
                      const cF = GF.sendIslandEdit(Ic, {
                        baf2CoopAction: "invite",
                        baf2IslandId: VF,
                        baf2InvitableId: FF
                      });
                      zF((IF => new Map(IF).set(FF, {
                        atMs: Date.now(),
                        answer: cF
                      })))
                    })(FF.baf2InvitableId)
                  },
                  children: rF(cF ? `${Wr}islandsInvited` : `${Wr}islandsInvite`)
                })]
              })
            }, FF.baf2InvitableId)
          }))
        }), fF && (0, iA.jsx)(Co, {
          note: fF,
          t: rF
        }), (0, iA.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, iA.jsx)(su.e, {
            onClick: bF,
            children: rF(`${Wr}islandsDone`)
          })
        })]
      })
    }

    function AG(FF) {
      let {
        openSocial: cF,
        t: IF
      } = FF;
      return (0, iA.jsxs)(iA.Fragment, {
        children: [(0, iA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: IF(cF ? `${Wr}islandsInviteNobody` : `${Wr}islandsInviteNobodyGuest`)
        }), cF && (0, iA.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, iA.jsx)(su.e, {
            onClick: cF,
            children: IF("socialBar:social")
          })
        })]
      })
    }

    function uG(FF) {
      let {
        className: cF,
        text: IF,
        ConfirmButton: sF,
        confirmLabel: AF,
        canConfirm: uF,
        send: iF,
        done: bF,
        t: oF
      } = FF;
      const rF = (0, KF.useRef)(null);
      eo(rF);
      const GF = () => {
        bF(null)
      };
      return (0, iA.jsxs)("div", {
        ref: rF,
        tabIndex: -1,
        className: is()("Baf2IslandForm", cF),
        ...to(GF),
        children: [(0, iA.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: IF
        }), (0, iA.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, iA.jsx)(sF, {
            disabled: !uF,
            onClick: () => {
              uF && bF(iF())
            },
            children: AF
          }), (0, iA.jsx)(su.e, {
            onClick: GF,
            children: oF(`${Wr}islandsCancel`)
          })]
        })]
      })
    }

    function iG(FF) {
      return "hidden" !== FF
    }

    function bG(FF) {
      var cF, IF;
      let {
        card: sF,
        keepOwn: AF,
        blocked: uF,
        maxIslands: iF,
        serverNowMs: bF,
        nowMs: oF,
        actions: rF,
        full: GF,
        waits: kF,
        answered: QF,
        mode: YF,
        setMode: zF,
        pending: BF,
        onSent: JF,
        switchTo: SF,
        leave: VF,
        coopOn: tF,
        openSocial: RF,
        t: pF
      } = FF;
      const fF = Bu(),
        MF = sF.baf2IslandActive,
        eF = MF ? null : function(FF, cF) {
          if (FF <= 0) return null;
          const IF = cF - FF;
          if (IF < FA) return [`${Nb}islandsPlayedJustNow`];
          if (IF < wb) return [`${Nb}islandsPlayedMinutes`, {
            minutes: String(Math.floor(IF / FA))
          }];
          if (IF < Eb) return [`${Nb}islandsPlayedHours`, {
            hours: String(Math.floor(IF / wb))
          }];
          const KF = Math.floor(IF / Eb);
          return 1 === KF ? [`${Nb}islandsPlayedDay`] : [`${Nb}islandsPlayedDays`, {
            days: String(KF)
          }]
        }(sF.baf2IslandLastPlayedMs, bF),
        DF = void 0 === (LF = sF.baf2IslandItems) ? null : 0 === LF ? [`${Nb}islandsItemsNone`] : 1 === LF ? [`${Nb}islandsItemsOne`] : [`${Nb}islandsItems`, {
          count: String(LF)
        }];
      var LF;
      const CF = function(FF) {
          return FF ? 1 === FF ? [`${Nb}islandsWaitingOne`] : [`${Nb}islandsWaiting`, {
            count: String(FF)
          }] : null
        }(sF.baf2IslandWaiting),
        xF = sF.baf2IslandUnreadable,
        aF = sF.baf2IslandCoop,
        qF = Yo(sF, rF, AF, GF, tF, uF),
        PF = (0, KF.useRef)(null);
      po(null !== YF, PF);
      const TF = () => {
          var FF;
          zF(null), null === (FF = PF.current) || void 0 === FF || FF.focus()
        },
        dF = (FF, cF) => {
          TF(), null !== FF && JF(FF, cF)
        },
        XF = (FF, cF) => pF(`${Wr}${FF}`, {
          time: AA(pF, cF)
        });
      return (0, iA.jsxs)("li", {
        ref: PF,
        tabIndex: -1,
        className: is()("Baf2IslandCard", {
          Active: MF,
          Pending: BF,
          Shared: void 0 !== aF
        }),
        children: [(0, iA.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, iA.jsx)("strong", {
            className: "Baf2IslandName",
            children: sF.baf2IslandName
          }), MF && (0, iA.jsx)("span", {
            className: "Baf2IslandBadge",
            children: pF(`${Wr}islandsOnThis`)
          }), aF && (0, iA.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: pF(`${Wr}islandsShared`)
          })]
        }), "member" === (null === aF || void 0 === aF ? void 0 : aF.baf2CoopRole) && (0, iA.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ro(pF, `${Wr}islandsSharedBy`, {
            owner: aF.baf2CoopOwner
          })
        }), void 0 !== xF && (0, iA.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: pF("newer" === xF ? `${Wr}islandsUnreadable` : `${Wr}islandsDamaged`)
        }), "corrupt" === xF && GF && (0, iA.jsx)("p", {
          className: "Baf2IslandStats",
          children: pF(`${Wr}islandsDamagedFull`)
        }), void 0 === xF && (0, iA.jsxs)(iA.Fragment, {
          children: [(0, iA.jsx)(Lo, {
            tier: sF.baf2IslandTier,
            t: pF
          }), (0, iA.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, iA.jsx)("span", {
              children: 1 === sF.baf2IslandQuestsDone ? pF(`${Wr}islandsQuestsDoneOne`) : pF(`${Wr}islandsQuestsDone`, {
                count: String(sF.baf2IslandQuestsDone)
              })
            }), (0, iA.jsx)("span", {
              children: 1 === sF.baf2IslandMachines ? pF(`${Wr}islandsMachinesOne`) : pF(`${Wr}islandsMachines`, {
                count: String(sF.baf2IslandMachines)
              })
            }), DF && (0, iA.jsx)("span", {
              children: pF(DF[0], DF[1])
            }), CF && (0, iA.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: pF(CF[0], CF[1])
            }), eF && (0, iA.jsx)("span", {
              children: pF(eF[0], eF[1])
            })]
          })]
        }), aF && void 0 === aF.baf2CoopState && "people" !== YF && (0, iA.jsx)(IG, {
          members: aF.baf2CoopMembers,
          t: pF
        }), null === YF && (0, iA.jsx)(KG, {
          card: sF,
          answered: QF,
          nowMs: oF,
          t: pF
        }), qF.note && (0, iA.jsx)(Co, {
          note: qF.note,
          className: is()({
            Unreachable: void 0 !== (null === aF || void 0 === aF ? void 0 : aF.baf2CoopState)
          }),
          t: pF
        }), "rename" === YF && (0, iA.jsx)(FG, {
          card: sF,
          canRename: "enabled" === qF.rename,
          done: dF,
          t: pF
        }), "delete" === YF && (0, iA.jsx)(cG, {
          card: sF,
          canDelete: "enabled" === qF.delete,
          done: FF => {
            dF(FF, aF ? "delete" : void 0)
          },
          t: pF
        }), "people" === YF && (0, iA.jsx)(sG, {
          card: sF,
          view: qF,
          blocked: uF,
          maxIslands: iF,
          answered: QF,
          nowMs: oF,
          done: TF,
          openSocial: RF,
          t: pF
        }), "leave" === YF && (0, iA.jsx)(uG, {
          className: "Leave",
          text: ro(pF, `${Wr}islandsLeaveConfirm`, {
            island: sF.baf2IslandName,
            owner: null !== (cF = null === (IF = sF.baf2IslandCoop) || void 0 === IF ? void 0 : IF.baf2CoopOwner) && void 0 !== cF ? cF : ""
          }),
          ConfirmButton: su.J,
          confirmLabel: pF(`${Wr}islandsLeaveYes`),
          canConfirm: "enabled" === qF.leave,
          send: () => vr(fF, sF),
          done: FF => {
            dF(FF, "leave"), null !== FF && MF && VF()
          },
          t: pF
        }), "unshare" === YF && (0, iA.jsx)(uG, {
          className: "Unshare",
          text: ro(pF, `${Wr}islandsStopSharingConfirm`, {
            island: sF.baf2IslandName
          }),
          ConfirmButton: su.p,
          confirmLabel: pF(`${Wr}islandsStopSharing`),
          canConfirm: "enabled" === qF.unshare,
          send: () => fF.sendIslandEdit(Ic, {
            baf2CoopAction: "unshare",
            baf2IslandId: sF.baf2IslandId
          }),
          done: FF => {
            dF(FF), null !== FF && VF()
          },
          t: pF
        }), null === YF && !BF && (0, iA.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": sF.baf2IslandName,
          children: [iG(qF.switch) && (0, iA.jsx)(su.p, {
            disabled: "enabled" !== qF.switch,
            onClick: SF,
            children: "tryAgain" === qF.switchLabel ? pF(`${Wr}islandsTryAgain`) : kF.switch > 0 ? XF("islandsSwitchIn", kF.switch) : pF(`${Wr}islandsSwitch`)
          }), iG(qF.rename) && (0, iA.jsx)(su.e, {
            disabled: "enabled" !== qF.rename,
            onClick: () => {
              zF("rename")
            },
            children: pF(`${Wr}islandsRename`)
          }), iG(qF.people) && (0, iA.jsx)(su.e, {
            disabled: "enabled" !== qF.people,
            onClick: () => {
              zF("people")
            },
            children: pF("players" === qF.peopleLabel ? `${Wr}islandsPlayersButton` : `${Wr}islandsInviteButton`)
          }), iG(qF.unshare) && (0, iA.jsx)(su.e, {
            disabled: "enabled" !== qF.unshare,
            onClick: () => {
              zF("unshare")
            },
            children: pF(`${Wr}islandsStopSharing`)
          }), iG(qF.dismiss) && (0, iA.jsx)(su.e, {
            disabled: "enabled" !== qF.dismiss,
            onClick: () => {
              JF(vr(fF, sF), "dismiss"), MF && VF()
            },
            children: pF(`${Wr}islandsDismiss`)
          }), iG(qF.leave) && (0, iA.jsx)(su.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== qF.leave,
            onClick: () => {
              zF("leave")
            },
            children: MF && kF.switch > 0 ? XF("islandsLeaveIn", kF.switch) : pF(`${Wr}islandsLeave`)
          }), iG(qF.delete) && (0, iA.jsx)(su.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== qF.delete,
            onClick: () => {
              zF("delete")
            },
            children: kF.change > 0 && qF.deleteWaits ? XF("islandsDeleteIn", kF.change) : pF(`${Wr}islandsDelete`)
          })]
        })]
      })
    }
    const oG = "buildAFactory2Game:";

    function rG(FF) {
      let {
        invite: cF,
        actions: IF,
        full: sF,
        maxIslands: AF,
        waitSeconds: uF,
        focus: iF,
        focused: bF,
        join: oF,
        decline: rF,
        t: GF
      } = FF;
      const [kF, QF] = (0, KF.useState)(!1), YF = (0, KF.useRef)(null);
      po(kF, YF), (0, KF.useEffect)((() => {
        var FF;
        iF && (QF(!0), null === (FF = YF.current) || void 0 === FF || FF.focus(), bF())
      }), [iF, bF]);
      const zF = function(FF, cF, IF, KF, sF) {
          return IF ? {
            join: !1,
            note: {
              key: `${Nb}islandsJoinTooMany`,
              params: {
                max: String(KF)
              }
            }
          } : FF.baf2InvitePlayers >= sF ? {
            join: !1,
            note: {
              key: `${Nb}islandsJoinFull`
            }
          } : {
            join: cF.switch,
            note: null
          }
        }(cF, IF, sF, AF, 10),
        BF = cF.baf2InviteIsland,
        JF = cF.baf2InvitePlayers,
        SF = () => {
          var FF;
          QF(!1), null === (FF = YF.current) || void 0 === FF || FF.focus()
        },
        VF = uF > 0 && null === zF.note ? GF(`${oG}islandsJoinIn`, {
          time: AA(GF, uF)
        }) : GF(`${oG}islandsJoin`);
      return (0, iA.jsxs)("li", {
        ref: YF,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...kF ? to(SF) : {},
        children: [(0, iA.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, iA.jsx)("strong", {
            className: "Baf2IslandName",
            children: BF
          })
        }), (0, iA.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ro(GF, `${oG}islandsInvitedBy`, {
            owner: cF.baf2InviteOwner
          })
        }), (0, iA.jsx)(Lo, {
          tier: cF.baf2InviteTier,
          t: GF
        }), (0, iA.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, iA.jsx)("span", {
            children: 1 === JF ? GF(`${oG}islandsPlayersCountOne`) : GF(`${oG}islandsPlayersCount`, {
              count: String(JF)
            })
          })
        }), zF.note && (0, iA.jsx)(Co, {
          note: zF.note,
          t: GF
        }), kF && (0, iA.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: ro(GF, `${oG}islandsJoinConfirm`, {
            island: BF
          })
        }), !kF && (0, iA.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": BF,
          children: [(0, iA.jsx)(su.p, {
            disabled: !zF.join,
            onClick: () => {
              var FF;
              QF(!0), null === (FF = YF.current) || void 0 === FF || FF.focus()
            },
            children: VF
          }), (0, iA.jsx)(su.e, {
            onClick: rF,
            children: GF(`${oG}islandsDecline`)
          })]
        }), kF && (0, iA.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, iA.jsx)(su.p, {
            disabled: !zF.join,
            onClick: oF,
            children: GF(`${oG}islandsJoinYes`)
          }), (0, iA.jsx)(su.e, {
            onClick: SF,
            children: GF(`${oG}islandsCancel`)
          })]
        })]
      })
    }

    function GG(FF) {
      let {
        invites: cF,
        actions: IF,
        full: KF,
        maxIslands: sF,
        waitSeconds: AF,
        focus: uF,
        focused: iF,
        leave: bF,
        declined: oF,
        t: rF
      } = FF;
      const GF = Bu();
      return (0, iA.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, iA.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: rF(`${oG}islandsInvitesTitle`)
        }), (0, iA.jsx)("ul", {
          className: "Baf2IslandCards",
          children: cF.map((FF => {
            const cF = FF.baf2InviteId;
            return (0, iA.jsx)(rG, {
              invite: FF,
              actions: IF,
              full: KF,
              maxIslands: sF,
              waitSeconds: AF,
              focus: uF === cF,
              focused: iF,
              join: () => {
                GF.send(Ic, {
                  baf2CoopAction: "accept",
                  baf2InviteId: cF
                }), bF()
              },
              decline: () => {
                GF.send(Ic, {
                  baf2CoopAction: "decline",
                  baf2InviteId: cF
                }), oF(cF)
              },
              t: rF
            }, cF)
          }))
        })]
      })
    }
    const kG = "buildAFactory2Game:";

    function QG(FF) {
      let {
        cards: cF,
        activeName: IF,
        canStart: sF,
        waitSeconds: AF,
        leave: uF,
        t: iF
      } = FF;
      const bF = Bu(),
        [oF, rF] = (0, KF.useState)(!1),
        [GF, kF] = (0, KF.useState)(""),
        QF = (0, KF.useRef)(null);
      po(oF, QF), (0, KF.useEffect)((() => {
        var FF;
        oF && (null === (FF = QF.current) || void 0 === FF || FF.focus())
      }), [oF]);
      const YF = Fo(cF),
        zF = Wb(GF),
        BF = vb(zF),
        JF = () => {
          sF && !BF && (bF.send(cc, {
            baf2IslandsAction: "new",
            baf2IslandName: zF === YF ? "" : zF
          }), uF())
        },
        SF = () => {
          var FF;
          rF(!1), null === (FF = QF.current) || void 0 === FF || FF.focus()
        };
      return (0, iA.jsxs)("li", {
        ref: QF,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...oF ? to(SF) : {},
        children: [(0, iA.jsx)("strong", {
          className: "Baf2IslandName",
          children: iF(`${kG}islandsNewTitle`)
        }), !oF && (0, iA.jsx)("p", {
          className: "Baf2IslandStats",
          children: iF(`${kG}islandsNewNote`)
        }), oF && (0, iA.jsxs)(iA.Fragment, {
          children: [(0, iA.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: ro(iF, `${kG}islandsNewConfirm`, {
              name: IF
            })
          }), (0, iA.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [iF(`${kG}islandsNewNameLabel`), (0, iA.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: GF,
              placeholder: YF,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Ro,
              onChange: FF => {
                kF(FF.target.value)
              },
              ...Vo(JF, SF)
            })]
          }), BF && (0, iA.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: iF(`${kG}islandsNameReserved`)
          })]
        }), (0, iA.jsxs)("div", {
          className: is()("Baf2IslandButtons", {
            Stacked: oF
          }),
          children: [(0, iA.jsx)(su.p, {
            disabled: !sF || oF && BF,
            onClick: () => {
              if (!oF) return kF(YF), void rF(!0);
              JF()
            },
            children: AF > 0 ? iF(`${kG}islandsNewIn`, {
              time: AA(iF, AF)
            }) : iF(oF ? `${kG}islandsNewConfirmButton` : `${kG}islandsNew`)
          }), oF && (0, iA.jsx)(su.e, {
            onClick: SF,
            children: iF(`${kG}islandsCancel`)
          })]
        })]
      })
    }

    function YG(FF) {
      var cF, IF;
      let {
        message: sF,
        arrivedAtMs: AF,
        close: uF,
        leave: iF,
        openSocial: bF
      } = FF;
      const oF = Bu(),
        {
          t: rF
        } = (0, Gs.F)(),
        GF = Do(1e3),
        [kF, QF] = (0, KF.useState)(null),
        [YF, zF] = (0, KF.useState)(new Map),
        [BF, JF] = (0, KF.useState)(new Set),
        SF = sF.baf2IslandCards,
        VF = function(FF, cF, IF, KF) {
          return (null !== FF && void 0 !== FF ? FF : []).filter((FF => cF + FF.baf2InviteLeftMs > IF && !KF.has(FF.baf2InviteId)))
        }(sF.baf2IslandsInvites, AF, GF, BF),
        tF = VF.map((FF => FF.baf2InviteId)).join(" "),
        RF = (0, KF.useRef)(null),
        pF = fo(RF);
      Mo(), (0, KF.useEffect)((() => {
        var FF, cF;
        null !== (FF = RF.current) && void 0 !== FF && FF.contains(document.activeElement) || (null === (cF = RF.current) || void 0 === cF || cF.focus())
      }), [sF, tF]), (0, KF.useEffect)((() => {
        zF((FF => function(FF, cF, IF, KF) {
          const sF = new Map;
          for (const AF of cF) {
            const cF = FF.get(AF.baf2IslandId);
            cF && (void 0 !== cF.untilGone || KF < cF.answer) && io(cF, AF, IF) && sF.set(AF.baf2IslandId, cF)
          }
          return sF.size === FF.size ? FF : sF
        }(FF, sF.baf2IslandCards, Date.now(), sF.baf2IslandsAnswered)))
      }), [sF]);
      const fF = gb(AF, sF.baf2IslandsWaitMs, GF),
        MF = sF.baf2IslandsBlocked,
        eF = so(MF, fF),
        DF = function(FF, cF) {
          const IF = so(FF, 0);
          return {
            switch: IF.switch ? cF : 0,
            change: IF.change ? cF : 0
          }
        }(MF, fF),
        LF = SF.length >= sF.baf2IslandsMax,
        CF = SF.length > 0,
        xF = function(FF, cF, IF) {
          return FF + Math.max(0, IF - cF)
        }(sF.baf2IslandsNowMs, AF, GF),
        aF = null !== (cF = null === (IF = SF.find((FF => FF.baf2IslandActive))) || void 0 === IF ? void 0 : IF.baf2IslandName) && void 0 !== cF ? cF : "",
        qF = function(FF) {
          const cF = FF.filter(Qo).length;
          return cF <= 1 && cF < FF.length
        }(SF),
        PF = !0 === sF.baf2IslandsCoop,
        TF = function(FF, cF) {
          const IF = FF.find((FF => FF.baf2IslandActive)),
            KF = null === IF || void 0 === IF ? void 0 : IF.baf2IslandCoop;
          return IF && "member" === (null === KF || void 0 === KF ? void 0 : KF.baf2CoopRole) ? {
            key: `${Nb}islandsKeepOwnMember`,
            names: {
              owner: KF.baf2CoopOwner,
              island: IF.baf2IslandName
            }
          } : {
            key: cF ? `${Nb}islandsKeepOwn` : `${Nb}islandsKeepOwnSolo`
          }
        }(SF, PF),
        [dF, XF] = (0, KF.useState)(null);
      (0, KF.useEffect)((() => {
        void 0 !== sF.baf2IslandsFocusInvite && XF(sF.baf2IslandsFocusInvite)
      }), [sF]);
      const yF = (0, KF.useCallback)((() => {
          XF(null)
        }), []),
        lF = kF ? SF.find((FF => FF.baf2IslandId === kF.id)) : void 0,
        HF = kF && lF && "hidden" !== Yo(lF, eF, qF, LF, PF, MF)[kF.mode] ? kF : null;
      return (0, iA.jsx)(Ku.c, {
        close: uF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, iA.jsxs)("section", {
          ref: RF,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: pF ? {
            marginTop: `${pF.marginTop}px`,
            maxHeight: `${pF.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              children: [(0, iA.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: rF(`${kG}islandsTitle`)
              }), CF && (0, iA.jsx)("p", {
                children: rF(`${kG}islandsSubtitle`, {
                  count: String(SF.length),
                  max: String(sF.baf2IslandsMax)
                })
              })]
            }), (0, iA.jsx)(su.j, {
              ariaLabel: rF(`${kG}islandsClose`),
              onClick: uF
            })]
          }), (0, iA.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== MF && (0, iA.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: ro(rF, co(MF, Io(SF)), {
                island: aF
              })
            }), CF && VF.length > 0 && (0, iA.jsx)(GG, {
              invites: VF,
              actions: eF,
              full: LF,
              maxIslands: sF.baf2IslandsMax,
              waitSeconds: DF.switch,
              focus: dF,
              focused: yF,
              leave: iF,
              declined: FF => {
                JF((cF => new Set(cF).add(FF)))
              },
              t: rF
            }), CF && (0, iA.jsxs)(iA.Fragment, {
              children: [LF && (0, iA.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: rF(`${kG}islandsFull`, {
                  max: String(sF.baf2IslandsMax)
                })
              }), (0, iA.jsx)("p", {
                className: "Baf2IslandsNote",
                children: ro(rF, TF.key, TF.names)
              }), (0, iA.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [SF.map((FF => {
                  const cF = FF.baf2IslandId;
                  return (0, iA.jsx)(bG, {
                    card: FF,
                    keepOwn: qF,
                    coopOn: PF,
                    openSocial: bF,
                    blocked: MF,
                    maxIslands: sF.baf2IslandsMax,
                    serverNowMs: xF,
                    nowMs: GF,
                    actions: eF,
                    full: LF,
                    waits: DF,
                    answered: sF.baf2IslandsAnswered,
                    mode: (null === HF || void 0 === HF ? void 0 : HF.id) === cF ? HF.mode : null,
                    setMode: FF => {
                      QF(null === FF ? null : {
                        id: cF,
                        mode: FF
                      })
                    },
                    pending: io(YF.get(cF), FF, GF),
                    onSent: (IF, KF) => {
                      zF((sF => {
                        const AF = {
                          atMs: Date.now(),
                          from: FF.baf2IslandName,
                          answer: IF
                        };
                        return new Map(sF).set(cF, KF ? {
                          ...AF,
                          untilGone: KF
                        } : AF)
                      }))
                    },
                    leave: iF,
                    switchTo: () => {
                      oF.send(cc, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: cF
                      }), iF()
                    },
                    t: rF
                  }, cF)
                })), !LF && (0, iA.jsx)(QG, {
                  cards: SF,
                  activeName: aF,
                  canStart: eF.change,
                  waitSeconds: DF.change,
                  leave: iF,
                  t: rF
                })]
              })]
            })]
          })]
        })
      })
    }
    var zG = IF(4794);
    const BG = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Is: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      JG = Object.keys(BG),
      SG = new Set([...Object.keys(lc), ...[...fc.Press.recipes, ...fc["Wire Mill"].recipes].map((FF => FF.output))]),
      VG = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      tG = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      RG = / Bar$|Alloy$/,
      pG = /Porkchop|Beef|Mutton|Venison|Steak/,
      fG = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const MG = (0, KF.memo)((function(FF) {
      let {
        item: cF,
        name: IF,
        amount: KF,
        selected: sF,
        small: AF,
        onPick: uF
      } = FF;
      return (0, iA.jsxs)("button", {
        type: "button",
        className: is()("Baf2TermTile", {
          On: sF,
          Small: AF
        }),
        "aria-label": `${IF}: ${KF}`,
        "aria-pressed": sF,
        onClick: () => {
          uF(cF)
        },
        children: [(0, iA.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, iA.jsx)(Qs.c, {
            itemName: cF,
            amount: 0
          })
        }), (0, iA.jsx)("span", {
          className: "Baf2TermCount",
          children: KA(KF, 1e4)
        }), !AF && (0, iA.jsx)("span", {
          className: "Baf2TermName",
          children: IF
        })]
      })
    }));

    function eG(FF) {
      let {
        store: cF,
        close: IF,
        send: sF
      } = FF;
      const {
        t: AF
      } = (0, Gs.F)(), {
        isTouchScreen: uF
      } = (0, ss.n)(["isTouchScreen"]);
      ! function(FF) {
        const [cF, IF] = (0, KF.useState)(FF.version);
        (0, KF.useEffect)((() => (IF(FF.version), FF.subscribe((() => {
          IF(FF.version)
        })))), [FF])
      }(cF);
      const [iF, bF] = (0, KF.useState)("all"), [oF, rF] = (0, KF.useState)(!1), [GF, kF] = (0, KF.useState)(""), [QF, YF] = (0, KF.useState)(""), [zF, BF] = (0, KF.useState)(null), [JF, SF] = (0, KF.useState)(!1), [VF, tF, RF] = function() {
        const FF = (0, KF.useRef)(null),
          [cF, IF] = (0, KF.useState)(!1),
          sF = () => {
            const cF = FF.current;
            IF(null !== cF && cF.scrollLeft + cF.clientWidth < cF.scrollWidth - 1)
          };
        return (0, KF.useEffect)(sF), (0, KF.useEffect)((() => {
          const cF = FF.current;
          if (!cF) return;
          const IF = new ResizeObserver(sF);
          return IF.observe(cF), () => {
            IF.disconnect()
          }
        }), []), [FF, cF, sF]
      }(), pF = (0, KF.useMemo)((() => new Map), [AF]), fF = FF => {
        let cF = pF.get(FF);
        return void 0 === cF && (cF = function(FF, cF) {
          const IF = /^(.+) \((.+)\)$/.exec(FF);
          return IF ? cF(IF[2], IF[1]) : FF
        }((0, Os.e)(AF, FF), ((FF, cF) => AF("buildAFactory2Game:terminalTileKind", {
          kind: FF,
          base: cF
        }))), pF.set(FF, cF)), cF
      }, MF = cF.isReadOnly(), eF = JF && !MF, DF = cF.recent(), LF = cF.items(), CF = QF.trim().toLowerCase(), xF = eF ? cF.heldItems(zF) : ("recent" === iF ? DF : LF).filter((FF => {
        const cF = fF(FF);
        return ("all" === iF || "recent" === iF || function(FF) {
          return Es(FF) ? "farm" : VG.test(FF) ? "nuclear" : RG.test(FF) ? "bars" : pG.test(FF) ? "farm" : tG.test(FF) ? "Is" : SG.has(FF) ? "parts" : fG.test(FF) ? "farm" : "other"
        }(FF) === iF) && ("" === CF || cF.toLowerCase().includes(CF)) && ("" === GF || cF.toUpperCase().startsWith(GF))
      })), aF = new Set(LF.map((FF => fF(FF).charAt(0).toUpperCase()))), qF = FF => eF ? cF.heldAmount(FF) : cF.amount(FF), PF = !eF && "recent" !== iF && DF.length > 0, TF = function(FF, cF) {
        return null !== FF && cF.includes(FF) ? FF : null
      }(zF, PF ? [...xF, ...DF] : xF), dF = null === TF ? 0 : cF.amount(TF), XF = null === TF ? 0 : qF(TF), yF = (0, KF.useCallback)((FF => {
        BF((cF => cF === FF ? null : FF))
      }), []), lF = FF => XF > 0 || eF && null === TF && "fill" === FF && xF.length > 0, HF = eF ? [
        ["one", AF("buildAFactory2Game:terminalStoreOne")],
        ["stack", AF("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", AF(null === TF ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", AF("buildAFactory2Game:terminalTakeOne")],
        ["stack", AF("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", AF("buildAFactory2Game:terminalFill")]
      ], OF = eF ? AF("buildAFactory2Game:terminalStoreEmpty") : "" !== GF ? AF("buildAFactory2Game:terminalEmptyLetter", {
        letter: GF
      }) : "" !== CF ? AF("buildAFactory2Game:terminalEmptySearch", {
        query: QF
      }) : AF("buildAFactory2Game:terminalEmpty");
      return (0, iA.jsx)(Ku.c, {
        close: IF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, iA.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              children: [(0, iA.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: AF(cF.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, iA.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, iA.jsx)("span", {
                  className: is()({
                    Off: eF
                  }),
                  children: AF("buildAFactory2Game:terminalSubtitle", {
                    count: String(cF.siloCount())
                  })
                }), !MF && (0, iA.jsx)("span", {
                  className: is()({
                    Off: !eF
                  }),
                  children: AF("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !MF && (0, iA.jsx)(zG.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: AF("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: AF("buildAFactory2Game:terminalModeStore")
              }],
              value: eF ? "store" : "take",
              onChange: FF => {
                SF("store" === FF), BF(null)
              },
              ariaLabel: AF("buildAFactory2Game:terminalModes")
            }), (0, iA.jsx)(su.j, {
              onClick: IF
            })]
          }), (0, iA.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, iA.jsxs)("div", {
              className: is()("Baf2TermTools", {
                Hidden: eF
              }),
              children: [(0, iA.jsx)("div", {
                ref: VF,
                className: is()("Baf2TermChips", {
                  MoreRight: tF
                }),
                onScroll: RF,
                children: oF ? (0, iA.jsxs)(iA.Fragment, {
                  children: [(0, iA.jsx)("button", {
                    type: "button",
                    "aria-label": AF("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      rF(!1), kF("")
                    },
                    children: "\u2190"
                  }), [...aF].sort().map((FF => (0, iA.jsx)("button", {
                    type: "button",
                    className: is()({
                      On: GF === FF
                    }),
                    onClick: () => {
                      kF(GF === FF ? "" : FF)
                    },
                    children: FF
                  }, FF)))]
                }) : (0, iA.jsxs)(iA.Fragment, {
                  children: [(0, iA.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      rF(!0)
                    },
                    children: AF("buildAFactory2Game:terminalLetters")
                  }), JG.map((FF => (0, iA.jsx)("button", {
                    type: "button",
                    className: is()({
                      On: iF === FF
                    }),
                    onClick: () => {
                      bF(FF)
                    },
                    children: AF(BG[FF])
                  }, FF)))]
                })
              }), !uF && (0, iA.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: QF,
                placeholder: AF("buildAFactory2Game:terminalSearch"),
                "aria-label": AF("buildAFactory2Game:terminalSearch"),
                onChange: FF => {
                  YF(FF.target.value)
                },
                onKeyDown: FF => {
                  FF.stopPropagation()
                }
              }), (0, iA.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": AF("buildAFactory2Game:terminalResort"),
                title: AF("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  cF.resort()
                },
                children: "\u21c5"
              })]
            }), PF && (0, iA.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, iA.jsx)("span", {
                children: AF(BG.recent)
              }), DF.map((FF => (0, iA.jsx)(MG, {
                item: FF,
                name: fF(FF),
                amount: cF.amount(FF),
                selected: TF === FF,
                small: !0,
                onPick: yF
              }, FF)))]
            }), (0, iA.jsx)("div", {
              className: "Baf2TermTiles",
              children: xF.length > 0 ? xF.map((FF => (0, iA.jsx)(MG, {
                item: FF,
                name: fF(FF),
                amount: qF(FF),
                selected: TF === FF,
                onPick: yF
              }, FF))) : (0, iA.jsx)("p", {
                className: "Baf2TermEmpty",
                children: OF
              })
            }), (0, iA.jsxs)("div", {
              className: is()("Baf2TermActions", {
                Hidden: eF && 0 === xF.length
              }),
              children: [(0, iA.jsx)("span", {
                className: "Baf2TermPicked",
                children: MF ? (0, iA.jsxs)(iA.Fragment, {
                  children: [null !== TF && dF > 0 ? fF(TF) : AF("buildAFactory2Game:terminalVisiting"), (0, iA.jsx)("small", {
                    children: AF("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== TF ? (0, iA.jsxs)(iA.Fragment, {
                  children: [fF(TF), (0, iA.jsx)("small", {
                    children: AF("buildAFactory2Game:terminalStored", {
                      amount: dF.toLocaleString()
                    })
                  })]
                }) : AF(eF ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !MF && HF.map((FF => {
                let [IF, KF] = FF;
                const AF = "fill" === IF ? su.m : su.e;
                return (0, iA.jsx)(AF, {
                  className: "Baf2TermTake",
                  disabled: !lF(IF),
                  onClick: () => {
                    (FF => {
                      lF(FF) && sF(null === TF ? cF.putAll() : eF ? cF.put(FF, TF) : cF.take(FF, TF))
                    })(IF)
                  },
                  children: KF
                }, IF)
              }))]
            })]
          })]
        })
      })
    }

    function DG(FF) {
      let {
        kind: cF,
        icon: IF,
        label: KF,
        number: sF,
        preview: AF,
        note: uF,
        tone: iF = null,
        share: bF,
        onExplain: oF
      } = FF;
      return (0, iA.jsxs)("button", {
        type: "button",
        className: is()("NxLane", cF, {
          Warn: "warn" === iF,
          Danger: "danger" === iF
        }),
        onClick: oF,
        children: [(0, iA.jsxs)("span", {
          className: "NxLaneHead",
          children: [IF, (0, iA.jsx)("span", {
            className: "NxLaneLabel",
            children: KF
          })]
        }), (0, iA.jsxs)("span", {
          className: "NxLaneNum",
          children: [sF, AF && (0, iA.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", AF]
          })]
        }), (0, iA.jsx)("span", {
          className: "NxLaneNote",
          children: uF
        }), void 0 !== bF && (0, iA.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, bF)) + "%"
          }
        })]
      })
    }

    function LG(FF) {
      let {
        kind: cF,
        step: IF,
        short: KF,
        planned: sF
      } = FF;
      return (0, iA.jsx)("i", {
        className: is()("NxPipe", cF, `Step${IF}`, {
          Short: KF,
          Planned: sF
        }),
        "aria-hidden": "true"
      })
    }

    function CG(FF) {
      let {
        max: cF,
        bands: IF,
        ticks: KF,
        now: sF,
        settle: AF,
        settleTone: uF,
        onExplain: iF
      } = FF;
      const bF = FF => Math.max(0, Math.min(cF, FF)) / cF * 100 + "%";
      let oF = 0;
      return (0, iA.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: iF,
        children: [(0, iA.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [IF.map((FF => {
            const cF = {
              bottom: bF(oF),
              height: `calc(${bF(FF.upTo)} - ${bF(oF)})`
            };
            return oF = FF.upTo, (0, iA.jsx)("i", {
              className: is()("NxGaugeBand", FF.kind),
              style: cF
            }, FF.kind)
          })), null !== sF && (0, iA.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: bF(sF)
            }
          }), void 0 !== AF && null !== AF && (0, iA.jsx)("i", {
            className: is()("NxGaugeSettle", {
              Bad: "bad" === uF
            }),
            style: {
              bottom: bF(AF)
            }
          })]
        }), (0, iA.jsx)("span", {
          className: "NxGaugeTicks",
          children: KF.map((FF => (0, iA.jsx)("small", {
            style: {
              bottom: bF(FF)
            },
            children: FF
          }, FF)))
        })]
      })
    }

    function xG(FF) {
      const [cF, IF] = (0, KF.useState)(null), [sF, AF] = (0, KF.useState)((() => {
        try {
          return null === window.localStorage.getItem(FF)
        } catch {
          return !1
        }
      })), uF = (0, KF.useRef)(null);
      (0, KF.useEffect)((() => () => {
        null !== uF.current && clearTimeout(uF.current)
      }), []);
      const iF = (0, KF.useCallback)((cF => {
          IF(cF), AF(!1);
          try {
            window.localStorage.setItem(FF, "1")
          } catch {}
          null !== uF.current && clearTimeout(uF.current), uF.current = setTimeout((() => {
            uF.current = null, IF(null)
          }), 5e3)
        }), [FF]),
        bF = (0, KF.useCallback)(((cF, IF) => {
          const KF = `${FF}:${cF}`;
          try {
            if (null !== window.localStorage.getItem(KF)) return;
            window.localStorage.setItem(KF, "1")
          } catch {
            return
          }
          iF(IF)
        }), [iF, FF]);
      return {
        explained: cF,
        hinting: sF,
        explain: iF,
        explainOnce: bF
      }
    }

    function aG(FF) {
      let {
        text: cF,
        tone: IF,
        explained: KF
      } = FF;
      return (0, iA.jsxs)("p", {
        className: is()("NxStatus", null === KF ? IF : "Explain"),
        "aria-live": "polite",
        children: [null !== KF && (0, iA.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== KF && void 0 !== KF ? KF : cF]
      })
    }
    const qG = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function PG(FF, cF) {
      const IF = Number(FF[cF]);
      return 1 === IF || 2 === IF || 3 === IF ? IF : 0
    }

    function TG(FF) {
      return !!cb("reactor", FF.baf2RxNeed) || void 0 !== FF.baf2RxLayout && FF.baf2RxNeed.some((FF => {
        let [cF, IF] = FF;
        return IF > 0 && qG.includes(cF)
      }))
    }
    const dG = "buildAFactory2Game:";

    function XG(FF) {
      let {
        status: cF,
        store: IF,
        busy: KF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)();
      return function(FF) {
        return 0 !== (FF.baf2RxFlags & XF) && (!FF.baf2RxFormed || void 0 !== FF.baf2RxLayout)
      }(cF) ? (0, iA.jsx)(su.m, {
        disabled: !TG(cF) || KF,
        onClick: () => {
          IF.tap("fill", (() => {
            IF.send("fill")
          }))
        },
        children: sF(void 0 !== cF.baf2RxLayout ? `${dG}rxFillLayout` : `${dG}rxFill`)
      }) : null
    }

    function yG(FF) {
      let {
        status: cF,
        store: IF,
        readOnly: sF,
        bare: AF = !1
      } = FF;
      const {
        t: uF
      } = (0, Gs.F)(), iF = cF.baf2RxLayout, [bF, oF, rF] = cF.baf2RxDims, GF = (0, KF.useMemo)((() => {
        if (void 0 === iF) return 0;
        const FF = Uint8Array.from(iF, ((FF, cF) => PG(iF, cF)));
        return ai([bF - 2, oF - 2, rF - 2], FF).max
      }), [iF, bF, oF, rF]);
      return void 0 === iF ? null : (0, iA.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!AF && (0, iA.jsx)("span", {
          className: "Baf2RxHint",
          children: uF(`${dG}rxLayoutLine`, {
            amount: bb(GF)
          })
        }), !sF && (0, iA.jsx)(su.e, {
          onClick: () => {
            IF.send("layout", 0)
          },
          children: uF(`${dG}rxLayoutHide`)
        })]
      })
    }
    const lG = "buildAFactory2Game:",
      HG = {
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

    function OG(FF) {
      let {
        id: cF,
        title: IF,
        body: KF,
        bodyParams: sF,
        yes: AF,
        cancel: uF,
        confirm: iF
      } = FF;
      const {
        t: bF
      } = (0, Gs.F)();
      return (0, iA.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": cF,
        children: [(0, iA.jsx)("h3", {
          id: cF,
          children: bF(IF)
        }), (0, iA.jsx)("p", {
          children: bF(KF, sF)
        }), (0, iA.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, iA.jsx)(su.h, {
            onClick: uF,
            children: bF(`${lG}rxCancel`)
          }), (0, iA.jsx)(su.J, {
            onClick: iF,
            children: bF(AF)
          })]
        })]
      })
    }

    function UG(FF) {
      const [cF, IF] = (0, KF.useState)((() => FF.get()));
      return (0, KF.useEffect)((() => (IF(FF.get()), FF.subscribe((() => {
        IF(FF.get())
      })))), [FF]), cF
    }

    function hG(FF) {
      let {
        kind: cF,
        cap: IF,
        busy: sF = !1,
        whyNot: AF = null,
        apart: uF
      } = FF;
      const {
        t: iF
      } = (0, Gs.F)(), [bF, oF] = (0, KF.useState)(!1), rF = null !== AF, GF = (0, KF.useRef)(null);
      if ((0, KF.useEffect)((() => {
          rF && oF(!1)
        }), [rF]), (0, KF.useLayoutEffect)((() => {
          var FF;
          const cF = null === (FF = GF.current) || void 0 === FF ? void 0 : FF.firstElementChild;
          rF ? null === cF || void 0 === cF || cF.setAttribute("aria-disabled", "true") : sF || null === cF || void 0 === cF || cF.removeAttribute("aria-disabled")
        })), !bF || rF) return (0, iA.jsx)("span", {
        ref: GF,
        className: "Baf2RxApartWrap",
        children: (0, iA.jsx)(su.h, {
          disabled: sF,
          className: is()({
            Baf2RxNotYet: rF
          }),
          onClick: () => {
            AF ? AF() : oF(!0)
          },
          children: iF(`${lG}rxApart`)
        })
      });
      const kF = "battery" === cF,
        QF = void 0 === IF ? `${lG}batApartConfirmBodyPlan` : `${lG}batApartConfirmBody`;
      return (0, iA.jsx)(OG, {
        id: `baf2ApartTitle_${cF}`,
        title: kF ? `${lG}batApartConfirmTitle` : `${lG}rxApartConfirmTitle`,
        body: kF ? QF : `${lG}rxApartConfirmBody`,
        bodyParams: void 0 === IF ? void 0 : {
          cap: IF
        },
        yes: `${lG}rxApart`,
        cancel: () => {
          oF(!1)
        },
        confirm: () => {
          oF(!1), uF()
        }
      })
    }

    function mG(FF) {
      let {
        mood: cF,
        big: IF
      } = FF;
      const KF = HG[cF],
        sF = [];
      return KF.rows.forEach(((FF, cF) => {
        for (let IF = 0; IF < FF.length; IF++) "." !== FF[IF] && sF.push((0, iA.jsx)("rect", {
          x: IF + 1,
          y: cF + 1,
          width: 1,
          height: 1,
          fill: "w" === FF[IF] ? "#8fd3ff" : KF.colour
        }, `${IF},${cF}`))
      })), (0, iA.jsxs)("svg", {
        className: is()("Baf2RxFace", {
          Big: IF,
          Alarm: "alarm" === cF
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, iA.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, iA.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), sF]
      })
    }

    function nG(FF) {
      return IA(FF, "+").replace("+", "")
    }

    function ZG(FF) {
      let {
        kind: cF,
        dims: IF,
        cap: KF,
        disabled: sF,
        compact: AF,
        resize: uF
      } = FF;
      const {
        t: iF
      } = (0, Gs.F)(), {
        min: bF,
        max: oF
      } = CI(cF), rF = Math.min(KF, oF), GF = [`${lG}rxWide`, `${lG}rxTall`, `${lG}rxDeep`], kF = {
        w: String(IF[0]),
        h: String(IF[1]),
        d: String(IF[2]),
        blocks: String(ib(cF, IF))
      };
      return (0, iA.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, iA.jsx)("div", {
          className: "Baf2RxSteppers",
          children: IF.map(((FF, cF) => {
            const AF = KF => {
                const sF = [IF[0], IF[1], IF[2]];
                sF[cF] = FF + KF, uF(sF)
              },
              kF = FF >= rF;
            return (0, iA.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, iA.jsx)("button", {
                type: "button",
                "aria-label": iF(`${lG}rxSmaller`),
                disabled: sF || FF <= bF,
                onClick: () => {
                  AF(-1)
                },
                children: "\u2212"
              }), (0, iA.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [FF, (0, iA.jsx)("small", {
                  children: iF(GF[cF])
                })]
              }), (0, iA.jsx)("button", {
                type: "button",
                "aria-label": iF(`${lG}rxBigger`),
                disabled: sF || kF,
                onClick: () => {
                  AF(1)
                },
                children: kF && KF < oF ? "\ud83d\udd12" : "+"
              })]
            }, GF[cF])
          }))
        }), !AF && (0, iA.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === cF ? iF(`${lG}rxSizeLine`, {
            ...kF,
            water: String(ub(IF))
          }) : iF(`${lG}batSizeLine`, kF)
        })]
      })
    }

    function jG(FF) {
      let {
        on: cF,
        label: IF,
        disabled: KF,
        locked: sF,
        pending: AF,
        toggle: uF
      } = FF;
      return (0, iA.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": cF,
        disabled: KF,
        "aria-disabled": sF || void 0,
        className: is()("Baf2RxSwitch", {
          On: cF,
          Locked: sF,
          Pending: AF
        }),
        onClick: uF,
        children: [(0, iA.jsx)("span", {
          className: "Baf2RxKnob"
        }), IF]
      })
    }
    const NG = "buildAFactory2Game:",
      wG = .95;

    function EG(FF, cF) {
      return 0 !== (FF.baf2RxFlags & cF)
    }

    function gG(FF) {
      return "cryo" === FF ? Ac.j : Ac.n
    }

    function WG(FF) {
      var cF, IF, KF, sF, AF, uF, iF, bF, oF;
      return FF.baf2RxCryo ? {
        HQ: "cryo",
        usePerS: null !== (sF = FF.baf2RxCryoUse) && void 0 !== sF ? sF : 0,
        needPerS: null !== (AF = FF.baf2RxCryoNeed) && void 0 !== AF ? AF : 0,
        inPerS: null !== (uF = FF.baf2RxCryoIn) && void 0 !== uF ? uF : 0,
        stored: null !== (iF = FF.baf2RxCryoStored) && void 0 !== iF ? iF : 0,
        makersShort: null !== (bF = FF.baf2RxMixersShort) && void 0 !== bF ? bF : 0,
        waterBeside: null !== (oF = FF.baf2RxWaterUse) && void 0 !== oF ? oF : 0,
        pct: FF.baf2RxWater
      } : {
        HQ: "water",
        usePerS: null !== (cF = FF.baf2RxWaterUse) && void 0 !== cF ? cF : 0,
        needPerS: null !== (IF = FF.baf2RxWaterNeed) && void 0 !== IF ? IF : 0,
        inPerS: FF.baf2RxWaterIn,
        stored: FF.baf2RxWaterStored,
        makersShort: null !== (KF = FF.baf2RxCondensersShort) && void 0 !== KF ? KF : 0,
        waterBeside: 0,
        pct: FF.baf2RxWater
      }
    }

    function vG(FF) {
      const cF = "running" === FF.baf2RxState || "idle" === FF.baf2RxState;
      return FF.baf2RxFormed && FF.baf2RxTarget !== FF.baf2RxThrottle && cF ? Fk(FF, FF.baf2RxTarget) : null
    }

    function Fk(FF, cF) {
      const [IF, KF, sF, , , , AF, , uF] = FF.baf2RxStats, iF = EG(FF, TF), bF = WG(FF), oF = bF.pct / 100, {
        gen: rF,
        out: GF,
        load: kF
      } = function(FF, cF, IF, KF) {
        const sF = IF ? fi : 1,
          AF = Math.min(FF.fuelHeat * sF * Math.max(0, Math.min(1, cF)), FF.size * sF);
        return {
          gen: AF,
          out: AF,
          load: mi(AF, FF.cooling, KF)
        }
      }({
        fuelHeat: IF,
        cooling: KF,
        size: sF
      }, cF / 100, iF, oF), QF = Zi(AF || xi(...FF.baf2RxDims)), YF = FF.baf2RxHeat, zF = Math.abs(kF - YF), BF = function(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ac.n;
        const AF = IF ? fi : 1,
          uF = Math.min(FF.fuelHeat * AF * cF / 100, FF.size * AF),
          iF = uF,
          bF = FF.fuelHeat * AF,
          oF = FF.cooling * Ui(KF.pct / 100),
          rF = bF > 0 && oF < FF.size * AF ? Math.floor(100 * oF / bF) : 100,
          GF = uF * sF - KF.inPerS;
        return {
          out: iF,
          hotAbove: rF >= 100 ? null : Math.max(0, rF),
          waterSecs: KF.pct >= 100 && GF > 1e-6 ? Math.max(0, KF.stored) / GF : null
        }
      }({
        fuelHeat: IF,
        cooling: KF,
        size: sF
      }, cF, iF, {
        pct: bF.pct,
        inPerS: bF.inPerS,
        stored: bF.stored
      }, gG(bF.HQ));
      return {
        pct: cF,
        out: GF,
        coolPerS: rF * gG(bF.HQ),
        pelletsPerMin: uF > 0 ? GF / uF * 60 : 0,
        settle: kF,
        settleS: zF > 2 ? QF * Math.log(zF / 2) : 0,
        overheatS: kF > 100 && YF < 100 ? QF * Math.log((kF - YF) / (kF - 100)) : null,
        hotAbove: BF.hotAbove,
        coolantSecs: BF.waterSecs
      }
    }

    function ck(FF) {
      return FF.baf2RxThrottle <= 0 && "running" !== FF.baf2RxState ? 0 : Fk(FF, FF.baf2RxTarget).pelletsPerMin / 60
    }

    function Ik(FF, cF) {
      if (FF <= 0 || cF <= 0) return 0;
      const IF = FF / cF;
      return IF < .25 ? 1 : IF < .5 ? 2 : IF < .8 ? 3 : 4
    }

    function Kk(FF, cF) {
      const IF = {};
      for (const [KF, sF] of Object.entries(cF.params)) IF[KF] = "time" === KF ? AA(FF, sF) : "amount" === KF ? bb(sF) : String(Math.round(sF));
      return FF(cF.key, IF)
    }

    function sk(FF, cF) {
      return {
        key: `${NG}${FF}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: cF
      }
    }

    function Ak(FF) {
      var cF;
      const IF = EG(FF, TF),
        KF = "running" === FF.baf2RxState,
        sF = Ei(FF),
        AF = FF.baf2RxHeat;
      var uF;
      if (KF && AF > ti) return {
        key: null !== (uF = sF.fix) && void 0 !== uF ? uF : `${NG}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const iF = KF ? Fk(FF, FF.baf2RxTarget).coolantSecs : null,
        bF = "cryo" === WG(FF).HQ;
      if (null !== iF && iF >= 1 && iF <= 30) return sk(bF ? "rxWarnCryo" : "rxWarnWater", "bad");
      const oF = Li(xi(...FF.baf2RxDims)).waste,
        rF = KF ? Ib(FF, oF, ck(FF)).fullInS : null;
      if (null !== rF && rF <= 120 && FF.baf2RxWaste >= .5 * oF) return sk("rxWarnWaste", "warn");
      if (null !== iF && iF >= 1) return sk(bF ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: iF
      });
      const GF = "noWater" === FF.baf2RxState && AF > ti;
      if (FF.baf2RxDamage >= 1 && !GF) return sk("rxDamagedHeals", "warn", {
        pct: FF.baf2RxDamage
      });
      if (FF.baf2RxCryoCut) return sk("rxFix_cryoCut", "warn");
      const kF = WG(FF);
      if ("noWater" === FF.baf2RxState && "cryo" === kF.HQ) return sk("noWater" === FF.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const QF = sF.fix === `${NG}rxFix_scramCool` || "idle" === FF.baf2RxState && FF.baf2RxTarget <= 0;
      if (QF && FF.baf2RxFuel <= 0) return sk("rxFix_noFuel", "warn");
      if (QF && FF.baf2RxWaterIn <= 0 && (null !== (cF = FF.baf2RxCryoIn) && void 0 !== cF ? cF : 0) <= 0) return sk("rxFix_noWater", "warn");
      const YF = sF.fix === `${NG}rxFix_scramCool` ? Wi(FF) : null;
      if (null !== YF) return {
        key: YF.key,
        params: {
          amount: YF.amount
        },
        tone: "info"
      };
      if ("running" !== FF.baf2RxState && "idle" !== FF.baf2RxState && null !== sF.fix) return {
        key: sF.fix,
        params: {},
        tone: "scram" === FF.baf2RxState ? "info" : GF ? "bad" : "warn"
      };
      var zF;
      if ("idle" === FF.baf2RxState && FF.baf2RxTarget <= 0) return {
        key: null !== (zF = sF.fix) && void 0 !== zF ? zF : `${NG}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const BF = FF.baf2RxCryoStarved;
      if ("cryo" === kF.HQ && BF && kF.needPerS > 0 && kF.usePerS < wG * kF.needPerS) return sk("noWater" === BF ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const JF = "cryo" === kF.HQ,
        SF = kF.needPerS > 0 && kF.usePerS < wG * kF.needPerS;
      if (JF ? SF || kF.makersShort > 0 && kF.pct < 100 : kF.pct < 100) {
        const cF = JF && SF ? Math.floor(100 * kF.usePerS / kF.needPerS) : Math.min(100, kF.pct);
        if (kF.makersShort > 0) {
          return sk(`${JF?"rxCryoShortLine":"rxWaterShortLine"}${1===kF.makersShort?"One":""}${!JF&&FF.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: cF,
            count: kF.makersShort
          })
        }
        return sk(JF ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: cF
        })
      }
      const VF = function(FF) {
        const [cF, IF, KF] = FF.baf2RxStats, sF = WG(FF), AF = ni({
          fuelHeat: cF,
          cooling: IF,
          size: KF
        }, "cryo" === sF.HQ ? Ac.d : 1, !0);
        return Math.max(0, AF * gG(sF.HQ) - sF.inPerS)
      }(FF);
      if (IF && VF > 0) return sk("cryo" === kF.HQ ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(VF)
      });
      if (AF >= Hi) return sk("rxHotLine", "warn");
      const tF = Fk(FF, FF.baf2RxTarget);
      var RF;
      if (null !== tF.overheatS) return sk("rxWillOverheat", "bad", {
        pct: FF.baf2RxTarget,
        time: tF.overheatS,
        safe: null !== (RF = tF.hotAbove) && void 0 !== RF ? RF : 100
      });
      if (Math.abs(tF.settle - AF) >= 3) return sk("rxSettling", "info", {
        pct: FF.baf2RxTarget,
        heat: Math.round(tF.settle),
        time: tF.settleS
      });
      const pF = Wi(FF);
      if (null !== pF) return {
        key: pF.key,
        params: {
          amount: pF.amount
        },
        tone: "info"
      };
      const fF = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== cF && ("running" !== cF || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === FF.rods ? `${ji}rxLimitNoRods` : `${ji}rxLimit_${li(FF)}`
      }({
        rods: FF.baf2RxStats[3],
        ...gi(FF)
      }, FF.baf2RxState, FF.baf2RxOut >= wG * FF.baf2RxMaxNow, !1);
      if (fF === `${NG}rxLimit_size`) {
        const [cF, , IF, KF] = FF.baf2RxStats, sF = KF > 0 && cF > 0 ? Math.ceil(IF / (cF / KF) - 1e-9) : KF, AF = FF.baf2RxDims.every((FF => FF >= CI("reactor").max));
        if (sF < KF) return sk(AF ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: sF,
          have: KF
        });
        if (AF) return sk("rxLimit_sizeMax", "info")
      }
      return null !== fF ? {
        key: fF,
        params: {},
        tone: "info"
      } : sk("rxSteady", "ok", {
        pct: FF.baf2RxTarget
      })
    }

    function uk(FF) {
      var cF;
      if (FF.melted) return sk("rxMeltedBody", "bad");
      if (-1 === FF.bad) return sk("rxFix_noRoom", "warn");
      if (FF.bad > 0) return sk(1 === FF.bad ? "rxBadOne" : "rxBad", "warn", {
        count: FF.bad
      });
      if (FF.left > 0) {
        const cF = 1 === FF.left ? "One" : "";
        return sk(FF.canFill ? `rxPlanLeft${cF}` : `rxPlanLeftNoFill${cF}`, "info", {
          count: FF.left
        })
      }
      if (0 === FF.rods) return sk("rxLimitNoRods", "warn");
      const IF = null !== (cF = FF.idle) && void 0 !== cF ? cF : 0;
      return IF > 0 ? sk(1 === IF ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: IF
      }) : sk("rxPlanReady", "ok")
    }

    function ik(FF) {
      return Math.floor(Math.max(0, FF[1] - 1) / 2)
    }

    function bk(FF) {
      if (FF >= Pi && FF < Ti) {
        const cF = FF - Pi;
        return {
          key: 0 === cF ? `${NG}rxWhy_rodAlone` : 1 === cF ? `${NG}rxWhy_rodOne` : `${NG}rxWhy_rod`,
          params: {
            count: String(cF),
            heat: String(ki * (1 + Qi * cF))
          }
        }
      }
      return FF === Ti ? {
        key: `${NG}rxWhy_channel`,
        params: {
          amount: String(zi)
        }
      } : FF === di ? {
        key: `${NG}rxWhy_deadChannel`,
        params: {}
      } : FF === Xi ? {
        key: `${NG}rxWhy_graphite`,
        params: {}
      } : {
        key: `${NG}rxWhy_core`,
        params: {}
      }
    }
    const rk = "buildAFactory2Game:";

    function Gk(FF, cF) {
      return 0 !== (FF.baf2RxFlags & cF)
    }

    function kk(FF) {
      let {
        status: cF,
        pending: IF,
        store: KF,
        explain: sF
      } = FF;
      const {
        t: AF
      } = (0, Gs.F)(), uF = Gk(cF, PF), iF = cF.baf2RxTarget, bF = cF.baf2RxThrottle, oF = function(FF) {
        return {
          press: () => {
            FF.throttlePress()
          },
          drag: cF => {
            FF.throttleDrag(cF)
          },
          release: () => {
            FF.throttleRelease()
          }
        }
      }(KF), rF = null === (GF = Fk(cF, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, GF - 10),
        red: GF
      };
      var GF;
      return (0, iA.jsxs)("div", {
        className: is()("Baf2RxThrottle", {
          Off: uF
        }),
        onClick: () => {
          uF && sF(`${rk}rxWhy_startFirst`)
        },
        children: [(0, iA.jsx)("span", {
          className: "HideNarrow",
          children: AF(`${rk}rxThrottle`)
        }), (0, iA.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, iA.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: iF,
            disabled: uF,
            style: uF ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": AF(`${rk}rxThrottle`),
            onPointerDown: () => {
              oF.press();
              const FF = () => {
                window.removeEventListener("pointerup", FF), window.removeEventListener("pointercancel", FF), oF.release()
              };
              window.addEventListener("pointerup", FF), window.addEventListener("pointercancel", FF)
            },
            onKeyUp: oF.release,
            onChange: FF => {
              oF.drag(Number(FF.target.value))
            }
          }), (0, iA.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${rF.amber}%, #ffb020 ${rF.amber}% ${rF.red}%, #ff3b30 ${rF.red}%)`
            },
            "aria-hidden": "true"
          }), (0, iA.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${bF}% + ${8*(1-bF/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, iA.jsxs)("b", {
          children: [`${iF}%`, (0, iA.jsx)("i", {
            className: is()("Baf2RxPendingDot", {
              On: IF
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Qk(FF) {
      let {
        status: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)(), KF = Fk(cF, cF.baf2RxTarget), sF = WG(cF).HQ, AF = IF("cryo" === sF ? `${rk}rxRateCryo` : `${rk}rxRateWater`, {
        rate: nG(KF.coolPerS)
      }), uF = IF(`${rk}rxChain`, {
        pct: String(cF.baf2RxTarget),
        out: bb(KF.out),
        heat: String(Math.round(KF.settle)),
        coolant: AF
      }), iF = null !== KF.coolantSecs ? KF.coolantSecs >= 1 ? IF("cryo" === sF ? `${rk}rxThrottleCryoOut` : `${rk}rxThrottleWaterOut`, {
        time: AA(IF, KF.coolantSecs)
      }) : IF("cryo" === sF ? `${rk}rxThrottleCryoDry` : `${rk}rxThrottleWaterDry`) : null;
      return (0, iA.jsxs)("p", {
        className: "Baf2RxChain",
        children: [uF, null !== iF ? (0, iA.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", iF]
        }) : (0, iA.jsxs)("span", {
          children: [" \xb7 ", IF(`${rk}rxChainPellets`, {
            amount: ob(KF.pelletsPerMin)
          })]
        })]
      })
    }

    function Yk(FF) {
      let {
        view: cF,
        store: IF,
        explain: sF,
        explainOnce: AF
      } = FF;
      const {
        t: uF
      } = (0, Gs.F)(), {
        status: iF
      } = cF, [bF, oF] = (0, KF.useState)(!1), rF = Gk(iF, PF), kF = Gk(iF, TF), QF = !Gk(iF, yF), YF = iF.baf2RxHeat > 100;
      return (0, iA.jsxs)(iA.Fragment, {
        children: [(0, iA.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, iA.jsx)(kk, {
            status: iF,
            pending: cF.throttlePending,
            store: IF,
            explain: sF
          }), (0, iA.jsx)(jG, {
            on: kF,
            label: kF ? uF(`${rk}rxOdLeft`, {
              time: AA(uF, iF.baf2RxOdLeft)
            }) : uF(`${rk}rxOverdrive`),
            locked: QF,
            pending: 0 !== (cF.pendingFlags & TF),
            toggle: () => {
              QF ? sF(`${rk}rxOverdriveTier`, {
                amount: String(GF(13))
              }) : kF ? IF.setFlag(TF, !1) : cF.odConfirmed ? IF.setFlag(TF, !0) : oF(!0)
            }
          }), rF || cF.startGuard ? (0, iA.jsx)(su.p, {
            disabled: cF.busy.has("start") || cF.startGuard,
            onClick: () => {
              IF.tap("start", (() => {
                IF.setFlag(PF, !1)
              }))
            },
            children: uF(cF.startGuard ? `${rk}rxStarting` : `${rk}rxStart`)
          }) : (0, iA.jsx)("span", {
            className: is()("Baf2RxScram", {
              Pulse: YF
            }),
            children: (0, iA.jsx)(su.J, {
              onClick: () => {
                IF.shutDown()
              },
              children: uF(`${rk}rxScram`)
            })
          })]
        }), (0, iA.jsx)(Qk, {
          status: iF
        }), bF && (0, iA.jsx)(OG, {
          id: "baf2RxOdTitle",
          title: `${rk}rxOdConfirmTitle`,
          body: `${rk}rxOdConfirmBody`,
          yes: `${rk}rxOdConfirm`,
          cancel: () => {
            oF(!1)
          },
          confirm: () => {
            oF(!1), IF.tap("odConfirm", (() => {
              IF.confirmOverdrive(), IF.setFlag(TF, !0)
            })), AF(`${rk}rxWhy_overdrive`)
          }
        })]
      })
    }

    function zk(FF) {
      let {
        view: cF,
        store: IF,
        keepSize: KF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)(), {
        status: AF
      } = cF;
      return (0, iA.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, iA.jsx)(ZG, {
          kind: "reactor",
          dims: cF.dims,
          cap: AF.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: FF => {
            IF.resize(FF)
          }
        }), KF ? (0, iA.jsx)(su.h, {
          onClick: KF,
          children: sF(`${rk}rxKeepSize`)
        }) : (0, iA.jsxs)(iA.Fragment, {
          children: [(0, iA.jsx)(jG, {
            on: cF.guide,
            label: sF(`${rk}rxGuide`),
            toggle: () => {
              IF.toggleGuide()
            }
          }), Gk(AF, HF) && (0, iA.jsx)(jG, {
            on: cF.starter,
            label: sF(`${rk}rxStarter`),
            toggle: () => {
              IF.toggleStarter()
            }
          }), (0, iA.jsx)(XG, {
            status: AF,
            store: IF,
            busy: cF.busy.has("fill")
          })]
        })]
      })
    }

    function Bk(FF) {
      let {
        need: cF,
        kind: IF = "reactor",
        explain: KF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)(), AF = cF.length <= 3, uF = cF.reduce(((FF, cF) => {
        let [, IF] = cF;
        return FF + IF
      }), 0);
      return (0, iA.jsxs)("div", {
        className: is()("Baf2RxParts", {
          Compact: !AF
        }),
        onClick: () => {
          KF("battery" === IF ? `${rk}batWhy_store` : `${rk}rxShellHint`)
        },
        children: [uF > 0 && (0, iA.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === uF ? sF(`${rk}rxBlocksOne`) : sF(`${rk}rxBlocks`, {
            blocks: String(uF)
          })
        }), 0 === cF.length ? (0, iA.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: sF("battery" === IF ? `${rk}batPartsDone` : `${rk}rxShellDone`)
        }) : Fb(cF).map((FF => {
          let [cF, IF, KF] = FF;
          const uF = function(FF) {
            const cF = Ab[FF];
            if (void 0 === cF) return null;
            const [IF, KF, sF] = Kb[cF].colour.map((FF => Math.round(255 * FF)));
            return `rgb(${IF}, ${KF}, ${sF})`
          }(cF);
          return (0, iA.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Os.e)(sF, cF),
            children: [(0, iA.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === uF ? {
                visibility: "hidden"
              } : {
                background: uF
              },
              title: sF(`${rk}rxShopGhost`)
            }), (0, iA.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, iA.jsx)(Qs.c, {
                itemName: cF,
                amount: 0
              })
            }), (0, iA.jsx)("span", {
              className: "Baf2RxChipName",
              children: AF ? `${IF} ${iF=(0,Os.e)(sF,cF),iF.replace(/^(Reactor|Battery) (?=\S)/,"")}` : IF
            }), KF >= IF ? (0, iA.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, iA.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: AF ? sF(`${rk}rxShopShort`, {
                count: String(IF - KF)
              }) : "\u2212" + (IF - KF)
            })]
          }, cF);
          var iF
        }))]
      })
    }
    const Jk = "buildAFactory2Game:";

    function Sk(FF) {
      var cF, IF, sF, AF, uF, iF, bF;
      let {
        store: oF,
        close: rF
      } = FF;
      const {
        t: GF
      } = (0, Gs.F)(), kF = Bu(), QF = UG(oF), {
        explained: YF,
        explain: zF
      } = xG("baf2RxExplained"), BF = (0, KF.useCallback)(((FF, cF) => {
        zF(GF(FF, cF))
      }), [zF, GF]), JF = null === QF || void 0 === QF ? void 0 : QF.status, SF = !0 === (null === JF || void 0 === JF ? void 0 : JF.baf2BatReadOnly), VF = FF => {
        JF && kF.send(aF, qF(JF.baf2BatAt, FF))
      }, [tF, RF, pF] = null !== (cF = null === QF || void 0 === QF ? void 0 : QF.dims) && void 0 !== cF ? cF : [0, 0, 0], fF = bb(null !== (IF = null === QF || void 0 === QF ? void 0 : QF.capacity) && void 0 !== IF ? IF : 0), MF = !0 === (null === JF || void 0 === JF ? void 0 : JF.baf2BatFormed), eF = null !== (sF = null === JF || void 0 === JF ? void 0 : JF.baf2BatStored) && void 0 !== sF ? sF : 0, DF = Math.max(1, null !== (AF = null === JF || void 0 === JF ? void 0 : JF.baf2BatIslandCap) && void 0 !== AF ? AF : 1), LF = Math.min(100, 100 * eF / DF), CF = null === JF || void 0 === JF ? void 0 : JF.baf2BatNetPerS, xF = function(FF, cF, IF) {
        return IF > 0 && cF >= IF ? "full" : void 0 !== FF && FF >= .05 ? "charging" : void 0 !== FF && FF <= -.05 && cF > 0 ? "draining" : "steady"
      }(CF, eF, null !== (uF = null === JF || void 0 === JF ? void 0 : JF.baf2BatIslandCap) && void 0 !== uF ? uF : 0), PF = null !== (iF = null === JF || void 0 === JF ? void 0 : JF.baf2BatMadePerS) && void 0 !== iF ? iF : 0, TF = null !== (bF = null === JF || void 0 === JF ? void 0 : JF.baf2BatUsedPerS) && void 0 !== bF ? bF : 0;
      let dF, XF = {},
        yF = "info";
      if (JF)
        if (MF) "charging" === xF ? (dF = `${Jk}batLine_charging`, XF = {
          time: AA(GF, (DF - eF) / Math.max(.05, null !== CF && void 0 !== CF ? CF : 0))
        }, yF = "ok") : "draining" === xF ? (dF = `${Jk}batLine_draining`, XF = {
          time: AA(GF, eF / Math.max(.05, -(null !== CF && void 0 !== CF ? CF : 0)))
        }, yF = "warn") : dF = "full" === xF ? `${Jk}batLine_full` : eF <= 0 && TF > 0 ? `${Jk}batLine_empty` : `${Jk}batLine_steady`;
        else {
          var lF;
          const FF = uk({
            left: JF.baf2BatNeed.reduce(((FF, cF) => {
              let [, IF] = cF;
              return FF + IF
            }), 0),
            bad: JF.baf2BatBad,
            rods: 1,
            canFill: !0 === JF.baf2BatCanFill,
            melted: !1
          });
          dF = FF.key, XF = {
            count: String(null !== (lF = FF.params.count) && void 0 !== lF ? lF : 0)
          }, yF = FF.tone
        }
      else dF = `${Jk}batLine_steady`;
      const HF = Math.max(PF, TF, 1);
      return (0, iA.jsx)(Ku.c, {
        close: rF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, iA.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, iA.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, iA.jsx)(Qs.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, iA.jsxs)("div", {
                children: [(0, iA.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: GF(`${Jk}batTitle`)
                }), JF && (0, iA.jsxs)("p", {
                  className: is()("Baf2RxSubtitle", {
                    good: MF && "charging" === xF,
                    warn: MF && "draining" === xF
                  }),
                  children: [tF, "\xd7", RF, "\xd7", pF, " \xb7 ", GF(MF ? `${Jk}batState_${xF}` : `${Jk}rxSubPlanShort`)]
                })]
              })]
            }), (0, iA.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [JF && !SF && (0, iA.jsx)(hG, {
                kind: "battery",
                cap: MF ? fF : void 0,
                busy: null === QF || void 0 === QF ? void 0 : QF.busy.has("apart"),
                apart: () => {
                  oF.tap("apart", (() => {
                    VF("apart")
                  }))
                }
              }), (0, iA.jsx)(su.j, {
                onClick: rF
              })]
            })]
          }), QF && JF && (0, iA.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, iA.jsxs)("div", {
              className: is()("Baf2RxFlow Baf2BatFlow", {
                Plan: !MF
              }),
              children: [(0, iA.jsx)(DG, {
                kind: "Power",
                label: GF(`${Jk}batMade`),
                number: MF ? `\u26a1 ${bb(PF)}/s` : "\u2014",
                note: GF(`${Jk}batMadeNote`),
                share: MF ? PF / HF : void 0,
                onExplain: () => {
                  BF(`${Jk}batWhy_made`)
                }
              }), (0, iA.jsx)(LG, {
                kind: "Power",
                step: MF ? Ik(PF, HF) : 0,
                planned: !MF
              }), (0, iA.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  BF(`${Jk}batWhy_store`)
                },
                children: [(0, iA.jsx)(CG, {
                  max: 100,
                  bands: [{
                    upTo: MF ? LF : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, iA.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, iA.jsx)("b", {
                    className: "Baf2BatStored",
                    children: MF ? GF(`${Jk}batStoredOf`, {
                      amount: bb(eF),
                      cap: bb(JF.baf2BatIslandCap)
                    }) : GF(`${Jk}batWillHold`, {
                      cap: fF
                    })
                  }), (0, iA.jsx)("span", {
                    children: GF(`${Jk}batAdds`, {
                      cap: fF
                    })
                  }), MF && (0, iA.jsx)("small", {
                    children: GF(`${Jk}batBreakNote`, {
                      cap: fF
                    })
                  })]
                })]
              }), (0, iA.jsx)(LG, {
                kind: "Power",
                step: MF ? Ik(TF, HF) : 0,
                planned: !MF
              }), (0, iA.jsx)(DG, {
                kind: "Power",
                label: GF(`${Jk}batUsed`),
                number: MF ? `\u26a1 ${bb(TF)}/s` : "\u2014",
                note: GF(`${Jk}batUsedNote`),
                share: MF ? TF / HF : void 0,
                onExplain: () => {
                  BF(`${Jk}batWhy_used`)
                }
              })]
            }), (0, iA.jsx)(aG, {
              text: GF(dF, XF),
              tone: yF,
              explained: YF
            }), SF ? (0, iA.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: GF(`${Jk}rxNotYours`)
            }) : !MF && (0, iA.jsxs)(iA.Fragment, {
              children: [(0, iA.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, iA.jsx)(ZG, {
                  kind: "battery",
                  dims: QF.dims,
                  cap: JF.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: FF => {
                    oF.resize(FF)
                  }
                }), (0, iA.jsx)(jG, {
                  on: QF.guide,
                  label: GF(`${Jk}rxGuide`),
                  toggle: () => {
                    oF.toggleGuide()
                  }
                }), JF.baf2BatCanFill && (0, iA.jsx)(su.m, {
                  disabled: !cb("battery", JF.baf2BatNeed) || QF.busy.has("fill"),
                  onClick: () => {
                    oF.tap("fill", (() => {
                      VF("fill")
                    }))
                  },
                  children: GF(`${Jk}rxFill`)
                })]
              }), (0, iA.jsx)(Bk, {
                need: JF.baf2BatNeed,
                kind: "battery",
                explain: BF
              })]
            })]
          })]
        })
      })
    }
    const Vk = "buildAFactory2Game:",
      tk = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Rk(FF, cF) {
      return FF === qi ? null : cF ? "#4a4440" : FF < Ti ? tk[FF - Pi] : FF === Ti ? "#3fd0f0" : FF === di ? "#2c3e4c" : "#55585e"
    }

    function pk(FF) {
      let {
        inner: cF,
        looks: IF,
        layer: KF,
        setLayer: sF,
        glow: AF,
        melted: uF,
        explain: iF
      } = FF;
      const {
        t: bF
      } = (0, Gs.F)(), [oF, rF, GF] = cF, kF = Math.max(0, Math.min(rF - 1, KF)), QF = [];
      for (let zF = 0; zF < GF; zF++)
        for (let FF = 0; FF < oF; FF++) {
          var YF;
          const cF = null !== (YF = IF[(kF * GF + zF) * oF + FF]) && void 0 !== YF ? YF : qi,
            KF = Rk(cF, uF),
            sF = cF >= Pi && cF < Ti;
          QF.push(null === KF ? (0, iA.jsx)("circle", {
            cx: FF + .5,
            cy: zF + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${FF},${zF}`) : (0, iA.jsx)("rect", {
            x: FF + .06,
            y: zF + .06,
            width: .88,
            height: .88,
            fill: KF,
            opacity: sF && !uF ? .5 + .5 * AF : 1,
            onClick: FF => {
              FF.stopPropagation();
              const IF = bk(cF);
              iF(IF.key, IF.params)
            }
          }, `${FF},${zF}`))
        }
      return (0, iA.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, iA.jsx)("svg", {
          className: is()("Baf2RxMapGrid", {
            Melted: uF
          }),
          viewBox: `0 0 ${Math.max(1,oF)} ${Math.max(1,GF)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": bF(`${Vk}rxWhy_core`),
          onClick: () => {
            iF(`${Vk}rxWhy_core`, {})
          },
          children: QF
        }), rF > 1 && (0, iA.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, iA.jsx)("button", {
            type: "button",
            "aria-label": bF(`${Vk}rxLayerDown`),
            disabled: kF <= 0,
            onClick: () => {
              sF(kF - 1)
            },
            children: "\u25bc"
          }), (0, iA.jsxs)("span", {
            children: [(0, iA.jsx)("span", {
              className: "HideNarrow",
              children: bF(`${Vk}rxLayer`, {
                n: String(kF + 1),
                of: String(rF)
              })
            }), (0, iA.jsx)("span", {
              className: "ShowNarrow",
              children: bF(`${Vk}rxLayerShort`, {
                n: String(kF + 1),
                of: String(rF)
              })
            })]
          }), (0, iA.jsx)("button", {
            type: "button",
            "aria-label": bF(`${Vk}rxLayerUp`),
            disabled: kF >= rF - 1,
            onClick: () => {
              sF(kF + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const fk = "buildAFactory2Game:",
      Mk = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Ri,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: wi,
        kind: "red"
      }],
      ek = [50, Ri, 100];

    function Dk(FF) {
      let {
        stats: cF,
        t: IF,
        explain: KF
      } = FF;
      const sF = li(cF),
        AF = Math.max(1, cF.fuelHeat, cF.cooling, cF.size),
        uF = [
          ["fuel", `${fk}rxBarRods`, cF.fuelHeat],
          ["cooling", `${fk}rxBarCooling`, cF.cooling],
          ["size", `${fk}rxBarSize`, cF.size]
        ];
      return (0, iA.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          KF(`${fk}rxWhy_bars`)
        },
        children: [(0, iA.jsx)("span", {
          className: "Baf2RxMostLine",
          children: IF(`${fk}rxMost`, {
            amount: bb(Math.min(cF.fuelHeat, cF.cooling, cF.size))
          })
        }), (0, iA.jsx)("span", {
          className: "Baf2RxMostBars",
          children: uF.map((FF => {
            let [cF, KF, uF] = FF;
            return (0, iA.jsxs)("span", {
              className: is()("Baf2RxMostBar", cF, {
                Low: cF === sF
              }),
              children: [(0, iA.jsx)("small", {
                children: IF(KF)
              }), (0, iA.jsx)("i", {
                children: (0, iA.jsx)("b", {
                  style: {
                    width: 100 * uF / AF + "%"
                  }
                })
              })]
            }, cF)
          }))
        })]
      })
    }

    function Lk(FF) {
      var cF;
      let {
        view: IF,
        heat: sF,
        settle: AF,
        settleLine: uF,
        settleBad: iF,
        explain: bF
      } = FF;
      const {
        t: oF
      } = (0, Gs.F)(), {
        status: rF
      } = IF, GF = rF.baf2RxAt.join(","), [kF, QF] = (0, KF.useState)((() => ik(IF.inner)));
      (0, KF.useEffect)((() => {
        QF(ik(IF.inner))
      }), [GF, IF.inner[1]]);
      const YF = null !== (cF = IF.plan) && void 0 !== cF ? cF : gi(rF),
        zF = IF.plan ? IF.plan.powerPerUnit : rF.baf2RxStats[8],
        BF = null === sF ? null : "alarm" === (JF = Ni(rF)) ? "red" : "hot" === JF ? "hot" : "warm" === JF ? "warm" : "cold";
      var JF;
      const SF = !rF.baf2RxFormed && function(FF, cF) {
          return 0 !== (FF.baf2RxFlags & cF)
        }(rF, dF),
        VF = rF.baf2RxDamage,
        tF = rF.baf2RxDamageTrend;
      return (0, iA.jsxs)("div", {
        className: is()("Baf2RxCore", null !== BF && void 0 !== BF ? BF : "plan"),
        children: [(0, iA.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, iA.jsx)(pk, {
            inner: IF.inner,
            looks: IF.looks,
            layer: kF,
            setLayer: QF,
            glow: rF.baf2RxFormed ? rF.baf2RxThrottle / 100 : 1,
            melted: SF,
            explain: bF
          }), (0, iA.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              bF(`${fk}rxWhy_heat`)
            },
            children: [null !== sF ? (0, iA.jsxs)(iA.Fragment, {
              children: [(0, iA.jsx)("b", {
                children: oF(`${fk}rxHeatPct`, {
                  pct: String(sF)
                })
              }), (0, iA.jsx)("span", {
                className: is()("Baf2RxBand", BF),
                children: oF(`${fk}rxBand_${BF}`)
              })]
            }) : (0, iA.jsx)("b", {
              children: oF(`${fk}rxHeat`)
            }), null !== uF && (0, iA.jsx)("span", {
              className: is()("Baf2RxSettle", {
                Bad: iF
              }),
              children: uF
            }), VF >= 1 && (0, iA.jsxs)("span", {
              className: is()("Baf2RxDamage", tF),
              children: [oF(`${fk}rxDamageLine`, {
                pct: String(VF)
              }), " \xb7 ", oF(`${fk}rxDamage_${tF}`), (0, iA.jsx)("i", {
                children: (0, iA.jsx)("b", {
                  style: {
                    width: `${Math.min(100,VF)}%`
                  }
                })
              })]
            })]
          }), (0, iA.jsx)(CG, {
            max: wi,
            bands: Mk,
            ticks: ek,
            now: sF,
            settle: AF,
            settleTone: iF ? "bad" : null,
            onExplain: () => {
              bF(`${fk}rxWhy_heat`)
            }
          })]
        }), (0, iA.jsx)(Dk, {
          stats: YF,
          t: oF,
          explain: bF
        }), zF > 0 && (0, iA.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            bF(`${fk}rxWhy_perPellet`)
          },
          children: oF(`${fk}rxPerPellet`, {
            amount: bb(zF)
          })
        })]
      })
    }

    function Ck(FF, cF) {
      var IF;
      if (!FF.baf2RxStore) return {
        note: cF(`${fk}rxUpTo`, {
          amount: bb(FF.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [KF, sF] = FF.baf2RxStore, AF = sF > 0 ? KF / sF : 0, uF = String(Math.floor(100 * AF)), iF = null !== (IF = FF.baf2RxStoreNetPerS) && void 0 !== IF ? IF : 0, bF = function(FF) {
        var cF, IF;
        const [KF, sF] = null !== (cF = FF.baf2RxStore) && void 0 !== cF ? cF : [0, 0], AF = null !== (IF = FF.baf2RxStoreNetPerS) && void 0 !== IF ? IF : 0;
        return sF > 0 && KF >= sF - 1 ? "running" === FF.baf2RxState ? `${NG}rxStoreFull` : `${NG}rxStoreFullOnly` : AF > .05 ? `${NG}rxStoreLine` : AF < -.05 ? "running" === FF.baf2RxState ? `${NG}rxStoreUsesMore` : `${NG}rxStoreDraining` : `${NG}rxStorePct`
      }(FF);
      return {
        note: cF(bF, bF === `${fk}rxStoreLine` ? {
          pct: uF,
          time: AA(cF, (sF - KF) / iF)
        } : {
          pct: uF
        }),
        share: AF
      }
    }

    function xk(FF) {
      let {
        view: cF,
        explain: IF,
        preview: KF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)(), {
        status: AF
      } = cF, uF = Li(xi(...cF.dims)), iF = ck(AF), bF = Math.min(Math.round(AF.baf2RxFuel), uF.fuel), oF = "running" === AF.baf2RxState, rF = oF ? Ik(AF.baf2RxOut, AF.baf2RxMaxNow) : 0, GF = function(FF, cF, IF) {
        const KF = WG(FF),
          sF = "cryo" === KF.HQ,
          AF = IF ? IF.coolantSecs : KF.pct >= 100 && FF.baf2RxOut >= 1 ? Fk(FF, FF.baf2RxThrottle).coolantSecs : null;
        let uF, iF = !1;
        if (KF.pct < 100) {
          const IF = 1 === KF.makersShort,
            AF = !sF && FF.baf2RxCryoOpen ? "OrCryo" : "";
          uF = KF.makersShort > 0 ? cF(sF ? `${fk}rxCryoAddMixer${IF?"":"s"}` : `${fk}rxWaterAddCondenser${IF?"":"s"}${AF}`, {
            count: String(KF.makersShort)
          }) : cF(`${fk}rxWaterNeeds`, {
            rate: nG(KF.needPerS)
          })
        } else if (null !== AF) uF = cF(`${fk}rxWaterRunsOut`, {
          time: AA(cF, AF)
        });
        else if (KF.waterBeside > 0) uF = cF(`${fk}rxCryoPlusWater`, {
          rate: nG(KF.waterBeside)
        });
        else {
          const FF = function(FF) {
            return FF.inPerS <= 0 ? "rxWaterNoSupply" : FF.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(KF);
          iF = "rxWaterNoSupply" === FF, uF = cF(`${fk}${FF}`, {
            amount: bb(KF.stored)
          })
        }
        return {
          kind: sF ? "Cryo" : "Water",
          label: cF(sF ? `${fk}rxCryo` : `${fk}rxWater`),
          number: `${nG(KF.usePerS)}/s`,
          preview: IF ? `${nG(IF.coolPerS)}/s` : null,
          note: uF,
          tone: "noWater" === FF.baf2RxState ? "danger" : iF ? "warn" : (bF = KF.pct, oF = AF, bF < 100 ? "danger" : null === oF ? null : oF < 300 ? "danger" : "warn"),
          share: KF.pct / 100,
          why: sF ? `${fk}rxWhy_cryo` : `${fk}rxWhy_water`,
          short: KF.pct < 100
        };
        var bF, oF
      }(AF, sF, KF), kF = Ib(AF, uF.waste, iF), QF = Ck(AF, sF), YF = Fk(AF, AF.baf2RxTarget), zF = oF && Math.abs(YF.settle - AF.baf2RxHeat) >= 3, BF = KF ? KF.pelletsPerMin / 60 : null;
      return (0, iA.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, iA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, iA.jsx)(DG, {
            kind: "Fuel",
            label: sF(`${fk}rxFuel`),
            number: String(bF),
            preview: null !== BF && BF > 0 && AF.baf2RxFuel > 0 ? AA(sF, AF.baf2RxFuel / BF) : null,
            note: AF.baf2RxFuel <= 0 ? sF(`${fk}rxFuelEmpty`) : iF > 0 ? sF(`${fk}rxFuelLeft`, {
              time: AA(sF, AF.baf2RxFuel / iF)
            }) : sF(1 === bF ? `${fk}rxFuelPellet` : `${fk}rxFuelPellets`),
            tone: "noFuel" === AF.baf2RxState ? "danger" : AF.baf2RxFuel < 2 ? "warn" : null,
            share: AF.baf2RxFuel / uF.fuel,
            onExplain: () => {
              IF(`${fk}rxWhy_fuel`)
            }
          }), (0, iA.jsx)(DG, {
            kind: GF.kind,
            label: GF.label,
            number: GF.number,
            preview: GF.preview,
            note: GF.note,
            tone: GF.tone,
            share: GF.share,
            onExplain: () => {
              IF(GF.why)
            }
          })]
        }), (0, iA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, iA.jsx)(LG, {
            kind: "Fuel",
            step: rF,
            short: "noFuel" === AF.baf2RxState
          }), (0, iA.jsx)(LG, {
            kind: GF.kind,
            step: rF,
            short: GF.short || "noWater" === AF.baf2RxState
          })]
        }), (0, iA.jsx)(Lk, {
          view: cF,
          heat: AF.baf2RxHeat,
          settle: Math.min(wi, YF.settle),
          settleLine: zF ? sF(`${fk}rxHeatSettles`, {
            pct: String(Math.round(YF.settle)),
            time: AA(sF, YF.settleS)
          }) : null,
          settleBad: YF.settle > 100,
          explain: IF
        }), (0, iA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, iA.jsx)(LG, {
            kind: "Power",
            step: rF
          }), (0, iA.jsx)(LG, {
            kind: "Waste",
            step: oF && AF.baf2RxFuel - AF.baf2RxPu > 0 ? rF : 0,
            short: kF.full
          })]
        }), (0, iA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, iA.jsx)(DG, {
            kind: "Power",
            label: sF(`${fk}rxPowerOut`),
            number: `\u26a1 ${bb(AF.baf2RxOut)}/s`,
            preview: KF ? bb(KF.out) : null,
            note: QF.note,
            share: QF.share,
            onExplain: () => {
              IF(`${fk}rxWhy_power`)
            }
          }), (0, iA.jsx)(DG, {
            kind: "Waste",
            label: sF(`${fk}rxWaste`),
            number: `${Math.floor(AF.baf2RxWaste)}/${uF.waste}`,
            note: kF.full ? sF(`${fk}rxWasteFull`) : null !== kF.fullInS ? sF(`${fk}rxWasteFullIn`, {
              time: AA(sF, kF.fullInS)
            }) : sF(`${fk}rxWasteSpent`),
            tone: "wasteFull" === AF.baf2RxState ? "danger" : kF.full ? "warn" : null,
            share: AF.baf2RxWaste / uF.waste,
            onExplain: () => {
              IF(`${fk}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function ak(FF) {
      let {
        view: cF,
        explain: IF
      } = FF;
      const {
        t: KF
      } = (0, Gs.F)(), sF = cF.plan;
      if (!sF) return null;
      const AF = sF.fuelHeat <= 0 ? null : sF.cooling > 0 ? Math.min(wi, 100 * sF.fuelHeat / sF.cooling) : wi,
        uF = KF(`${fk}rxPlanAtFull`);
      return (0, iA.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, iA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, iA.jsx)(DG, {
            kind: "Fuel",
            label: KF(`${fk}rxFuel`),
            number: KF(`${fk}rxPlanPerMin`, {
              amount: ob(sF.pelletsPerMin)
            }),
            note: KF(`${fk}rxPlanPellets`),
            onExplain: () => {
              IF(`${fk}rxWhy_fuel`)
            }
          }), (0, iA.jsx)(DG, {
            kind: "Water",
            label: KF(`${fk}rxWater`),
            number: `${nG(sF.waterPerS)}/s`,
            note: cF.status.baf2RxCryoOpen && sF.waterPerS > 0 ? KF(`${fk}rxPlanOrCryo`, {
              rate: nG(ni(sF, Ac.d) * Ac.j)
            }) : uF,
            onExplain: () => {
              IF(`${fk}rxWhy_water`)
            }
          })]
        }), (0, iA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, iA.jsx)(LG, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, iA.jsx)(LG, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, iA.jsx)(Lk, {
          view: cF,
          heat: null,
          settle: AF,
          settleLine: null === AF ? null : KF(`${fk}rxPlanHeat`, {
            pct: String(Math.round(AF))
          }),
          settleBad: null !== AF && AF > 100,
          explain: IF
        }), (0, iA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, iA.jsx)(LG, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, iA.jsx)(LG, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, iA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, iA.jsx)(DG, {
            kind: "Power",
            label: KF(`${fk}rxPowerOut`),
            number: `\u26a1 ${bb(sF.max)}/s`,
            note: uF,
            onExplain: () => {
              IF(`${fk}rxWhy_power`)
            }
          }), (0, iA.jsx)(DG, {
            kind: "Waste",
            label: KF(`${fk}rxWaste`),
            number: KF(`${fk}rxPlanPerMin`, {
              amount: ob(sF.pelletsPerMin)
            }),
            note: KF(`${fk}rxWasteSpent`),
            onExplain: () => {
              IF(`${fk}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const qk = "buildAFactory2Game:";

    function Pk(FF, cF) {
      return 0 !== (FF.baf2RxFlags & cF)
    }

    function Tk(FF) {
      var cF, IF;
      let {
        store: sF,
        close: AF
      } = FF;
      const {
        t: uF
      } = (0, Gs.F)(), iF = UG(sF), {
        explained: bF,
        hinting: oF,
        explain: rF,
        explainOnce: GF
      } = xG("baf2RxExplained"), kF = (0, KF.useCallback)(((FF, cF) => {
        rF(uF(FF, cF))
      }), [rF, uF]), QF = (0, KF.useCallback)(((FF, cF) => {
        GF(FF, uF(FF, cF))
      }), [GF, uF]), [YF, zF] = (0, KF.useState)(!1), [BF, JF] = (0, KF.useState)(!1), SF = null === iF || void 0 === iF ? void 0 : iF.status, VF = null === SF || void 0 === SF ? void 0 : SF.baf2RxAt.join(","), tF = !0 === (null === SF || void 0 === SF ? void 0 : SF.baf2RxFormed);
      (0, KF.useEffect)((() => {
        JF(!1), zF(!1)
      }), [VF, tF]), (0, KF.useEffect)((() => () => {
        sF.closed()
      }), [sF]);
      const RF = void 0 !== SF && Pk(SF, lF),
        pF = SF ? tF ? Ni(SF) : null !== iF && void 0 !== iF && iF.plan ? function(FF, cF) {
          if (FF <= 0) return "off";
          if (cF <= 0) return "alarm";
          const IF = 100 * FF / cF;
          return IF < 50 ? "calm" : IF < Hi ? "warm" : IF <= 100 ? "hot" : "alarm"
        }(iF.plan.fuelHeat, iF.plan.cooling) : "off" : "off",
        fF = SF ? Ei(SF) : null,
        MF = iF ? tF ? Ak(iF.status) : function(FF) {
          var cF, IF;
          const {
            status: KF
          } = FF;
          return uk({
            left: KF.baf2RxNeed.reduce(((FF, cF) => {
              let [, IF] = cF;
              return FF + IF
            }), 0),
            bad: KF.baf2RxBad,
            rods: null !== (cF = null === (IF = FF.plan) || void 0 === IF ? void 0 : IF.rods) && void 0 !== cF ? cF : 0,
            canFill: Pk(KF, XF),
            melted: Pk(KF, dF),
            idle: FF.looks.reduce(((FF, cF) => FF + (cF === di ? 1 : 0)), 0)
          })
        }(iF) : null,
        eF = oF && null !== MF && ("ok" === MF.tone || "info" === MF.tone),
        DF = SF ? function(FF) {
          const cF = 0 !== (FF.baf2RxFlags & PF),
            IF = FF.baf2RxHeat < Mi;
          return 0 !== (FF.baf2RxFlags & dF) || IF && (cF || !FF.baf2RxFormed) ? null : FF.baf2RxFormed && !cF ? {
            key: `${ji}rxApartScram`,
            params: {}
          } : {
            key: `${ji}rxApartCooling`,
            params: {
              pct: String(Mi)
            }
          }
        }(SF) : null,
        [LF, CF, xF] = null !== (cF = null === iF || void 0 === iF ? void 0 : iF.dims) && void 0 !== cF ? cF : [0, 0, 0],
        aF = `${LF}\xd7${CF}\xd7${xF}`;
      return (0, iA.jsx)(Ku.c, {
        close: AF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, iA.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, iA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, iA.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, iA.jsx)(mG, {
                mood: pF
              }), (0, iA.jsxs)("div", {
                children: [(0, iA.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: uF(`${qk}rxTitle`)
                }), iF && (0, iA.jsxs)("p", {
                  className: is()("Baf2RxSubtitle", tF && (null === fF || void 0 === fF ? void 0 : fF.tone)),
                  children: [tF && !RF ? (0, iA.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": uF(`${qk}rxChangeSize`),
                    onClick: () => {
                      if (!SF) return;
                      const FF = Pk(SF, PF);
                      var cF;
                      (cF = {
                        scram: FF,
                        heat: SF.baf2RxHeat
                      }).scram && cF.heat < Mi ? zF(!0) : kF(FF ? `${qk}rxResizeCooling` : `${qk}rxResizeHot`, {
                        pct: String(Mi)
                      })
                    },
                    children: [aF, " \u270e"]
                  }) : aF, " \xb7 ", uF(tF ? null !== (IF = null === fF || void 0 === fF ? void 0 : fF.label) && void 0 !== IF ? IF : `${qk}rxState_running` : `${qk}rxSubPlanShort`)]
                })]
              })]
            }), (0, iA.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [iF && !RF && (0, iA.jsx)(hG, {
                kind: "reactor",
                busy: iF.busy.has("apart"),
                whyNot: DF ? () => {
                  kF(DF.key, DF.params)
                } : null,
                apart: () => {
                  sF.tap("apart", (() => {
                    sF.send("apart")
                  }))
                }
              }), (0, iA.jsx)(su.j, {
                onClick: AF
              })]
            })]
          }), iF && MF && (0, iA.jsxs)("div", {
            className: "Baf2RxBody",
            children: [tF ? (0, iA.jsx)(xk, {
              view: iF,
              explain: kF,
              preview: vG(iF.status)
            }) : (0, iA.jsx)(ak, {
              view: iF,
              explain: kF
            }), (0, iA.jsx)(aG, {
              text: eF ? `${Kk(uF,MF)} ${uF(`${qk}rxTapHint`)}` : Kk(uF, MF),
              tone: MF.tone,
              explained: bF
            }), RF ? (0, iA.jsxs)(iA.Fragment, {
              children: [(0, iA.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: uF(`${qk}rxNotYours`)
              }), (0, iA.jsx)(yG, {
                status: iF.status,
                store: sF,
                readOnly: !0
              })]
            }) : tF && !BF ? (0, iA.jsxs)(iA.Fragment, {
              children: [(0, iA.jsx)(Yk, {
                view: iF,
                store: sF,
                explain: kF,
                explainOnce: QF
              }), void 0 !== iF.status.baf2RxLayout && TG(iF.status) && (0, iA.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, iA.jsx)(yG, {
                  status: iF.status,
                  store: sF,
                  readOnly: !1,
                  bare: !0
                }), (0, iA.jsx)(XG, {
                  status: iF.status,
                  store: sF,
                  busy: iF.busy.has("fill")
                })]
              })]
            }) : (0, iA.jsxs)(iA.Fragment, {
              children: [(0, iA.jsx)(zk, {
                view: iF,
                store: sF,
                keepSize: tF ? () => {
                  JF(!1)
                } : void 0
              }), vi(iF.dims, iF.status.baf2RxDims) && (0, iA.jsx)(Bk, {
                need: iF.status.baf2RxNeed,
                explain: kF
              }), (0, iA.jsx)(yG, {
                status: iF.status,
                store: sF,
                readOnly: !1
              })]
            }), YF && (0, iA.jsx)(OG, {
              id: "baf2ResizeTitle",
              title: `${qk}rxResizeConfirmTitle`,
              body: `${qk}rxResizeConfirmBody`,
              yes: `${qk}rxChangeSize`,
              cancel: () => {
                zF(!1)
              },
              confirm: () => {
                zF(!1), JF(!0)
              }
            })]
          })]
        })
      })
    }
    class dk {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(FF) {
        this.view = FF;
        for (const cF of this.listeners) cF()
      }
      get() {
        return this.view
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function Xk(FF) {
      let {
        requests: cF,
        store: IF,
        power: sF,
        water: AF,
        reactor: uF,
        battery: iF,
        collider: bF,
        terminal: oF,
        quests: rF,
        tutorial: GF,
        close: kF,
        leave: QF,
        askIslands: YF,
        showCore: zF,
        openSocial: BF
      } = FF;
      const {
        userContext: JF
      } = (0, ri.e)(), SF = oi.featureFlags.useSocialFeatures && JF.isLoggedIn(), [VF, tF] = (0, KF.useState)((() => IF.get()));
      (0, KF.useEffect)((() => IF.subscribe((() => {
        tF(IF.get())
      }))), [IF]);
      const RF = "islands" === (null === VF || void 0 === VF ? void 0 : VF.kind) ? VF.backToCore : void 0;
      return (0, iA.jsxs)(Zu, {
        requests: cF,
        children: ["core" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(jr, {
          view: VF.core,
          close: kF,
          askIslands: YF
        }), "dropMap" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(gr, {
          message: VF.dropMap,
          quests: rF,
          close: kF,
          leave: QF
        }), "islands" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(YG, {
          message: VF.islands,
          arrivedAtMs: VF.arrivedAtMs,
          close: RF ? () => {
            zF(RF)
          } : kF,
          leave: QF,
          openSocial: SF ? BF : null
        }), "quests" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(Gr, {
          store: rF,
          tutorial: GF,
          close: kF
        }), "transfer" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(ao, {
          message: VF.transfer,
          arrivedAtMs: VF.arrivedAtMs,
          close: kF,
          leave: QF
        }), "power" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(ku, {
          store: sF,
          close: kF
        }), "water" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(nu, {
          store: AF,
          close: kF
        }), "reactor" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(Tk, {
          store: uF,
          close: kF
        }), "battery" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(Sk, {
          store: iF,
          close: kF
        }), "collider" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(jb, {
          store: bF,
          close: kF
        }), "terminal" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (0, iA.jsx)(eG, {
          store: oF,
          close: kF,
          send: FF => {
            cF.send(uc, FF)
          }
        })]
      })
    }
    var yk = IF(41517);

    function lk(FF, cF) {
      return FF.distSq - cF.distSq
    }
    class Hk {
      constructor() {
        this.list = [], this.pool = []
      }
      add(FF, cF, IF, KF) {
        let sF = this.pool[this.list.length];
        sF || (sF = {
          x: 0,
          y: 0,
          distSq: 0,
          element: cF,
          liftRem: IF,
          dot: KF
        }, this.pool.push(sF)), sF.x = FF.x, sF.y = FF.y, sF.distSq = FF.distSq, sF.element = cF, sF.liftRem = IF, sF.dot = KF, this.list.push(sF)
      }
    }
    class Ok {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = FF, this.sizes = new WeakMap, this.observer = new ResizeObserver((FF => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const cF of FF) {
            const FF = cF.borderBoxSize[0];
            "dot" !== cF.target.dataset.crowded && 0 !== FF.inlineSize && 0 !== FF.blockSize && this.sizes.set(cF.target, {
              width: FF.inlineSize,
              height: FF.blockSize
            })
          }
        })), this.remPx = 16, this.SG = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.GV = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.GV)
      }
      observe(FF) {
        this.observer.observe(FF)
      }
      unobserve(FF) {
        this.observer.unobserve(FF)
      }
      run(FF) {
        const cF = FF.list;
        cF.sort(lk);
        const IF = this.pxPerVw,
          KF = this.pxPerVh;
        this.SG.length = 0, this.hud && this.SG.push(...this.hud.boxes(performance.now()));
        for (const AF of cF) {
          var sF;
          const FF = this.sizes.get(AF.element);
          let cF = "no";
          if (FF && FF.width > 0) {
            const sF = AF.x * IF,
              uF = AF.y * KF - AF.liftRem * this.remPx;
            this.fit(sF, uF, FF.width, FF.height) || (cF = AF.dot && this.fit(sF, uF, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (sF = AF.element.dataset.crowded) && void 0 !== sF ? sF : "no") !== cF && ("no" === cF ? delete AF.element.dataset.crowded : AF.element.dataset.crowded = cF), "hidden" !== cF && (0, yk.d)(AF.element, AF.x, AF.y)
        }
        cF.length = 0
      }
      fit(FF, cF, IF, KF) {
        const sF = FF - IF / 2,
          AF = FF + IF / 2,
          uF = cF - KF,
          iF = this.SG;
        for (let bF = 0; bF < iF.length; bF += 4)
          if (sF < iF[bF + 1] - 2 && AF > iF[bF] + 2 && uF < iF[bF + 3] - 2 && cF > iF[bF + 2] + 2) return !1;
        return iF.push(sF, AF, uF, cF), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.GV)
      }
    }
    const Uk = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class hk {
      constructor() {
        this.cards = Uk.map((FF => document.getElementsByClassName(FF))), this.watched = Uk.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(FF) {
        FF - this.refreshedAt > 1e3 && (this.refreshedAt = FF, this.stale = !0);
        for (let IF = 0; IF < this.cards.length; IF++) {
          var cF;
          const FF = null !== (cF = this.cards[IF][0]) && void 0 !== cF ? cF : null;
          FF !== this.watched[IF] && this.watch(IF, FF)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let FF = 0; FF < this.watched.length; FF++) this.watch(FF, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const FF = this.list;
        FF.length = 0;
        for (const cF of this.watched) {
          if (!cF || cF.closest(".NoRoom")) continue;
          const IF = cF.getBoundingClientRect();
          let KF = IF.top,
            sF = IF.bottom;
          if (cF === this.watched[0] && this.hud) {
            const FF = this.hud.getBoundingClientRect();
            KF = Math.max(KF, FF.top), sF = Math.min(sF, FF.bottom)
          }
          IF.width > 0 && sF > KF && FF.push(IF.left, IF.right, KF, sF)
        }
      }
      watch(FF, cF) {
        const IF = this.watched[FF];
        var KF, sF;
        (IF && this.sizes.unobserve(IF), this.watched[FF] = cF, this.stale = !0, cF && this.sizes.observe(cF), 0 === FF) && (null === (KF = this.hud) || void 0 === KF || KF.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (sF = null === cF || void 0 === cF ? void 0 : cF.closest(".Baf2QuestHud")) && void 0 !== sF ? sF : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var mk = IF(41520);
    class nk {
      constructor(FF) {
        this.onElement = FF, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(FF) {
        const cF = [];
        for (let IF = 0; IF + 4 < FF.length; IF += 5) {
          const KF = [FF[IF], FF[IF + 1], FF[IF + 2]];
          cF.push({
            key: KF.join(","),
            pos: KF,
            status: nK[FF[IF + 3]],
            kind: Jc[FF[IF + 4]]
          })
        }
        this.markers = cF, this.keys = new Set(cF.map((FF => {
          let {
            key: cF
          } = FF;
          return cF
        }))), this.notify()
      }
      covers(FF) {
        return this.keys.has(FF)
      }
      get() {
        return this.markers
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      bind(FF) {
        let cF = this.refs.get(FF);
        return cF || (cF = cF => {
          const IF = this.elements.get(FF);
          var KF, sF;
          IF && (null === (KF = this.onElement) || void 0 === KF || KF.call(this, IF, !1));
          cF ? (this.elements.set(FF, cF), null === (sF = this.onElement) || void 0 === sF || sF.call(this, cF, !0)) : (this.elements.delete(FF), this.refs.delete(FF))
        }, this.refs.set(FF, cF)), cF
      }
      onAfterRender(FF, cF, IF) {
        for (const KF of this.markers) {
          const sF = this.elements.get(KF.key);
          if (!sF) continue;
          const AF = (0, mk.b)(sF, FF, cF, KF.pos, 1.05, 24);
          AF && IF.add(AF, sF, .45, !0)
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    }
    const Zk = {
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
    const jk = (0, KF.memo)((function(FF) {
        let {
          status: cF,
          kind: IF,
          bindRef: KF
        } = FF;
        const {
          t: sF
        } = (0, Gs.F)(), AF = function(FF, cF) {
          var IF;
          if ("noFuel" === FF) {
            var KF, sF;
            const FF = null === (KF = fc[cF]) || void 0 === KF || null === (sF = KF.fuels) || void 0 === sF ? void 0 : sF.find((FF => jc.includes(FF)));
            return null !== FF && void 0 !== FF ? FF : Zk.noFuel
          }
          return void 0 !== (null === (IF = fc[cF]) || void 0 === IF ? void 0 : IF.cryoMade) ? "noOutlet" === FF ? "Fluid Pipe" : "noInput" === FF ? "Biomass" : Zk[FF] : Zk[FF]
        }(cF, IF);
        return (0, iA.jsxs)("div", {
          className: is()("Baf2StallMarker", cF),
          ref: KF,
          hidden: !0,
          children: [AF && (0, iA.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, iA.jsx)(Qs.c, {
              itemName: AF,
              amount: 0
            })
          }), (0, iA.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === cF ? "?" : "!"
          }), (0, iA.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: sF(`buildAFactory2Game:stallTag_${cF}`)
          })]
        })
      })),
      Nk = (0, KF.memo)((function(FF) {
        let {
          controller: cF
        } = FF;
        const [IF, sF] = (0, KF.useState)((() => cF.get()));
        return (0, KF.useEffect)((() => (sF(cF.get()), cF.subscribe((() => {
          sF(cF.get())
        })))), [cF]), (0, iA.jsx)("div", {
          className: "Baf2StallMarkers",
          children: IF.map((FF => (0, iA.jsx)(jk, {
            status: FF.status,
            kind: FF.kind,
            bindRef: cF.bind(FF.key)
          }, FF.key)))
        })
      })),
      wk = AI.n + 150;
    class Ek {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(FF, cF) {
        const IF = cF - FF;
        null === this.offset || IF < this.offset ? this.offset = IF : this.offset = Math.min(IF, this.offset + .02 * (cF - this.sampledAt)), this.sampledAt = cF
      }
      toLocal(FF) {
        var cF;
        return FF + (null !== (cF = this.offset) && void 0 !== cF ? cF : 0) + wk
      }
    }
    var gk = IF(41523);
    const Wk = 15 * Math.PI / 180,
      vk = Math.SQRT2,
      FQ = [4, 2];

    function cQ(FF, cF) {
      const IF = [1 / 0, 1 / 0, 1 / 0],
        KF = [-1 / 0, -1 / 0, -1 / 0];
      for (const bF of FF)
        for (let FF = 0; FF < 3; FF++) IF[FF] = Math.min(IF[FF], bF[FF]), KF[FF] = Math.max(KF[FF], bF[FF]);
      const sF = (IF[0] + KF[0]) / 2,
        AF = (IF[1] + KF[1]) / 2,
        uF = (IF[2] + KF[2]) / 2;
      let iF = 0;
      for (const bF of FF) iF = Math.max(iF, Math.hypot(bF[0] - sF, bF[1] - AF, bF[2] - uF));
      return {
        x: sF,
        y: AF,
        z: uF,
        r: iF + cF
      }
    }

    function IQ(FF, cF, IF) {
      const KF = cF.x - FF.x,
        sF = cF.y - FF.y,
        AF = cF.z - FF.z,
        uF = Math.sqrt(KF * KF + sF * sF + AF * AF);
      if (uF <= cF.r + 8) return 1;
      const iF = cF.r / uF,
        bF = Math.sqrt(1 - iF * iF),
        oF = bF < -FF.cosHalf,
        rF = (KF * FF.dx + sF * FF.dy + AF * FF.dz) / uF;
      if (!oF && rF < FF.cosHalf * bF - FF.sinHalf * iF) return 0;
      const GF = IF * vk * FF.frameMs * FF.pxPerBlock / (uF - cF.r);
      for (let kF = 0; kF < FQ.length; kF++)
        if (GF * FQ[kF] <= 1) return FQ[kF];
      return 1
    }

    function KQ(FF, cF) {
      return {
        name: FF,
        at: cF,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const sQ = [0, 0, 0];

    function AQ(FF, cF, IF) {
      let [, KF, sF, AF, uF, iF] = cF;
      const bF = AI.i * (null !== uF && void 0 !== uF ? uF : 1),
        oF = [];
      for (let QF = 0; QF < KF.length; QF += 3) oF.push([KF[QF] + .5, KF[QF + 1] + .65, KF[QF + 2] + .5]);
      const rF = [];
      for (let QF = 0; QF < oF.length - 1; QF++) {
        const [FF, cF] = [oF[QF], oF[QF + 1]];
        rF.push([(FF[0] + cF[0]) / 2, (FF[1] + cF[1]) / 2, (FF[2] + cF[2]) / 2])
      }
      const GF = oF.slice(1, -1),
        kF = new Uint8Array(GF.length);
      for (const QF of null !== iF && void 0 !== iF ? iF : []) kF[QF >> 1] |= 1 & QF ? 2 : 1;
      return {
        island: FF,
        length: GF.length,
        loop: AF,
        cellsPerMs: bF,
        edges: rF,
        pB: GF,
        bounds: cQ([...rF, ...GF], .3),
        changed: !0,
        culled: !1,
        hide: kF,
        items: sF.map((FF => {
          let [cF, KF] = FF;
          return KQ(cF, (0, AI.E)(cF, KF, IF, bF).at)
        }))
      }
    }

    function uQ(FF, cF) {
      const {
        items: IF
      } = FF;
      if (0 === IF.length) return;
      const KF = FF.length / FF.cellsPerMs,
        sF = Math.floor((cF - IF[0].at) / KF) - 1;
      if (sF > 0)
        for (const AF of IF) AF.at += sF * KF
    }

    function iQ(FF, cF) {
      const IF = Math.min(Math.floor(cF), FF.length - 1),
        KF = FF.hide[IF];
      return 0 !== KF && 0 !== (KF & (cF - IF < .5 ? 1 : 2))
    }

    function bQ(FF, cF) {
      const IF = Math.min(Math.floor(cF), FF.length - 1),
        KF = cF - IF,
        sF = KF < .5,
        AF = sF ? FF.edges[IF] : FF.pB[IF],
        uF = sF ? FF.pB[IF] : FF.edges[IF + 1],
        iF = sF ? 2 * KF : 2 * KF - 1;
      sQ[0] = AF[0] + (uF[0] - AF[0]) * iF, sQ[1] = AF[1] + (uF[1] - AF[1]) * iF, sQ[2] = AF[2] + (uF[2] - AF[2]) * iF
    }
    const oQ = Math.PI / 4;
    class rQ {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Ek, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.GV = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(FF) {
        const cF = performance.now();
        this.clock.sample(FF.baf2BeltLinesAt, cF), this.queue(FF.baf2BeltLinesAt, FF, 0, null, null, 0), this.applyDue(cF)
      }
      onMoves(FF) {
        const cF = performance.now(),
          IF = FF.baf2BeltMovesAt;
        this.clock.sample(IF, cF);
        for (const [KF, sF, AF, uF] of FF.baf2BeltMoveList) null === sF ? this.queue(IF - AF, null, KF, null, null, null !== uF && void 0 !== uF ? uF : 0) : this.queue(IF - AF, null, KF, sF, null !== uF && void 0 !== uF ? uF : null, 0);
        this.applyDue(cF)
      }
      start(FF) {
        this.pool = new gk.c(FF, {
          scale: .3,
          yaw: oQ
        }, 64), this.GV(), window.addEventListener("resize", this.GV)
      }
      onAfterRender(FF) {
        const {
          pool: cF
        } = this;
        if (!cF) return;
        const IF = performance.now(),
          KF = IF - this.lastRenderAt;
        this.lastRenderAt = IF, KF < 100 && (this.frameMs += .1 * (KF - this.frameMs));
        const sF = IF + this.frameMs;
        this.applyDue(sF);
        const AF = FF.cameraPosition,
          uF = cF.follow(AF);
        this.setView(FF, AF);
        const iF = this.frame++;
        for (let bF = 0; bF < this.shown.length; bF++) {
          const FF = this.shown[bF],
            IF = IQ(this.view, FF.bounds, FF.cellsPerMs),
            KF = FF.culled && 0 !== IF;
          if (FF.culled = 0 === IF, !uF && !FF.changed && !KF && (0 === IF || (iF + bF) % IF !== 0)) continue;
          FF.changed = !1, FF.loop && (uQ(FF, sF), (0, AI.x)(FF.items, FF.length, sF, FF.cellsPerMs));
          let AF = FF.length;
          for (let iF = 0; iF < FF.items.length; iF++) {
            const IF = FF.items[iF],
              KF = (0, AI.G)(IF.at, AF, sF, FF.cellsPerMs);
            if (AF = KF - AI.r, iQ(FF, KF)) {
              null === IF.kind || IF.hidden || (IF.kind.hide(IF.slot), IF.hidden = !0);
              continue
            }
            let bF = IF.kind;
            if (null === bF) {
              if (bF = cF.kindOf(IF.name), null === bF) continue;
              IF.kind = bF, IF.slot = bF.take(), IF.hidden = !0, IF.drawn = NaN
            } else if (KF === IF.drawn && !IF.hidden && !uF) continue;
            bQ(FF, KF), bF.write(IF.slot, sQ[0], sQ[1], sQ[2]), IF.hidden = !1, IF.drawn = KF
          }
        }
        cF.commit()
      }
      dispose() {
        var FF;
        window.removeEventListener("resize", this.GV), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (FF = this.pool) || void 0 === FF || FF.dispose(), this.pool = null
      }
      setView(FF, cF) {
        const {
          cameraDir: IF,
          lastDir: KF
        } = this, sF = FF.cameraDirection;
        for (let rF = 0; rF < 3; rF++) KF[rF] = IF[rF], IF[rF] = sF[rF];
        const AF = IF[0] * KF[0] + IF[1] * KF[1] + IF[2] * KF[2],
          uF = Number.isNaN(AF) ? 0 : Math.acos(Math.min(1, Math.max(-1, AF))),
          {
            width: iF,
            height: bF
          } = this,
          oF = FF.tanHalfFovX;
        ! function(FF, cF, IF, KF, sF, AF, uF) {
          let iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          FF.x = cF[0], FF.y = cF[1], FF.z = cF[2], FF.dx = IF[0], FF.dy = IF[1], FF.dz = IF[2];
          const bF = Math.min(Math.PI, Math.atan(Math.sqrt(KF * KF + sF * sF)) + Wk + iF);
          FF.cosHalf = Math.cos(bF), FF.sinHalf = Math.sin(bF), FF.pxPerBlock = AF / (2 * sF), FF.frameMs = uF
        }(this.view, cF, IF, oF, oF * bF / iF, bF * window.devicePixelRatio, this.frameMs, uF)
      }
      queue(FF, cF, IF, KF, sF, AF) {
        const uF = Math.max(this.clock.toLocal(FF), this.lastPendingAt);
        this.lastPendingAt = uF, this.pending.push({
          at: uF,
          lines: cF,
          line: IF,
          name: KF,
          pos: sF,
          idx: AF
        })
      }
      applyDue(FF) {
        const {
          pending: cF
        } = this;
        for (; this.pendingHead < cF.length && cF[this.pendingHead].at <= FF;) {
          const FF = cF[this.pendingHead++];
          if (FF.lines) this.applyLines(FF.lines, FF.at), FF.lines = null;
          else {
            const cF = this.lines.get(FF.line);
            cF && this.applyMove(cF, FF, FF.at)
          }
        }
        this.pendingHead === cF.length ? (cF.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > cF.length && (cF.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(FF, cF) {
        this.clearIsland(FF.baf2BeltIsland);
        for (const IF of FF.baf2BeltLineList) this.lines.set(IF[0], AQ(FF.baf2BeltIsland, IF, cF));
        this.shown = [...this.lines.values()]
      }
      applyMove(FF, cF, IF) {
        let {
          name: KF,
          pos: sF,
          idx: AF
        } = cF;
        FF.changed = !0, FF.loop && (uQ(FF, IF), (0, AI.x)(FF.items, FF.length, IF, FF.cellsPerMs)), null !== KF && null !== sF ? (0, AI.B)(FF.items, FF.length, KQ(KF, IF), sF, IF, FF.cellsPerMs) : null !== KF ? FF.items.push(KQ(KF, IF)) : FF.items.length > AF && this.release((0, AI.K)(FF.items, FF.length, IF, FF.cellsPerMs, AF))
      }
      clearIsland(FF) {
        for (const [cF, IF] of this.lines)
          if (IF.island === FF) {
            for (const FF of IF.items) this.release(FF);
            this.lines.delete(cF)
          }
      }
      release(FF) {
        null !== FF.kind && (FF.kind.release(FF.slot), FF.kind = null, FF.slot = -1, FF.hidden = !0, FF.drawn = NaN)
      }
    }
    var GQ = IF(39651),
      kQ = IF(41530);

    function QQ(FF) {
      let {
        depth: cF,
        store: IF,
        t: sF
      } = FF;
      const AF = function(FF) {
        const [cF, IF] = (0, KF.useState)(FF.lastPlayerY());
        return (0, qo.e)(ps, IF), (0, KF.useEffect)((() => {
          IF(FF.lastPlayerY())
        }), [FF]), cF
      }(IF);
      if (null === AF) return null;
      const [uF, iF] = cF, bF = AF > uF ? uF : null !== iF && AF < iF ? iF : null, oF = {
        y: sA(AF),
        target: null === bF ? "" : sA(bF)
      };
      return (0, iA.jsx)("span", {
        className: is()("Baf2QuestDepth", {
          Reached: null === bF
        }),
        children: sF(`${yo}${null===bF?"questDepthReached":"questDepth"}`, oF)
      })
    }

    function YQ(FF) {
      let {
        also: cF,
        view: IF,
        t: KF
      } = FF;
      return (0, iA.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, iA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, iA.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, iA.jsx)("strong", {
            children: KF(`${yo}questAlsoDownHere`)
          }), (0, iA.jsx)("span", {
            className: "Baf2QuestChips",
            children: cF.map((FF => {
              let [cF, sF, AF, uF] = FF;
              return (0, iA.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": KF(`${yo}questAlsoItem`, {
                  item: Oo(KF, IF.itemNames[cF], cF),
                  have: String(sF),
                  need: String(AF)
                }),
                children: [(0, iA.jsx)(mo, {
                  item: cF
                }), (0, iA.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${sF}/${AF}`
                }), null !== uF && (0, iA.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: KF(`${yo}questAlsoDepth`, {
                    y: sA(uF)
                  })
                })]
              }, cF)
            }))
          })]
        })]
      })
    }
    var zQ = IF(5187);

    function BQ(FF) {
      let {
        expanded: cF,
        inventoryOpen: IF,
        children: sF
      } = FF;
      const AF = (0, KF.useRef)(null);
      return (0, KF.useEffect)((() => {
        const FF = AF.current,
          cF = null === FF || void 0 === FF ? void 0 : FF.closest(".RightElements"),
          KF = null === FF || void 0 === FF ? void 0 : FF.firstElementChild;
        if (!FF || !cF || !KF) return;
        return (0, kQ.c)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [cF, KF], (() => {
          const sF = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === sF.length) return;
          const AF = Math.max(...sF.map((FF => FF.getBoundingClientRect().bottom))),
            uF = cF.getBoundingClientRect(),
            iF = IF ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (iF) {
            const cF = parseFloat(getComputedStyle(KF).marginLeft) + parseFloat(getComputedStyle(KF).marginRight),
              IF = uF.right - iF.getBoundingClientRect().right - 8 - cF;
            FF.style.setProperty("--baf2-quest-room", `${IF}px`), FF.classList.toggle("NoRoom", IF < 150)
          } else FF.style.removeProperty("--baf2-quest-room"), FF.classList.remove("NoRoom");
          const bF = AF - uF.top + 8,
            oF = function(FF, cF, IF) {
              const KF = cF.getBoundingClientRect(),
                sF = FF.getBoundingClientRect(),
                AF = (0, zQ.g)(sF.left, sF.right, KF.top + IF);
              if (null !== AF && AF < KF.bottom) return AF - KF.top;
              return KF.height - (parseFloat(getComputedStyle(cF).paddingBottom) || 0)
            }(FF, cF, bF) - 8,
            rF = window.innerHeight / 2 - uF.top,
            {
              top: GF,
              maxHeight: kF
            } = function(FF, cF, IF, KF, sF) {
              const AF = Math.min(IF, Math.max(0, cF - FF)),
                uF = sF ? FF : Math.max(FF, Math.min(KF - AF / 2, cF - AF));
              return {
                top: uF,
                maxHeight: Math.max(0, cF - uF)
              }
            }(bF, oF, function(FF) {
              const cF = FF.firstElementChild,
                IF = cF ? cF.scrollHeight - cF.clientHeight : 0;
              return FF.getBoundingClientRect().height + Math.max(0, IF)
            }(KF), rF, (0, uA.e)());
          FF.style.top = `${GF}px`, FF.style.maxHeight = `${kF}px`
        }))
      }), [IF]), (0, iA.jsx)("div", {
        ref: AF,
        className: is()("Baf2QuestHud", {
          Expanded: cF
        }),
        children: sF
      })
    }

    function JQ(FF) {
      let {
        amount: cF,
        t: IF
      } = FF;
      return (0, iA.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, iA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, iA.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: IF(`${yo}questStepsDone`, {
            amount: String(cF)
          })
        })]
      })
    }

    function SQ(FF) {
      let {
        pulse: cF
      } = FF;
      return 0 === cF ? null : (0, iA.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, cF)
    }

    function VQ(FF) {
      var cF;
      let {
        store: IF
      } = FF;
      const sF = (0, qo.g)(Rs, IF.get()),
        [AF, uF] = (0, KF.useState)(!1),
        {
          t: iF
        } = (0, Gs.F)(),
        bF = (0, uA.f)(),
        {
          openInGameMenuName: oF,
          openEverythingMenuName: rF
        } = (0, ss.n)(["openInGameMenuName", "openEverythingMenuName"]),
        GF = "inventory" === oF && null === rF,
        kF = null !== oF && !GF || null !== rF;
      if (! function(FF) {
          return null !== FF.name || null !== FF.side
        }(sF) || kF || "off" === sF.tutorial) return null;
      const QF = Cs(sF.rows),
        YF = QF.filter((FF => FF.done)).length,
        zF = function(FF, cF) {
          const IF = qs(FF);
          let KF = 0;
          return FF.filter(((FF, sF) => !!FF.justFinished || !(FF.done || sF < IF || KF > cF) && (KF++, !0)))
        }(sF.rows, bF ? 0 : 2),
        BF = bF ? zF : function(FF, cF) {
          const IF = cF.filter((FF => !FF.justFinished));
          if (IF.length < 2) return [...cF];
          const KF = FF.indexOf(IF[0]),
            sF = FF.indexOf(IF[IF.length - 1]),
            AF = new Set(Cs(FF));
          return FF.filter(((FF, IF) => cF.includes(FF) || FF.done && AF.has(FF) && IF > KF && IF < sF))
        }(sF.rows, zF),
        JF = AF ? sF.rows : BF,
        SF = AF || bF ? [] : function(FF, cF) {
          const IF = new Array(cF.length + 1).fill(0),
            KF = new Set(Cs(FF));
          let sF = 0;
          for (const AF of FF) sF < cF.length && AF === cF[sF] ? sF++ : AF.done && KF.has(AF) && IF[sF]++;
          return IF
        }(sF.rows, BF),
        VF = AF || BF.length < sF.rows.length || null !== sF.reward,
        tF = Ls(sF),
        RF = tF ? iF(`${yo}questLineComplete`) : sF.tier ? jo(iF, sF.tier) : iF(`${yo}currentQuest`),
        pF = function(FF) {
          var cF, IF;
          if (Ls(FF)) return null;
          const KF = null === (cF = FF.chapters) || void 0 === cF ? void 0 : cF.find((cF => {
            let [IF] = cF;
            return IF === FF.tier
          }));
          if (!KF) return null;
          const sF = KF[1].filter((FF => !FF[4]));
          if (0 === sF.length) return null;
          const AF = null === (IF = FF.name) || void 0 === IF ? void 0 : IF[0],
            uF = FF => sF.findIndex((cF => cF[0] === AF && (!FF || !cF[3]))),
            iF = uF(!0),
            bF = iF >= 0 ? iF : uF(!1);
          if (bF >= 0) return [bF + 1, sF.length];
          const oF = sF.filter((FF => FF[3])).length;
          return [Math.min(oF + 1, sF.length), sF.length]
        }(sF);
      return (0, iA.jsx)(GQ.i, {
        placement: "topRight",
        children: (0, iA.jsx)(BQ, {
          expanded: AF,
          inventoryOpen: GF,
          children: (0, iA.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Ho,
            children: [null !== sF.name && (0, iA.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, iA.jsx)(SQ, {
                pulse: sF.pulse
              }), (0, iA.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, iA.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [RF, pF && (0, iA.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": iF(`${yo}questPlaceLabel`, {
                      n: String(pF[0]),
                      total: String(pF[1])
                    }),
                    children: iF(`${yo}questPlace`, {
                      n: String(pF[0]),
                      total: String(pF[1])
                    })
                  }), sF.tier && sF.core && !tF && (0, iA.jsx)(No, {
                    core: sF.core,
                    t: iF
                  })]
                })
              }), (0, iA.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: iF(`${yo}${sF.name[0]}`, Uo(sF.name[1]))
              }), (QF.length > 1 || VF) && (0, iA.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [QF.length > 1 && (0, iA.jsx)(wo, {
                  rows: QF,
                  t: iF
                }), VF && (0, iA.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": AF,
                  onClick: () => {
                    uF(!AF)
                  },
                  children: [(0, iA.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: iF(`${yo}questStepsToggle`, {
                      done: String(YF),
                      total: String(QF.length)
                    })
                  }), (0, iA.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: AF ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, iA.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [JF.map(((FF, cF) => {
                  var AF;
                  const uF = FF.current && sF.depth;
                  return (0, iA.jsxs)(KF.Fragment, {
                    children: [(null !== (AF = SF[cF]) && void 0 !== AF ? AF : 0) > 0 && (0, iA.jsx)(JQ, {
                      amount: SF[cF],
                      t: iF
                    }), (0, iA.jsx)(Eo, {
                      row: FF,
                      view: sF,
                      t: iF,
                      extra: uF && (0, iA.jsx)(QQ, {
                        depth: uF,
                        store: IF,
                        t: iF
                      })
                    })]
                  }, FF.id)
                })), (null !== (cF = SF[JF.length]) && void 0 !== cF ? cF : 0) > 0 && (0, iA.jsx)(JQ, {
                  amount: SF[JF.length],
                  t: iF
                }), sF.also.length > 0 && (0, iA.jsx)(YQ, {
                  also: sF.also,
                  view: sF,
                  t: iF
                })]
              }), AF && sF.reward && (0, iA.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [iF(`${yo}questReward`), (0, iA.jsx)(mo, {
                  item: sF.reward
                }), Oo(iF, sF.itemNames[sF.reward], sF.reward)]
              })]
            }), sF.side && (0, iA.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [es(sF, Date.now()) && (0, iA.jsx)(SQ, {
                pulse: sF.sideCameUpAt
              }), (0, iA.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: iF(`${yo}questSide`)
              }), (0, iA.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: iF(`${yo}${sF.side.name[0]}`, Uo(sF.side.name[1]))
              }), (0, iA.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, iA.jsx)(Eo, {
                  row: sF.side.row,
                  view: sF,
                  t: iF
                })
              })]
            })]
          })
        })
      })
    }
    const tQ = "baf2ToastView";
    class RQ {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = FF, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: FF,
          holdMs: cF
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const FF = this.dropCovered();
          FF && this.show(FF.message, FF.holdMs)
        }), 250));
        const IF = this.dropCovered();
        null !== IF && (IF.holdMs > 0 || "baf2ToastCelebrate" === IF.message.baf2ToastStyle) && "baf2ToastCelebrate" !== FF.baf2ToastStyle && this.show(IF.message, IF.holdMs);
        const KF = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== FF.baf2ToastStyle && KF > 0) return this.pending = {
          message: FF,
          holdMs: cF
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const FF = this.pending;
          this.pending = null, FF && this.present(FF.message, FF.holdMs)
        }), KF));
        this.present(FF, cF)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(FF, cF) {
        this.clearTimers(), this.pending = null;
        const IF = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: FF.baf2ToastText,
          style: FF.baf2ToastStyle,
          swapped: IF,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === FF.baf2ToastStyle ? 1500 : cF), this.YG();
        const KF = Math.min(8e3, Math.max(1e3, FF.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), KF)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.YG(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.YG()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const FF = this.covering;
        return this.covering = null, FF
      }
      YG() {
        Ss.k.YG(tQ, this.view, !0)
      }
    }
    var pQ = IF(103);
    const fQ = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function MQ(FF) {
      let {
        store: cF
      } = FF;
      const IF = (0, qo.g)(tQ, cF.get()),
        {
          openInGameMenuName: KF,
          openEverythingMenuName: sF
        } = (0, ss.n)(["openInGameMenuName", "openEverythingMenuName"]),
        AF = IF && (0, iA.jsxs)("div", {
          className: is()("Baf2Toast", fQ[IF.style], {
            Swapped: IF.swapped,
            Leaving: IF.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === IF.style && (0, iA.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, iA.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, iA.jsx)(Ys.d, {
              text: IF.text
            })
          })]
        }, IF.id);
      return null !== KF && null === sF ? (0, pQ.createPortal)((0, iA.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: AF
      }), document.body) : (0, iA.jsx)(GQ.i, {
        children: AF
      })
    }
    const eQ = "baf2AreaView";
    class DQ {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.nu = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.nu = null
      }
      arrive(FF, cF) {
        cF && function(FF) {
          return "home" === FF.baf2AreaPlace && void 0 !== FF.baf2AreaNameText
        }(FF) ? this.nu = FF : this.show(FF)
      }
      release() {
        const FF = this.nu;
        null !== FF && this.show(FF)
      }
      show(FF) {
        this.clearTimer(), this.nu = null;
        const cF = void 0 === FF.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: FF,
          ms: cF
        }, this.YG(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.YG()
        }), cF)
      }
      dispose() {
        this.clearTimer(), this.nu = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      YG() {
        Ss.k.YG(eQ, this.view, !0)
      }
    }

    function LQ(FF) {
      var cF;
      let {
        store: IF
      } = FF;
      const {
        t: KF
      } = (0, Gs.F)(), sF = (0, qo.g)(eQ, IF.get());
      if (!sF) return null;
      const {
        area: AF
      } = sF, uF = AF.baf2AreaResetMinutes;
      return (0, iA.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": AF.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${sF.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, iA.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), AF.baf2AreaHeading && (0, iA.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: KF(AF.baf2AreaHeading)
        }), (0, iA.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (cF = AF.baf2AreaNameText) && void 0 !== cF ? cF : KF(AF.baf2AreaName)
        }), AF.baf2AreaNote && (0, iA.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: KF(AF.baf2AreaNote)
        }), void 0 !== uF && (0, iA.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: KF("buildAFactory2Game:areaWildsReset", {
            time: AA(KF, 60 * uF)
          })
        })]
      }, sF.id)
    }
    const CQ = "baf2GearGauge";
    class xQ {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      vB(FF) {
        var cF;
        if (this.clearLinger(), null === FF.gearPowerKind) return void this.set(null);
        const IF = "jetpack" === FF.gearPowerKind && (KF = FF.gearChargeState, sF = FF.gearCharge, "flying" === KF || "charging" === KF || "outOfCharge" === KF || "ceiling" === KF || "offPlot" === KF || "noPower" === KF && sF <= 0);
        var KF, sF;
        const AF = !0 === (null === (cF = this.view) || void 0 === cF ? void 0 : cF.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          uF = IF || "jetpack" === FF.gearPowerKind && AF;
        this.set({
          gauge: FF,
          jetShown: uF
        }), uF && !IF && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(FF) {
        this.view = FF, Ss.k.YG(CQ, FF, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const aQ = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function qQ(FF) {
      let {
        store: cF
      } = FF;
      const IF = (0, qo.g)(CQ, cF.get());
      return IF ? "jetpack" === IF.gauge.gearPowerKind ? (0, iA.jsx)(PQ, {
        view: IF
      }) : (0, iA.jsx)(TQ, {
        gauge: IF.gauge
      }) : null
    }

    function PQ(FF) {
      let {
        view: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)(), {
        gauge: KF
      } = cF, sF = KF.gearChargeMax > 0 ? Math.max(0, Math.min(1, KF.gearCharge / KF.gearChargeMax)) : 0, AF = aQ[KF.gearChargeState], uF = AF ? IF(AF) : null;
      return (0, iA.jsxs)("div", {
        className: is()("Baf2JetArc", {
          Shown: cF.jetShown,
          Low: sF < .2,
          Warm: sF >= .2 && sF < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - sF)
        },
        "aria-hidden": !cF.jetShown,
        children: [(0, iA.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, iA.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: dQ,
            pathLength: 100
          }), (0, iA.jsx)("path", {
            className: "Baf2JetArcFill",
            d: dQ,
            pathLength: 100
          })]
        }), (0, iA.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * sF), "%"]
        }), uF && (0, iA.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: uF
        })]
      })
    }

    function TQ(FF) {
      let {
        gauge: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)(), KF = function(FF, cF) {
        switch (cF.gearPowerKind) {
          case "skyPack":
            return FF("buildAFactory2Game:gearSkyPack", {
              charge: cF.gearCharge,
              max: cF.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return FF("buildAFactory2Game:gearIslandDraw", {
              power: sc(cF.gearIslandPower),
              cost: sc(cF.gearCostPerUse)
            });
          case "barrier":
            return FF("buildAFactory2Game:gearBarrier", {
              shield: Math.round(cF.gearCharge),
              max: cF.gearChargeMax,
              power: sc(cF.gearIslandPower)
            });
          default:
            return null
        }
      }(IF, cF);
      return null === KF ? null : (0, iA.jsx)(GQ.i, {
        children: (0, iA.jsx)("div", {
          className: is()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === cF.gearChargeState || "outOfCharge" === cF.gearChargeState
          }),
          role: "status",
          children: KF
        })
      })
    }
    const dQ = (() => {
      const FF = FF => {
        const cF = FF * Math.PI / 180;
        return `${(40*Math.cos(cF)).toFixed(2)} ${(40*Math.sin(cF)).toFixed(2)}`
      };
      return `M ${FF(160)} A 40 40 0 1 1 ${FF(380)}`
    })();
    class XQ {
      constructor(FF) {
        this.onElement = FF, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      vB(FF) {
        let cF = FF.baf2LabelsReset || FF.baf2LabelsIsland !== this.island;
        cF && (this.labels.clear(), this.island = FF.baf2LabelsIsland);
        for (const [IF, KF, sF, AF, uF] of FF.baf2LabelsList) {
          const FF = `${IF},${KF},${sF}`,
            iF = this.labels.get(FF);
          null === AF ? cF = this.labels.delete(FF) || cF : iF && iF.item === AF && (iF.count === uF || iF.count >= 0 && uF >= 0) ? iF.count !== uF && (iF.count = uF, this.writeCount(FF, uF)) : (this.labels.set(FF, {
            key: FF,
            pos: [IF, KF, sF],
            item: AF,
            count: uF
          }), this.writeCount(FF, uF), cF = !0)
        }
        if (this.changes++, cF) {
          this.snapshot = [...this.labels.values()];
          for (const FF of this.listeners) FF()
        }
      }
      bindCount(FF) {
        const cF = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${FF}`;
        let IF = this.countRefs.get(cF);
        return IF || (IF = IF => {
          var KF, sF;
          IF ? (this.countElements.set(cF, IF), this.writeCount(FF, null !== (KF = null === (sF = this.labels.get(FF)) || void 0 === sF ? void 0 : sF.count) && void 0 !== KF ? KF : -1)) : (this.countElements.delete(cF), this.countRefs.delete(cF))
        }, this.countRefs.set(cF, IF)), IF
      }
      setCountWords(FF) {
        this.countWords = FF;
        for (const [cF, IF] of this.labels) this.writePart(`words|${cF}`, FF(IF.count), IF.count)
      }
      writeCount(FF, cF) {
        this.writePart(`bare|${FF}`, KA(cF), cF), this.countElements.has(`words|${FF}`) && this.writePart(`words|${FF}`, this.countWords(cF), cF)
      }
      writePart(FF, cF, IF) {
        const KF = this.countElements.get(FF);
        if (!KF || IF < 0) return;
        const sF = KF.firstChild;
        sF && 3 === sF.nodeType && !sF.nextSibling ? sF.nodeValue !== cF && (sF.nodeValue = cF) : KF.textContent !== cF && (KF.textContent = cF)
      }
      list() {
        return this.snapshot
      }
      at(FF) {
        return this.labels.get(`${FF[0]},${FF[1]},${FF[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      bind(FF) {
        let cF = this.refs.get(FF);
        return cF || (cF = cF => {
          const IF = this.elements.get(FF);
          var KF, sF;
          IF && (null === (KF = this.onElement) || void 0 === KF || KF.call(this, IF, !1));
          cF ? (this.elements.set(FF, cF), null === (sF = this.onElement) || void 0 === sF || sF.call(this, cF, !0)) : (this.elements.delete(FF), this.refs.delete(FF))
        }, this.refs.set(FF, cF)), cF
      }
      onAfterRender(FF, cF, IF, KF) {
        for (const sF of this.snapshot) {
          const AF = this.elements.get(sF.key);
          if (!AF) continue;
          if (KF(sF.key)) {
            (0, yk.e)(AF, !0);
            continue
          }
          const uF = (0, mk.b)(AF, FF, cF, sF.pos, 1.1, 24);
          uF && IF.add(uF, AF, 0, !1)
        }
      }
    }
    const yQ = (0, KF.memo)((function(FF) {
        let {
          item: cF
        } = FF;
        return (0, iA.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, iA.jsx)(Qs.c, {
            itemName: cF,
            amount: 0
          })
        })
      })),
      lQ = (0, KF.memo)((function(FF) {
        let {
          label: cF,
          bindRef: IF,
          countRef: KF,
          wordsRef: sF
        } = FF;
        return (0, iA.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: IF,
          hidden: !0,
          children: [(0, iA.jsx)(yQ, {
            item: cF.item
          }), cF.count >= 0 && (0, iA.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, iA.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: sF
            }), (0, iA.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: KF
            })]
          })]
        })
      })),
      HQ = (0, KF.memo)((function(FF) {
        let {
          store: cF
        } = FF;
        const {
          t: IF
        } = (0, Gs.F)(), [sF, AF] = (0, KF.useState)((() => cF.list()));
        return (0, KF.useEffect)((() => (AF(cF.list()), cF.subscribe((() => {
          AF(cF.list())
        })))), [cF]), (0, KF.useEffect)((() => {
          cF.setCountWords((FF => IF("buildAFactory2Game:labelSiloCount", {
            count: KA(FF)
          })))
        }), [cF, IF]), (0, iA.jsx)("div", {
          className: "Baf2IslandLabels",
          children: sF.map((FF => -2 === FF.count ? null : (0, iA.jsx)(lQ, {
            label: FF,
            bindRef: cF.bind(FF.key),
            countRef: cF.bindCount(FF.key),
            wordsRef: cF.bindCount(FF.key, "words")
          }, FF.key)))
        })
      })),
      OQ = {
        read: () => !0,
        write: () => {}
      };

    function UQ(FF) {
      return `${FF[0]},${FF[1]},${FF[2]}`
    }

    function hQ(FF) {
      let [cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF] = FF;
      const QF = void 0 === GF || void 0 === kF ? function(FF) {
        return [Math.floor((FF - 1) / 2), 0]
      }(AF) : [GF, kF];
      return {
        kind: 0 === bF ? "reactor" : "battery",
        box: qI([cF, IF, KF], sF, AF, uF, iF, QF),
        formed: 1 === oF,
        level: rF
      }
    }
    class mQ {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OQ;
        this.guideSetting = FF, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = FF.read()
      }
      vB(FF) {
        var cF;
        const IF = new Map;
        for (const KF of FF.baf2RxPlanList) {
          const FF = hQ(KF);
          IF.set(UQ(FF.box.ctrl), FF)
        }
        this.plans = IF, this.layouts = new Map((null !== (cF = FF.baf2RxLayouts) && void 0 !== cF ? cF : []).map((FF => {
          let [cF, IF, KF, sF] = FF;
          return [UQ([cF, IF, KF]), sF]
        }))), this.predicted.clear(), FF.baf2RxFormedAt && (this.formed = {
          ctrl: FF.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const KF of [...this.startersOff]) {
          const FF = IF.get(KF);
          FF && !FF.formed || this.startersOff.delete(KF)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((FF => this.planByKey(FF)))
      }
      planAt(FF) {
        return this.planByKey(UQ(FF))
      }
      predictSize(FF, cF) {
        this.predicted.set(UQ(FF), cF), this.changed()
      }
      unpredict(FF) {
        this.predicted.delete(UQ(FF)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(FF) {
        var cF;
        const IF = UQ(FF);
        return this.predicted.has(IF) ? null : null !== (cF = this.layouts.get(IF)) && void 0 !== cF ? cF : null
      }
      showsStarter(FF) {
        return !this.startersOff.has(UQ(FF))
      }
      setStarter(FF, cF) {
        const IF = UQ(FF);
        cF ? this.startersOff.delete(IF) : this.startersOff.add(IF), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(FF) {
        this.guide = FF, this.guideSetting.write(FF), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(FF) {
        const cF = this.plans.get(FF);
        if (!cF) return null;
        const IF = this.predicted.get(FF);
        return IF ? {
          ...cF,
          box: TI(cF.box, cF.kind, IF[0], IF[1], IF[2])
        } : cF
      }
      changed() {
        this.version++;
        for (const FF of this.listeners) FF()
      }
    }
    var nQ = IF(879),
      ZQ = IF(41536);

    function jQ(FF, cF) {
      const IF = FF.w - 2,
        KF = FF.d - 2;
      return 1 === function(FF, cF, IF, KF) {
        const [sF, AF, uF] = FF;
        if (Number(sF <= 2) + Number(AF <= 2) + Number(uF <= 2) >= 2) return function(FF, cF, IF) {
          return (FF + cF + IF) % 2 === 0 ? 1 : 3
        }(cF, IF, KF);
        const [iF, bF] = sF >= AF && sF >= uF ? [IF, KF] : AF >= uF ? [cF, KF] : [cF, IF];
        return iF % 2 === 0 && bF % 2 === 0 ? 1 : 3
      }([IF, FF.h - 2, KF], cF % IF, Math.floor(cF / (IF * KF)), Math.floor(cF / IF) % KF) ? "rod" : "channel"
    }

    function NQ(FF, cF, IF) {
      if ("reactor" !== FF.kind || FF.formed || !cF) return !1;
      const KF = yI(FF.box);
      for (let sF = 0; sF < KF; sF++) {
        const FF = IF(sF);
        if (null !== FF && VI(FF)) return !1
      }
      return !0
    }

    function wQ(FF, cF, IF, KF, sF) {
      var AF;
      let uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const iF = mI(FF.box, cF),
        bF = NI(FF.kind, iF, IF);
      if ("wrong" === bF || "blocked" === bF) return "wrong";
      if (!sF) return null;
      if ("inside" === iF && "reactor" === FF.kind && "Air" === tI(IF)) {
        if (null !== uF) {
          var oF;
          const IF = qG[PG(uF, nI(FF.box, cF))];
          return IF && null !== (oF = sb(IF)) && void 0 !== oF ? oF : null
        }
        if (KF) return jQ(FF.box, nI(FF.box, cF))
      }
      if ("missing" !== bF) return null;
      const rF = wI(FF.kind, iF);
      return null === rF ? null : null !== (AF = sb(rF)) && void 0 !== AF ? AF : null
    }
    const EQ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function gQ(FF, cF, IF) {
      const KF = IF => {
        const KF = cF(UI(FF.box, IF));
        return null !== KF && function(FF, cF) {
          return "reactor" !== FF.kind || cF !== HI(FF.box) && "inside" !== mI(FF.box, cF)
        }(FF, IF) && "ok" !== NI(FF.kind, mI(FF.box, IF), KF)
      };
      if (IF) {
        const AF = hI(FF.box, [Math.floor(IF[0]), Math.floor(IF[1]), Math.floor(IF[2])]);
        if (AF >= 0 && (KF(AF) || (sF = AF, "reactor" === FF.kind && "inside" === mI(FF.box, sF) && "Air" === cF(UI(FF.box, sF))))) return AF
      }
      var sF;
      const AF = yI(FF.box);
      for (let uF = 0; uF < AF; uF++)
        if (KF(uF)) return uF;
      return -1
    }

    function WQ(FF, cF) {
      return Math.floor(cF / (FF.w * FF.d))
    }

    function vQ(FF, cF, IF) {
      return IF >= 0 && WQ(FF, cF) > WQ(FF, IF)
    }

    function FY(FF, cF) {
      return cF >= 0 && FF.h >= 3 && WQ(FF, cF) === FF.h - 1
    }

    function cY(FF) {
      const cF = tI(FF);
      return cF === bI || "Collider" === cF || "Laser" === cF || cF.startsWith("_Collider ")
    }

    function IY(FF, cF, IF, KF) {
      if (KF(FF)) return null;
      if (!EQ.every((cF => {
          let [KF, sF, AF] = cF;
          const uF = IF([FF[0] + KF, FF[1] + sF, FF[2] + AF]);
          return null !== uF && !LI("reactor", uF) && "reactor" !== RI(uF)
        }))) return null;
      const sF = CI("reactor").min,
        AF = qI([FF[0], FF[1], FF[2]], function(FF, cF) {
          const IF = cF[0] - (FF[0] + .5),
            KF = cF[2] - (FF[2] + .5);
          return Math.abs(IF) >= Math.abs(KF) ? IF >= 0 ? 2 : 4 : KF >= 0 ? 1 : 3
        }(FF, cF), sF, sF, sF, PI("reactor", sF)),
        uF = HI(AF);
      let iF = !0;
      for (let bF = 0; bF < yI(AF) && iF; bF++) {
        if (bF === uF) continue;
        const FF = UI(AF, bF),
          cF = IF(FF);
        iF = !KF(FF) && (null === cF || !cY(cF))
      }
      return {
        box: AF,
        fits: iF
      }
    }
    const KY = Kb,
      sY = "baf2Goal",
      AY = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      uY = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      iY = .4;

    function bY(FF, cF) {
      let [IF, KF, sF] = FF;
      const AF = (0, ZQ.n)([IF - .02, KF - .02, sF - .02], [IF + 1.02, KF + 1.02, sF + 1.02], .07);
      return cF && (AF.push([
        [IF + .5, KF + 1 + .7, sF + .5],
        [.08, 1.4, .08]
      ]), AF.push([
        [IF + .5, KF + 1 + 1.4 + .2, sF + .5],
        [iY, iY, iY]
      ])), AF
    }

    function oY(FF, cF) {
      let [IF, KF, sF] = cF;
      return FF.isBlockInLoadedChunk(IF, KF, sF) ? FF.blockIdToBlockName(FF.getBlockId(IF, KF, sF)) : null
    }
    let rY = null;
    const GY = new Set;
    let kY = null;

    function QY(FF) {
      rY = FF;
      for (const cF of GY) cF(FF)
    }
    class YY {
      constructor(FF) {
        var cF;
        this.plans = FF, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (cF = FF => {
          var cF, IF;
          this.setGoal(null !== (cF = null === FF || void 0 === FF ? void 0 : FF.goal) && void 0 !== cF ? cF : null, null !== (IF = null === FF || void 0 === FF ? void 0 : FF.startsBattery) && void 0 !== IF && IF)
        }, kY ??= [Ss.k.subscribe("setDirectionArrow", (FF => {
          let {
            id: cF,
            position: IF,
            text: KF
          } = FF;
          cF === sY && QY({
            goal: [Math.floor(IF[0]), Math.floor(IF[1]), Math.floor(IF[2])],
            startsBattery: JSON.stringify(null !== KF && void 0 !== KF ? KF : null).includes("arrowStartBattery")
          })
        })), Ss.k.subscribe("clearDirectionArrow", (FF => {
          let {
            id: cF
          } = FF;
          null !== cF && cF !== sY || QY(null)
        }))], GY.add(cF), cF(rY), () => {
          GY.delete(cF)
        })
      }
      onAfterRender(FF, cF) {
        const IF = performance.now();
        if (this.cues.length > 0) {
          const cF = .55 + .45 * Math.sin(IF / 1100 * Math.PI * 2);
          for (const IF of this.cues) FF.setGameMesh(IF, {
            visibility: cF
          })
        }
        if (IF - this.lastCheckMs < 150) return;
        this.lastCheckMs = IF;
        const KF = this.plans.all().filter((FF => {
            const [IF, KF, sF] = FF.box.ctrl;
            return (!FF.formed || null !== this.plans.layoutOf(FF.box.ctrl)) && (IF - cF[0]) ** 2 + (KF - cF[1]) ** 2 + (sF - cF[2]) ** 2 <= 2304
          })),
          sF = function(FF, cF) {
            const IF = nQ.g.qG,
              KF = new Map;
            for (const AF of cF) {
              const cF = UI(AF.box, 0),
                uF = UI(AF.box, yI(AF.box) - 1),
                iF = [Math.min(cF[0], uF[0]), Math.min(cF[1], uF[1]), Math.min(cF[2], uF[2])].map((FF => Math.floor(FF / IF))),
                bF = [Math.max(cF[0], uF[0]), Math.max(cF[1], uF[1]), Math.max(cF[2], uF[2])].map((FF => Math.floor(FF / IF)));
              for (let IF = iF[0]; IF <= bF[0]; IF++)
                for (let cF = iF[1]; cF <= bF[1]; cF++)
                  for (let AF = iF[2]; AF <= bF[2]; AF++) {
                    var sF;
                    KF.set(`${IF},${cF},${AF}`, null !== (sF = FF.getChunkVersion(IF, cF, AF)) && void 0 !== sF ? sF : -1)
                  }
            }
            return KF
          }(FF, KF);
        this.plans.getVersion() === this.storeVersion && (function(FF, cF) {
          if (FF.size !== cF.size) return !1;
          for (const [IF, KF] of FF)
            if (cF.get(IF) !== KF) return !1;
          return !0
        }(sF, this.chunkVersions) || IF - this.lastRescanMs < 600) || (this.lastRescanMs = IF, this.storeVersion = this.plans.getVersion(), this.chunkVersions = sF, this.redraw(FF, KF))
      }
      dispose(FF) {
        this.unwatch(), rY = null, this.clearMeshes(FF), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(FF, cF) {
        var IF;
        (null === FF || void 0 === FF ? void 0 : FF.join()) === (null === (IF = this.goal) || void 0 === IF ? void 0 : IF.join()) && cF === this.startsBattery || (this.goal = FF, this.startsBattery = cF, this.storeVersion = -1)
      }
      redraw(FF, cF) {
        const IF = cF => oY(FF, cF),
          KF = new Map,
          sF = [],
          AF = this.plans.guideOn();
        for (const oF of cF) {
          const FF = AF && NQ(oF, this.plans.showsStarter(oF.box.ctrl), (FF => IF(UI(oF.box, FF)))),
            cF = "reactor" === oF.kind ? this.plans.layoutOf(oF.box.ctrl) : null,
            uF = AF && !oF.formed ? gQ(oF, IF, this.goal) : -1;
          uF >= 0 && sF.push([UI(oF.box, uF), FY(oF.box, uF)]);
          const iF = yI(oF.box);
          for (let sF = 0; sF < iF; sF++) {
            const iF = UI(oF.box, sF),
              bF = IF(iF),
              rF = null === bF ? null : wQ(oF, sF, bF, FF, AF, cF);
            if (null !== rF) {
              const FF = "wrong" !== rF && vQ(oF.box, sF, uF),
                cF = FF ? `${rF}Dim` : rF;
              let IF = KF.get(cF);
              IF || (IF = {
                draw: {
                  ghost: rF,
                  dim: FF
                },
                list: []
              }, KF.set(cF, IF)), IF.list.push(iF)
            }
          }
        }
        if (AF && this.startsBattery && this.goal) {
          const [FF, cF, sF] = this.goal, AF = [];
          for (const [KF, uF, iF] of AY) {
            const bF = [FF + KF, cF + uF, sF + iF];
            "Air" === IF(bF) && AF.push(bF)
          }
          if (AF.length > 0) {
            var uF;
            const FF = null !== (uF = KF.get("cell")) && void 0 !== uF ? uF : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            FF.list.push(...AF), KF.set("cell", FF)
          }
        }
        const iF = [...KF.keys()].sort(),
          bF = [...iF.map((FF => `${FF}:${KF.get(FF).list.join(";")}`)), `cue:${sF.join(";")}`].join("|");
        if (bF !== this.shownKey) {
          this.shownKey = bF, this.clearMeshes(FF);
          for (const cF of iF) {
            const {
              draw: IF,
              list: sF
            } = KF.get(cF);
            this.meshes.push(this.build(FF, IF, sF))
          }
          for (const [cF, IF] of sF) this.cues.push((0, ZQ.k)(FF, bY(cF, IF), uY))
        }
      }
      build(FF, cF, IF) {
        let {
          ghost: KF,
          dim: sF
        } = cF;
        const {
          size: AF,
          colour: uF,
          alpha: iF
        } = KY[KF], bF = IF[0], oF = [], rF = [];
        for (const [GF, kF, QF] of IF)(0, ZQ.g)(oF, rF, [GF - bF[0] + .5, kF - bF[1] + .5, QF - bF[2] + .5], [AF, AF, AF]);
        return FF.createGameMesh({
          positions: oF,
          indices: rF
        }, {
          rgb: uF,
          alpha: iF * (sF ? .3 : 1)
        }, bF)
      }
      clearMeshes(FF) {
        for (const cF of [...this.meshes, ...this.cues]) FF.disposeGameMesh(cF);
        this.meshes = [], this.cues = []
      }
    }
    const zY = [.56, .83, 1],
      BY = [1, .3, .25];
    class JY {
      constructor(FF) {
        this.plans = FF, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(FF, cF, IF) {
        var KF;
        const sF = performance.now();
        if (sF - this.lastCheckMs < 150) return;
        this.lastCheckMs = sF;
        const AF = cF => oY(FF, cF),
          uF = null === (KF = FF.nsF(cF)) || void 0 === KF ? void 0 : KF.name,
          iF = uF && "Reactor Frame" === tI(uF) ? FF.getTargetedBlock() : null,
          bF = iF ? [iF.CB[0], iF.CB[1], iF.CB[2]] : null,
          oF = null !== bF && "Air" === AF(bF) && bF.every(((FF, cF) => Math.abs(FF + .5 - IF[cF]) <= 8)) ? IY(bF, IF, AF, (FF => this.inPlan(FF))) : null,
          rF = oF ? `${oF.box.ctrl.join()}|${oF.box.rot}|${oF.fits}` : "";
        rF !== this.shownKey && this.show(FF, rF, oF)
      }
      dispose(FF) {
        this.clear(FF), this.shownKey = ""
      }
      inPlan(FF) {
        return this.plans.all().some((cF => hI(cF.box, FF) >= 0))
      }
      show(FF, cF, IF) {
        if (this.clear(FF), this.shownKey = cF, !IF) return;
        const {
          box: KF,
          fits: sF
        } = IF, AF = sF ? zY : BY, {
          lo: uF,
          hi: iF
        } = rb(KF);
        this.meshes.push((0, ZQ.k)(FF, (0, ZQ.n)(uF, iF, .05), {
          rgb: AF,
          alpha: 1
        }));
        const bF = [],
          oF = UI(KF, 0)[1];
        for (let rF = 0; rF < KF.w * KF.d; rF++) {
          const [FF, , cF] = UI(KF, rF);
          bF.push([
            [FF + .5, oF + .02 + .01, cF + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, ZQ.k)(FF, bF, {
          rgb: AF,
          alpha: .25
        }))
      }
      clear(FF) {
        for (const cF of this.meshes) FF.disposeGameMesh(cF);
        this.meshes = []
      }
    }
    const SY = "buildAFactory2Game:";

    function VY(FF, cF, IF) {
      const KF = FF => {
          const [IF, KF, sF] = FF.box.ctrl;
          return IF === cF[0] && KF === cF[1] && sF === cF[2]
        },
        sF = FF.find((FF => KF(FF) || hI(FF.box, cF) >= 0));
      if (!sF) return null;
      const AF = function(FF, cF, IF) {
        const {
          w: KF,
          h: sF,
          d: AF
        } = FF.box, uF = "reactor" === FF.kind ? `${SY}rxTitle` : `${SY}batTitle`;
        if (FF.formed) return {
          key: `${SY}lookPlanFormed`,
          kindKey: uF,
          w: KF,
          h: sF,
          d: AF,
          count: 0
        };
        let iF = 0,
          bF = 0;
        for (let rF = 0; rF < yI(FF.box); rF++) {
          const cF = IF(UI(FF.box, rF)),
            KF = null === cF ? "ok" : NI(FF.kind, mI(FF.box, rF), cF);
          iF += "missing" === KF ? 1 : 0, bF += "wrong" === KF || "blocked" === KF ? 1 : 0
        }
        const oF = function(FF, cF, IF) {
          if (cF < 0 || null === IF) return;
          const KF = mI(FF.box, cF),
            sF = NI(FF.kind, KF, IF);
          return "blocked" === sF ? `${SY}lookWhy_blocked` : "wrong" === sF ? "ctrl" === KF ? `${SY}lookWhy_ctrl` : `${SY}lookWhy_reactor_${KF}` : void 0
        }(FF, hI(FF.box, cF), IF([cF[0], cF[1], cF[2]]));
        if (iF > 0) return {
          key: `${SY}lookPlanToBuild`,
          kindKey: uF,
          w: KF,
          h: sF,
          d: AF,
          count: iF,
          why: oF
        };
        if (bF > 0) return {
          key: `${SY}lookPlanTakeOut`,
          kindKey: uF,
          w: KF,
          h: sF,
          d: AF,
          count: bF,
          why: oF
        };
        return {
          key: "reactor" === FF.kind ? `${SY}lookPlanNoRods` : `${SY}lookPlanDone`,
          kindKey: uF,
          w: KF,
          h: sF,
          d: AF,
          count: 0
        }
      }(sF, cF, IF);
      return "reactor" === sF.kind && KF(sF) ? {
        ...AF,
        ctrl: !0
      } : AF
    }

    function tY(FF, cF) {
      return FF === cF || null !== FF && null !== cF && FF.key === cF.key && FF.kindKey === cF.kindKey && FF.w === cF.w && FF.h === cF.h && FF.d === cF.d && FF.count === cF.count && FF.why === cF.why && FF.ctrl === cF.ctrl
    }

    function RY() {
      return performance.now()
    }
    class pY {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RY;
        this.now = FF, this.sentAt = void 0, this.sentAt = FF()
      }
      answered() {
        return this.age() > ts.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class fY {
      constructor() {
        this.echoes = []
      }
      add(FF) {
        this.echoes = this.echoes.filter((FF => !FF.answered())), this.echoes.push(FF)
      }
      answered() {
        var FF, cF;
        return null === (FF = null === (cF = this.echoes.at(-1)) || void 0 === cF ? void 0 : cF.answered()) || void 0 === FF || FF
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((FF => FF.answered()))
      }
      age() {
        var FF, cF;
        return null !== (FF = null === (cF = this.echoes.at(-1)) || void 0 === cF ? void 0 : cF.age()) && void 0 !== FF ? FF : null
      }
      clear() {
        this.echoes = []
      }
    }
    class MY {
      constructor(FF) {
        this.send = FF, this.value = null, this.sent = null, this.echoes = new fY, this.down = !1, this.timer = null
      }
      shown(FF) {
        return null === this.value ? FF : this.down || this.value !== this.sent ? this.value : FF === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), FF) : this.value
      }
      pendingFor(FF) {
        return null !== this.value && this.value === this.sent && FF !== this.value ? this.echoes.age() : null
      }
      assume(FF, cF) {
        this.disarm(), this.down = !1, this.value = FF, this.sent = FF, this.echoes.clear(), this.echoes.add(cF)
      }
      press() {
        this.down = !0
      }
      drag(FF) {
        this.value = FF, this.arm(this.down ? 1e3 : 400)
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
      arm(FF) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), FF)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class eY {
      constructor() {
        this.pending = new Map
      }
      set(FF, cF, IF) {
        var KF;
        const sF = null !== (KF = this.pending.get(FF)) && void 0 !== KF ? KF : {
          on: cF,
          echoes: new fY
        };
        sF.on = cF, sF.echoes.add(IF), this.pending.set(FF, sF)
      }
      shown(FF) {
        let cF = FF;
        for (const [IF, {
            on: KF,
            echoes: sF
          }] of this.pending) 0 !== (FF & IF) === KF && sF.agreeCounts() || sF.answered() ? this.pending.delete(IF) : cF = KF ? cF | IF : cF & ~IF;
        return cF
      }
      pendingMask() {
        let FF = 0;
        for (const cF of this.pending.keys()) FF |= cF;
        return FF
      }
      pendingFor(FF) {
        let cF = null;
        for (const [KF, {
            on: sF,
            echoes: AF
          }] of this.pending) {
          if (void 0 !== FF && 0 !== (FF & KF) === sF) continue;
          const uF = AF.age();
          var IF;
          if (null !== uF) cF = Math.max(null !== (IF = cF) && void 0 !== IF ? IF : 0, uF)
        }
        return cF
      }
      clear() {
        this.pending.clear()
      }
    }
    class DY {
      constructor() {
        this.dims = null, this.echoes = new fY, this.unmet = null
      }
      shown(FF) {
        var cF;
        return this.dims && (LY(this.dims, FF) && this.echoes.agreeCounts() || this.echoes.answered()) && (LY(this.dims, FF) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (cF = this.dims) && void 0 !== cF ? cF : FF
      }
      takeUnmet() {
        const FF = this.unmet;
        return this.unmet = null, FF
      }
      set(FF, cF) {
        this.dims = FF, this.echoes.add(cF)
      }
      pendingFor(FF) {
        return null === this.dims || FF && LY(this.dims, FF) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function LY(FF, cF) {
      return FF[0] === cF[0] && FF[1] === cF[1] && FF[2] === cF[2]
    }
    class CY {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RY;
        this.now = FF, this.taps = new Map
      }
      tap(FF, cF, IF) {
        return !this.busy(FF) && (this.taps.set(FF, {
          at: this.now(),
          done: cF
        }), IF(), !0)
      }
      settle(FF) {
        for (const [cF, IF] of [...this.taps]) IF.done(FF) && this.taps.delete(cF)
      }
      busy(FF) {
        const cF = this.taps.get(FF);
        return !!cF && (!(this.now() - cF.at >= ts.c) || (this.taps.delete(FF), !1))
      }
      busyIds() {
        const FF = new Set;
        for (const cF of [...this.taps.keys()]) this.busy(cF) && FF.add(cF);
        return FF
      }
      clear() {
        this.taps.clear()
      }
    }

    function xY() {
      return performance.now()
    }

    function aY(FF) {
      const cF = FF.baf2RxNeed.map((FF => {
        let [cF, IF] = FF;
        return [cF, IF]
      }));
      return JSON.stringify([FF.baf2RxFormed, cF, FF.baf2RxBad, FF.baf2RxCells])
    }

    function qY(FF, cF) {
      const IF = 0 !== (cF & PF),
        KF = 0 !== (FF.baf2RxFlags & PF);
      return !IF || KF || "running" !== FF.baf2RxState && "idle" !== FF.baf2RxState ? !IF && KF && "scram" === FF.baf2RxState && FF.baf2RxFuel > 0 ? "idle" : FF.baf2RxState : "scram"
    }

    function PY(FF) {
      return JSON.stringify([FF.baf2BatFormed, FF.baf2BatNeed, FF.baf2BatBad])
    }

    function TY(FF) {
      return FF.join(",")
    }
    class dY {
      constructor() {
        this.listeners = new Set
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class XY {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(FF, cF) {
        this.lastAt = FF, this.lastUntil = FF + cF
      }
      answered(FF) {
        return this.lastAt >= FF || FF < this.lastUntil
      }
    }
    class yY {
      constructor(FF, cF) {
        this.send = FF, this.now = cF, this.hold = new DY, this.picked = null, this.notTaken = null
      }
      shown(FF) {
        const cF = this.hold.shown(FF);
        if (this.hold.takeUnmet() && this.picked) {
          var IF;
          const {
            plans: cF,
            ctrl: KF,
            at: sF
          } = this.picked;
          this.picked = null, cF.unpredict(KF), null === (IF = this.notTaken) || void 0 === IF || IF.call(this, FF, sF)
        }
        return cF
      }
      pendingFor(FF) {
        return this.hold.pendingFor(FF)
      }
      qQ(FF, cF, IF) {
        FF.predictSize(cF, IF), this.picked = {
          plans: FF,
          ctrl: cF,
          at: this.now()
        }, this.send(qF(cF, "plan", ...IF)), this.hold.set(IF, new pY(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class lY {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xY;
        this.plans = FF, this.readInterior = cF, this.sendRequest = IF, this.now = KF, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new eY, this.throttle = void 0, this.oneShots = void 0, this.listeners = new dY, this.redraw = null, this.size = new yY(IF, KF), this.oneShots = new CY(KF), this.throttle = new MY((FF => this.sendEchoed("throttle", FF)))
      }
      set(FF) {
        !FF.baf2RxOpen && this.raw && TY(this.raw.baf2RxAt) === TY(FF.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(FF), this.YG(FF)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(FF) {
        this.size.notTaken = FF
      }
      resize(FF) {
        this.raw && (this.size.qQ(this.plans, this.raw.baf2RxAt, FF), this.YG(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const FF = this.raw.baf2RxAt;
        this.plans.setStarter(FF, !this.plans.showsStarter(FF)), this.YG(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.YG(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.YG(this.raw)
      }
      send(FF) {
        if (this.raw) {
          for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
          this.sendRequest(qF(this.raw.baf2RxAt, FF, ...IF))
        }
      }
      tap(FF, cF) {
        this.raw && this.oneShots.tap(FF, function(FF, cF) {
          if ("start" === FF) return FF => 0 === (FF.baf2RxFlags & PF);
          if ("odConfirm" === FF) return FF => 0 !== (FF.baf2RxFlags & TF);
          const IF = aY(cF);
          return FF => aY(FF) !== IF
        }(FF, this.raw), cF) && ("start" === FF && (this.startedAt = this.now()), this.YG(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(PF, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(FF, cF) {
        if (!this.raw) return;
        const IF = FF === PF ? this.sendEchoed(cF ? "scram" : "start") : this.sendEchoed("od", cF ? 1 : 0);
        this.flags.set(FF, cF, IF), cF && FF === PF && this.throttle.assume(0, IF), this.YG(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(FF) {
        this.throttle.drag(FF), this.raw && this.YG(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.YG(this.raw)
      }
      subscribe(FF) {
        return this.listeners.subscribe(FF)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(FF) {
        for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
        return this.sendRequest(qF(this.raw.baf2RxAt, FF, ...IF)), new pY(this.now)
      }
      YG(FF) {
        var cF;
        this.raw = FF;
        const IF = this.flags.shown(FF.baf2RxFlags),
          KF = {
            ...FF,
            baf2RxFlags: IF,
            baf2RxTarget: this.throttle.shown(FF.baf2RxTarget),
            baf2RxState: qY(FF, IF)
          },
          sF = this.size.shown(KF.baf2RxDims),
          AF = this.throttle.pendingFor(),
          uF = [this.throttle.pendingFor(FF.baf2RxTarget), this.flags.pendingFor(FF.baf2RxFlags), this.size.pendingFor(FF.baf2RxDims)].some((FF => null !== FF)),
          iF = this.oneShots.busyIds(),
          bF = KF.baf2RxAt;
        let oF, rF, GF = null,
          kF = [Math.max(0, sF[0] - 2), Math.max(0, sF[1] - 2), Math.max(0, sF[2] - 2)];
        if (KF.baf2RxFormed) {
          const [FF, cF, IF] = KF.baf2RxDims;
          kF = [Math.max(0, FF - 2), Math.max(0, cF - 2), Math.max(0, IF - 2)], oF = Array.from(KF.baf2RxCells, Number), rF = `${kF.join(",")}:${KF.baf2RxCells}`
        } else {
          var QF;
          const FF = null === (QF = this.plans.planAt(bF)) || void 0 === QF ? void 0 : QF.box,
            cF = FF ? TI(FF, "reactor", ...sF) : qI(bF, 1, ...sF, PI("reactor", sF[0])),
            IF = this.readInterior(cF);
          GF = ai(kF, IF), oF = IF, rF = `${kF.join(",")}:${IF.join("")}`
        }(null === (cF = this.looksOf) || void 0 === cF ? void 0 : cF.key) !== rF && (this.looksOf = {
          key: rF,
          looks: yi(kF, oF)
        }), this.view = {
          status: KF,
          dims: sF,
          plan: GF,
          inner: kF,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(bF),
          odConfirmed: this.odConfirmed || 0 !== (KF.baf2RxFlags & OF),
          guide: this.plans.guideOn(),
          throttlePending: null !== AF,
          pendingFlags: this.flags.pendingMask(),
          busy: iF,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (uF || iF.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.YG(this.raw)
        }), 250))
      }
    }
    class HY {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xY;
        this.plans = FF, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new dY, this.redraw = null, this.size = new yY(cF, IF), this.oneShots = new CY(IF)
      }
      set(FF) {
        !FF.baf2BatOpen && this.view && TY(this.view.status.baf2BatAt) === TY(FF.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(FF), this.YG(FF)
      }
      tap(FF, cF) {
        if (!this.view) return;
        const IF = PY(this.view.status);
        this.oneShots.tap(FF, (FF => PY(FF) !== IF), cF) && this.YG(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(FF) {
        this.size.notTaken = FF
      }
      resize(FF) {
        this.view && (this.size.qQ(this.plans, this.view.status.baf2BatAt, FF), this.YG(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.YG(this.view.status)
      }
      subscribe(FF) {
        return this.listeners.subscribe(FF)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      YG(FF) {
        const cF = this.size.shown(FF.baf2BatDims),
          IF = this.oneShots.busyIds();
        this.view = {
          status: FF,
          dims: cF,
          capacity: vi(cF, FF.baf2BatDims) ? FF.baf2BatCapacity : Oi(...cF),
          guide: this.plans.guideOn(),
          busy: IF
        }, this.listeners.notify(), IF.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.YG(this.view.status)
        }), 250))
      }
    }
    const OY = "buildAFactory2Game:";

    function UY() {
      var FF;
      const cF = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!cF) return null;
      const IF = cF.querySelector(".ExitButton");
      return function(FF, cF) {
        const IF = cF ? cF.left - 8 : FF.right;
        return {
          left: FF.left,
          top: FF.top,
          width: Math.max(0, IF - FF.left),
          height: FF.height
        }
      }(cF.getBoundingClientRect(), null !== (FF = null === IF || void 0 === IF ? void 0 : IF.getBoundingClientRect()) && void 0 !== FF ? FF : null)
    }
    const hY = (0, KF.memo)((function(FF) {
      let {
        store: cF
      } = FF;
      const {
        t: IF
      } = (0, Gs.F)(), [sF, AF] = (0, KF.useState)((() => cF.get())), [uF, iF] = (0, KF.useState)((() => performance.now()));
      (0, KF.useEffect)((() => (AF(cF.get()), cF.subscribe((() => {
        AF(cF.get()), iF(performance.now())
      })))), [cF]);
      const {
        alarm: bF,
        boomAt: oF
      } = sF, rF = null !== bF && null !== bF.secs, [GF, kF] = (0, KF.useState)(null);
      (0, KF.useEffect)((() => {
        if (!rF) return;
        kF(UY());
        const FF = setInterval((() => {
          iF(performance.now()), kF(UY())
        }), 250);
        return () => {
          clearInterval(FF)
        }
      }), [rF]);
      const [QF, YF] = (0, KF.useState)(!1);
      return (0, KF.useEffect)((() => {
        if (oF === -1 / 0) return;
        YF(!0);
        const FF = setTimeout((() => {
          YF(!1)
        }), 1300);
        return () => {
          clearTimeout(FF)
        }
      }), [oF]), (0, iA.jsxs)(iA.Fragment, {
        children: [null !== bF && (0, iA.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: IF(bF.hot ? `${OY}rxAlarmSiren` : `${OY}rxAlarmDamaged`, {
            amount: String(bF.damage)
          })
        }), null !== bF && null !== bF.secs && (0, iA.jsx)("div", {
          className: GF ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== GF && void 0 !== GF ? GF : void 0,
          "aria-live": "assertive",
          children: IF(`${OY}rxAlarmCountdown`, {
            amount: String((zF = bF.secs, BF = uF - bF.receivedAt, Math.max(1, Math.ceil(zF - BF / 1e3))))
          })
        }), QF && (0, iA.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var zF, BF
    }));
    class mY {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      vB(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const IF = FF.baf2RxAlarmAt.join(",");
        let KF = this.snapshot.boomAt;
        if (FF.baf2RxAlarmBoom) this.byReactor.delete(IF), KF = cF;
        else if (FF.baf2RxAlarmDamage <= 0) this.byReactor.delete(IF);
        else {
          var sF;
          this.byReactor.set(IF, {
            damage: FF.baf2RxAlarmDamage,
            secs: null !== (sF = FF.baf2RxAlarmSecs) && void 0 !== sF ? sF : null,
            hot: !0 === FF.baf2RxAlarmHot,
            receivedAt: cF
          })
        }
        this.YG(KF)
      }
      retain(FF) {
        let cF = !1;
        for (const IF of [...this.byReactor.keys()]) FF.has(IF) || (this.byReactor.delete(IF), cF = !0);
        cF && this.YG(this.snapshot.boomAt)
      }
      has(FF) {
        return this.byReactor.has(FF)
      }
      get() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      YG(FF) {
        let cF = null;
        for (const IF of this.byReactor.values())(!cF || IF.damage > cF.damage) && (cF = IF);
        this.snapshot = {
          alarm: cF,
          boomAt: FF
        };
        for (const IF of this.listeners) IF()
      }
    }
    const nY = {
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

    function ZY(FF) {
      return [FF[0], FF[1], FF[2]]
    }

    function jY(FF) {
      return `${FF[0]},${FF[1]},${FF[2]}`
    }
    class NY {
      constructor(FF) {
        if (this.plans = FF, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var FF;
            return {
              active: this.glows.flatMap((FF => {
                let {
                  record: cF
                } = FF;
                return cF ? [cF] : []
              })),
              log: [...null !== (FF = this.devLog) && void 0 !== FF ? FF : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var FF;
        return null !== (FF = this.devLog) && void 0 !== FF ? FF : []
      }
      check(FF, cF, IF) {
        const KF = new Set(cF.map((FF => jY(FF.box.ctrl))));
        for (const uF of function(FF, cF) {
            const IF = [],
              KF = new Map(FF);
            FF.clear();
            for (const sF of cF) {
              const cF = UQ(sF.box.ctrl),
                AF = sF.formed ? sF.level : 0;
              FF.set(cF, AF), AF > 0 && 0 === KF.get(cF) && IF.push(sF)
            }
            return IF
          }(this.levels, this.plans.all())) KF.has(jY(uF.box.ctrl)) && this.show(FF, uF, "on", IF);
        const sF = this.plans.lastFormed();
        if (null === sF || sF.receivedAt <= this.flashedAt) return null;
        this.flashedAt = sF.receivedAt;
        const AF = function(FF, cF) {
          var IF;
          const KF = UQ(FF);
          return null !== (IF = cF.find((FF => UQ(FF.box.ctrl) === KF))) && void 0 !== IF ? IF : null
        }(sF.ctrl, cF);
        return AF && this.show(FF, AF, "formed", IF), AF
      }
      fade(FF, cF) {
        0 !== this.glows.length && (this.glows = this.glows.filter((IF => {
          let {
            mesh: KF,
            glow: sF,
            startMs: AF,
            record: uF
          } = IF;
          const iF = (cF - AF) / nY[sF].ms;
          return iF >= 1 ? (FF.disposeGameMesh(KF), uF && (uF.endMs = cF), !1) : (FF.setGameMesh(KF, {
            visibility: "formed" === sF ? 1 - iF : Math.sin(Math.PI * iF)
          }), !0)
        })))
      }
      dispose(FF) {
        for (const {
            mesh: IF
          }
          of this.glows) FF.disposeGameMesh(IF);
        this.glows = [], this.levels.clear();
        const cF = "undefined" !== typeof window ? window : null;
        (null === cF || void 0 === cF ? void 0 : cF.baf2Glows) === this.devAccessor && delete cF.baf2Glows
      }
      show(FF, cF, IF, KF) {
        const {
          lo: sF,
          hi: AF
        } = rb(cF.box);
        let uF = null;
        this.devLog && (uF = {
          glow: IF,
          ctrl: ZY(cF.box.ctrl),
          lo: ZY(sF),
          hi: ZY(AF),
          startMs: KF,
          endMs: null
        }, this.devLog.push(uF), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(FF, IF, (0, ZQ.n)(sF, AF, nY[IF].thick)),
          glow: IF,
          startMs: KF,
          record: uF
        })
      }
      build(FF, cF, IF) {
        const KF = (0, ZQ.k)(FF, IF, {
          rgb: nY[cF].colour,
          alpha: 1
        });
        return FF.setGameMesh(KF, {
          visibility: 0
        }), KF
      }
    }
    const wY = 1 / .6,
      EY = {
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
        blendMode: Gi.g.Standard,
        soft: !0
      },
      gY = {
        ...EY,
        size: [.25, .4],
        count: 2
      };

    function WY(FF) {
      return {
        colours: [FF, FF],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Gi.g.Add,
        soft: !1
      }
    }
    const vY = WY([150, 225, 255]),
      Fz = WY([185, 145, 255]),
      cz = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Iz(FF) {
      const cF = fc[FF];
      return null === cF.fuelSlot || Nc(cF) ? cz.includes(FF) ? Fz : vY : EY
    }
    const Kz = {
        kind: "smokePuff"
      },
      sz = [.2, .025, .2];

    function Az(FF, cF) {
      const [
        [IF, KF, sF],
        [AF, uF, iF]
      ] = FF.colours;
      return {
        texture: FF.soft ? Kz : "square_particle",
        capacity: cF,
        minLifeTime: FF.life[0] / wY,
        maxLifeTime: FF.life[1] / wY,
        minEmitPower: FF.power[0] * wY,
        maxEmitPower: FF.power[1] * wY,
        minSize: FF.size[0],
        maxSize: FF.size[1],
        emitRate: 0,
        gravity: [0, FF.lift * wY * wY, 0],
        dir1: [-FF.spread, 1, -FF.spread],
        dir2: [FF.spread, 1, FF.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [IF, KF, sF, FF.alpha],
          maxColor: [AF, uF, iF, FF.alpha]
        }, {
          timeFraction: 1,
          minColor: [IF, KF, sF, 0],
          maxColor: [AF, uF, iF, 0]
        }],
        blendMode: FF.blendMode
      }
    }
    class uz {
      constructor(FF) {
        this.fixed = FF, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(FF, cF, IF) {
        var KF;
        if (IF === this.lastFrame) return !1;
        this.lastFrame = IF;
        const sF = this.at;
        sF[0] = cF[0] + .5, sF[1] = cF[1] + 1.025, sF[2] = cF[2] + .5;
        const AF = null !== (KF = this.fixed) && void 0 !== KF ? KF : iF() ? gY : EY;
        let uF = this.particles.get(AF);
        return uF || (uF = FF.createParticles(function(FF) {
          return Az(FF, Math.ceil(12 * FF.count * FF.life[1]) + FF.count)
        }(AF), {
          pos: sF,
          half: sz
        }), this.particles.set(AF, uF)), uF.moveTo(sF), uF.emit(AF.count), !0
      }
      dispose() {
        for (const FF of this.particles.values()) FF.stop();
        this.particles.clear()
      }
    }
    class iz {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(FF) {
        this.indexed = !0;
        for (const cF of Jc) {
          const IF = Iz(cF);
          for (let KF = 1; KF <= 4; KF++) {
            const sF = FF.blockNameToBlockId(`${cF}|meta|rot${KF}|Running`, !0);
            if (null === sF) continue;
            let AF = this.pufferIndexByStyle.get(IF);
            void 0 === AF && (AF = this.pufferList.push(new uz(IF === EY ? null : IF)) - 1, this.pufferIndexByStyle.set(IF, AF)), this.pufferIndexById[sF] = AF + 1
          }
        }
      }
      onAfterRender(FF, cF) {
        this.indexed || this.index(FF);
        const IF = performance.now(),
          KF = 0 === this.lastMs ? 0 : Math.min(IF - this.lastMs, 250) / 1e3;
        this.lastMs = IF, this.frame++, FF.particlesEnabled() ? (this.scan(FF, cF), this.puff(FF, KF)) : this.sources = []
      }
      dispose() {
        for (const FF of this.pufferList) FF.dispose();
        this.sources = [], this.found = []
      }
      scan(FF, cF) {
        0 === this.scanRow && (this.origin = [Math.floor(cF[0]) - 12, Math.floor(cF[1]) - 6, Math.floor(cF[2]) - 12]);
        const IF = Math.min(this.scanRow + 16, 325),
          [KF, sF, AF] = this.origin,
          uF = this.hits;
        uF.length = 0;
        for (let iF = this.scanRow; iF < IF; iF++) {
          const cF = KF + iF % 25,
            IF = sF + Math.floor(iF / 25);
          FF.scanBlocks(cF, IF, AF, cF + 1, IF + 1, AF + 25, this.pufferIndexById, uF)
        }
        for (let iF = 0; iF < uF.length; iF += 4) {
          const FF = uF[iF + 3];
          this.found.push({
            pos: [uF[iF], uF[iF + 1], uF[iF + 2]],
            Ur: FF,
            puffer: this.pufferList[this.pufferIndexById[FF] - 1]
          })
        }
        this.scanRow = IF, 325 === IF && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(FF, cF) {
        const IF = this.sources.length;
        if (0 !== IF) {
          this.budget = Math.min(this.budget + Math.min(IF / 1.2, 12) * cF, 2);
          for (let cF = 0; cF < IF && this.budget >= 1; cF++) {
            const cF = this.sources[this.cursor % IF];
            this.cursor = (this.cursor + 1) % IF, FF.getBlockId(cF.pos[0], cF.pos[1], cF.pos[2]) === cF.Ur && (cF.puffer.puff(FF, cF.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const bz = {
        ...WY([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      oz = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function rz(FF) {
      return 0 === FF.spots.length ? 0 : Math.min(1 * FF.level, 4)
    }

    function Gz(FF) {
      return 0 === FF.glass.length ? 0 : Math.min(.75 * FF.level, 3)
    }

    function kz(FF) {
      return `${FF.ctrl.join(",")}:${FF.rot}:${FF.cu},${FF.cv}:${FF.w},${FF.h},${FF.d}`
    }

    function Qz(FF, cF) {
      const IF = cF.w - 2,
        KF = cF.h - 2,
        sF = cF.d - 2,
        AF = [];
      for (let uF = 0; uF < IF * KF * sF; uF++) {
        const iF = uF % IF,
          bF = Math.floor(uF / IF) % sF,
          oF = Math.floor(uF / (IF * sF));
        if (iF > 0 && iF < IF - 1 && bF > 0 && bF < sF - 1 && oF > 0 && oF < KF - 1) continue;
        const rF = UI(cF, ZI(cF, uF)),
          GF = oY(FF, rF);
        if (null !== GF && "Fuel Rod" === tI(GF))
          for (const cF of oz) {
            const IF = [rF[0] + cF[0], rF[1] + cF[1], rF[2] + cF[2]];
            zz(FF, IF) && AF.push(Bz(IF, cF))
          }
      }
      return AF
    }

    function Yz(FF, cF) {
      const {
        lo: IF,
        hi: KF
      } = rb(cF), sF = [];
      for (let AF = IF[0]; AF < KF[0]; AF++)
        for (let cF = IF[1]; cF < KF[1]; cF++) {
          const uF = AF === IF[0] || AF === KF[0] - 1 || cF === IF[1] || cF === KF[1] - 1 ? 1 : Math.max(1, KF[2] - 1 - IF[2]);
          for (let iF = IF[2]; iF < KF[2]; iF += uF) {
            const uF = [AF, cF, iF];
            if (!zz(FF, uF)) continue;
            const bF = AF === IF[0] ? oz[1] : AF === KF[0] - 1 ? oz[0] : iF === IF[2] ? oz[5] : iF === KF[2] - 1 ? oz[4] : cF === IF[1] ? oz[3] : oz[2];
            sF.push(Bz(uF, bF))
          }
        }
      return sF
    }

    function zz(FF, cF) {
      const IF = oY(FF, cF);
      return null !== IF && "Reactor Glass" === tI(IF)
    }

    function Bz(FF, cF) {
      return [
        [FF[0] + .5 + .55 * cF[0], FF[1] + .5 + .55 * cF[1], FF[2] + .5 + .55 * cF[2]],
        [0 === cF[0] ? .4 : .02, 0 === cF[1] ? .4 : .02, 0 === cF[2] ? .4 : .02]
      ]
    }
    class Jz {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(FF, cF, IF, KF) {
        const sF = [],
          AF = new Set;
        for (const oF of cF) {
          var uF, iF, bF;
          const {
            box: cF
          } = oF;
          if ("reactor" !== oF.kind || oF.level <= 0 || (cF.ctrl[0] - IF[0]) ** 2 + (cF.ctrl[1] - IF[1]) ** 2 + (cF.ctrl[2] - IF[2]) ** 2 > 576) continue;
          const rF = kz(cF);
          AF.add(rF);
          let GF = this.spots.get(rF);
          if ((!GF || KF - GF.at > 3e3) && (GF = {
              at: KF,
              spots: Qz(FF, cF),
              glass: Yz(FF, cF)
            }, this.spots.set(rF, GF)), 0 === GF.spots.length && 0 === GF.glass.length) continue;
          const kF = this.sparking.find((FF => FF.key === rF));
          sF.push({
            key: rF,
            level: oF.level,
            spots: GF.spots,
            glass: GF.glass,
            budget: null !== (uF = null === kF || void 0 === kF ? void 0 : kF.budget) && void 0 !== uF ? uF : 0,
            cursor: null !== (iF = null === kF || void 0 === kF ? void 0 : kF.cursor) && void 0 !== iF ? iF : 0,
            glassBudget: null !== (bF = null === kF || void 0 === kF ? void 0 : kF.glassBudget) && void 0 !== bF ? bF : 0
          })
        }
        for (const oF of this.spots.keys()) AF.has(oF) || this.spots.delete(oF);
        this.sparking = sF
      }
      emit(FF, cF, IF) {
        var KF;
        if (0 === this.sparking.length || !FF.particlesEnabled() || IF === this.lastFrame) return;
        this.lastFrame = IF;
        let sF = 0,
          AF = 0;
        for (const YF of this.sparking) sF += rz(YF), AF += Gz(YF);
        const uF = sF > 8 ? 8 / sF : 1,
          iF = AF > 6 ? 6 / AF : 1;
        let bF, oF = null,
          rF = null;
        for (const YF of this.sparking) YF.budget = Math.min(YF.budget + rz(YF) * uF * cF, 2), YF.budget >= 1 && (!oF || YF.budget > oF.budget) && (oF = YF), YF.glassBudget = Math.min(YF.glassBudget + Gz(YF) * iF * cF, 2), YF.glassBudget >= 1 && (!rF || YF.glassBudget > rF.glassBudget) && (rF = YF);
        if (oF) oF.budget--, bF = oF.spots[oF.cursor++ % oF.spots.length];
        else {
          if (!rF) return;
          rF.glassBudget--, bF = rF.glass[Math.floor(Math.random() * rF.glass.length)]
        }
        const [GF, kF] = bF, QF = null !== (KF = this.emitter) && void 0 !== KF ? KF : this.create(FF, GF, kF);
        QF.moveTo(GF, kF), QF.emit(bz.count)
      }
      dispose() {
        var FF;
        null === (FF = this.emitter) || void 0 === FF || FF.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(FF, cF, IF) {
        const KF = Math.ceil(14 * bz.count * bz.life[1]) + bz.count;
        return this.emitter = FF.createParticles(Az(bz, KF), {
          pos: cF,
          half: IF
        }), this.emitter
      }
    }
    const Sz = [2, 3.2],
      Vz = 1 / 3,
      tz = 1 / .6,
      Rz = {
        texture: Kz,
        capacity: Math.ceil(18 * Sz[1]) + 4,
        minLifeTime: Sz[0] / tz,
        maxLifeTime: Sz[1] / tz,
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
        blendMode: Gi.g.Standard
      };
    class pz {
      constructor(FF) {
        this.plans = FF, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Jz, this.frame = 0, this.outline = new NY(FF)
      }
      onAfterRender(FF, cF, IF) {
        const KF = performance.now(),
          sF = 0 === this.lastMs ? 0 : Math.min(KF - this.lastMs, 250) / 1e3;
        if (this.lastMs = KF, this.outline.fade(FF, KF), this.puff(FF, sF, IF), this.sparks.emit(FF, sF, this.frame++), KF - this.lastCheckMs < 150) return;
        this.lastCheckMs = KF;
        const AF = this.plans.all().filter((FF => FF.formed && fz(FF.box.ctrl, IF) <= 4096));
        this.plumes = AF.filter((FF => "reactor" === FF.kind && FF.level > 0)).map((FF => ({
          box: FF.box,
          level: FF.level
        }))), this.updateHums(FF, cF, AF, IF), this.sparks.update(FF, AF, IF, KF), this.chimeFormed(FF, cF, AF, KF)
      }
      dispose(FF) {
        var cF;
        this.outline.dispose(FF), null === (cF = this.steam) || void 0 === cF || cF.dispose(), this.steam = null, this.sparks.dispose();
        for (const IF of this.hums.values()) IF.stop();
        this.hums.clear()
      }
      chimeFormed(FF, cF, IF, KF) {
        const sF = this.outline.check(FF, IF, KF);
        sF && FF.playSound(cF, "exp_levelup", .6, 1, {
          vA: [sF.box.ctrl[0] + .5, sF.box.ctrl[1], sF.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(FF, cF, IF) {
        const KF = this.plumes;
        if (0 === KF.length || !FF.particlesEnabled()) return void(this.plumeBudget = 0);
        const sF = KF.reduce(((FF, cF) => FF + 3 * cF.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + sF * cF, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let AF = this.plumeCursor % (sF / 3);
        this.plumeCursor++;
        let uF = KF[0];
        for (const GF of KF) {
          if (AF < GF.level) {
            uF = GF;
            break
          }
          AF -= GF.level
        }
        const {
          lo: iF,
          hi: bF
        } = rb(uF.box);
        if (function(FF, cF, IF) {
            const KF = Math.max(FF[0] - IF[0], 0, IF[0] - cF[0]),
              sF = Math.max(FF[2] - IF[2], 0, IF[2] - cF[2]);
            return Math.hypot(KF, IF[1] - cF[1], sF)
          }(iF, bF, IF) < 6 && Math.random() > Vz) return;
        const oF = [(iF[0] + bF[0]) / 2, bF[1] + .05, (iF[2] + bF[2]) / 2],
          rF = [(bF[0] - iF[0]) / 2 - .5, .05, (bF[2] - iF[2]) / 2 - .5];
        this.steam ??= FF.createParticles(Rz, {
          pos: oF,
          half: rF
        }), this.steam.moveTo(oF, rF), this.steam.emit(1)
      }
      updateHums(FF, cF, IF, KF) {
        const sF = new Map;
        for (const uF of IF) "reactor" === uF.kind && uF.level > 0 && fz(uF.box.ctrl, KF) <= 576 && sF.set(`${AF=uF.box.ctrl,`${AF[0]},${AF[1]},${AF[2]}`}:${uF.level}`, uF);
        var AF;
        for (const [uF, iF] of this.hums) sF.has(uF) || (iF.stop(), this.hums.delete(uF));
        for (const [uF, iF] of sF) {
          if (this.hums.has(uF)) continue;
          const {
            lo: IF,
            hi: KF
          } = rb(iF.box), sF = [(IF[0] + KF[0]) / 2, IF[1], (IF[2] + KF[2]) / 2], AF = FF.playSound(cF, "rocketEngineLoop", .08 + .06 * iF.level, .55, {
            vA: sF,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          AF && this.hums.set(uF, AF)
        }
      }
    }

    function fz(FF, cF) {
      return (FF[0] - cF[0]) ** 2 + (FF[1] - cF[1]) ** 2 + (FF[2] - cF[2]) ** 2
    }
    class Mz {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      vB(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const KF = [FF.baf2BombAt[0], FF.baf2BombAt[1], FF.baf2BombAt[2]],
          sF = FF.baf2BombR;
        if (FF.baf2BombBoom) {
          const FF = Math.hypot(cF[0] - KF[0], cF[1] - KF[1], cF[2] - KF[2]);
          this.YG({
            fuse: null,
            blast: {
              at: KF,
              r: sF,
              receivedAt: IF,
              distance: FF,
              flash: FF <= 3 * sF
            }
          })
        } else this.YG({
          ...this.snapshot,
          fuse: FF.baf2BombMs > 0 ? {
            at: KF,
            r: sF,
            endsAt: IF + FF.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      YG(FF) {
        this.snapshot = FF;
        for (const cF of this.listeners) cF()
      }
    }
    const ez = (0, KF.memo)((function(FF) {
      var cF;
      let {
        store: IF
      } = FF;
      const {
        t: sF
      } = (0, Gs.F)(), [AF, uF] = (0, KF.useState)((() => IF.get())), [iF, bF] = (0, KF.useState)((() => performance.now()));
      (0, KF.useEffect)((() => (uF(IF.get()), IF.subscribe((() => {
        uF(IF.get()), bF(performance.now())
      })))), [IF]);
      const {
        fuse: oF,
        blast: rF
      } = AF;
      (0, KF.useEffect)((() => {
        if (!oF) return;
        const FF = setInterval((() => {
          bF(performance.now())
        }), 250);
        return () => {
          clearInterval(FF)
        }
      }), [oF]);
      const [GF, kF] = (0, KF.useState)(!1);
      (0, KF.useEffect)((() => {
        if (null === rF || void 0 === rF || !rF.flash) return;
        kF(!0);
        const FF = setTimeout((() => {
          kF(!1)
        }), 2500);
        return () => {
          clearTimeout(FF)
        }
      }), [rF]);
      const QF = oF ? function(FF, cF) {
        return FF.endsAt <= cF ? 0 : Math.ceil((FF.endsAt - cF) / 1e3)
      }(oF, iF) : 0;
      return (0, iA.jsxs)(iA.Fragment, {
        children: [QF > 0 && (0, iA.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: sF("buildAFactory2Game:bombCountdown", {
            amount: String(QF),
            radius: String(null !== (cF = null === oF || void 0 === oF ? void 0 : oF.r) && void 0 !== cF ? cF : 0)
          })
        }), GF && (0, iA.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Dz(FF) {
      const cF = Math.min(4, Math.max(1, FF / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * FF / 4)),
        capSpread: Math.min(5 * FF / 8, 24 * cF),
        capThick: 6 * cF,
        stemHalfWidth: 3 * cF,
        puffScale: cF
      }
    }
    class Lz {
      constructor() {
        this.nu = !1
      }
      hold(FF) {
        FF.getCameraFar() < 1e3 && (FF.setCameraFar(1e3), this.nu = !0)
      }
      release(FF) {
        this.nu && (this.nu = !1, FF.setCameraFar(null))
      }
    }
    const Cz = 1 / .6,
      xz = [.2, .1, .2],
      az = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      qz = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Gi.g.Standard,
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
      Pz = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Gi.g.Standard,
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
      Tz = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Gi.g.Standard,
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
      dz = {
        texture: Kz,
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
        blendMode: Gi.g.Add
      };
    class Xz {
      constructor(FF) {
        this.store = FF, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Lz, this.timers = []
      }
      onAfterRender(FF, cF) {
        const IF = performance.now(),
          KF = 0 === this.lastMs ? 0 : Math.min(IF - this.lastMs, 250) / 1e3;
        this.lastMs = IF;
        const {
          fuse: sF,
          blast: AF
        } = this.store.get();
        null !== AF && AF !== this.shownBlast && (this.shownBlast = AF, this.startBlast(FF, cF, AF, IF));
        const uF = FF.particlesEnabled();
        null !== sF && sF.endsAt > IF && uF ? this.emitBeacon(FF, sF, KF, IF) : this.beaconBudget = 0, null !== this.cloud && (IF - this.cloud.startMs > 33e3 ? this.disposeCloud(FF) : (this.far.hold(FF), uF && this.emitCloud(FF, KF, IF)))
      }
      dispose(FF) {
        var cF;
        null === (cF = this.beacon) || void 0 === cF || cF.dispose(), this.beacon = null, this.disposeCloud(FF);
        for (const IF of this.timers) clearTimeout(IF);
        this.timers.length = 0
      }
      emitBeacon(FF, cF, IF, KF) {
        const sF = cF.endsAt - KF < 5e3 ? 350 : 1e3,
          AF = .5 + .5 * Math.sin(2 * Math.PI * KF / sF);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * AF * IF, 4), this.beaconBudget < 1) return;
        const uF = Math.floor(this.beaconBudget);
        this.beaconBudget -= uF;
        const [iF, bF, oF] = cF.at, rF = [iF + .5, bF + 1.1, oF + .5];
        this.beacon ??= FF.createParticles(dz, {
          pos: rF,
          half: xz
        }), this.beacon.moveTo(rF), this.beacon.emit(uF)
      }
      startBlast(FF, cF, IF, KF) {
        var sF;
        null === (sF = this.beacon) || void 0 === sF || sF.dispose(), this.beacon = null, this.disposeCloud(FF);
        const AF = (0, oi.isMobile)() ? .5 : 1;
        this.streams = [qz, Pz, Tz].map((FF => {
          const cF = Math.round(FF.count * AF);
          return {
            spec: FF,
            particles: null,
            rate: cF / ((FF.toMs - FF.fromMs) / 1e3),
            budget: 0,
            left: cF
          }
        })), this.cloud = {
          blast: IF,
          startMs: KF
        };
        const uF = Math.max(.25, 1 - IF.distance / (6 * IF.r)),
          iF = IF.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [IF, KF, sF] of az) lz(FF, cF, IF, uF * KF, sF)
        }), iF))
      }
      emitCloud(FF, cF, IF) {
        const {
          blast: KF,
          startMs: sF
        } = this.cloud, AF = IF - sF, [uF, iF, bF] = KF.at, oF = Dz(KF.r);
        for (const rF of this.streams) {
          const {
            spec: IF
          } = rF;
          if (rF.left <= 0 || AF < IF.fromMs) continue;
          rF.budget += rF.rate * cF;
          const sF = Math.min(Math.floor(rF.budget), rF.left);
          if (sF < 1) continue;
          rF.budget -= sF, rF.left -= sF;
          const GF = rF.particles ??= this.createStream(FF, IF, KF);
          if (IF === qz) {
            const FF = oF.stemHalfWidth;
            GF.moveTo([uF, iF + 1, bF], [FF, 1, FF])
          } else if (IF === Pz) {
            const FF = oF.capSpread * Math.min(1, (AF - IF.fromMs) / 3e3),
              cF = Math.sqrt(Math.random()),
              KF = 2 * Math.random() * Math.PI,
              sF = Math.cos(KF) * cF,
              rF = Math.sin(KF) * cF,
              kF = uF + sF * FF,
              QF = bF + rF * FF,
              YF = oF.capThick,
              zF = iF + oF.capHeight + YF * (1 - cF * cF) * 2;
            GF.setDirections([.7 * sF, .05, .7 * rF], [sF, .2, rF]), GF.moveTo([kF, zF, QF], [YF, YF, YF])
          } else {
            this.ringAngle += 2.39996;
            const FF = Math.cos(this.ringAngle),
              cF = Math.sin(this.ringAngle);
            GF.setDirections([FF, .05, cF], [FF, .1, cF]), GF.moveTo([uF + 2 * FF, iF + .5, bF + 2 * cF], [0, .5, 0])
          }
          GF.emit(sF)
        }
      }
      createStream(FF, cF, IF) {
        const {
          r: KF
        } = IF, sF = Math.max(cF.life[0], KF / 25), AF = cF === Tz ? [.9 * sF, sF] : cF.life, uF = Dz(KF), iF = cF === Tz ? 1 : uF.puffScale, bF = {
          texture: Kz,
          capacity: cF.count + 4,
          minLifeTime: AF[0] / Cz,
          maxLifeTime: AF[1] / Cz,
          minSize: cF.size[0] * iF,
          maxSize: cF.size[1] * iF,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, cF.gravity * Cz * Cz, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: cF.from[0],
            maxColor: cF.from[1]
          }, {
            timeFraction: .6,
            minColor: yz(cF.from[0], cF.to[0]),
            maxColor: yz(cF.from[1], cF.to[1])
          }, {
            timeFraction: 1,
            minColor: cF.to[0],
            maxColor: cF.to[1]
          }],
          blendMode: cF.blend
        };
        if (cF === qz) {
          const FF = uF.capHeight / ((AF[0] + AF[1]) / 2);
          bF.minEmitPower = .9 * FF * Cz, bF.maxEmitPower = 1.05 * FF * Cz, bF.dir1 = [-.1, 1, -.1], bF.dir2 = [.1, 1, .1]
        } else cF === Pz ? (bF.minEmitPower = 1.2, bF.maxEmitPower = 2, bF.dir1 = [-1, .05, -1], bF.dir2 = [1, .2, 1]) : (bF.minEmitPower = 39.583333333333336, bF.maxEmitPower = 41.66666666666667, bF.dir1 = [1, 0, 0], bF.dir2 = [1, 0, 0]);
        return FF.createParticles(bF, {
          pos: IF.at
        })
      }
      disposeCloud(FF) {
        for (const IF of this.streams) {
          var cF;
          null === (cF = IF.particles) || void 0 === cF || cF.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(FF)
      }
    }

    function yz(FF, cF) {
      return [(FF[0] + cF[0]) / 2, (FF[1] + cF[1]) / 2, (FF[2] + cF[2]) / 2, .75 * FF[3]]
    }

    function lz(FF, cF, IF, KF, sF) {
      try {
        FF.playSound(cF, IF, KF, sF)
      } catch (AF) {
        console.error(AF)
      }
    }
    const Hz = {
        capacity: 720,
        perS: 100
      },
      Oz = {
        capacity: 320,
        perS: 44
      };
    class Uz {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(FF, cF) {
        this.zone = {
          centre: [...FF.centre],
          r: FF.r,
          band: FF.band ? [FF.band[0], FF.band[1]] : void 0
        }, this.endsAt = cF
      }
      stop() {
        this.zone = null
      }
      vB(FF, cF) {
        const {
          baf2FalloutMs: IF,
          baf2FalloutAt: KF,
          baf2FalloutR: sF,
          baf2FalloutY: AF
        } = FF;
        IF > 0 && KF && void 0 !== sF ? this.start({
          centre: KF,
          r: sF,
          band: AF
        }, cF + IF) : this.stop()
      }
      perS(FF, cF, IF) {
        const KF = this.zone;
        if (!KF) return 0;
        const sF = this.endsAt - FF;
        return sF <= 0 ? (this.zone = null, 0) : KF.band && (cF[1] < KF.band[0] || cF[1] > KF.band[1]) || Math.hypot(cF[0] - KF.centre[0], cF[2] - KF.centre[2]) > KF.r ? 0 : IF.perS * Math.min(1, sF / 5e3)
      }
    }
    const hz = [5, 7],
      mz = [24, 8, 24],
      nz = .5,
      Zz = 1 / .6,
      jz = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Nz {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oi.isMobile)();
        this.state = new Uz, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(FF) {
          return FF ? Oz : Hz
        }(FF)
      }
      startFallout(FF, cF) {
        this.state.start(FF, cF)
      }
      stopFallout() {
        this.state.stop()
      }
      vB(FF) {
        this.state.vB(FF, performance.now())
      }
      onAfterRender(FF, cF) {
        var IF;
        const KF = performance.now(),
          sF = 0 === this.lastMs ? 0 : Math.min(KF - this.lastMs, 250) / 1e3;
        this.lastMs = KF;
        const AF = this.state.perS(KF, cF, this.tier);
        if (AF <= 0 || !FF.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + AF * sF, AF / 4);
        const uF = Math.floor(this.budget);
        if (uF < 1) return;
        this.budget -= uF;
        const iF = this.at;
        iF[0] = cF[0], iF[1] = cF[1] + 12, iF[2] = cF[2];
        const bF = null !== (IF = this.systems) && void 0 !== IF ? IF : this.create(FF, iF),
          oF = this.amounts;
        oF[0] = 0, oF[1] = 0;
        for (let rF = 0; rF < uF; rF++) oF[Math.random() < .3 ? 1 : 0]++;
        for (let rF = 0; rF < bF.length; rF++) oF[rF] > 0 && (bF[rF].moveTo(iF, mz), bF[rF].emit(oF[rF]))
      }
      dispose() {
        for (const cF of null !== (FF = this.systems) && void 0 !== FF ? FF : []) {
          var FF;
          cF.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(FF, cF) {
        return this.systems = jz.map((IF => {
          let {
            rgba: [KF, sF, AF, uF],
            share: iF
          } = IF;
          const bF = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * iF),
            minLifeTime: hz[0] / Zz,
            maxLifeTime: hz[1] / Zz,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [nz, -1, nz],
            colorGradients: [{
              timeFraction: 0,
              minColor: [KF, sF, AF, 0]
            }, {
              timeFraction: .15,
              minColor: [KF, sF, AF, uF]
            }, {
              timeFraction: .8,
              minColor: [KF, sF, AF, uF]
            }, {
              timeFraction: 1,
              minColor: [KF, sF, AF, 0]
            }],
            blendMode: Gi.g.Standard
          };
          return FF.createParticles(bF, {
            pos: cF,
            half: mz
          })
        })), this.systems
      }
    }
    const wz = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Ez(FF) {
      const cF = /\|rot(\d)/.exec(FF);
      return wz[cF ? Number(cF[1]) : 1]
    }
    var gz = IF(736),
      Wz = IF(41471);
    const vz = new Set(gz.i);

    function FB(FF) {
      if (-2 !== FF.count) return null;
      const cF = gF(FF.item);
      return null !== cF && vz.has(cF) ? cF : null
    }

    function cB(FF) {
      const {
        width: cF,
        height: IF
      } = (0, Wz.g)(FF).hitBoxDimensions;
      return .55 / Math.max(cF, IF)
    }

    function IB(FF, cF, IF) {
      if (!IF) return !1;
      const KF = FF[0] + .5 - cF[0],
        sF = FF[1] + .5 - cF[1],
        AF = FF[2] + .5 - cF[2];
      return KF * KF + sF * sF + AF * AF <= 576
    }

    function KB(FF, cF) {
      return Math.atan2(FF[0], FF[2]) + Math.PI + cF
    }

    function sB(FF, cF) {
      const IF = 2 * Math.PI;
      return (FF + IF * cF / 1e4) % IF
    }
    class AB {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = FF, this.now = cF, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = FF.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(FF, cF) {
        if (0 === this.farms.size) return;
        const IF = this.now(),
          KF = Number.isNaN(this.frameMs) ? 0 : Math.min(IF - this.frameMs, 100);
        this.frameMs = IF, IF - this.checkedMs >= 1e3 && (this.checkedMs = IF, this.check(FF, cF));
        for (const sF of this.farms.values()) sF.shown && sF.running && null !== sF.model && KF > 0 && (sF.spin = sB(sF.spin, KF), sF.model.setPose(sF.feet, KB(sF.front, sF.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const FF of this.farms.values()) this.drop(FF);
        this.farms.clear()
      }
      sync() {
        const FF = new Set;
        for (const cF of this.labels.list()) {
          const IF = FB(cF);
          if (null === IF) continue;
          FF.add(cF.key);
          const KF = this.farms.get(cF.key);
          if ((null === KF || void 0 === KF ? void 0 : KF.mob) === IF) continue;
          KF && this.drop(KF);
          const [sF, AF, uF] = cF.pos;
          this.farms.set(cF.key, {
            pos: cF.pos,
            feet: [sF + .5, AF + 1, uF + .5],
            mob: IF,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [cF, IF] of this.farms) FF.has(cF) || (this.drop(IF), this.farms.delete(cF));
        this.checkedMs = -1 / 0
      }
      check(FF, cF) {
        for (const IF of this.farms.values()) {
          const [KF, sF, AF] = IF.pos, uF = oY(FF, IF.pos);
          null !== uF && tI(uF) === mF && IB(IF.pos, cF, "Air" === oY(FF, [KF, sF + 1, AF])) ? (IF.running = uF.endsWith("|Running"), IF.front = Ez(uF), null === IF.model && (IF.model = FF.createMobModel(IF.mob, cB(IF.mob)), null === IF.model) || (IF.model.setPose(IF.feet, KB(IF.front, IF.spin)), IF.shown || (IF.model.setVisible(!0), IF.shown = !0))) : (IF.shown && null !== IF.model && IF.model.setVisible(!1), IF.shown = !1)
        }
      }
      drop(FF) {
        var cF;
        null === (cF = FF.model) || void 0 === cF || cF.dispose(), FF.model = null, FF.shown = !1
      }
    }
    class uB {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(FF) {
        var cF;
        this.island = FF.baf2ColIsland, this.islandSite = (cF = FF.baf2ColSite) && 8 === cF.length ? {
          spawnXZ: [cF[0], cF[1]],
          coreXZ: [cF[2], cF[3]],
          minXZ: [cF[4], cF[5]],
          maxXZ: [cF[6], cF[7]]
        } : null, this.views = FF.baf2ColList.map((FF => ({
          entry: rc(FF)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(FF) {
        this.status = FF, this.emit()
      }
      onOpen(FF) {
        this.openHeld = FF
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
        return this.views.map((FF => FF.entry))
      }
      entryAtRoot(FF) {
        var cF;
        return null === (cF = this.views.find((cF => {
          let {
            entry: IF
          } = cF;
          return IF.focus[0] === FF[0] && IF.focus[1] === FF[1] + 1 && IF.focus[2] === FF[2]
        }))) || void 0 === cF ? void 0 : cF.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(FF, cF) {
        return zb(this.entries(), FF, cF)
      }
      lookSource() {
        return {
          handles: FF => IK(FF) >= 0 || KK(FF),
          line: (FF, cF) => this.lookLine(FF, cF),
          version: () => this.beamsVersion
        }
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const FF of this.listeners) FF()
      }
    }
    const iB = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((FF => FF / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((FF => [FF, FF + 1, FF + 2, FF, FF + 2, FF + 3]))
    };

    function bB(FF, cF, IF, KF, sF, AF, uF) {
      let iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const bF = Math.cos(iF),
        oF = Math.sin(iF),
        rF = FF.positions.length / 3,
        {
          positions: GF,
          indices: kF
        } = iB;
      for (let QF = 0; QF < GF.length; QF += 3) {
        const iF = GF[QF] * sF,
          rF = GF[QF + 2] * uF;
        FF.positions.push(cF + iF * bF + rF * oF, IF + GF[QF + 1] * AF, KF - iF * oF + rF * bF)
      }
      for (const QF of kF) FF.indices.push(rF + QF)
    }

    function oB(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return cF < 1 ? {
        rgb: FF,
        alpha: cF
      } : {
        rgb: FF,
        alpha: 1,
        opaque: !0
      }
    }
    class rB {
      constructor(FF, cF) {
        this.style = FF, this.perSource = cF, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(FF) {
        this.sources = FF, 0 === FF.length && (this.budget = 0)
      }
      mG(FF, cF, IF) {
        const KF = this.sources.length;
        if (0 !== KF) {
          var sF, AF;
          this.budget = Math.min(this.budget + (sF = KF, AF = this.perSource, Math.min(sF * AF, xb) * cF), 2);
          for (let cF = 0; cF < KF && this.budget >= 1; cF++) {
            const cF = this.sources[this.cursor % KF];
            this.cursor = (this.cursor + 1) % KF;
            if (!(Math.max(Math.abs(cF.x - IF[0]), Math.abs(cF.y - IF[1]), Math.abs(cF.z - IF[2])) > 32)) return this.puff(FF, cF), void this.budget--
          }
        }
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.dispose(), this.particles = null, this.sources = []
      }
      puff(FF, cF) {
        let {
          x: IF,
          y: KF,
          z: sF,
          h: AF,
          faces: uF
        } = cF;
        const iF = function(FF, cF, IF, KF, sF) {
            const [AF, uF, iF] = sF[Math.floor(Math.random() * sF.length)], bF = .04, oF = (FF, cF, IF) => FF > 0 ? cF + IF + bF : FF < 0 ? cF - bF : cF + .1, rF = (FF, cF, IF) => FF > 0 ? cF + IF + bF : FF < 0 ? cF - bF : cF + IF - .1, GF = [oF(AF, FF, 1), oF(uF, cF, KF), oF(iF, IF, 1)], kF = [rF(AF, FF, 1), rF(uF, cF, KF), rF(iF, IF, 1)];
            return {
              pos: [(GF[0] + kF[0]) / 2, (GF[1] + kF[1]) / 2, (GF[2] + kF[2]) / 2],
              half: [(kF[0] - GF[0]) / 2, (kF[1] - GF[1]) / 2, (kF[2] - GF[2]) / 2],
              out: [AF, uF, iF]
            }
          }(IF, KF, sF, AF, uF),
          {
            style: bF
          } = this,
          oF = this.particles ??= FF.createParticles(Az(bF, Math.ceil(bF.count * xb * bF.life[1]) + 4), iF);
        oF.moveTo(iF.pos, iF.half);
        const [rF, GF, kF] = iF.out, QF = bF.spread;
        oF.setDirections([rF - QF, .6 + GF, kF - QF], [rF + QF, 1 + GF, kF + QF]), oF.emit(bF.count)
      }
    }
    const GB = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class kB {
      constructor() {
        this.green = new rB(qb.green, Lb), this.pink = new rB(qb.pink, Cb), this.colliders = [], this.lastMs = 0
      }
      setSources(FF) {
        this.colliders = FF;
        const cF = [],
          IF = [];
        for (const KF of FF) {
          const [FF, sF, AF] = KF.focus;
          cF.push({
            x: FF,
            y: sF - 1,
            z: AF,
            h: 2,
            faces: GB
          });
          for (let cF = 0; cF < 4; cF++) {
            if (!KF.live[cF]) continue;
            const [FF, sF, AF] = uK(KF.focus, cF, EI.LASER_D), [uF, , iF] = AK[cF], bF = GB.filter((FF => FF[0] !== uF || FF[2] !== iF || 0 !== FF[1]));
            IF.push({
              x: FF,
              y: sF,
              z: AF,
              h: 1,
              faces: bF
            })
          }
        }
        this.green.setSources(cF), this.pink.setSources(IF)
      }
      onAfterRender(FF) {
        const cF = performance.now(),
          IF = 0 === this.lastMs ? 0 : Math.min(cF - this.lastMs, 250) / 1e3;
        if (this.lastMs = cF, 0 === this.colliders.length || !FF.particlesEnabled()) return;
        const KF = FF.getCameraPosition();
        this.green.mG(FF, IF, KF), this.pink.mG(FF, IF, KF)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const QB = 1.04,
      YB = oB([1, 120 / 255, 220 / 255]),
      zB = oB([1, .25, .25], .35);
    class BB {
      constructor(FF) {
        this.store = FF, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new kB
      }
      onAfterRender(FF) {
        this.store.version() !== this.builtVersion && this.rebuild(FF);
        const cF = performance.now();
        for (const IF of this.beams) {
          const KF = 1 + .35 * Math.sin(cF / 700 * Math.PI * 2 + IF.phase);
          FF.setGameMesh(IF.mesh, {
            scale: [IF.alongX ? 1 : KF, KF, IF.alongX ? KF : 1]
          })
        }
        this.glow.onAfterRender(FF)
      }
      dispose(FF) {
        this.clear(FF), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(FF) {
        this.clear(FF), this.builtVersion = this.store.version();
        const cF = [];
        for (const {
            entry: IF
          }
          of this.store.colliders()) IF.on && IF.live.some(Boolean) && (this.addBeams(FF, IF), cF.push(IF)), IF.blockers.length > 0 && this.addMarkers(FF, IF);
        this.glow.setSources(cF)
      }
      addBeams(FF, cF) {
        const [IF, KF, sF] = cF.focus, AF = Db - .25, uF = (.25 + Db) / 2;
        for (let iF = 0; iF < 4; iF++) {
          if (!cF.live[iF]) continue;
          const [bF, , oF] = AK[iF], rF = 0 !== bF, GF = {
            positions: [],
            indices: []
          };
          bB(GF, 0, 0, 0, rF ? AF : .2, .2, rF ? .2 : AF);
          const kF = [IF + .5 + bF * uF, KF + .5, sF + .5 + oF * uF],
            QF = FF.createGameMesh(GF, YB, kF);
          this.meshes.push(QF), this.beams.push({
            mesh: QF,
            alongX: rF,
            phase: iF * Math.PI / 2
          })
        }
      }
      addMarkers(FF, cF) {
        const IF = cF.blockers[0],
          KF = {
            positions: [],
            indices: []
          };
        for (const [sF, AF, uF] of cF.blockers) bB(KF, sF - IF[0] + .5, AF - IF[1] + .5, uF - IF[2] + .5, QB, QB, QB);
        this.meshes.push(FF.createGameMesh(KF, zB, IF))
      }
      clear(FF) {
        for (const cF of this.meshes) FF.disposeGameMesh(cF);
        this.meshes = [], this.beams = []
      }
    }
    const JB = [.56, .83, 1],
      SB = [1, .73, .08],
      VB = [1, .25, .25],
      tB = [.85, .85, .85],
      RB = [.3, .45, .6];

    function pB(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const uF = sF / 2,
        iF = sF + AF;
      for (const bF of [-uF, uF])
        for (const sF of [-uF, uF]) bB(FF, cF, IF + bF, KF + sF, iF, AF, AF), bB(FF, cF + bF, IF, KF + sF, AF, iF, AF), bB(FF, cF + bF, IF + sF, KF, AF, AF, iF)
    }

    function fB(FF) {
      return cF => FF.isBlockInLoadedChunk(cF[0], cF[1], cF[2]) && 0 === FF.getBlockId(cF[0], cF[1], cF[2])
    }

    function MB(FF) {
      return FF.map((FF => {
        let {
          free: cF,
          blocked: IF,
          gaps: KF,
          supports: sF
        } = FF;
        return `${cF.join(";")}|${IF.join(";")}|${KF.join(";")}|${sF.join(";")}`
      })).join("/")
    }

    function eB(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const AF = cF[0],
        uF = {
          positions: [],
          indices: []
        };
      for (const [iF, bF, oF] of cF) pB(uF, iF - AF[0] + .5, bF - AF[1] + .5, oF - AF[2] + .5, KF, sF);
      return FF.createGameMesh(uF, IF, AF)
    }
    class DB {
      constructor(FF) {
        this.store = FF, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(FF, cF, IF) {
        var KF;
        const sF = null === (KF = FF.nsF(cF)) || void 0 === KF ? void 0 : KF.name;
        if (sF !== WI && sF !== gI) return void("" !== this.shownKey && this.show(FF, "", []));
        const AF = performance.now();
        if (AF - this.lastCheckMs >= 200 && (this.lastCheckMs = AF, sF === WI ? this.check(FF, IF) : this.preview(FF, IF)), this.pulses.length > 0) {
          const cF = 1 + .12 * Math.sin(AF / 1e3 * 1.25 * Math.PI * 2),
            IF = [cF, cF, cF];
          for (const KF of this.pulses) FF.setGameMesh(KF, {
            scale: IF
          })
        }
      }
      dispose(FF) {
        this.clear(FF), this.shownKey = ""
      }
      check(FF, cF) {
        const IF = fB(FF),
          KF = [];
        for (const {
            entry: AF
          }
          of this.store.colliders()) {
          AF.focus.every(((FF, IF) => Math.abs(FF + .5 - cF[IF]) <= EI.GHOST_REACH)) && KF.push(eb(AF, IF))
        }
        const sF = MB(KF);
        sF !== this.shownKey && this.show(FF, sF, KF)
      }
      preview(FF, cF) {
        const IF = FF.getTargetedBlock(),
          KF = IF ? [IF.CB[0], IF.CB[1], IF.CB[2]] : null,
          sF = null !== KF && KF.every(((FF, IF) => Math.abs(FF + .5 - cF[IF]) <= 8)),
          AF = this.store.site(),
          uF = sF && AF ? function(FF, cF, IF) {
            const KF = sK(FF);
            if (!KF.every(cF)) return null;
            const sF = oK(FF, IF);
            return {
              column: KF,
              spots: eb({
                focus: KF[1],
                lasers: [!1, !1, !1, !1],
                open: sF,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, cF),
              fits: sF.filter(Boolean).length >= EI.MIN_SPOTS
            }
          }(KF, fB(FF), AF) : null,
          iF = uF ? [uF.spots] : [],
          bF = uF ? `preview ${KF.join(",")}|${uF.fits}|${MB(iF)}` : "";
        var oF, rF;
        bF !== this.shownKey && this.show(FF, bF, iF, null !== (oF = null === uF || void 0 === uF ? void 0 : uF.column) && void 0 !== oF ? oF : [], null === (rF = null === uF || void 0 === uF ? void 0 : uF.fits) || void 0 === rF || rF)
      }
      show(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(FF), this.shownKey = cF, KF.length > 0 && this.meshes.push(eB(FF, KF, oB(sF ? tB : VB)));
        for (const {
            free: AF,
            blocked: uF,
            gaps: iF,
            supports: bF
          }
          of IF) {
          for (const [cF, IF, KF] of AF) {
            const sF = {
              positions: [],
              indices: []
            };
            pB(sF, 0, 0, 0);
            const AF = FF.createGameMesh(sF, oB(JB), [cF + .5, IF + .5, KF + .5]);
            this.meshes.push(AF), this.pulses.push(AF)
          }
          uF.length > 0 && this.meshes.push(eB(FF, uF, oB(SB))), iF.length > 0 && this.meshes.push(eB(FF, iF, oB(VB), 1.06, .07)), bF.length > 0 && this.meshes.push(eB(FF, bF, oB(RB)))
        }
      }
      clear(FF) {
        for (const cF of this.meshes) FF.disposeGameMesh(cF);
        this.meshes = [], this.pulses = []
      }
    }
    class LB {
      constructor() {
        this.stored = new Map, this.nu = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(FF) {
        if (!FF.baf2TermOpen) return !1;
        FF.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [cF, IF] of FF.baf2TermItems) IF > 0 ? this.stored.set(cF, IF) : this.stored.delete(cF);
        if (FF.baf2TermHeld && (this.nu = new Map(FF.baf2TermHeld)), this.pending = this.pending.filter((cF => cF.seq > FF.baf2TermAcked)), this.silos = FF.baf2TermSilos, this.readOnly = FF.baf2TermReadOnly, this.pocket = !0 === FF.baf2TermPocket, FF.baf2TermReset) this.resort();
        else {
          const FF = new Set(this.order);
          for (const cF of this.stored.keys()) FF.has(cF) || this.order.push(cF)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((FF, cF) => this.amount(cF) - this.amount(FF) || FF.localeCompare(cF))), this.changed()
      }
      take(FF, cF) {
        const IF = ic(FF, this.amount(cF));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: cF,
          amount: IF,
          put: !1
        }), this.recents = [cF, ...this.recents.filter((FF => FF !== cF))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: FF,
          baf2TerminalItem: cF
        }
      }
      put(FF, cF) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: cF,
          amount: ic(FF, this.heldAmount(cF)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: FF,
          baf2TerminalItem: cF
        }
      }
      putAll() {
        this.seq++;
        for (const FF of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: FF,
          amount: this.heldAmount(FF),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(FF) {
        var cF;
        let IF = null !== (cF = this.stored.get(FF)) && void 0 !== cF ? cF : 0;
        for (const KF of this.pending) KF.item === FF && (IF += KF.put ? KF.amount : -KF.amount);
        return Math.max(0, IF)
      }
      heldAmount(FF) {
        var cF;
        let IF = null !== (cF = this.nu.get(FF)) && void 0 !== cF ? cF : 0;
        for (const KF of this.pending) KF.put && KF.item === FF && (IF -= KF.amount);
        return Math.max(0, IF)
      }
      heldItems() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((cF => cF === FF || this.heldAmount(cF) > 0))
      }
      items() {
        return this.order.filter((FF => this.amount(FF) > 0))
      }
      recent() {
        return this.recents.filter((FF => this.amount(FF) > 0))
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
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      changed() {
        this.version++;
        for (const FF of this.listeners) FF()
      }
    }
    var CB = IF(41416);
    const xB = {
      isBlock: FF => void 0 !== LF.g[FF],
      harvestType: FF => {
        var cF;
        return null === (cF = LF.g[FF]) || void 0 === cF ? void 0 : cF.harvestType
      },
      harvestLevel: FF => {
        var cF;
        return null === (cF = LF.g[FF]) || void 0 === cF ? void 0 : cF.harvestLevel
      },
      dropsNothing: FF => {
        var cF;
        return null === (null === (cF = LF.g[FF]) || void 0 === cF ? void 0 : cF.drops)
      },
      displayName: FF => {
        var cF;
        return null === (cF = Lu.m[FF]) || void 0 === cF ? void 0 : cF.displayName
      },
      description: FF => {
        var cF;
        return null === (cF = Lu.m[FF]) || void 0 === cF ? void 0 : cF.description
      },
      harvests: FF => {
        var cF;
        return null === (cF = Lu.m[FF]) || void 0 === cF ? void 0 : cF.harvests
      },
      level: FF => {
        var cF;
        return null === (cF = Lu.m[FF]) || void 0 === cF ? void 0 : cF.level
      }
    };

    function aB(FF, cF, IF) {
      return function(FF, cF, IF, KF) {
        var sF, AF;
        const uF = cF.split("|")[0],
          iF = FF.isBlock(cF) ? cF : FF.isBlock(uF) ? uF : null;
        if (null === iF || "rock" !== FF.harvestType(iF) || FF.dropsNothing(iF) && !eK.has(uF)) return null;
        const bF = IF && "rock" === FF.harvests(IF) ? null !== (sF = FF.level(IF)) && void 0 !== sF ? sF : 0 : null,
          oF = null !== (AF = null !== KF && void 0 !== KF ? KF : FF.harvestLevel(iF)) && void 0 !== AF ? AF : 0;
        return (null !== bF ? oF <= bF : 0 === FF.harvestLevel(iF)) ? null : BK(FF, oF)
      }(xB, FF, cF, IF)
    }

    function qB(FF, cF) {
      return function(FF, cF, IF) {
        if (cF === zK[0]) return [(0, hF.ze)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, hF.M.whiteUiText)];
        const KF = IF.split("|")[0],
          sF = FF.isBlock(KF) ? FF.displayName(KF) : void 0,
          AF = "string" === typeof sF ? sF : sF && "translationKey" in sF ? `$t(${sF.translationKey})` : KF;
        return [(0, hF.ze)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: AF
          }
        }, hF.M.whiteUiText), (0, hF.ze)({
          translationKey: `item:${(0,hF.Xe)(cF)}`
        }, hF.M.yellowUiText)]
      }(xB, FF, cF)
    }
    const PB = "buildAFactory2Game:";
    const TB = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function dB(FF) {
      return FF.endsWith(" Ore")
    }
    const XB = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      yB = [],
      lB = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: XB,
        plan: null,
        atomic: yB
      },
      HB = "buildAFactory2Game:",
      OB = new Set(["Splitter", "Sorting Gate"]),
      UB = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class hB {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = FF, this.planAt = cF, this.tierOf = IF, this.Ur = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.nu = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = lB, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(FF, cF, IF) {
        var KF, sF, AF;
        let uF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const iF = null !== (KF = null === (sF = FF.nsF(cF)) || void 0 === sF ? void 0 : sF.name) && void 0 !== KF ? KF : null,
          bF = FF.isPlayerCrouching(cF),
          oF = 0 === IF ? null : this.resolve(FF, IF),
          rF = null !== oF && null !== uF && OB.has(oF.rootName) && function(FF, cF) {
            return UB.some((IF => {
              let [KF, sF] = IF;
              const AF = FF.getBlockId(cF[0] + KF, cF[1], cF[2] + sF);
              return 0 !== AF && "Express Belt" === FF.getMetaInfo(AF).rootName
            }))
          }(FF, uF),
          GF = this.updatePlan(0 === IF ? null : uF),
          kF = this.tierOf(),
          QF = null === uF ? null : (0, CB.d)(IF),
          YF = null !== QF && null !== uF && (0, CB.h)(function(FF) {
            return (cF, IF, KF) => FF.getBlockId(cF, IF, KF)
          }(FF), uF[0], uF[1], uF[2], QF),
          zF = this.readAfloat(FF, IF, uF);
        if (IF === this.Ur && YF === this.missesMaker && zF === this.afloat && iF === this.nu && bF === this.crouching && rF === this.express && kF === this.tier && !GF && (!this.targetsLive || !this.liveMoved(uF))) return;
        this.Ur = IF, this.missesMaker = YF, this.afloat = zF, this.nu = iF, this.crouching = bF, this.express = rF;
        const BF = rF && oF ? function(FF) {
          if (null === FF.info) return null;
          return FF.express ??= {
            ...FF.info,
            detail: `${HB}lookKeepsUpExpress`,
            detailItem: null
          }, FF.express
        }(oF) : null !== oF && YF && null !== QF ? this.besideMaker(oF, IF, QF) : null !== oF && zF ? this.hanging(oF) : null !== (AF = null === oF || void 0 === oF ? void 0 : oF.info) && void 0 !== AF ? AF : null;
        this.tier = kF;
        const JF = oF && BF ? function(FF, cF) {
          var IF, KF;
          const sF = LF.g[FF];
          if (!FF.endsWith(" Ore") || "rock" !== (null === sF || void 0 === sF ? void 0 : sF.harvestType) || 0 === sF.harvestLevel) return null;
          const AF = null !== (IF = sF.harvestLevel) && void 0 !== IF ? IF : 0,
            uF = cF ? Lu.m[cF] : void 0;
          if ("rock" === (null === uF || void 0 === uF ? void 0 : uF.harvests) && (null !== (KF = uF.level) && void 0 !== KF ? KF : 0) >= AF) return null;
          const iF = (bF = AF, BK(xB, bF));
          var bF;
          if (null === iF) return null;
          const oF = (0, Os.b)(iF),
            rF = /^[AEIOU]/.test(iF) ? "An" : "";
          if ("rock" === (null === uF || void 0 === uF ? void 0 : uF.harvests) && cF) return {
            key: `${HB}lookToolTooWeak${rF}`,
            nu: (0, Os.b)(cF),
            needed: oF
          };
          return {
            key: iF === zK[0] ? `${HB}lookNeedAnyPickaxe` : `${HB}lookNeedPickaxe${rF}`,
            nu: null,
            needed: oF
          }
        }(oF.rootName, iF) : null;
        this.targetsLive = !0 === (null === oF || void 0 === oF ? void 0 : oF.live) && null !== uF;
        let SF = null;
        this.targetsLive && oF && uF && this.live && (this.livePos[0] = uF[0], this.livePos[1] = uF[1], this.livePos[2] = uF[2], this.liveVersion = this.live.version(), SF = this.live.line(oF.rootName, uF));
        const VF = null === BF ? XB : function(FF, cF, IF) {
            const KF = function(FF, cF, IF) {
              const KF = pI(FF);
              if (null === KF) return null;
              const sF = `${PB}lookPortMode_${KF}`,
                AF = CK(cF);
              if (AF && IF) return {
                mode: null,
                detail: sF,
                next: `${PB}lookWrenchPickUp`,
                nextState: null
              };
              const uF = fI(FF),
                iF = null === uF ? null : pI(uF);
              return null === iF ? {
                mode: null,
                detail: sF,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: sF,
                next: AF ? `${PB}lookWrenchNext` : `${PB}lookPortWrench`,
                nextState: `${PB}lookPortState_${iF}`
              }
            }(FF, cF, IF);
            if (null !== KF) return KF;
            const sF = mK(FF, cF, IF);
            return null === sF.mode && null === sF.next ? XB : sF
          }(FF.blockIdToBlockName(IF), iF, bF),
          tF = this.plan,
          RF = oF && BF ? this.rowsOf(oF.rootName, kF) : yB,
          pF = this.snapshot;
        if (!(null === BF ? !pF.visible : pF.visible && BF === pF.info && (fF = JF, MF = pF.tool, fF === MF || null !== fF && null !== MF && fF.key === MF.key && fF.nu === MF.nu && fF.needed === MF.needed) && function(FF, cF) {
            return FF === cF || null !== FF && null !== cF && FF.key === cF.key && JSON.stringify([FF.params, FF.keys]) === JSON.stringify([cF.params, cF.keys])
          }(SF, pF.live) && function(FF, cF) {
            return FF.mode === cF.mode && FF.detail === cF.detail && FF.next === cF.next && FF.nextState === cF.nextState
          }(VF, pF.wrench) && tY(tF, pF.plan) && RF === pF.atomic)) {
          var fF, MF;
          this.snapshot = null === BF ? {
            ...pF,
            visible: !1
          } : {
            info: BF,
            visible: !0,
            tool: JF,
            live: SF,
            wrench: VF,
            plan: tF,
            atomic: RF
          };
          for (const FF of this.listeners) FF()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = lB, this.Ur = 0, this.nu = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(FF, cF, IF) {
        if (null === IF || 0 === cF || !iF() || !dB(this.resolve(FF, cF).rootName)) return !1;
        const KF = `${IF[0]},${IF[1]},${IF[2]},${cF}`,
          sF = performance.now();
        return KF === this.afloatKey && sF - this.afloatAt < mB ? this.afloat : (this.afloatKey = KF, this.afloatAt = sF, function(FF, cF) {
          for (const [IF, KF, sF] of TB) {
            const AF = cF(FF[0] + IF, FF[1] + KF, FF[2] + sF);
            if (void 0 === AF || null !== AF && !dB(AF)) return !1
          }
          return !0
        }(IF, ((cF, IF, KF) => function(FF, cF, IF, KF) {
          if (!FF.isBlockInLoadedChunk(cF, IF, KF)) return;
          const sF = FF.getBlockId(cF, IF, KF);
          return 0 === sF ? null : FF.getMetaInfo(sF).rootName
        }(FF, cF, IF, KF))))
      }
      liveMoved(FF) {
        var cF;
        const {
          livePos: IF
        } = this;
        return null === FF || FF[0] !== IF[0] || FF[1] !== IF[1] || FF[2] !== IF[2] || (null === (cF = this.live) || void 0 === cF ? void 0 : cF.version()) !== this.liveVersion
      }
      updatePlan(FF) {
        const cF = null === FF ? "" : FF.join(","),
          IF = performance.now();
        if (cF === this.planPos && IF - this.planMs < 250) return !1;
        this.planPos = cF, this.planMs = IF;
        const KF = null === FF ? null : this.planAt([FF[0], FF[1], FF[2]]),
          sF = !tY(KF, this.plan);
        return this.plan = KF, sF
      }
      besideMaker(FF, cF, IF) {
        let {
          info: KF
        } = FF;
        if (null === KF) return null;
        let sF = this.besideMakerById.get(cF);
        if (void 0 === sF) {
          const FF = "cryo" === IF ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          sF = {
            ...KF,
            detail: `${HB}${FF}`,
            detailItem: null
          }, this.besideMakerById.set(cF, sF)
        }
        return sF
      }
      hanging(FF) {
        let {
          info: cF,
          rootName: IF
        } = FF;
        if (null === cF) return null;
        let KF = this.afloatByRoot.get(IF);
        return void 0 === KF && (KF = {
          ...cF,
          detail: `${HB}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(IF, KF)), KF
      }
      rowsOf(FF, cF) {
        if (null === cF) return yB;
        const IF = `${FF}|${cF}`;
        let KF = this.rowsByKey.get(IF);
        if (void 0 === KF) {
          const sF = function(FF, cF) {
            var IF;
            if (!(FF in fc)) return [];
            const KF = null !== (IF = Mc[FF]) && void 0 !== IF ? IF : [],
              sF = new Map;
            for (const uF of fA(FF, cF))
              if ((KF.includes(uF) || pA(uF.output) && tA(uF.output) > Kc(FF)) && tA(uF.output) <= cF) {
                var AF;
                const FF = null !== (AF = sF.get(uF.output)) && void 0 !== AF ? AF : [];
                FF.push(uF.input), sF.set(uF.output, FF)
              } return eA([...sF], (FF => {
              let [cF] = FF;
              return -tA(cF)
            })).map((FF => {
              let [cF, IF] = FF;
              return {
                output: cF,
                inputs: IF
              }
            }))
          }(FF, cF);
          KF = sF.length > 0 ? sF : yB, this.rowsByKey.set(IF, KF)
        }
        return KF
      }
      resolve(FF, cF) {
        const {
          rootId: IF,
          rootName: KF
        } = FF.getMetaInfo(cF), sF = (0, sI.h)(KF) ? cF : IF;
        let AF = this.byRootId.get(sF);
        const uF = iF();
        if (void 0 === AF || AF.nuclear !== uF) {
          var bF;
          const IF = function(FF) {
            return fK(xB, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF)
          }(KF, FF.blockIdToBlockName(cF));
          AF = {
            info: IF,
            rootName: KF,
            live: null !== IF && !0 === (null === (bF = this.live) || void 0 === bF ? void 0 : bF.handles(KF)),
            nuclear: uF
          }, this.byRootId.set(sF, AF)
        }
        return AF
      }
    }
    const mB = 500;
    const nB = (0, KF.memo)((function(FF) {
        var cF, IF;
        let {
          store: sF
        } = FF;
        const {
          t: AF
        } = (0, Gs.F)(), [uF, iF] = (0, KF.useState)((() => sF.get()));
        (0, KF.useEffect)((() => (iF(sF.get()), sF.subscribe((() => {
          iF(sF.get())
        })))), [sF]);
        const {
          openInGameMenuName: bF,
          openEverythingMenuName: oF,
          isTouchScreen: rF
        } = (0, ss.n)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: GF,
          tool: kF,
          live: QF,
          wrench: YF,
          atomic: zF
        } = uF, BF = uF.visible && null === bF && null === oF;
        if (null === GF) return null;
        const JF = null !== YF.detail ? AF(YF.detail) : null !== (cF = uF.plan) && void 0 !== cF && cF.ctrl ? AF("buildAFactory2Game:lookPlanCtrl") : null !== GF.detail ? AF(GF.detail, null === GF.detailItem ? void 0 : {
          item: AF(GF.detailItem)
        }) : null;
        return (0, iA.jsxs)("div", {
          className: is()("Baf2LookTarget", {
            Visible: BF
          }),
          "aria-hidden": !BF,
          children: [(0, iA.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: AF(GF.name)
          }), null !== uF.plan && (0, iA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AF(uF.plan.key, {
              kind: AF(uF.plan.kindKey),
              w: String(uF.plan.w),
              h: String(uF.plan.h),
              d: String(uF.plan.d),
              count: String(uF.plan.count)
            })
          }), void 0 !== (null === (IF = uF.plan) || void 0 === IF ? void 0 : IF.why) && (0, iA.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: AF(uF.plan.why)
          }), null !== YF.mode && (0, iA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AF(YF.mode)
          }), null !== kF ? (0, iA.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: AF(kF.key, {
              item: AF(kF.needed),
              nu: null === kF.nu ? "" : AF(kF.nu)
            })
          }) : null !== QF ? (0, iA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AF(QF.key, Pb(AF, QF))
          }) : null !== JF && (0, iA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: JF
          }), zF.length > 0 && (0, iA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AF("buildAFactory2Game:lookAtomicRecipes", {
              list: zF.map((FF => {
                let {
                  output: cF,
                  inputs: IF
                } = FF;
                const KF = IF.length > 1 ? ` ${AF("buildAFactory2Game:recipeMore",{count:String(IF.length-1)})}` : "";
                return `${AF((0,Os.b)(IF[0]))}${KF} \u2192 ${AF((0,Os.b)(cF))}`
              })).join(", ")
            })
          }), null !== YF.next && (0, iA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AF(YF.next, {
              state: null === YF.nextState ? "" : AF(YF.nextState),
              use: AF(rF ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      ZB = [],
      jB = [
        [0, -1, 0]
      ];

    function NB(FF) {
      const cF = [FF];
      for (let IF = 1; IF <= 4; IF++) IF > 1 && cF.push(`${FF}|meta|rot${IF}`), cF.push(`${FF}|meta|rot${IF}|Running`);
      return cF
    }

    function wB(FF, cF) {
      return [Math.floor(FF[0] / cF), Math.floor(FF[1] / cF), Math.floor(FF[2] / cF)]
    }

    function EB(FF, cF, IF) {
      return `${FF},${cF},${IF}`
    }

    function gB(FF) {
      const cF = FF.split("|")[0];
      if (!vc(cF)) return ZB;
      const IF = fc[cF];
      if (nc(IF)) return jB;
      const KF = Ez(FF);
      return Zc(IF) ? [
        [-KF[0], -KF[1], -KF[2]]
      ] : bs(IF) ? function(FF, cF) {
        const IF = FF[0] - 2 * cF[0],
          KF = FF[2] - 2 * cF[2],
          sF = [];
        for (let AF = -1; AF <= 1; AF++)
          for (let cF = -1; cF <= 1; cF++) sF.push([IF + AF, FF[1], KF + cF]);
        return sF
      }([0, 0, 0], KF) : ZB
    }
    const WB = [.5, .5, .5],
      vB = [.2, .8, .3],
      FJ = [.45, 1, .5];
    class cJ {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(FF) {
        this.indexed = !0;
        for (const cF of Jc)
          for (const IF of NB(cF)) {
            const cF = FF.blockNameToBlockId(IF, !0),
              KF = gB(IF);
            null !== cF && KF.length > 0 && (this.offsetsList.push(KF), this.offsetsIndexById[cF] = this.offsetsList.length)
          }
      }
      onAfterRender(FF, cF) {
        this.indexed || this.index(FF);
        const IF = performance.now();
        if (IF - this.lastCheckMs < 100) return;
        this.lastCheckMs = IF, this.checks++;
        const KF = nQ.g.qG,
          [sF, AF, uF] = wB(cF, KF);
        let iF = !1;
        const bF = [];
        let oF = 0;
        for (let rF = sF - 2; rF <= sF + 2; rF++)
          for (let cF = AF - 1; cF <= AF + 1; cF++)
            for (let sF = uF - 2; sF <= uF + 2; sF++) {
              const AF = oF++,
                uF = EB(rF, cF, sF),
                GF = FF.getChunkVersion(rF, cF, sF);
              let kF = this.chunks.get(uF);
              null !== GF ? (kF || (kF = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(uF, kF)), kF.seenAt = this.checks, kF.checkedVersion !== GF && (kF.checkedVersion = GF, iF = !0), kF.scannedVersion !== GF && IF - kF.scannedAt >= 500 && bF.push({
                slot: AF,
                entry: kF,
                origin: [rF * KF, cF * KF, sF * KF]
              })) : (iF ||= void 0 !== kF, this.chunks.delete(uF))
            }
        this.scanDue(FF, bF) && (iF = !0);
        for (const [rF, GF] of this.chunks) GF.seenAt !== this.checks && (iF ||= GF.machines.length > 0, this.chunks.delete(rF));
        for (const rF of this.chunks.values())
          for (const [cF, IF, KF] of rF.cellChunks)(Math.abs(cF - sF) > 2 || Math.abs(IF - AF) > 1 || Math.abs(KF - uF) > 2) && this.watchCellChunk(FF, cF, IF, KF) && (iF = !0);
        for (const [rF, GF] of this.cellChunks) GF.seenAt !== this.checks && this.cellChunks.delete(rF);
        iF && this.refresh(FF)
      }
      dispose(FF) {
        this.clearMeshes(FF), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(FF, cF) {
        const IF = Math.max(cF.findIndex((FF => {
          let {
            slot: cF
          } = FF;
          return cF >= this.scanFrom
        })), 0);
        let KF = 96;
        for (let sF = 0; sF < cF.length; sF++) {
          const {
            slot: AF,
            entry: uF,
            origin: iF
          } = cF[(IF + sF) % cF.length];
          if (KF -= this.scan(FF, uF, iF), KF <= 0) {
            this.scanFrom = AF + 1;
            break
          }
        }
        return cF.length > 0
      }
      scan(FF, cF, IF) {
        let [KF, sF, AF] = IF;
        const uF = nQ.g.qG,
          iF = this.hits;
        iF.length = 0;
        const bF = FF.scanBlocks(KF, sF, AF, KF + uF, sF + uF, AF + uF, this.offsetsIndexById, iF),
          oF = [];
        for (let rF = 0; rF < iF.length; rF += 4) oF.push({
          pos: [iF[rF], iF[rF + 1], iF[rF + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[iF[rF + 3]] - 1]
        });
        return cF.machines = oF, cF.cellChunks = function(FF, cF) {
          const IF = new Set,
            KF = [];
          for (const {
              pos: sF,
              offsets: AF
            }
            of FF)
            for (const [FF, uF, iF] of AF) {
              const AF = wB([sF[0] + FF, sF[1] + uF, sF[2] + iF], cF),
                bF = EB(...AF);
              IF.has(bF) || (IF.add(bF), KF.push(AF))
            }
          return KF
        }(oF, uF), cF.scannedVersion = cF.checkedVersion, cF.scannedAt = performance.now(), Math.max(bF, 1)
      }
      watchCellChunk(FF, cF, IF, KF) {
        const sF = EB(cF, IF, KF),
          AF = FF.getChunkVersion(cF, IF, KF),
          uF = this.cellChunks.get(sF);
        return null === AF ? this.cellChunks.delete(sF) : (null === uF || void 0 === uF ? void 0 : uF.version) === AF ? (uF.seenAt = this.checks, !1) : (this.cellChunks.set(sF, {
          version: AF,
          seenAt: this.checks
        }), !0)
      }
      refresh(FF) {
        const cF = function(FF, cF) {
            const IF = new Set,
              KF = [];
            for (const {
                pos: sF,
                offsets: AF
              }
              of FF)
              for (const [FF, uF, iF] of AF) {
                const AF = sF[0] + FF,
                  bF = sF[1] + uF,
                  oF = sF[2] + iF,
                  rF = `${AF},${bF},${oF}`;
                IF.has(rF) || (IF.add(rF), cF(AF, bF, oF) && KF.push([AF, bF, oF]))
              }
            return KF
          }([...this.chunks.values()].flatMap((FF => FF.machines)), ((cF, IF, KF) => FF.isBlockInLoadedChunk(cF, IF, KF) && 0 === FF.getBlockId(cF, IF, KF))),
          IF = cF.join(";");
        IF !== this.shownKey && (this.shownKey = IF, this.clearMeshes(FF), cF.length > 0 && (this.meshes = [this.build(FF, cF, !1), this.build(FF, cF, !0)]))
      }
      build(FF, cF, IF) {
        const KF = cF[0],
          sF = [],
          AF = [];
        for (const [uF, iF, bF] of cF)(0, ZQ.d)(sF, AF, [uF - KF[0] + .5, iF - KF[1] + .5, bF - KF[2] + .5], WB, IF);
        return FF.createGameMesh({
          positions: sF,
          indices: AF
        }, {
          rgb: IF ? FJ : vB,
          alpha: .4
        }, KF)
      }
      clearMeshes(FF) {
        for (const cF of this.meshes) FF.disposeGameMesh(cF);
        this.meshes = []
      }
    }
    const IJ = 1 / .6,
      KJ = 200,
      sJ = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      AJ = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      uJ = 2 * Math.PI / 3;
    class iJ {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sJ;
        this.style = FF, this.particles = null, this.points = new Float32Array(800), this.budget = KJ, this.lastMs = 0
      }
      static blade() {
        return new iJ(AJ)
      }
      vB(FF, cF) {
        const IF = Math.min(cF.arcStruck, cF.arcPoints.length);
        this.draw(FF, [cF.arcFrom, ...cF.arcPoints], cF.arcPoints.slice(0, IF))
      }
      onBlade(FF, cF) {
        const [IF, KF, sF] = cF.bladeCentre, [AF, uF] = cF.bladeFacing, iF = IF - 1.5 * AF, bF = sF - 1.5 * uF, oF = Math.atan2(uF, AF), rF = [];
        for (let GF = 0; GF <= 8; GF++) {
          const FF = oF - uJ / 2 + uJ * GF / 8;
          rF.push([iF + 2.5 * Math.cos(FF), KF, bF + 2.5 * Math.sin(FF)])
        }
        this.draw(FF, rF, cF.bladeStruck)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
      draw(FF, cF, IF) {
        if (!FF.particlesEnabled() || cF.length < 2) return;
        const KF = performance.now();
        this.budget = Math.min(KJ, this.budget + (KF - this.lastMs) / 1e3 * KJ), this.lastMs = KF;
        const sF = [];
        let AF = 0,
          uF = cF[0];
        for (const JF of cF.slice(1)) {
          const FF = Math.min(48, Math.round(Math.hypot(JF[0] - uF[0], JF[1] - uF[1], JF[2] - uF[2]) * this.style.perBlock));
          sF.push([uF, JF, FF]), AF += FF, uF = JF
        }
        const iF = IF.length;
        AF += 10 * iF;
        const bF = AF > this.budget ? this.budget / AF : 1;
        if (0 === AF || bF * AF < 1) return;
        const oF = cF[0],
          [rF, GF, kF] = oF,
          QF = this.points;
        let YF = 0;
        const zF = (FF, cF, IF, KF) => {
          const sF = 4 * YF;
          QF[sF] = FF - rF, QF[sF + 1] = cF - GF, QF[sF + 2] = IF - kF, QF[sF + 3] = KF, YF++
        };
        sF.forEach(((FF, cF) => {
          let [IF, KF, sF] = FF;
          const AF = Math.min(Math.floor(sF * bF), KJ - YF),
            uF = Math.hypot(KF[0] - IF[0], KF[1] - IF[1], KF[2] - IF[2]),
            iF = 0 === cF && uF > 0 ? Math.min(.5, .1 * uF) / uF : 0;
          for (let bF = 0; bF < AF; bF++) {
            const FF = iF + (bF + .5) / AF * (1 - iF);
            zF(IF[0] + (KF[0] - IF[0]) * FF, IF[1] + (KF[1] - IF[1]) * FF, IF[2] + (KF[2] - IF[2]) * FF, .15)
          }
        }));
        const BF = Math.floor(10 * bF);
        for (let JF = 0; JF < iF; JF++) {
          const [FF, cF, KF] = IF[JF];
          for (let IF = 0; IF < BF && YF < KJ; IF++) zF(FF, cF, KF, 2.5)
        }
        this.budget -= YF, this.particles ??= FF.createParticles(function(FF) {
          const [cF, IF] = FF.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: FF.life[0] / IJ,
            maxLifeTime: FF.life[1] / IJ,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [cF[0], cF[1], cF[2], 1],
              maxColor: [IF[0], IF[1], IF[2], 1]
            }, {
              timeFraction: 1,
              minColor: [cF[0], cF[1], cF[2], 0],
              maxColor: [IF[0], IF[1], IF[2], 0]
            }],
            blendMode: Gi.g.Add
          }
        }(this.style), {
          pos: oF
        }), this.particles.emitPoints(oF, QF, YF)
      }
    }
    const bJ = new Set(["Sky Spring"]);

    function oJ(FF, cF, IF) {
      const KF = FF.split("|")[0];
      return "Air" !== cF || IF || ! function(FF) {
        const cF = FF.split("|")[0];
        return void 0 !== Ec[cF] || bJ.has(cF)
      }(KF) ? null : FF
    }
    class rJ {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(FF) {
        const cF = FF - this.lastTapAt >= 300;
        return this.lastTapAt = FF, cF
      }
    }
    class GJ {
      constructor() {
        this.presses = new rJ, this.predicted = null
      }
      tap(FF, cF) {
        const IF = this.presses.isNewPress(cF);
        return IF && (this.predicted = {
          station: FF,
          at: cF
        }), IF
      }
      consumeServerOpen(FF, cF) {
        const IF = this.predicted;
        return !(null === IF || IF.station !== FF || cF - IF.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class kJ {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(FF, cF) {
        return FF && (this.thrustAt = cF), cF - this.thrustAt < 200
      }
    }
    const QJ = [.1, .05, .1],
      YJ = {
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
        blendMode: Gi.g.OneOne
      };
    class zJ {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new kJ, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      vB(FF, cF) {
        for (const [IF, KF] of cF.baf2JetFlames) FF.isLocalPlayer(IF) || (KF ? this.lit.add(IF) : this.lit.delete(IF))
      }
      onAfterRender(FF, cF) {
        const IF = performance.now(),
          KF = this.hold.lit(this.selfThrusting(FF, cF), IF);
        for (const [sF, AF] of this.flames)(sF === cF ? KF : this.lit.has(sF)) || this.setEmitting(AF, !1), sF === cF || FF.getPositionView(sF) ? !AF.emitting && IF - AF.offAt >= 1300 && (AF.particles.stop(), this.flames.delete(sF)) : (AF.particles.dispose(), this.flames.delete(sF), this.lit.delete(sF));
        KF && this.draw(FF, cF, cF);
        for (const sF of this.lit) this.draw(FF, cF, sF)
      }
      dispose() {
        for (const FF of this.flames.values()) FF.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(FF, cF) {
        var IF;
        const KF = FF.getLocalPlayerMovement();
        return !!KF && (null !== (sF = {
          option: null !== (IF = FF.getClientOption(cF, "jumpHoldThrust")) && void 0 !== IF ? IF : null,
          jumping: KF.jumpHeld,
          onGround: KF.onGround,
          alive: FF.isAlive(cF)
        }).option && sF.option.maxUpSpeed >= 0 && sF.jumping && !sF.onGround && sF.alive);
        var sF
      }
      draw(FF, cF, IF) {
        var KF, sF;
        const AF = this.pos;
        if (!FF.readDrawnPosition(IF, AF)) return;
        const uF = FF.readDrawnPosition(cF, this.camera) ? this.camera : AF;
        if (!((AF[0] - uF[0]) ** 2 + (AF[1] - uF[1]) ** 2 + (AF[2] - uF[2]) ** 2 < 1600) || !FF.particlesEnabled()) {
          const FF = this.flames.get(IF);
          return void(FF && this.setEmitting(FF, !1))
        }
        const iF = null !== (KF = this.flames.get(IF)) && void 0 !== KF ? KF : this.create(FF, IF, AF),
          bF = null !== (sF = FF.getDrawnHeading(IF)) && void 0 !== sF ? sF : 0,
          oF = this.at;
        oF[0] = AF[0] - .35 * Math.sin(bF), oF[1] = AF[1] + 1.05, oF[2] = AF[2] - .35 * Math.cos(bF), iF.particles.moveTo(oF), this.setEmitting(iF, !0)
      }
      setEmitting(FF, cF) {
        FF.emitting !== cF && (FF.emitting = cF, cF || (FF.offAt = performance.now()), FF.particles.setEmitRate(cF ? 60 : 0))
      }
      create(FF, cF, IF) {
        const KF = {
          particles: FF.createParticles(YJ, {
            pos: IF,
            half: QJ
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(cF, KF), KF
      }
    }

    function BJ(FF) {
      return "Reactor Frame" === jI("reactor", FF)
    }

    function JJ(FF) {
      return LI("reactor", FF) && !BJ(FF) && (FF.startsWith("Reactor Glass") || FF.startsWith("Reactor Port"))
    }
    const SJ = "baf2Goal";
    class VJ {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Ss.k.subscribe("setDirectionArrow", (FF => {
          let {
            id: cF,
            position: IF
          } = FF;
          cF === SJ && (this.goal = IF, this.checkedAt = -1 / 0)
        })), Ss.k.subscribe("clearDirectionArrow", (FF => {
          let {
            id: cF
          } = FF;
          null !== cF && cF !== SJ || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const FF of this.subs) Ss.k.unsubscribe(FF)
      }
      sideOf(FF, cF, IF, KF) {
        const sF = this.goal;
        if (!sF) return 0;
        IF - this.checkedAt > 1e3 && (this.checkedAt = IF, this.open = function(FF, cF) {
          const [IF, KF, sF] = FF.map(Math.floor);
          if (!JJ(cF(IF, KF, sF))) return null;
          for (const [AF, uF] of [
              [1, 0],
              [0, 1]
            ]) {
            const FF = cF(IF + AF, KF, sF + uF),
              iF = cF(IF - AF, KF, sF - uF);
            if (BJ(iF) && JJ(FF)) return [AF, 0, uF];
            if (BJ(FF) && JJ(iF)) return [0 - AF, 0, 0 - uF]
          }
          return null
        }(sF, ((cF, IF, KF) => FF.blockIdToBlockName(FF.getBlockId(cF, IF, KF)))));
        const AF = this.open;
        if (!AF) return 0;
        const uF = KF(sF);
        if (Math.abs(uF.x - cF.x) > .05 || Math.abs(uF.y - cF.y) > .05) return 0;
        const iF = KF([sF[0] + AF[0], sF[1], sF[2] + AF[2]]).x - uF.x;
        return Math.abs(iF) < .3 ? 0 : iF > 0 ? 1 : -1
      }
    }
    class tJ {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new VJ, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.lY = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.GV = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((FF => {
          for (const cF of FF) cF.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(cF.target, cF.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.lY || this.clear()
        }, window.addEventListener("resize", this.GV)
      }
      onAfterRender(FF, cF) {
        var IF;
        this.api = FF, this.project = null !== (IF = null === cF || void 0 === cF ? void 0 : cF.projectWorldPosToScreenPos) && void 0 !== IF ? IF : null, this.queued || this.lY || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.lY = !0;
        for (const FF of this.moved.keys()) FF.style.transform = "";
        this.moved.clear();
        for (const FF of this.sideLabels.keys()) FF.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.GV)
      }
      clear() {
        for (const AF of this.moved.keys()) AF.isConnected || this.moved.delete(AF);
        for (const AF of this.sideLabels.keys()) AF.isConnected || this.sideLabels.delete(AF);
        if (0 === this.arrows.length) return;
        const FF = performance.now(),
          cF = FF - this.refreshedAt > 1e3;
        cF && (this.refreshedAt = FF, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const IF = this.trackerBox(),
          KF = this.barsBox(),
          sF = this.toastBox(cF);
        (IF || KF || sF) && cF && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let AF = 0; AF < this.arrows.length; AF++) {
          const cF = this.arrows[AF];
          this.labelOffsets.set(cF, this.runLabelAside(cF, FF));
          const uF = (IF ? this.shiftLeftOf(cF, IF) : 0) || this.shiftOnScreen(cF),
            iF = Math.min(KF ? this.liftAbove(cF, KF, uF) : 0, sF ? this.liftAbove(cF, sF, uF) : 0),
            bF = this.moved.get(cF);
          if (0 !== uF || 0 !== iF) {
            const FF = 0 === iF ? `translateX(${uF}px)` : `translate(${uF}px, ${iF}px)`;
            bF !== FF && (cF.style.transform = FF, this.moved.set(cF, FF))
          } else void 0 !== bF && (cF.style.transform = "", this.moved.delete(cF))
        }
      }
      trackerBox() {
        var FF, cF;
        const IF = null !== (FF = this.tracker) && void 0 !== FF && FF.isConnected ? this.tracker : null !== (cF = this.trackers[0]) && void 0 !== cF ? cF : null;
        if (IF !== this.tracker && this.watch(IF), this.boxStale && IF) {
          var KF, sF, AF;
          this.boxStale = !1;
          const FF = IF.closest(".NoRoom") ? null : IF.getBoundingClientRect(),
            cF = FF && FF.width > 0 ? null === (KF = this.hud) || void 0 === KF ? void 0 : KF.getBoundingClientRect() : void 0,
            uF = FF && cF ? Math.max(FF.top, cF.top) : null !== (sF = null === FF || void 0 === FF ? void 0 : FF.top) && void 0 !== sF ? sF : 0,
            iF = FF && cF ? Math.min(FF.bottom, cF.bottom) : null !== (AF = null === FF || void 0 === FF ? void 0 : FF.bottom) && void 0 !== AF ? AF : 0;
          this.box = FF && FF.width > 0 && iF > uF ? {
            left: FF.left,
            top: uF,
            right: FF.right,
            bottom: iF
          } : null
        }
        return IF ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var FF;
          this.barsStale = !1;
          const cF = null === (FF = this.statBars[0]) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
          this.bars = cF && cF.width > 0 && cF.height > 0 ? {
            left: cF.left,
            top: cF.top,
            right: cF.right,
            bottom: cF.bottom
          } : null
        }
        return this.bars
      }
      toastBox(FF) {
        var cF;
        const IF = null !== (cF = this.toasts[0]) && void 0 !== cF ? cF : null;
        if (IF !== this.toastEl || FF && IF) {
          this.toastEl = IF;
          const FF = null === IF || void 0 === IF ? void 0 : IF.getBoundingClientRect();
          this.toast = FF && FF.width > 0 && FF.height > 0 ? {
            left: FF.left,
            top: FF.top,
            right: FF.right,
            bottom: FF.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(FF, cF, IF) {
        var KF;
        const sF = this.anchorOf(FF);
        if (!sF) return 0;
        const AF = sF.x + IF + (null !== (KF = this.labelOffsets.get(FF)) && void 0 !== KF ? KF : 0),
          {
            halfWidth: uF,
            labelled: iF
          } = this.extentOf(FF),
          bF = sF.y + this.em * (iF ? 6.2 : 3);
        return bF < cF.top - 6 || AF + uF < cF.left - 6 || AF - uF > cF.right + 6 ? 0 : cF.top - 6 - bF
      }
      watch(FF) {
        var cF, IF;
        this.tracker && this.sizes.unobserve(this.tracker), null === (cF = this.hud) || void 0 === cF || cF.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = FF, this.hud = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.closest(".Baf2QuestHud")) && void 0 !== IF ? IF : null, this.box = null, this.boxStale = !0, FF && this.sizes.observe(FF), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(FF, cF) {
        var IF;
        const KF = this.anchorOf(FF);
        if (!KF) return 0;
        const {
          y: sF
        } = KF, AF = KF.x + (null !== (IF = this.labelOffsets.get(FF)) && void 0 !== IF ? IF : 0), uF = this.em, {
          halfWidth: iF,
          labelled: bF
        } = this.extentOf(FF), oF = sF - uF, rF = AF + iF;
        return sF + uF * (bF ? 6.2 : 3) < cF.top || oF > cF.bottom || rF < cF.left - 6 || AF - iF > cF.right ? 0 : Math.max(cF.left - 6 - rF, 6 - (AF - iF))
      }
      shiftOnScreen(FF) {
        var cF;
        const IF = this.anchorOf(FF);
        if (!IF) return 0;
        const {
          halfWidth: KF
        } = this.extentOf(FF), sF = IF.x + (null !== (cF = this.labelOffsets.get(FF)) && void 0 !== cF ? cF : 0), AF = sF + KF - (this.innerWidth - 6);
        return AF > 0 ? -AF : Math.max(0, 6 - (sF - KF))
      }
      runLabelAside(FF, cF) {
        var IF;
        let KF = null;
        for (let uF = 0; uF < FF.children.length; uF++) FF.children[uF].classList.contains("DirectionArrowLabel") && (KF = FF.children[uF]);
        if (!KF) return 0;
        const sF = FF.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(FF) : null,
          AF = (sF && this.api ? this.side.sideOf(this.api, {
            x: sF.x / this.innerWidth * 100,
            y: sF.y / this.innerHeight * 100
          }, cF, this.project) : 0) * this.halfWidthOf(KF);
        return AF !== (null !== (IF = this.sideLabels.get(KF)) && void 0 !== IF ? IF : 0) && (KF.style.transform = 0 === AF ? "" : `translateX(-50%) translateX(${AF}px)`, 0 === AF ? this.sideLabels.delete(KF) : this.sideLabels.set(KF, AF)), AF
      }
      extentOf(FF) {
        let cF = this.em,
          IF = !1;
        for (let KF = 0; KF < FF.children.length; KF++) {
          const sF = FF.children[KF],
            AF = sF.classList.contains("DirectionArrowLabel");
          IF ||= AF, (AF || sF.classList.contains("DirectionArrowDistance")) && (cF = Math.max(cF, this.halfWidthOf(sF)))
        }
        return {
          halfWidth: cF,
          labelled: IF
        }
      }
      halfWidthOf(FF) {
        let cF = this.halfWidths.get(FF);
        return void 0 === cF && (cF = FF.offsetWidth / 2, this.halfWidths.set(FF, cF), this.sizes.observe(FF), this.labels.add(FF)), cF
      }
      forgetGoneLabels() {
        for (const FF of this.labels) FF.isConnected || (this.sizes.unobserve(FF), this.halfWidths.delete(FF), this.labels.delete(FF))
      }
      anchorOf(FF) {
        const cF = FF.style.translate,
          IF = this.anchors.get(FF);
        if (IF && IF.translate === cF && IF.innerWidth === this.innerWidth && IF.innerHeight === this.innerHeight) return IF;
        const KF = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(cF);
        if (!KF) return null;
        const sF = {
          translate: cF,
          x: parseFloat(KF[1]) / 100 * this.innerWidth,
          y: parseFloat(KF[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(FF, sF), sF
      }
    }
    const RJ = "Baf2ArrowText";

    function pJ(FF, cF) {
      const IF = FF.rows.find((FF => FF.current));
      return xF(FF.tutorial) && null !== IF && void 0 !== IF && IF.item && xs(IF) && eF(IF.item).includes(cF) ? IF.item : null
    }
    const fJ = new class {
      constructor(FF) {
        this.select = FF, this.picks = new Map
      }
      open(FF, cF, IF) {
        const KF = pJ(cF, FF);
        null !== KF && this.qQ(FF, KF, IF)
      }
      follow(FF, cF) {
        if (iF())
          for (const [IF, {
              item: KF,
              had: sF
            }] of this.picks) {
            const AF = pJ(FF, IF);
            AF !== KF && (null !== AF && cF(KF) > sF ? this.qQ(IF, AF, cF) : this.picks.delete(IF))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      qQ(FF, cF, IF) {
        this.picks.set(FF, {
          item: cF,
          had: IF(cF)
        }), this.select(FF, cF)
      }
    }(Vs.j);

    function MJ(FF) {
      return cF => {
        let IF = 0;
        for (const KF of FF.getInventoryItems())(null === KF || void 0 === KF ? void 0 : KF.name) === cF && (IF += null === KF.amount ? 1 : Math.max(KF.amount, 0));
        return IF
      }
    }

    function eJ(FF, cF, IF, KF) {
      FF.getClientOption(cF, "canCraft") && "inventory" !== ss.c.get("openInGameMenuName") && (fJ.open(IF, KF.get(), MJ(FF)), Ss.k.YG("toggleMenu", `inventory|${IF}`))
    }
    let DJ = null,
      LJ = !1;

    function CJ(FF) {
      const cF = (0, uA.e)();
      FF === DJ && cF === LJ || (DJ = FF, LJ = cF, (0, Vs.k)(function(FF, cF) {
        const IF = new Map;
        for (let KF = FF + 1; KF <= sF.length; KF++) {
          const sF = DA(KF, FF, cF);
          if (sF)
            for (const cF of JF(KF).unlocks) IF.set(cF, {
              ...sF,
              stepsAway: KF - FF
            })
        }
        return IF
      }(FF, cF)))
    }

    function xJ() {
      return (0, Vs.o)(eA(Object.keys(MF), tA)), () => {
        (0, Vs.o)([])
      }
    }

    function aJ(FF, cF, IF) {
      var KF, sF;
      const AF = FF.getTargetedBlock();
      if (!AF || ! function(FF, cF, IF) {
          if ("Chest" !== cF) return !1;
          const KF = FF.split("|")[0];
          if (!vc(KF) || 0 === fc[KF].outputSlots.length) return !1;
          const sF = Ez(FF);
          return IF[0] === sF[0] && IF[1] === sF[1] && IF[2] === sF[2]
        }(IF, null === (KF = FF.nsF(cF)) || void 0 === KF ? void 0 : KF.name, AF.normal)) return !1;
      const [uF, iF, bF] = AF.CB, oF = FF.getBlockId(uF, iF, bF);
      return 0 === oF || !0 === (null === (sF = LF.g[oF]) || void 0 === sF ? void 0 : sF.canBePlacedOver)
    }
    var qJ = IF(39344);
    const PJ = new Set(AI.e);
    class TJ {
      constructor(FF) {
        this.toasts = FF, this.lastAt = -1 / 0
      }
      onAltAction(FF, cF, IF) {
        const KF = FF.getTargetedBlock();
        if (!KF || function(FF) {
            const cF = FF.split("|")[0];
            return vc(cF) || null !== QK(cF) || pF(cF) || AI.e.includes(cF)
          }(IF) && !PJ.has(IF.split("|")[0])) return;
        const sF = FF.nsF(cF);
        if (!sF || !PJ.has(sF.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const AF = sF.typeObj.id,
          [uF, iF, bF] = KF.CB,
          oF = FF.getBlockId(uF, iF, bF),
          rF = LF.g[oF];
        (0 === oF || null !== rF && void 0 !== rF && rF.HQ || null !== rF && void 0 !== rF && rF.canBePlacedOver) && FF.isSolidToPlayerBlockId(AF) && FF.canModifyBlockAt(uF, iF, bF) && FF.GsF(uF, iF, bF, AF) && !FF.GsF(uF, iF, bF, AF, cF) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, hF.ze)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, hF.M.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class dJ {
      constructor(FF) {
        this.show = FF, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(FF, cF, IF) {
        var KF;
        if (!cF) return this.started = null, void this.gatedThisHold.clear();
        if (!FF) return void(this.started = null);
        const sF = `${FF.x},${FF.y},${FF.z},${FF.nu}`;
        if (sF === this.started) return;
        this.started = sF;
        const AF = MK(FF.y) ? aB(FF.block, FF.nu, FF.level) : null;
        if (null === AF || this.gatedThisHold.has(sF)) return;
        this.gatedThisHold.add(sF);
        const uF = FF.block.split("|")[0];
        IF - (null !== (KF = this.hintedAt.get(uF)) && void 0 !== KF ? KF : -1 / 0) < 5e3 || (this.hintedAt.set(uF, IF), this.show({
          baf2ToastText: qB(AF, FF.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var XJ = IF(49);

    function yJ(FF, cF) {
      const IF = [...FF.baf2CoreBankPaused];
      for (const [sF] of FF.baf2CoreBanked) IF.push(sF);
      for (const uF of sF) {
        for (const {
            item: FF
          }
          of uF.cost) IF.push(FF);
        for (const FF of uF.newDeposits) IF.push(FF.block);
        for (const FF of uF.unlocks) IF.push(FF, DF(FF));
        uF.reward && IF.push(uF.reward);
        for (const {
            item: FF
          }
          of null !== (KF = null === (AF = uF.charge) || void 0 === AF ? void 0 : AF.items) && void 0 !== KF ? KF : []) {
          var KF, AF;
          IF.push(FF)
        }
      }
      return {
        message: FF,
        itemNames: cF([...new Set(IF)])
      }
    }
    const lJ = "baf2MultiblockGuide";
    const HJ = new Map;
    const OJ = function(FF, cF, IF, sF) {
      let {
        localPlayerId: AF
      } = sF;
      const uF = new ju,
        iF = new dk,
        oF = new hk,
        rF = new Ok(oF),
        GF = (FF, cF) => {
          cF ? rF.observe(FF) : rF.unobserve(FF)
        },
        kF = new Hk,
        QF = new nk(GF),
        YF = FF => QF.covers(FF),
        zF = new rQ;
      let BF;
      const JF = new Yu(((FF, cF) => {
          BF.sendMessageToServer(FF, cF)
        })),
        SF = () => {
          JF.send("baf2QuestBookRequest", null)
        },
        tF = FF => {
          JF.send(aF, FF)
        },
        RF = FF => function(FF, cF, IF) {
          const KF = {};
          for (const sF of IF) {
            let IF = HJ.get(sF);
            void 0 === IF && (IF = FF.getItemStat(cF, sF, "displayName"), HJ.set(sF, IF)), KF[sF] = IF
          }
          return KF
        }(BF, AF, FF),
        fF = new Ms(SF),
        MF = new RQ((() => ss.c.get("loadingOverlayVisible"))),
        eF = new Kr(JF, fF, MF),
        DF = new DQ,
        CF = new TJ(MF),
        xF = new dJ((FF => {
          MF.show(FF, FF.baf2ToastMs)
        })),
        PF = new XQ(GF),
        TF = new AB(PF),
        dF = new uu,
        XF = new LB,
        yF = new au,
        lF = new mQ({
          read: () => !1 !== XJ.g.getItem(lJ),
          write: FF => {
            XJ.g.setItem(lJ, FF)
          }
        }),
        HF = new YY(lF),
        OF = new JY(lF),
        UF = new lY(lF, (FF => function(FF, cF) {
          const IF = xi(cF.w, cF.h, cF.d),
            KF = new Uint8Array(IF);
          for (let sF = 0; sF < IF; sF++) {
            const IF = oY(FF, UI(cF, ZI(cF, sF)));
            KF[sF] = null === IF ? 0 : ei(IF)
          }
          return KF
        }(BF, FF)), tF),
        nF = new HY(lF, tF),
        ZF = new XY,
        jF = (FF, cF) => {
          let [IF, KF, sF] = FF;
          ZF.answered(cF) || MF.show({
            baf2ToastText: [(0, hF.ze)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: IF,
                h: KF,
                d: sF
              }
            }, hF.M.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      UF.onSizeNotTaken(jF), nF.onSizeNotTaken(jF);
      const NF = new mY,
        wF = new pz(lF),
        WF = new Mz,
        vF = new Xz(WF),
        Fc = new Nz,
        Ic = new uB,
        Kc = new BB(Ic),
        sc = new DB(Ic),
        ic = Ic.lookSource(),
        bc = new hB({
          handles: FF => ic.handles(FF) || FF === mF,
          line: (FF, cF) => FF === mF ? function(FF, cF, IF) {
            var KF;
            const sF = gF(null === (KF = cF.at(IF)) || void 0 === KF ? void 0 : KF.item);
            return null === sF ? {
              key: `${HB}lookFarmEmpty`
            } : {
              key: FF.blockIdToBlockName(FF.getBlockId(IF[0], IF[1], IF[2])).endsWith("|Running") ? `${HB}lookFarmRunning` : `${HB}lookFarmWaiting`,
              keys: {
                mob: EF(sF)
              }
            }
          }(BF, PF, cF) : ic.line(FF, cF),
          version: () => ic.version() + PF.version()
        }, (FF => VY(lF.all(), FF, (FF => oY(BF, FF)))), (() => fF.get().tier)),
        oc = new iz,
        rc = new cJ,
        kc = new iJ,
        Qc = iJ.blade(),
        Yc = new zJ,
        zc = new xQ,
        Bc = new tJ,
        Sc = new GJ,
        Vc = new rJ;
      let tc = -1 / 0,
        Rc = -1 / 0,
        pc = -1 / 0;
      const Mc = () => {
          JF.send(cc, {
            baf2IslandsAction: "close"
          }), pc = Date.now()
        },
        ec = [];

      function Dc(FF) {
        var cF, IF, KF, sF, AF, uF, bF;
        "core" === (null === (cF = iF.get()) || void 0 === cF ? void 0 : cF.kind) && "core" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && JF.send(VF, {
          baf2CoreAction: "close"
        }), "power" === (null === (IF = iF.get()) || void 0 === IF ? void 0 : IF.kind) && "power" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && JF.send("baf2PowerClose", null), "water" === (null === (KF = iF.get()) || void 0 === KF ? void 0 : KF.kind) && "water" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && JF.send(Ac.v, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (sF = iF.get()) || void 0 === sF ? void 0 : sF.kind) && "terminal" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && JF.send(uc, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (AF = iF.get()) || void 0 === AF ? void 0 : AF.kind) && "islands" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && Mc();
        const oF = Ic.getStatus();
        "collider" === (null === (uF = iF.get()) || void 0 === uF ? void 0 : uF.kind) && "collider" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && oF && JF.send(Gc, {
          baf2ColAt: oF.baf2ColAt,
          baf2ColAction: "close"
        });
        const rF = FF => "reactor" === FF || "battery" === FF;
        if (rF(null === (bF = iF.get()) || void 0 === bF ? void 0 : bF.kind) && !rF(null === FF || void 0 === FF ? void 0 : FF.kind)) {
          var GF, kF, QF;
          const FF = "reactor" === (null === (GF = iF.get()) || void 0 === GF ? void 0 : GF.kind) ? null === (kF = UF.get()) || void 0 === kF ? void 0 : kF.status.baf2RxAt : null === (QF = nF.get()) || void 0 === QF ? void 0 : QF.status.baf2BatAt;
          FF && tF(qF(FF, "close"))
        }
        "quests" === (null === FF || void 0 === FF ? void 0 : FF.kind) && SF(), iF.set(FF), null === FF && DF.release()
      }

      function Lc() {
        (0, Ks.m)(), Dc(null)
      }
      let Cc = new Set,
        xc = !1;
      const ac = {
        onCreate: FF => {
          BF = FF, BF.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const cF of Jc) {
            const FF = fc[cF].inputSlots ? bi(uF) : Ai(cF, uF, dF, JF);
            ec.push((0, cs.f)(cF, FF))
          }
          ec.push((0, Ks.Y)((0, KF.createElement)(KF.Fragment, null, (0, KF.createElement)(Nk, {
            controller: QF
          }), (0, KF.createElement)(HQ, {
            store: PF
          }), (0, KF.createElement)(nB, {
            store: bc
          }), (0, KF.createElement)(VQ, {
            store: fF
          }), (0, KF.createElement)(MQ, {
            store: MF
          }), (0, KF.createElement)(LQ, {
            store: DF
          }), (0, KF.createElement)(qQ, {
            store: zc
          }), (0, KF.createElement)(hY, {
            store: NF
          }), (0, KF.createElement)(ez, {
            store: WF
          })), {
            content: (0, KF.createElement)(Xk, {
              requests: JF,
              store: iF,
              power: dF,
              water: yF,
              reactor: UF,
              battery: nF,
              collider: Ic,
              terminal: XF,
              quests: fF,
              tutorial: eF,
              close: Ks.p,
              leave: () => {
                DF.dropHeld(), (0, Ks.m)()
              },
              askIslands: () => {
                pc = -1 / 0, tc = Date.now(), JF.send(cc, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Ks.m)(), ss.c.set({
                  openEverythingMenuName: cI.q.SOCIAL
                })
              },
              showCore: FF => {
                Dc({
                  kind: "core",
                  core: FF
                }), JF.send(VF, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Dc(null)
            }
          })), ec.push((0, Is.t)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Dc({
                kind: "quests"
              }), (0, Ks.N)()
            }
          })), ec.push(function(FF, cF) {
            let IF = null,
              KF = () => {};
            const sF = cF => {
              var sF;
              let {
                tutorial: AF,
                tutorialKnown: uF
              } = cF;
              (null === (sF = IF) || void 0 === sF ? void 0 : sF.tutorial) === AF && IF.tutorialKnown === uF || (IF = {
                tutorial: AF,
                tutorialKnown: uF
              }, KF = (0, Is.t)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: cr[AF],
                icon: {
                  kind: "icon",
                  name: Fr[AF]
                },
                iconOnly: !0,
                disabled: !uF,
                className: "Baf2TutorialButton",
                onClick: () => {
                  FF.next()
                }
              }))
            };
            sF(cF.get());
            const AF = Ss.k.subscribe(Rs, sF);
            return () => {
              Ss.k.unsubscribe(AF), KF()
            }
          }(eF, fF)), xc = !1, ec.push((0, uA.i)((() => {
            null !== DJ && CJ(DJ)
          }))), ec.push(xJ()), ec.push(function() {
            const FF = Ss.k.subscribe(Rs, ls),
              cF = () => {
                if (ys) {
                  const FF = ys;
                  ys = null, (0, Vs.n)(FF)
                }
              },
              IF = Ss.k.subscribe("toggleMenu", (FF => {
                "inventory" === (null === FF || void 0 === FF ? void 0 : FF.split("|")[0]) && cF()
              })),
              KF = Ss.k.subscribe("appManagerUpdated|openInGameMenuName", (FF => {
                "inventory" === FF && cF()
              }));
            return () => {
              Ss.k.unsubscribe(FF), Ss.k.unsubscribe(IF), Ss.k.unsubscribe(KF)
            }
          }()), ec.push(function(FF) {
            const cF = MJ(FF),
              IF = Ss.k.subscribe(Rs, (FF => {
                fJ.follow(FF, cF)
              }));
            return () => {
              Ss.k.unsubscribe(IF), fJ.clear()
            }
          }(BF)), ec.push(function() {
            const FF = document.documentElement,
              cF = (0, kQ.c)(".InvenBodyRight", [], (() => {
                const cF = document.querySelector(".InvenBodyRight");
                cF && FF.style.setProperty("--baf2-backpack-width", `${cF.offsetWidth}px`)
              }));
            return () => {
              cF(), FF.style.removeProperty("--baf2-backpack-width")
            }
          }()), ec.push(function() {
            const FF = document.documentElement;
            return FF.classList.add(RJ), () => {
              FF.classList.remove(RJ)
            }
          }()), ec.push((() => {
            rF.dispose(), oF.dispose()
          })), zF.start(BF), ec.push((() => {
            zF.dispose(), Yc.dispose(), TF.dispose()
          }))
        },
        onClose: () => {
          (0, Vs.n)([]), ys = null, Xs = new Set, DJ = null, (0, Vs.k)(new Map), HJ.clear();
          for (const FF of ec) FF();
          fF.dispose(), bc.dispose(), MF.dispose(), DF.dispose(), oc.dispose(), rc.dispose(BF), HF.dispose(BF), OF.dispose(BF), wF.dispose(BF), vF.dispose(BF), WF.dispose(), Fc.dispose(), lF.dispose(), UF.dispose(), nF.dispose(), NF.dispose(), kc.dispose(), Qc.dispose(), zc.dispose(), Kc.dispose(BF), sc.dispose(BF), Ic.dispose(), Bc.dispose()
        },
        onAfterRender: (FF, cF) => {
          var IF, KF, sF;
          try {
            zF.onAfterRender(cF)
          } catch (oF) {
            console.error("Error drawing BAF2 belt items", oF)
          }
          try {
            Yc.onAfterRender(BF, AF)
          } catch (oF) {
            console.error("Error drawing BAF2 jet flames", oF)
          }
          xc || (xc = !0, JF.send("baf2ClientReady", null));
          const uF = BF.getPositionView(AF);
          QF.onAfterRender(cF, uF, kF), PF.onAfterRender(cF, uF, kF, YF), rF.run(kF), oc.onAfterRender(BF, uF), rc.onAfterRender(BF, uF), TF.onAfterRender(BF, uF), HF.onAfterRender(BF, uF), OF.onAfterRender(BF, AF, uF), wF.onAfterRender(BF, AF, uF), vF.onAfterRender(BF, AF), Fc.onAfterRender(BF, uF), fF.onPlayerY(uF[1]), Kc.onAfterRender(BF), sc.onAfterRender(BF, AF, uF);
          const bF = BF.getTargetedBlock();
          bc.onAfterRender(BF, AF, null !== (IF = null === bF || void 0 === bF ? void 0 : bF.McF) && void 0 !== IF ? IF : 0, null !== (KF = null === bF || void 0 === bF ? void 0 : bF.position) && void 0 !== KF ? KF : null), Bc.onAfterRender(BF, cF), xF.onMining(function(FF, cF) {
            var IF, KF;
            const sF = FF.getMiningBlock();
            if (!sF) return null;
            const AF = (0, LF.f)(FF.getBlockId(sF[0], sF[1], sF[2])),
              uF = null !== (IF = null === (KF = FF.nsF(cF)) || void 0 === KF ? void 0 : KF.name) && void 0 !== IF ? IF : null,
              iF = FF.getItemStat(cF, AF.split("|")[0], "harvestLevel");
            return {
              block: AF,
              x: sF[0],
              y: sF[1],
              z: sF[2],
              nu: uF,
              level: iF
            }
          }(BF, AF), BF.isMining(), performance.now()), "dropMap" === (null === (sF = iF.get()) || void 0 === sF ? void 0 : sF.kind) && MK(uF[1]) && Lc()
        },
        onPlayerChangeBlock: (FF, cF, IF, KF, sF, uF) => {
          FF === AF && function(FF, cF, IF, KF, sF, AF, uF) {
            const iF = oJ(AF, uF, FF.isPlayerCrouching(cF));
            if (null === iF) return;
            if (FF.IJ(IF, KF, sF, iF), !FF.getClientOption(cF, "canPickUpItems")) return;
            const bF = Ec[iF.split("|")[0]];
            var oF, rF, GF;
            void 0 !== bF && (oF = FF.getInventoryItems(), rF = bF, GF = nQ.g.maxItemStackSize, FF.getInventoryFreeSlotCount(cF) > 0 || oF.some((FF => null !== FF && FF.name === rF && null !== FF.amount && FF.amount < GF))) && FF.playSound(cF, (0, qJ.h)("pickUp"), .5, 1)
          }(BF, FF, cF, IF, KF, sF, uF)
        },
        onPlayerAltAction: (FF, cF, IF, KF, sF) => {
          var uF, iF;
          if (!BF.getClientOption(AF, "canPickUpItems")) return;
          const bF = null !== (uF = null === (iF = BF.nsF(AF)) || void 0 === iF ? void 0 : iF.name) && void 0 !== uF ? uF : null,
            oF = function(FF, cF) {
              const IF = FF.split("|")[0];
              return pF(IF) && cF !== ZK && "Sky Pack" !== cF ? IF : null
            }(sF, bF);
          if (null !== oF) return void(Sc.tap(oF, performance.now()) && eJ(BF, AF, oF, fF));
          if (!CK(bF)) return;
          const rF = Vc.isNewPress(performance.now()),
            GF = function(FF, cF, IF) {
              return !CK(cF) || IF ? null : lK(FF)
            }(sF, bF, BF.isPlayerCrouching(AF));
          null !== GF && rF && BF.IJ(cF, IF, KF, GF)
        },
        onPlayerAttemptAltAction: (FF, cF, IF, KF, sF) => {
          if (function(FF, cF, IF, KF, sF) {
              "Workbench" === KF.split("|")[0] && FF.getClientOption(IF, "canCraft") && (fJ.open("Workbench", sF.get(), MJ(FF)), cF.send("baf2WorkbenchOpened", null))
            }(BF, JF, AF, sF, fF), aJ(BF, AF, sF)) return "preventAction";
          CF.onAltAction(BF, AF, sF)
        },
        onReceivedMessageFromServer: (FF, cF) => {
          if ("baf2MachineStatus" === FF) {
            var IF, KF, sF, oF, rF, GF, kF, YF, SF, VF, tF, pF, eF, LF, CF, xF;
            const FF = cF,
              AF = FF.baf2MachineTaught;
            uF.set(FF.baf2MachinePos, {
              status: FF.baf2MachineStatus,
              power: null !== (IF = FF.baf2MachinePower) && void 0 !== IF ? IF : null,
              opLeftMs: null !== (KF = FF.baf2MachineOpLeftMs) && void 0 !== KF ? KF : null,
              dug: FF.baf2MachineYield ? {
                item: FF.baf2MachineYield,
                name: RF([FF.baf2MachineYield])[FF.baf2MachineYield]
              } : null,
              powerCap: null !== (sF = FF.baf2MachinePowerCap) && void 0 !== sF ? sF : null,
              powerRates: null !== (oF = FF.baf2MachinePowerRates) && void 0 !== oF ? oF : null,
              coupled: !0 === FF.baf2MachineCoupled,
              couplerLevel: null !== (rF = FF.baf2MachineCoupler) && void 0 !== rF ? rF : 1,
              taught: AF,
              taughtName: AF ? RF([AF])[AF] : null,
              tier: null !== (GF = FF.baf2MachineTier) && void 0 !== GF ? GF : null,
              input: null !== (kF = FF.baf2MachineInput) && void 0 !== kF ? kF : null,
              inertCoupler: null !== (YF = FF.baf2MachineInertCoupler) && void 0 !== YF ? YF : null,
              inputShort: null !== (SF = FF.baf2MachineInputShort) && void 0 !== SF ? SF : null,
              field: null !== (VF = FF.baf2MachineField) && void 0 !== VF ? VF : null,
              noSeeds: !0 === FF.baf2MachineNoSeeds,
              fuelFed: !0 === FF.baf2MachineFuelFed,
              fuelFeeds: !0 === FF.baf2MachineFuelFeeds,
              coreFull: !0 === FF.baf2MachineCoreFull,
              waterUnpowered: !0 === FF.baf2MachineWaterUnpowered,
              powerShort: !0 === FF.baf2MachinePowerShort,
              powerWait: !0 === FF.baf2MachinePowerWait,
              reactorPowered: !0 === FF.baf2MachineReactorPowered,
              fuelLeftMs: null !== (tF = FF.baf2MachineFuelLeftMs) && void 0 !== tF ? tF : null,
              burning: null !== (pF = FF.baf2MachineBurning) && void 0 !== pF ? pF : null,
              fuelKeep: null !== (eF = FF.baf2MachineFuelKeep) && void 0 !== eF ? eF : null,
              water: null !== (LF = FF.baf2MachineWater) && void 0 !== LF ? LF : null,
              farm: null !== (CF = FF.baf2MachineFarm) && void 0 !== CF ? CF : null,
              cryo: null !== (xF = FF.baf2MachineCryo) && void 0 !== xF ? xF : null
            })
          } else if ("baf2StationOpen" === FF) {
            const FF = cF.baf2Station;
            Sc.consumeServerOpen(FF, performance.now()) || eJ(BF, AF, FF, fF)
          } else if ("baf2Power" === FF) {
            const FF = cF;
            dF.set(FF), FF.baf2PowerOpen && (Dc({
              kind: "power"
            }), (0, Ks.N)())
          } else if (FF === Ac.u) {
            const FF = cF;
            yF.set(FF), FF.baf2WaterOpen && (Dc({
              kind: "water"
            }), (0, Ks.N)())
          } else if ("baf2RxPlans" === FF) {
            var aF, qF, TF;
            const FF = cF;
            lF.vB(FF);
            const IF = new Set(FF.baf2RxPlanList.map((FF => {
              let [cF, IF, KF] = FF;
              return `${cF},${IF},${KF}`
            })));
            NF.retain(IF);
            const KF = null === (aF = iF.get()) || void 0 === aF ? void 0 : aF.kind,
              sF = "reactor" === KF ? null === (qF = UF.get()) || void 0 === qF ? void 0 : qF.status.baf2RxAt : "battery" === KF ? null === (TF = nF.get()) || void 0 === TF ? void 0 : TF.status.baf2BatAt : void 0;
            sF && Cc.has(sF.join(",")) && !IF.has(sF.join(",")) && Lc(), Cc = IF
          } else if ("baf2RxStatus" === FF) {
            const FF = cF;
            UF.set(FF), FF.baf2RxOpen && (Dc({
              kind: "reactor"
            }), (0, Ks.N)())
          } else if ("baf2BatStatus" === FF) {
            const FF = cF;
            nF.set(FF), FF.baf2BatOpen && (Dc({
              kind: "battery"
            }), (0, Ks.N)())
          } else if ("baf2RxAlarm" === FF) NF.vB(cF);
          else if ("baf2Bomb" === FF) WF.vB(cF, BF.getPositionView(AF));
          else if ("baf2Fallout" === FF) Fc.vB(cF);
          else if ("baf2ColBeams" === FF) Ic.onBeams(cF);
          else if ("baf2ColStatus" === FF) {
            const FF = cF;
            var HF, OF;
            if (Ic.onStatus(FF), FF.baf2ColOpen) Ic.onOpen(null !== (HF = null === (OF = BF.nsF(AF)) || void 0 === OF ? void 0 : OF.name) && void 0 !== HF ? HF : null), Dc({
              kind: "collider"
            }), (0, Ks.N)()
          } else if ("baf2Terminal" === FF) {
            const FF = cF;
            var hF;
            if (XF.apply(FF)) FF.baf2TermReset && (Dc({
              kind: "terminal"
            }), (0, Ks.N)());
            else "terminal" === (null === (hF = iF.get()) || void 0 === hF ? void 0 : hF.kind) && (iF.set(null), (0, Ks.m)())
          } else if ("baf2Core" === FF) {
            var mF;
            const FF = cF;
            if (bF(!0 === FF.baf2CoreNuclear), function(FF, cF) {
                return "core" === (null === FF || void 0 === FF ? void 0 : FF.kind) && cF.baf2CoreTier > FF.core.message.baf2CoreTier
              }(iF.get(), FF)) return void(0, Ks.m)();
            if (FF.baf2CoreRefresh && "core" !== (null === (mF = iF.get()) || void 0 === mF ? void 0 : mF.kind)) return;
            Dc({
              kind: "core",
              core: yJ(FF, RF)
            }), FF.baf2CoreRefresh || (0, Ks.N)()
          } else if ("baf2WrenchUndo" === FF) {
            const {
              baf2WrenchPos: FF,
              baf2WrenchBlock: IF
            } = cF;
            BF.IJ(FF[0], FF[1], FF[2], IF)
          } else if ("baf2Toast" === FF) {
            const FF = cF;
            ZF.heard(performance.now(), FF.baf2ToastMs), MF.show(FF)
          } else if ("baf2Area" === FF) DF.arrive(cF, null !== iF.get());
          else if ("baf2Quest" === FF) {
            const FF = cF;
            bF(!0 === FF.baf2QuestNuclear), fF.set(FF, function(FF, cF) {
              var IF, KF, sF, AF, uF;
              const iF = [];
              for (const [, , rF, , , , , , GF, kF] of FF.baf2QuestSteps) null !== rF && iF.push(rF), iF.push(...null !== GF && void 0 !== GF ? GF : [], ...null !== kF && void 0 !== kF ? kF : []);
              FF.baf2QuestReward && iF.push(FF.baf2QuestReward);
              const bF = null === (IF = FF.baf2QuestSide) || void 0 === IF ? void 0 : IF[2][2];
              bF && iF.push(bF), iF.push(...null !== (KF = null === (sF = FF.baf2QuestSide) || void 0 === sF ? void 0 : sF[2][8]) && void 0 !== KF ? KF : [], ...null !== (AF = null === (uF = FF.baf2QuestSide) || void 0 === uF ? void 0 : uF[2][9]) && void 0 !== AF ? AF : []);
              for (const [rF] of null !== (oF = FF.baf2QuestAlso) && void 0 !== oF ? oF : []) {
                var oF;
                iF.push(rF)
              }
              return cF(iF)
            }(FF, RF)), CJ(FF.baf2QuestTier)
          } else if ("baf2Route" === FF) ! function(FF, cF) {
            let {
              baf2RouteCells: IF,
              baf2RouteInto: KF
            } = cF;
            0 !== IF.length && KF ? FF.setRouteChevrons({
              cells: IF.map(((FF, cF) => {
                const [sF, , AF] = function(FF, cF, IF) {
                  const KF = IF + 1 < FF.length ? FF[IF + 1] : cF;
                  return [KF[0] - FF[IF][0], 0, KF[2] - FF[IF][2]]
                }(IF, KF, cF);
                return {
                  pos: FF,
                  way: [sF, AF]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : FF.setRouteChevrons(null)
          }(BF, cF);
          else if ("baf2QuestBook" === FF) fF.setBook(cF);
          else if ("baf2Stalls" === FF) QF.set(cF.baf2StallCells);
          else if (FF === AI.p) zF.onMoves(cF);
          else if (FF === AI.m) zF.onLines(cF);
          else if ("baf2Labels" === FF) PF.vB(cF);
          else if ("baf2DropMap" === FF) Dc({
            kind: "dropMap",
            dropMap: cF
          }), (0, Ks.N)();
          else if ("baf2Islands" === FF) {
            var jF, wF;
            const FF = cF;
            if (JF.syncIslandEdits(FF.baf2IslandsAnswered), !FF.baf2IslandsOpen && "islands" !== (null === (jF = iF.get()) || void 0 === jF ? void 0 : jF.kind)) return;
            if (FF.baf2IslandsOpen) {
              var EF, gF;
              const cF = ss.c.get("openEverythingMenuName"),
                IF = "other" !== (bc = {
                  askedAtMs: tc,
                  reaskedAtMs: Rc,
                  nowMs: Date.now(),
                  panel: null !== (EF = null === (gF = iF.get()) || void 0 === gF ? void 0 : gF.kind) && void 0 !== EF ? EF : null,
                  inGameMenu: ss.c.get("openInGameMenuName"),
                  everythingMenu: null === cF ? null : cF === cI.q.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== FF.baf2IslandsFocusInvite
                }).everythingMenu && (!!bc.focusInvite || "islands" === bc.panel && "clientGame" === bc.inGameMenu || !(bc.nowMs - bc.reaskedAtMs < ts.c) && (bc.nowMs - bc.askedAtMs < ts.c ? "core" === bc.panel && "clientGame" === bc.inGameMenu && null === bc.everythingMenu : "shop" === bc.everythingMenu || null === bc.inGameMenu));
              if (tc = -1 / 0, Rc = -1 / 0, !IF) return void Mc()
            }
            const IF = (Kc = FF.baf2IslandsOpen, sc = "islands" === (null === (wF = iF.get()) || void 0 === wF ? void 0 : wF.kind), uc = pc, ic = Date.now(), Kc && !sc && ic - uc < ts.c);
            Dc({
              kind: "islands",
              islands: FF,
              arrivedAtMs: Date.now(),
              backToCore: bo(iF.get())
            }), IF && (pc = -1 / 0, Rc = Date.now(), JF.send(cc, {
              baf2IslandsAction: "open"
            })), FF.baf2IslandsOpen && ("clientGame" !== ss.c.get("openInGameMenuName") && (0, As.d)(), (0, Ks.N)())
          } else if ("baf2CoopTransfer" === FF) {
            var vF;
            const FF = cF;
            FF.baf2TransferOn ? (Dc({
              kind: "transfer",
              transfer: FF,
              arrivedAtMs: Date.now()
            }), (0, Ks.N)()) : "transfer" === (null === (vF = iF.get()) || void 0 === vF ? void 0 : vF.kind) && (0, Ks.m)()
          } else "baf2IslandLeft" === FF ? (DF.dropHeld(), null !== iF.get() && Lc(), "inventory" === ss.c.get("openInGameMenuName") && (0, As.d)()) : "baf2Arc" === FF ? kc.vB(BF, cF) : "baf2Blade" === FF ? Qc.onBlade(BF, cF) : "baf2JetFlame" === FF ? Yc.vB(BF, cF) : "baf2GearPower" === FF && zc.vB(cF);
          var Kc, sc, uc, ic, bc
        }
      };
      return ac
    }
  },
  41505: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      e: () => iF
    });
    var KF = IF(450),
      sF = IF(36473),
      AF = IF(5076);

    function uF(FF) {
      const cF = (0, AF.e)(FF);
      return (0, KF.jc)(FF, void 0 === cF ? void 0 : (0, sF.displayNameOf)(cF))
    }

    function iF(FF, cF) {
      return FF(uF(cF))
    }
  },
  41530: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      const KF = new Set,
        sF = new ResizeObserver(IF),
        AF = () => {
          const cF = new Set(document.querySelectorAll(FF));
          let AF = !1;
          for (const FF of KF) cF.has(FF) || (sF.unobserve(FF), KF.delete(FF), AF = !0);
          for (const FF of cF) KF.has(FF) || (sF.observe(FF), uF.observe(FF, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), KF.add(FF));
          AF && IF()
        },
        uF = new MutationObserver((cF => {
          cF.some((FF => "attributes" === FF.type)) && IF(), cF.some((cF => function(FF, cF, IF) {
            if ("childList" !== FF.type) return !1;
            for (const KF of FF.addedNodes)
              if (KF instanceof Element && (KF.matches(cF) || KF.querySelector(cF))) return !0;
            for (const KF of FF.removedNodes)
              if (KF instanceof Element)
                for (const FF of IF)
                  if (KF.contains(FF)) return !0;
            return !1
          }(cF, FF, KF))) && AF()
        }));
      uF.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const iF of cF) sF.observe(iF);
      return window.addEventListener("resize", IF), AF(), IF(), () => {
        sF.disconnect(), uF.disconnect(), window.removeEventListener("resize", IF)
      }
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  41520: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    var KF = IF(41517);
    const sF = 5,
      AF = [0, 0, 0],
      uF = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function iF(FF, cF, IF, iF, bF, oF) {
      let [rF, GF, kF] = iF;
      const QF = (rF + .5 - IF[0]) ** 2 + (GF - IF[1]) ** 2 + (kF + .5 - IF[2]) ** 2;
      let YF = null;
      QF <= oF ** 2 && (AF[0] = rF + .5, AF[1] = GF + bF, AF[2] = kF + .5, YF = cF.projectWorldPosToViewport(AF));
      const zF = null !== YF && YF.x > -sF && YF.x < 100 + sF && YF.y > -sF && YF.y < 100 + sF;
      return (0, KF.e)(FF, !zF), zF ? (uF.x = YF.x, uF.y = YF.y, uF.distSq = QF, uF) : null
    }
  },
  41509: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      f: () => iF,
      i: () => uF
    });
    var KF = IF(1196);
    const sF = "(max-height: 420px), (max-width: 650px)";

    function AF() {
      return (0, KF.e)(sF)
    }

    function uF(FF) {
      return (0, KF.l)(sF, FF)
    }

    function iF() {
      return (0, KF.i)(sF)
    }
  },
  41517: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => AF
    });
    const KF = new WeakMap;

    function sF(FF) {
      let cF = KF.get(FF);
      return cF || (cF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, KF.set(FF, cF)), cF
    }

    function AF(FF, cF) {
      const IF = sF(FF);
      IF.hidden !== cF && (IF.hidden = cF, FF.hidden = cF)
    }

    function uF(FF, cF, IF) {
      const KF = sF(FF);
      KF.x === cF && KF.y === IF || (KF.x = cF, KF.y = IF, FF.style.translate = `${cF}vw ${IF}vh`)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);