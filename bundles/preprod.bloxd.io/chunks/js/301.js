export const id = 301;
export const ids = [301];
export const modules = {
  41718: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      g: () => eI,
      i: () => gI,
      m: () => OI,
      o: () => AI,
      q: () => cI,
      s: () => lI
    });
    const WI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      QI = [0, 1, 2, 0, 2, 3],
      TI = [4, 5];

    function eI(II, RI, sI, WI, QI) {
      for (let eI = 0; eI < 6; eI++) TI.includes(eI) === QI && zI(II, RI, sI, WI, eI)
    }

    function gI(II, RI, sI, WI) {
      for (let QI = 0; QI < 6; QI++) zI(II, RI, sI, WI, QI)
    }

    function MI(II, RI, sI, WI, QI) {
      for (let TI = 0; TI < 3; TI++) {
        const [eI, MI] = [(TI + 1) % 3, (TI + 2) % 3];
        for (const OI of [-1, 1])
          for (const lI of [-1, 1]) {
            const AI = [sI[0], sI[1], sI[2]];
            AI[eI] += OI * WI[eI] / 2, AI[MI] += lI * WI[MI] / 2;
            const cI = [QI, QI, QI];
            cI[TI] = WI[TI] + QI, gI(II, RI, AI, cI)
          }
      }
    }

    function OI(II, RI, sI, TI, eI) {
      for (let gI = 0; gI < 6; gI++)
        for (const MI of [0, 1]) {
          const [OI, lI, AI] = [MI + 2, MI + 1, (MI + 3) % 4], cI = II.length / 3;
          for (const [RI, QI] of [
              [MI, lI],
              [OI, lI],
              [OI, AI],
              [MI, AI]
            ])
            for (let MI = 0; MI < 3; MI++) {
              const OI = WI[3 * (4 * gI + RI) + MI],
                lI = WI[3 * (4 * gI + QI) + MI];
              II.push((OI + (lI - OI) * eI) * TI / 2 + sI[MI])
            }
          for (const II of QI) RI.push(cI + II)
        }
    }

    function lI(II, RI, sI) {
      const WI = [RI[0] - II[0], RI[1] - II[1], RI[2] - II[2]],
        QI = [(II[0] + RI[0]) / 2, (II[1] + RI[1]) / 2, (II[2] + RI[2]) / 2],
        TI = [];
      for (let eI = 0; eI < 3; eI++) {
        const gI = (eI + 1) % 3,
          MI = (eI + 2) % 3;
        for (const OI of [II[gI], RI[gI]])
          for (const lI of [II[MI], RI[MI]]) {
            const II = [0, 0, 0],
              RI = [sI, sI, sI];
            II[eI] = QI[eI], RI[eI] = WI[eI] + sI, II[gI] = OI, II[MI] = lI, TI.push([II, RI])
          }
      }
      return TI
    }

    function AI(II, RI, sI) {
      const WI = RI[0][0],
        QI = [],
        TI = [];
      for (const [eI, MI] of RI) gI(QI, TI, [eI[0] - WI[0], eI[1] - WI[1], eI[2] - WI[2]], MI);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function cI(II, RI, sI, WI) {
      const QI = [],
        TI = [];
      for (const [eI, MI, OI, lI, AI, cI] of RI) gI(QI, TI, [lI + .5, AI + .5, cI + .5], [eI, MI, OI]);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function zI(II, RI, sI, TI, eI) {
      let [gI, MI, OI] = sI, [lI, AI, cI] = TI;
      const zI = II.length / 3;
      for (let QI = 4 * eI; QI < 4 * eI + 4; QI++) II.push(WI[3 * QI] * lI / 2 + gI, WI[3 * QI + 1] * AI / 2 + MI, WI[3 * QI + 2] * cI / 2 + OI);
      for (const WI of QI) RI.push(zI + WI)
    }
  },
  41666: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => iw
    });
    var WI = sI(73);
    const QI = [{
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
      TI = 10;
    let eI = !0;

    function gI() {
      return eI
    }

    function MI(II) {
      eI = II
    }
    const OI = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function lI() {
      return eI ? QI.length : TI
    }

    function AI(II) {
      var RI, sI;
      return null !== (RI = null === (sI = QI[II - 1]) || void 0 === sI ? void 0 : sI.reactorTier) && void 0 !== RI ? RI : 0
    }

    function cI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI(II) > 0;
      return sI && !eI ? "hidden" : II <= RI ? "open" : sI ? RI < 5 ? "hidden" : RI < TI ? "teaser" : "locked" : "locked"
    }

    function zI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: WI,
        n: QI
      } = XI(II);
      return {
        key: RI[WI],
        params: {
          [WI]: sI ? String(QI) : QI
        }
      }
    }
    const JI = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function qI(II, RI) {
      return AI(II) > 0 && RI < TI
    }

    function XI(II) {
      const RI = AI(II);
      if (RI > 0) return {
        kind: "atomic",
        n: RI,
        short: `A${RI}`
      };
      const sI = function(II) {
        return II >= 6 && II <= 10 ? II - 6 + 1 : 0
      }(II);
      return sI > 0 ? {
        kind: "stage",
        n: sI,
        short: `S${sI}`
      } : {
        kind: "tier",
        n: II,
        short: String(II)
      }
    }

    function wI(II) {
      return QI[Math.max(1, Math.min(II, QI.length)) - 1]
    }

    function EI(II, RI) {
      return II < RI ? function(II) {
        var RI;
        return null !== (RI = QI[II]) && void 0 !== RI ? RI : null
      }(II) : null
    }
    const kI = "baf2CoreRequest";

    function bI(II) {
      var RI;
      return null !== (RI = II.baf2CoreOpen) && void 0 !== RI ? RI : TI
    }
    const xI = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function SI(II) {
      return xI.includes(II)
    }
    const HI = (II, RI) => RI.map((RI => [RI, [II]])),
      pI = Object.fromEntries([...HI("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...HI("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...HI("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...HI("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...HI("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...HI("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...HI("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...HI("Parts Bench", ["Focus Lens"]), ...HI("Machine Bench", ["Laser", "Collider"]), ...HI("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...HI("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...HI("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...HI("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...HI("Tool Bench", ["Mob Cage"]), ...HI("Tool Bench", ["Pocket Terminal"]), ...HI("Tool Bench", ["Comet Beacon"]), ...HI("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function vI(II) {
      var RI;
      return null !== (RI = pI[II]) && void 0 !== RI ? RI : ["Workbench"]
    }

    function KI(II) {
      return vI(II)[0]
    }
    QI.slice(1).map(((II, RI) => `Core Tier ${RI+2}`));
    var rI = sI(11309);
    const dI = ["on", "hud", "off"];

    function jI(II) {
      return "on" === II
    }
    const nI = "baf2RxRequest";

    function ZI(II, RI) {
      for (var sI = arguments.length, WI = new Array(sI > 2 ? sI - 2 : 0), QI = 2; QI < sI; QI++) WI[QI - 2] = arguments[QI];
      return {
        baf2RxAt: [II[0], II[1], II[2]],
        baf2RxVerb: RI,
        baf2RxArgs: WI
      }
    }
    const LI = 2,
      CI = 4,
      FI = 8,
      iI = 16,
      mI = 32,
      VI = 64,
      DI = 128,
      BI = 256,
      tI = 512;
    var fI = sI(421);
    const YI = "Mob Farm",
      UI = {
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
      GI = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      uI = {
        1: 20,
        2: 60,
        3: 120
      },
      NI = "Caged ",
      aI = " Spawner Block";

    function oI(II) {
      return `lifeform:${(0,fI.Pe)(II)}`
    }

    function PI(II) {
      if (!II) return null;
      if (II.startsWith(NI)) {
        const RI = II.slice(6);
        return GI.includes(RI) ? RI : null
      }
      if (II.endsWith(aI)) {
        const RI = II.slice(0, -14);
        return void 0 !== UI[RI] ? RI : null
      }
      return null
    }

    function yI(II) {
      return !0 === II.mobFarm
    }

    function hI(II, RI) {
      return uI[UI[RI]] * II.opMs / 1e3
    }
    const IR = new Map;
    const RR = "baf2IslandsRequest",
      sR = "baf2CoopRequest";

    function WR(II) {
      const RI = QI.findIndex((RI => RI.unlocks.includes(II)));
      return RI < 0 ? 1 : RI + 1
    }

    function QR(II) {
      return Math.floor(II).toLocaleString("en-US")
    }
    var TR = sI(41612);
    const eR = "baf2TerminalRequest";

    function gR(II, RI) {
      const sI = "number" === typeof II ? II : "one" === II ? 1 : "stack" === II ? 99 : RI;
      return Math.min(RI, sI)
    }
    const MR = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function OR(II) {
      return [0, 1, 2, 3].map((RI => 0 !== (II & 1 << RI)))
    }

    function lR(II) {
      const RI = [];
      for (let sI = 8; sI + 2 < II.length; sI += 3) RI.push([II[sI], II[sI + 1], II[sI + 2]]);
      return {
        focus: [II[0], II[1], II[2]],
        lasers: OR(II[3]),
        open: OR(II[4]),
        live: OR(II[5]),
        on: 1 === II[6],
        state: MR[II[7]],
        blockers: RI
      }
    }
    const AR = "baf2ColRequest",
      cR = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      zR = [{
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
    const JR = "Biomass",
      qR = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function XR(II) {
      return {
        input: JR,
        inputAmount: 1,
        output: II,
        outputAmount: 1
      }
    }
    const wR = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      ER = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      kR = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      bR = function(II, RI) {
        return {
          input: II,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: RI,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      xR = function(II, RI) {
        return {
          ...bR(II, RI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      SR = ER.map((II => xR(II, "Biomass", 2))),
      HR = {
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
          recipes: [bR("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), bR("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), bR("Raw Gold", "Gold Grit", 2), bR("Messy Stone", "Sand"), bR("Gravel", "Sand"), bR("Raw Voltite", "Voltite Dust", 2), bR("Moonstone", "Moonstone Dust", 4), bR("Wheat Seeds", "Fertiliser"), bR("Raw Uranium", "Uranium Grit", 2), xR("Mossy Messy Stone", "Sand"), ...SR],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [bR("Iron Grit", "Iron Bar"), bR("Copper Grit", "Copper Bar"), bR("Gold Grit", "Gold Bar"), bR("Raw Iron", "Iron Bar"), bR("Raw Copper", "Copper Bar"), bR("Raw Gold", "Gold Bar"), bR("Sand", "Glass"), bR("Messy Stone", "Stone"), ...fI.qd.map((II => bR(II, "Charcoal", 1, 4))), bR("Wheat", "Bread", 1, 2), ...ER.map(((II, RI) => xR(II, kR[RI])))],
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
          recipes: [bR("Iron Bar", "Iron Plate"), bR("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [bR("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [bR("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [bR("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), bR("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), bR("Raw Gold", "Gold Grit", 3), bR("Raw Voltite", "Voltite Dust", 3), bR("Messy Stone", "Sand", 2), bR("Gravel", "Sand", 2), bR("Moonstone", "Moonstone Dust", 6), bR("Raw Uranium", "Uranium Grit", 3), xR("Mossy Messy Stone", "Sand", 2), ...SR],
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
          table: cR
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [bR("Coal", "Diamond", 1, 24), bR("Voltite Dust", "Moonstone", 1, 12)],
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
        ...TR.j
      },
      pR = {
        Crusher: [bR("Spent Pellet", "Glow Dust"), bR("Wheat Seeds", "Biomass"), bR("Wheat", "Biomass"), bR("Dead Bush", "Biomass"), bR("Dusk Moss", "Biomass"), bR("Rotten Flesh", "Biomass"), bR("Bone", "Biomass", 2)],
        "Shatter Mill": [bR("Spent Pellet", "Glow Dust"), bR("Wheat Seeds", "Biomass"), bR("Wheat", "Biomass"), bR("Dead Bush", "Biomass"), bR("Dusk Moss", "Biomass"), bR("Rotten Flesh", "Biomass"), bR("Bone", "Biomass", 2), ...fI.qd.map((II => bR(II, "Biomass")))],
        Smelter: [bR("Biomass", "Fertiliser", 2)],
        Press: [bR("Coal", "Graphite", 1, 4)]
      },
      vR = "Power Coupler",
      KR = "Advanced Coupler",
      rR = "Nova Coupler",
      dR = [{
        item: vR,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: KR,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: rR,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const jR = new Map;

    function nR(II) {
      var RI, sI;
      return null !== (RI = null !== (sI = II.fuelSlot) && void 0 !== sI ? sI : II.couplerSlot) && void 0 !== RI ? RI : null
    }

    function ZR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!II.couplable) throw new Error(`${II.kind} takes no Power Coupler`);
      let sI = jR.get(II);
      sI || (sI = [], jR.set(II, sI));
      let WI = sI[RI];
      if (!WI) {
        var QI;
        const {
          divisor: TI,
          powerPerS: eI
        } = dR[RI - 1], gI = II.opMs / TI, MI = void 0 !== II.fluidMade || void 0 !== II.cryoMade ? II.powerPerOp : eI * gI / 1e3;
        WI = {
          ...II,
          fuelSlot: null,
          couplerSlot: null !== (QI = nR(II)) && void 0 !== QI ? QI : void 0,
          opMs: gI,
          powerPerOp: MI,
          coupled: !0
        }, RI > 1 && (WI = {
          ...WI,
          couplerLevel: RI
        }), sI[RI] = WI
      }
      return WI
    }
    const LR = new Map;
    const CR = new Map;

    function FR(II, RI) {
      if (null === RI || (sI = RI, !qR.includes(sI))) return II;
      var sI;
      let WI = CR.get(RI);
      return WI || (WI = {
        ...II,
        recipes: [XR(RI)]
      }, CR.set(RI, WI)), WI
    }

    function iR(II) {
      return !0 === II.synth
    }
    const mR = (II, RI, sI, WI) => ({
        output: II,
        outputAmount: RI,
        tier: sI,
        inputs: WI.map((II => {
          let [RI, sI] = II;
          return {
            item: RI,
            amount: sI
          }
        }))
      }),
      VR = Object.fromEntries([mR("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), mR("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), mR("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), mR("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), mR("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), mR("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), mR("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), mR("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), mR("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), mR("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), mR("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), mR("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), mR("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), mR("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), mR("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), mR("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), mR("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), mR("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), mR("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), mR("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), mR("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), mR("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), mR("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), mR("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), mR("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), mR("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), mR("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), mR("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), mR("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), mR("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((II => [II.output, II]))),
      DR = new Map;

    function BR(II, RI) {
      let sI = HR[II];
      if (RI.atomic && (sI = function(II) {
          const RI = pR[II.kind];
          if (!RI) return II;
          let sI = LR.get(II.kind);
          if (!sI) {
            const WI = new Set(RI.map((II => II.input))),
              QI = II.recipes.filter((II => !WI.has(II.input)));
            sI = {
              ...II,
              recipes: [...QI, ...RI]
            }, LR.set(II.kind, sI)
          }
          return sI
        }(sI)), sI.synth) return FR(sI, RI.taught);
      if (RI.coupled && sI.couplable) return ZR(sI, RI.level);
      const WI = sI.inputSlots && null !== RI.taught ? VR[RI.taught] : void 0;
      if (!WI) return sI;
      const QI = `${II}|${WI.output}`;
      let TI = DR.get(QI);
      return TI || (TI = {
        ...sI,
        bench: WI
      }, DR.set(QI, TI)), TI
    }
    const tR = ["Diamond", "Moonstone"];

    function fR(II) {
      return new Set(II.flatMap((II => II.bonus ? [II.output, II.bonus.item] : [II.output])).filter((II => !tR.includes(II))))
    }
    const YR = Object.values(HR).flatMap((II => II.recipes));
    fR(YR.filter((II => !0 !== II.nuclear))), fR([...YR.filter((II => !0 === II.nuclear)), ...Object.values(pR).flat()]);

    function UR(II) {
      return null === II.inputSlot && void 0 === II.inputSlots && void 0 === II.powerMade && void 0 === II.fluidMade && !II.treeCutter && void 0 === II.table
    }

    function GR(II) {
      return !0 === II.treeCutter
    }
    const uR = ["Voltite Cell"];

    function NR(II) {
      var RI, sI;
      return null !== (RI = null === (sI = II.fuels) || void 0 === sI ? void 0 : sI.some((II => uR.includes(II)))) && void 0 !== RI && RI
    }
    const aR = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(fI.qd.map((II => [II, 8e3]))),
        ...Object.fromEntries(fI.$d.map((II => [II, 2e3]))),
        "Voltite Cell": 12e4
      },
      oR = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      PR = {
        "Uranium Deposit": 4e3
      };

    function yR(II) {
      var RI;
      return null !== (RI = Object.keys(oR).find((RI => oR[RI] === II))) && void 0 !== RI ? RI : null
    }

    function hR(II) {
      return wR.includes(II)
    }

    function Is(II) {
      return !0 !== II.nuclear || gI()
    }
    var Rs = sI(406);
    var ss = sI(11374),
      Ws = sI(11322),
      Qs = sI(11381),
      Ts = sI(11366);
    const es = "Reactor Controller",
      gs = "Reactor Port",
      Ms = "Battery Cell",
      Os = ["fuel", "water", "waste"],
      ls = {
        fuel: gs,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      As = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      cs = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      zs = "Reactor Frame",
      qs = "Reactor Glass",
      Xs = {
        edge: [zs],
        cap: [qs, gs],
        wall: [qs, gs],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [es]
      },
      ws = {
        edge: [Ms],
        cap: [Ms],
        wall: [Ms],
        inside: [Ms],
        ctrl: [Ms]
      },
      Es = ["edge", "cap", "wall", "inside"],
      ks = ["Reactor Slag"];

    function bs(II) {
      return ks.includes(xs(II))
    }

    function xs(II) {
      const RI = II.indexOf("|");
      return RI < 0 ? II : II.slice(0, RI)
    }

    function Ss(II) {
      return xs(II) === es ? "reactor" : null
    }

    function Hs(II) {
      return xs(II) !== gs ? null : II.endsWith("|Water") ? "water" : II.endsWith("|Waste") ? "waste" : "fuel"
    }

    function ps(II) {
      const RI = Hs(II);
      return null === RI ? null : rs(ls[Os[(Os.indexOf(RI) + 1) % Os.length]], function(II) {
        return II.includes(vs)
      }(II))
    }
    const vs = "|meta|rot1|Formed",
      Ks = new Set([zs, qs, gs]);

    function rs(II, RI) {
      var sI;
      const WI = xs(II);
      if (!Ks.has(WI)) return II;
      if (WI !== gs) return RI ? WI + vs : WI;
      const QI = null !== (sI = Hs(II)) && void 0 !== sI ? sI : "fuel";
      return RI ? "fuel" === QI ? WI + vs : `${WI}${vs}|${"water"===QI?"Water":"Waste"}` : ls[QI]
    }

    function ds(II, RI) {
      const sI = as(II, RI);
      if ("Air" === sI) return !1;
      const WI = "reactor" === II ? Xs : ws;
      return Es.some((II => WI[II].includes(sI))) || "reactor" === II && ks.includes(sI)
    }

    function ns(II) {
      return cs[II]
    }

    function Zs(II) {
      var RI;
      return null !== (RI = As[II]) && void 0 !== RI ? RI : As[1]
    }

    function Ls(II) {
      const [RI, , sI] = Zs(II);
      return [sI, 0, -RI]
    }

    function Cs(II, RI, sI, WI, QI, TI) {
      return {
        ctrl: [II[0], II[1], II[2]],
        rot: As[RI] ? RI : 1,
        w: sI,
        h: WI,
        d: QI,
        cu: TI[0],
        cv: TI[1]
      }
    }

    function Fs(II, RI) {
      return "reactor" === II ? [Math.floor((RI - 1) / 2), 0] : [0, 0]
    }

    function is(II, RI, sI, WI, QI) {
      let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II.rot;
      if (sI === II.w && WI === II.h && QI === II.d && TI === II.rot) return II;
      const [eI] = Fs(RI, II.w);
      if (II.cu === eI && II.cv <= 1) return Cs(II.ctrl, TI, sI, WI, QI, Fs(RI, sI));
      const gI = (II, RI) => Math.max(1, Math.min(RI, II));
      return Cs(II.ctrl, TI, sI, WI, QI, [gI(II.cu, sI - 2), 0 === II.cv ? 0 : gI(II.cv, WI - 2)])
    }
    const ms = 11,
      Vs = 2 * ms + 1;
    new Uint8Array(Vs * Vs * Vs);

    function Ds(II) {
      return II.w * II.h * II.d
    }

    function Bs(II) {
      const RI = Ls(II.rot);
      return [II.ctrl[0] - RI[0] * II.cu, II.ctrl[1] - II.cv, II.ctrl[2] - RI[2] * II.cu]
    }

    function ts(II) {
      return II.cv * II.d * II.w + II.cu
    }

    function fs(II, RI) {
      const sI = RI % II.w,
        WI = Math.floor(RI / II.w) % II.d;
      return [sI, Math.floor(RI / (II.w * II.d)), WI]
    }

    function Ys(II, RI) {
      const [sI, WI, QI] = fs(II, RI), TI = Bs(II), eI = Zs(II.rot), gI = Ls(II.rot);
      return [TI[0] + gI[0] * sI - eI[0] * QI, TI[1] + WI, TI[2] + gI[2] * sI - eI[2] * QI]
    }

    function Us(II, RI) {
      const sI = Bs(II),
        WI = Zs(II.rot),
        QI = Ls(II.rot),
        TI = RI[0] - sI[0],
        eI = RI[2] - sI[2],
        gI = TI * QI[0] + eI * QI[2],
        MI = -(TI * WI[0] + eI * WI[2]),
        OI = RI[1] - sI[1];
      return gI < 0 || gI >= II.w || OI < 0 || OI >= II.h || MI < 0 || MI >= II.d ? -1 : (OI * II.d + MI) * II.w + gI
    }

    function Gs(II, RI) {
      if (RI === ts(II)) return "ctrl";
      const [sI, WI, QI] = fs(II, RI), TI = 0 === WI || WI === II.h - 1, eI = Number(0 === sI || sI === II.w - 1) + Number(TI) + Number(0 === QI || QI === II.d - 1);
      return eI >= 2 ? "edge" : 1 === eI ? TI ? "cap" : "wall" : "inside"
    }

    function us(II, RI) {
      const [sI, WI, QI] = fs(II, RI);
      return 0 === sI || sI === II.w - 1 || 0 === WI || WI === II.h - 1 || 0 === QI || QI === II.d - 1 ? -1 : ((WI - 1) * (II.d - 2) + (QI - 1)) * (II.w - 2) + (sI - 1)
    }

    function Ns(II, RI) {
      const sI = II.w - 2,
        WI = II.d - 2,
        QI = RI % sI + 1,
        TI = Math.floor(RI / sI) % WI + 1;
      return ((Math.floor(RI / (sI * WI)) + 1) * II.d + TI) * II.w + QI
    }

    function as(II, RI) {
      const sI = xs(RI);
      return "reactor" === II && sI === es ? zs : sI
    }

    function os(II, RI, sI) {
      const WI = "ctrl" === RI ? xs(sI) : as(II, sI);
      return ("reactor" === II ? Xs : ws)[RI].includes(WI) ? "ok" : "Air" === WI ? "missing" : ds(II, sI) ? "wrong" : "blocked"
    }

    function Ps(II, RI) {
      return "battery" === II ? Ms : "inside" === RI ? null : function(II, RI) {
        if ("inside" === RI || "ctrl" === RI || "battery" === II) return null;
        return "edge" === RI ? zs : qs
      }(II, RI)
    }
    const ys = {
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
      hs = "Collider",
      IW = "Laser",
      RW = "Star Alloy",
      sW = "Glow Dust",
      WW = [hs, "_Collider Focus"];

    function QW(II) {
      return WW.indexOf(xs(II))
    }

    function TW(II) {
      return xs(II) === IW
    }

    function eW(II) {
      return [
        [II[0], II[1], II[2]],
        [II[0], II[1] + 1, II[2]]
      ]
    }
    const gW = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function MW(II, RI, sI) {
      const WI = gW[RI];
      return [II[0] + WI[0] * sI, II[1], II[2] + WI[2] * sI]
    }

    function OW(II, RI) {
      if (RI[1] !== II[1]) return null;
      const sI = RI[0] - II[0],
        WI = RI[2] - II[2];
      if (0 !== sI === (0 !== WI)) return null;
      const QI = Math.abs(sI + WI);
      if (QI > ys.LASER_D) return null;
      return {
        dir: WI < 0 ? 0 : sI > 0 ? 1 : WI > 0 ? 2 : 3,
        Ge: QI
      }
    }

    function lW(II, RI, sI) {
      const WI = RI => Math.abs(II[0] - RI[0]) <= 1 && Math.abs(II[1] - RI[1]) <= 1;
      return WI(RI) || WI(sI)
    }

    function AW(II, RI) {
      return function(II, RI, sI, WI) {
        return [0, 1, 2, 3].map((QI => {
          for (let TI = 1; TI <= ys.LASER_D; TI++) {
            const eI = MW(II, QI, TI);
            if (lW([eI[0], eI[2]], RI, sI) || !WI(eI)) return !1
          }
          return !0
        }))
      }(eW(II)[1], RI.spawnXZ, RI.coreXZ, (II => II[1] >= ss.o && II[1] < ss.o + ss.s && II[0] >= RI.minXZ[0] && II[0] <= RI.maxXZ[0] && II[2] >= RI.minXZ[1] && II[2] <= RI.maxXZ[1]))
    }
    const cW = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function zW(II) {
      return Math.max(48 + 16 * II, wI(II).machineAllowance)
    }
    const JW = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function qW(II) {
      const RI = II.split("|")[0];
      return JW.includes(RI) ? "Solar Panel" : RI === Qs.c ? "Fluid Pipe" : QW(RI) >= 0 ? "Collider" : (sI = RI, cW.includes(sI) ? RI : null);
      var sI
    }
    const XW = "buildAFactory2Game:solarPanelDescription";
    const wW = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function EW(II, RI) {
      var sI;
      return null !== (sI = wW.find((sI => {
        var WI;
        return (null !== (WI = II.level(sI)) && void 0 !== WI ? WI : 0) >= RI
      }))) && void 0 !== sI ? sI : null
    }
    const kW = "buildAFactory2Game:";
    let bW = null;
    const xW = {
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
      SW = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      HW = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      pW = {
        "Loot Chest": `${kW}lookRuinChestName`
      };

    function vW(II, RI) {
      var sI, WI, QI;
      let TI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RI;
      if ("Solar Panel" === qW(RI)) return {
        name: (0, fI.We)(II.displayName("Solar Panel")),
        detail: XW,
        detailItem: null
      };
      const eI = RI.endsWith(" Ore"),
        MI = (bW ??= new Set([...Object.keys((0, Ws.f)()), ...Object.keys((0, Qs.s)())].map((II => II.split("|")[0]))), bW).has(RI),
        OI = eI || MI ? null : function(II) {
          var RI;
          return II.endsWith(" Log") && !II.startsWith("Barkless ") ? "lookLog" : II.endsWith(" Sapling") ? "lookSapling" : II.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (RI = xW[II]) && void 0 !== RI ? RI : null
        }(RI);
      if (!II.isBlock(RI) || !eI && !MI && null === OI) return null;
      const lI = null !== (sI = pW[RI]) && void 0 !== sI ? sI : (0, fI.ic)(RI, null !== (WI = II.displayName(TI)) && void 0 !== WI ? WI : II.displayName(RI));
      if (null !== OI) return {
        name: lI,
        detail: `${kW}${OI}`,
        detailItem: null
      };
      const AI = null !== (QI = SW[RI]) && void 0 !== QI ? QI : gI() ? HW[RI] : void 0;
      if (MI && void 0 !== AI) return {
        name: lI,
        detail: `${kW}${AI}`,
        detailItem: null
      };
      const cI = oR[RI];
      if (void 0 !== cI) return {
        name: lI,
        detail: `${kW}lookDeposit`,
        detailItem: (0, fI.ic)(cI, II.displayName(cI))
      };
      const zI = II.harvestLevel(RI);
      if (eI && "rock" === II.harvestType(RI) && 0 !== zI) {
        const RI = EW(II, null !== zI && void 0 !== zI ? zI : 0);
        if (RI === wW[0]) return {
          name: lI,
          detail: `${kW}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== RI) return {
          name: lI,
          detail: `${kW}lookPickaxe`,
          detailItem: (0, fI.ic)(RI, II.displayName(RI))
        }
      }
      return {
        name: lI,
        detail: (0, fI.We)(II.description(RI)),
        detailItem: null
      }
    }

    function KW(II) {
      return II < ss.o - 24
    }
    const rW = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const dW = "Wrench",
      jW = "Nova Wrench";

    function nW(II) {
      return II === dW || II === jW
    }
    const ZW = [...ss.O, "Belt Lift", "Belt Drop"];
    const LW = ["Belt Lift", "Belt Drop"],
      CW = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function FW(II) {
      return II.split("|")[0]
    }

    function iW(II) {
      const RI = /\|rot(\d)/.exec(II);
      return RI ? Number(RI[1]) : 1
    }

    function mW(II) {
      return II % 4 + 1
    }

    function VW(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === RI && "" === sI ? II : `${II}|meta|rot${RI}${sI}`
    }

    function DW(II) {
      return FW(II) === ss.A ? (0, ss.U)(II) ? "gateRight" : "gateLeft" : (0, ss.$)(II)
    }

    function BW(II) {
      const RI = FW(II),
        sI = iW(II);
      if (ss.O.includes(RI)) return (0, ss.Q)(RI, mW(sI), null);
      if (RI === ss.i) return (0, ss.eb)(mW(sI), (0, ss.Y)(II));
      if (RI === ss.E) {
        const WI = CW[(0, ss.$)(II)];
        return null === WI ? VW(RI, mW(sI)) : VW(RI, sI, ss.I[WI])
      }
      return RI === ss.A ? (0, ss.U)(II) ? VW(RI, mW(sI)) : VW(RI, sI, ss.k) : Ts.b.includes(RI) && !LW.includes(RI) || hR(RI) ? VW(RI, mW(sI)) : null
    }

    function tW(II) {
      return Ts.b.includes(II) || hR(II) || null !== qW(II)
    }

    function fW(II) {
      return "Solar Panel" === qW(II)
    }
    const YW = "buildAFactory2Game:",
      UW = {
        leftFront: `${YW}lookSplitDetail_leftFront`,
        frontRight: `${YW}lookSplitDetail_frontRight`,
        gateRight: `${YW}lookGateDetail_gateRight`
      };

    function GW(II, RI) {
      var sI;
      let WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const QI = DW(II),
        TI = null === QI ? null : `${YW}${QI.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${QI}`,
        eI = null === QI ? null : null !== (sI = UW[QI]) && void 0 !== sI ? sI : null;
      if (nW(RI) && WI) {
        const sI = FW(II);
        return RI === jW && gI() && function(II) {
          return ZW.includes(FW(II))
        }(II) ? {
          mode: TI,
          detail: eI,
          next: `${YW}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: TI,
          detail: eI,
          next: tW(sI) && !fW(sI) ? `${YW}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const MI = nW(RI) ? BW(II) : null;
      if (null === MI) return {
        mode: TI,
        detail: eI,
        next: null,
        nextState: null
      };
      const OI = DW(MI);
      return null === OI || iW(MI) !== iW(II) ? {
        mode: TI,
        detail: eI,
        next: `${YW}lookWrenchTurn`,
        nextState: null
      } : {
        mode: TI,
        detail: eI,
        next: `${YW}lookWrenchNext`,
        nextState: `${YW}lookWrenchState_${OI}`
      }
    }
    const uW = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const NW = "Arc Caster",
      aW = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      oW = (Object.values(aW), "Jet Chestplate"),
      PW = "Nova Jet Chestplate",
      yW = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      hW = Object.values(yW);

    function IQ(II, RI, sI) {
      return Math.min(function(II) {
        return gI() && AI(II) >= 5 ? 20 : 10
      }(sI), Math.floor(function(II, RI) {
        return Math.max(0, II) + (gI() ? Math.max(0, RI) : 0)
      }(II, RI) / 5))
    }

    function RQ(II, RI, sI) {
      const WI = IQ(RI, sI, II),
        QI = AI(II),
        TI = (QI >= 3 ? 55 : QI >= 1 ? 50 : II >= 8 ? 45 : 30) + WI,
        eI = Math.max(100 + WI, 2 * TI);
      return {
        arcDamage: TI,
        arcPierce: II >= 7 ? 2 : 1,
        arcChain: II >= 10,
        barrierMax: (QI >= 4 ? 100 : QI >= 2 ? 90 : II >= 9 ? 80 : II >= 6 ? 60 : 40) + 5 * WI,
        barrierRegenPerS: QI >= 5 ? 20 : II >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * WI,
        novaShieldRegenPerS: 32,
        bladeDamage: eI,
        bladePunch: Math.round(.5 * eI),
        forgeRank: WI
      }
    }
    const sQ = {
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
    var WQ = sI(39943),
      QQ = sI(3880),
      TQ = sI(3878),
      eQ = sI(30),
      gQ = sI(2068),
      MQ = sI(1368),
      OQ = sI.n(MQ);

    function lQ(II) {
      return !0 === II.field
    }
    const AQ = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function cQ(II) {
      return AQ.has(II) ? `buildAFactory2Game:itemPlural_${(0,fI.Pe)(II)}` : null
    }
    var zQ = sI(1468),
      JQ = sI(1747),
      qQ = sI(2579),
      XQ = sI(2405),
      wQ = sI(1769),
      EQ = sI(39935),
      kQ = sI(35),
      bQ = sI(39931),
      xQ = sI(41668);
    const SQ = "baf2QuestView",
      HQ = "baf2PlayerY",
      pQ = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class vQ {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = II, this.view = {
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
      set(II, RI) {
        var sI, WI, QI, TI, eI, gI, MI, OI;
        const lI = JSON.stringify(II.baf2QuestName) === JSON.stringify(this.view.name),
          AI = new Set(this.view.rows.filter((II => II.done)).map((II => II.id))),
          cI = new Set(this.view.rows.filter((II => II.justFinished)).map((II => II.id))),
          zI = II.baf2QuestSide,
          JI = null !== zI && !0 === II.baf2QuestSideFocus;
        let qI = !1,
          XI = 0;
        const wI = II.baf2QuestSteps.map((II => {
            const RI = CQ(II, pQ.has(II[0]) ? II[0] : "" + XI++),
              sI = lI && RI.done && !AI.has(RI.id);
            return RI.justFinished = sI || lI && RI.done && cI.has(RI.id), qI ||= sI, RI
          })),
          EI = LQ(wI);
        EI >= 0 && !JI && (wI[EI].current = !0);
        const kI = !lI && null !== II.baf2QuestName,
          bI = JSON.stringify(zI && [zI[0], zI[1]]),
          xI = bI === JSON.stringify(null !== (sI = null === (WI = this.view.side) || void 0 === WI ? void 0 : WI.name) && void 0 !== sI ? sI : null),
          SI = null !== zI && !this.sidesSeen.has(bI);
        SI && this.sidesSeen.add(bI), this.serverTutorial = null !== (QI = II.baf2QuestTutorial) && void 0 !== QI ? QI : "on", (null !== (TI = II.baf2QuestTutorialSeq) && void 0 !== TI ? TI : 0) >= this.pickSeq && this.endPick();
        const HI = !lI || !xI || II.baf2QuestTier !== this.view.tier;
        this.view = {
          name: II.baf2QuestName,
          rows: wI,
          reward: II.baf2QuestReward,
          goal: II.baf2QuestGoal,
          pulse: this.view.pulse + (qI || kI ? 1 : 0),
          itemNames: RI,
          side: zI && {
            name: [zI[0], zI[1]],
            row: {
              ...CQ(zI[2], "side"),
              current: JI
            },
            goal: null !== (eI = zI[3]) && void 0 !== eI ? eI : null
          },
          sideCameUpAt: SI ? Date.now() : this.view.sideCameUpAt,
          tier: II.baf2QuestTier,
          core: II.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (gI = II.baf2QuestAlso) && void 0 !== gI ? gI : [],
          depth: null !== (MI = II.baf2QuestDepth) && void 0 !== MI ? MI : null,
          tutorial: null !== (OI = this.pickedTutorial) && void 0 !== OI ? OI : this.serverTutorial,
          tutorialKnown: !0
        }, this.QA(), qI && this.scheduleClear(), HI && this.requestBook()
      }
      setTutorial(II) {
        return this.endPick(), this.pickedTutorial = II, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.QA()
        }), xQ.b), this.view = {
          ...this.view,
          tutorial: II
        }, this.QA(), this.pickSeq
      }
      onPlayerY(II) {
        const RI = Math.floor(II);
        RI !== this.playerY && (this.playerY = RI, this.view.depth && kQ.m.QA(HQ, RI))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(II) {
        this.view = {
          ...this.view,
          chapters: II.baf2BookChapters
        }, this.QA()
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
            rows: this.view.rows.map((II => II.justFinished ? {
              ...II,
              justFinished: !1
            } : II))
          }, this.QA()
        }), 2400)
      }
      QA() {
        kQ.m.QA(SQ, this.view, !0)
      }
    }

    function KQ(II, RI) {
      return II.sideCameUpAt > 0 && RI - II.sideCameUpAt < 2400
    }

    function rQ(II) {
      return (null === II.name || dQ(II)) && null === II.side && null !== II.chapters
    }

    function dQ(II) {
      var RI;
      return "quest_forgeOngoing" === (null === (RI = II.name) || void 0 === RI ? void 0 : RI[0])
    }

    function jQ(II) {
      return II.filter((II => !pQ.has(II.key)))
    }

    function nQ(II) {
      return II.key.startsWith("stepCraft")
    }

    function ZQ(II, RI) {
      const sI = new Set,
        WI = II.side ? [...II.rows, II.side.row] : II.rows;
      for (const TI of WI)
        if (!TI.done) {
          !TI.item || RI && !nQ(TI) || sI.add(TI.item);
          for (const [II, RI, WI] of null !== (QI = TI.chips) && void 0 !== QI ? QI : []) {
            var QI;
            RI < WI && sI.add(II)
          }
        } return sI
    }

    function LQ(II) {
      const RI = II.findIndex((II => !II.done && !II.away));
      return RI >= 0 ? RI : II.findIndex((II => !II.done))
    }

    function CQ(II, RI) {
      let [sI, WI, QI, TI, eI, gI, MI, OI, lI, AI] = II;
      return {
        id: RI,
        key: sI,
        params: WI,
        item: QI,
        amount: TI,
        total: eI,
        done: gI,
        chips: null !== MI && void 0 !== MI ? MI : null,
        current: !1,
        away: !0 === OI,
        madeFor: null !== lI && void 0 !== lI ? lI : [],
        also: null !== AI && void 0 !== AI ? AI : [],
        justFinished: !1
      }
    }
    const FQ = "baf2QuestItems",
      iQ = new Set;
    let mQ = new Set,
      VQ = null;

    function DQ(II) {
      const RI = jI(II.tutorial),
        sI = RI ? ZQ(II, !0) : iQ;
      "inventory" === eQ.b.get("openInGameMenuName") ? (VQ = null, (0, bQ.u)(sI)) : VQ = sI;
      const WI = RI ? ZQ(II, !1) : iQ;
      (0, EQ.b)(WI, mQ) || (mQ = WI, kQ.m.QA(FQ, mQ))
    }

    function BQ() {
      return (0, wQ.e)(FQ, (() => mQ))
    }
    var tQ = sI(41677);
    const fQ = [{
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

    function YQ(II, RI) {
      return [`Deposit Seed (${II})`, {
        item: oR[`${II} Deposit`],
        amount: RI
      }]
    }
    const UQ = Object.fromEntries([YQ("Coal", 8), YQ("Iron", 8), YQ("Copper", 8), YQ("Gold", 6), YQ("Voltite", 4), YQ("Uranium", 4)]),
      GQ = "Relay Coil",
      uQ = new Map;

    function NQ(II) {
      let RI = uQ.get(II);
      if (!RI) {
        const sI = Math.max(1, II);
        RI = fQ.filter((II => {
          var RI;
          return sI >= II.fromTier && sI <= (null !== (RI = II.untilTier) && void 0 !== RI ? RI : 1 / 0)
        })).map((II => II.later && sI >= II.later.tier ? {
          ...II,
          weight: II.later.weight
        } : II)), uQ.set(II, RI)
      }
      return RI
    }

    function aQ(II) {
      return NQ(II).some((II => {
        let {
          item: RI
        } = II;
        return RI === GQ
      }))
    }

    function oQ(II) {
      return II.startsWith("Deposit Seed (")
    }

    function PQ(II, RI) {
      const sI = NQ(II);
      return RI ? sI.filter((II => RI(II.item))) : sI
    }

    function yQ(II) {
      return II.reduce(((II, RI) => II + RI.weight), 0)
    }

    function hQ(II, RI) {
      const sI = PQ(II, RI),
        WI = yQ(sI);
      return sI.map((II => ({
        find: II,
        chance: II.weight / WI
      })))
    }
    const IT = 6e4,
      RT = new Intl.NumberFormat("en-US");

    function sT(II, RI) {
      const sI = II >= 10 ? Math.round(II) : Math.round(10 * II) / 10;
      return 0 === sI ? "0" : `${RI}${RT.format(sI)}`
    }

    function WT(II) {
      return II < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? RT.format(II) : II < 1e6 ? `${II<1e5?Math.floor(II/100)/10:Math.floor(II/1e3)}k` : Math.floor(II / 1e5) / 10 + "M"
    }

    function QT(II) {
      return II < 0 ? "\u2212" + -II : String(II)
    }

    function TT(II, RI) {
      const sI = Math.max(1, Math.round(RI));
      if (sI < 60) return II("buildAFactory2Game:durationSeconds", {
        seconds: String(sI)
      });
      const WI = Math.round(sI / 60);
      if (WI < 60) return II("buildAFactory2Game:durationMinutes", {
        minutes: String(WI)
      });
      const QI = String(Math.floor(WI / 60));
      return WI % 60 === 0 ? II("buildAFactory2Game:durationWholeHours", {
        hours: QI
      }) : II("buildAFactory2Game:durationHours", {
        hours: QI,
        minutes: String(WI % 60)
      })
    }
    var eT = sI(41679),
      gT = sI(1575);

    function MT(II, RI) {
      return null !== II && II > RI + 1
    }

    function OT(II) {
      const RI = 100 * II;
      return String(RI <= 0 || RI >= 1 ? Math.round(RI) : Math.max(.1, Math.round(10 * RI) / 10))
    }

    function lT(II) {
      let {
        item: RI,
        amount: sI
      } = II;
      return (0, gT.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, gT.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, gT.jsx)(qQ.d, {
            itemName: RI,
            amount: 0
          })
        }), sI > 1 && (0, gT.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", sI]
        })]
      })
    }

    function AT(II) {
      let {
        label: RI,
        names: sI
      } = II;
      const [QI, TI] = (0, WI.useState)(!1), eI = sI.join(" / ");
      return (0, gT.jsxs)(gT.Fragment, {
        children: [(0, gT.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: eI,
          "aria-expanded": QI,
          onClick: () => {
            TI(!QI)
          },
          children: RI
        }), QI && (0, gT.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: eI
        })]
      })
    }

    function cT(II) {
      let {
        tier: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)(), {
        key: WI,
        params: QI
      } = zI(RI, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), TI = sI(`buildAFactory2Game:${WI}`, QI);
      return (0, gT.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, gT.jsx)(JQ.b, {
          name: "lock"
        }), TI]
      })
    }
    const zT = (0, WI.createContext)(null);

    function JT() {
      const {
        t: II
      } = (0, zQ.H)(), RI = (0, WI.useContext)(zT);
      return (0, WI.useEffect)((() => null === RI || void 0 === RI ? void 0 : RI()), [RI]), (0, gT.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: II("buildAFactory2Game:recipeForQuest"),
        "aria-label": II("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function qT(II) {
      let {
        title: RI,
        count: sI,
        children: QI,
        startOpen: TI = !0
      } = II;
      const {
        t: eI
      } = (0, zQ.H)(), [gI, MI] = (0, WI.useState)((() => TI && !(0, eT.e)())), [OI, lI] = (0, WI.useState)(0), AI = (0, WI.useCallback)((() => (lI((II => II + 1)), () => {
        lI((II => II - 1))
      })), []);
      return (0, gT.jsxs)("div", {
        className: OQ()("Baf2Recipes", {
          Open: gI
        }),
        children: [(0, gT.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            MI(!gI)
          },
          "aria-expanded": gI,
          children: [eI("buildAFactory2Game:recipesToggle", {
            title: RI,
            count: String(sI)
          }), (0, gT.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: gI ? "\u25be" : "\u25b8"
          })]
        }), gI && (0, gT.jsxs)(zT.Provider, {
          value: AI,
          children: [(0, gT.jsx)("ul", {
            className: "Baf2RecipeList",
            children: QI
          }), OI > 0 && (0, gT.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, gT.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), eI("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const XT = "buildAFactory2Game:",
      wT = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const ET = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      kT = {
        "Uranium Grit": TI,
        "Raw Uranium": TI
      };

    function bT(II) {
      var RI;
      return null !== (RI = kT[II]) && void 0 !== RI ? RI : Math.max(WR(II), ET[II] ? WR(ET[II]) : 1, function(II) {
        const RI = QI.findIndex((RI => RI.cost.some((RI => RI.item === II))));
        return RI > TI ? RI : 1
      }(II))
    }

    function xT(II, RI) {
      return ST(RI) ? bT(RI) : function(II) {
        if (wT.has(II)) return 1;
        const RI = QI.findIndex((RI => RI.newDeposits.some((RI => {
          let {
            block: sI
          } = RI;
          return sI === II
        }))));
        return RI < 0 ? 1 : RI + 1
      }(II)
    }

    function ST(II) {
      return II in kT || AI(bT(II)) > 0
    }

    function HT(II, RI) {
      return BR(II, {
        coupled: !1,
        taught: null,
        atomic: gI() && RI >= 11
      }).recipes
    }

    function pT(II, RI) {
      const sI = cI(II, RI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI(II) > 0);
      return "open" === sI || "locked" === sI
    }

    function vT(II, RI) {
      return II.map(((II, sI) => ({
        value: II,
        idx: sI,
        tier: RI(II)
      }))).sort(((II, RI) => II.tier - RI.tier || II.idx - RI.idx)).map((II => {
        let {
          value: RI
        } = II;
        return RI
      }))
    }

    function KT(II, RI, sI) {
      const WI = cI(II, RI);
      if ("hidden" === WI || "open" === WI) return null;
      if ("teaser" === WI) return {
        tag: {
          translationKey: `${XT}${sI?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${XT}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const QI = zI(II, {
          tier: sI ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        TI = zI(II, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${XT}${QI.key}`,
          params: QI.params
        },
        reason: {
          translationKey: `${XT}${TI.key}`,
          params: TI.params
        }
      }
    }

    function rT(II) {
      return !oQ(II)
    }

    function dT(II) {
      let {
        seconds: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)();
      return (0, gT.jsx)(qT, {
        title: sI("buildAFactory2Game:recipesCuts", {
          seconds: RI
        }),
        count: 1,
        children: (0, gT.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, gT.jsx)(lT, {
            item: "Maple Sapling",
            amount: 1
          }), (0, gT.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, gT.jsx)(lT, {
            item: "Maple Log",
            amount: 1
          }), (0, gT.jsx)("span", {
            className: "Baf2RecipeName",
            children: sI("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function jT(II) {
      let {
        fertilised: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)();
      return (0, gT.jsxs)(qT, {
        title: sI("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, gT.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, gT.jsx)(lT, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, gT.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, gT.jsx)(lT, {
            item: "Wheat",
            amount: 1
          }), (0, gT.jsx)(lT, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, gT.jsx)("span", {
            className: "Baf2RecipeName",
            children: sI("buildAFactory2Game:recipeField")
          })]
        }), (0, gT.jsxs)("li", {
          className: OQ()("Baf2Recipe", {
            InUse: RI
          }),
          children: [(0, gT.jsx)(lT, {
            item: "Fertiliser",
            amount: 1
          }), (0, gT.jsx)("span", {
            className: "Baf2RecipeName",
            children: sI("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function nT(II) {
      let {
        tier: RI,
        seconds: sI
      } = II;
      const {
        t: WI
      } = (0, zQ.H)(), QI = function(II) {
        return II >= 5 ? zR : cR
      }(RI);
      return (0, gT.jsx)(qT, {
        title: WI("buildAFactory2Game:recipesBringsUp", {
          seconds: sI
        }),
        count: QI.length,
        children: QI.map((II => {
          let {
            item: RI,
            chance: sI
          } = II;
          return (0, gT.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, gT.jsx)(lT, {
              item: RI,
              amount: 1
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tQ.i)(WI, RI)
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: WI("buildAFactory2Game:recipeChance", {
                percent: OT(sI)
              })
            })]
          }, RI)
        }))
      })
    }

    function ZT(II) {
      let {
        tier: RI,
        seconds: sI,
        noSeeds: WI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)(), TI = BQ(), eI = hQ(RI, WI ? rT : void 0), gI = WI && hQ(RI).length > eI.length, MI = aQ(RI);
      return (0, gT.jsxs)(qT, {
        title: QI("buildAFactory2Game:recipesRecycles", {
          seconds: sI
        }),
        count: eI.length,
        children: [eI.map((II => {
          let {
            find: RI,
            chance: sI
          } = II;
          return (0, gT.jsxs)("li", {
            className: "Baf2Recipe",
            children: [TI.has(RI.item) && (0, gT.jsx)(JT, {}), (0, gT.jsx)(lT, {
              item: RI.item,
              amount: RI.amount
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tQ.i)(QI, RI.item)
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: QI("buildAFactory2Game:recipeChance", {
                percent: OT(sI)
              })
            })]
          }, RI.item)
        })), gI && (0, gT.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, gT.jsx)("span", {
            className: "Baf2RecipeName",
            children: QI("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), MI && (0, gT.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, gT.jsx)("span", {
            className: "Baf2RecipeName",
            children: QI("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function LT(II) {
      let {
        tier: RI,
        seconds: sI
      } = II;
      const {
        t: WI
      } = (0, zQ.H)(), QI = Object.entries(UQ).filter((II => {
        let [, {
          item: sI
        }] = II;
        return pT(bT(sI), RI, ST(sI))
      }));
      return (0, gT.jsx)(qT, {
        title: WI("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: sI
        }),
        count: QI.length,
        children: QI.map((II => {
          let [RI, {
            item: sI,
            amount: QI
          }] = II;
          return (0, gT.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, gT.jsx)(lT, {
              item: RI,
              amount: 1
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, gT.jsx)(lT, {
              item: sI,
              amount: QI
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tQ.i)(WI, sI)
            })]
          }, RI)
        }))
      })
    }

    function CT(II) {
      let {
        tier: RI,
        seconds: sI
      } = II;
      const {
        t: WI
      } = (0, zQ.H)(), QI = BQ(), TI = vT(Object.entries(oR).filter((II => {
        let [sI, WI] = II;
        return pT(xT(sI, WI), RI, ST(WI))
      })), (II => {
        let [RI, sI] = II;
        return xT(RI, sI)
      }));
      return (0, gT.jsx)(qT, {
        title: WI("buildAFactory2Game:recipesDigs", {
          seconds: sI
        }),
        count: TI.length,
        children: TI.map((II => {
          let [sI, TI] = II;
          const eI = xT(sI, TI),
            gI = eI > RI ? eI : null,
            MI = PR[sI],
            OI = null === gI && QI.has(TI);
          return (0, gT.jsxs)("li", {
            className: OQ()("Baf2Recipe", {
              Locked: null !== gI,
              Far: MT(gI, RI)
            }),
            children: [OI && (0, gT.jsx)(JT, {}), (0, gT.jsx)(lT, {
              item: sI,
              amount: 1
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, gT.jsx)(lT, {
              item: TI,
              amount: 1
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tQ.i)(WI, TI)
            }), void 0 !== MI && (0, gT.jsx)("span", {
              className: "Baf2RecipeMore",
              children: WI("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / MI)
              })
            }), null !== gI && (0, gT.jsx)(cT, {
              tier: gI
            })]
          }, sI)
        }))
      })
    }

    function FT(II) {
      var RI;
      let {
        def: sI,
        seconds: WI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)();
      return (0, gT.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, gT.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (RI = sI.fuels) && void 0 !== RI ? RI : []).map((II => (0, gT.jsx)(lT, {
            item: II,
            amount: 1
          }, II))), (0, gT.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, gT.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, gT.jsx)(JQ.b, {
              name: "bolt"
            }), QI("buildAFactory2Game:recipePower", {
              power: QR(sI.powerMade),
              seconds: WI
            })]
          })]
        })
      })
    }

    function iT(II) {
      let {
        def: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)();
      return (0, gT.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, gT.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, gT.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, gT.jsx)(JQ.b, {
              name: "bolt"
            }), sI("buildAFactory2Game:recipeMixer", {
              cryo: sT((0, TR.K)(RI, RI.cryoMade), "")
            })]
          })
        })
      })
    }

    function mT(II) {
      let {
        def: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)();
      return (0, gT.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, gT.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, gT.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, gT.jsx)(JQ.b, {
              name: "bolt"
            }), sI("buildAFactory2Game:recipeCondenser", {
              power: sT((0, TR.K)(RI, RI.powerPerOp), ""),
              water: sT((0, TR.K)(RI, RI.fluidMade), "")
            })]
          })
        })
      })
    }

    function VT(II) {
      let {
        kind: RI,
        def: sI,
        input: WI,
        tier: QI,
        noSeeds: TI = !1
      } = II;
      const eI = String(sI.opMs / 1e3);
      return GR(sI) ? (0, gT.jsx)(dT, {
        seconds: eI
      }) : sI.field ? (0, gT.jsx)(jT, {
        fertilised: null !== WI
      }) : sI.table ? (0, gT.jsx)(nT, {
        tier: QI,
        seconds: eI
      }) : sI.recycles ? (0, gT.jsxs)(gT.Fragment, {
        children: [(0, gT.jsx)(ZT, {
          tier: QI,
          seconds: eI,
          noSeeds: TI
        }), (0, gT.jsx)(LT, {
          tier: QI,
          seconds: eI
        })]
      }) : UR(sI) ? (0, gT.jsx)(CT, {
        tier: QI,
        seconds: eI
      }) : void 0 !== sI.fluidMade ? (0, gT.jsx)(mT, {
        def: sI
      }) : void 0 !== sI.cryoMade ? (0, gT.jsx)(iT, {
        def: sI
      }) : void 0 !== sI.powerMade ? (0, gT.jsx)(FT, {
        def: sI,
        seconds: eI
      }) : (0, gT.jsx)(DT, {
        kind: RI,
        input: WI,
        tier: QI,
        seconds: eI
      })
    }

    function DT(II) {
      let {
        kind: RI,
        input: sI,
        tier: WI,
        seconds: QI
      } = II;
      const {
        t: TI
      } = (0, zQ.H)(), eI = BQ(), gI = vT(function(II) {
        const RI = new Map;
        for (const QI of II) {
          var sI, WI;
          const II = [QI.output, QI.outputAmount, QI.inputAmount, null === (sI = QI.bonus) || void 0 === sI ? void 0 : sI.item, null === (WI = QI.bonus) || void 0 === WI ? void 0 : WI.chance].join("|"),
            TI = RI.get(II);
          TI ? TI.inputs.push(QI.input) : RI.set(II, {
            inputs: [QI.input],
            inputAmount: QI.inputAmount,
            output: QI.output,
            outputAmount: QI.outputAmount,
            bonus: QI.bonus
          })
        }
        return [...RI.values()]
      }(HT(RI, WI).filter(Is)), (II => bT(II.output))).filter((II => pT(bT(II.output), WI, ST(II.output))));
      return (0, gT.jsx)(qT, {
        title: TI("buildAFactory2Game:recipesEach", {
          seconds: QI
        }),
        count: gI.length,
        children: gI.map((II => {
          const RI = null !== sI && II.inputs.includes(sI),
            QI = II.inputs.length > 3 ? [RI ? sI : II.inputs[0]] : II.inputs,
            gI = bT(II.output) > WI ? bT(II.output) : null,
            MI = null === gI && eI.has(II.output);
          return (0, gT.jsxs)("li", {
            className: OQ()("Baf2Recipe", {
              InUse: RI,
              Locked: null !== gI,
              Far: MT(gI, WI)
            }),
            children: [MI && (0, gT.jsx)(JT, {}), QI.map(((RI, sI) => (0, gT.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [sI > 0 && (0, gT.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, gT.jsx)(lT, {
                item: RI,
                amount: II.inputAmount
              })]
            }, RI))), QI.length < II.inputs.length && (0, gT.jsx)(AT, {
              label: TI("buildAFactory2Game:recipeMore", {
                count: String(II.inputs.length - QI.length)
              }),
              names: II.inputs.filter((II => !QI.includes(II))).map((II => (0, tQ.i)(TI, II)))
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, gT.jsx)(lT, {
              item: II.output,
              amount: II.outputAmount
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tQ.i)(TI, II.output)
            }), II.bonus && (0, gT.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [TI("buildAFactory2Game:recipeBonus", {
                percent: OT(II.bonus.chance)
              }), (0, gT.jsx)(lT, {
                item: II.bonus.item,
                amount: 1
              })]
            }), null !== gI && (0, gT.jsx)(cT, {
              tier: gI
            })]
          }, `${II.output}|${II.inputs[0]}`)
        }))
      })
    }

    function BT(II) {
      let {
        taught: RI,
        tier: sI
      } = II;
      const {
        t: WI
      } = (0, zQ.H)(), QI = BQ(), TI = vT(Object.values(VR), (II => II.tier)).filter((II => pT(II.tier, sI)));
      return (0, gT.jsx)(qT, {
        title: WI("buildAFactory2Game:benchCanMake"),
        count: TI.length,
        startOpen: !1,
        children: TI.map((II => {
          const TI = II.tier > sI,
            eI = !TI && QI.has(II.output);
          return (0, gT.jsxs)("li", {
            className: OQ()("Baf2Recipe", {
              InUse: II.output === RI,
              Locked: TI,
              Far: MT(TI ? II.tier : null, sI)
            }),
            children: [eI && (0, gT.jsx)(JT, {}), (0, gT.jsx)(lT, {
              item: II.output,
              amount: II.outputAmount
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tQ.i)(WI, II.output)
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), II.inputs.map((II => (0, gT.jsx)(lT, {
              item: II.item,
              amount: II.amount
            }, II.item))), TI && (0, gT.jsx)(cT, {
              tier: II.tier
            })]
          }, II.output)
        }))
      })
    }
    var tT, fT, YT, UT, GT;
    const uT = HR.Generator,
      NT = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      aT = 1e3 * (null !== (tT = uT.powerMade) && void 0 !== tT ? tT : 0) / uT.opMs,
      oT = Math.min(...(null !== (fT = uT.fuels) && void 0 !== fT ? fT : []).map((II => aR[II]))) / 1e3,
      PT = HR["Volt Engine"],
      yT = 1e3 * (null !== (YT = PT.powerMade) && void 0 !== YT ? YT : 0) / PT.opMs,
      hT = aR[null !== (UT = null === (GT = PT.fuels) || void 0 === GT ? void 0 : GT[0]) && void 0 !== UT ? UT : ""] / 1e3;

    function Ie(II) {
      let {
        item: RI,
        label: sI,
        value: WI,
        note: QI,
        dim: TI
      } = II;
      return (0, gT.jsxs)("li", {
        className: OQ()("Baf2PowerRow", {
          Dim: TI
        }),
        children: [(0, gT.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, gT.jsx)(qQ.d, {
            itemName: RI,
            amount: 0
          })
        }), (0, gT.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, gT.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: sI
          }), QI && (0, gT.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: QI
          })]
        }), (0, gT.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: WI
        })]
      })
    }

    function Re(II, RI, sI, WI) {
      var QI;
      const TI = void 0 === WI ? HR[II] : function(II, RI) {
          if (null === RI) return II;
          let sI = IR.get(RI);
          return sI || (sI = {
            ...II,
            powerPerOp: hI(II, RI),
            farmMob: RI
          }, IR.set(RI, sI)), sI
        }(HR[II], WI),
        eI = RI && TI.couplable ? ZR(TI, sI) : TI;
      return 1e3 * (null !== (QI = eI.powerPerOp) && void 0 !== QI ? QI : 0) / eI.opMs
    }

    function se(II) {
      var RI, sI, WI, QI, TI, eI, gI, MI;
      let {
        message: OI
      } = II;
      const {
        t: lI
      } = (0, zQ.H)(), AI = (II, RI) => lI("buildAFactory2Game:powerPerSecond", {
        rate: sT(II, RI)
      }), [cI, zI] = OI.baf2PowerGenerators, JI = OI.baf2PowerGeneratorFuel, qI = OI.baf2PowerSunPanels, XI = null !== (RI = OI.baf2PowerSunShare) && void 0 !== RI ? RI : 1, wI = OI.baf2PowerVaults, EI = OI.baf2PowerUsers, [kI, bI] = null !== (sI = OI.baf2PowerEngines) && void 0 !== sI ? sI : [0, 0], xI = null !== (WI = OI.baf2PowerEngineCells) && void 0 !== WI ? WI : 0, SI = null !== (QI = OI.baf2PowerPads) && void 0 !== QI ? QI : 0, HI = null !== (TI = OI.baf2PowerCharge) && void 0 !== TI ? TI : 0, [pI, vI] = null !== (eI = OI.baf2PowerReactors) && void 0 !== eI ? eI : [0, 0], [KI, rI] = null !== (gI = OI.baf2PowerBatteries) && void 0 !== gI ? gI : [0, 0];
      let dI = lI("buildAFactory2Game:powerEngineCells", {
        amount: String(xI)
      });
      xI > 0 && bI > 0 && (dI = lI("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(xI),
        time: TT(lI, xI * hT / bI)
      }));
      let jI = lI("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(JI)
      });
      JI > 0 && zI > 0 && (jI = lI("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(JI),
        time: TT(lI, JI * oT / zI)
      }));
      const nI = cI + kI + qI + pI;
      return (0, gT.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, gT.jsxs)("section", {
          children: [(0, gT.jsxs)("h3", {
            children: [lI("buildAFactory2Game:powerMaking"), (0, gT.jsx)("span", {
              children: AI(OI.baf2PowerMadePerS, "+")
            })]
          }), (0, gT.jsxs)("ul", {
            children: [0 === nI && (0, gT.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: lI("buildAFactory2Game:powerNoMakers")
            }), cI > 0 && (0, gT.jsx)(Ie, {
              item: "Generator",
              label: `${(0,tQ.i)(lI,"Generator")} \xd7${cI}`,
              note: `${lI("buildAFactory2Game:powerRunning",{amount:String(zI)})} \xb7 ${jI}`,
              value: AI(zI * aT, "+"),
              dim: 0 === zI
            }), kI > 0 && (0, gT.jsx)(Ie, {
              item: "Volt Engine",
              label: `${(0,tQ.i)(lI,"Volt Engine")} \xd7${kI}`,
              note: `${lI("buildAFactory2Game:powerRunning",{amount:String(bI)})} \xb7 ${dI}`,
              value: AI(bI * yT, "+"),
              dim: 0 === bI
            }), qI > 0 && (0, gT.jsx)(Ie, {
              item: "Solar Panel",
              label: `${(0,tQ.i)(lI,"Solar Panel")} \xd7${qI}`,
              note: lI(XI < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: AI(4 * qI * XI, "+")
            }), pI > 0 && (0, gT.jsx)(Ie, {
              item: "Reactor Frame",
              label: `${lI("buildAFactory2Game:powerReactors")} \xd7${pI}`,
              note: lI("buildAFactory2Game:powerRunning", {
                amount: String(vI)
              }),
              value: AI(null !== (MI = OI.baf2PowerReactorPerS) && void 0 !== MI ? MI : 0, "+"),
              dim: 0 === vI
            })]
          })]
        }), (0, gT.jsxs)("section", {
          children: [(0, gT.jsxs)("h3", {
            children: [lI("buildAFactory2Game:powerStorage"), (0, gT.jsx)("span", {
              children: QR(OI.baf2PowerCap)
            })]
          }), (wI > 0 || KI > 0) && (0, gT.jsxs)("ul", {
            children: [wI > 0 && (0, gT.jsx)(Ie, {
              item: "Charge Vault",
              label: `${(0,tQ.i)(lI,"Charge Vault")} \xd7${wI}`,
              value: `+${QR(8e3*wI)}`
            }), KI > 0 && (0, gT.jsx)(Ie, {
              item: "Battery Cell",
              label: `${lI("buildAFactory2Game:powerBatteries")} \xd7${KI}`,
              value: `+${QR(rI)}`
            })]
          })]
        }), (0, gT.jsxs)("section", {
          children: [(0, gT.jsxs)("h3", {
            children: [lI("buildAFactory2Game:powerUsing"), (0, gT.jsx)("span", {
              children: AI(OI.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, gT.jsxs)("ul", {
            children: [0 === EI.length && 0 === SI && 0 === HI && (0, gT.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: lI("buildAFactory2Game:powerNoUsers")
            }), EI.map((II => {
              let [RI, sI, WI, QI, TI = 1, eI] = II, gI = sI ? lI(NT[TI - 1], {
                name: (0, tQ.i)(lI, RI)
              }) : (0, tQ.i)(lI, RI);
              return void 0 !== eI && (gI = lI("buildAFactory2Game:powerFarmName", {
                name: gI,
                mob: lI(oI(eI))
              })), (0, gT.jsx)(Ie, {
                item: RI,
                label: `${gI} \xd7${WI}`,
                note: lI("buildAFactory2Game:powerRunning", {
                  amount: String(QI)
                }),
                value: QI > 0 ? AI(QI * Re(RI, sI, TI, eI), "\u2212") : lI("buildAFactory2Game:powerIdle"),
                dim: 0 === QI
              }, `${RI}|${sI}|${TI}|${eI}`)
            })), SI > 0 && (0, gT.jsx)(Ie, {
              item: "Charging Pad",
              label: `${(0,tQ.i)(lI,"Charging Pad")} \xd7${SI}`,
              value: lI("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), HI > 0 && (0, gT.jsx)(Ie, {
              item: "Homestead Core",
              label: lI("buildAFactory2Game:powerCharge"),
              value: AI(HI, "\u2212")
            }), OI.baf2PowerStarved > 0 && (0, gT.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, gT.jsx)(JQ.b, {
                name: "triangle-exclamation"
              }), lI("buildAFactory2Game:powerStarved", {
                amount: String(OI.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var We = sI(6030),
      Qe = sI(1829);
    class Te {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(II) {
        this.message = II;
        for (const RI of this.listeners) RI()
      }
      get() {
        return this.message
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    }
    class ee extends Te {}

    function ge(II, RI) {
      const sI = () => {
          const sI = II.get();
          if (!sI || !RI) return sI;
          const [WI, QI, TI] = sI.baf2PowerAt;
          return WI === RI[0] && QI === RI[1] && TI === RI[2] ? sI : null
        },
        [QI, TI] = (0, WI.useState)(sI);
      return (0, WI.useEffect)((() => (TI(sI()), II.subscribe((() => {
        TI(sI())
      })))), [II, ...null !== RI && void 0 !== RI ? RI : []]), QI
    }

    function Me(II) {
      return {
        stored: II.baf2PowerStored,
        cap: II.baf2PowerCap,
        madePerS: II.baf2PowerMadePerS,
        usedPerS: II.baf2PowerUsedPerS
      }
    }

    function Oe(II) {
      let {
        stored: RI,
        cap: sI
      } = II;
      return (0, gT.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, gT.jsx)("div", {
          style: {
            width: `${Math.min(100,100*RI/Math.max(1,sI))}%`
          }
        })
      })
    }

    function le(II) {
      let {
        figures: RI,
        labelled: sI = !1
      } = II;
      const {
        t: WI
      } = (0, zQ.H)(), QI = RI.madePerS - RI.usedPerS, {
        text: TI,
        draining: eI
      } = function(II, RI) {
        let {
          stored: sI,
          cap: WI,
          madePerS: QI,
          usedPerS: TI
        } = RI;
        const eI = QI - TI;
        return sI >= WI ? {
          text: II("buildAFactory2Game:powerFull"),
          draining: !1
        } : eI > .05 ? {
          text: II("buildAFactory2Game:powerFullIn", {
            time: TT(II, (WI - sI) / eI)
          }),
          draining: !1
        } : eI < -.05 ? {
          text: II("buildAFactory2Game:powerEmptyIn", {
            time: TT(II, sI / -eI)
          }),
          draining: !0
        } : {
          text: II("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(WI, RI);
      return (0, gT.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, gT.jsx)(Oe, {
          stored: RI.stored,
          cap: RI.cap
        }), (0, gT.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, gT.jsx)("span", {
            children: WI(sI ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: QR(RI.stored),
              cap: QR(RI.cap)
            })
          }), (0, gT.jsxs)("span", {
            className: OQ()("Baf2PowerNet", {
              Draining: eI
            }),
            children: [WI("buildAFactory2Game:powerPerSecond", {
              rate: sT(Math.abs(QI), QI < 0 ? "\u2212" : "+")
            }), " \xb7 ", TI]
          })]
        })]
      })
    }

    function Ae(II) {
      let {
        stored: RI,
        cap: sI,
        rates: WI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)();
      return WI ? (0, gT.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, gT.jsx)(le, {
          figures: {
            stored: RI,
            cap: sI,
            madePerS: WI[0],
            usedPerS: WI[1]
          },
          labelled: !0
        })
      }) : (0, gT.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, gT.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, gT.jsx)(Oe, {
            stored: RI,
            cap: sI
          }), (0, gT.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, gT.jsx)("span", {
              children: QI("buildAFactory2Game:powerStoredLabelled", {
                stored: QR(RI),
                cap: QR(sI)
              })
            })
          })]
        })
      })
    }

    function ce(II) {
      let {
        store: RI,
        close: sI
      } = II;
      const {
        t: WI
      } = (0, zQ.H)(), QI = ge(RI);
      return (0, gT.jsx)(We.c, {
        close: sI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, gT.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              children: [(0, gT.jsx)("h2", {
                id: "baf2PowerTitle",
                children: WI("buildAFactory2Game:powerTitle")
              }), (0, gT.jsx)("p", {
                children: WI("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, gT.jsx)(Qe.o, {
              onClick: sI
            })]
          }), QI && (0, gT.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, gT.jsx)(le, {
              figures: Me(QI)
            }), (0, gT.jsx)(se, {
              message: QI
            })]
          })]
        })
      })
    }

    function ze(II) {
      var RI;
      let {
        kind: sI,
        def: QI,
        rT: TI,
        power: eI,
        stored: gI,
        cap: MI
      } = II;
      const {
        t: OI
      } = (0, zQ.H)(), lI = ge(eI, TI), [AI, cI] = (0, WI.useState)(!1);
      return (0, gT.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, gT.jsx)(VT, {
          kind: sI,
          def: QI,
          input: null,
          tier: null !== (RI = null === lI || void 0 === lI ? void 0 : lI.baf2PowerTier) && void 0 !== RI ? RI : 1
        }), (0, gT.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: OI("buildAFactory2Game:powerTitle")
        }), lI && (0, gT.jsx)(le, {
          figures: Me(lI)
        }), !lI && (0, gT.jsx)(Ae, {
          stored: gI,
          cap: MI,
          rates: null
        }), lI && (0, gT.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            cI(!AI)
          },
          "aria-expanded": AI,
          children: OI(AI ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), lI && AI && (0, gT.jsx)(se, {
          message: lI
        })]
      })
    }
    class Je {
      constructor(II) {
        this.sendMessageToServer = II, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(II, RI) {
        this.sendMessageToServer(II, RI)
      }
      sendIslandEdit(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = sI, this.send(II, RI), this.islandEdits.count
      }
      syncIslandEdits(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: sI
        } = this, WI = RI - sI.lastAtMs < xQ.b;
        sI.count = WI ? Math.max(sI.count, II) : II
      }
    }
    const qe = (0, WI.createContext)(null);

    function Xe() {
      const II = (0, WI.useContext)(qe);
      if (!II) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return II
    }

    function we(II, RI) {
      return null !== RI && void 0 !== RI ? RI : 1 === II
    }

    function Ee(II, RI) {
      return II.every((II => {
        var sI;
        let [WI, , QI] = II;
        return !we(QI, null === (sI = RI.get(WI)) || void 0 === sI ? void 0 : sI.gA)
      }))
    }

    function ke(II, RI, sI) {
      if (0 === II.size) return II;
      const WI = new Map(II);
      for (const [QI, TI] of II) {
        const II = RI.find((II => {
          let [RI] = II;
          return RI === QI
        }));
        (!II || TI.gA === (1 === II[2]) || TI.atMs < sI) && WI.delete(QI)
      }
      return WI
    }

    function be(II) {
      var RI;
      let {
        rT: sI,
        input: QI,
        drops: TI,
        seconds: eI
      } = II;
      const {
        t: gI
      } = (0, zQ.H)(), MI = Xe(), [OI, lI] = (0, WI.useState)(new Map);
      (0, WI.useEffect)((() => {
        TI && lI((II => ke(II, TI, Date.now() - xQ.b)))
      }), [TI]), (0, WI.useEffect)((() => {
        const II = function(II, RI) {
          let sI = null;
          for (const {
              atMs: WI
            }
            of II.values()) sI = null === sI ? WI : Math.min(sI, WI);
          return null === sI ? null : sI + RI
        }(OI, xQ.b);
        if (null === II || !TI) return;
        const RI = setTimeout((() => {
          lI((II => ke(II, TI, Date.now() - xQ.b)))
        }), Math.max(0, II - Date.now()) + 1);
        return () => {
          clearTimeout(RI)
        }
      }), [OI, TI]);
      const AI = PI(QI),
        cI = null !== AI && null !== TI && Ee(TI, OI),
        zI = function(II, RI, sI) {
          return null === II || null === RI || Ee(RI, sI) ? 0 : uI[UI[II]]
        }(AI, TI, OI);
      return (0, gT.jsxs)(qT, {
        title: gI("buildAFactory2Game:farmDropsTitle", {
          seconds: eI
        }),
        count: null !== (RI = null === TI || void 0 === TI ? void 0 : TI.length) && void 0 !== RI ? RI : 0,
        children: [zI > 0 && (0, gT.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: gI("buildAFactory2Game:farmDropsPower", {
            power: String(zI)
          })
        }), (null === AI || !TI) && (0, gT.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: gI("buildAFactory2Game:farmDropsEmpty")
        }), cI && (0, gT.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: gI("buildAFactory2Game:farmDropsAllVoided")
        }), null !== AI && (null === TI || void 0 === TI ? void 0 : TI.map((II => {
          var RI;
          let [WI, QI, TI] = II;
          const eI = QI < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            AI = we(TI, null === (RI = OI.get(WI)) || void 0 === RI ? void 0 : RI.gA);
          return (0, gT.jsxs)("li", {
            className: OQ()("Baf2Recipe Baf2FarmDrop", {
              Voided: !AI
            }),
            children: [(0, gT.jsx)(lT, {
              item: WI,
              amount: 1
            }), (0, gT.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tQ.i)(gI, WI)
            }), (0, gT.jsx)("span", {
              className: "Baf2FarmRate",
              children: gI(eI, {
                amount: String(QI)
              })
            }), (0, gT.jsx)("button", {
              type: "button",
              className: OQ()("Baf2FarmToggle SmallTextBold", {
                Kept: AI
              }),
              "aria-pressed": AI,
              onClick: () => {
                lI(new Map(OI).set(WI, {
                  gA: !AI,
                  atMs: Date.now()
                })), MI.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [sI[0], sI[1], sI[2]],
                  baf2FarmVoidItem: WI
                })
              },
              children: gI(AI ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, WI)
        })))]
      })
    }
    var xe;
    const Se = String(null !== (xe = HR.Synthesizer.waterPerOp) && void 0 !== xe ? xe : 0);

    function He(II) {
      let {
        rT: RI,
        taught: sI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)(), TI = Xe(), [eI, gI] = (0, WI.useState)(null);
      (0, WI.useEffect)((() => {
        null !== eI && sI === eI && gI(null)
      }), [eI, sI]);
      const MI = null !== eI && void 0 !== eI ? eI : sI;
      let OI = QI("buildAFactory2Game:synthPick");
      return null !== MI && (OI = QI("buildAFactory2Game:synthGrows", {
        name: (0, tQ.i)(QI, MI),
        input: (0, tQ.i)(QI, JR),
        water: Se
      })), (0, gT.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, gT.jsx)("div", {
          className: OQ()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === MI
          }),
          children: OI
        }), (0, gT.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: qR.map(((II, sI) => {
            const WI = (0, tQ.i)(QI, II),
              eI = II === MI;
            return (0, gT.jsx)("li", {
              children: (0, gT.jsx)("button", {
                type: "button",
                className: OQ()("Baf2SynthTile", {
                  Selected: eI
                }),
                title: WI,
                "aria-label": WI,
                "aria-pressed": eI,
                onClick: () => {
                  eI || (gI(II), TI.send("baf2Synth", {
                    baf2SynthAt: [RI[0], RI[1], RI[2]],
                    baf2SynthChoice: sI
                  }))
                },
                children: (0, gT.jsx)(qQ.d, {
                  itemName: II,
                  amount: 0
                })
              })
            }, II)
          }))
        })]
      })
    }
    const pe = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function ve(II) {
      let {
        kind: RI,
        tier: sI,
        coupled: WI,
        level: QI,
        slot: TI
      } = II;
      const {
        t: eI
      } = (0, zQ.H)(), MI = WR(vR);
      if (!WI && null !== sI && sI < MI) return (0, gT.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, gT.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, gT.jsx)(JQ.b, {
            name: "lock"
          })
        }), (0, gT.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: eI("buildAFactory2Game:upgradeLocked")
        }), (0, gT.jsx)("span", {
          className: "Baf2TierTag",
          children: eI("buildAFactory2Game:tierTag", {
            tier: String(MI)
          })
        })]
      });
      const OI = function(II, RI) {
          if (gI() && "Crusher" !== II && null !== RI) {
            if (Ke(rR, RI)) return {
              item: rR,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Ke(KR, RI)) return {
              item: KR,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: vR,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(RI, sI),
        lI = eI(WI ? pe[QI - 1] : OI.emptyKey),
        AI = null !== sI ? function(II, RI, sI, WI) {
          if (!gI() || !sI || "Crusher" === II || RI < 10) return null;
          const QI = WR(rR);
          if (WI < 3 && QI > 1 && (2 === WI || RI >= QI)) return {
            tier: QI,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const TI = WR(KR);
          if (1 === WI && TI > 1) return {
            tier: TI,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(RI, sI, WI, QI) : null;
      return (0, gT.jsxs)("div", {
        className: OQ()("Baf2UpgradeSocket", {
          Fitted: WI
        }),
        children: [(0, gT.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [WI && TI, !WI && (0, gT.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, gT.jsx)(qQ.d, {
              itemName: OI.item,
              amount: 0
            })
          })]
        }), (0, gT.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, gT.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: eI("buildAFactory2Game:upgradeTitle")
          }), (0, gT.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: lI
          }), WI && QI >= 2 && "Crusher" === RI && (0, gT.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: eI("buildAFactory2Game:couplerCrusherHint")
          }), AI && null !== sI && sI < AI.tier && (0, gT.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, gT.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, gT.jsx)(JQ.b, {
                name: "lock"
              })
            }), eI(AI.lockedKey), (0, gT.jsx)("span", {
              className: "Baf2TierTag",
              children: eI("buildAFactory2Game:tierTag", {
                tier: String(AI.tier)
              })
            })]
          }), AI && null !== sI && sI >= AI.tier && (0, gT.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: eI(AI.nextKey)
          })]
        })]
      })
    }

    function Ke(II, RI) {
      const sI = WR(II);
      return sI > 1 && RI >= sI
    }
    var re = sI(40176);
    const de = (0, TR.K)(HR.Condenser, HR.Condenser.fluidMade),
      je = .05;
    class ne extends Te {}

    function Ze(II) {
      return sT(II, "")
    }

    function Le(II, RI, sI) {
      return II(RI ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: sI
      })
    }

    function Ce(II, RI, sI, WI) {
      return sI <= je && WI <= je ? null : WI <= je || sI <= je ? Le(II, RI, WI <= je ? sT(sI, "+") : sT(WI, "\u2212")) : II(RI ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Ze(sI),
        used: Ze(WI)
      })
    }

    function Fe(II, RI) {
      return Math.min(100, 100 * II / Math.max(1, RI))
    }

    function ie(II) {
      let {
        stored: RI,
        cap: sI,
        netPerS: WI,
        rates: QI,
        cryo: TI
      } = II;
      const {
        t: eI
      } = (0, zQ.H)(), gI = function(II, RI, sI, WI) {
        return sI <= 0 ? II("buildAFactory2Game:waterNoStorage") : RI >= sI ? II("buildAFactory2Game:powerFull") : WI > je ? II("buildAFactory2Game:powerFullIn", {
          time: TT(II, (sI - RI) / WI)
        }) : WI < -.05 ? RI <= 0 ? II("buildAFactory2Game:waterEmpty") : II("buildAFactory2Game:powerEmptyIn", {
          time: TT(II, RI / -WI)
        }) : II("buildAFactory2Game:powerSteady")
      }(eI, RI, sI, WI), MI = sI > 0 && RI < sI && Math.abs(WI) <= je, OI = eI(TI ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), lI = null !== QI ? `${QI} \xb7 ${gI}` : MI ? OI : `${OI} \xb7 ${gI}`;
      return (0, gT.jsxs)(gT.Fragment, {
        children: [(0, gT.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, gT.jsx)("div", {
            style: {
              width: `${Fe(RI,sI)}%`
            }
          })
        }), (0, gT.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, gT.jsx)("span", {
            children: sI > 0 && eI("buildAFactory2Game:powerStored", {
              stored: (0, TR.X)(RI),
              cap: (0, TR.X)(sI)
            })
          }), (0, gT.jsx)("span", {
            className: OQ()("Baf2WaterNet", {
              Draining: WI < -.05
            }),
            children: lI
          })]
        })]
      })
    }

    function me(II) {
      let {
        water: RI,
        at: sI,
        side: WI = null
      } = II;
      const {
        t: QI
      } = (0, zQ.H)(), TI = Xe(), [eI, gI, MI] = RI;
      return (0, gT.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, gT.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, gT.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: QI(null === WI ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${WI}`)
          }), (0, gT.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              TI.send(TR.D, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [sI[0], sI[1], sI[2]],
                baf2WaterOpenCryo: "cryoOut" === WI
              })
            },
            children: QI("buildAFactory2Game:waterDetails")
          })]
        }), (0, gT.jsx)(ie, {
          stored: eI,
          cap: gI,
          netPerS: MI,
          rates: Le(QI, "cryoOut" === WI, sT(Math.abs(MI), MI < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === WI
        })]
      })
    }

    function Ve(II, RI) {
      var sI, WI, QI;
      const TI = !0 === RI.baf2WaterCryo,
        eI = null !== (sI = null === (WI = RI.baf2WaterMakers.find((II => II[0] === (TI ? TR.e : "Condenser")))) || void 0 === WI ? void 0 : WI[1]) && void 0 !== sI ? sI : 0,
        gI = [],
        MI = (RI, sI, WI) => {
          RI > 0 && gI.push(II(1 === RI ? sI : WI, {
            count: String(RI)
          }))
        };
      return TI ? MI(eI, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : MI(eI, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), MI(null !== (QI = RI.baf2WaterPipes) && void 0 !== QI ? QI : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), MI(RI.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), gI.join(" \xb7 ")
    }

    function De(II, RI) {
      if (!0 === RI.baf2WaterCryo) return function(II, RI) {
        const sI = HR[TR.e];
        switch (RI.baf2WaterThis) {
          case "pipe":
            return {
              text: II("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: II("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: II("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: II("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: II("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: II("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: II("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var WI;
            const [QI, TI] = null !== (WI = RI.baf2WaterThisRates) && void 0 !== WI ? WI : [(0, TR.K)(sI, sI.cryoMade), (0, TR.K)(sI, sI.powerPerOp)];
            return !0 === RI.baf2WaterDriven ? {
              text: II("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Ze(QI)
              }),
              bad: !1
            } : {
              text: II("buildAFactory2Game:cryoThisMixer", {
                rate: Ze(QI),
                power: Ze(TI)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: II("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(II, RI);
      const sI = !0 === RI.baf2WaterDriven,
        WI = HR.Condenser;
      switch (RI.baf2WaterThis) {
        case "pipe":
          return {
            text: II("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: II("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: II("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: II("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: II("buildAFactory2Game:waterThisTank", {
              tank: (0, TR.X)(TR.u),
              cap: (0, TR.X)(RI.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var QI;
          const [TI, eI] = null !== (QI = RI.baf2WaterThisRates) && void 0 !== QI ? QI : [de, (0, TR.K)(WI, WI.powerPerOp)];
          return sI ? {
            text: II("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Ze(TI)
            }),
            bad: !1
          } : {
            text: II("buildAFactory2Game:waterThisCondenser", {
              rate: Ze(TI),
              power: Ze(eI)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: II("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Be(II, RI) {
      const sI = RI.baf2WaterMakers.some((II => !0 === II[5]));
      if (!0 === RI.baf2WaterCryo) {
        const WI = RI.baf2WaterUsedPerS - RI.baf2WaterMadePerS,
          QI = sI || WI <= je ? 0 : (0, TR.G)(WI);
        return 0 === QI ? null : QI > 1 ? II("buildAFactory2Game:cryoNextMixers", {
          mixers: String(QI)
        }) : II("buildAFactory2Game:cryoNextOne")
      }
      const WI = sI ? null : function(II, RI) {
        const sI = RI - II;
        return sI <= je ? null : Math.ceil(sI / de)
      }(RI.baf2WaterMadePerS, RI.baf2WaterUsedPerS);
      return null === WI ? null : WI > 1 ? II("buildAFactory2Game:waterNextCondensers", {
        condensers: String(WI)
      }) : II("buildAFactory2Game:waterNextOne")
    }

    function te(II) {
      let {
        item: RI,
        label: sI,
        note: WI,
        value: QI,
        dim: TI,
        bad: eI
      } = II;
      return (0, gT.jsxs)("li", {
        className: OQ()("Baf2WaterRow", {
          Dim: TI,
          Bad: eI
        }),
        children: [(0, gT.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, gT.jsx)(qQ.d, {
            itemName: RI,
            amount: 0
          })
        }), (0, gT.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, gT.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: sI
          }), WI && (0, gT.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: WI
          })]
        }), (0, gT.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: QI
        })]
      })
    }

    function fe(II) {
      return re.r[II] ? II : "Reactor Port"
    }

    function Ye(II) {
      let {
        message: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)(), WI = !0 === RI.baf2WaterCryo, QI = (II, RI) => Le(sI, WI, sT(II, RI));
      return (0, gT.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, gT.jsxs)("section", {
          children: [(0, gT.jsxs)("h3", {
            children: [sI("buildAFactory2Game:waterMakes"), (0, gT.jsx)("span", {
              children: QI(RI.baf2WaterMadePerS, "+")
            })]
          }), (0, gT.jsxs)("ul", {
            children: [0 === RI.baf2WaterMakers.length && (0, gT.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: sI(WI ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), RI.baf2WaterMakers.map((II => {
              let [RI, WI, TI, eI, gI, MI] = II;
              const OI = sI("buildAFactory2Game:powerRunning", {
                amount: String(TI)
              });
              let lI = gI > 0 ? sI("buildAFactory2Game:waterMakerPower", {
                running: OI,
                power: Ze(gI)
              }) : OI;
              return MI && (lI = sI(0 === TI && eI <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, gT.jsx)(te, {
                item: RI,
                label: `${(0,tQ.i)(sI,RI)} \xd7${WI}`,
                note: lI,
                value: TI > 0 || MI && eI > 0 ? QI(eI, "+") : sI("buildAFactory2Game:powerIdle"),
                dim: 0 === TI && !MI,
                bad: MI
              }, RI)
            }))]
          })]
        }), (0, gT.jsxs)("section", {
          children: [(0, gT.jsxs)("h3", {
            children: [sI("buildAFactory2Game:waterUses"), (0, gT.jsx)("span", {
              children: QI(RI.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, gT.jsxs)("ul", {
            children: [0 === RI.baf2WaterUsers.length && (0, gT.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: sI(WI ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), RI.baf2WaterUsers.map((II => {
              let [RI, WI, TI, eI] = II;
              const gI = re.r[RI] ? (0, tQ.i)(sI, RI) : RI;
              return (0, gT.jsx)(te, {
                item: fe(RI),
                label: WI > 1 ? `${gI} \xd7${WI}` : gI,
                note: eI ? sI("buildAFactory2Game:waterPortFirst") : void 0,
                value: TI > 0 ? QI(TI, "\u2212") : sI("buildAFactory2Game:powerIdle"),
                dim: 0 === TI
              }, RI)
            }))]
          })]
        })]
      })
    }

    function Ue(II) {
      var RI, sI, QI, TI, eI;
      let {
        store: gI,
        close: MI
      } = II;
      const {
        t: OI
      } = (0, zQ.H)(), lI = function(II) {
        const [RI, sI] = (0, WI.useState)((() => II.get()));
        return (0, WI.useEffect)((() => (sI(II.get()), II.subscribe((() => {
          sI(II.get())
        })))), [II]), RI
      }(gI), AI = null !== (RI = null === lI || void 0 === lI ? void 0 : lI.baf2WaterStored) && void 0 !== RI ? RI : 0, cI = null !== (sI = null === lI || void 0 === lI ? void 0 : lI.baf2WaterCap) && void 0 !== sI ? sI : 0, zI = null !== (QI = null === lI || void 0 === lI ? void 0 : lI.baf2WaterMadePerS) && void 0 !== QI ? QI : 0, JI = null !== (TI = null === lI || void 0 === lI ? void 0 : lI.baf2WaterUsedPerS) && void 0 !== TI ? TI : 0, qI = null !== (eI = null === lI || void 0 === lI ? void 0 : lI.baf2WaterNetPerS) && void 0 !== eI ? eI : zI - JI, XI = lI && De(OI, lI), wI = lI && Be(OI, lI), EI = !0 === (null === lI || void 0 === lI ? void 0 : lI.baf2WaterCryo);
      return (0, gT.jsx)(We.c, {
        close: MI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, gT.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== lI && cI <= 0 ? (0, gT.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, gT.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, gT.jsx)(qQ.d, {
                  itemName: EI ? Qs.g : TR.m,
                  amount: 0
                })
              }), (0, gT.jsxs)("div", {
                children: [(0, gT.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: OI(EI ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), lI && (0, gT.jsx)("p", {
                  children: Ve(OI, lI)
                })]
              })]
            }), (0, gT.jsx)(Qe.o, {
              onClick: MI
            })]
          }), lI && XI && (0, gT.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, gT.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, gT.jsx)(ie, {
                stored: AI,
                cap: cI,
                netPerS: qI,
                cryo: EI,
                rates: Ce(OI, EI, zI, JI)
              })
            }), (0, gT.jsx)("div", {
              className: OQ()("Baf2WaterThis", {
                Bad: XI.bad
              }),
              children: XI.text
            }), lI.baf2WaterDriven && (0, gT.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, gT.jsx)(JQ.b, {
                name: "bolt"
              }), OI(EI ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), wI && (0, gT.jsx)("p", {
              className: "Baf2WaterNext",
              children: wI
            }), (0, gT.jsx)(Ye, {
              message: lI
            })]
          })]
        })
      })
    }

    function Ge(II) {
      let {
        requests: RI,
        children: sI
      } = II;
      return (0, gT.jsx)(qe.Provider, {
        value: RI,
        children: (0, gT.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: II => {
            II.repeat && "Enter" === II.key && (II.preventDefault(), II.stopPropagation())
          },
          children: sI
        })
      })
    }
    class ue {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(II, RI) {
        const sI = this.get(II);
        sI && null === RI.opLeftMs && null === RI.fuelLeftMs && RI.status === sI.status ? RI = {
          ...RI,
          opLeftMs: sI.opLeftMs,
          fuelLeftMs: sI.fuelLeftMs,
          burning: sI.burning
        } : this.updates++, this.pos = II, this.view = RI;
        for (const WI of this.listeners) WI()
      }
      get(II) {
        return null !== this.pos && this.pos[0] === II[0] && this.pos[1] === II[1] && this.pos[2] === II[2] ? this.view : null
      }
      forget(II) {
        null !== this.get(II) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    }

    function Ne(II, RI, sI, WI) {
      return "noFuel" === RI && WI && !NR(HR[II]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === RI && !0 === (null === sI || void 0 === sI ? void 0 : sI.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === RI && !0 === (null === sI || void 0 === sI ? void 0 : sI.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === RI && !0 === (null === sI || void 0 === sI ? void 0 : sI.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === RI && !0 === (null === sI || void 0 === sI ? void 0 : sI.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : ae(RI, sI) ? "buildAFactory2Game:machineStatus_noInputShort" : function(II, RI) {
        const sI = HR[II];
        if ("noFuel" === RI && void 0 !== sI.fuels) return NR(sI) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (sI.mobFarm && ("noInput" === RI || "badInput" === RI)) return `buildAFactory2Game:machineStatus_${RI}MobFarm`;
        if ("outputFull" === RI && (void 0 !== sI.table || sI.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === RI && iR(sI)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== sI.cryoMade && ("noInput" === RI || "noOutlet" === RI || "fluidFull" === RI)) return `buildAFactory2Game:machineStatus_${RI}Mixer`;
        return `buildAFactory2Game:machineStatus_${RI}`
      }(II, RI)
    }

    function ae(II, RI) {
      return "noInput" === II && null !== RI && void 0 !== RI && RI.input && RI.inputShort ? {
        input: RI.input,
        short: RI.inputShort
      } : null
    }

    function oe(II) {
      return lQ(II) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== II.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Pe(II) {
      const RI = (0, fI.Pe)(II);
      return `Baf2Pane Baf2Pane${RI.charAt(0).toUpperCase()}${RI.slice(1)}`
    }

    function ye(II, RI) {
      const [sI, QI] = (0, WI.useState)((() => II.get(RI)));
      return (0, WI.useEffect)((() => {
        QI(II.get(RI));
        const sI = II.subscribe((() => {
          QI(II.get(RI))
        }));
        return () => {
          sI(), II.forget(RI)
        }
      }), [II, ...RI]), sI
    }

    function he(II, RI, sI, WI) {
      const QI = HR[II],
        TI = RI && QI.couplable ? ZR(QI, sI) : QI,
        eI = null !== WI && UR(TI) ? function(II, RI) {
          var sI;
          return null !== (sI = null !== RI && UR(II) ? PR[RI] : void 0) && void 0 !== sI ? sI : II.opMs
        }(TI, yR(WI)) : TI.opMs;
      return eI === TI.opMs ? TI : {
        ...TI,
        opMs: eI
      }
    }

    function Ig(II) {
      let {
        running: RI,
        opMs: sI,
        opLeftMs: WI,
        updateCount: QI
      } = II;
      return (0, gT.jsx)("div", {
        className: OQ()("Baf2MachineProgress", {
          Running: RI
        }),
        children: (0, gT.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: sI / 1e3 + "s",
            animationDelay: null === WI ? void 0 : (WI - sI) / 1e3 + "s"
          }
        }, QI)
      })
    }

    function Rg(II) {
      let {
        running: RI,
        leftMs: sI,
        periodMs: WI,
        updateCount: QI
      } = II;
      const {
        t: TI
      } = (0, zQ.H)(), eI = Math.min(Math.max(null !== sI && void 0 !== sI ? sI : 0, 0), WI), gI = RI && eI > 0, MI = TI("buildAFactory2Game:machineBarFuel");
      return (0, gT.jsx)("div", {
        className: OQ()("Baf2FuelBurn", {
          Draining: gI
        }),
        role: "img",
        title: MI,
        "aria-label": MI,
        children: (0, gT.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: gI ? {
            animationDuration: WI / 1e3 + "s",
            animationDelay: (eI - WI) / 1e3 + "s"
          } : {
            transform: `scaleY(${eI/WI})`
          }
        }, QI)
      })
    }

    function sg(II, RI, sI) {
      let [WI, QI] = sI;
      const TI = 1 !== WI ? cQ(RI) : null;
      return {
        amount: WI,
        have: QI,
        item: II(TI || (0, tQ.e)(RI))
      }
    }

    function Wg(II) {
      return UR(II) ? "buildAFactory2Game:machineBarMining" : GR(II) ? "buildAFactory2Game:machineBarCutting" : void 0 !== II.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Qg(II) {
      var RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI;
      let {
        kind: bI,
        rT: xI,
        store: SI,
        power: HI,
        renderSlot: pI
      } = II;
      const {
        t: vI
      } = (0, zQ.H)(), KI = ye(SI, xI), rI = HR[bI], dI = null !== (RI = null === KI || void 0 === KI ? void 0 : KI.coupled) && void 0 !== RI && RI, jI = null !== (sI = null === KI || void 0 === KI ? void 0 : KI.couplerLevel) && void 0 !== sI ? sI : 1, nI = he(bI, dI, jI, null !== (WI = null === KI || void 0 === KI || null === (QI = KI.dug) || void 0 === QI ? void 0 : QI.item) && void 0 !== WI ? WI : null), ZI = null !== (TI = null === KI || void 0 === KI ? void 0 : KI.status) && void 0 !== TI ? TI : null, LI = null !== (eI = null === KI || void 0 === KI ? void 0 : KI.power) && void 0 !== eI ? eI : null, CI = null !== (gI = null === KI || void 0 === KI ? void 0 : KI.opLeftMs) && void 0 !== gI ? gI : null, FI = null !== (MI = null === KI || void 0 === KI ? void 0 : KI.dug) && void 0 !== MI ? MI : null, iI = null !== FI && UR(rI) ? PR[null !== (OI = yR(FI.item)) && void 0 !== OI ? OI : ""] : void 0, mI = void 0 === iI ? null : 6e4 / iI, VI = null !== (lI = null === KI || void 0 === KI ? void 0 : KI.powerCap) && void 0 !== lI ? lI : 4e3, DI = null !== (AI = null === KI || void 0 === KI ? void 0 : KI.tier) && void 0 !== AI ? AI : null, BI = void 0 !== nI.powerMade, tI = null !== rI.fuelSlot ? pI(rI.fuelSlot) : null, fI = nR(rI), YI = !dI && !0 === (null === KI || void 0 === KI ? void 0 : KI.fuelFed), UI = !dI && !0 === (null === KI || void 0 === KI ? void 0 : KI.fuelFeeds), GI = null !== rI.fuelSlot && !dI, uI = null !== (cI = null === KI || void 0 === KI ? void 0 : KI.fuelLeftMs) && void 0 !== cI ? cI : null, NI = function(II, RI, sI) {
        var WI;
        const QI = null === RI ? void 0 : aR[RI];
        return Math.max(null !== (WI = null !== QI && void 0 !== QI ? QI : sI) && void 0 !== WI ? WI : 0, II.opMs)
      }(nI, null !== (zI = null === KI || void 0 === KI ? void 0 : KI.burning) && void 0 !== zI ? zI : null, uI), aI = null !== (JI = null === KI || void 0 === KI ? void 0 : KI.fuelKeep) && void 0 !== JI ? JI : null, oI = null === ZI ? null : Ne(bI, ZI, KI, YI), PI = null === ZI ? null : ae(ZI, KI);
      return (0, gT.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, gT.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, gT.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: vI((0, tQ.e)(bI))
          }), FI && (0, gT.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [vI("Tree Cutter" === bI ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, gT.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, gT.jsx)(qQ.d, {
                itemName: FI.item,
                amount: 0
              })
            }), (0, gT.jsx)(XQ.c, {
              text: FI.name
            })]
          }), null !== mI && (0, gT.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: vI("buildAFactory2Game:machineDigsFixed", {
              perMin: String(mI)
            })
          }), (null === KI || void 0 === KI ? void 0 : KI.field) && (0, gT.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, gT.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, gT.jsx)(qQ.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), vI("buildAFactory2Game:machineField", {
              planted: String(KI.field[0]),
              ripe: String(KI.field[1])
            })]
          }), (0, gT.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, gT.jsxs)("div", {
              className: OQ()("Baf2MachineColumn", {
                Baf2Burns: GI
              }),
              children: [null !== nI.inputSlot && (0, gT.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, gT.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: vI(oe(nI))
                }), pI(nI.inputSlot)]
              }), null !== rI.fuelSlot && !dI && (0, gT.jsxs)("div", {
                className: OQ()("Baf2MachineSlot", {
                  Baf2FuelFed: YI
                }),
                children: [(0, gT.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [YI && (0, gT.jsx)(JQ.b, {
                    name: "fire"
                  }), vI("buildAFactory2Game:machineFuel")]
                }), (0, gT.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, gT.jsx)(Rg, {
                    running: "running" === ZI,
                    leftMs: uI,
                    periodMs: NI,
                    updateCount: SI.updateCount
                  }), tI]
                })]
              }), null !== rI.fuelSlot && dI && (0, gT.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, gT.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: vI("buildAFactory2Game:machineFuel")
                }), (0, gT.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: vI("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": vI("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, gT.jsx)(JQ.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, gT.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, gT.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: vI(Wg(nI))
              }), (0, gT.jsx)(Ig, {
                running: "running" === ZI,
                opMs: nI.opMs,
                opLeftMs: CI,
                updateCount: SI.updateCount
              })]
            }), nI.outputSlots.length > 0 && (0, gT.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, gT.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: vI("buildAFactory2Game:machineOutput")
              }), (0, gT.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: nI.outputSlots.map((II => (0, gT.jsx)("div", {
                  children: pI(II)
                }, II)))
              })]
            }), null !== LI && BI && (0, gT.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, gT.jsx)("div", {
                style: {
                  height: 100 * LI / VI + "%"
                }
              })
            })]
          }), GI && null !== aI && (0, gT.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, gT.jsx)(JQ.b, {
              name: "arrows-rotate"
            }), vI(GR(nI) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(aI)
            })]
          }), (YI || UI) && (0, gT.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, gT.jsx)(JQ.b, {
              name: "fire"
            }), vI(YI ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), rI.couplable && (0, gT.jsx)(ve, {
            kind: bI,
            tier: DI,
            coupled: dI,
            level: jI,
            slot: fI === rI.fuelSlot ? tI : null !== fI ? pI(fI) : null
          }), null !== LI && !BI && !0 === (null === KI || void 0 === KI ? void 0 : KI.reactorPowered) && (0, gT.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: vI("buildAFactory2Game:machineReactorPowered")
          }), null !== LI && !BI && !0 !== (null === KI || void 0 === KI ? void 0 : KI.reactorPowered) && (0, gT.jsx)(Ae, {
            stored: LI,
            cap: VI,
            rates: null !== (qI = null === KI || void 0 === KI ? void 0 : KI.powerRates) && void 0 !== qI ? qI : null
          }), (null === KI || void 0 === KI ? void 0 : KI.water) && (0, gT.jsx)(me, {
            water: KI.water,
            at: xI,
            side: KI.cryo ? "waterIn" : null
          }), (null === KI || void 0 === KI ? void 0 : KI.cryo) && (0, gT.jsx)(me, {
            water: KI.cryo,
            at: xI,
            side: "cryoOut"
          }), null !== KI && void 0 !== KI && KI.inertCoupler ? (0, gT.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: vI("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, tQ.i)(vI, KI.inertCoupler)
            })
          }) : null !== oI && (0, gT.jsx)("div", {
            className: OQ()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== ZI
            }),
            children: vI(oI, PI ? sg(vI, PI.input, PI.short) : void 0)
          })]
        }), (0, gT.jsxs)("div", {
          className: OQ()("Baf2MachineSide", {
            Baf2SynthSide: iR(rI)
          }),
          children: [iR(rI) && (0, gT.jsx)(He, {
            rT: xI,
            taught: null !== (XI = null === KI || void 0 === KI ? void 0 : KI.taught) && void 0 !== XI ? XI : null
          }, xI.join(",")), BI && (0, gT.jsx)(ze, {
            kind: bI,
            def: nI,
            rT: xI,
            power: HI,
            stored: null !== LI && void 0 !== LI ? LI : 0,
            cap: VI
          }), yI(rI) && (0, gT.jsx)(be, {
            rT: xI,
            input: null !== (wI = null === KI || void 0 === KI ? void 0 : KI.input) && void 0 !== wI ? wI : null,
            drops: null !== (EI = null === KI || void 0 === KI ? void 0 : KI.farm) && void 0 !== EI ? EI : null,
            seconds: String(nI.opMs / 1e3)
          }), !BI && !yI(rI) && !iR(rI) && (0, gT.jsx)(VT, {
            kind: bI,
            def: nI,
            input: null !== (kI = null === KI || void 0 === KI ? void 0 : KI.input) && void 0 !== kI ? kI : null,
            tier: null !== DI && void 0 !== DI ? DI : 1,
            noSeeds: !0 === (null === KI || void 0 === KI ? void 0 : KI.noSeeds)
          })]
        })]
      })
    }

    function Tg(II, RI, sI, WI) {
      var QI;
      const TI = HR[II],
        eI = [TI.inputSlot, TI.fuelSlot, ...null !== (QI = TI.inputSlots) && void 0 !== QI ? QI : []].filter((II => null !== II));
      return {
        render: QI => {
          let {
            rT: TI,
            renderSlot: eI
          } = QI;
          return (0, gT.jsx)(Ge, {
            requests: WI,
            children: (0, gT.jsx)(Qg, {
              kind: II,
              rT: TI,
              store: RI,
              power: sI,
              renderSlot: eI
            })
          })
        },
        quickMoveRange: eI.length > 0 ? [Math.min(...eI), Math.max(...eI) + 1] : [0, 0],
        className: Pe(II)
      }
    }
    const eg = "Assembler";

    function gg(II) {
      var RI, sI, WI, QI, TI, eI, gI, MI, OI;
      let {
        rT: lI,
        store: AI,
        renderSlot: cI
      } = II;
      const {
        t: zI
      } = (0, zQ.H)(), JI = ye(AI, lI), qI = null !== (RI = null === JI || void 0 === JI ? void 0 : JI.tier) && void 0 !== RI ? RI : 1, XI = null !== (sI = null === JI || void 0 === JI ? void 0 : JI.taught) && void 0 !== sI ? sI : null, wI = BR(eg, {
        coupled: !1,
        taught: XI
      }), EI = null !== (WI = wI.bench) && void 0 !== WI ? WI : null, kI = null !== (QI = null === JI || void 0 === JI ? void 0 : JI.status) && void 0 !== QI ? QI : null, bI = null !== (TI = null === JI || void 0 === JI ? void 0 : JI.power) && void 0 !== TI ? TI : null, xI = null !== (eI = null === JI || void 0 === JI ? void 0 : JI.powerCap) && void 0 !== eI ? eI : 4e3;
      return (0, gT.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, gT.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, gT.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: zI((0, tQ.e)(eg))
          }), EI && (0, gT.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [zI("buildAFactory2Game:benchMakes"), (0, gT.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, gT.jsx)(qQ.d, {
                itemName: EI.output,
                amount: 0
              })
            }), (null === JI || void 0 === JI ? void 0 : JI.taughtName) && (0, gT.jsx)(XQ.c, {
              text: JI.taughtName
            }), EI.outputAmount > 1 && (0, gT.jsxs)("span", {
              children: ["\xd7", EI.outputAmount]
            })]
          }), !EI && (0, gT.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: zI("buildAFactory2Game:benchTeachHint")
          }), (0, gT.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, gT.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (gI = wI.inputSlots) && void 0 !== gI ? gI : []).map(((II, RI) => {
                const sI = null === EI || void 0 === EI ? void 0 : EI.inputs[RI];
                return (0, gT.jsxs)("div", {
                  className: OQ()("Baf2BenchInput", {
                    Spare: !sI
                  }),
                  children: [(0, gT.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [cI(II), sI && (0, gT.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, gT.jsx)(qQ.d, {
                        itemName: sI.item,
                        amount: 0
                      })
                    })]
                  }), (0, gT.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: sI ? `\xd7${sI.amount}` : "\xa0"
                  })]
                }, II)
              }))
            }), (0, gT.jsx)(Ig, {
              running: "running" === kI,
              opMs: wI.opMs,
              opLeftMs: null !== (MI = null === JI || void 0 === JI ? void 0 : JI.opLeftMs) && void 0 !== MI ? MI : null,
              updateCount: AI.updateCount
            }), (0, gT.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, gT.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: zI("buildAFactory2Game:machineOutput")
              }), (0, gT.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: wI.outputSlots.map((II => (0, gT.jsx)("div", {
                  children: cI(II)
                }, II)))
              })]
            })]
          }), null !== bI && (0, gT.jsx)(Ae, {
            stored: bI,
            cap: xI,
            rates: null !== (OI = null === JI || void 0 === JI ? void 0 : JI.powerRates) && void 0 !== OI ? OI : null
          }), null !== kI && (0, gT.jsx)("div", {
            className: OQ()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== kI
            }),
            children: zI(Ne(eg, kI, JI, !1))
          }), EI && EI.inputs.length > 1 && (0, gT.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: zI("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, gT.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, gT.jsx)(BT, {
            taught: XI,
            tier: qI
          }), EI && (0, gT.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: zI("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Mg(II) {
      var RI;
      const sI = null !== (RI = HR[eg].inputSlots) && void 0 !== RI ? RI : [];
      return {
        render: RI => {
          let {
            rT: sI,
            renderSlot: WI
          } = RI;
          return (0, gT.jsx)(gg, {
            rT: sI,
            store: II,
            renderSlot: WI
          })
        },
        quickMoveRange: [Math.min(...sI), Math.max(...sI) + 1],
        className: Pe(eg)
      }
    }
    var Og = sI(117),
      lg = sI(1388),
      Ag = sI(3432);
    const cg = 600,
      zg = .5,
      Jg = 4,
      qg = 1200,
      Xg = 140,
      wg = 100,
      Eg = 32,
      kg = 16,
      bg = 100.5,
      xg = 90,
      Sg = 1.5,
      Hg = 50;

    function pg(II) {
      switch (xs(II)) {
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
    const vg = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Kg(II) {
      const RI = Math.ceil(60 * II / wg);
      return {
        fuel: Math.max(Eg, RI),
        waste: Math.max(kg, RI)
      }
    }

    function rg(II, RI, sI) {
      const [WI, QI, TI] = [II - 2, RI - 2, sI - 2];
      return 2 * (WI * QI + QI * TI + TI * WI) * Xg
    }

    function dg(II, RI, sI) {
      return Math.max(0, II - 2) * Math.max(0, RI - 2) * Math.max(0, sI - 2)
    }

    function jg(II, RI) {
      const [sI, WI, QI] = II, TI = sI * WI * QI, eI = new Float32Array(TI);
      let gI = 0,
        MI = 0,
        OI = 0,
        lI = 0,
        AI = 0;
      const cI = (II, TI, eI) => II < 0 || II >= sI || TI < 0 || TI >= WI || eI < 0 || eI >= QI ? 0 : RI[(TI * QI + eI) * sI + II];
      for (let XI = 0; XI < WI; XI++)
        for (let II = 0; II < QI; II++)
          for (let WI = 0; WI < sI; WI++) {
            const TI = (XI * QI + II) * sI + WI,
              zI = RI[TI];
            if (1 === zI) {
              gI++;
              let RI = 0;
              for (const [sI, QI, TI] of vg) {
                const eI = cI(WI + sI, XI + QI, II + TI);
                1 !== eI && 2 !== eI || RI++
              }
              eI[TI] = cg * (1 + zg * Math.min(RI, Jg)), lI += eI[TI]
            } else if (2 === zI) MI++;
            else if (3 === zI) {
              OI++;
              vg.some((RI => {
                let [sI, QI, TI] = RI;
                return 1 === cI(WI + sI, XI + QI, II + TI)
              })) && (AI += qg)
            }
          }
      const zI = rg(sI + 2, WI + 2, QI + 2),
        JI = Math.min(lI, AI, zI),
        qI = gI > 0 ? lI * wg / gI : 0;
      return {
        rods: gI,
        graphite: MI,
        channels: OI,
        fuelHeat: lI,
        cooling: AI,
        size: zI,
        max: JI,
        vol: TI,
        powerPerUnit: qI,
        pelletsPerMin: qI > 0 ? JI / qI * 60 : 0,
        waterPerS: JI * TR.r,
        rodHeat: eI
      }
    }
    const ng = 0,
      Zg = 1,
      Lg = 6,
      Cg = 7,
      Fg = 8;

    function ig(II, RI) {
      const [sI, WI, QI] = II, TI = new Uint8Array(sI * WI * QI), eI = (II, TI, eI) => II < 0 || II >= sI || TI < 0 || TI >= WI || eI < 0 || eI >= QI ? 0 : RI[(TI * QI + eI) * sI + II];
      for (let gI = 0; gI < WI; gI++)
        for (let II = 0; II < QI; II++)
          for (let WI = 0; WI < sI; WI++) {
            const MI = (gI * QI + II) * sI + WI,
              OI = RI[MI];
            if (1 === OI) {
              let RI = 0;
              for (const [sI, QI, TI] of vg) {
                const MI = eI(WI + sI, gI + QI, II + TI);
                RI += 1 === MI || 2 === MI ? 1 : 0
              }
              TI[MI] = Zg + Math.min(RI, Jg)
            } else if (3 === OI) {
              const RI = vg.some((RI => {
                let [sI, QI, TI] = RI;
                return 1 === eI(WI + sI, gI + QI, II + TI)
              }));
              TI[MI] = RI ? Lg : Cg
            } else 2 === OI && (TI[MI] = Fg)
          }
      return TI
    }

    function mg(II) {
      return II.fuelHeat <= II.cooling && II.fuelHeat <= II.size ? "fuel" : II.cooling <= II.size ? "cooling" : "size"
    }
    const Vg = xg;

    function Dg(II, RI, sI) {
      return Math.round(II * RI * sI * 25e3 * (1 + .25 * (Math.min(II, RI, sI) - 2)))
    }

    function Bg(II) {
      return Math.max(0, Math.min(TR.f, II))
    }

    function tg(II, RI, sI) {
      const WI = RI * Bg(sI);
      return II <= 0 ? 0 : WI > 0 ? Math.min(200, 100 * II / WI) : 200
    }

    function fg(II, RI) {
      const sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Sg : 1;
      return Math.min(II.fuelHeat * sI, II.cooling * Bg(RI), II.size * sI)
    }

    function Yg(II) {
      return 2 + II / 10
    }
    const Ug = "buildAFactory2Game:";

    function Gg(II) {
      var RI;
      return null !== (RI = II.baf2RxMood) && void 0 !== RI ? RI : function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const sI = [
          ["calm", 50],
          ["warm", Vg],
          ["hot", bg]
        ];
        for (const [WI, QI] of sI)
          if (II < QI + (WI === RI ? 3 : 0)) return WI;
        return "alarm"
      }(II.baf2RxHeat)
    }
    const ug = 120;

    function Ng(II) {
      const RI = II.baf2RxState;
      if ("running" === RI && II.baf2RxHeat > bg) return {
        label: `${Ug}rxState_tooHot`,
        tone: "bad",
        fix: `${Ug}rxFix_tooHot`
      };
      switch (RI) {
        case "running":
          return {
            label: `${Ug}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Ug}rxState_idle`, tone: "off", fix: `${Ug}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Ug}rxState_scram`, tone: "off", fix: II.baf2RxHeat < Hg ? `${Ug}rxFix_scramCool` : `${Ug}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Ug}rxState_${RI}`, tone: "off", fix: `${Ug}rxFix_${RI}`
          };
        case "melted":
          return {
            label: `${Ug}rxState_melted`, tone: "bad", fix: `${Ug}rxFix_melted`
          };
        default:
          return {
            label: `${Ug}rxState_${RI}`, tone: "warn", fix: `${Ug}rxFix_${RI}`
          }
      }
    }

    function ag(II) {
      const [RI, sI, WI] = II.baf2RxStats;
      return {
        fuelHeat: RI,
        cooling: sI * (II.baf2RxCryo ? Math.max(1, Bg(II.baf2RxWater / 100)) : 1),
        size: WI
      }
    }

    function og(II) {
      var RI;
      const sI = "idle" === II.baf2RxState || "running" === II.baf2RxState && II.baf2RxHeat <= bg || "scram" === II.baf2RxState && II.baf2RxHeat < Hg;
      if (0 === (II.baf2RxFlags & tI) || !II.baf2RxFormed || !sI) return null;
      const {
        fuelHeat: WI,
        cooling: QI,
        size: TI
      } = ag(II), eI = Math.min(WI, QI, TI), gI = mg({
        fuelHeat: WI,
        cooling: QI,
        size: TI
      }), MI = "cooling" === gI && !0 === II.baf2RxCryoOpen && !II.baf2RxCryo, OI = null !== (RI = II.baf2RxCells) && void 0 !== RI ? RI : "", lI = ("fuel" === gI || "cooling" === gI && !0 === II.baf2RxCryo) && OI.length > 0 && !OI.includes(String(0)), AI = MI ? "Cryo" : "scram" === II.baf2RxState ? "Off" : "";
      return eI < 12e3 ? {
        key: `${Ug}rxGrow_${lI?"full":gI}${AI}`,
        amount: eI
      } : null
    }

    function Pg(II, RI) {
      return II[0] === RI[0] && II[1] === RI[1] && II[2] === RI[2]
    }

    function yg(II) {
      return [...II].sort(((II, RI) => Number(RI[2] < RI[1]) - Number(II[2] < II[1])))
    }

    function hg(II, RI) {
      return RI.some((RI => {
        let [sI, WI] = RI;
        return !(WI <= 0) && ["edge", "cap", "wall", "inside"].some((RI => sI === Ps(II, RI)))
      }))
    }

    function IM(II, RI, sI) {
      const WI = II.baf2RxFuel - II.baf2RxPu > 0 ? sI : 0;
      return {
        full: II.baf2RxWaste > RI - 3,
        fullInS: WI > 0 ? Math.max(0, RI - II.baf2RxWaste) / WI : null
      }
    }
    const RM = {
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

    function sM(II) {
      return WM[II]
    }
    const WM = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function QM(II) {
      let [RI, sI, WI] = II;
      return Math.ceil(rg(RI, sI, WI) * TR.r)
    }

    function TM(II, RI) {
      return "battery" === II ? RI[0] * RI[1] * RI[2] : function(II) {
        let [RI, sI, WI] = II;
        return RI * sI * WI - Math.max(0, RI - 2) * Math.max(0, sI - 2) * Math.max(0, WI - 2)
      }(RI) - 1
    }

    function eM(II) {
      const RI = Math.max(0, II);
      if (RI < 10) return String(Math.round(10 * RI) / 10);
      if (RI < 1e4) return Math.round(RI).toLocaleString("en-US");
      if (RI < 1e6) return `${RI<1e5?(Math.floor(RI/100)/10).toFixed(1):Math.floor(RI/1e3)}k`;
      const sI = RI / 1e6;
      return `${sI<10?(Math.floor(100*sI)/100).toFixed(2):sI<100?(Math.floor(10*sI)/10).toFixed(1):Math.floor(sI)}M`
    }

    function gM(II) {
      return II <= 0 ? "0" : II >= 10 ? String(Math.round(II)) : II.toFixed(II >= 1 ? 1 : 2)
    }

    function MM(II) {
      const RI = Ys(II, 0),
        sI = Ys(II, Ds(II) - 1);
      return {
        lo: [Math.min(RI[0], sI[0]), Math.min(RI[1], sI[1]), Math.min(RI[2], sI[2])],
        hi: [Math.max(RI[0], sI[0]) + 1, Math.max(RI[1], sI[1]) + 1, Math.max(RI[2], sI[2]) + 1]
      }
    }
    const OM = "buildAFactory2Game:",
      lM = [`${OM}colNorth`, `${OM}colEast`, `${OM}colSouth`, `${OM}colWest`];

    function AM(II) {
      return function(II) {
        if (!Number.isFinite(II)) return "";
        const RI = Math.max(1, Math.round(II));
        if (RI < 60) return `${RI}s`;
        const sI = RI % 60;
        return 0 === sI ? RI / 60 + "m" : `${Math.floor(RI/60)}m ${sI}s`
      }(function(II) {
        const RI = ys.FOCUS_BY_LASERS[Math.max(0, Math.min(4, II))];
        return RI > 0 ? ys.NOVA_FOCUS / RI : 1 / 0
      }(II))
    }

    function cM(II) {
      const RI = Math.abs(Math.round(II));
      return RI < 1e3 ? Math.round(II).toLocaleString("en-US") : RI < 1e6 ? `${RI<1e5?(II/1e3).toFixed(1).replace(/\.0$/,""):Math.round(II/1e3)}k` : `${(II/1e6).toFixed(RI<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function zM(II, RI, sI) {
      if (QW(RI) >= 0) {
        const RI = function(II, RI) {
          return II.find((II => {
            let {
              focus: sI
            } = II;
            return sI[0] === RI[0] && sI[2] === RI[2] && (RI[1] === sI[1] || RI[1] === sI[1] - 1)
          }))
        }(II, sI);
        if (!RI) return null;
        const QI = function(II) {
          let RI = 0,
            sI = 0;
          for (let WI = 0; WI < 4; WI++) RI += II.laser[WI] ? 1 : 0, sI += II.live[WI] ? 1 : 0;
          return {
            lasers: RI,
            live: sI,
            focusPerS: ys.FOCUS_BY_LASERS[sI],
            drawPerS: ys.LASER_DRAW * sI
          }
        }({
          laser: RI.lasers,
          live: RI.live
        });
        if (0 === QI.lasers || "noLasers" === RI.state) return {
          key: `${OM}lookColNoLasers`
        };
        if (0 === QI.live) return {
          key: `${OM}lookColOff_blocked`
        };
        if (!(RI.on && QI.live > 0) && ("running" !== (WI = RI.state) && "slowed" !== WI)) return {
          key: `${OM}lookColOff_${RI.state}`
        };
        if (QI.live < QI.lasers) return {
          key: `${OM}lookColLasersSome`,
          params: {
            lasers: String(QI.lasers),
            live: String(QI.live)
          }
        };
        const TI = RI.open.filter(Boolean).length;
        return TI < 4 ? {
          key: `${OM}lookColLasersSpots`,
          params: {
            live: String(QI.live),
            spots: String(TI),
            time: AM(QI.live)
          }
        } : {
          key: `${OM}lookColLasers`,
          params: {
            live: String(QI.live),
            time: AM(QI.live)
          }
        }
      }
      var WI;
      if (!TW(RI)) return null;
      const QI = function(II, RI) {
        for (const sI of II) {
          const II = OW(sI.focus, [RI[0], RI[1], RI[2]]);
          if (II && II.Ge === ys.LASER_D && sI.lasers[II.dir]) return {
            entry: sI,
            dir: II.dir
          }
        }
        return null
      }(II, sI);
      if (!QI) return {
        key: `${OM}lookLaserNoCollider`
      };
      const {
        entry: TI,
        dir: eI
      } = QI;
      return TI.open[eI] ? TI.live[eI] ? {
        key: TI.on ? `${OM}lookLaserFiring` : `${OM}lookLaserReady`
      } : {
        key: `${OM}lookLaserBlocked`
      } : {
        key: `${OM}lookLaserClosed`
      }
    }

    function JM(II, RI) {
      const sI = [];
      for (let WI = 1; WI < ys.LASER_D; WI++) II & 1 << RI * (ys.LASER_D - 1) + WI - 1 && sI.push(WI);
      return sI
    }
    const qM = {
      firing: `${OM}colSlotFiring`,
      ready: `${OM}colSlotReady`,
      blocked: `${OM}colSlotBlocked`,
      empty: `${OM}colSlotEmpty`,
      closed: `${OM}colSlotClosed`
    };

    function XM(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const TI = OR(II),
        eI = OR(RI),
        gI = OR(sI),
        MI = gI.filter(Boolean).length,
        OI = TI.filter(Boolean).length,
        lI = [0, 1, 2, 3].map((II => eI[II] ? TI[II] ? gI[II] ? WI ? "firing" : "ready" : "blocked" : (II => JM(QI, II).length > 0)(II) ? "blocked" : "empty" : "closed")),
        AI = lI.indexOf("blocked"),
        cI = AI < 0 && OI > 0 ? lI.indexOf("empty") : -1;
      return lI.map(((II, RI) => {
        const sI = RI === AI ? {
          key: `${OM}colSlotClear`
        } : RI === cI ? {
          key: `${OM}colSlotAdd`,
          params: {
            time: AM(Math.min(4, MI + 1))
          }
        } : null;
        return {
          dir: RI,
          tone: II,
          title: {
            key: "blocked" !== II || TI[RI] ? qM[II] : `${OM}colSlotGap`,
            keys: {
              dir: lM[RI]
            }
          },
          hint: sI
        }
      }))
    }

    function wM(II) {
      var RI;
      return "noPower" === II.baf2ColState && II.baf2ColRxState ? Ng({
        baf2RxState: II.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (RI = II.baf2ColRxHeat) && void 0 !== RI ? RI : 0
      }) : null
    }

    function EM(II) {
      const RI = OR(II.baf2ColSpots).filter(Boolean).length,
        sI = OR(II.baf2ColLive);
      let WI = 0,
        QI = 0;
      return OR(II.baf2ColLasers).forEach(((II, RI) => {
        II && (WI++, QI += sI[RI] ? 0 : 1)
      })), QI > 0 ? {
        key: `${OM}colSubSome`,
        params: {
          blocked: String(QI),
          lasers: String(WI)
        }
      } : RI < 4 ? {
        key: `${OM}colSubSpots`,
        params: {
          lasers: String(WI),
          spots: String(RI)
        }
      } : {
        key: `${OM}colSub`,
        params: {
          lasers: String(WI)
        }
      }
    }

    function kM(II) {
      const RI = wM(II);
      if ("idle" === II.baf2ColRxState && RI) return {
        key: `${OM}colState_noPowerIdle`
      };
      if (RI) return {
        key: `${OM}colState_noPowerReactor`,
        keys: {
          state: RI.label
        }
      };
      if ("noInput" !== II.baf2ColState) return {
        key: `${OM}colState_${II.baf2ColState}`
      };
      const sI = String(Math.max(0, ys.NOVA_SA - II.baf2ColSa)),
        WI = String(Math.max(0, ys.NOVA_GD - II.baf2ColGd));
      return "0" !== sI && "0" !== WI ? {
        key: `${OM}colState_noInput`,
        params: {
          sa: sI,
          gd: WI
        }
      } : "0" !== sI ? {
        key: `${OM}colState_noStarAlloy`,
        params: {
          sa: sI
        }
      } : "0" !== WI ? {
        key: `${OM}colState_noGlowDust`,
        params: {
          gd: WI
        }
      } : {
        key: `${OM}colState_running`
      }
    }

    function bM(II) {
      return II.baf2ColP < 0 ? `${OM}colNext` : function(II) {
        const RI = II.baf2ColState;
        return II.baf2ColP >= 0 && ("blocked" === RI || "noLasers" === RI || "noPower" === RI)
      }(II) ? `${OM}colStalled` : null === xM(II) ? `${OM}colMaking` : `${OM}colNovaIn`
    }

    function xM(II) {
      if (II.baf2ColP < 0 || II.baf2ColWant <= 0) return null;
      const RI = II.baf2ColFocusPerS * Math.min(1, II.baf2ColDraw / II.baf2ColWant);
      return RI > 0 ? Math.max(0, ys.NOVA_FOCUS - II.baf2ColP) / RI : null
    }

    function SM(II, RI) {
      const sI = [];
      for (let WI = 1; WI <= 3; WI++) {
        const QI = [II[0], II[1] - WI, II[2]];
        if (!RI(QI)) return sI;
        sI.push(QI)
      }
      return []
    }

    function HM(II, RI) {
      const sI = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let WI = 0; WI < 4; WI++) {
        const QI = WI,
          TI = MW(II.focus, QI, ys.LASER_D);
        if (II.lasers[WI] || !II.open[WI] || !RI(TI)) continue;
        const eI = [];
        for (let sI = 1; sI < ys.LASER_D; sI++) {
          const WI = MW(II.focus, QI, sI);
          RI(WI) || eI.push(WI)
        }
        sI.supports.push(...SM(TI, RI)), 0 === eI.length ? sI.free.push(TI) : (sI.blocked.push(TI), sI.gaps.push(...eI))
      }
      return sI
    }
    const pM = ys.LASER_D - .25,
      vM = 4,
      KM = 2,
      rM = 16;
    const dM = {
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
        blendMode: Ag.i.Standard,
        soft: !0
      },
      jM = {
        green: dM,
        pink: {
          ...dM,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function nM(II, RI) {
      const sI = {
        ...RI.params
      };
      for (const [QI, TI] of Object.entries(null !== (WI = RI.keys) && void 0 !== WI ? WI : {})) {
        var WI;
        sI[QI] = II(TI)
      }
      return sI
    }
    const ZM = "buildAFactory2Game:",
      LM = 2 * ys.LASER_D + 1,
      CM = ys.LASER_D;

    function FM(II) {
      return II(`${ZM}colFocusTip`, {
        need: cM(ys.NOVA_FOCUS)
      })
    }

    function iM(II, RI) {
      return II(RI.key, nM(II, RI))
    }

    function mM(II) {
      const RI = II.getStatus();
      return {
        status: RI,
        entry: RI ? II.entryAtRoot(RI.baf2ColAt) : void 0
      }
    }

    function VM(II, RI) {
      return {
        left: 100 * (CM + II) / LM + "%",
        top: 100 * (CM + RI) / LM + "%"
      }
    }

    function DM(II) {
      let {
        status: RI,
        entry: sI
      } = II;
      const WI = OR(RI.baf2ColLasers),
        QI = OR(RI.baf2ColSpots),
        TI = OR(RI.baf2ColLive),
        eI = !0 === (null === sI || void 0 === sI ? void 0 : sI.on),
        gI = ys.LASER_D,
        MI = [];
      for (let zI = 0; zI < 4; zI++) {
        const [II, , RI] = gW[zI];
        if (TI[zI]) {
          const sI = 100 * (gI - 1) / LM,
            WI = II + RI > 0 ? 100 * (CM + 1) / LM : 100 * (CM - (gI - 1)) / LM,
            QI = 100 * (CM + .35) / LM,
            TI = 30 / LM,
            OI = 0 !== II ? {
              left: `${WI}%`,
              width: `${sI}%`,
              top: `${QI}%`,
              height: `${TI}%`
            } : {
              top: `${WI}%`,
              height: `${sI}%`,
              left: `${QI}%`,
              width: `${TI}%`
            };
          MI.push((0, gT.jsx)("i", {
            className: OQ()("Baf2ColDiagramBeam", {
              Off: !eI
            }),
            style: OI
          }, `beam${zI}`))
        }
        const sI = WI[zI] ? "Baf2ColDiagramLaser" : QI[zI] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        MI.push((0, gT.jsx)("i", {
          className: sI,
          style: VM(II * gI, RI * gI)
        }, `spot${zI}`))
      }
      for (let zI = 0; zI < 4; zI++) {
        if (WI[zI] || !QI[zI]) continue;
        const [II, , sI] = gW[zI];
        for (const WI of JM(null !== (OI = RI.baf2ColGaps) && void 0 !== OI ? OI : 0, zI)) {
          var OI;
          MI.push((0, gT.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: VM(II * WI, sI * WI)
          }, `gap${zI},${WI}`))
        }
      }
      for (const [zI, , JI] of null !== (lI = null === sI || void 0 === sI ? void 0 : sI.blockers) && void 0 !== lI ? lI : []) {
        var lI, AI, cI;
        const II = zI - (null !== (AI = null === sI || void 0 === sI ? void 0 : sI.focus[0]) && void 0 !== AI ? AI : 0),
          RI = JI - (null !== (cI = null === sI || void 0 === sI ? void 0 : sI.focus[2]) && void 0 !== cI ? cI : 0);
        MI.push((0, gT.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: VM(II, RI)
        }, `block${II},${RI}`))
      }
      return (0, gT.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [MI, (0, gT.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function BM(II) {
      let {
        status: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)(), WI = OR(RI.baf2ColLive).filter(Boolean).length;
      return (0, gT.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, gT.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: FM(sI),
          children: sI(`${ZM}colLadder`)
        }), (0, gT.jsx)("ul", {
          children: [1, 2, 3, 4].map((II => (0, gT.jsx)("li", {
            className: OQ()({
              On: II === WI
            }),
            children: sI(`${ZM}colLadderChip`, {
              lasers: String(II),
              time: AM(II)
            })
          }, II)))
        })]
      })
    }

    function tM(II) {
      let {
        item: RI,
        GO: sI,
        need: WI,
        cap: QI
      } = II;
      const {
        t: TI
      } = (0, zQ.H)(), eI = Math.min(sI, WI);
      return (0, gT.jsxs)("li", {
        className: OQ()("Baf2ColTile", {
          Short: sI < WI
        }),
        children: [(0, gT.jsx)(fM, {
          item: RI
        }), (0, gT.jsx)("b", {
          className: "Baf2ColTileValue",
          children: TI(`${ZM}colOutOf`, {
            amount: String(eI),
            cap: String(WI)
          })
        }), (0, gT.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, gT.jsx)("i", {
            style: {
              width: 100 * eI / WI + "%"
            }
          })
        }), sI > WI && (0, gT.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: TI(`${ZM}colIntakeHeld`, {
            amount: String(sI),
            cap: String(QI)
          })
        })]
      })
    }

    function fM(II) {
      let {
        item: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)();
      return (0, gT.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, gT.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, gT.jsx)(qQ.d, {
            itemName: RI,
            amount: 0
          })
        }), (0, gT.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, tQ.i)(sI, RI)
        })]
      })
    }

    function YM(II) {
      switch (II.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function UM(II) {
      var RI, sI, QI;
      let {
        store: TI,
        close: eI
      } = II;
      const {
        t: gI
      } = (0, zQ.H)(), MI = Xe(), {
        status: OI,
        entry: lI
      } = function(II) {
        const [RI, sI] = (0, WI.useState)((() => mM(II)));
        return (0, WI.useEffect)((() => (sI(mM(II)), II.subscribe((() => {
          sI(mM(II))
        })))), [II]), RI
      }(TI), [AI, cI] = (0, WI.useState)(null), zI = null === OI || void 0 === OI ? void 0 : OI.baf2ColHold;
      (0, WI.useEffect)((() => {
        cI(null)
      }), [zI]);
      const JI = (0, WI.useRef)({
          p: -1,
          n: 0
        }),
        qI = null !== (RI = null === OI || void 0 === OI ? void 0 : OI.baf2ColP) && void 0 !== RI ? RI : -1;
      qI < JI.current.p && JI.current.n++, JI.current.p = qI;
      const XI = (0, WI.useRef)(null),
        [wI] = (0, WI.useState)((() => {
          return (II = TI.heldAtOpen()) === RW || II === sW ? {
            key: `${OM}colBeltItIn`,
            item: II
          } : null;
          var II
        }));
      if (!OI) return null;
      const EI = OI.baf2ColMember,
        kI = OI.baf2ColP >= 0,
        bI = function(II, RI) {
          if (II.baf2ColP >= 0 && II.baf2ColDraw > 0) {
            const RI = II.baf2ColWant > 0 ? Math.min(1, II.baf2ColDraw / II.baf2ColWant) : 0;
            return {
              focus: II.baf2ColFocusPerS * RI,
              draw: II.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === II.baf2ColState && RI && RI.draw > 0 ? {
            ...RI,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(OI, XI.current);
      XI.current = bI.draw > 0 ? bI : null;
      const xI = "slowed" === OI.baf2ColState || "noPower" === OI.baf2ColState,
        SI = xM(OI),
        HI = null !== AI && void 0 !== AI ? AI : OI.baf2ColHold,
        pI = function(II) {
          var RI, sI;
          return "idle" === II.baf2ColRxState ? null : null !== (RI = null === (sI = wM(II)) || void 0 === sI ? void 0 : sI.fix) && void 0 !== RI ? RI : null
        }(OI),
        vI = null === pI && null === wI ? function(II) {
          var RI;
          const sI = II.baf2ColSentTo;
          if (!sI) return null;
          const WI = null !== (RI = II.baf2ColSentHeld) && void 0 !== RI ? RI : null;
          return {
            key: null === WI ? `${OM}colNovaSentToMachine` : `${OM}colNovaSentTo`,
            target: sI,
            GO: WI
          }
        }(OI) : null,
        KI = kI ? gI(`${ZM}colFocusOf`, {
          focus: cM(OI.baf2ColP),
          need: cM(ys.NOVA_FOCUS)
        }) : null;
      return (0, gT.jsx)(We.c, {
        close: eI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, gT.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, gT.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, gT.jsx)(qQ.d, {
                  itemName: hs,
                  amount: 0
                })
              }), (0, gT.jsxs)("div", {
                children: [(0, gT.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, tQ.i)(gI, hs)
                }), (0, gT.jsx)("p", {
                  children: iM(gI, EM(OI))
                })]
              })]
            }), (0, gT.jsx)(Qe.o, {
              onClick: eI
            })]
          }), (0, gT.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, gT.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, gT.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, gT.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: gI(bM(OI), {
                    time: null === SI ? "" : TT(gI, SI)
                  })
                }), (0, gT.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, gT.jsx)("i", {
                    style: {
                      width: (kI ? 100 * OI.baf2ColP / ys.NOVA_FOCUS : 0) + "%"
                    }
                  }, JI.current.n)
                }), (0, gT.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, gT.jsxs)("span", {
                    title: FM(gI),
                    children: [(0, gT.jsx)("b", {
                      children: cM(bI.focus)
                    }), " ", gI(`${ZM}colFocusPerS`)]
                  }), (0, gT.jsxs)("span", {
                    className: OQ()("Baf2ColDraw", {
                      Short: xI
                    }),
                    children: [(0, gT.jsx)(JQ.b, {
                      name: "bolt"
                    }), xI ? gI(`${ZM}colDrawOf`, {
                      draw: cM(OI.baf2ColDraw),
                      want: cM(OI.baf2ColWant)
                    }) : gI(`${ZM}colPowerPerS`, {
                      rate: cM(bI.draw)
                    })]
                  }), null !== KI && (0, gT.jsx)("span", {
                    className: "Soft",
                    children: KI
                  })]
                })]
              }), (0, gT.jsx)("p", {
                className: OQ()("Baf2ColState", YM(OI)),
                children: iM(gI, kM(OI))
              }), null !== pI && (0, gT.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gI(pI)
              }), null === pI && null !== wI && (0, gT.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gI(wI.key, {
                  item: (0, tQ.i)(gI, wI.item)
                })
              }), vI && (0, gT.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gI(vI.key, {
                  target: (0, tQ.i)(gI, vI.target),
                  amount: String(null !== (sI = vI.GO) && void 0 !== sI ? sI : 0)
                })
              }), (0, gT.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, gT.jsx)(tM, {
                  item: RW,
                  GO: OI.baf2ColSa,
                  need: ys.NOVA_SA,
                  cap: ys.SA_CAP
                }), (0, gT.jsx)(tM, {
                  item: sW,
                  GO: OI.baf2ColGd,
                  need: ys.NOVA_GD,
                  cap: ys.GD_CAP
                }), (0, gT.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, gT.jsx)(fM, {
                    item: "Nova Matter"
                  }), (0, gT.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: gI(`${ZM}colNovaHeld`, {
                      amount: String(OI.baf2ColOut),
                      cap: String(ys.OUT_CAP)
                    })
                  }), EI && (0, gT.jsx)(Qe.s, {
                    className: "Baf2ColTake",
                    disabled: 0 === OI.baf2ColOut,
                    onClick: () => {
                      MI.send(AR, {
                        baf2ColAt: OI.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: gI(`${ZM}colTake`)
                  })]
                })]
              }), EI && (0, gT.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": HI,
                className: OQ()("Baf2ColHold", {
                  On: HI
                }),
                onClick: II => {
                  II.detail > 0 && II.currentTarget.blur(), cI(!HI), MI.send(AR, {
                    baf2ColAt: OI.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !HI
                  })
                },
                children: [(0, gT.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, gT.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, gT.jsx)("b", {
                    children: gI(`${ZM}colHold`)
                  }), (0, gT.jsx)("span", {
                    children: gI(`${ZM}colHoldNote`)
                  })]
                })]
              })]
            }), (0, gT.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, gT.jsx)(DM, {
                status: OI,
                entry: lI
              }), (0, gT.jsx)("ul", {
                className: "Baf2ColSlots",
                children: XM(OI.baf2ColLasers, OI.baf2ColSpots, OI.baf2ColLive, bI.beamsOn, null !== (QI = OI.baf2ColGaps) && void 0 !== QI ? QI : 0).map((II => (0, gT.jsxs)("li", {
                  className: II.tone,
                  children: [(0, gT.jsx)("b", {
                    children: iM(gI, II.title)
                  }), null !== II.hint && (0, gT.jsx)("span", {
                    children: iM(gI, II.hint)
                  })]
                }, II.dir)))
              }), (0, gT.jsx)(BM, {
                status: OI
              })]
            })]
          })]
        })
      })
    }
    const GM = "buildAFactory2Game:",
      uM = 36e5,
      NM = 864e5;

    function aM(II, RI, sI) {
      return Math.max(0, Math.ceil((II + RI - Math.max(sI, II)) / 1e3))
    }

    function oM(II) {
      return II.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function PM(II) {
      return "Homestead" === II
    }

    function yM(II) {
      return function(II) {
        let RI = 0;
        for (const sI of II) {
          const II = /^Island ([1-9]\d{0,5})$/.exec(sI);
          II && (RI = Math.max(RI, Number(II[1])))
        }
        return `Island ${RI+1}`
      }(II.map((II => II.baf2IslandName)))
    }

    function hM(II, RI) {
      return function(II) {
        return `${GM}islandsBlocked${II[0].toUpperCase()}${II.slice(1)}`
      }("degraded" === II && 0 === RI ? "stuck" : II)
    }

    function IO(II) {
      return II.filter((II => {
        var RI;
        return !II.baf2IslandActive && void 0 === II.baf2IslandUnreadable && void 0 === (null === (RI = II.baf2IslandCoop) || void 0 === RI ? void 0 : RI.baf2CoopState)
      })).length
    }

    function RO(II) {
      return "coopMoving" === II || "coopUnreachable" === II
    }

    function sO(II, RI) {
      const sI = RI > 0;
      return {
        change: null === II && !sI,
        switch: (null === II || "degraded" === II || RO(II)) && !sI,
        rename: "loading" !== II && "degraded" !== II && "stuck" !== II
      }
    }

    function WO(II, RI) {
      return void 0 === II || "corrupt" === II && RI
    }
    const QO = xQ.b + 15e3;

    function TO(II, RI, sI) {
      if (null !== II && void 0 !== II && II.untilGone) {
        var WI;
        return !("dismiss" === II.untilGone && void 0 === (null === (WI = RI.baf2IslandCoop) || void 0 === WI ? void 0 : WI.baf2CoopState)) && sI - II.atMs < QO
      }
      return void 0 !== II && sI - II.atMs < xQ.b && RI.baf2IslandName === II.from
    }

    function eO(II) {
      return "core" === (null === II || void 0 === II ? void 0 : II.kind) ? II.core : "islands" === (null === II || void 0 === II ? void 0 : II.kind) ? II.backToCore : void 0
    }

    function gO(II) {
      return `\0${II}\0`
    }

    function MO(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const WI = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const TI of Object.keys(sI)) WI[TI] = gO(TI);
      let QI = Object.keys(WI).length > 0 ? II(RI, WI) : II(RI);
      for (const [TI, eI] of Object.entries(sI)) QI = QI.split(gO(TI)).join(eI);
      return QI
    }

    function OO(II, RI) {
      return II ? RI ? "enabled" : "disabled" : "hidden"
    }
    const lO = {
      removed: `${GM}islandsCoopRemoved`,
      deleted: `${GM}islandsCoopDeleted`,
      notReady: `${GM}islandsCoopNotReady`,
      gone: `${GM}islandsCoopGone`
    };

    function AO(II) {
      var RI;
      return "member" !== (null === (RI = II.baf2IslandCoop) || void 0 === RI ? void 0 : RI.baf2CoopRole) && "newer" !== II.baf2IslandUnreadable
    }

    function cO(II, RI, sI, WI, QI, TI) {
      const eI = II.baf2IslandActive,
        gI = II.baf2IslandUnreadable,
        MI = II.baf2IslandCoop,
        OI = function(II, RI, sI) {
          return {
            switch: II.switch && void 0 === RI,
            delete: II.change && WO(RI, sI)
          }
        }(RI, gI, WI),
        lI = eI && void 0 !== MI && void 0 === MI.baf2CoopState && "coopUnreachable" === TI,
        AI = {
          switch: OO((!eI || lI) && void 0 === gI, lI || OI.switch),
          switchLabel: lI ? "tryAgain" : "switch",
          rename: OO(!0, RI.rename),
          delete: OO(!eI, OI.delete),
          deleteWaits: !eI && WO(gI, WI),
          people: OO(void 0 !== II.baf2IslandInvitable || QI && eI && void 0 === gI && void 0 === MI, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        cI = !eI && OI.delete;
      if (void 0 === MI) return sI ? {
        ...AI,
        delete: OO(!eI, !1),
        deleteWaits: !1,
        note: cI ? {
          key: `${GM}islandsCoopKeepOwn`
        } : null
      } : AI;
      const zI = MI.baf2CoopState,
        JI = MI.baf2CoopMembers.length > 1,
        qI = {
          ...AI,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== zI && "member" === MI.baf2CoopRole) return {
        ...qI,
        dismiss: OO(!0, RI.rename),
        note: {
          key: lO[zI],
          names: {
            owner: MI.baf2CoopOwner
          }
        }
      };
      if (void 0 !== zI) {
        let II = {
          key: `${GM}islandsCoopOwnLost`
        };
        return cI && JI ? II = {
          key: `${GM}islandsCoopDeleteMembers`
        } : cI && sI && (II = {
          key: `${GM}islandsCoopKeepOwn`
        }), {
          ...qI,
          delete: OO(!eI, OI.delete && !JI && !sI),
          deleteWaits: AI.deleteWaits && !JI && !sI,
          note: II
        }
      }
      if ("member" === MI.baf2CoopRole) return {
        ...AI,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: OO(!0, eI ? RI.switch : RI.rename)
      };
      const XI = MI.baf2CoopManageHere;
      let wI = null;
      var EI;
      XI || eI ? cI && JI ? wI = {
        key: `${GM}islandsCoopDeleteMembers`
      } : cI && sI && (wI = {
        key: `${GM}islandsCoopKeepOwn`
      }) : wI = {
        key: null !== (EI = MI.baf2CoopLeft) && void 0 !== EI && EI.length ? `${GM}islandsCoopManageThereClaim` : `${GM}islandsCoopManageThere`
      };
      return {
        ...AI,
        rename: OO(!0, RI.rename && XI),
        delete: OO(!eI, OI.delete && !JI && !sI),
        deleteWaits: AI.deleteWaits && !JI && !sI,
        people: "enabled",
        peopleLabel: "players",
        unshare: OO(XI && eI && !JI, RI.change),
        remove: XI,
        note: wI
      }
    }

    function zO(II) {
      var RI;
      const sI = II.baf2IslandCoop;
      if ("owner" !== (null === sI || void 0 === sI ? void 0 : sI.baf2CoopRole) || void 0 !== sI.baf2CoopState || null === (RI = sI.baf2CoopLeft) || void 0 === RI || !RI.length) return null;
      const WI = II.baf2IslandActive && sI.baf2CoopManageHere;
      return {
        left: sI.baf2CoopLeft,
        claim: WI,
        goThere: !WI && sI.baf2CoopManageHere
      }
    }

    function JO(II) {
      return II.baf2CoopMembers.length >= II.baf2CoopMax
    }

    function qO(II, RI, sI) {
      return void 0 !== II && RI < II.answer && sI - II.atMs < xQ.b
    }
    const XO = "buildAFactory2Game:";

    function wO(II, RI) {
      return {
        onKeyDown: sI => {
          sI.stopPropagation(), sI.nativeEvent.isComposing || 229 === sI.nativeEvent.keyCode || ("Enter" === sI.key ? (sI.preventDefault(), II()) : "Escape" === sI.key && (sI.preventDefault(), RI()))
        }
      }
    }

    function EO(II) {
      return {
        onKeyDown: RI => {
          "Escape" !== RI.key || RI.nativeEvent.isComposing || (RI.preventDefault(), RI.stopPropagation(), II())
        }
      }
    }

    function kO(II) {
      II.currentTarget.select()
    }

    function bO(II, RI) {
      (0, WI.useEffect)((() => {
        var sI;
        II && (null === (sI = RI.current) || void 0 === sI || sI.scrollIntoView({
          block: "nearest"
        }))
      }), [II, RI])
    }

    function xO(II) {
      const [RI, sI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        const RI = document.querySelector(".UiRequests"),
          WI = II.current;
        if (!RI || !WI || "undefined" === typeof ResizeObserver) return;
        const QI = () => {
          const II = RI.getBoundingClientRect(),
            QI = WI.getBoundingClientRect(),
            TI = WI.parentElement,
            eI = TI && parseFloat(getComputedStyle(TI).paddingTop) || 0,
            gI = function(II, RI, sI, WI) {
              if (!II || II.height <= 0 || II.right <= RI.left || II.left >= RI.right) return null;
              const QI = Math.max(WI, II.bottom + 8);
              return {
                marginTop: Math.round(QI - WI),
                maxHeight: Math.max(0, Math.floor(sI - QI - WI))
              }
            }(II, QI, window.innerHeight, eI);
          sI((II => (null === II || void 0 === II ? void 0 : II.marginTop) === (null === gI || void 0 === gI ? void 0 : gI.marginTop) && (null === II || void 0 === II ? void 0 : II.maxHeight) === (null === gI || void 0 === gI ? void 0 : gI.maxHeight) ? II : gI))
        };
        QI();
        const TI = new ResizeObserver(QI);
        return TI.observe(RI), window.addEventListener("resize", QI), () => {
          TI.disconnect(), window.removeEventListener("resize", QI)
        }
      }), [II]), RI
    }

    function SO() {
      (0, WI.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function HO(II) {
      (0, WI.useEffect)((() => {
        var RI;
        null === (RI = II.current) || void 0 === RI || RI.focus()
      }), [II])
    }

    function pO(II) {
      const [RI, sI] = (0, WI.useState)(Date.now);
      return (0, WI.useEffect)((() => {
        const RI = window.setInterval((() => {
          sI(Date.now())
        }), II);
        return () => {
          window.clearInterval(RI)
        }
      }), [II]), RI
    }

    function vO(II) {
      let {
        tier: RI,
        t: sI
      } = II;
      const {
        kind: WI,
        short: QI
      } = XI(RI), TI = zI(RI, JI), eI = sI(`${XO}${TI.key}`, {
        ...TI.params,
        name: sI(`${XO}${wI(RI).nameKey}`)
      });
      return (0, gT.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, gT.jsx)("span", {
          className: OQ()("Baf2IslandTierPip", {
            Stage: "tier" !== WI
          }),
          "aria-hidden": "true",
          children: QI
        }), eI]
      })
    }

    function KO(II) {
      let {
        note: RI,
        className: sI,
        t: WI
      } = II;
      return (0, gT.jsx)("p", {
        className: OQ()("Baf2IslandNote", sI),
        children: MO(WI, RI.key, RI.names, RI.params)
      })
    }
    const rO = "buildAFactory2Game:";

    function dO(II) {
      let {
        message: RI,
        arrivedAtMs: sI,
        close: QI,
        leave: TI
      } = II;
      const eI = Xe(),
        {
          t: gI
        } = (0, zQ.H)(),
        MI = pO(1e3),
        OI = (0, WI.useRef)(null);
      SO(), (0, WI.useEffect)((() => {
        var II;
        null === (II = OI.current) || void 0 === II || II.focus()
      }), []);
      const lI = aM(sI, RI.baf2TransferInMs, MI),
        AI = sI + RI.baf2TransferInMs - 1e3,
        [cI, zI] = (0, WI.useState)(null);
      (0, WI.useEffect)((() => {
        const II = window.setTimeout((() => {
          zI(AI)
        }), Math.max(0, AI - Date.now()));
        return () => {
          window.clearTimeout(II)
        }
      }), [AI]);
      const JI = cI === AI || MI >= AI,
        qI = RI.baf2TransferIsland,
        XI = RI.baf2TransferOwner;
      return (0, gT.jsx)(We.c, {
        close: QI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, gT.jsxs)("section", {
          ref: OI,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              children: [(0, gT.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === XI ? MO(gI, `${rO}islandsTransferOwn`, {
                  island: qI
                }) : MO(gI, `${rO}islandsTransfer`, {
                  island: qI,
                  owner: XI
                })
              }), (0, gT.jsx)("p", {
                children: JI ? gI(`${rO}islandsTransferNow`) : gI(`${rO}islandsTransferIn`, {
                  time: TT(gI, lI)
                })
              })]
            }), (0, gT.jsx)(Qe.o, {
              ariaLabel: gI(`${rO}islandsClose`),
              onClick: QI
            })]
          }), !JI && (0, gT.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, gT.jsx)("p", {
              className: "Baf2TransferNote",
              children: gI(`${rO}islandsTransferNote`)
            }), (0, gT.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, gT.jsx)(Qe.g, {
                onClick: () => {
                  eI.send(sR, {
                    baf2CoopAction: "stay"
                  }), TI()
                },
                children: gI(`${rO}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var jO = sI(1825),
      nO = sI(1402),
      ZO = sI.n(nO);
    const LO = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const CO = "buildAFactory2Game:",
      FO = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function iO(II, RI, sI) {
      return void 0 === RI ? sI : "string" === typeof RI ? RI : Array.isArray(RI) ? RI.map((RI => "string" === typeof RI ? RI : "translationKey" in RI ? II(RI.translationKey) : "")).join("") : II(RI.translationKey)
    }

    function mO(II) {
      const RI = {};
      for (const [sI, WI] of Object.entries(null !== II && void 0 !== II ? II : {})) RI[sI] = WI < 0 ? QT(WI) : WI.toLocaleString("en-US");
      return RI
    }

    function VO(II, RI) {
      const sI = RI ? "touch" : "mouse";
      return {
        use: II(`${CO}lookUse_${sI}`),
        Use: II(`${CO}lookUseStart_${sI}`)
      }
    }
    const DO = (0, WI.memo)((function(II) {
      let {
        item: RI
      } = II;
      return (0, gT.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, gT.jsx)(qQ.d, {
          itemName: RI,
          amount: 0
        })
      })
    }));

    function BO(II) {
      let {
        label: RI,
        percent: sI,
        progress: WI
      } = II;
      return (0, gT.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, gT.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${RI}: ${WI}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": sI,
          children: (0, gT.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${sI}%`
            }
          })
        }), (0, gT.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: WI
        })]
      })
    }

    function tO(II) {
      let {
        chips: RI
      } = II;
      return (0, gT.jsx)("span", {
        className: "Baf2QuestChips",
        children: RI.map((II => {
          let [RI, sI, WI] = II;
          const QI = sI >= WI;
          return (0, gT.jsxs)("span", {
            className: OQ()("Baf2QuestChip", {
              Met: QI
            }),
            children: [(0, gT.jsx)(DO, {
              item: RI
            }), (0, gT.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: QI ? `\u2713${WI}` : `${sI}/${WI}`
            })]
          }, RI)
        }))
      })
    }

    function fO(II, RI) {
      const {
        key: sI,
        params: WI
      } = zI(RI, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return II(`${CO}${sI}`, {
        ...WI,
        name: II(`${CO}${wI(RI).nameKey}`)
      })
    }

    function YO(II) {
      let {
        core: RI,
        t: sI
      } = II;
      const [WI, QI] = RI, TI = QI > 0 ? Math.floor(100 * WI / QI) : 100;
      return (0, gT.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": sI(`${CO}questCoreLabel`, {
          have: String(WI),
          need: String(QI)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": TI,
        children: [(0, gT.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: sI(`${CO}questCore`, {
            percent: String(TI)
          })
        }), (0, gT.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, gT.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${TI}%`
            }
          })
        })]
      })
    }

    function UO(II) {
      let {
        rows: RI,
        t: sI
      } = II;
      const WI = RI.filter((II => II.done)).length;
      return (0, gT.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": sI(`${CO}questStepsProgress`, {
          done: String(WI),
          total: String(RI.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": RI.length,
        "aria-valuenow": WI,
        children: RI.map((II => (0, gT.jsx)("span", {
          className: OQ()("Baf2QuestSegment", {
            Done: II.done,
            Current: II.current
          })
        }, II.id)))
      })
    }
    const GO = (0, WI.memo)(NO, uO);

    function uO(II, RI) {
      const sI = sI => II.view.itemNames[sI] === RI.view.itemNames[sI];
      return II.t === RI.t && II.extra === RI.extra && (null === II.row.item || sI(II.row.item)) && II.row.madeFor.every(sI) && II.row.also.every(sI) && ZO()(II.row, RI.row)
    }

    function NO(II) {
      let {
        row: RI,
        view: sI,
        t: WI,
        extra: QI
      } = II;
      const {
        isTouchScreen: TI
      } = (0, eQ.n)(["isTouchScreen"]), eI = RI.item ? function(II, RI, sI) {
        return 1 !== sI && LO.has(II) ? cQ(RI) : null
      }(RI.key, RI.item, RI.total) : null, gI = eI ? WI(eI) : RI.item ? iO(WI, sI.itemNames[RI.item], RI.item) : "", MI = RI.also.map((II => iO(WI, sI.itemNames[II], II))), OI = MI.join(", "), lI = function(II, RI) {
        var sI;
        return RI.length < 2 ? null !== (sI = RI[0]) && void 0 !== sI ? sI : "" : II(`${CO}listAnd`, {
          rest: RI.slice(0, -1).join(II(`${CO}listComma`)),
          last: RI[RI.length - 1]
        })
      }(WI, [gI, ...MI]), AI = WI(`${CO}${RI.key}`, {
        ...VO(WI, TI),
        ...mO(RI.params),
        item: gI,
        also: OI,
        itemList: lI,
        total: String(RI.total)
      }), [cI, ...zI] = AI.split("\n"), JI = RI.total > 1 && !RI.done && !RI.away;
      return (0, gT.jsxs)("li", {
        className: OQ()("Baf2QuestStep", {
          Done: RI.done,
          Current: RI.current,
          JustFinished: RI.justFinished,
          Away: RI.away
        }),
        children: [!RI.done && null !== RI.item && (0, gT.jsx)(DO, {
          item: RI.item
        }), (RI.done || null === RI.item) && (0, gT.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: RI.done ? "\u2713" : "\u25cb"
        }), (0, gT.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, gT.jsx)("strong", {
            children: cI
          }), zI.length > 0 && (0, gT.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: zI.join(" ")
          }), !RI.done && RI.madeFor.length > 0 && (0, gT.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: WI("buildAFactory2Game:questRowFor", {
              items: RI.madeFor.map((II => iO(WI, sI.itemNames[II], II))).join(" \u2192 ")
            })
          }), JI && (0, gT.jsx)(BO, {
            label: cI,
            percent: Math.round(100 * RI.amount / RI.total),
            progress: `${RI.amount.toLocaleString("en-US")}/${RI.total.toLocaleString("en-US")}`
          }), !RI.done && !RI.away && RI.chips && RI.chips.length > 0 && (0, gT.jsx)(tO, {
            chips: RI.chips
          }), QI]
        })]
      })
    }
    const aO = "buildAFactory2Game:",
      oO = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      PO = {
        on: `${aO}tutorialButtonOn`,
        hud: `${aO}tutorialButtonHud`,
        off: `${aO}tutorialButtonOff`
      },
      yO = {
        on: `${aO}tutorialPickedOn`,
        hud: `${aO}tutorialPickedHud`,
        off: `${aO}tutorialPickedOff`
      };
    class hO {
      constructor(II, RI, sI) {
        this.requests = II, this.quests = RI, this.toasts = sI
      }
      next() {
        const II = function(II) {
            return dI[(dI.indexOf(II) + 1) % dI.length]
          }(this.quests.get().tutorial),
          RI = this.quests.setTutorial(II);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: II,
          baf2TutorialSeq: RI
        }), this.toasts.show({
          baf2ToastText: [(0, fI.ye)({
            translationKey: yO[II]
          }, fI.L.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Il(II, RI) {
      let [sI, WI] = RI;
      return II(`${CO}${sI}`, mO(WI))
    }

    function Rl(II) {
      let [RI, sI] = II;
      return RI + JSON.stringify(sI)
    }

    function sl(II) {
      let {
        goal: RI,
        t: sI
      } = II;
      return RI ? (0, gT.jsx)("span", {
        className: "Baf2BookGoal",
        children: sI(`${CO}${RI}`)
      }) : null
    }

    function Wl(II) {
      let {
        view: RI,
        t: sI
      } = II;
      if (!RI.name) return null;
      const WI = jQ(RI.rows);
      return (0, gT.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, gT.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: sI(`${CO}currentQuest`)
        }), (0, gT.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Il(sI, RI.name)
        }), (0, gT.jsx)(sl, {
          goal: RI.goal,
          t: sI
        }), WI.length > 1 && (0, gT.jsx)(UO, {
          rows: WI,
          t: sI
        }), (0, gT.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: RI.rows.map((II => (0, gT.jsx)(GO, {
            row: II,
            view: RI,
            t: sI
          }, II.id)))
        }), RI.reward && (0, gT.jsxs)("span", {
          className: "Baf2BookReward",
          children: [sI(`${CO}questReward`), (0, gT.jsx)(DO, {
            item: RI.reward
          }), iO(sI, RI.itemNames[RI.reward], RI.reward)]
        })]
      })
    }

    function Ql(II) {
      let {
        quest: RI,
        upcoming: sI,
        t: WI
      } = II;
      return (0, gT.jsxs)("li", {
        className: OQ()("Baf2BookQuest", {
          Done: RI[3],
          Upcoming: sI
        }),
        children: [(0, gT.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: RI[3] ? "\u2713" : "\u25cb"
        }), (0, gT.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, gT.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Il(WI, RI)
          }), (0, gT.jsx)(sl, {
            goal: RI[2],
            t: WI
          })]
        })]
      })
    }

    function Tl(II) {
      let {
        done: RI,
        total: sI,
        t: WI
      } = II;
      const QI = sI > 0 ? Math.round(100 * RI / sI) : 0,
        TI = WI(`${CO}questBookChapterProgress`, {
          done: String(RI),
          total: String(sI)
        });
      return (0, gT.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, gT.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": TI,
          "aria-valuemin": 0,
          "aria-valuemax": sI,
          "aria-valuenow": RI,
          children: (0, gT.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${QI}%`
            }
          })
        }), (0, gT.jsx)("span", {
          className: "Baf2BookProgressText",
          children: TI
        })]
      })
    }

    function el(II) {
      let {
        view: RI,
        tier: sI,
        quests: WI,
        t: QI
      } = II;
      const TI = sI === RI.tier,
        eI = (null !== WI && void 0 !== WI ? WI : []).filter((II => !II[4])),
        gI = (null !== WI && void 0 !== WI ? WI : []).filter((II => II[4])),
        MI = eI.filter((II => II[3])).length,
        OI = TI && RI.name ? Rl(RI.name) : null,
        lI = eI.findIndex((II => !II[3] && Rl(II) === OI));
      return (0, gT.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, gT.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, gT.jsx)("h3", {
            children: fO(QI, sI)
          }), eI.length > 0 && (0, gT.jsx)(Tl, {
            done: MI,
            total: eI.length,
            t: QI
          }), TI && RI.core && (0, gT.jsx)(YO, {
            core: RI.core,
            t: QI
          })]
        }), (0, gT.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === WI && TI && (0, gT.jsx)(Wl, {
            view: RI,
            t: QI
          }), eI.map(((II, sI) => sI === lI ? (0, gT.jsx)(Wl, {
            view: RI,
            t: QI
          }, Rl(II)) : (0, gT.jsx)(Ql, {
            quest: II,
            upcoming: !II[3],
            t: QI
          }, Rl(II))))]
        }), TI && RI.side && (0, gT.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, gT.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: QI(`${CO}questSide`)
          }), (0, gT.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Il(QI, RI.side.name)
          }), (0, gT.jsx)(sl, {
            goal: RI.side.goal,
            t: QI
          }), (0, gT.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, gT.jsx)(GO, {
              row: RI.side.row,
              view: RI,
              t: QI
            })
          })]
        }), gI.length > 0 && (0, gT.jsxs)(gT.Fragment, {
          children: [(0, gT.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: QI(`${CO}questBookSidesDone`)
          }), (0, gT.jsx)("ol", {
            className: "Baf2BookQuests",
            children: gI.map((II => (0, gT.jsx)(Ql, {
              quest: II,
              upcoming: !1,
              t: QI
            }, Rl(II))))
          })]
        })]
      })
    }

    function gl(II) {
      var RI, sI, TI;
      let {
        store: eI,
        tutorial: gI,
        close: MI
      } = II;
      const {
        t: OI
      } = (0, zQ.H)(), AI = (0, jO.i)(SQ, eI.get()), cI = null !== (RI = AI.tier) && void 0 !== RI ? RI : 1, [zI, JI] = (0, WI.useState)(null), wI = (null === zI || void 0 === zI ? void 0 : zI.at) === cI ? zI.tier : cI, EI = (0, WI.useRef)(null), kI = null !== AI.chapters;
      (0, WI.useEffect)((() => {
        var II;
        EI.current && (EI.current.scrollTop = 0);
        const RI = null === (II = EI.current) || void 0 === II ? void 0 : II.querySelector(".Baf2BookQuest.Current");
        if (EI.current && RI) {
          const II = RI.getBoundingClientRect().bottom - EI.current.getBoundingClientRect().bottom;
          II > 0 && (EI.current.scrollTop += Math.min(II, RI.getBoundingClientRect().top - EI.current.getBoundingClientRect().top))
        }
      }), [wI, kI]);
      const bI = null === (sI = AI.chapters) || void 0 === sI ? void 0 : sI.find((II => {
        let [RI] = II;
        return RI === wI
      }));
      return (0, gT.jsx)(We.c, {
        close: MI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, gT.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: FO,
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: OI(`${CO}questBookTitle`)
            }), (0, gT.jsx)(Qe.s, {
              className: "Baf2BookTutorialButton",
              disabled: !AI.tutorialKnown,
              ariaLabel: OI(PO[AI.tutorial]),
              title: OI(PO[AI.tutorial]),
              onClick: () => {
                gI.next()
              },
              children: (0, gT.jsx)(JQ.b, {
                name: oO[AI.tutorial]
              })
            }), (0, gT.jsx)(Qe.o, {
              onClick: MI
            })]
          }), (0, gT.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": OI(`${CO}questBookChapters`),
            "data-pad-initial-area": !0,
            children: QI.slice(0, lI()).map(((II, RI) => {
              const sI = RI + 1,
                {
                  kind: WI,
                  short: QI
                } = XI(sI),
                TI = qI(sI, cI),
                eI = TI ? OI(`${CO}coreAtomicHidden`) : fO(OI, sI);
              return (0, gT.jsx)("li", {
                children: (0, gT.jsx)("button", {
                  type: "button",
                  className: OQ()({
                    Stage: "tier" !== WI,
                    Atomic: "atomic" === WI,
                    Current: sI === cI,
                    Selected: sI === wI
                  }),
                  disabled: sI > cI,
                  "aria-pressed": sI === wI,
                  "aria-label": eI,
                  title: TI ? void 0 : eI,
                  onClick: () => {
                    JI({
                      tier: sI,
                      at: cI
                    })
                  },
                  children: TI ? "?" : QI
                })
              }, II.nameKey)
            }))
          }), (0, gT.jsxs)("div", {
            ref: EI,
            className: "Baf2BookBody",
            children: [rQ(AI) && wI === cI && (0, gT.jsx)("p", {
              className: "Baf2BookEmpty",
              children: OI(`${CO}questBookAllDone`)
            }), (0, gT.jsx)(el, {
              view: AI,
              tier: wI,
              quests: null !== (TI = null === bI || void 0 === bI ? void 0 : bI[1]) && void 0 !== TI ? TI : null,
              t: OI
            })]
          })]
        })
      })
    }
    const Ml = "buildAFactory2Game:";

    function Ol(II) {
      let {
        tiers: RI,
        from: sI,
        tier: WI,
        shown: QI,
        qz: TI
      } = II;
      const {
        t: eI
      } = (0, zQ.H)(), gI = RI.map(((II, RI) => {
        const gI = sI + RI,
          {
            kind: MI,
            short: OI
          } = XI(gI),
          lI = qI(gI, WI);
        return (0, gT.jsx)("li", {
          children: (0, gT.jsx)("button", {
            type: "button",
            className: OQ()({
              Stage: "tier" !== MI,
              Silhouette: lI,
              Reached: gI <= WI,
              Current: gI === WI,
              Next: gI === WI + 1,
              Selected: gI === QI
            }),
            disabled: lI,
            "aria-pressed": gI === QI,
            "aria-label": lI ? eI(`${Ml}coreAtomicHidden`) : void 0,
            title: lI ? void 0 : eI(`${Ml}${II.nameKey}`),
            onClick: () => {
              TI(gI)
            },
            children: lI ? "?" : OI
          })
        }, II.nameKey)
      }));
      return (0, gT.jsx)(gT.Fragment, {
        children: gI
      })
    }

    function ll(II) {
      let {
        id: RI,
        label: sI,
        tiers: WI,
        from: QI,
        ...TI
      } = II;
      return (0, gT.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, gT.jsx)("span", {
          id: RI,
          className: "Baf2CoreLadderLabel",
          children: sI
        }), (0, gT.jsx)("ol", {
          "aria-labelledby": RI,
          children: (0, gT.jsx)(Ol, {
            ...TI,
            tiers: WI,
            from: QI
          })
        })]
      })
    }

    function Al(II) {
      const {
        t: RI
      } = (0, zQ.H)(), sI = QI.findIndex((II => void 0 !== II.stage)), WI = QI.findIndex((II => void 0 !== II.reactorTier)), TI = sI < 0 ? QI : QI.slice(0, sI), eI = sI < 0 ? [] : QI.slice(sI, WI < 0 ? void 0 : WI), MI = WI < 0 || !gI() ? [] : QI.slice(WI);
      return (0, gT.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, gT.jsx)(ll, {
          ...II,
          id: "baf2CoreTiersLabel",
          label: RI(`${Ml}coreTiersLabel`),
          tiers: TI,
          from: 1
        }), eI.length > 0 && (0, gT.jsx)(ll, {
          ...II,
          id: "baf2CoreStagesLabel",
          label: RI(`${Ml}coreStagesLabel`),
          tiers: eI,
          from: sI + 1
        }), MI.length > 0 && (0, gT.jsx)(ll, {
          ...II,
          id: "baf2CoreAtomicLabel",
          label: RI(`${Ml}coreAtomicLabel`),
          tiers: MI,
          from: WI + 1
        })]
      })
    }
    const cl = "buildAFactory2Game:";

    function zl(II) {
      let {
        item: RI,
        itemNames: sI,
        children: WI
      } = II;
      return (0, gT.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, gT.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, gT.jsx)(qQ.d, {
            itemName: RI,
            amount: 0
          })
        }), (0, gT.jsx)(XQ.c, {
          text: sI[RI]
        }), WI]
      })
    }

    function Jl(II) {
      const RI = new Map;
      for (const {
          block: WI
        }
        of II.newDeposits) {
        var sI;
        RI.set(WI, (null !== (sI = RI.get(WI)) && void 0 !== sI ? sI : 0) + 1)
      }
      return [...RI]
    }

    function ql(II) {
      let {
        value: RI,
        label: sI,
        more: WI
      } = II;
      return (0, gT.jsxs)("li", {
        children: [(0, gT.jsx)("strong", {
          children: RI
        }), (0, gT.jsx)("span", {
          children: sI
        }), WI > 0 && (0, gT.jsxs)("em", {
          children: ["+", WI]
        })]
      })
    }

    function Xl(II) {
      let {
        items: RI,
        itemNames: sI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)(), [TI, eI] = (0, WI.useState)(null), gI = null !== TI && RI.includes(TI) ? TI : null;
      return (0, gT.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, gT.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: QI(`${cl}coreRewardUnlocks`)
        }), (0, gT.jsx)("ul", {
          children: RI.map((II => (0, gT.jsx)("li", {
            children: (0, gT.jsx)("button", {
              type: "button",
              className: OQ()("Baf2PanelIcon", {
                Picked: II === gI
              }),
              title: (0, tQ.i)(QI, II),
              "aria-label": (0, tQ.i)(QI, II),
              "aria-pressed": II === gI,
              onClick: () => {
                eI(II === gI ? null : II)
              },
              children: (0, gT.jsx)(qQ.d, {
                itemName: II,
                amount: 0
              })
            })
          }, II)))
        }), (0, gT.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== gI && (0, gT.jsxs)(gT.Fragment, {
            children: [(0, gT.jsx)(XQ.c, {
              text: sI[gI]
            }), " \xb7 ", (0, gT.jsx)(XQ.c, {
              text: sI[KI(gI)]
            })]
          }), null === gI && QI(`${cl}coreRecipeTap`)]
        })]
      })
    }

    function wl(II) {
      var RI, sI;
      let {
        def: WI,
        tier: QI,
        itemNames: TI
      } = II;
      const {
        t: eI
      } = (0, zQ.H)(), gI = QI > 1 ? wI(QI - 1) : void 0, MI = Math.round(2 * WI.islandRadius), OI = gI ? Math.round(2 * gI.islandRadius) : MI, lI = QI >= 3 ? zW(QI) : null;
      return (0, gT.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, gT.jsxs)("ul", {
          className: OQ()("Baf2CoreStats", {
            Four: null !== lI
          }),
          children: [(0, gT.jsx)(ql, {
            value: `${MI}\xd7${MI}`,
            label: eI(`${cl}coreStatIsland`),
            more: MI - OI
          }), (0, gT.jsx)(ql, {
            value: String(WI.machineAllowance),
            label: eI(`${cl}coreStatMachines`),
            more: WI.machineAllowance - (null !== (RI = null === gI || void 0 === gI ? void 0 : gI.machineAllowance) && void 0 !== RI ? RI : WI.machineAllowance)
          }), (0, gT.jsx)(ql, {
            value: String(WI.beltAllowance),
            label: eI(`${cl}coreStatBelts`),
            more: WI.beltAllowance - (null !== (sI = null === gI || void 0 === gI ? void 0 : gI.beltAllowance) && void 0 !== sI ? sI : WI.beltAllowance)
          }), null !== lI && (0, gT.jsx)(ql, {
            value: String(lI),
            label: eI(`${cl}coreStatStorage`),
            more: lI - (gI ? zW(QI - 1) : lI)
          })]
        }), WI.reward && (0, gT.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, gT.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: eI(`${cl}coreRewardItem`)
          }), (0, gT.jsx)(zl, {
            item: WI.reward,
            itemNames: TI
          })]
        }), WI.newDeposits.length > 0 && (0, gT.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, gT.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: eI(WI.newDeposits.length > 1 ? `${cl}coreRewardDeposits` : `${cl}coreRewardDeposit`)
          }), Jl(WI).map((II => {
            let [RI, sI] = II;
            return (0, gT.jsx)(zl, {
              item: RI,
              itemNames: TI,
              children: sI > 1 && ` \xd7${sI}`
            }, RI)
          }))]
        }), WI.unlocks.length > 0 && (0, gT.jsx)(Xl, {
          items: WI.unlocks,
          itemNames: TI
        }), (0, gT.jsx)(El, {
          tier: QI
        })]
      })
    }

    function El(II) {
      let {
        tier: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)(), WI = sQ[RI];
      if (!WI) return null;
      const QI = RQ(RI, 0, 0).barrierMax !== RQ(RI - 1, 0, 0).barrierMax;
      return (0, gT.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, gT.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, gT.jsx)(qQ.d, {
            itemName: QI ? aW.Chestplate : NW,
            amount: 0
          })
        }), sI(`${cl}gearPerkLine`, {
          perk: sI(`${cl}${WI}`)
        })]
      })
    }

    function kl(II, RI) {
      return null === II ? RI : II.value
    }

    function bl(II, RI, sI, WI) {
      return null === II || sI - II.atMs >= WI ? null : Object.is(II.value, RI) ? II.armed ? null : II : II.armed ? II : {
        ...II,
        armed: !0
      }
    }

    function xl(II, RI) {
      const sI = RI.filter((RI => {
        var sI;
        return !1 !== (null === (sI = II.get(RI)) || void 0 === sI ? void 0 : sI.value)
      }));
      for (const [WI, QI] of II) QI.value && !RI.includes(WI) && sI.push(WI);
      return sI
    }

    function Sl(II, RI) {
      const [sI, QI] = (0, WI.useState)((() => new Map)), TI = () => {
        QI((RI => function(II, RI, sI, WI) {
          var QI;
          let TI = null;
          for (const [eI, gI] of II) {
            const QI = bl(gI, RI(eI), sI, WI);
            QI !== gI && (TI ??= new Map(II), null === QI ? TI.delete(eI) : TI.set(eI, QI))
          }
          return null !== (QI = TI) && void 0 !== QI ? QI : II
        }(RI, II, Date.now(), xQ.b)))
      };
      (0, WI.useEffect)((() => {
        TI()
      }), [RI]), (0, WI.useEffect)((() => {
        if (0 === sI.size) return;
        const II = Math.min(...[...sI.values()].map((II => II.atMs))),
          RI = setTimeout(TI, Math.max(0, II + xQ.b - Date.now()) + 1);
        return () => {
          clearTimeout(RI)
        }
      }), [sI, RI]);
      return [sI, (RI, sI) => {
        QI((WI => {
          const QI = new Map(WI);
          return QI.set(RI, function(II, RI, sI) {
            return {
              value: II,
              atMs: sI,
              armed: !Object.is(II, RI)
            }
          }(sI, II(RI), Date.now())), QI
        }))
      }]
    }
    const Hl = "buildAFactory2Game:";

    function pl(II) {
      let {
        message: RI,
        itemNames: sI
      } = II;
      const QI = Xe(),
        {
          t: TI
        } = (0, zQ.H)(),
        [eI, gI] = (0, WI.useState)(!1),
        [MI, OI] = function(II) {
          const [RI, sI] = Sl((RI => II.includes(RI)), II);
          return [xl(RI, II), sI]
        }(RI.baf2CoreBankPaused),
        lI = new Set(MI),
        AI = [...RI.baf2CoreBanked];
      for (const WI of lI) AI.some((II => {
        let [RI] = II;
        return RI === WI
      })) || AI.push([WI, 0]);
      return 0 === AI.length ? null : (0, gT.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, gT.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": eI,
          onClick: () => {
            gI(!eI)
          },
          children: [(0, gT.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: TI(`${Hl}coreBankedLater`)
          }), (0, gT.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: AI.map((II => {
              let [RI, sI] = II;
              const WI = lI.has(RI);
              return (0, gT.jsxs)("span", {
                className: OQ()({
                  Paused: WI
                }),
                title: WI ? TI(`${Hl}coreBankPausedTag`) : void 0,
                children: [(0, gT.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, gT.jsx)(qQ.d, {
                    itemName: RI,
                    amount: 0
                  })
                }), sI, WI && (0, gT.jsx)(JQ.b, {
                  name: "pause"
                })]
              }, RI)
            }))
          }), (0, gT.jsx)(JQ.b, {
            name: eI ? "angle-up" : "angle-down"
          })]
        }), eI && (0, gT.jsxs)(gT.Fragment, {
          children: [(0, gT.jsx)("ul", {
            children: AI.map((II => {
              let [RI, WI] = II;
              const eI = lI.has(RI);
              return (0, gT.jsxs)("li", {
                children: [(0, gT.jsxs)(zl, {
                  item: RI,
                  itemNames: sI,
                  children: [(0, gT.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: WI
                  }), eI && (0, gT.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: TI(`${Hl}coreBankPausedTag`)
                  })]
                }), (0, gT.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, gT.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === WI,
                    onClick: () => {
                      QI.send(kI, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: RI,
                        baf2CoreAmount: WI
                      })
                    },
                    children: TI(`${Hl}coreTake`)
                  }), (0, gT.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      QI.send(kI, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: RI
                      }), OI(RI, !eI)
                    },
                    children: TI(eI ? `${Hl}coreBankResume` : `${Hl}coreBankStop`)
                  })]
                })]
              }, RI)
            }))
          }), (0, gT.jsx)("p", {
            className: "Baf2CoreHint",
            children: TI(`${Hl}coreBankNote`)
          })]
        })]
      })
    }
    const vl = "buildAFactory2Game:";

    function Kl(II) {
      const RI = Math.max(0, Math.floor(II));
      return `${Math.floor(RI/60)}:${String(RI%60).padStart(2,"0")}`
    }

    function rl(II) {
      let {
        item: RI
      } = II;
      return (0, gT.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, gT.jsx)(qQ.d, {
          itemName: RI,
          amount: 0
        })
      })
    }

    function dl() {
      return (0, gT.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, gT.jsx)(JQ.b, {
          name: "bolt"
        })
      })
    }

    function jl(II) {
      let {
        charge: RI,
        hint: sI,
        itemNames: WI
      } = II;
      const QI = Xe(),
        {
          t: TI
        } = (0, zQ.H)(),
        [eI, gI, MI, OI, lI, AI, cI] = RI,
        [zI, JI] = function(II) {
          var RI;
          const [sI, WI] = Sl((() => II), II);
          return [kl(null !== (RI = sI.get("")) && void 0 !== RI ? RI : null, II), II => {
            WI("", II)
          }]
        }(cI),
        qI = zI === cI ? AI : !zI,
        XI = OI >= lI,
        wI = eI.find((II => {
          let [, RI, sI] = II;
          return sI < .9 * RI
        }));
      let EI = `${vl}coreChargeWaiting`,
        bI = {};
      return XI ? EI = `${vl}coreChargeDone` : zI ? EI = `${vl}coreChargeStopped` : qI && sI ? (EI = `${vl}${sI[0]}`, bI = {
        item: (0, tQ.i)(TI, sI[1])
      }) : qI && wI ? (EI = `${vl}coreChargeShort`, bI = {
        item: (0, tQ.i)(TI, wI[0])
      }) : qI && gI > 0 && !MI ? EI = `${vl}coreChargePower` : qI && (EI = `${vl}coreChargeRunning`), (0, gT.jsxs)("div", {
        className: OQ()("Baf2CoreCharge", {
          Waiting: !qI && !XI,
          Done: XI
        }),
        children: [(0, gT.jsxs)("h4", {
          children: [TI(`${vl}coreChargeTitle`), (0, gT.jsx)("span", {
            children: TI(`${vl}coreChargeProgress`, {
              done: Kl(OI),
              need: Kl(lI)
            })
          })]
        }), (0, gT.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, gT.jsx)("div", {
            style: {
              width: 100 * Math.min(OI, lI) / lI + "%"
            }
          })
        }), (0, gT.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [eI.map((II => {
            var RI;
            let [sI, QI, eI] = II;
            const gI = eI >= .9 * QI;
            return (0, gT.jsxs)("li", {
              className: OQ()({
                Done: gI,
                Short: qI && !gI
              }),
              children: [(0, gT.jsx)(rl, {
                item: sI
              }), (0, gT.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, gT.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, gT.jsx)(XQ.c, {
                    text: null !== (RI = WI[sI]) && void 0 !== RI ? RI : sI
                  }), (0, gT.jsx)("span", {
                    children: TI(`${vl}coreChargeItem`, {
                      now: String(eI),
                      need: String(QI)
                    })
                  })]
                }), (0, gT.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, gT.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*eI/QI)}%`
                    }
                  })
                })]
              })]
            }, sI)
          })), gI > 0 && (0, gT.jsxs)("li", {
            className: OQ()("Baf2CoreChargePower", {
              Short: qI && !MI
            }),
            children: [(0, gT.jsx)(dl, {}), (0, gT.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, gT.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, gT.jsx)("span", {
                  children: TI(`${vl}coreChargePowerRow`, {
                    power: QR(gI)
                  })
                })
              })
            })]
          })]
        }), (0, gT.jsx)("p", {
          className: "Baf2CoreHint",
          children: TI(EI, bI)
        }), !XI && (qI || zI) && (0, gT.jsx)("button", {
          type: "button",
          className: OQ()("Baf2CoreChargeToggle", {
            Stopped: zI
          }),
          onClick: () => {
            QI.send(kI, {
              baf2CoreAction: "chargePause"
            }), JI(!zI)
          },
          children: TI(zI ? `${vl}coreChargeRestart` : `${vl}coreChargeStop`)
        })]
      })
    }

    function nl(II) {
      let {
        charge: RI,
        reached: sI,
        itemNames: WI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)();
      return (0, gT.jsxs)("div", {
        className: OQ()("Baf2CoreCharge", {
          Done: sI
        }),
        children: [(0, gT.jsxs)("h4", {
          children: [QI(`${vl}coreChargeTitle`), (0, gT.jsx)("span", {
            children: QI(`${vl}coreChargeSpecTime`, {
              time: Kl(RI.seconds)
            })
          })]
        }), (0, gT.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [RI.items.map((II => {
            var RI;
            let {
              item: TI,
              amount: eI
            } = II;
            return (0, gT.jsxs)("li", {
              className: OQ()({
                Done: sI
              }),
              children: [(0, gT.jsx)(rl, {
                item: TI
              }), (0, gT.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, gT.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, gT.jsx)(XQ.c, {
                    text: null !== (RI = WI[TI]) && void 0 !== RI ? RI : TI
                  }), (0, gT.jsx)("span", {
                    children: QI(`${vl}coreChargeSpecItem`, {
                      need: String(eI)
                    })
                  })]
                })
              })]
            }, TI)
          })), RI.powerPerS > 0 && (0, gT.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, gT.jsx)(dl, {}), (0, gT.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, gT.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, gT.jsx)("span", {
                  children: QI(`${vl}coreChargePowerRow`, {
                    power: QR(RI.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Zl = "buildAFactory2Game:";

    function Ll(II) {
      let {
        def: RI,
        reached: sI,
        banked: WI,
        itemNames: QI
      } = II;
      const {
        t: TI
      } = (0, zQ.H)();
      return (0, gT.jsx)("ul", {
        className: "Baf2CoreCost",
        children: RI.cost.map((II => {
          let {
            item: RI,
            amount: eI
          } = II;
          const gI = sI ? 0 : WI(RI);
          return (0, gT.jsx)("li", {
            children: (0, gT.jsx)(zl, {
              item: RI,
              itemNames: QI,
              children: (0, gT.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: gI > 0 ? TI(`${Zl}coreBankedFor`, {
                  amount: String(gI),
                  total: String(eI)
                }) : `\xd7${eI}`
              })
            })
          }, RI)
        }))
      })
    }

    function Cl(II, RI) {
      if (RI >= lI()) return II(`${Zl}coreMaxTier`);
      const sI = OI[RI + 1];
      return sI && !sI.startsWith("upgradeCore") ? II(`${Zl}coreGateQuest`, {
        quest: II(`${Zl}quest_${sI}`)
      }) : II(`${Zl}coreGateClosed`)
    }

    function Fl() {
      const {
        t: II
      } = (0, zQ.H)(), RI = Xe(), sI = (0, WI.useRef)(null), QI = (0, WI.useRef)(Date.now());
      return bO(!0, sI), (0, gT.jsx)("div", {
        ref: sI,
        className: "Baf2CoreGrow",
        children: (0, gT.jsx)(Qe.s, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - QI.current >= 600 && RI.send(kI, {
              baf2CoreAction: "submit"
            })
          },
          children: II(`${Zl}coreGrow`)
        })
      })
    }

    function il(II) {
      let {
        message: RI,
        itemNames: sI,
        next: WI
      } = II;
      const QI = Xe(),
        {
          t: TI
        } = (0, zQ.H)(),
        eI = RI.baf2CoreTier,
        gI = RI.baf2CoreReady,
        MI = RI.baf2CoreNeeds.filter((II => {
          let [, RI, sI, WI] = II;
          return WI > 0 && RI < sI
        })),
        OI = RI.baf2CoreNeeds.every((II => {
          let [, RI, sI] = II;
          return RI >= sI
        })),
        lI = RI.baf2CoreKeep;
      return (0, gT.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, gT.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [gI && (0, gT.jsx)(Fl, {}), (0, gT.jsx)("h3", {
            children: TI(`${Zl}coreBring`)
          }), (0, gT.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: RI.baf2CoreNeeds.map((II => {
              let [RI, WI, eI, gI] = II;
              return (0, gT.jsxs)("li", {
                className: OQ()({
                  Done: WI >= eI
                }),
                children: [(0, gT.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, gT.jsx)(qQ.d, {
                    itemName: RI,
                    amount: 0
                  })
                }), (0, gT.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, gT.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, gT.jsx)(XQ.c, {
                      text: sI[RI]
                    }), (0, gT.jsxs)("span", {
                      children: [WI, "/", eI]
                    })]
                  }), (0, gT.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, gT.jsx)("div", {
                      style: {
                        width: 100 * WI / eI + "%"
                      }
                    }), gI > 0 && (0, gT.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * gI / eI + "%"
                      }
                    })]
                  })]
                }), gI > 0 && WI < eI && (0, gT.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    QI.send(kI, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: RI
                    })
                  },
                  children: TI(`${Zl}coreDeposit`, {
                    amount: String(gI)
                  })
                })]
              }, RI)
            }))
          }), RI.baf2CoreCharge && (0, gT.jsx)(jl, {
            charge: RI.baf2CoreCharge,
            hint: RI.baf2CoreChargeHint,
            itemNames: sI
          }), !gI && MI.length > 1 && (0, gT.jsx)(Qe.s, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              QI.send(kI, {
                baf2CoreAction: "submit"
              })
            },
            children: TI(`${Zl}coreHandOver`)
          }), !gI && void 0 !== lI && (0, gT.jsx)("p", {
            className: "Baf2CoreHint",
            children: TI(`${Zl}coreKeepRest`, {
              item: (0, tQ.i)(TI, lI)
            })
          }), !gI && !OI && 0 === MI.length && void 0 === lI && (0, gT.jsx)("p", {
            className: "Baf2CoreHint",
            children: TI(`${Zl}coreNothingHeld`)
          }), (0, gT.jsx)(pl, {
            message: RI,
            itemNames: sI
          })]
        }), (0, gT.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, gT.jsx)("h3", {
            children: TI(`${Zl}coreRewards`)
          }), (0, gT.jsx)(wl, {
            def: WI,
            tier: eI + 1,
            itemNames: sI
          })]
        })]
      })
    }

    function ml(II) {
      let {
        message: RI,
        itemNames: sI,
        shown: WI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)(), TI = RI.baf2CoreTier, eI = wI(WI), gI = WI <= TI, MI = new Map(RI.baf2CoreBanked), OI = !EI(TI, bI(RI)) && WI === TI;
      return (0, gT.jsxs)("div", {
        className: OQ()("Baf2CoreBody", {
          Locked: !gI
        }),
        children: [(0, gT.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, gT.jsx)("h3", {
            children: QI(gI ? `${Zl}coreItTook` : `${Zl}coreItNeeds`)
          }), 0 === eI.cost.length && (0, gT.jsx)("p", {
            className: "Baf2CoreHint",
            children: QI(`${Zl}coreTierStart`)
          }), eI.cost.length > 0 && (0, gT.jsx)(Ll, {
            def: eI,
            reached: gI,
            banked: II => {
              var RI;
              return function(II, RI, sI, WI) {
                let QI = II;
                for (let eI = RI + 2; eI <= sI; eI++) {
                  var TI;
                  const II = wI(eI).cost.find((II => II.item === WI)),
                    RI = Math.min(QI, null !== (TI = null === II || void 0 === II ? void 0 : II.amount) && void 0 !== TI ? TI : 0);
                  if (eI === sI) return RI;
                  QI -= RI
                }
                return 0
              }(null !== (RI = MI.get(II)) && void 0 !== RI ? RI : 0, TI, WI, II)
            },
            itemNames: sI
          }), eI.charge && (0, gT.jsx)(nl, {
            charge: eI.charge,
            reached: gI,
            itemNames: sI
          }), OI && (0, gT.jsxs)(gT.Fragment, {
            children: [(0, gT.jsx)("p", {
              className: "Baf2CoreHint",
              children: Cl(QI, TI)
            }), (0, gT.jsx)(pl, {
              message: RI,
              itemNames: sI
            })]
          })]
        }), (0, gT.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, gT.jsx)("h3", {
            children: QI(gI ? `${Zl}coreGave` : `${Zl}coreLockedRewards`)
          }), (0, gT.jsx)(wl, {
            def: eI,
            tier: WI,
            itemNames: sI
          })]
        })]
      })
    }

    function Vl(II, RI) {
      const {
        key: sI,
        params: WI
      } = zI(RI - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return II(`${Zl}${sI}`, WI)
    }
    const Dl = "buildAFactory2Game:",
      Bl = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      tl = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function fl(II) {
      let {
        view: RI,
        close: sI,
        askIslands: QI
      } = II;
      const {
        t: TI
      } = (0, zQ.H)(), [eI, gI] = (0, WI.useState)(!1);
      (0, WI.useEffect)((() => {
        if (!eI) return;
        const II = window.setTimeout((() => {
          gI(!1)
        }), xQ.b);
        return () => {
          window.clearTimeout(II)
        }
      }), [eI]);
      const {
        message: MI,
        itemNames: OI
      } = RI, lI = MI.baf2CoreTier, AI = wI(lI), cI = EI(lI, bI(MI)), [qI, XI] = MI.baf2CoreMachines, [kI, xI] = MI.baf2CoreBelts, SI = MI.baf2CoreStorage, HI = MI.baf2CoreReady, [pI, vI] = (0, WI.useState)(null), KI = (null === pI || void 0 === pI ? void 0 : pI.at) === lI && pI.ready === HI ? pI.tier : cI ? lI + 1 : lI;
      let rI = "coreTierLocked";
      KI <= lI ? rI = "coreTierReached" : KI === lI + 1 && (rI = "coreTierNext");
      const dI = TI(`${Dl}${wI(KI).nameKey}`),
        jI = KI === lI + 1 ? cI : null,
        nI = zI(KI, {
          tier: rI,
          stage: Bl[rI],
          atomic: tl[rI]
        }),
        ZI = TI(`${Dl}${nI.key}`, {
          ...nI.params,
          name: dI
        }),
        LI = zI(lI, JI),
        CI = TI(`${Dl}${LI.key}`, {
          ...LI.params,
          name: TI(`${Dl}${AI.nameKey}`)
        });
      return (0, gT.jsx)(We.c, {
        close: sI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, gT.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              children: [(0, gT.jsx)("h2", {
                id: "baf2CoreTitle",
                children: TI(`${Dl}coreTitle`)
              }), void 0 !== MI.baf2CoreIslandName && (0, gT.jsx)("p", {
                className: "Baf2CoreIsland",
                children: MI.baf2CoreIslandName
              }), (0, gT.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, gT.jsx)("span", {
                  children: CI
                }), (0, gT.jsx)("span", {
                  className: OQ()({
                    Full: qI >= XI
                  }),
                  children: TI(`${Dl}coreMachineCount`, {
                    amount: String(qI),
                    total: String(XI)
                  })
                }), (0, gT.jsx)("span", {
                  className: OQ()({
                    Full: kI >= xI
                  }),
                  children: TI(`${Dl}coreBeltCount`, {
                    amount: String(kI),
                    total: String(xI)
                  })
                }), void 0 !== SI && (0, gT.jsx)("span", {
                  className: OQ()({
                    Full: SI[0] >= SI[1]
                  }),
                  children: TI(`${Dl}coreStorageCount`, {
                    amount: String(SI[0]),
                    total: String(SI[1])
                  })
                })]
              })]
            }), (0, gT.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [MI.baf2CoreIslands && (0, gT.jsx)(Qe.g, {
                className: "Baf2CoreIslandsButton",
                disabled: eI,
                onClick: () => {
                  gI(!0), QI()
                },
                children: TI(`${Dl}islandsOpenButton`)
              }), (0, gT.jsx)(Qe.o, {
                onClick: sI
              })]
            })]
          }), (0, gT.jsx)(Al, {
            tier: lI,
            shown: KI,
            qz: II => {
              vI({
                tier: II,
                at: lI,
                ready: HI
              })
            }
          }), (0, gT.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [ZI, KI > lI + 1 && (0, gT.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Vl(TI, KI)
            })]
          }), 6 === KI && KI > lI && (0, gT.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: TI(`${Dl}coreStagesNote`)
          }), 11 === KI && KI > lI && (0, gT.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: TI(`${Dl}coreAtomicNote`)
          }), jI && (0, gT.jsx)(il, {
            message: MI,
            itemNames: OI,
            next: jI
          }), !jI && (0, gT.jsx)(ml, {
            message: MI,
            itemNames: OI,
            shown: KI
          })]
        })
      })
    }
    const Yl = {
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
    const Ul = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: GQ,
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

    function Gl(II) {
      return II.baf2DropCometOreOnly ? "dropCometOre" : II.baf2DropCometIsotope ? "seed" === II.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function ul(II) {
      let {
        message: RI,
        quests: sI,
        close: QI,
        leave: TI
      } = II;
      const eI = Xe(),
        {
          t: gI
        } = (0, zQ.H)(),
        MI = (0, jO.i)(SQ, sI.get()),
        OI = function(II) {
          var RI;
          if (!jI(II.tutorial)) return null;
          const sI = II.rows.find((II => II.current)),
            WI = sI ? Yl[sI.key] : void 0;
          return null !== (RI = null !== WI && void 0 !== WI ? WI : II.side ? Yl[II.side.row.key] : void 0) && void 0 !== RI ? RI : null
        }(MI),
        lI = null === MI.tier || aQ(MI.tier),
        AI = lI ? Ul : Ul.filter((II => {
          let {
            item: RI
          } = II;
          return RI !== GQ
        })),
        [cI, zI] = (0, WI.useState)(null),
        JI = null !== cI && void 0 !== cI ? cI : !RI.baf2DropFoundSalvage && lI,
        qI = RI.baf2DropRuinDistance,
        XI = RI.baf2DropComet,
        wI = RI.baf2DropOldWorks,
        EI = RI.baf2DropGrove,
        kI = function(II) {
          return 2 + Number(void 0 !== II.baf2DropComet) + Number(!!II.baf2DropOwedComet || void 0 !== II.baf2DropOwedWaitMinutes) + Number(void 0 !== II.baf2DropDigDistance) + Number(void 0 !== II.baf2DropOldWorks) + Number(void 0 !== II.baf2DropGrove)
        }(RI),
        bI = II => {
          eI.send("baf2Drop", {
            baf2DropTo: II
          }), TI()
        };
      let xI = gI("buildAFactory2Game:dropRuinNone");
      if (null !== qI) {
        let II = RI.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        RI.baf2DropRuinOldWorks && (II = "dropRuinOldWorks");
        const sI = void 0 === RI.baf2DropRuinCluster ? gI("buildAFactory2Game:dropRuinOpen") : gI("buildAFactory2Game:dropRuinCluster", {
          count: String(RI.baf2DropRuinCluster)
        });
        xI = `${gI(`buildAFactory2Game:${II}`,{distance:String(qI)})} ${sI}`
      }
      let SI = gI("buildAFactory2Game:dropBelowDescription");
      void 0 !== RI.baf2DropBelowLook && (SI = gI("buildAFactory2Game:dropBelowLook", {
        look: gI(RI.baf2DropBelowLook)
      }));
      const HI = "buildAFactory2Game:wildsRegion_survivorGrove" === RI.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        pI = TT(gI, 60 * function(II) {
          const [RI, sI] = (0, WI.useState)((() => Date.now())), [QI, TI] = (0, WI.useState)(RI);
          return (0, WI.useEffect)((() => {
            const II = Date.now();
            sI(II), TI(II)
          }), [II]), (0, WI.useEffect)((() => {
            const II = window.setInterval((() => {
              TI(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(II)
            }
          }), []), Math.max(1, II.baf2DropRenewMinutes - Math.floor((QI - RI) / 6e4))
        }(RI)),
        vI = function(II, RI, sI) {
          return "ruin" === II && !sI || "owed" === II && !RI.baf2DropOwedComet ? null : II
        }(OI, RI, null !== qI),
        KI = function(II) {
          for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
          return OQ()("Baf2DropTile", ...sI, {
            Wanted: vI === II
          })
        };
      return (0, gT.jsx)(We.c, {
        close: QI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, gT.jsxs)("section", {
          className: OQ()("Baf2Panel Baf2DropMap", {
            Many: kI >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              children: [(0, gT.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: gI("buildAFactory2Game:dropMapTitle")
              }), (0, gT.jsx)("p", {
                children: gI("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, gT.jsx)(Qe.o, {
              onClick: QI
            })]
          }), (0, gT.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== XI && (0, gT.jsxs)(Qe.E, {
              className: KI("comet", "Baf2DropComet"),
              onClick: () => {
                bI("comet")
              },
              children: [(0, gT.jsx)("strong", {
                children: gI("buildAFactory2Game:dropComet")
              }), (0, gT.jsx)("span", {
                children: gI(`buildAFactory2Game:${Gl(RI)}`, {
                  distance: String(XI)
                })
              })]
            }), RI.baf2DropOwedComet && (0, gT.jsxs)(Qe.E, {
              className: KI("owed", "Baf2DropComet"),
              onClick: () => {
                bI("owed")
              },
              children: [(0, gT.jsx)("strong", {
                children: gI("buildAFactory2Game:dropOwedComet")
              }), (0, gT.jsx)("span", {
                children: RI.baf2DropOwedIsotope ? gI("buildAFactory2Game:dropOwedIsotopeDescription") : gI("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== RI.baf2DropOwedWaitMinutes && (0, gT.jsxs)(Qe.E, {
              className: KI("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, gT.jsx)("strong", {
                children: gI("buildAFactory2Game:dropOwedComet")
              }), (0, gT.jsx)("span", {
                children: gI("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(RI.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, gT.jsxs)(Qe.g, {
              className: KI("below"),
              onClick: () => {
                bI("below")
              },
              children: [(0, gT.jsx)("strong", {
                children: gI("buildAFactory2Game:dropBelow")
              }), (0, gT.jsx)("span", {
                children: SI
              })]
            }), void 0 !== RI.baf2DropDigDistance && (0, gT.jsxs)(Qe.w, {
              className: KI("dig"),
              onClick: () => {
                bI("dig")
              },
              children: [(0, gT.jsx)("strong", {
                children: gI("buildAFactory2Game:dropDig")
              }), (0, gT.jsx)("span", {
                children: gI("buildAFactory2Game:dropDigDescription", {
                  distance: String(RI.baf2DropDigDistance),
                  y: QT(RI.baf2DropDigY)
                })
              })]
            }), void 0 !== EI && (0, gT.jsxs)(Qe.w, {
              className: KI("grove", "Baf2DropGrove"),
              onClick: () => {
                bI("grove")
              },
              children: [(0, gT.jsx)("strong", {
                children: gI("buildAFactory2Game:dropGrove")
              }), (0, gT.jsx)("span", {
                children: gI(`buildAFactory2Game:${HI}`, {
                  distance: String(EI)
                })
              })]
            }), (0, gT.jsxs)(Qe.s, {
              className: KI("ruin"),
              disabled: null === qI,
              onClick: () => {
                bI("ruin")
              },
              children: [(0, gT.jsx)("strong", {
                children: gI("buildAFactory2Game:dropRuin")
              }), (0, gT.jsx)("span", {
                children: xI
              })]
            }), void 0 !== wI && (0, gT.jsxs)(Qe.R, {
              className: KI("works"),
              onClick: () => {
                bI("works")
              },
              children: [(0, gT.jsx)("strong", {
                children: gI("buildAFactory2Game:dropOldWorks")
              }), (0, gT.jsx)("span", {
                children: gI("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(wI)
                })
              })]
            })]
          }), (0, gT.jsx)("p", {
            className: "Baf2DropRenew",
            children: gI("buildAFactory2Game:dropRenew", {
              time: pI
            })
          }), (0, gT.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: JI,
            onToggle: II => {
              II.currentTarget.open !== JI && zI(II.currentTarget.open)
            },
            children: [(0, gT.jsx)("summary", {
              children: gI("buildAFactory2Game:dropSalvageWhat")
            }), (0, gT.jsx)("p", {
              children: gI("buildAFactory2Game:dropSalvageIntro")
            }), (0, gT.jsx)("ul", {
              children: AI.map((II => {
                let {
                  item: RI,
                  nameKey: sI,
                  useKey: WI,
                  params: QI
                } = II;
                return (0, gT.jsxs)("li", {
                  children: [(0, gT.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, gT.jsx)(qQ.d, {
                      itemName: RI,
                      amount: 0
                    })
                  }), (0, gT.jsxs)("span", {
                    children: [(0, gT.jsx)("strong", {
                      children: gI(sI)
                    }), ": ", gI(WI, QI)]
                  })]
                }, RI)
              }))
            })]
          })]
        })
      })
    }
    const Nl = "buildAFactory2Game:";

    function al(II, RI) {
      return II.sendIslandEdit(sR, {
        baf2CoopAction: "leave",
        baf2IslandId: RI.baf2IslandId
      })
    }

    function ol(II) {
      let {
        card: RI,
        canRename: sI,
        done: QI,
        t: TI
      } = II;
      const eI = Xe(),
        [gI, MI] = (0, WI.useState)(RI.baf2IslandName),
        OI = oM(gI),
        lI = "" === OI || PM(OI),
        AI = () => {
          !lI && sI && (OI !== RI.baf2IslandName ? QI(eI.sendIslandEdit(RR, {
            baf2IslandsAction: "rename",
            baf2IslandId: RI.baf2IslandId,
            baf2IslandName: OI
          })) : QI(null))
        },
        cI = () => {
          QI(null)
        };
      return (0, gT.jsxs)("div", {
        className: "Baf2IslandForm",
        ...EO(cI),
        children: [(0, gT.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [TI(`${Nl}islandsRenameLabel`), (0, gT.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: gI,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: kO,
            onChange: II => {
              MI(II.target.value)
            },
            ...wO(AI, cI)
          })]
        }), "" === OI && (0, gT.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: TI(`${Nl}islandsRenameEmpty`)
        }), PM(OI) && (0, gT.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: TI(`${Nl}islandsNameReserved`)
        }), (0, gT.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, gT.jsx)(Qe.w, {
            disabled: lI || !sI,
            onClick: AI,
            children: TI(`${Nl}islandsRenameSave`)
          }), (0, gT.jsx)(Qe.g, {
            onClick: cI,
            children: TI(`${Nl}islandsCancel`)
          })]
        })]
      })
    }

    function Pl(II) {
      let {
        card: RI,
        canDelete: sI,
        done: QI,
        t: TI
      } = II;
      const eI = Xe(),
        [gI, MI] = (0, WI.useState)(""),
        OI = function(II, RI) {
          return oM(II).toLowerCase() === oM(RI).toLowerCase()
        }(gI, RI.baf2IslandName),
        lI = () => {
          OI && sI && QI(eI.sendIslandEdit(RR, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: RI.baf2IslandId
          }))
        },
        AI = () => {
          QI(null)
        },
        cI = gO("name"),
        [zI, JI = ""] = TI(`${Nl}islandsDeleteConfirm`, {
          name: cI
        }).split(cI);
      return (0, gT.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...EO(AI),
        children: [(0, gT.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, gT.jsxs)("span", {
            children: [zI, (0, gT.jsx)("strong", {
              children: RI.baf2IslandName
            }), JI]
          }), (0, gT.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: gI,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: kO,
            onChange: II => {
              MI(II.target.value)
            },
            ...wO(lI, AI)
          })]
        }), zO(RI) && (0, gT.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: TI(`${Nl}islandsDeleteLeftBack`)
        }), (0, gT.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, gT.jsx)(Qe.R, {
            disabled: !OI || !sI,
            onClick: lI,
            children: TI(`${Nl}islandsDeleteForGood`)
          }), (0, gT.jsx)(Qe.g, {
            onClick: AI,
            children: TI(`${Nl}islandsCancel`)
          })]
        })]
      })
    }

    function yl(II) {
      let {
        members: RI,
        t: sI
      } = II;
      const WI = RI.length;
      return (0, gT.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, gT.jsxs)("span", {
          children: [1 === WI ? sI(`${Nl}islandsPlayersOne`) : sI(`${Nl}islandsPlayers`, {
            count: String(WI)
          }), " "]
        }), RI.map(((II, RI) => (0, gT.jsxs)("span", {
          className: OQ()("Baf2IslandMember", {
            Here: II.baf2MemberHere
          }),
          title: II.baf2MemberHere ? sI(`${Nl}islandsPlayerHere`) : void 0,
          children: [II.baf2MemberName, RI < WI - 1 ? ", " : ""]
        }, II.baf2MemberKey)))]
      })
    }

    function hl(II) {
      let {
        card: RI,
        answered: sI,
        nowMs: QI,
        t: TI
      } = II;
      const eI = Xe(),
        [gI, MI] = (0, WI.useState)(new Map),
        OI = zO(RI);
      if (!OI) return null;
      return (0, gT.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, gT.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: TI(`${Nl}islandsLeftTitle`)
        }), (0, gT.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: OI.left.map((II => {
            const WI = II.baf2LeftKey,
              lI = qO(gI.get(WI), sI, QI),
              AI = function(II) {
                return 1 === II ? [`${GM}islandsLeftItemsOne`] : [`${GM}islandsLeftItems`, {
                  count: String(II)
                }]
              }(II.baf2LeftItems);
            return (0, gT.jsx)("li", {
              className: OQ()("Baf2IslandPerson", {
                Pending: lI
              }),
              children: (0, gT.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, gT.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: II.baf2LeftName
                }), (0, gT.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: TI(AI[0], AI[1])
                }), OI.claim && (0, gT.jsx)(Qe.w, {
                  className: "Baf2IslandPersonButton",
                  disabled: lI,
                  onClick: () => {
                    (II => {
                      const sI = eI.sendIslandEdit(sR, {
                        baf2CoopAction: "claim",
                        baf2IslandId: RI.baf2IslandId,
                        baf2LeftKey: II
                      });
                      MI((RI => new Map(RI).set(II, {
                        atMs: Date.now(),
                        answer: sI
                      })))
                    })(WI)
                  },
                  children: TI(`${Nl}islandsClaim`)
                })]
              })
            }, WI)
          }))
        }), OI.goThere && (0, gT.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: TI(`${Nl}islandsClaimGoThere`)
        })]
      })
    }

    function IA(II) {
      let {
        card: RI,
        view: sI,
        blocked: QI,
        maxIslands: TI,
        answered: eI,
        nowMs: gI,
        done: MI,
        openSocial: OI,
        t: lI
      } = II;
      const AI = Xe(),
        [cI, zI] = (0, WI.useState)(new Map),
        [JI, qI] = (0, WI.useState)(new Map),
        [XI, wI] = (0, WI.useState)(null),
        EI = (0, WI.useRef)(null);
      HO(EI);
      const kI = RI.baf2IslandId,
        bI = RI.baf2IslandCoop,
        xI = null !== bI && void 0 !== bI && bI.baf2CoopMembers.some((II => II.baf2MemberKey === XI)) ? XI : null,
        SI = function(II, RI) {
          const sI = II.baf2IslandCoop;
          return sI && JO(sI) || null !== RI ? void 0 : II.baf2IslandInvitable
        }(RI, QI),
        HI = function(II, RI) {
          const sI = II.baf2IslandCoop;
          return sI && JO(sI) ? {
            key: `${GM}islandsCoopFull`,
            params: {
              max: String(sI.baf2CoopMax)
            }
          } : void 0 !== II.baf2IslandInvitable && null === RI || sI && !sI.baf2CoopManageHere ? null : "degraded" === RI || "stuck" === RI ? {
            key: `${GM}islandsInviteNotLoaded`
          } : null === RI || function(II) {
            return "notHome" === II || "wilds" === II || "visiting" === II
          }(RI) || RO(RI) ? {
            key: `${GM}islandsInviteGoThere`
          } : {
            key: `${GM}islandsInviteBusy`
          }
        }(RI, QI),
        pI = () => {
          var II;
          wI(null), null === (II = EI.current) || void 0 === II || II.focus()
        };
      return (0, gT.jsxs)("div", {
        ref: EI,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...EO(null === xI ? MI : pI),
        children: [bI && (0, gT.jsxs)(gT.Fragment, {
          children: [(0, gT.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: lI(`${Nl}islandsPlayersTitle`, {
              count: String(bI.baf2CoopMembers.length),
              max: String(bI.baf2CoopMax)
            })
          }), (0, gT.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: bI.baf2CoopMembers.map(((II, RI) => {
              const WI = II.baf2MemberKey,
                QI = qO(cI.get(WI), eI, gI);
              return (0, gT.jsxs)("li", {
                className: OQ()("Baf2IslandPerson", {
                  Pending: QI
                }),
                children: [(0, gT.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, gT.jsx)("span", {
                    className: OQ()("Baf2IslandPersonName", {
                      Here: II.baf2MemberHere
                    }),
                    children: II.baf2MemberName
                  }), II.baf2MemberHere && (0, gT.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: lI(`${Nl}islandsPlayerHere`)
                  }), 0 === RI && (0, gT.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: lI(`${Nl}islandsPlayerOwner`)
                  }), sI.remove && RI > 0 && !QI && xI !== WI && (0, gT.jsx)(Qe.S, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var II;
                      wI(WI), null === (II = EI.current) || void 0 === II || II.focus()
                    },
                    children: lI(`${Nl}islandsRemove`)
                  })]
                }), xI === WI && (0, gT.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, gT.jsx)("p", {
                    children: MO(lI, `${Nl}islandsRemoveConfirm`, {
                      player: II.baf2MemberName
                    })
                  }), (0, gT.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, gT.jsx)(Qe.R, {
                      onClick: () => {
                        (II => {
                          const RI = AI.sendIslandEdit(sR, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: kI,
                            baf2MemberKey: II.baf2MemberKey
                          });
                          zI((sI => new Map(sI).set(II.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: RI
                          }))), pI()
                        })(II)
                      },
                      children: lI(`${Nl}islandsRemoveYes`)
                    }), (0, gT.jsx)(Qe.g, {
                      onClick: pI,
                      children: lI(`${Nl}islandsCancel`)
                    })]
                  })]
                })]
              }, WI)
            }))
          })]
        }), (void 0 !== SI || null !== HI) && (0, gT.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: lI(`${Nl}islandsInviteTitle`)
        }), !bI && (void 0 !== SI || null !== HI) && (0, gT.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: lI(`${Nl}islandsInviteShareNote`)
        }), 0 === (null === SI || void 0 === SI ? void 0 : SI.length) && (0, gT.jsx)(RA, {
          openSocial: OI,
          t: lI
        }), void 0 !== SI && SI.length > 0 && (0, gT.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: SI.map((II => {
            const RI = !0 === II.baf2InvitableSent || qO(JI.get(II.baf2InvitableId), eI, gI);
            return (0, gT.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, gT.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, gT.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: II.baf2InvitableName
                }), II.baf2InvitableFull && !RI && (0, gT.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: lI(`${Nl}islandsInviteTheirFull`, {
                    max: String(TI)
                  })
                }), (RI || !II.baf2InvitableFull) && (0, gT.jsx)(Qe.w, {
                  className: "Baf2IslandPersonButton",
                  disabled: RI,
                  onClick: () => {
                    (II => {
                      const RI = AI.sendIslandEdit(sR, {
                        baf2CoopAction: "invite",
                        baf2IslandId: kI,
                        baf2InvitableId: II
                      });
                      qI((sI => new Map(sI).set(II, {
                        atMs: Date.now(),
                        answer: RI
                      })))
                    })(II.baf2InvitableId)
                  },
                  children: lI(RI ? `${Nl}islandsInvited` : `${Nl}islandsInvite`)
                })]
              })
            }, II.baf2InvitableId)
          }))
        }), HI && (0, gT.jsx)(KO, {
          note: HI,
          t: lI
        }), (0, gT.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, gT.jsx)(Qe.g, {
            onClick: MI,
            children: lI(`${Nl}islandsDone`)
          })
        })]
      })
    }

    function RA(II) {
      let {
        openSocial: RI,
        t: sI
      } = II;
      return (0, gT.jsxs)(gT.Fragment, {
        children: [(0, gT.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: sI(RI ? `${Nl}islandsInviteNobody` : `${Nl}islandsInviteNobodyGuest`)
        }), RI && (0, gT.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, gT.jsx)(Qe.g, {
            onClick: RI,
            children: sI("socialBar:social")
          })
        })]
      })
    }

    function sA(II) {
      let {
        className: RI,
        text: sI,
        ConfirmButton: QI,
        confirmLabel: TI,
        canConfirm: eI,
        send: gI,
        done: MI,
        t: OI
      } = II;
      const lI = (0, WI.useRef)(null);
      HO(lI);
      const AI = () => {
        MI(null)
      };
      return (0, gT.jsxs)("div", {
        ref: lI,
        tabIndex: -1,
        className: OQ()("Baf2IslandForm", RI),
        ...EO(AI),
        children: [(0, gT.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: sI
        }), (0, gT.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, gT.jsx)(QI, {
            disabled: !eI,
            onClick: () => {
              eI && MI(gI())
            },
            children: TI
          }), (0, gT.jsx)(Qe.g, {
            onClick: AI,
            children: OI(`${Nl}islandsCancel`)
          })]
        })]
      })
    }

    function WA(II) {
      return "hidden" !== II
    }

    function QA(II) {
      var RI, sI;
      let {
        card: QI,
        keepOwn: TI,
        blocked: eI,
        maxIslands: gI,
        serverNowMs: MI,
        nowMs: OI,
        actions: lI,
        full: AI,
        waits: cI,
        answered: zI,
        mode: JI,
        setMode: qI,
        pending: XI,
        onSent: wI,
        switchTo: EI,
        leave: kI,
        coopOn: bI,
        openSocial: xI,
        t: SI
      } = II;
      const HI = Xe(),
        pI = QI.baf2IslandActive,
        vI = pI ? null : function(II, RI) {
          if (II <= 0) return null;
          const sI = RI - II;
          if (sI < IT) return [`${GM}islandsPlayedJustNow`];
          if (sI < uM) return [`${GM}islandsPlayedMinutes`, {
            minutes: String(Math.floor(sI / IT))
          }];
          if (sI < NM) return [`${GM}islandsPlayedHours`, {
            hours: String(Math.floor(sI / uM))
          }];
          const WI = Math.floor(sI / NM);
          return 1 === WI ? [`${GM}islandsPlayedDay`] : [`${GM}islandsPlayedDays`, {
            days: String(WI)
          }]
        }(QI.baf2IslandLastPlayedMs, MI),
        KI = void 0 === (rI = QI.baf2IslandItems) ? null : 0 === rI ? [`${GM}islandsItemsNone`] : 1 === rI ? [`${GM}islandsItemsOne`] : [`${GM}islandsItems`, {
          count: String(rI)
        }];
      var rI;
      const dI = function(II) {
          return II ? 1 === II ? [`${GM}islandsWaitingOne`] : [`${GM}islandsWaiting`, {
            count: String(II)
          }] : null
        }(QI.baf2IslandWaiting),
        jI = QI.baf2IslandUnreadable,
        nI = QI.baf2IslandCoop,
        ZI = cO(QI, lI, TI, AI, bI, eI),
        LI = (0, WI.useRef)(null);
      bO(null !== JI, LI);
      const CI = () => {
          var II;
          qI(null), null === (II = LI.current) || void 0 === II || II.focus()
        },
        FI = (II, RI) => {
          CI(), null !== II && wI(II, RI)
        },
        iI = (II, RI) => SI(`${Nl}${II}`, {
          time: TT(SI, RI)
        });
      return (0, gT.jsxs)("li", {
        ref: LI,
        tabIndex: -1,
        className: OQ()("Baf2IslandCard", {
          Active: pI,
          Pending: XI,
          Shared: void 0 !== nI
        }),
        children: [(0, gT.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, gT.jsx)("strong", {
            className: "Baf2IslandName",
            children: QI.baf2IslandName
          }), pI && (0, gT.jsx)("span", {
            className: "Baf2IslandBadge",
            children: SI(`${Nl}islandsOnThis`)
          }), nI && (0, gT.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: SI(`${Nl}islandsShared`)
          })]
        }), "member" === (null === nI || void 0 === nI ? void 0 : nI.baf2CoopRole) && (0, gT.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: MO(SI, `${Nl}islandsSharedBy`, {
            owner: nI.baf2CoopOwner
          })
        }), void 0 !== jI && (0, gT.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: SI("newer" === jI ? `${Nl}islandsUnreadable` : `${Nl}islandsDamaged`)
        }), "corrupt" === jI && AI && (0, gT.jsx)("p", {
          className: "Baf2IslandStats",
          children: SI(`${Nl}islandsDamagedFull`)
        }), void 0 === jI && (0, gT.jsxs)(gT.Fragment, {
          children: [(0, gT.jsx)(vO, {
            tier: QI.baf2IslandTier,
            t: SI
          }), (0, gT.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, gT.jsx)("span", {
              children: 1 === QI.baf2IslandQuestsDone ? SI(`${Nl}islandsQuestsDoneOne`) : SI(`${Nl}islandsQuestsDone`, {
                count: String(QI.baf2IslandQuestsDone)
              })
            }), (0, gT.jsx)("span", {
              children: 1 === QI.baf2IslandMachines ? SI(`${Nl}islandsMachinesOne`) : SI(`${Nl}islandsMachines`, {
                count: String(QI.baf2IslandMachines)
              })
            }), KI && (0, gT.jsx)("span", {
              children: SI(KI[0], KI[1])
            }), dI && (0, gT.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: SI(dI[0], dI[1])
            }), vI && (0, gT.jsx)("span", {
              children: SI(vI[0], vI[1])
            })]
          })]
        }), nI && void 0 === nI.baf2CoopState && "people" !== JI && (0, gT.jsx)(yl, {
          members: nI.baf2CoopMembers,
          t: SI
        }), null === JI && (0, gT.jsx)(hl, {
          card: QI,
          answered: zI,
          nowMs: OI,
          t: SI
        }), ZI.note && (0, gT.jsx)(KO, {
          note: ZI.note,
          className: OQ()({
            Unreachable: void 0 !== (null === nI || void 0 === nI ? void 0 : nI.baf2CoopState)
          }),
          t: SI
        }), "rename" === JI && (0, gT.jsx)(ol, {
          card: QI,
          canRename: "enabled" === ZI.rename,
          done: FI,
          t: SI
        }), "delete" === JI && (0, gT.jsx)(Pl, {
          card: QI,
          canDelete: "enabled" === ZI.delete,
          done: II => {
            FI(II, nI ? "delete" : void 0)
          },
          t: SI
        }), "people" === JI && (0, gT.jsx)(IA, {
          card: QI,
          view: ZI,
          blocked: eI,
          maxIslands: gI,
          answered: zI,
          nowMs: OI,
          done: CI,
          openSocial: xI,
          t: SI
        }), "leave" === JI && (0, gT.jsx)(sA, {
          className: "Leave",
          text: MO(SI, `${Nl}islandsLeaveConfirm`, {
            island: QI.baf2IslandName,
            owner: null !== (RI = null === (sI = QI.baf2IslandCoop) || void 0 === sI ? void 0 : sI.baf2CoopOwner) && void 0 !== RI ? RI : ""
          }),
          ConfirmButton: Qe.R,
          confirmLabel: SI(`${Nl}islandsLeaveYes`),
          canConfirm: "enabled" === ZI.leave,
          send: () => al(HI, QI),
          done: II => {
            FI(II, "leave"), null !== II && pI && kI()
          },
          t: SI
        }), "unshare" === JI && (0, gT.jsx)(sA, {
          className: "Unshare",
          text: MO(SI, `${Nl}islandsStopSharingConfirm`, {
            island: QI.baf2IslandName
          }),
          ConfirmButton: Qe.w,
          confirmLabel: SI(`${Nl}islandsStopSharing`),
          canConfirm: "enabled" === ZI.unshare,
          send: () => HI.sendIslandEdit(sR, {
            baf2CoopAction: "unshare",
            baf2IslandId: QI.baf2IslandId
          }),
          done: II => {
            FI(II), null !== II && kI()
          },
          t: SI
        }), null === JI && !XI && (0, gT.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": QI.baf2IslandName,
          children: [WA(ZI.switch) && (0, gT.jsx)(Qe.w, {
            disabled: "enabled" !== ZI.switch,
            onClick: EI,
            children: "tryAgain" === ZI.switchLabel ? SI(`${Nl}islandsTryAgain`) : cI.switch > 0 ? iI("islandsSwitchIn", cI.switch) : SI(`${Nl}islandsSwitch`)
          }), WA(ZI.rename) && (0, gT.jsx)(Qe.g, {
            disabled: "enabled" !== ZI.rename,
            onClick: () => {
              qI("rename")
            },
            children: SI(`${Nl}islandsRename`)
          }), WA(ZI.people) && (0, gT.jsx)(Qe.g, {
            disabled: "enabled" !== ZI.people,
            onClick: () => {
              qI("people")
            },
            children: SI("players" === ZI.peopleLabel ? `${Nl}islandsPlayersButton` : `${Nl}islandsInviteButton`)
          }), WA(ZI.unshare) && (0, gT.jsx)(Qe.g, {
            disabled: "enabled" !== ZI.unshare,
            onClick: () => {
              qI("unshare")
            },
            children: SI(`${Nl}islandsStopSharing`)
          }), WA(ZI.dismiss) && (0, gT.jsx)(Qe.g, {
            disabled: "enabled" !== ZI.dismiss,
            onClick: () => {
              wI(al(HI, QI), "dismiss"), pI && kI()
            },
            children: SI(`${Nl}islandsDismiss`)
          }), WA(ZI.leave) && (0, gT.jsx)(Qe.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ZI.leave,
            onClick: () => {
              qI("leave")
            },
            children: pI && cI.switch > 0 ? iI("islandsLeaveIn", cI.switch) : SI(`${Nl}islandsLeave`)
          }), WA(ZI.delete) && (0, gT.jsx)(Qe.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ZI.delete,
            onClick: () => {
              qI("delete")
            },
            children: cI.change > 0 && ZI.deleteWaits ? iI("islandsDeleteIn", cI.change) : SI(`${Nl}islandsDelete`)
          })]
        })]
      })
    }
    const TA = "buildAFactory2Game:";

    function eA(II) {
      let {
        invite: RI,
        actions: sI,
        full: QI,
        maxIslands: TI,
        waitSeconds: eI,
        focus: gI,
        focused: MI,
        join: OI,
        decline: lI,
        t: AI
      } = II;
      const [cI, zI] = (0, WI.useState)(!1), JI = (0, WI.useRef)(null);
      bO(cI, JI), (0, WI.useEffect)((() => {
        var II;
        gI && (zI(!0), null === (II = JI.current) || void 0 === II || II.focus(), MI())
      }), [gI, MI]);
      const qI = function(II, RI, sI, WI, QI) {
          return sI ? {
            join: !1,
            note: {
              key: `${GM}islandsJoinTooMany`,
              params: {
                max: String(WI)
              }
            }
          } : II.baf2InvitePlayers >= QI ? {
            join: !1,
            note: {
              key: `${GM}islandsJoinFull`
            }
          } : {
            join: RI.switch,
            note: null
          }
        }(RI, sI, QI, TI, 10),
        XI = RI.baf2InviteIsland,
        wI = RI.baf2InvitePlayers,
        EI = () => {
          var II;
          zI(!1), null === (II = JI.current) || void 0 === II || II.focus()
        },
        kI = eI > 0 && null === qI.note ? AI(`${TA}islandsJoinIn`, {
          time: TT(AI, eI)
        }) : AI(`${TA}islandsJoin`);
      return (0, gT.jsxs)("li", {
        ref: JI,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...cI ? EO(EI) : {},
        children: [(0, gT.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, gT.jsx)("strong", {
            className: "Baf2IslandName",
            children: XI
          })
        }), (0, gT.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: MO(AI, `${TA}islandsInvitedBy`, {
            owner: RI.baf2InviteOwner
          })
        }), (0, gT.jsx)(vO, {
          tier: RI.baf2InviteTier,
          t: AI
        }), (0, gT.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, gT.jsx)("span", {
            children: 1 === wI ? AI(`${TA}islandsPlayersCountOne`) : AI(`${TA}islandsPlayersCount`, {
              count: String(wI)
            })
          })
        }), qI.note && (0, gT.jsx)(KO, {
          note: qI.note,
          t: AI
        }), cI && (0, gT.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: MO(AI, `${TA}islandsJoinConfirm`, {
            island: XI
          })
        }), !cI && (0, gT.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": XI,
          children: [(0, gT.jsx)(Qe.w, {
            disabled: !qI.join,
            onClick: () => {
              var II;
              zI(!0), null === (II = JI.current) || void 0 === II || II.focus()
            },
            children: kI
          }), (0, gT.jsx)(Qe.g, {
            onClick: lI,
            children: AI(`${TA}islandsDecline`)
          })]
        }), cI && (0, gT.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, gT.jsx)(Qe.w, {
            disabled: !qI.join,
            onClick: OI,
            children: AI(`${TA}islandsJoinYes`)
          }), (0, gT.jsx)(Qe.g, {
            onClick: EI,
            children: AI(`${TA}islandsCancel`)
          })]
        })]
      })
    }

    function gA(II) {
      let {
        invites: RI,
        actions: sI,
        full: WI,
        maxIslands: QI,
        waitSeconds: TI,
        focus: eI,
        focused: gI,
        leave: MI,
        declined: OI,
        t: lI
      } = II;
      const AI = Xe();
      return (0, gT.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, gT.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: lI(`${TA}islandsInvitesTitle`)
        }), (0, gT.jsx)("ul", {
          className: "Baf2IslandCards",
          children: RI.map((II => {
            const RI = II.baf2InviteId;
            return (0, gT.jsx)(eA, {
              invite: II,
              actions: sI,
              full: WI,
              maxIslands: QI,
              waitSeconds: TI,
              focus: eI === RI,
              focused: gI,
              join: () => {
                AI.send(sR, {
                  baf2CoopAction: "accept",
                  baf2InviteId: RI
                }), MI()
              },
              decline: () => {
                AI.send(sR, {
                  baf2CoopAction: "decline",
                  baf2InviteId: RI
                }), OI(RI)
              },
              t: lI
            }, RI)
          }))
        })]
      })
    }
    const MA = "buildAFactory2Game:";

    function OA(II) {
      let {
        cards: RI,
        activeName: sI,
        canStart: QI,
        waitSeconds: TI,
        leave: eI,
        t: gI
      } = II;
      const MI = Xe(),
        [OI, lI] = (0, WI.useState)(!1),
        [AI, cI] = (0, WI.useState)(""),
        zI = (0, WI.useRef)(null);
      bO(OI, zI), (0, WI.useEffect)((() => {
        var II;
        OI && (null === (II = zI.current) || void 0 === II || II.focus())
      }), [OI]);
      const JI = yM(RI),
        qI = oM(AI),
        XI = PM(qI),
        wI = () => {
          QI && !XI && (MI.send(RR, {
            baf2IslandsAction: "new",
            baf2IslandName: qI === JI ? "" : qI
          }), eI())
        },
        EI = () => {
          var II;
          lI(!1), null === (II = zI.current) || void 0 === II || II.focus()
        };
      return (0, gT.jsxs)("li", {
        ref: zI,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...OI ? EO(EI) : {},
        children: [(0, gT.jsx)("strong", {
          className: "Baf2IslandName",
          children: gI(`${MA}islandsNewTitle`)
        }), !OI && (0, gT.jsx)("p", {
          className: "Baf2IslandStats",
          children: gI(`${MA}islandsNewNote`)
        }), OI && (0, gT.jsxs)(gT.Fragment, {
          children: [(0, gT.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: MO(gI, `${MA}islandsNewConfirm`, {
              name: sI
            })
          }), (0, gT.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [gI(`${MA}islandsNewNameLabel`), (0, gT.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: AI,
              placeholder: JI,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: kO,
              onChange: II => {
                cI(II.target.value)
              },
              ...wO(wI, EI)
            })]
          }), XI && (0, gT.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: gI(`${MA}islandsNameReserved`)
          })]
        }), (0, gT.jsxs)("div", {
          className: OQ()("Baf2IslandButtons", {
            Stacked: OI
          }),
          children: [(0, gT.jsx)(Qe.w, {
            disabled: !QI || OI && XI,
            onClick: () => {
              if (!OI) return cI(JI), void lI(!0);
              wI()
            },
            children: TI > 0 ? gI(`${MA}islandsNewIn`, {
              time: TT(gI, TI)
            }) : gI(OI ? `${MA}islandsNewConfirmButton` : `${MA}islandsNew`)
          }), OI && (0, gT.jsx)(Qe.g, {
            onClick: EI,
            children: gI(`${MA}islandsCancel`)
          })]
        })]
      })
    }

    function lA(II) {
      var RI, sI;
      let {
        message: QI,
        arrivedAtMs: TI,
        close: eI,
        leave: gI,
        openSocial: MI
      } = II;
      const OI = Xe(),
        {
          t: lI
        } = (0, zQ.H)(),
        AI = pO(1e3),
        [cI, zI] = (0, WI.useState)(null),
        [JI, qI] = (0, WI.useState)(new Map),
        [XI, wI] = (0, WI.useState)(new Set),
        EI = QI.baf2IslandCards,
        kI = function(II, RI, sI, WI) {
          return (null !== II && void 0 !== II ? II : []).filter((II => RI + II.baf2InviteLeftMs > sI && !WI.has(II.baf2InviteId)))
        }(QI.baf2IslandsInvites, TI, AI, XI),
        bI = kI.map((II => II.baf2InviteId)).join(" "),
        xI = (0, WI.useRef)(null),
        SI = xO(xI);
      SO(), (0, WI.useEffect)((() => {
        var II, RI;
        null !== (II = xI.current) && void 0 !== II && II.contains(document.activeElement) || (null === (RI = xI.current) || void 0 === RI || RI.focus())
      }), [QI, bI]), (0, WI.useEffect)((() => {
        qI((II => function(II, RI, sI, WI) {
          const QI = new Map;
          for (const TI of RI) {
            const RI = II.get(TI.baf2IslandId);
            RI && (void 0 !== RI.untilGone || WI < RI.answer) && TO(RI, TI, sI) && QI.set(TI.baf2IslandId, RI)
          }
          return QI.size === II.size ? II : QI
        }(II, QI.baf2IslandCards, Date.now(), QI.baf2IslandsAnswered)))
      }), [QI]);
      const HI = aM(TI, QI.baf2IslandsWaitMs, AI),
        pI = QI.baf2IslandsBlocked,
        vI = sO(pI, HI),
        KI = function(II, RI) {
          const sI = sO(II, 0);
          return {
            switch: sI.switch ? RI : 0,
            change: sI.change ? RI : 0
          }
        }(pI, HI),
        rI = EI.length >= QI.baf2IslandsMax,
        dI = EI.length > 0,
        jI = function(II, RI, sI) {
          return II + Math.max(0, sI - RI)
        }(QI.baf2IslandsNowMs, TI, AI),
        nI = null !== (RI = null === (sI = EI.find((II => II.baf2IslandActive))) || void 0 === sI ? void 0 : sI.baf2IslandName) && void 0 !== RI ? RI : "",
        ZI = function(II) {
          const RI = II.filter(AO).length;
          return RI <= 1 && RI < II.length
        }(EI),
        LI = !0 === QI.baf2IslandsCoop,
        CI = function(II, RI) {
          const sI = II.find((II => II.baf2IslandActive)),
            WI = null === sI || void 0 === sI ? void 0 : sI.baf2IslandCoop;
          return sI && "member" === (null === WI || void 0 === WI ? void 0 : WI.baf2CoopRole) ? {
            key: `${GM}islandsKeepOwnMember`,
            names: {
              owner: WI.baf2CoopOwner,
              island: sI.baf2IslandName
            }
          } : {
            key: RI ? `${GM}islandsKeepOwn` : `${GM}islandsKeepOwnSolo`
          }
        }(EI, LI),
        [FI, iI] = (0, WI.useState)(null);
      (0, WI.useEffect)((() => {
        void 0 !== QI.baf2IslandsFocusInvite && iI(QI.baf2IslandsFocusInvite)
      }), [QI]);
      const mI = (0, WI.useCallback)((() => {
          iI(null)
        }), []),
        VI = cI ? EI.find((II => II.baf2IslandId === cI.id)) : void 0,
        DI = cI && VI && "hidden" !== cO(VI, vI, ZI, rI, LI, pI)[cI.mode] ? cI : null;
      return (0, gT.jsx)(We.c, {
        close: eI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, gT.jsxs)("section", {
          ref: xI,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: SI ? {
            marginTop: `${SI.marginTop}px`,
            maxHeight: `${SI.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              children: [(0, gT.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: lI(`${MA}islandsTitle`)
              }), dI && (0, gT.jsx)("p", {
                children: lI(`${MA}islandsSubtitle`, {
                  count: String(EI.length),
                  max: String(QI.baf2IslandsMax)
                })
              })]
            }), (0, gT.jsx)(Qe.o, {
              ariaLabel: lI(`${MA}islandsClose`),
              onClick: eI
            })]
          }), (0, gT.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== pI && (0, gT.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: MO(lI, hM(pI, IO(EI)), {
                island: nI
              })
            }), dI && kI.length > 0 && (0, gT.jsx)(gA, {
              invites: kI,
              actions: vI,
              full: rI,
              maxIslands: QI.baf2IslandsMax,
              waitSeconds: KI.switch,
              focus: FI,
              focused: mI,
              leave: gI,
              declined: II => {
                wI((RI => new Set(RI).add(II)))
              },
              t: lI
            }), dI && (0, gT.jsxs)(gT.Fragment, {
              children: [rI && (0, gT.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: lI(`${MA}islandsFull`, {
                  max: String(QI.baf2IslandsMax)
                })
              }), (0, gT.jsx)("p", {
                className: "Baf2IslandsNote",
                children: MO(lI, CI.key, CI.names)
              }), (0, gT.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [EI.map((II => {
                  const RI = II.baf2IslandId;
                  return (0, gT.jsx)(QA, {
                    card: II,
                    keepOwn: ZI,
                    coopOn: LI,
                    openSocial: MI,
                    blocked: pI,
                    maxIslands: QI.baf2IslandsMax,
                    serverNowMs: jI,
                    nowMs: AI,
                    actions: vI,
                    full: rI,
                    waits: KI,
                    answered: QI.baf2IslandsAnswered,
                    mode: (null === DI || void 0 === DI ? void 0 : DI.id) === RI ? DI.mode : null,
                    setMode: II => {
                      zI(null === II ? null : {
                        id: RI,
                        mode: II
                      })
                    },
                    pending: TO(JI.get(RI), II, AI),
                    onSent: (sI, WI) => {
                      qI((QI => {
                        const TI = {
                          atMs: Date.now(),
                          from: II.baf2IslandName,
                          answer: sI
                        };
                        return new Map(QI).set(RI, WI ? {
                          ...TI,
                          untilGone: WI
                        } : TI)
                      }))
                    },
                    leave: gI,
                    switchTo: () => {
                      OI.send(RR, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: RI
                      }), gI()
                    },
                    t: lI
                  }, RI)
                })), !rI && (0, gT.jsx)(OA, {
                  cards: EI,
                  activeName: nI,
                  canStart: vI.change,
                  waitSeconds: KI.change,
                  leave: gI,
                  t: lI
                })]
              })]
            })]
          })]
        })
      })
    }
    var AA = sI(4885);
    const cA = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Ys: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      zA = Object.keys(cA),
      JA = new Set([...Object.keys(VR), ...[...HR.Press.recipes, ...HR["Wire Mill"].recipes].map((II => II.output))]),
      qA = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      XA = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      wA = / Bar$|Alloy$/,
      EA = /Porkchop|Beef|Mutton|Venison|Steak/,
      kA = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const bA = (0, WI.memo)((function(II) {
      let {
        item: RI,
        name: sI,
        amount: WI,
        selected: QI,
        small: TI,
        onPick: eI
      } = II;
      return (0, gT.jsxs)("button", {
        type: "button",
        className: OQ()("Baf2TermTile", {
          On: QI,
          Small: TI
        }),
        "aria-label": `${sI}: ${WI}`,
        "aria-pressed": QI,
        onClick: () => {
          eI(RI)
        },
        children: [(0, gT.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, gT.jsx)(qQ.d, {
            itemName: RI,
            amount: 0
          })
        }), (0, gT.jsx)("span", {
          className: "Baf2TermCount",
          children: WT(WI, 1e4)
        }), !TI && (0, gT.jsx)("span", {
          className: "Baf2TermName",
          children: sI
        })]
      })
    }));

    function xA(II) {
      let {
        store: RI,
        close: sI,
        send: QI
      } = II;
      const {
        t: TI
      } = (0, zQ.H)(), {
        isTouchScreen: eI
      } = (0, eQ.n)(["isTouchScreen"]);
      ! function(II) {
        const [RI, sI] = (0, WI.useState)(II.version);
        (0, WI.useEffect)((() => (sI(II.version), II.subscribe((() => {
          sI(II.version)
        })))), [II])
      }(RI);
      const [gI, MI] = (0, WI.useState)("all"), [OI, lI] = (0, WI.useState)(!1), [AI, cI] = (0, WI.useState)(""), [zI, JI] = (0, WI.useState)(""), [qI, XI] = (0, WI.useState)(null), [wI, EI] = (0, WI.useState)(!1), [kI, bI, xI] = function() {
        const II = (0, WI.useRef)(null),
          [RI, sI] = (0, WI.useState)(!1),
          QI = () => {
            const RI = II.current;
            sI(null !== RI && RI.scrollLeft + RI.clientWidth < RI.scrollWidth - 1)
          };
        return (0, WI.useEffect)(QI), (0, WI.useEffect)((() => {
          const RI = II.current;
          if (!RI) return;
          const sI = new ResizeObserver(QI);
          return sI.observe(RI), () => {
            sI.disconnect()
          }
        }), []), [II, RI, QI]
      }(), SI = (0, WI.useMemo)((() => new Map), [TI]), HI = II => {
        let RI = SI.get(II);
        return void 0 === RI && (RI = function(II, RI) {
          const sI = /^(.+) \((.+)\)$/.exec(II);
          return sI ? RI(sI[2], sI[1]) : II
        }((0, tQ.i)(TI, II), ((II, RI) => TI("buildAFactory2Game:terminalTileKind", {
          kind: II,
          base: RI
        }))), SI.set(II, RI)), RI
      }, pI = RI.isReadOnly(), vI = wI && !pI, KI = RI.recent(), rI = RI.items(), dI = zI.trim().toLowerCase(), jI = vI ? RI.heldItems(qI) : ("recent" === gI ? KI : rI).filter((II => {
        const RI = HI(II);
        return ("all" === gI || "recent" === gI || function(II) {
          return oQ(II) ? "farm" : qA.test(II) ? "nuclear" : wA.test(II) ? "bars" : EA.test(II) ? "farm" : XA.test(II) ? "Ys" : JA.has(II) ? "parts" : kA.test(II) ? "farm" : "other"
        }(II) === gI) && ("" === dI || RI.toLowerCase().includes(dI)) && ("" === AI || RI.toUpperCase().startsWith(AI))
      })), nI = new Set(rI.map((II => HI(II).charAt(0).toUpperCase()))), ZI = II => vI ? RI.heldAmount(II) : RI.amount(II), LI = !vI && "recent" !== gI && KI.length > 0, CI = function(II, RI) {
        return null !== II && RI.includes(II) ? II : null
      }(qI, LI ? [...jI, ...KI] : jI), FI = null === CI ? 0 : RI.amount(CI), iI = null === CI ? 0 : ZI(CI), mI = (0, WI.useCallback)((II => {
        XI((RI => RI === II ? null : II))
      }), []), VI = II => iI > 0 || vI && null === CI && "fill" === II && jI.length > 0, DI = vI ? [
        ["one", TI("buildAFactory2Game:terminalStoreOne")],
        ["stack", TI("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", TI(null === CI ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", TI("buildAFactory2Game:terminalTakeOne")],
        ["stack", TI("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", TI("buildAFactory2Game:terminalFill")]
      ], BI = vI ? TI("buildAFactory2Game:terminalStoreEmpty") : "" !== AI ? TI("buildAFactory2Game:terminalEmptyLetter", {
        letter: AI
      }) : "" !== dI ? TI("buildAFactory2Game:terminalEmptySearch", {
        query: zI
      }) : TI("buildAFactory2Game:terminalEmpty");
      return (0, gT.jsx)(We.c, {
        close: sI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, gT.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              children: [(0, gT.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: TI(RI.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, gT.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, gT.jsx)("span", {
                  className: OQ()({
                    Off: vI
                  }),
                  children: TI("buildAFactory2Game:terminalSubtitle", {
                    count: String(RI.siloCount())
                  })
                }), !pI && (0, gT.jsx)("span", {
                  className: OQ()({
                    Off: !vI
                  }),
                  children: TI("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !pI && (0, gT.jsx)(AA.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: TI("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: TI("buildAFactory2Game:terminalModeStore")
              }],
              value: vI ? "store" : "take",
              onChange: II => {
                EI("store" === II), XI(null)
              },
              ariaLabel: TI("buildAFactory2Game:terminalModes")
            }), (0, gT.jsx)(Qe.o, {
              onClick: sI
            })]
          }), (0, gT.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, gT.jsxs)("div", {
              className: OQ()("Baf2TermTools", {
                Hidden: vI
              }),
              children: [(0, gT.jsx)("div", {
                ref: kI,
                className: OQ()("Baf2TermChips", {
                  MoreRight: bI
                }),
                onScroll: xI,
                children: OI ? (0, gT.jsxs)(gT.Fragment, {
                  children: [(0, gT.jsx)("button", {
                    type: "button",
                    "aria-label": TI("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      lI(!1), cI("")
                    },
                    children: "\u2190"
                  }), [...nI].sort().map((II => (0, gT.jsx)("button", {
                    type: "button",
                    className: OQ()({
                      On: AI === II
                    }),
                    onClick: () => {
                      cI(AI === II ? "" : II)
                    },
                    children: II
                  }, II)))]
                }) : (0, gT.jsxs)(gT.Fragment, {
                  children: [(0, gT.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      lI(!0)
                    },
                    children: TI("buildAFactory2Game:terminalLetters")
                  }), zA.map((II => (0, gT.jsx)("button", {
                    type: "button",
                    className: OQ()({
                      On: gI === II
                    }),
                    onClick: () => {
                      MI(II)
                    },
                    children: TI(cA[II])
                  }, II)))]
                })
              }), !eI && (0, gT.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: zI,
                placeholder: TI("buildAFactory2Game:terminalSearch"),
                "aria-label": TI("buildAFactory2Game:terminalSearch"),
                onChange: II => {
                  JI(II.target.value)
                },
                onKeyDown: II => {
                  II.stopPropagation()
                }
              }), (0, gT.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": TI("buildAFactory2Game:terminalResort"),
                title: TI("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  RI.resort()
                },
                children: "\u21c5"
              })]
            }), LI && (0, gT.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, gT.jsx)("span", {
                children: TI(cA.recent)
              }), KI.map((II => (0, gT.jsx)(bA, {
                item: II,
                name: HI(II),
                amount: RI.amount(II),
                selected: CI === II,
                small: !0,
                onPick: mI
              }, II)))]
            }), (0, gT.jsx)("div", {
              className: "Baf2TermTiles",
              children: jI.length > 0 ? jI.map((II => (0, gT.jsx)(bA, {
                item: II,
                name: HI(II),
                amount: ZI(II),
                selected: CI === II,
                onPick: mI
              }, II))) : (0, gT.jsx)("p", {
                className: "Baf2TermEmpty",
                children: BI
              })
            }), (0, gT.jsxs)("div", {
              className: OQ()("Baf2TermActions", {
                Hidden: vI && 0 === jI.length
              }),
              children: [(0, gT.jsx)("span", {
                className: "Baf2TermPicked",
                children: pI ? (0, gT.jsxs)(gT.Fragment, {
                  children: [null !== CI && FI > 0 ? HI(CI) : TI("buildAFactory2Game:terminalVisiting"), (0, gT.jsx)("small", {
                    children: TI("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== CI ? (0, gT.jsxs)(gT.Fragment, {
                  children: [HI(CI), (0, gT.jsx)("small", {
                    children: TI("buildAFactory2Game:terminalStored", {
                      amount: FI.toLocaleString()
                    })
                  })]
                }) : TI(vI ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !pI && DI.map((II => {
                let [sI, WI] = II;
                const TI = "fill" === sI ? Qe.s : Qe.g;
                return (0, gT.jsx)(TI, {
                  className: "Baf2TermTake",
                  disabled: !VI(sI),
                  onClick: () => {
                    (II => {
                      VI(II) && QI(null === CI ? RI.putAll() : vI ? RI.put(II, CI) : RI.take(II, CI))
                    })(sI)
                  },
                  children: WI
                }, sI)
              }))]
            })]
          })]
        })
      })
    }

    function SA(II) {
      let {
        kind: RI,
        icon: sI,
        label: WI,
        number: QI,
        preview: TI,
        note: eI,
        tone: gI = null,
        share: MI,
        onExplain: OI
      } = II;
      return (0, gT.jsxs)("button", {
        type: "button",
        className: OQ()("NxLane", RI, {
          Warn: "warn" === gI,
          Danger: "danger" === gI
        }),
        onClick: OI,
        children: [(0, gT.jsxs)("span", {
          className: "NxLaneHead",
          children: [sI, (0, gT.jsx)("span", {
            className: "NxLaneLabel",
            children: WI
          })]
        }), (0, gT.jsxs)("span", {
          className: "NxLaneNum",
          children: [QI, TI && (0, gT.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", TI]
          })]
        }), (0, gT.jsx)("span", {
          className: "NxLaneNote",
          children: eI
        }), void 0 !== MI && (0, gT.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, MI)) + "%"
          }
        })]
      })
    }

    function HA(II) {
      let {
        kind: RI,
        step: sI,
        short: WI,
        planned: QI
      } = II;
      return (0, gT.jsx)("i", {
        className: OQ()("NxPipe", RI, `Step${sI}`, {
          Short: WI,
          Planned: QI
        }),
        "aria-hidden": "true"
      })
    }

    function pA(II) {
      let {
        max: RI,
        bands: sI,
        ticks: WI,
        now: QI,
        settle: TI,
        settleTone: eI,
        onExplain: gI
      } = II;
      const MI = II => Math.max(0, Math.min(RI, II)) / RI * 100 + "%";
      let OI = 0;
      return (0, gT.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: gI,
        children: [(0, gT.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [sI.map((II => {
            const RI = {
              bottom: MI(OI),
              height: `calc(${MI(II.upTo)} - ${MI(OI)})`
            };
            return OI = II.upTo, (0, gT.jsx)("i", {
              className: OQ()("NxGaugeBand", II.kind),
              style: RI
            }, II.kind)
          })), null !== QI && (0, gT.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: MI(QI)
            }
          }), void 0 !== TI && null !== TI && (0, gT.jsx)("i", {
            className: OQ()("NxGaugeSettle", {
              Bad: "bad" === eI
            }),
            style: {
              bottom: MI(TI)
            }
          })]
        }), (0, gT.jsx)("span", {
          className: "NxGaugeTicks",
          children: WI.map((II => (0, gT.jsx)("small", {
            style: {
              bottom: MI(II)
            },
            children: II
          }, II)))
        })]
      })
    }

    function vA(II) {
      const [RI, sI] = (0, WI.useState)(null), [QI, TI] = (0, WI.useState)((() => {
        try {
          return null === window.localStorage.getItem(II)
        } catch {
          return !1
        }
      })), eI = (0, WI.useRef)(null);
      (0, WI.useEffect)((() => () => {
        null !== eI.current && clearTimeout(eI.current)
      }), []);
      const gI = (0, WI.useCallback)((RI => {
          sI(RI), TI(!1);
          try {
            window.localStorage.setItem(II, "1")
          } catch {}
          null !== eI.current && clearTimeout(eI.current), eI.current = setTimeout((() => {
            eI.current = null, sI(null)
          }), 5e3)
        }), [II]),
        MI = (0, WI.useCallback)(((RI, sI) => {
          const WI = `${II}:${RI}`;
          try {
            if (null !== window.localStorage.getItem(WI)) return;
            window.localStorage.setItem(WI, "1")
          } catch {
            return
          }
          gI(sI)
        }), [gI, II]);
      return {
        explained: RI,
        hinting: QI,
        explain: gI,
        explainOnce: MI
      }
    }

    function KA(II) {
      let {
        text: RI,
        tone: sI,
        explained: WI
      } = II;
      return (0, gT.jsxs)("p", {
        className: OQ()("NxStatus", null === WI ? sI : "Explain"),
        "aria-live": "polite",
        children: [null !== WI && (0, gT.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== WI && void 0 !== WI ? WI : RI]
      })
    }
    const rA = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function dA(II, RI) {
      const sI = Number(II[RI]);
      return 1 === sI || 2 === sI || 3 === sI ? sI : 0
    }

    function jA(II) {
      return !!hg("reactor", II.baf2RxNeed) || void 0 !== II.baf2RxLayout && II.baf2RxNeed.some((II => {
        let [RI, sI] = II;
        return sI > 0 && rA.includes(RI)
      }))
    }
    const nA = "buildAFactory2Game:";

    function ZA(II) {
      let {
        status: RI,
        store: sI,
        busy: WI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)();
      return function(II) {
        return 0 !== (II.baf2RxFlags & iI) && (!II.baf2RxFormed || void 0 !== II.baf2RxLayout)
      }(RI) ? (0, gT.jsx)(Qe.s, {
        disabled: !jA(RI) || WI,
        onClick: () => {
          sI.tap("fill", (() => {
            sI.send("fill")
          }))
        },
        children: QI(void 0 !== RI.baf2RxLayout ? `${nA}rxFillLayout` : `${nA}rxFill`)
      }) : null
    }

    function LA(II) {
      let {
        status: RI,
        store: sI,
        readOnly: QI,
        bare: TI = !1
      } = II;
      const {
        t: eI
      } = (0, zQ.H)(), gI = RI.baf2RxLayout, [MI, OI, lI] = RI.baf2RxDims, AI = (0, WI.useMemo)((() => {
        if (void 0 === gI) return 0;
        const II = Uint8Array.from(gI, ((II, RI) => dA(gI, RI)));
        return jg([MI - 2, OI - 2, lI - 2], II).max
      }), [gI, MI, OI, lI]);
      return void 0 === gI ? null : (0, gT.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!TI && (0, gT.jsx)("span", {
          className: "Baf2RxHint",
          children: eI(`${nA}rxLayoutLine`, {
            amount: eM(AI)
          })
        }), !QI && (0, gT.jsx)(Qe.g, {
          onClick: () => {
            sI.send("layout", 0)
          },
          children: eI(`${nA}rxLayoutHide`)
        })]
      })
    }
    const CA = "buildAFactory2Game:",
      FA = {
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

    function iA(II) {
      let {
        id: RI,
        title: sI,
        body: WI,
        bodyParams: QI,
        yes: TI,
        cancel: eI,
        confirm: gI
      } = II;
      const {
        t: MI
      } = (0, zQ.H)();
      return (0, gT.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": RI,
        children: [(0, gT.jsx)("h3", {
          id: RI,
          children: MI(sI)
        }), (0, gT.jsx)("p", {
          children: MI(WI, QI)
        }), (0, gT.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, gT.jsx)(Qe.k, {
            onClick: eI,
            children: MI(`${CA}rxCancel`)
          }), (0, gT.jsx)(Qe.R, {
            onClick: gI,
            children: MI(TI)
          })]
        })]
      })
    }

    function mA(II) {
      const [RI, sI] = (0, WI.useState)((() => II.get()));
      return (0, WI.useEffect)((() => (sI(II.get()), II.subscribe((() => {
        sI(II.get())
      })))), [II]), RI
    }

    function VA(II) {
      let {
        kind: RI,
        cap: sI,
        busy: QI = !1,
        whyNot: TI = null,
        apart: eI
      } = II;
      const {
        t: gI
      } = (0, zQ.H)(), [MI, OI] = (0, WI.useState)(!1), lI = null !== TI, AI = (0, WI.useRef)(null);
      if ((0, WI.useEffect)((() => {
          lI && OI(!1)
        }), [lI]), (0, WI.useLayoutEffect)((() => {
          var II;
          const RI = null === (II = AI.current) || void 0 === II ? void 0 : II.firstElementChild;
          lI ? null === RI || void 0 === RI || RI.setAttribute("aria-disabled", "true") : QI || null === RI || void 0 === RI || RI.removeAttribute("aria-disabled")
        })), !MI || lI) return (0, gT.jsx)("span", {
        ref: AI,
        className: "Baf2RxApartWrap",
        children: (0, gT.jsx)(Qe.k, {
          disabled: QI,
          className: OQ()({
            Baf2RxNotYet: lI
          }),
          onClick: () => {
            TI ? TI() : OI(!0)
          },
          children: gI(`${CA}rxApart`)
        })
      });
      const cI = "battery" === RI,
        zI = void 0 === sI ? `${CA}batApartConfirmBodyPlan` : `${CA}batApartConfirmBody`;
      return (0, gT.jsx)(iA, {
        id: `baf2ApartTitle_${RI}`,
        title: cI ? `${CA}batApartConfirmTitle` : `${CA}rxApartConfirmTitle`,
        body: cI ? zI : `${CA}rxApartConfirmBody`,
        bodyParams: void 0 === sI ? void 0 : {
          cap: sI
        },
        yes: `${CA}rxApart`,
        cancel: () => {
          OI(!1)
        },
        confirm: () => {
          OI(!1), eI()
        }
      })
    }

    function DA(II) {
      let {
        mood: RI,
        big: sI
      } = II;
      const WI = FA[RI],
        QI = [];
      return WI.rows.forEach(((II, RI) => {
        for (let sI = 0; sI < II.length; sI++) "." !== II[sI] && QI.push((0, gT.jsx)("rect", {
          x: sI + 1,
          y: RI + 1,
          width: 1,
          height: 1,
          fill: "w" === II[sI] ? "#8fd3ff" : WI.colour
        }, `${sI},${RI}`))
      })), (0, gT.jsxs)("svg", {
        className: OQ()("Baf2RxFace", {
          Big: sI,
          Alarm: "alarm" === RI
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, gT.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, gT.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), QI]
      })
    }

    function BA(II) {
      return sT(II, "+").replace("+", "")
    }

    function tA(II) {
      let {
        kind: RI,
        dims: sI,
        cap: WI,
        disabled: QI,
        compact: TI,
        resize: eI
      } = II;
      const {
        t: gI
      } = (0, zQ.H)(), {
        min: MI,
        max: OI
      } = ns(RI), lI = Math.min(WI, OI), AI = [`${CA}rxWide`, `${CA}rxTall`, `${CA}rxDeep`], cI = {
        w: String(sI[0]),
        h: String(sI[1]),
        d: String(sI[2]),
        blocks: String(TM(RI, sI))
      };
      return (0, gT.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, gT.jsx)("div", {
          className: "Baf2RxSteppers",
          children: sI.map(((II, RI) => {
            const TI = WI => {
                const QI = [sI[0], sI[1], sI[2]];
                QI[RI] = II + WI, eI(QI)
              },
              cI = II >= lI;
            return (0, gT.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, gT.jsx)("button", {
                type: "button",
                "aria-label": gI(`${CA}rxSmaller`),
                disabled: QI || II <= MI,
                onClick: () => {
                  TI(-1)
                },
                children: "\u2212"
              }), (0, gT.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [II, (0, gT.jsx)("small", {
                  children: gI(AI[RI])
                })]
              }), (0, gT.jsx)("button", {
                type: "button",
                "aria-label": gI(`${CA}rxBigger`),
                disabled: QI || cI,
                onClick: () => {
                  TI(1)
                },
                children: cI && WI < OI ? "\ud83d\udd12" : "+"
              })]
            }, AI[RI])
          }))
        }), !TI && (0, gT.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === RI ? gI(`${CA}rxSizeLine`, {
            ...cI,
            water: String(QM(sI))
          }) : gI(`${CA}batSizeLine`, cI)
        })]
      })
    }

    function fA(II) {
      let {
        on: RI,
        label: sI,
        disabled: WI,
        locked: QI,
        pending: TI,
        toggle: eI
      } = II;
      return (0, gT.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": RI,
        disabled: WI,
        "aria-disabled": QI || void 0,
        className: OQ()("Baf2RxSwitch", {
          On: RI,
          Locked: QI,
          Pending: TI
        }),
        onClick: eI,
        children: [(0, gT.jsx)("span", {
          className: "Baf2RxKnob"
        }), sI]
      })
    }
    const YA = "buildAFactory2Game:",
      UA = .95;

    function GA(II, RI) {
      return 0 !== (II.baf2RxFlags & RI)
    }

    function uA(II) {
      return "cryo" === II ? TR.q : TR.r
    }

    function NA(II) {
      var RI, sI, WI, QI, TI, eI, gI, MI, OI;
      return II.baf2RxCryo ? {
        Sz: "cryo",
        usePerS: null !== (QI = II.baf2RxCryoUse) && void 0 !== QI ? QI : 0,
        needPerS: null !== (TI = II.baf2RxCryoNeed) && void 0 !== TI ? TI : 0,
        inPerS: null !== (eI = II.baf2RxCryoIn) && void 0 !== eI ? eI : 0,
        stored: null !== (gI = II.baf2RxCryoStored) && void 0 !== gI ? gI : 0,
        makersShort: null !== (MI = II.baf2RxMixersShort) && void 0 !== MI ? MI : 0,
        waterBeside: null !== (OI = II.baf2RxWaterUse) && void 0 !== OI ? OI : 0,
        pct: II.baf2RxWater
      } : {
        Sz: "water",
        usePerS: null !== (RI = II.baf2RxWaterUse) && void 0 !== RI ? RI : 0,
        needPerS: null !== (sI = II.baf2RxWaterNeed) && void 0 !== sI ? sI : 0,
        inPerS: II.baf2RxWaterIn,
        stored: II.baf2RxWaterStored,
        makersShort: null !== (WI = II.baf2RxCondensersShort) && void 0 !== WI ? WI : 0,
        waterBeside: 0,
        pct: II.baf2RxWater
      }
    }

    function aA(II) {
      const RI = "running" === II.baf2RxState || "idle" === II.baf2RxState;
      return II.baf2RxFormed && II.baf2RxTarget !== II.baf2RxThrottle && RI ? oA(II, II.baf2RxTarget) : null
    }

    function oA(II, RI) {
      const [sI, WI, QI, , , , TI, , eI] = II.baf2RxStats, gI = GA(II, CI), MI = NA(II), OI = MI.pct / 100, {
        gen: lI,
        out: AI,
        load: cI
      } = function(II, RI, sI, WI) {
        const QI = sI ? Sg : 1,
          TI = Math.min(II.fuelHeat * QI * Math.max(0, Math.min(1, RI)), II.size * QI);
        return {
          gen: TI,
          out: TI,
          load: tg(TI, II.cooling, WI)
        }
      }({
        fuelHeat: sI,
        cooling: WI,
        size: QI
      }, RI / 100, gI, OI), zI = Yg(TI || dg(...II.baf2RxDims)), JI = II.baf2RxHeat, qI = Math.abs(cI - JI), XI = function(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TR.r;
        const TI = sI ? Sg : 1,
          eI = Math.min(II.fuelHeat * TI * RI / 100, II.size * TI),
          gI = eI,
          MI = II.fuelHeat * TI,
          OI = II.cooling * Bg(WI.pct / 100),
          lI = MI > 0 && OI < II.size * TI ? Math.floor(100 * OI / MI) : 100,
          AI = eI * QI - WI.inPerS;
        return {
          out: gI,
          hotAbove: lI >= 100 ? null : Math.max(0, lI),
          waterSecs: WI.pct >= 100 && AI > 1e-6 ? Math.max(0, WI.stored) / AI : null
        }
      }({
        fuelHeat: sI,
        cooling: WI,
        size: QI
      }, RI, gI, {
        pct: MI.pct,
        inPerS: MI.inPerS,
        stored: MI.stored
      }, uA(MI.Sz));
      return {
        pct: RI,
        out: AI,
        coolPerS: lI * uA(MI.Sz),
        pelletsPerMin: eI > 0 ? AI / eI * 60 : 0,
        settle: cI,
        settleS: qI > 2 ? zI * Math.log(qI / 2) : 0,
        overheatS: cI > 100 && JI < 100 ? zI * Math.log((cI - JI) / (cI - 100)) : null,
        hotAbove: XI.hotAbove,
        coolantSecs: XI.waterSecs
      }
    }

    function PA(II) {
      return II.baf2RxThrottle <= 0 && "running" !== II.baf2RxState ? 0 : oA(II, II.baf2RxTarget).pelletsPerMin / 60
    }

    function yA(II, RI) {
      if (II <= 0 || RI <= 0) return 0;
      const sI = II / RI;
      return sI < .25 ? 1 : sI < .5 ? 2 : sI < .8 ? 3 : 4
    }

    function hA(II, RI) {
      const sI = {};
      for (const [WI, QI] of Object.entries(RI.params)) sI[WI] = "time" === WI ? TT(II, QI) : "amount" === WI ? eM(QI) : String(Math.round(QI));
      return II(RI.key, sI)
    }

    function Ic(II, RI) {
      return {
        key: `${YA}${II}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: RI
      }
    }

    function Rc(II) {
      var RI;
      const sI = GA(II, CI),
        WI = "running" === II.baf2RxState,
        QI = Ng(II),
        TI = II.baf2RxHeat;
      var eI;
      if (WI && TI > bg) return {
        key: null !== (eI = QI.fix) && void 0 !== eI ? eI : `${YA}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const gI = WI ? oA(II, II.baf2RxTarget).coolantSecs : null,
        MI = "cryo" === NA(II).Sz;
      if (null !== gI && gI >= 1 && gI <= 30) return Ic(MI ? "rxWarnCryo" : "rxWarnWater", "bad");
      const OI = Kg(dg(...II.baf2RxDims)).waste,
        lI = WI ? IM(II, OI, PA(II)).fullInS : null;
      if (null !== lI && lI <= 120 && II.baf2RxWaste >= .5 * OI) return Ic("rxWarnWaste", "warn");
      if (null !== gI && gI >= 1) return Ic(MI ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: gI
      });
      const AI = "noWater" === II.baf2RxState && TI > bg;
      if (II.baf2RxDamage >= 1 && !AI) return Ic("rxDamagedHeals", "warn", {
        pct: II.baf2RxDamage
      });
      if (II.baf2RxCryoCut) return Ic("rxFix_cryoCut", "warn");
      const cI = NA(II);
      if ("noWater" === II.baf2RxState && "cryo" === cI.Sz) return Ic("noWater" === II.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const zI = QI.fix === `${YA}rxFix_scramCool` || "idle" === II.baf2RxState && II.baf2RxTarget <= 0;
      if (zI && II.baf2RxFuel <= 0) return Ic("rxFix_noFuel", "warn");
      if (zI && II.baf2RxWaterIn <= 0 && (null !== (RI = II.baf2RxCryoIn) && void 0 !== RI ? RI : 0) <= 0) return Ic("rxFix_noWater", "warn");
      const JI = QI.fix === `${YA}rxFix_scramCool` ? og(II) : null;
      if (null !== JI) return {
        key: JI.key,
        params: {
          amount: JI.amount
        },
        tone: "info"
      };
      if ("running" !== II.baf2RxState && "idle" !== II.baf2RxState && null !== QI.fix) return {
        key: QI.fix,
        params: {},
        tone: "scram" === II.baf2RxState ? "info" : AI ? "bad" : "warn"
      };
      var qI;
      if ("idle" === II.baf2RxState && II.baf2RxTarget <= 0) return {
        key: null !== (qI = QI.fix) && void 0 !== qI ? qI : `${YA}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const XI = II.baf2RxCryoStarved;
      if ("cryo" === cI.Sz && XI && cI.needPerS > 0 && cI.usePerS < UA * cI.needPerS) return Ic("noWater" === XI ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const wI = "cryo" === cI.Sz,
        EI = cI.needPerS > 0 && cI.usePerS < UA * cI.needPerS;
      if (wI ? EI || cI.makersShort > 0 && cI.pct < 100 : cI.pct < 100) {
        const RI = wI && EI ? Math.floor(100 * cI.usePerS / cI.needPerS) : Math.min(100, cI.pct);
        if (cI.makersShort > 0) {
          return Ic(`${wI?"rxCryoShortLine":"rxWaterShortLine"}${1===cI.makersShort?"One":""}${!wI&&II.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: RI,
            count: cI.makersShort
          })
        }
        return Ic(wI ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: RI
        })
      }
      const kI = function(II) {
        const [RI, sI, WI] = II.baf2RxStats, QI = NA(II), TI = fg({
          fuelHeat: RI,
          cooling: sI,
          size: WI
        }, "cryo" === QI.Sz ? TR.f : 1, !0);
        return Math.max(0, TI * uA(QI.Sz) - QI.inPerS)
      }(II);
      if (sI && kI > 0) return Ic("cryo" === cI.Sz ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(kI)
      });
      if (TI >= Vg) return Ic("rxHotLine", "warn");
      const bI = oA(II, II.baf2RxTarget);
      var xI;
      if (null !== bI.overheatS) return Ic("rxWillOverheat", "bad", {
        pct: II.baf2RxTarget,
        time: bI.overheatS,
        safe: null !== (xI = bI.hotAbove) && void 0 !== xI ? xI : 100
      });
      if (Math.abs(bI.settle - TI) >= 3) return Ic("rxSettling", "info", {
        pct: II.baf2RxTarget,
        heat: Math.round(bI.settle),
        time: bI.settleS
      });
      const SI = og(II);
      if (null !== SI) return {
        key: SI.key,
        params: {
          amount: SI.amount
        },
        tone: "info"
      };
      const HI = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== RI && ("running" !== RI || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === II.rods ? `${Ug}rxLimitNoRods` : `${Ug}rxLimit_${mg(II)}`
      }({
        rods: II.baf2RxStats[3],
        ...ag(II)
      }, II.baf2RxState, II.baf2RxOut >= UA * II.baf2RxMaxNow, !1);
      if (HI === `${YA}rxLimit_size`) {
        const [RI, , sI, WI] = II.baf2RxStats, QI = WI > 0 && RI > 0 ? Math.ceil(sI / (RI / WI) - 1e-9) : WI, TI = II.baf2RxDims.every((II => II >= ns("reactor").max));
        if (QI < WI) return Ic(TI ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: QI,
          have: WI
        });
        if (TI) return Ic("rxLimit_sizeMax", "info")
      }
      return null !== HI ? {
        key: HI,
        params: {},
        tone: "info"
      } : Ic("rxSteady", "ok", {
        pct: II.baf2RxTarget
      })
    }

    function sc(II) {
      var RI;
      if (II.melted) return Ic("rxMeltedBody", "bad");
      if (-1 === II.bad) return Ic("rxFix_noRoom", "warn");
      if (II.bad > 0) return Ic(1 === II.bad ? "rxBadOne" : "rxBad", "warn", {
        count: II.bad
      });
      if (II.left > 0) {
        const RI = 1 === II.left ? "One" : "";
        return Ic(II.canFill ? `rxPlanLeft${RI}` : `rxPlanLeftNoFill${RI}`, "info", {
          count: II.left
        })
      }
      if (0 === II.rods) return Ic("rxLimitNoRods", "warn");
      const sI = null !== (RI = II.idle) && void 0 !== RI ? RI : 0;
      return sI > 0 ? Ic(1 === sI ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: sI
      }) : Ic("rxPlanReady", "ok")
    }

    function Wc(II) {
      return Math.floor(Math.max(0, II[1] - 1) / 2)
    }

    function Qc(II) {
      if (II >= Zg && II < Lg) {
        const RI = II - Zg;
        return {
          key: 0 === RI ? `${YA}rxWhy_rodAlone` : 1 === RI ? `${YA}rxWhy_rodOne` : `${YA}rxWhy_rod`,
          params: {
            count: String(RI),
            heat: String(cg * (1 + zg * RI))
          }
        }
      }
      return II === Lg ? {
        key: `${YA}rxWhy_channel`,
        params: {
          amount: String(qg)
        }
      } : II === Cg ? {
        key: `${YA}rxWhy_deadChannel`,
        params: {}
      } : II === Fg ? {
        key: `${YA}rxWhy_graphite`,
        params: {}
      } : {
        key: `${YA}rxWhy_core`,
        params: {}
      }
    }
    const Tc = "buildAFactory2Game:";

    function ec(II, RI) {
      return 0 !== (II.baf2RxFlags & RI)
    }

    function gc(II) {
      let {
        status: RI,
        pending: sI,
        store: WI,
        explain: QI
      } = II;
      const {
        t: TI
      } = (0, zQ.H)(), eI = ec(RI, LI), gI = RI.baf2RxTarget, MI = RI.baf2RxThrottle, OI = function(II) {
        return {
          press: () => {
            II.throttlePress()
          },
          drag: RI => {
            II.throttleDrag(RI)
          },
          release: () => {
            II.throttleRelease()
          }
        }
      }(WI), lI = null === (AI = oA(RI, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, AI - 10),
        red: AI
      };
      var AI;
      return (0, gT.jsxs)("div", {
        className: OQ()("Baf2RxThrottle", {
          Off: eI
        }),
        onClick: () => {
          eI && QI(`${Tc}rxWhy_startFirst`)
        },
        children: [(0, gT.jsx)("span", {
          className: "HideNarrow",
          children: TI(`${Tc}rxThrottle`)
        }), (0, gT.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, gT.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: gI,
            disabled: eI,
            style: eI ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": TI(`${Tc}rxThrottle`),
            onPointerDown: () => {
              OI.press();
              const II = () => {
                window.removeEventListener("pointerup", II), window.removeEventListener("pointercancel", II), OI.release()
              };
              window.addEventListener("pointerup", II), window.addEventListener("pointercancel", II)
            },
            onKeyUp: OI.release,
            onChange: II => {
              OI.drag(Number(II.target.value))
            }
          }), (0, gT.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${lI.amber}%, #ffb020 ${lI.amber}% ${lI.red}%, #ff3b30 ${lI.red}%)`
            },
            "aria-hidden": "true"
          }), (0, gT.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${MI}% + ${8*(1-MI/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, gT.jsxs)("b", {
          children: [`${gI}%`, (0, gT.jsx)("i", {
            className: OQ()("Baf2RxPendingDot", {
              On: sI
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Mc(II) {
      let {
        status: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)(), WI = oA(RI, RI.baf2RxTarget), QI = NA(RI).Sz, TI = sI("cryo" === QI ? `${Tc}rxRateCryo` : `${Tc}rxRateWater`, {
        rate: BA(WI.coolPerS)
      }), eI = sI(`${Tc}rxChain`, {
        pct: String(RI.baf2RxTarget),
        out: eM(WI.out),
        heat: String(Math.round(WI.settle)),
        coolant: TI
      }), gI = null !== WI.coolantSecs ? WI.coolantSecs >= 1 ? sI("cryo" === QI ? `${Tc}rxThrottleCryoOut` : `${Tc}rxThrottleWaterOut`, {
        time: TT(sI, WI.coolantSecs)
      }) : sI("cryo" === QI ? `${Tc}rxThrottleCryoDry` : `${Tc}rxThrottleWaterDry`) : null;
      return (0, gT.jsxs)("p", {
        className: "Baf2RxChain",
        children: [eI, null !== gI ? (0, gT.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", gI]
        }) : (0, gT.jsxs)("span", {
          children: [" \xb7 ", sI(`${Tc}rxChainPellets`, {
            amount: gM(WI.pelletsPerMin)
          })]
        })]
      })
    }

    function Oc(II) {
      let {
        view: RI,
        store: sI,
        explain: QI,
        explainOnce: TI
      } = II;
      const {
        t: eI
      } = (0, zQ.H)(), {
        status: gI
      } = RI, [MI, OI] = (0, WI.useState)(!1), lI = ec(gI, LI), cI = ec(gI, CI), zI = !ec(gI, mI), JI = gI.baf2RxHeat > 100;
      return (0, gT.jsxs)(gT.Fragment, {
        children: [(0, gT.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, gT.jsx)(gc, {
            status: gI,
            pending: RI.throttlePending,
            store: sI,
            explain: QI
          }), (0, gT.jsx)(fA, {
            on: cI,
            label: cI ? eI(`${Tc}rxOdLeft`, {
              time: TT(eI, gI.baf2RxOdLeft)
            }) : eI(`${Tc}rxOverdrive`),
            locked: zI,
            pending: 0 !== (RI.pendingFlags & CI),
            toggle: () => {
              zI ? QI(`${Tc}rxOverdriveTier`, {
                amount: String(AI(13))
              }) : cI ? sI.setFlag(CI, !1) : RI.odConfirmed ? sI.setFlag(CI, !0) : OI(!0)
            }
          }), lI || RI.startGuard ? (0, gT.jsx)(Qe.w, {
            disabled: RI.busy.has("start") || RI.startGuard,
            onClick: () => {
              sI.tap("start", (() => {
                sI.setFlag(LI, !1)
              }))
            },
            children: eI(RI.startGuard ? `${Tc}rxStarting` : `${Tc}rxStart`)
          }) : (0, gT.jsx)("span", {
            className: OQ()("Baf2RxScram", {
              Pulse: JI
            }),
            children: (0, gT.jsx)(Qe.R, {
              onClick: () => {
                sI.shutDown()
              },
              children: eI(`${Tc}rxScram`)
            })
          })]
        }), (0, gT.jsx)(Mc, {
          status: gI
        }), MI && (0, gT.jsx)(iA, {
          id: "baf2RxOdTitle",
          title: `${Tc}rxOdConfirmTitle`,
          body: `${Tc}rxOdConfirmBody`,
          yes: `${Tc}rxOdConfirm`,
          cancel: () => {
            OI(!1)
          },
          confirm: () => {
            OI(!1), sI.tap("odConfirm", (() => {
              sI.confirmOverdrive(), sI.setFlag(CI, !0)
            })), TI(`${Tc}rxWhy_overdrive`)
          }
        })]
      })
    }

    function lc(II) {
      let {
        view: RI,
        store: sI,
        keepSize: WI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)(), {
        status: TI
      } = RI;
      return (0, gT.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, gT.jsx)(tA, {
          kind: "reactor",
          dims: RI.dims,
          cap: TI.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: II => {
            sI.resize(II)
          }
        }), WI ? (0, gT.jsx)(Qe.k, {
          onClick: WI,
          children: QI(`${Tc}rxKeepSize`)
        }) : (0, gT.jsxs)(gT.Fragment, {
          children: [(0, gT.jsx)(fA, {
            on: RI.guide,
            label: QI(`${Tc}rxGuide`),
            toggle: () => {
              sI.toggleGuide()
            }
          }), ec(TI, DI) && (0, gT.jsx)(fA, {
            on: RI.starter,
            label: QI(`${Tc}rxStarter`),
            toggle: () => {
              sI.toggleStarter()
            }
          }), (0, gT.jsx)(ZA, {
            status: TI,
            store: sI,
            busy: RI.busy.has("fill")
          })]
        })]
      })
    }

    function Ac(II) {
      let {
        need: RI,
        kind: sI = "reactor",
        explain: WI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)(), TI = RI.length <= 3, eI = RI.reduce(((II, RI) => {
        let [, sI] = RI;
        return II + sI
      }), 0);
      return (0, gT.jsxs)("div", {
        className: OQ()("Baf2RxParts", {
          Compact: !TI
        }),
        onClick: () => {
          WI("battery" === sI ? `${Tc}batWhy_store` : `${Tc}rxShellHint`)
        },
        children: [eI > 0 && (0, gT.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === eI ? QI(`${Tc}rxBlocksOne`) : QI(`${Tc}rxBlocks`, {
            blocks: String(eI)
          })
        }), 0 === RI.length ? (0, gT.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: QI("battery" === sI ? `${Tc}batPartsDone` : `${Tc}rxShellDone`)
        }) : yg(RI).map((II => {
          let [RI, sI, WI] = II;
          const eI = function(II) {
            const RI = WM[II];
            if (void 0 === RI) return null;
            const [sI, WI, QI] = RM[RI].colour.map((II => Math.round(255 * II)));
            return `rgb(${sI}, ${WI}, ${QI})`
          }(RI);
          return (0, gT.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, tQ.i)(QI, RI),
            children: [(0, gT.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === eI ? {
                visibility: "hidden"
              } : {
                background: eI
              },
              title: QI(`${Tc}rxShopGhost`)
            }), (0, gT.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, gT.jsx)(qQ.d, {
                itemName: RI,
                amount: 0
              })
            }), (0, gT.jsx)("span", {
              className: "Baf2RxChipName",
              children: TI ? `${sI} ${gI=(0,tQ.i)(QI,RI),gI.replace(/^(Reactor|Battery) (?=\S)/,"")}` : sI
            }), WI >= sI ? (0, gT.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, gT.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: TI ? QI(`${Tc}rxShopShort`, {
                count: String(sI - WI)
              }) : "\u2212" + (sI - WI)
            })]
          }, RI);
          var gI
        }))]
      })
    }
    const cc = "buildAFactory2Game:";

    function zc(II) {
      var RI, sI, QI, TI, eI, gI, MI;
      let {
        store: OI,
        close: lI
      } = II;
      const {
        t: AI
      } = (0, zQ.H)(), cI = Xe(), zI = mA(OI), {
        explained: JI,
        explain: qI
      } = vA("baf2RxExplained"), XI = (0, WI.useCallback)(((II, RI) => {
        qI(AI(II, RI))
      }), [qI, AI]), wI = null === zI || void 0 === zI ? void 0 : zI.status, EI = !0 === (null === wI || void 0 === wI ? void 0 : wI.baf2BatReadOnly), kI = II => {
        wI && cI.send(nI, ZI(wI.baf2BatAt, II))
      }, [bI, xI, SI] = null !== (RI = null === zI || void 0 === zI ? void 0 : zI.dims) && void 0 !== RI ? RI : [0, 0, 0], HI = eM(null !== (sI = null === zI || void 0 === zI ? void 0 : zI.capacity) && void 0 !== sI ? sI : 0), pI = !0 === (null === wI || void 0 === wI ? void 0 : wI.baf2BatFormed), vI = null !== (QI = null === wI || void 0 === wI ? void 0 : wI.baf2BatStored) && void 0 !== QI ? QI : 0, KI = Math.max(1, null !== (TI = null === wI || void 0 === wI ? void 0 : wI.baf2BatIslandCap) && void 0 !== TI ? TI : 1), rI = Math.min(100, 100 * vI / KI), dI = null === wI || void 0 === wI ? void 0 : wI.baf2BatNetPerS, jI = function(II, RI, sI) {
        return sI > 0 && RI >= sI ? "full" : void 0 !== II && II >= .05 ? "charging" : void 0 !== II && II <= -.05 && RI > 0 ? "draining" : "steady"
      }(dI, vI, null !== (eI = null === wI || void 0 === wI ? void 0 : wI.baf2BatIslandCap) && void 0 !== eI ? eI : 0), LI = null !== (gI = null === wI || void 0 === wI ? void 0 : wI.baf2BatMadePerS) && void 0 !== gI ? gI : 0, CI = null !== (MI = null === wI || void 0 === wI ? void 0 : wI.baf2BatUsedPerS) && void 0 !== MI ? MI : 0;
      let FI, iI = {},
        mI = "info";
      if (wI)
        if (pI) "charging" === jI ? (FI = `${cc}batLine_charging`, iI = {
          time: TT(AI, (KI - vI) / Math.max(.05, null !== dI && void 0 !== dI ? dI : 0))
        }, mI = "ok") : "draining" === jI ? (FI = `${cc}batLine_draining`, iI = {
          time: TT(AI, vI / Math.max(.05, -(null !== dI && void 0 !== dI ? dI : 0)))
        }, mI = "warn") : FI = "full" === jI ? `${cc}batLine_full` : vI <= 0 && CI > 0 ? `${cc}batLine_empty` : `${cc}batLine_steady`;
        else {
          var VI;
          const II = sc({
            left: wI.baf2BatNeed.reduce(((II, RI) => {
              let [, sI] = RI;
              return II + sI
            }), 0),
            bad: wI.baf2BatBad,
            rods: 1,
            canFill: !0 === wI.baf2BatCanFill,
            melted: !1
          });
          FI = II.key, iI = {
            count: String(null !== (VI = II.params.count) && void 0 !== VI ? VI : 0)
          }, mI = II.tone
        }
      else FI = `${cc}batLine_steady`;
      const DI = Math.max(LI, CI, 1);
      return (0, gT.jsx)(We.c, {
        close: lI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, gT.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, gT.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, gT.jsx)(qQ.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, gT.jsxs)("div", {
                children: [(0, gT.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: AI(`${cc}batTitle`)
                }), wI && (0, gT.jsxs)("p", {
                  className: OQ()("Baf2RxSubtitle", {
                    good: pI && "charging" === jI,
                    warn: pI && "draining" === jI
                  }),
                  children: [bI, "\xd7", xI, "\xd7", SI, " \xb7 ", AI(pI ? `${cc}batState_${jI}` : `${cc}rxSubPlanShort`)]
                })]
              })]
            }), (0, gT.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [wI && !EI && (0, gT.jsx)(VA, {
                kind: "battery",
                cap: pI ? HI : void 0,
                busy: null === zI || void 0 === zI ? void 0 : zI.busy.has("apart"),
                apart: () => {
                  OI.tap("apart", (() => {
                    kI("apart")
                  }))
                }
              }), (0, gT.jsx)(Qe.o, {
                onClick: lI
              })]
            })]
          }), zI && wI && (0, gT.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, gT.jsxs)("div", {
              className: OQ()("Baf2RxFlow Baf2BatFlow", {
                Plan: !pI
              }),
              children: [(0, gT.jsx)(SA, {
                kind: "Power",
                label: AI(`${cc}batMade`),
                number: pI ? `\u26a1 ${eM(LI)}/s` : "\u2014",
                note: AI(`${cc}batMadeNote`),
                share: pI ? LI / DI : void 0,
                onExplain: () => {
                  XI(`${cc}batWhy_made`)
                }
              }), (0, gT.jsx)(HA, {
                kind: "Power",
                step: pI ? yA(LI, DI) : 0,
                planned: !pI
              }), (0, gT.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  XI(`${cc}batWhy_store`)
                },
                children: [(0, gT.jsx)(pA, {
                  max: 100,
                  bands: [{
                    upTo: pI ? rI : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, gT.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, gT.jsx)("b", {
                    className: "Baf2BatStored",
                    children: pI ? AI(`${cc}batStoredOf`, {
                      amount: eM(vI),
                      cap: eM(wI.baf2BatIslandCap)
                    }) : AI(`${cc}batWillHold`, {
                      cap: HI
                    })
                  }), (0, gT.jsx)("span", {
                    children: AI(`${cc}batAdds`, {
                      cap: HI
                    })
                  }), pI && (0, gT.jsx)("small", {
                    children: AI(`${cc}batBreakNote`, {
                      cap: HI
                    })
                  })]
                })]
              }), (0, gT.jsx)(HA, {
                kind: "Power",
                step: pI ? yA(CI, DI) : 0,
                planned: !pI
              }), (0, gT.jsx)(SA, {
                kind: "Power",
                label: AI(`${cc}batUsed`),
                number: pI ? `\u26a1 ${eM(CI)}/s` : "\u2014",
                note: AI(`${cc}batUsedNote`),
                share: pI ? CI / DI : void 0,
                onExplain: () => {
                  XI(`${cc}batWhy_used`)
                }
              })]
            }), (0, gT.jsx)(KA, {
              text: AI(FI, iI),
              tone: mI,
              explained: JI
            }), EI ? (0, gT.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: AI(`${cc}rxNotYours`)
            }) : !pI && (0, gT.jsxs)(gT.Fragment, {
              children: [(0, gT.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, gT.jsx)(tA, {
                  kind: "battery",
                  dims: zI.dims,
                  cap: wI.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: II => {
                    OI.resize(II)
                  }
                }), (0, gT.jsx)(fA, {
                  on: zI.guide,
                  label: AI(`${cc}rxGuide`),
                  toggle: () => {
                    OI.toggleGuide()
                  }
                }), wI.baf2BatCanFill && (0, gT.jsx)(Qe.s, {
                  disabled: !hg("battery", wI.baf2BatNeed) || zI.busy.has("fill"),
                  onClick: () => {
                    OI.tap("fill", (() => {
                      kI("fill")
                    }))
                  },
                  children: AI(`${cc}rxFill`)
                })]
              }), (0, gT.jsx)(Ac, {
                need: wI.baf2BatNeed,
                kind: "battery",
                explain: XI
              })]
            })]
          })]
        })
      })
    }
    const Jc = "buildAFactory2Game:",
      qc = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Xc(II, RI) {
      return II === ng ? null : RI ? "#4a4440" : II < Lg ? qc[II - Zg] : II === Lg ? "#3fd0f0" : II === Cg ? "#2c3e4c" : "#55585e"
    }

    function wc(II) {
      let {
        inner: RI,
        looks: sI,
        layer: WI,
        setLayer: QI,
        glow: TI,
        melted: eI,
        explain: gI
      } = II;
      const {
        t: MI
      } = (0, zQ.H)(), [OI, lI, AI] = RI, cI = Math.max(0, Math.min(lI - 1, WI)), zI = [];
      for (let qI = 0; qI < AI; qI++)
        for (let II = 0; II < OI; II++) {
          var JI;
          const RI = null !== (JI = sI[(cI * AI + qI) * OI + II]) && void 0 !== JI ? JI : ng,
            WI = Xc(RI, eI),
            QI = RI >= Zg && RI < Lg;
          zI.push(null === WI ? (0, gT.jsx)("circle", {
            cx: II + .5,
            cy: qI + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${II},${qI}`) : (0, gT.jsx)("rect", {
            x: II + .06,
            y: qI + .06,
            width: .88,
            height: .88,
            fill: WI,
            opacity: QI && !eI ? .5 + .5 * TI : 1,
            onClick: II => {
              II.stopPropagation();
              const sI = Qc(RI);
              gI(sI.key, sI.params)
            }
          }, `${II},${qI}`))
        }
      return (0, gT.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, gT.jsx)("svg", {
          className: OQ()("Baf2RxMapGrid", {
            Melted: eI
          }),
          viewBox: `0 0 ${Math.max(1,OI)} ${Math.max(1,AI)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": MI(`${Jc}rxWhy_core`),
          onClick: () => {
            gI(`${Jc}rxWhy_core`, {})
          },
          children: zI
        }), lI > 1 && (0, gT.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, gT.jsx)("button", {
            type: "button",
            "aria-label": MI(`${Jc}rxLayerDown`),
            disabled: cI <= 0,
            onClick: () => {
              QI(cI - 1)
            },
            children: "\u25bc"
          }), (0, gT.jsxs)("span", {
            children: [(0, gT.jsx)("span", {
              className: "HideNarrow",
              children: MI(`${Jc}rxLayer`, {
                n: String(cI + 1),
                of: String(lI)
              })
            }), (0, gT.jsx)("span", {
              className: "ShowNarrow",
              children: MI(`${Jc}rxLayerShort`, {
                n: String(cI + 1),
                of: String(lI)
              })
            })]
          }), (0, gT.jsx)("button", {
            type: "button",
            "aria-label": MI(`${Jc}rxLayerUp`),
            disabled: cI >= lI - 1,
            onClick: () => {
              QI(cI + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Ec = "buildAFactory2Game:",
      kc = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: xg,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: ug,
        kind: "red"
      }],
      bc = [50, xg, 100];

    function xc(II) {
      let {
        stats: RI,
        t: sI,
        explain: WI
      } = II;
      const QI = mg(RI),
        TI = Math.max(1, RI.fuelHeat, RI.cooling, RI.size),
        eI = [
          ["fuel", `${Ec}rxBarRods`, RI.fuelHeat],
          ["cooling", `${Ec}rxBarCooling`, RI.cooling],
          ["size", `${Ec}rxBarSize`, RI.size]
        ];
      return (0, gT.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          WI(`${Ec}rxWhy_bars`)
        },
        children: [(0, gT.jsx)("span", {
          className: "Baf2RxMostLine",
          children: sI(`${Ec}rxMost`, {
            amount: eM(Math.min(RI.fuelHeat, RI.cooling, RI.size))
          })
        }), (0, gT.jsx)("span", {
          className: "Baf2RxMostBars",
          children: eI.map((II => {
            let [RI, WI, eI] = II;
            return (0, gT.jsxs)("span", {
              className: OQ()("Baf2RxMostBar", RI, {
                Low: RI === QI
              }),
              children: [(0, gT.jsx)("small", {
                children: sI(WI)
              }), (0, gT.jsx)("i", {
                children: (0, gT.jsx)("b", {
                  style: {
                    width: 100 * eI / TI + "%"
                  }
                })
              })]
            }, RI)
          }))
        })]
      })
    }

    function Sc(II) {
      var RI;
      let {
        view: sI,
        heat: QI,
        settle: TI,
        settleLine: eI,
        settleBad: gI,
        explain: MI
      } = II;
      const {
        t: OI
      } = (0, zQ.H)(), {
        status: lI
      } = sI, AI = lI.baf2RxAt.join(","), [cI, zI] = (0, WI.useState)((() => Wc(sI.inner)));
      (0, WI.useEffect)((() => {
        zI(Wc(sI.inner))
      }), [AI, sI.inner[1]]);
      const JI = null !== (RI = sI.plan) && void 0 !== RI ? RI : ag(lI),
        qI = sI.plan ? sI.plan.powerPerUnit : lI.baf2RxStats[8],
        XI = null === QI ? null : "alarm" === (wI = Gg(lI)) ? "red" : "hot" === wI ? "hot" : "warm" === wI ? "warm" : "cold";
      var wI;
      const EI = !lI.baf2RxFormed && function(II, RI) {
          return 0 !== (II.baf2RxFlags & RI)
        }(lI, FI),
        kI = lI.baf2RxDamage,
        bI = lI.baf2RxDamageTrend;
      return (0, gT.jsxs)("div", {
        className: OQ()("Baf2RxCore", null !== XI && void 0 !== XI ? XI : "plan"),
        children: [(0, gT.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, gT.jsx)(wc, {
            inner: sI.inner,
            looks: sI.looks,
            layer: cI,
            setLayer: zI,
            glow: lI.baf2RxFormed ? lI.baf2RxThrottle / 100 : 1,
            melted: EI,
            explain: MI
          }), (0, gT.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              MI(`${Ec}rxWhy_heat`)
            },
            children: [null !== QI ? (0, gT.jsxs)(gT.Fragment, {
              children: [(0, gT.jsx)("b", {
                children: OI(`${Ec}rxHeatPct`, {
                  pct: String(QI)
                })
              }), (0, gT.jsx)("span", {
                className: OQ()("Baf2RxBand", XI),
                children: OI(`${Ec}rxBand_${XI}`)
              })]
            }) : (0, gT.jsx)("b", {
              children: OI(`${Ec}rxHeat`)
            }), null !== eI && (0, gT.jsx)("span", {
              className: OQ()("Baf2RxSettle", {
                Bad: gI
              }),
              children: eI
            }), kI >= 1 && (0, gT.jsxs)("span", {
              className: OQ()("Baf2RxDamage", bI),
              children: [OI(`${Ec}rxDamageLine`, {
                pct: String(kI)
              }), " \xb7 ", OI(`${Ec}rxDamage_${bI}`), (0, gT.jsx)("i", {
                children: (0, gT.jsx)("b", {
                  style: {
                    width: `${Math.min(100,kI)}%`
                  }
                })
              })]
            })]
          }), (0, gT.jsx)(pA, {
            max: ug,
            bands: kc,
            ticks: bc,
            now: QI,
            settle: TI,
            settleTone: gI ? "bad" : null,
            onExplain: () => {
              MI(`${Ec}rxWhy_heat`)
            }
          })]
        }), (0, gT.jsx)(xc, {
          stats: JI,
          t: OI,
          explain: MI
        }), qI > 0 && (0, gT.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            MI(`${Ec}rxWhy_perPellet`)
          },
          children: OI(`${Ec}rxPerPellet`, {
            amount: eM(qI)
          })
        })]
      })
    }

    function Hc(II, RI) {
      var sI;
      if (!II.baf2RxStore) return {
        note: RI(`${Ec}rxUpTo`, {
          amount: eM(II.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [WI, QI] = II.baf2RxStore, TI = QI > 0 ? WI / QI : 0, eI = String(Math.floor(100 * TI)), gI = null !== (sI = II.baf2RxStoreNetPerS) && void 0 !== sI ? sI : 0, MI = function(II) {
        var RI, sI;
        const [WI, QI] = null !== (RI = II.baf2RxStore) && void 0 !== RI ? RI : [0, 0], TI = null !== (sI = II.baf2RxStoreNetPerS) && void 0 !== sI ? sI : 0;
        return QI > 0 && WI >= QI - 1 ? "running" === II.baf2RxState ? `${YA}rxStoreFull` : `${YA}rxStoreFullOnly` : TI > .05 ? `${YA}rxStoreLine` : TI < -.05 ? "running" === II.baf2RxState ? `${YA}rxStoreUsesMore` : `${YA}rxStoreDraining` : `${YA}rxStorePct`
      }(II);
      return {
        note: RI(MI, MI === `${Ec}rxStoreLine` ? {
          pct: eI,
          time: TT(RI, (QI - WI) / gI)
        } : {
          pct: eI
        }),
        share: TI
      }
    }

    function pc(II) {
      let {
        view: RI,
        explain: sI,
        preview: WI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)(), {
        status: TI
      } = RI, eI = Kg(dg(...RI.dims)), gI = PA(TI), MI = Math.min(Math.round(TI.baf2RxFuel), eI.fuel), OI = "running" === TI.baf2RxState, lI = OI ? yA(TI.baf2RxOut, TI.baf2RxMaxNow) : 0, AI = function(II, RI, sI) {
        const WI = NA(II),
          QI = "cryo" === WI.Sz,
          TI = sI ? sI.coolantSecs : WI.pct >= 100 && II.baf2RxOut >= 1 ? oA(II, II.baf2RxThrottle).coolantSecs : null;
        let eI, gI = !1;
        if (WI.pct < 100) {
          const sI = 1 === WI.makersShort,
            TI = !QI && II.baf2RxCryoOpen ? "OrCryo" : "";
          eI = WI.makersShort > 0 ? RI(QI ? `${Ec}rxCryoAddMixer${sI?"":"s"}` : `${Ec}rxWaterAddCondenser${sI?"":"s"}${TI}`, {
            count: String(WI.makersShort)
          }) : RI(`${Ec}rxWaterNeeds`, {
            rate: BA(WI.needPerS)
          })
        } else if (null !== TI) eI = RI(`${Ec}rxWaterRunsOut`, {
          time: TT(RI, TI)
        });
        else if (WI.waterBeside > 0) eI = RI(`${Ec}rxCryoPlusWater`, {
          rate: BA(WI.waterBeside)
        });
        else {
          const II = function(II) {
            return II.inPerS <= 0 ? "rxWaterNoSupply" : II.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(WI);
          gI = "rxWaterNoSupply" === II, eI = RI(`${Ec}${II}`, {
            amount: eM(WI.stored)
          })
        }
        return {
          kind: QI ? "Cryo" : "Water",
          label: RI(QI ? `${Ec}rxCryo` : `${Ec}rxWater`),
          number: `${BA(WI.usePerS)}/s`,
          preview: sI ? `${BA(sI.coolPerS)}/s` : null,
          note: eI,
          tone: "noWater" === II.baf2RxState ? "danger" : gI ? "warn" : (MI = WI.pct, OI = TI, MI < 100 ? "danger" : null === OI ? null : OI < 300 ? "danger" : "warn"),
          share: WI.pct / 100,
          why: QI ? `${Ec}rxWhy_cryo` : `${Ec}rxWhy_water`,
          short: WI.pct < 100
        };
        var MI, OI
      }(TI, QI, WI), cI = IM(TI, eI.waste, gI), zI = Hc(TI, QI), JI = oA(TI, TI.baf2RxTarget), qI = OI && Math.abs(JI.settle - TI.baf2RxHeat) >= 3, XI = WI ? WI.pelletsPerMin / 60 : null;
      return (0, gT.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, gT.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, gT.jsx)(SA, {
            kind: "Fuel",
            label: QI(`${Ec}rxFuel`),
            number: String(MI),
            preview: null !== XI && XI > 0 && TI.baf2RxFuel > 0 ? TT(QI, TI.baf2RxFuel / XI) : null,
            note: TI.baf2RxFuel <= 0 ? QI(`${Ec}rxFuelEmpty`) : gI > 0 ? QI(`${Ec}rxFuelLeft`, {
              time: TT(QI, TI.baf2RxFuel / gI)
            }) : QI(1 === MI ? `${Ec}rxFuelPellet` : `${Ec}rxFuelPellets`),
            tone: "noFuel" === TI.baf2RxState ? "danger" : TI.baf2RxFuel < 2 ? "warn" : null,
            share: TI.baf2RxFuel / eI.fuel,
            onExplain: () => {
              sI(`${Ec}rxWhy_fuel`)
            }
          }), (0, gT.jsx)(SA, {
            kind: AI.kind,
            label: AI.label,
            number: AI.number,
            preview: AI.preview,
            note: AI.note,
            tone: AI.tone,
            share: AI.share,
            onExplain: () => {
              sI(AI.why)
            }
          })]
        }), (0, gT.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, gT.jsx)(HA, {
            kind: "Fuel",
            step: lI,
            short: "noFuel" === TI.baf2RxState
          }), (0, gT.jsx)(HA, {
            kind: AI.kind,
            step: lI,
            short: AI.short || "noWater" === TI.baf2RxState
          })]
        }), (0, gT.jsx)(Sc, {
          view: RI,
          heat: TI.baf2RxHeat,
          settle: Math.min(ug, JI.settle),
          settleLine: qI ? QI(`${Ec}rxHeatSettles`, {
            pct: String(Math.round(JI.settle)),
            time: TT(QI, JI.settleS)
          }) : null,
          settleBad: JI.settle > 100,
          explain: sI
        }), (0, gT.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, gT.jsx)(HA, {
            kind: "Power",
            step: lI
          }), (0, gT.jsx)(HA, {
            kind: "Waste",
            step: OI && TI.baf2RxFuel - TI.baf2RxPu > 0 ? lI : 0,
            short: cI.full
          })]
        }), (0, gT.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, gT.jsx)(SA, {
            kind: "Power",
            label: QI(`${Ec}rxPowerOut`),
            number: `\u26a1 ${eM(TI.baf2RxOut)}/s`,
            preview: WI ? eM(WI.out) : null,
            note: zI.note,
            share: zI.share,
            onExplain: () => {
              sI(`${Ec}rxWhy_power`)
            }
          }), (0, gT.jsx)(SA, {
            kind: "Waste",
            label: QI(`${Ec}rxWaste`),
            number: `${Math.floor(TI.baf2RxWaste)}/${eI.waste}`,
            note: cI.full ? QI(`${Ec}rxWasteFull`) : null !== cI.fullInS ? QI(`${Ec}rxWasteFullIn`, {
              time: TT(QI, cI.fullInS)
            }) : QI(`${Ec}rxWasteSpent`),
            tone: "wasteFull" === TI.baf2RxState ? "danger" : cI.full ? "warn" : null,
            share: TI.baf2RxWaste / eI.waste,
            onExplain: () => {
              sI(`${Ec}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function vc(II) {
      let {
        view: RI,
        explain: sI
      } = II;
      const {
        t: WI
      } = (0, zQ.H)(), QI = RI.plan;
      if (!QI) return null;
      const TI = QI.fuelHeat <= 0 ? null : QI.cooling > 0 ? Math.min(ug, 100 * QI.fuelHeat / QI.cooling) : ug,
        eI = WI(`${Ec}rxPlanAtFull`);
      return (0, gT.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, gT.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, gT.jsx)(SA, {
            kind: "Fuel",
            label: WI(`${Ec}rxFuel`),
            number: WI(`${Ec}rxPlanPerMin`, {
              amount: gM(QI.pelletsPerMin)
            }),
            note: WI(`${Ec}rxPlanPellets`),
            onExplain: () => {
              sI(`${Ec}rxWhy_fuel`)
            }
          }), (0, gT.jsx)(SA, {
            kind: "Water",
            label: WI(`${Ec}rxWater`),
            number: `${BA(QI.waterPerS)}/s`,
            note: RI.status.baf2RxCryoOpen && QI.waterPerS > 0 ? WI(`${Ec}rxPlanOrCryo`, {
              rate: BA(fg(QI, TR.f) * TR.q)
            }) : eI,
            onExplain: () => {
              sI(`${Ec}rxWhy_water`)
            }
          })]
        }), (0, gT.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, gT.jsx)(HA, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, gT.jsx)(HA, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, gT.jsx)(Sc, {
          view: RI,
          heat: null,
          settle: TI,
          settleLine: null === TI ? null : WI(`${Ec}rxPlanHeat`, {
            pct: String(Math.round(TI))
          }),
          settleBad: null !== TI && TI > 100,
          explain: sI
        }), (0, gT.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, gT.jsx)(HA, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, gT.jsx)(HA, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, gT.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, gT.jsx)(SA, {
            kind: "Power",
            label: WI(`${Ec}rxPowerOut`),
            number: `\u26a1 ${eM(QI.max)}/s`,
            note: eI,
            onExplain: () => {
              sI(`${Ec}rxWhy_power`)
            }
          }), (0, gT.jsx)(SA, {
            kind: "Waste",
            label: WI(`${Ec}rxWaste`),
            number: WI(`${Ec}rxPlanPerMin`, {
              amount: gM(QI.pelletsPerMin)
            }),
            note: WI(`${Ec}rxWasteSpent`),
            onExplain: () => {
              sI(`${Ec}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Kc = "buildAFactory2Game:";

    function rc(II, RI) {
      return 0 !== (II.baf2RxFlags & RI)
    }

    function dc(II) {
      var RI, sI;
      let {
        store: QI,
        close: TI
      } = II;
      const {
        t: eI
      } = (0, zQ.H)(), gI = mA(QI), {
        explained: MI,
        hinting: OI,
        explain: lI,
        explainOnce: AI
      } = vA("baf2RxExplained"), cI = (0, WI.useCallback)(((II, RI) => {
        lI(eI(II, RI))
      }), [lI, eI]), zI = (0, WI.useCallback)(((II, RI) => {
        AI(II, eI(II, RI))
      }), [AI, eI]), [JI, qI] = (0, WI.useState)(!1), [XI, wI] = (0, WI.useState)(!1), EI = null === gI || void 0 === gI ? void 0 : gI.status, kI = null === EI || void 0 === EI ? void 0 : EI.baf2RxAt.join(","), bI = !0 === (null === EI || void 0 === EI ? void 0 : EI.baf2RxFormed);
      (0, WI.useEffect)((() => {
        wI(!1), qI(!1)
      }), [kI, bI]), (0, WI.useEffect)((() => () => {
        QI.closed()
      }), [QI]);
      const xI = void 0 !== EI && rc(EI, VI),
        SI = EI ? bI ? Gg(EI) : null !== gI && void 0 !== gI && gI.plan ? function(II, RI) {
          if (II <= 0) return "off";
          if (RI <= 0) return "alarm";
          const sI = 100 * II / RI;
          return sI < 50 ? "calm" : sI < Vg ? "warm" : sI <= 100 ? "hot" : "alarm"
        }(gI.plan.fuelHeat, gI.plan.cooling) : "off" : "off",
        HI = EI ? Ng(EI) : null,
        pI = gI ? bI ? Rc(gI.status) : function(II) {
          var RI, sI;
          const {
            status: WI
          } = II;
          return sc({
            left: WI.baf2RxNeed.reduce(((II, RI) => {
              let [, sI] = RI;
              return II + sI
            }), 0),
            bad: WI.baf2RxBad,
            rods: null !== (RI = null === (sI = II.plan) || void 0 === sI ? void 0 : sI.rods) && void 0 !== RI ? RI : 0,
            canFill: rc(WI, iI),
            melted: rc(WI, FI),
            idle: II.looks.reduce(((II, RI) => II + (RI === Cg ? 1 : 0)), 0)
          })
        }(gI) : null,
        vI = OI && null !== pI && ("ok" === pI.tone || "info" === pI.tone),
        KI = EI ? function(II) {
          const RI = 0 !== (II.baf2RxFlags & LI),
            sI = II.baf2RxHeat < Hg;
          return 0 !== (II.baf2RxFlags & FI) || sI && (RI || !II.baf2RxFormed) ? null : II.baf2RxFormed && !RI ? {
            key: `${Ug}rxApartScram`,
            params: {}
          } : {
            key: `${Ug}rxApartCooling`,
            params: {
              pct: String(Hg)
            }
          }
        }(EI) : null,
        [rI, dI, jI] = null !== (RI = null === gI || void 0 === gI ? void 0 : gI.dims) && void 0 !== RI ? RI : [0, 0, 0],
        nI = `${rI}\xd7${dI}\xd7${jI}`;
      return (0, gT.jsx)(We.c, {
        close: TI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, gT.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, gT.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gT.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, gT.jsx)(DA, {
                mood: SI
              }), (0, gT.jsxs)("div", {
                children: [(0, gT.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: eI(`${Kc}rxTitle`)
                }), gI && (0, gT.jsxs)("p", {
                  className: OQ()("Baf2RxSubtitle", bI && (null === HI || void 0 === HI ? void 0 : HI.tone)),
                  children: [bI && !xI ? (0, gT.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": eI(`${Kc}rxChangeSize`),
                    onClick: () => {
                      if (!EI) return;
                      const II = rc(EI, LI);
                      var RI;
                      (RI = {
                        scram: II,
                        heat: EI.baf2RxHeat
                      }).scram && RI.heat < Hg ? qI(!0) : cI(II ? `${Kc}rxResizeCooling` : `${Kc}rxResizeHot`, {
                        pct: String(Hg)
                      })
                    },
                    children: [nI, " \u270e"]
                  }) : nI, " \xb7 ", eI(bI ? null !== (sI = null === HI || void 0 === HI ? void 0 : HI.label) && void 0 !== sI ? sI : `${Kc}rxState_running` : `${Kc}rxSubPlanShort`)]
                })]
              })]
            }), (0, gT.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [gI && !xI && (0, gT.jsx)(VA, {
                kind: "reactor",
                busy: gI.busy.has("apart"),
                whyNot: KI ? () => {
                  cI(KI.key, KI.params)
                } : null,
                apart: () => {
                  QI.tap("apart", (() => {
                    QI.send("apart")
                  }))
                }
              }), (0, gT.jsx)(Qe.o, {
                onClick: TI
              })]
            })]
          }), gI && pI && (0, gT.jsxs)("div", {
            className: "Baf2RxBody",
            children: [bI ? (0, gT.jsx)(pc, {
              view: gI,
              explain: cI,
              preview: aA(gI.status)
            }) : (0, gT.jsx)(vc, {
              view: gI,
              explain: cI
            }), (0, gT.jsx)(KA, {
              text: vI ? `${hA(eI,pI)} ${eI(`${Kc}rxTapHint`)}` : hA(eI, pI),
              tone: pI.tone,
              explained: MI
            }), xI ? (0, gT.jsxs)(gT.Fragment, {
              children: [(0, gT.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: eI(`${Kc}rxNotYours`)
              }), (0, gT.jsx)(LA, {
                status: gI.status,
                store: QI,
                readOnly: !0
              })]
            }) : bI && !XI ? (0, gT.jsxs)(gT.Fragment, {
              children: [(0, gT.jsx)(Oc, {
                view: gI,
                store: QI,
                explain: cI,
                explainOnce: zI
              }), void 0 !== gI.status.baf2RxLayout && jA(gI.status) && (0, gT.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, gT.jsx)(LA, {
                  status: gI.status,
                  store: QI,
                  readOnly: !1,
                  bare: !0
                }), (0, gT.jsx)(ZA, {
                  status: gI.status,
                  store: QI,
                  busy: gI.busy.has("fill")
                })]
              })]
            }) : (0, gT.jsxs)(gT.Fragment, {
              children: [(0, gT.jsx)(lc, {
                view: gI,
                store: QI,
                keepSize: bI ? () => {
                  wI(!1)
                } : void 0
              }), Pg(gI.dims, gI.status.baf2RxDims) && (0, gT.jsx)(Ac, {
                need: gI.status.baf2RxNeed,
                explain: cI
              }), (0, gT.jsx)(LA, {
                status: gI.status,
                store: QI,
                readOnly: !1
              })]
            }), JI && (0, gT.jsx)(iA, {
              id: "baf2ResizeTitle",
              title: `${Kc}rxResizeConfirmTitle`,
              body: `${Kc}rxResizeConfirmBody`,
              yes: `${Kc}rxChangeSize`,
              cancel: () => {
                qI(!1)
              },
              confirm: () => {
                qI(!1), wI(!0)
              }
            })]
          })]
        })
      })
    }
    class jc {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(II) {
        this.view = II;
        for (const RI of this.listeners) RI()
      }
      get() {
        return this.view
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    }

    function nc(II) {
      let {
        requests: RI,
        store: sI,
        power: QI,
        water: TI,
        reactor: eI,
        battery: gI,
        collider: MI,
        terminal: OI,
        quests: lI,
        tutorial: AI,
        close: cI,
        leave: zI,
        askIslands: JI,
        showCore: qI,
        openSocial: XI
      } = II;
      const {
        userContext: wI
      } = (0, lg.b)(), EI = Og.featureFlags.useSocialFeatures && wI.isLoggedIn(), [kI, bI] = (0, WI.useState)((() => sI.get()));
      (0, WI.useEffect)((() => sI.subscribe((() => {
        bI(sI.get())
      }))), [sI]);
      const xI = "islands" === (null === kI || void 0 === kI ? void 0 : kI.kind) ? kI.backToCore : void 0;
      return (0, gT.jsxs)(Ge, {
        requests: RI,
        children: ["core" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(fl, {
          view: kI.core,
          close: cI,
          askIslands: JI
        }), "dropMap" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(ul, {
          message: kI.dropMap,
          quests: lI,
          close: cI,
          leave: zI
        }), "islands" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(lA, {
          message: kI.islands,
          arrivedAtMs: kI.arrivedAtMs,
          close: xI ? () => {
            qI(xI)
          } : cI,
          leave: zI,
          openSocial: EI ? XI : null
        }), "quests" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(gl, {
          store: lI,
          tutorial: AI,
          close: cI
        }), "transfer" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(dO, {
          message: kI.transfer,
          arrivedAtMs: kI.arrivedAtMs,
          close: cI,
          leave: zI
        }), "power" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(ce, {
          store: QI,
          close: cI
        }), "water" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(Ue, {
          store: TI,
          close: cI
        }), "reactor" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(dc, {
          store: eI,
          close: cI
        }), "battery" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(zc, {
          store: gI,
          close: cI
        }), "collider" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(UM, {
          store: MI,
          close: cI
        }), "terminal" === (null === kI || void 0 === kI ? void 0 : kI.kind) && (0, gT.jsx)(xA, {
          store: OI,
          close: cI,
          send: II => {
            RI.send(eR, II)
          }
        })]
      })
    }
    var Zc = sI(41687);

    function Lc(II, RI) {
      return II.distSq - RI.distSq
    }
    class Cc {
      constructor() {
        this.list = [], this.pool = []
      }
      add(II, RI, sI, WI) {
        let QI = this.pool[this.list.length];
        QI || (QI = {
          x: 0,
          y: 0,
          distSq: 0,
          element: RI,
          liftRem: sI,
          dot: WI
        }, this.pool.push(QI)), QI.x = II.x, QI.y = II.y, QI.distSq = II.distSq, QI.element = RI, QI.liftRem = sI, QI.dot = WI, this.list.push(QI)
      }
    }
    class Fc {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = II, this.sizes = new WeakMap, this.observer = new ResizeObserver((II => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const RI of II) {
            const II = RI.borderBoxSize[0];
            "dot" !== RI.target.dataset.crowded && 0 !== II.inlineSize && 0 !== II.blockSize && this.sizes.set(RI.target, {
              width: II.inlineSize,
              height: II.blockSize
            })
          }
        })), this.remPx = 16, this.gA = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.yE = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.yE)
      }
      observe(II) {
        this.observer.observe(II)
      }
      unobserve(II) {
        this.observer.unobserve(II)
      }
      run(II) {
        const RI = II.list;
        RI.sort(Lc);
        const sI = this.pxPerVw,
          WI = this.pxPerVh;
        this.gA.length = 0, this.hud && this.gA.push(...this.hud.boxes(performance.now()));
        for (const TI of RI) {
          var QI;
          const II = this.sizes.get(TI.element);
          let RI = "no";
          if (II && II.width > 0) {
            const QI = TI.x * sI,
              eI = TI.y * WI - TI.liftRem * this.remPx;
            this.fit(QI, eI, II.width, II.height) || (RI = TI.dot && this.fit(QI, eI, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (QI = TI.element.dataset.crowded) && void 0 !== QI ? QI : "no") !== RI && ("no" === RI ? delete TI.element.dataset.crowded : TI.element.dataset.crowded = RI), "hidden" !== RI && (0, Zc.c)(TI.element, TI.x, TI.y)
        }
        RI.length = 0
      }
      fit(II, RI, sI, WI) {
        const QI = II - sI / 2,
          TI = II + sI / 2,
          eI = RI - WI,
          gI = this.gA;
        for (let MI = 0; MI < gI.length; MI += 4)
          if (QI < gI[MI + 1] - 2 && TI > gI[MI] + 2 && eI < gI[MI + 3] - 2 && RI > gI[MI + 2] + 2) return !1;
        return gI.push(QI, TI, eI, RI), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.yE)
      }
    }
    const ic = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class mc {
      constructor() {
        this.cards = ic.map((II => document.getElementsByClassName(II))), this.watched = ic.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(II) {
        II - this.refreshedAt > 1e3 && (this.refreshedAt = II, this.stale = !0);
        for (let sI = 0; sI < this.cards.length; sI++) {
          var RI;
          const II = null !== (RI = this.cards[sI][0]) && void 0 !== RI ? RI : null;
          II !== this.watched[sI] && this.watch(sI, II)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let II = 0; II < this.watched.length; II++) this.watch(II, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const II = this.list;
        II.length = 0;
        for (const RI of this.watched) {
          if (!RI || RI.closest(".NoRoom")) continue;
          const sI = RI.getBoundingClientRect();
          let WI = sI.top,
            QI = sI.bottom;
          if (RI === this.watched[0] && this.hud) {
            const II = this.hud.getBoundingClientRect();
            WI = Math.max(WI, II.top), QI = Math.min(QI, II.bottom)
          }
          sI.width > 0 && QI > WI && II.push(sI.left, sI.right, WI, QI)
        }
      }
      watch(II, RI) {
        const sI = this.watched[II];
        var WI, QI;
        (sI && this.sizes.unobserve(sI), this.watched[II] = RI, this.stale = !0, RI && this.sizes.observe(RI), 0 === II) && (null === (WI = this.hud) || void 0 === WI || WI.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (QI = null === RI || void 0 === RI ? void 0 : RI.closest(".Baf2QuestHud")) && void 0 !== QI ? QI : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Vc = sI(41696);
    class Dc {
      constructor(II) {
        this.onElement = II, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(II) {
        const RI = [];
        for (let sI = 0; sI + 4 < II.length; sI += 5) {
          const WI = [II[sI], II[sI + 1], II[sI + 2]];
          RI.push({
            key: WI.join(","),
            pos: WI,
            status: uW[II[sI + 3]],
            kind: wR[II[sI + 4]]
          })
        }
        this.markers = RI, this.keys = new Set(RI.map((II => {
          let {
            key: RI
          } = II;
          return RI
        }))), this.notify()
      }
      covers(II) {
        return this.keys.has(II)
      }
      get() {
        return this.markers
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      bind(II) {
        let RI = this.refs.get(II);
        return RI || (RI = RI => {
          const sI = this.elements.get(II);
          var WI, QI;
          sI && (null === (WI = this.onElement) || void 0 === WI || WI.call(this, sI, !1));
          RI ? (this.elements.set(II, RI), null === (QI = this.onElement) || void 0 === QI || QI.call(this, RI, !0)) : (this.elements.delete(II), this.refs.delete(II))
        }, this.refs.set(II, RI)), RI
      }
      onAfterRender(II, RI, sI) {
        for (const WI of this.markers) {
          const QI = this.elements.get(WI.key);
          if (!QI) continue;
          const TI = (0, Vc.d)(QI, II, RI, WI.pos, 1.05, 24);
          TI && sI.add(TI, QI, .45, !0)
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }
    const Bc = {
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
    const tc = (0, WI.memo)((function(II) {
        let {
          status: RI,
          kind: sI,
          bindRef: WI
        } = II;
        const {
          t: QI
        } = (0, zQ.H)(), TI = function(II, RI) {
          var sI;
          if ("noFuel" === II) {
            var WI, QI;
            const II = null === (WI = HR[RI]) || void 0 === WI || null === (QI = WI.fuels) || void 0 === QI ? void 0 : QI.find((II => uR.includes(II)));
            return null !== II && void 0 !== II ? II : Bc.noFuel
          }
          return void 0 !== (null === (sI = HR[RI]) || void 0 === sI ? void 0 : sI.cryoMade) ? "noOutlet" === II ? "Fluid Pipe" : "noInput" === II ? "Biomass" : Bc[II] : Bc[II]
        }(RI, sI);
        return (0, gT.jsxs)("div", {
          className: OQ()("Baf2StallMarker", RI),
          ref: WI,
          hidden: !0,
          children: [TI && (0, gT.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, gT.jsx)(qQ.d, {
              itemName: TI,
              amount: 0
            })
          }), (0, gT.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === RI ? "?" : "!"
          }), (0, gT.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: QI(`buildAFactory2Game:stallTag_${RI}`)
          })]
        })
      })),
      fc = (0, WI.memo)((function(II) {
        let {
          controller: RI
        } = II;
        const [sI, QI] = (0, WI.useState)((() => RI.get()));
        return (0, WI.useEffect)((() => (QI(RI.get()), RI.subscribe((() => {
          QI(RI.get())
        })))), [RI]), (0, gT.jsx)("div", {
          className: "Baf2StallMarkers",
          children: sI.map((II => (0, gT.jsx)(tc, {
            status: II.status,
            kind: II.kind,
            bindRef: RI.bind(II.key)
          }, II.key)))
        })
      })),
      Yc = Ts.k + 150;
    class Uc {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(II, RI) {
        const sI = RI - II;
        null === this.offset || sI < this.offset ? this.offset = sI : this.offset = Math.min(sI, this.offset + .02 * (RI - this.sampledAt)), this.sampledAt = RI
      }
      toLocal(II) {
        var RI;
        return II + (null !== (RI = this.offset) && void 0 !== RI ? RI : 0) + Yc
      }
    }
    var Gc = sI(41702);
    const uc = 15 * Math.PI / 180,
      Nc = Math.SQRT2,
      ac = [4, 2];

    function oc(II, RI) {
      const sI = [1 / 0, 1 / 0, 1 / 0],
        WI = [-1 / 0, -1 / 0, -1 / 0];
      for (const MI of II)
        for (let II = 0; II < 3; II++) sI[II] = Math.min(sI[II], MI[II]), WI[II] = Math.max(WI[II], MI[II]);
      const QI = (sI[0] + WI[0]) / 2,
        TI = (sI[1] + WI[1]) / 2,
        eI = (sI[2] + WI[2]) / 2;
      let gI = 0;
      for (const MI of II) gI = Math.max(gI, Math.hypot(MI[0] - QI, MI[1] - TI, MI[2] - eI));
      return {
        x: QI,
        y: TI,
        z: eI,
        r: gI + RI
      }
    }

    function Pc(II, RI, sI) {
      const WI = RI.x - II.x,
        QI = RI.y - II.y,
        TI = RI.z - II.z,
        eI = Math.sqrt(WI * WI + QI * QI + TI * TI);
      if (eI <= RI.r + 8) return 1;
      const gI = RI.r / eI,
        MI = Math.sqrt(1 - gI * gI),
        OI = MI < -II.cosHalf,
        lI = (WI * II.dx + QI * II.dy + TI * II.dz) / eI;
      if (!OI && lI < II.cosHalf * MI - II.sinHalf * gI) return 0;
      const AI = sI * Nc * II.frameMs * II.pxPerBlock / (eI - RI.r);
      for (let cI = 0; cI < ac.length; cI++)
        if (AI * ac[cI] <= 1) return ac[cI];
      return 1
    }

    function yc(II, RI) {
      return {
        name: II,
        at: RI,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const hc = [0, 0, 0];

    function Iz(II, RI, sI) {
      let [, WI, QI, TI, eI, gI] = RI;
      const MI = Ts.f * (null !== eI && void 0 !== eI ? eI : 1),
        OI = [];
      for (let zI = 0; zI < WI.length; zI += 3) OI.push([WI[zI] + .5, WI[zI + 1] + .65, WI[zI + 2] + .5]);
      const lI = [];
      for (let zI = 0; zI < OI.length - 1; zI++) {
        const [II, RI] = [OI[zI], OI[zI + 1]];
        lI.push([(II[0] + RI[0]) / 2, (II[1] + RI[1]) / 2, (II[2] + RI[2]) / 2])
      }
      const AI = OI.slice(1, -1),
        cI = new Uint8Array(AI.length);
      for (const zI of null !== gI && void 0 !== gI ? gI : []) cI[zI >> 1] |= 1 & zI ? 2 : 1;
      return {
        island: II,
        length: AI.length,
        loop: TI,
        cellsPerMs: MI,
        edges: lI,
        TX: AI,
        bounds: oc([...lI, ...AI], .3),
        changed: !0,
        culled: !1,
        hide: cI,
        items: QI.map((II => {
          let [RI, WI] = II;
          return yc(RI, (0, Ts.z)(RI, WI, sI, MI).at)
        }))
      }
    }

    function Rz(II, RI) {
      const {
        items: sI
      } = II;
      if (0 === sI.length) return;
      const WI = II.length / II.cellsPerMs,
        QI = Math.floor((RI - sI[0].at) / WI) - 1;
      if (QI > 0)
        for (const TI of sI) TI.at += QI * WI
    }

    function sz(II, RI) {
      const sI = Math.min(Math.floor(RI), II.length - 1),
        WI = II.hide[sI];
      return 0 !== WI && 0 !== (WI & (RI - sI < .5 ? 1 : 2))
    }

    function Wz(II, RI) {
      const sI = Math.min(Math.floor(RI), II.length - 1),
        WI = RI - sI,
        QI = WI < .5,
        TI = QI ? II.edges[sI] : II.TX[sI],
        eI = QI ? II.TX[sI] : II.edges[sI + 1],
        gI = QI ? 2 * WI : 2 * WI - 1;
      hc[0] = TI[0] + (eI[0] - TI[0]) * gI, hc[1] = TI[1] + (eI[1] - TI[1]) * gI, hc[2] = TI[2] + (eI[2] - TI[2]) * gI
    }
    const Qz = Math.PI / 4;
    class Tz {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Uc, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.yE = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(II) {
        const RI = performance.now();
        this.clock.sample(II.baf2BeltLinesAt, RI), this.queue(II.baf2BeltLinesAt, II, 0, null, null, 0), this.applyDue(RI)
      }
      onMoves(II) {
        const RI = performance.now(),
          sI = II.baf2BeltMovesAt;
        this.clock.sample(sI, RI);
        for (const [WI, QI, TI, eI] of II.baf2BeltMoveList) null === QI ? this.queue(sI - TI, null, WI, null, null, null !== eI && void 0 !== eI ? eI : 0) : this.queue(sI - TI, null, WI, QI, null !== eI && void 0 !== eI ? eI : null, 0);
        this.applyDue(RI)
      }
      start(II) {
        this.pool = new Gc.b(II, {
          scale: .3,
          yaw: Qz
        }, 64), this.yE(), window.addEventListener("resize", this.yE)
      }
      onAfterRender(II) {
        const {
          pool: RI
        } = this;
        if (!RI) return;
        const sI = performance.now(),
          WI = sI - this.lastRenderAt;
        this.lastRenderAt = sI, WI < 100 && (this.frameMs += .1 * (WI - this.frameMs));
        const QI = sI + this.frameMs;
        this.applyDue(QI);
        const TI = II.cameraPosition,
          eI = RI.follow(TI);
        this.setView(II, TI);
        const gI = this.frame++;
        for (let MI = 0; MI < this.shown.length; MI++) {
          const II = this.shown[MI],
            sI = Pc(this.view, II.bounds, II.cellsPerMs),
            WI = II.culled && 0 !== sI;
          if (II.culled = 0 === sI, !eI && !II.changed && !WI && (0 === sI || (gI + MI) % sI !== 0)) continue;
          II.changed = !1, II.loop && (Rz(II, QI), (0, Ts.u)(II.items, II.length, QI, II.cellsPerMs));
          let TI = II.length;
          for (let gI = 0; gI < II.items.length; gI++) {
            const sI = II.items[gI],
              WI = (0, Ts.C)(sI.at, TI, QI, II.cellsPerMs);
            if (TI = WI - Ts.o, sz(II, WI)) {
              null === sI.kind || sI.hidden || (sI.kind.hide(sI.slot), sI.hidden = !0);
              continue
            }
            let MI = sI.kind;
            if (null === MI) {
              if (MI = RI.kindOf(sI.name), null === MI) continue;
              sI.kind = MI, sI.slot = MI.take(), sI.hidden = !0, sI.drawn = NaN
            } else if (WI === sI.drawn && !sI.hidden && !eI) continue;
            Wz(II, WI), MI.write(sI.slot, hc[0], hc[1], hc[2]), sI.hidden = !1, sI.drawn = WI
          }
        }
        RI.commit()
      }
      dispose() {
        var II;
        window.removeEventListener("resize", this.yE), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (II = this.pool) || void 0 === II || II.dispose(), this.pool = null
      }
      setView(II, RI) {
        const {
          cameraDir: sI,
          lastDir: WI
        } = this, QI = II.cameraDirection;
        for (let lI = 0; lI < 3; lI++) WI[lI] = sI[lI], sI[lI] = QI[lI];
        const TI = sI[0] * WI[0] + sI[1] * WI[1] + sI[2] * WI[2],
          eI = Number.isNaN(TI) ? 0 : Math.acos(Math.min(1, Math.max(-1, TI))),
          {
            width: gI,
            height: MI
          } = this,
          OI = II.tanHalfFovX;
        ! function(II, RI, sI, WI, QI, TI, eI) {
          let gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          II.x = RI[0], II.y = RI[1], II.z = RI[2], II.dx = sI[0], II.dy = sI[1], II.dz = sI[2];
          const MI = Math.min(Math.PI, Math.atan(Math.sqrt(WI * WI + QI * QI)) + uc + gI);
          II.cosHalf = Math.cos(MI), II.sinHalf = Math.sin(MI), II.pxPerBlock = TI / (2 * QI), II.frameMs = eI
        }(this.view, RI, sI, OI, OI * MI / gI, MI * window.devicePixelRatio, this.frameMs, eI)
      }
      queue(II, RI, sI, WI, QI, TI) {
        const eI = Math.max(this.clock.toLocal(II), this.lastPendingAt);
        this.lastPendingAt = eI, this.pending.push({
          at: eI,
          lines: RI,
          line: sI,
          name: WI,
          pos: QI,
          idx: TI
        })
      }
      applyDue(II) {
        const {
          pending: RI
        } = this;
        for (; this.pendingHead < RI.length && RI[this.pendingHead].at <= II;) {
          const II = RI[this.pendingHead++];
          if (II.lines) this.applyLines(II.lines, II.at), II.lines = null;
          else {
            const RI = this.lines.get(II.line);
            RI && this.applyMove(RI, II, II.at)
          }
        }
        this.pendingHead === RI.length ? (RI.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > RI.length && (RI.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(II, RI) {
        this.clearIsland(II.baf2BeltIsland);
        for (const sI of II.baf2BeltLineList) this.lines.set(sI[0], Iz(II.baf2BeltIsland, sI, RI));
        this.shown = [...this.lines.values()]
      }
      applyMove(II, RI, sI) {
        let {
          name: WI,
          pos: QI,
          idx: TI
        } = RI;
        II.changed = !0, II.loop && (Rz(II, sI), (0, Ts.u)(II.items, II.length, sI, II.cellsPerMs)), null !== WI && null !== QI ? (0, Ts.v)(II.items, II.length, yc(WI, sI), QI, sI, II.cellsPerMs) : null !== WI ? II.items.push(yc(WI, sI)) : II.items.length > TI && this.release((0, Ts.D)(II.items, II.length, sI, II.cellsPerMs, TI))
      }
      clearIsland(II) {
        for (const [RI, sI] of this.lines)
          if (sI.island === II) {
            for (const II of sI.items) this.release(II);
            this.lines.delete(RI)
          }
      }
      release(II) {
        null !== II.kind && (II.kind.release(II.slot), II.kind = null, II.slot = -1, II.hidden = !0, II.drawn = NaN)
      }
    }
    var ez = sI(39761),
      gz = sI(41712);

    function Mz(II) {
      let {
        depth: RI,
        store: sI,
        t: QI
      } = II;
      const TI = function(II) {
        const [RI, sI] = (0, WI.useState)(II.lastPlayerY());
        return (0, jO.g)(HQ, sI), (0, WI.useEffect)((() => {
          sI(II.lastPlayerY())
        }), [II]), RI
      }(sI);
      if (null === TI) return null;
      const [eI, gI] = RI, MI = TI > eI ? eI : null !== gI && TI < gI ? gI : null, OI = {
        y: QT(TI),
        target: null === MI ? "" : QT(MI)
      };
      return (0, gT.jsx)("span", {
        className: OQ()("Baf2QuestDepth", {
          Reached: null === MI
        }),
        children: QI(`${CO}${null===MI?"questDepthReached":"questDepth"}`, OI)
      })
    }

    function Oz(II) {
      let {
        also: RI,
        view: sI,
        t: WI
      } = II;
      return (0, gT.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, gT.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, gT.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, gT.jsx)("strong", {
            children: WI(`${CO}questAlsoDownHere`)
          }), (0, gT.jsx)("span", {
            className: "Baf2QuestChips",
            children: RI.map((II => {
              let [RI, QI, TI, eI] = II;
              return (0, gT.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": WI(`${CO}questAlsoItem`, {
                  item: iO(WI, sI.itemNames[RI], RI),
                  have: String(QI),
                  need: String(TI)
                }),
                children: [(0, gT.jsx)(DO, {
                  item: RI
                }), (0, gT.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${QI}/${TI}`
                }), null !== eI && (0, gT.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: WI(`${CO}questAlsoDepth`, {
                    y: QT(eI)
                  })
                })]
              }, RI)
            }))
          })]
        })]
      })
    }
    var lz = sI(5343);

    function Az(II) {
      let {
        expanded: RI,
        inventoryOpen: sI,
        children: QI
      } = II;
      const TI = (0, WI.useRef)(null);
      return (0, WI.useEffect)((() => {
        const II = TI.current,
          RI = null === II || void 0 === II ? void 0 : II.closest(".RightElements"),
          WI = null === II || void 0 === II ? void 0 : II.firstElementChild;
        if (!II || !RI || !WI) return;
        return (0, gz.d)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [RI, WI], (() => {
          const QI = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === QI.length) return;
          const TI = Math.max(...QI.map((II => II.getBoundingClientRect().bottom))),
            eI = RI.getBoundingClientRect(),
            gI = sI ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (gI) {
            const RI = parseFloat(getComputedStyle(WI).marginLeft) + parseFloat(getComputedStyle(WI).marginRight),
              sI = eI.right - gI.getBoundingClientRect().right - 8 - RI;
            II.style.setProperty("--baf2-quest-room", `${sI}px`), II.classList.toggle("NoRoom", sI < 150)
          } else II.style.removeProperty("--baf2-quest-room"), II.classList.remove("NoRoom");
          const MI = TI - eI.top + 8,
            OI = function(II, RI, sI) {
              const WI = RI.getBoundingClientRect(),
                QI = II.getBoundingClientRect(),
                TI = (0, lz.g)(QI.left, QI.right, WI.top + sI);
              if (null !== TI && TI < WI.bottom) return TI - WI.top;
              return WI.height - (parseFloat(getComputedStyle(RI).paddingBottom) || 0)
            }(II, RI, MI) - 8,
            lI = window.innerHeight / 2 - eI.top,
            {
              top: AI,
              maxHeight: cI
            } = function(II, RI, sI, WI, QI) {
              const TI = Math.min(sI, Math.max(0, RI - II)),
                eI = QI ? II : Math.max(II, Math.min(WI - TI / 2, RI - TI));
              return {
                top: eI,
                maxHeight: Math.max(0, RI - eI)
              }
            }(MI, OI, function(II) {
              const RI = II.firstElementChild,
                sI = RI ? RI.scrollHeight - RI.clientHeight : 0;
              return II.getBoundingClientRect().height + Math.max(0, sI)
            }(WI), lI, (0, eT.e)());
          II.style.top = `${AI}px`, II.style.maxHeight = `${cI}px`
        }))
      }), [sI]), (0, gT.jsx)("div", {
        ref: TI,
        className: OQ()("Baf2QuestHud", {
          Expanded: RI
        }),
        children: QI
      })
    }

    function cz(II) {
      let {
        amount: RI,
        t: sI
      } = II;
      return (0, gT.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, gT.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, gT.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: sI(`${CO}questStepsDone`, {
            amount: String(RI)
          })
        })]
      })
    }

    function zz(II) {
      let {
        pulse: RI
      } = II;
      return 0 === RI ? null : (0, gT.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, RI)
    }

    function Jz(II) {
      var RI;
      let {
        store: sI
      } = II;
      const QI = (0, jO.i)(SQ, sI.get()),
        [TI, eI] = (0, WI.useState)(!1),
        {
          t: gI
        } = (0, zQ.H)(),
        MI = (0, eT.g)(),
        {
          openInGameMenuName: OI,
          openEverythingMenuName: lI
        } = (0, eQ.n)(["openInGameMenuName", "openEverythingMenuName"]),
        AI = "inventory" === OI && null === lI,
        cI = null !== OI && !AI || null !== lI;
      if (! function(II) {
          return null !== II.name || null !== II.side
        }(QI) || cI || "off" === QI.tutorial) return null;
      const zI = jQ(QI.rows),
        JI = zI.filter((II => II.done)).length,
        qI = function(II, RI) {
          const sI = LQ(II);
          let WI = 0;
          return II.filter(((II, QI) => !!II.justFinished || !(II.done || QI < sI || WI > RI) && (WI++, !0)))
        }(QI.rows, MI ? 0 : 2),
        XI = MI ? qI : function(II, RI) {
          const sI = RI.filter((II => !II.justFinished));
          if (sI.length < 2) return [...RI];
          const WI = II.indexOf(sI[0]),
            QI = II.indexOf(sI[sI.length - 1]),
            TI = new Set(jQ(II));
          return II.filter(((II, sI) => RI.includes(II) || II.done && TI.has(II) && sI > WI && sI < QI))
        }(QI.rows, qI),
        wI = TI ? QI.rows : XI,
        EI = TI || MI ? [] : function(II, RI) {
          const sI = new Array(RI.length + 1).fill(0),
            WI = new Set(jQ(II));
          let QI = 0;
          for (const TI of II) QI < RI.length && TI === RI[QI] ? QI++ : TI.done && WI.has(TI) && sI[QI]++;
          return sI
        }(QI.rows, XI),
        kI = TI || XI.length < QI.rows.length || null !== QI.reward,
        bI = dQ(QI),
        xI = bI ? gI(`${CO}questLineComplete`) : QI.tier ? fO(gI, QI.tier) : gI(`${CO}currentQuest`),
        SI = function(II) {
          var RI, sI;
          if (dQ(II)) return null;
          const WI = null === (RI = II.chapters) || void 0 === RI ? void 0 : RI.find((RI => {
            let [sI] = RI;
            return sI === II.tier
          }));
          if (!WI) return null;
          const QI = WI[1].filter((II => !II[4]));
          if (0 === QI.length) return null;
          const TI = null === (sI = II.name) || void 0 === sI ? void 0 : sI[0],
            eI = II => QI.findIndex((RI => RI[0] === TI && (!II || !RI[3]))),
            gI = eI(!0),
            MI = gI >= 0 ? gI : eI(!1);
          if (MI >= 0) return [MI + 1, QI.length];
          const OI = QI.filter((II => II[3])).length;
          return [Math.min(OI + 1, QI.length), QI.length]
        }(QI);
      return (0, gT.jsx)(ez.d, {
        placement: "topRight",
        children: (0, gT.jsx)(Az, {
          expanded: TI,
          inventoryOpen: AI,
          children: (0, gT.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: FO,
            children: [null !== QI.name && (0, gT.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, gT.jsx)(zz, {
                pulse: QI.pulse
              }), (0, gT.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, gT.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [xI, SI && (0, gT.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": gI(`${CO}questPlaceLabel`, {
                      n: String(SI[0]),
                      total: String(SI[1])
                    }),
                    children: gI(`${CO}questPlace`, {
                      n: String(SI[0]),
                      total: String(SI[1])
                    })
                  }), QI.tier && QI.core && !bI && (0, gT.jsx)(YO, {
                    core: QI.core,
                    t: gI
                  })]
                })
              }), (0, gT.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: gI(`${CO}${QI.name[0]}`, mO(QI.name[1]))
              }), (zI.length > 1 || kI) && (0, gT.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [zI.length > 1 && (0, gT.jsx)(UO, {
                  rows: zI,
                  t: gI
                }), kI && (0, gT.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": TI,
                  onClick: () => {
                    eI(!TI)
                  },
                  children: [(0, gT.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: gI(`${CO}questStepsToggle`, {
                      done: String(JI),
                      total: String(zI.length)
                    })
                  }), (0, gT.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: TI ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, gT.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [wI.map(((II, RI) => {
                  var TI;
                  const eI = II.current && QI.depth;
                  return (0, gT.jsxs)(WI.Fragment, {
                    children: [(null !== (TI = EI[RI]) && void 0 !== TI ? TI : 0) > 0 && (0, gT.jsx)(cz, {
                      amount: EI[RI],
                      t: gI
                    }), (0, gT.jsx)(GO, {
                      row: II,
                      view: QI,
                      t: gI,
                      extra: eI && (0, gT.jsx)(Mz, {
                        depth: eI,
                        store: sI,
                        t: gI
                      })
                    })]
                  }, II.id)
                })), (null !== (RI = EI[wI.length]) && void 0 !== RI ? RI : 0) > 0 && (0, gT.jsx)(cz, {
                  amount: EI[wI.length],
                  t: gI
                }), QI.also.length > 0 && (0, gT.jsx)(Oz, {
                  also: QI.also,
                  view: QI,
                  t: gI
                })]
              }), TI && QI.reward && (0, gT.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [gI(`${CO}questReward`), (0, gT.jsx)(DO, {
                  item: QI.reward
                }), iO(gI, QI.itemNames[QI.reward], QI.reward)]
              })]
            }), QI.side && (0, gT.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [KQ(QI, Date.now()) && (0, gT.jsx)(zz, {
                pulse: QI.sideCameUpAt
              }), (0, gT.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: gI(`${CO}questSide`)
              }), (0, gT.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: gI(`${CO}${QI.side.name[0]}`, mO(QI.side.name[1]))
              }), (0, gT.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, gT.jsx)(GO, {
                  row: QI.side.row,
                  view: QI,
                  t: gI
                })
              })]
            })]
          })
        })
      })
    }
    const qz = "baf2ToastView";
    class Xz {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = II, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: II,
          holdMs: RI
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const II = this.dropCovered();
          II && this.show(II.message, II.holdMs)
        }), 250));
        const sI = this.dropCovered();
        null !== sI && (sI.holdMs > 0 || "baf2ToastCelebrate" === sI.message.baf2ToastStyle) && "baf2ToastCelebrate" !== II.baf2ToastStyle && this.show(sI.message, sI.holdMs);
        const WI = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== II.baf2ToastStyle && WI > 0) return this.pending = {
          message: II,
          holdMs: RI
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const II = this.pending;
          this.pending = null, II && this.present(II.message, II.holdMs)
        }), WI));
        this.present(II, RI)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(II, RI) {
        this.clearTimers(), this.pending = null;
        const sI = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: II.baf2ToastText,
          style: II.baf2ToastStyle,
          swapped: sI,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === II.baf2ToastStyle ? 1500 : RI), this.QA();
        const WI = Math.min(8e3, Math.max(1e3, II.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), WI)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.QA(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.QA()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const II = this.covering;
        return this.covering = null, II
      }
      QA() {
        kQ.m.QA(qz, this.view, !0)
      }
    }
    var wz = sI(95);
    const Ez = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function kz(II) {
      let {
        store: RI
      } = II;
      const sI = (0, jO.i)(qz, RI.get()),
        {
          openInGameMenuName: WI,
          openEverythingMenuName: QI
        } = (0, eQ.n)(["openInGameMenuName", "openEverythingMenuName"]),
        TI = sI && (0, gT.jsxs)("div", {
          className: OQ()("Baf2Toast", Ez[sI.style], {
            Swapped: sI.swapped,
            Leaving: sI.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === sI.style && (0, gT.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, gT.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, gT.jsx)(XQ.c, {
              text: sI.text
            })
          })]
        }, sI.id);
      return null !== WI && null === QI ? (0, wz.createPortal)((0, gT.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: TI
      }), document.body) : (0, gT.jsx)(ez.d, {
        children: TI
      })
    }
    const bz = "baf2AreaView";
    class xz {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.GO = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.GO = null
      }
      arrive(II, RI) {
        RI && function(II) {
          return "home" === II.baf2AreaPlace && void 0 !== II.baf2AreaNameText
        }(II) ? this.GO = II : this.show(II)
      }
      release() {
        const II = this.GO;
        null !== II && this.show(II)
      }
      show(II) {
        this.clearTimer(), this.GO = null;
        const RI = void 0 === II.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: II,
          ms: RI
        }, this.QA(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.QA()
        }), RI)
      }
      dispose() {
        this.clearTimer(), this.GO = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      QA() {
        kQ.m.QA(bz, this.view, !0)
      }
    }

    function Sz(II) {
      var RI;
      let {
        store: sI
      } = II;
      const {
        t: WI
      } = (0, zQ.H)(), QI = (0, jO.i)(bz, sI.get());
      if (!QI) return null;
      const {
        area: TI
      } = QI, eI = TI.baf2AreaResetMinutes;
      return (0, gT.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": TI.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${QI.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, gT.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), TI.baf2AreaHeading && (0, gT.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: WI(TI.baf2AreaHeading)
        }), (0, gT.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (RI = TI.baf2AreaNameText) && void 0 !== RI ? RI : WI(TI.baf2AreaName)
        }), TI.baf2AreaNote && (0, gT.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: WI(TI.baf2AreaNote)
        }), void 0 !== eI && (0, gT.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: WI("buildAFactory2Game:areaWildsReset", {
            time: TT(WI, 60 * eI)
          })
        })]
      }, QI.id)
    }
    const Hz = "baf2GearGauge";
    class pz {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      mX(II) {
        var RI;
        if (this.clearLinger(), null === II.gearPowerKind) return void this.set(null);
        const sI = "jetpack" === II.gearPowerKind && (WI = II.gearChargeState, QI = II.gearCharge, "flying" === WI || "charging" === WI || "outOfCharge" === WI || "ceiling" === WI || "offPlot" === WI || "noPower" === WI && QI <= 0);
        var WI, QI;
        const TI = !0 === (null === (RI = this.view) || void 0 === RI ? void 0 : RI.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          eI = sI || "jetpack" === II.gearPowerKind && TI;
        this.set({
          gauge: II,
          jetShown: eI
        }), eI && !sI && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(II) {
        this.view = II, kQ.m.QA(Hz, II, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const vz = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Kz(II) {
      let {
        store: RI
      } = II;
      const sI = (0, jO.i)(Hz, RI.get());
      return sI ? "jetpack" === sI.gauge.gearPowerKind ? (0, gT.jsx)(rz, {
        view: sI
      }) : (0, gT.jsx)(dz, {
        gauge: sI.gauge
      }) : null
    }

    function rz(II) {
      let {
        view: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)(), {
        gauge: WI
      } = RI, QI = WI.gearChargeMax > 0 ? Math.max(0, Math.min(1, WI.gearCharge / WI.gearChargeMax)) : 0, TI = vz[WI.gearChargeState], eI = TI ? sI(TI) : null;
      return (0, gT.jsxs)("div", {
        className: OQ()("Baf2JetArc", {
          Shown: RI.jetShown,
          Low: QI < .2,
          Warm: QI >= .2 && QI < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - QI)
        },
        "aria-hidden": !RI.jetShown,
        children: [(0, gT.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, gT.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: jz,
            pathLength: 100
          }), (0, gT.jsx)("path", {
            className: "Baf2JetArcFill",
            d: jz,
            pathLength: 100
          })]
        }), (0, gT.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * QI), "%"]
        }), eI && (0, gT.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: eI
        })]
      })
    }

    function dz(II) {
      let {
        gauge: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)(), WI = function(II, RI) {
        switch (RI.gearPowerKind) {
          case "skyPack":
            return II("buildAFactory2Game:gearSkyPack", {
              charge: RI.gearCharge,
              max: RI.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return II("buildAFactory2Game:gearIslandDraw", {
              power: QR(RI.gearIslandPower),
              cost: QR(RI.gearCostPerUse)
            });
          case "barrier":
            return II("buildAFactory2Game:gearBarrier", {
              shield: Math.round(RI.gearCharge),
              max: RI.gearChargeMax,
              power: QR(RI.gearIslandPower)
            });
          default:
            return null
        }
      }(sI, RI);
      return null === WI ? null : (0, gT.jsx)(ez.d, {
        children: (0, gT.jsx)("div", {
          className: OQ()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === RI.gearChargeState || "outOfCharge" === RI.gearChargeState
          }),
          role: "status",
          children: WI
        })
      })
    }
    const jz = (() => {
      const II = II => {
        const RI = II * Math.PI / 180;
        return `${(40*Math.cos(RI)).toFixed(2)} ${(40*Math.sin(RI)).toFixed(2)}`
      };
      return `M ${II(160)} A 40 40 0 1 1 ${II(380)}`
    })();
    class nz {
      constructor(II) {
        this.onElement = II, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      mX(II) {
        let RI = II.baf2LabelsReset || II.baf2LabelsIsland !== this.island;
        RI && (this.labels.clear(), this.island = II.baf2LabelsIsland);
        for (const [sI, WI, QI, TI, eI] of II.baf2LabelsList) {
          const II = `${sI},${WI},${QI}`,
            gI = this.labels.get(II);
          null === TI ? RI = this.labels.delete(II) || RI : gI && gI.item === TI && (gI.count === eI || gI.count >= 0 && eI >= 0) ? gI.count !== eI && (gI.count = eI, this.writeCount(II, eI)) : (this.labels.set(II, {
            key: II,
            pos: [sI, WI, QI],
            item: TI,
            count: eI
          }), this.writeCount(II, eI), RI = !0)
        }
        if (this.changes++, RI) {
          this.snapshot = [...this.labels.values()];
          for (const II of this.listeners) II()
        }
      }
      bindCount(II) {
        const RI = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${II}`;
        let sI = this.countRefs.get(RI);
        return sI || (sI = sI => {
          var WI, QI;
          sI ? (this.countElements.set(RI, sI), this.writeCount(II, null !== (WI = null === (QI = this.labels.get(II)) || void 0 === QI ? void 0 : QI.count) && void 0 !== WI ? WI : -1)) : (this.countElements.delete(RI), this.countRefs.delete(RI))
        }, this.countRefs.set(RI, sI)), sI
      }
      setCountWords(II) {
        this.countWords = II;
        for (const [RI, sI] of this.labels) this.writePart(`words|${RI}`, II(sI.count), sI.count)
      }
      writeCount(II, RI) {
        this.writePart(`bare|${II}`, WT(RI), RI), this.countElements.has(`words|${II}`) && this.writePart(`words|${II}`, this.countWords(RI), RI)
      }
      writePart(II, RI, sI) {
        const WI = this.countElements.get(II);
        if (!WI || sI < 0) return;
        const QI = WI.firstChild;
        QI && 3 === QI.nodeType && !QI.nextSibling ? QI.nodeValue !== RI && (QI.nodeValue = RI) : WI.textContent !== RI && (WI.textContent = RI)
      }
      list() {
        return this.snapshot
      }
      at(II) {
        return this.labels.get(`${II[0]},${II[1]},${II[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      bind(II) {
        let RI = this.refs.get(II);
        return RI || (RI = RI => {
          const sI = this.elements.get(II);
          var WI, QI;
          sI && (null === (WI = this.onElement) || void 0 === WI || WI.call(this, sI, !1));
          RI ? (this.elements.set(II, RI), null === (QI = this.onElement) || void 0 === QI || QI.call(this, RI, !0)) : (this.elements.delete(II), this.refs.delete(II))
        }, this.refs.set(II, RI)), RI
      }
      onAfterRender(II, RI, sI, WI) {
        for (const QI of this.snapshot) {
          const TI = this.elements.get(QI.key);
          if (!TI) continue;
          if (WI(QI.key)) {
            (0, Zc.d)(TI, !0);
            continue
          }
          const eI = (0, Vc.d)(TI, II, RI, QI.pos, 1.1, 24);
          eI && sI.add(eI, TI, 0, !1)
        }
      }
    }
    const Zz = (0, WI.memo)((function(II) {
        let {
          item: RI
        } = II;
        return (0, gT.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, gT.jsx)(qQ.d, {
            itemName: RI,
            amount: 0
          })
        })
      })),
      Lz = (0, WI.memo)((function(II) {
        let {
          label: RI,
          bindRef: sI,
          countRef: WI,
          wordsRef: QI
        } = II;
        return (0, gT.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: sI,
          hidden: !0,
          children: [(0, gT.jsx)(Zz, {
            item: RI.item
          }), RI.count >= 0 && (0, gT.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, gT.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: QI
            }), (0, gT.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: WI
            })]
          })]
        })
      })),
      Cz = (0, WI.memo)((function(II) {
        let {
          store: RI
        } = II;
        const {
          t: sI
        } = (0, zQ.H)(), [QI, TI] = (0, WI.useState)((() => RI.list()));
        return (0, WI.useEffect)((() => (TI(RI.list()), RI.subscribe((() => {
          TI(RI.list())
        })))), [RI]), (0, WI.useEffect)((() => {
          RI.setCountWords((II => sI("buildAFactory2Game:labelSiloCount", {
            count: WT(II)
          })))
        }), [RI, sI]), (0, gT.jsx)("div", {
          className: "Baf2IslandLabels",
          children: QI.map((II => -2 === II.count ? null : (0, gT.jsx)(Lz, {
            label: II,
            bindRef: RI.bind(II.key),
            countRef: RI.bindCount(II.key),
            wordsRef: RI.bindCount(II.key, "words")
          }, II.key)))
        })
      })),
      Fz = {
        read: () => !0,
        write: () => {}
      };

    function iz(II) {
      return `${II[0]},${II[1]},${II[2]}`
    }

    function mz(II) {
      let [RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI] = II;
      const zI = void 0 === AI || void 0 === cI ? function(II) {
        return [Math.floor((II - 1) / 2), 0]
      }(TI) : [AI, cI];
      return {
        kind: 0 === MI ? "reactor" : "battery",
        box: Cs([RI, sI, WI], QI, TI, eI, gI, zI),
        formed: 1 === OI,
        level: lI
      }
    }
    class Vz {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fz;
        this.guideSetting = II, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = II.read()
      }
      mX(II) {
        var RI;
        const sI = new Map;
        for (const WI of II.baf2RxPlanList) {
          const II = mz(WI);
          sI.set(iz(II.box.ctrl), II)
        }
        this.plans = sI, this.layouts = new Map((null !== (RI = II.baf2RxLayouts) && void 0 !== RI ? RI : []).map((II => {
          let [RI, sI, WI, QI] = II;
          return [iz([RI, sI, WI]), QI]
        }))), this.predicted.clear(), II.baf2RxFormedAt && (this.formed = {
          ctrl: II.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const WI of [...this.startersOff]) {
          const II = sI.get(WI);
          II && !II.formed || this.startersOff.delete(WI)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((II => this.planByKey(II)))
      }
      planAt(II) {
        return this.planByKey(iz(II))
      }
      predictSize(II, RI) {
        this.predicted.set(iz(II), RI), this.changed()
      }
      unpredict(II) {
        this.predicted.delete(iz(II)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(II) {
        var RI;
        const sI = iz(II);
        return this.predicted.has(sI) ? null : null !== (RI = this.layouts.get(sI)) && void 0 !== RI ? RI : null
      }
      showsStarter(II) {
        return !this.startersOff.has(iz(II))
      }
      setStarter(II, RI) {
        const sI = iz(II);
        RI ? this.startersOff.delete(sI) : this.startersOff.add(sI), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(II) {
        this.guide = II, this.guideSetting.write(II), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(II) {
        const RI = this.plans.get(II);
        if (!RI) return null;
        const sI = this.predicted.get(II);
        return sI ? {
          ...RI,
          box: is(RI.box, RI.kind, sI[0], sI[1], sI[2])
        } : RI
      }
      changed() {
        this.version++;
        for (const II of this.listeners) II()
      }
    }
    var Dz = sI(237),
      Bz = sI(41718);

    function tz(II, RI) {
      const sI = II.w - 2,
        WI = II.d - 2;
      return 1 === function(II, RI, sI, WI) {
        const [QI, TI, eI] = II;
        if (Number(QI <= 2) + Number(TI <= 2) + Number(eI <= 2) >= 2) return function(II, RI, sI) {
          return (II + RI + sI) % 2 === 0 ? 1 : 3
        }(RI, sI, WI);
        const [gI, MI] = QI >= TI && QI >= eI ? [sI, WI] : TI >= eI ? [RI, WI] : [RI, sI];
        return gI % 2 === 0 && MI % 2 === 0 ? 1 : 3
      }([sI, II.h - 2, WI], RI % sI, Math.floor(RI / (sI * WI)), Math.floor(RI / sI) % WI) ? "rod" : "channel"
    }

    function fz(II, RI, sI) {
      if ("reactor" !== II.kind || II.formed || !RI) return !1;
      const WI = Ds(II.box);
      for (let QI = 0; QI < WI; QI++) {
        const II = sI(QI);
        if (null !== II && bs(II)) return !1
      }
      return !0
    }

    function Yz(II, RI, sI, WI, QI) {
      var TI;
      let eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const gI = Gs(II.box, RI),
        MI = os(II.kind, gI, sI);
      if ("wrong" === MI || "blocked" === MI) return "wrong";
      if (!QI) return null;
      if ("inside" === gI && "reactor" === II.kind && "Air" === xs(sI)) {
        if (null !== eI) {
          var OI;
          const sI = rA[dA(eI, us(II.box, RI))];
          return sI && null !== (OI = sM(sI)) && void 0 !== OI ? OI : null
        }
        if (WI) return tz(II.box, us(II.box, RI))
      }
      if ("missing" !== MI) return null;
      const lI = Ps(II.kind, gI);
      return null === lI ? null : null !== (TI = sM(lI)) && void 0 !== TI ? TI : null
    }
    const Uz = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Gz(II, RI, sI) {
      const WI = sI => {
        const WI = RI(Ys(II.box, sI));
        return null !== WI && function(II, RI) {
          return "reactor" !== II.kind || RI !== ts(II.box) && "inside" !== Gs(II.box, RI)
        }(II, sI) && "ok" !== os(II.kind, Gs(II.box, sI), WI)
      };
      if (sI) {
        const TI = Us(II.box, [Math.floor(sI[0]), Math.floor(sI[1]), Math.floor(sI[2])]);
        if (TI >= 0 && (WI(TI) || (QI = TI, "reactor" === II.kind && "inside" === Gs(II.box, QI) && "Air" === RI(Ys(II.box, QI))))) return TI
      }
      var QI;
      const TI = Ds(II.box);
      for (let eI = 0; eI < TI; eI++)
        if (WI(eI)) return eI;
      return -1
    }

    function uz(II, RI) {
      return Math.floor(RI / (II.w * II.d))
    }

    function Nz(II, RI, sI) {
      return sI >= 0 && uz(II, RI) > uz(II, sI)
    }

    function az(II, RI) {
      return RI >= 0 && II.h >= 3 && uz(II, RI) === II.h - 1
    }

    function oz(II) {
      const RI = xs(II);
      return RI === Ms || "Collider" === RI || "Laser" === RI || RI.startsWith("_Collider ")
    }

    function Pz(II, RI, sI, WI) {
      if (WI(II)) return null;
      if (!Uz.every((RI => {
          let [WI, QI, TI] = RI;
          const eI = sI([II[0] + WI, II[1] + QI, II[2] + TI]);
          return null !== eI && !ds("reactor", eI) && "reactor" !== Ss(eI)
        }))) return null;
      const QI = ns("reactor").min,
        TI = Cs([II[0], II[1], II[2]], function(II, RI) {
          const sI = RI[0] - (II[0] + .5),
            WI = RI[2] - (II[2] + .5);
          return Math.abs(sI) >= Math.abs(WI) ? sI >= 0 ? 2 : 4 : WI >= 0 ? 1 : 3
        }(II, RI), QI, QI, QI, Fs("reactor", QI)),
        eI = ts(TI);
      let gI = !0;
      for (let MI = 0; MI < Ds(TI) && gI; MI++) {
        if (MI === eI) continue;
        const II = Ys(TI, MI),
          RI = sI(II);
        gI = !WI(II) && (null === RI || !oz(RI))
      }
      return {
        box: TI,
        fits: gI
      }
    }
    const yz = RM,
      hz = "baf2Goal",
      IJ = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      RJ = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      sJ = .4;

    function WJ(II, RI) {
      let [sI, WI, QI] = II;
      const TI = (0, Bz.s)([sI - .02, WI - .02, QI - .02], [sI + 1.02, WI + 1.02, QI + 1.02], .07);
      return RI && (TI.push([
        [sI + .5, WI + 1 + .7, QI + .5],
        [.08, 1.4, .08]
      ]), TI.push([
        [sI + .5, WI + 1 + 1.4 + .2, QI + .5],
        [sJ, sJ, sJ]
      ])), TI
    }

    function QJ(II, RI) {
      let [sI, WI, QI] = RI;
      return II.isBlockInLoadedChunk(sI, WI, QI) ? II.blockIdToBlockName(II.getBlockId(sI, WI, QI)) : null
    }
    let TJ = null;
    const eJ = new Set;
    let gJ = null;

    function MJ(II) {
      TJ = II;
      for (const RI of eJ) RI(II)
    }
    class OJ {
      constructor(II) {
        var RI;
        this.plans = II, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (RI = II => {
          var RI, sI;
          this.setGoal(null !== (RI = null === II || void 0 === II ? void 0 : II.goal) && void 0 !== RI ? RI : null, null !== (sI = null === II || void 0 === II ? void 0 : II.startsBattery) && void 0 !== sI && sI)
        }, gJ ??= [kQ.m.subscribe("setDirectionArrow", (II => {
          let {
            id: RI,
            position: sI,
            text: WI
          } = II;
          RI === hz && MJ({
            goal: [Math.floor(sI[0]), Math.floor(sI[1]), Math.floor(sI[2])],
            startsBattery: JSON.stringify(null !== WI && void 0 !== WI ? WI : null).includes("arrowStartBattery")
          })
        })), kQ.m.subscribe("clearDirectionArrow", (II => {
          let {
            id: RI
          } = II;
          null !== RI && RI !== hz || MJ(null)
        }))], eJ.add(RI), RI(TJ), () => {
          eJ.delete(RI)
        })
      }
      onAfterRender(II, RI) {
        const sI = performance.now();
        if (this.cues.length > 0) {
          const RI = .55 + .45 * Math.sin(sI / 1100 * Math.PI * 2);
          for (const sI of this.cues) II.setGameMesh(sI, {
            visibility: RI
          })
        }
        if (sI - this.lastCheckMs < 150) return;
        this.lastCheckMs = sI;
        const WI = this.plans.all().filter((II => {
            const [sI, WI, QI] = II.box.ctrl;
            return (!II.formed || null !== this.plans.layoutOf(II.box.ctrl)) && (sI - RI[0]) ** 2 + (WI - RI[1]) ** 2 + (QI - RI[2]) ** 2 <= 2304
          })),
          QI = function(II, RI) {
            const sI = Dz.i.kA,
              WI = new Map;
            for (const TI of RI) {
              const RI = Ys(TI.box, 0),
                eI = Ys(TI.box, Ds(TI.box) - 1),
                gI = [Math.min(RI[0], eI[0]), Math.min(RI[1], eI[1]), Math.min(RI[2], eI[2])].map((II => Math.floor(II / sI))),
                MI = [Math.max(RI[0], eI[0]), Math.max(RI[1], eI[1]), Math.max(RI[2], eI[2])].map((II => Math.floor(II / sI)));
              for (let sI = gI[0]; sI <= MI[0]; sI++)
                for (let RI = gI[1]; RI <= MI[1]; RI++)
                  for (let TI = gI[2]; TI <= MI[2]; TI++) {
                    var QI;
                    WI.set(`${sI},${RI},${TI}`, null !== (QI = II.getChunkVersion(sI, RI, TI)) && void 0 !== QI ? QI : -1)
                  }
            }
            return WI
          }(II, WI);
        this.plans.getVersion() === this.storeVersion && (function(II, RI) {
          if (II.size !== RI.size) return !1;
          for (const [sI, WI] of II)
            if (RI.get(sI) !== WI) return !1;
          return !0
        }(QI, this.chunkVersions) || sI - this.lastRescanMs < 600) || (this.lastRescanMs = sI, this.storeVersion = this.plans.getVersion(), this.chunkVersions = QI, this.redraw(II, WI))
      }
      dispose(II) {
        this.unwatch(), TJ = null, this.clearMeshes(II), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(II, RI) {
        var sI;
        (null === II || void 0 === II ? void 0 : II.join()) === (null === (sI = this.goal) || void 0 === sI ? void 0 : sI.join()) && RI === this.startsBattery || (this.goal = II, this.startsBattery = RI, this.storeVersion = -1)
      }
      redraw(II, RI) {
        const sI = RI => QJ(II, RI),
          WI = new Map,
          QI = [],
          TI = this.plans.guideOn();
        for (const OI of RI) {
          const II = TI && fz(OI, this.plans.showsStarter(OI.box.ctrl), (II => sI(Ys(OI.box, II)))),
            RI = "reactor" === OI.kind ? this.plans.layoutOf(OI.box.ctrl) : null,
            eI = TI && !OI.formed ? Gz(OI, sI, this.goal) : -1;
          eI >= 0 && QI.push([Ys(OI.box, eI), az(OI.box, eI)]);
          const gI = Ds(OI.box);
          for (let QI = 0; QI < gI; QI++) {
            const gI = Ys(OI.box, QI),
              MI = sI(gI),
              lI = null === MI ? null : Yz(OI, QI, MI, II, TI, RI);
            if (null !== lI) {
              const II = "wrong" !== lI && Nz(OI.box, QI, eI),
                RI = II ? `${lI}Dim` : lI;
              let sI = WI.get(RI);
              sI || (sI = {
                draw: {
                  ghost: lI,
                  dim: II
                },
                list: []
              }, WI.set(RI, sI)), sI.list.push(gI)
            }
          }
        }
        if (TI && this.startsBattery && this.goal) {
          const [II, RI, QI] = this.goal, TI = [];
          for (const [WI, eI, gI] of IJ) {
            const MI = [II + WI, RI + eI, QI + gI];
            "Air" === sI(MI) && TI.push(MI)
          }
          if (TI.length > 0) {
            var eI;
            const II = null !== (eI = WI.get("cell")) && void 0 !== eI ? eI : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            II.list.push(...TI), WI.set("cell", II)
          }
        }
        const gI = [...WI.keys()].sort(),
          MI = [...gI.map((II => `${II}:${WI.get(II).list.join(";")}`)), `cue:${QI.join(";")}`].join("|");
        if (MI !== this.shownKey) {
          this.shownKey = MI, this.clearMeshes(II);
          for (const RI of gI) {
            const {
              draw: sI,
              list: QI
            } = WI.get(RI);
            this.meshes.push(this.build(II, sI, QI))
          }
          for (const [RI, sI] of QI) this.cues.push((0, Bz.o)(II, WJ(RI, sI), RJ))
        }
      }
      build(II, RI, sI) {
        let {
          ghost: WI,
          dim: QI
        } = RI;
        const {
          size: TI,
          colour: eI,
          alpha: gI
        } = yz[WI], MI = sI[0], OI = [], lI = [];
        for (const [AI, cI, zI] of sI)(0, Bz.i)(OI, lI, [AI - MI[0] + .5, cI - MI[1] + .5, zI - MI[2] + .5], [TI, TI, TI]);
        return II.createGameMesh({
          positions: OI,
          indices: lI
        }, {
          rgb: eI,
          alpha: gI * (QI ? .3 : 1)
        }, MI)
      }
      clearMeshes(II) {
        for (const RI of [...this.meshes, ...this.cues]) II.disposeGameMesh(RI);
        this.meshes = [], this.cues = []
      }
    }
    const lJ = [.56, .83, 1],
      AJ = [1, .3, .25];
    class cJ {
      constructor(II) {
        this.plans = II, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(II, RI, sI) {
        var WI;
        const QI = performance.now();
        if (QI - this.lastCheckMs < 150) return;
        this.lastCheckMs = QI;
        const TI = RI => QJ(II, RI),
          eI = null === (WI = II.VQI(RI)) || void 0 === WI ? void 0 : WI.name,
          gI = eI && "Reactor Frame" === xs(eI) ? II.getTargetedBlock() : null,
          MI = gI ? [gI.lX[0], gI.lX[1], gI.lX[2]] : null,
          OI = null !== MI && "Air" === TI(MI) && MI.every(((II, RI) => Math.abs(II + .5 - sI[RI]) <= 8)) ? Pz(MI, sI, TI, (II => this.inPlan(II))) : null,
          lI = OI ? `${OI.box.ctrl.join()}|${OI.box.rot}|${OI.fits}` : "";
        lI !== this.shownKey && this.show(II, lI, OI)
      }
      dispose(II) {
        this.clear(II), this.shownKey = ""
      }
      inPlan(II) {
        return this.plans.all().some((RI => Us(RI.box, II) >= 0))
      }
      show(II, RI, sI) {
        if (this.clear(II), this.shownKey = RI, !sI) return;
        const {
          box: WI,
          fits: QI
        } = sI, TI = QI ? lJ : AJ, {
          lo: eI,
          hi: gI
        } = MM(WI);
        this.meshes.push((0, Bz.o)(II, (0, Bz.s)(eI, gI, .05), {
          rgb: TI,
          alpha: 1
        }));
        const MI = [],
          OI = Ys(WI, 0)[1];
        for (let lI = 0; lI < WI.w * WI.d; lI++) {
          const [II, , RI] = Ys(WI, lI);
          MI.push([
            [II + .5, OI + .02 + .01, RI + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, Bz.o)(II, MI, {
          rgb: TI,
          alpha: .25
        }))
      }
      clear(II) {
        for (const RI of this.meshes) II.disposeGameMesh(RI);
        this.meshes = []
      }
    }
    const zJ = "buildAFactory2Game:";

    function JJ(II, RI, sI) {
      const WI = II => {
          const [sI, WI, QI] = II.box.ctrl;
          return sI === RI[0] && WI === RI[1] && QI === RI[2]
        },
        QI = II.find((II => WI(II) || Us(II.box, RI) >= 0));
      if (!QI) return null;
      const TI = function(II, RI, sI) {
        const {
          w: WI,
          h: QI,
          d: TI
        } = II.box, eI = "reactor" === II.kind ? `${zJ}rxTitle` : `${zJ}batTitle`;
        if (II.formed) return {
          key: `${zJ}lookPlanFormed`,
          kindKey: eI,
          w: WI,
          h: QI,
          d: TI,
          count: 0
        };
        let gI = 0,
          MI = 0;
        for (let lI = 0; lI < Ds(II.box); lI++) {
          const RI = sI(Ys(II.box, lI)),
            WI = null === RI ? "ok" : os(II.kind, Gs(II.box, lI), RI);
          gI += "missing" === WI ? 1 : 0, MI += "wrong" === WI || "blocked" === WI ? 1 : 0
        }
        const OI = function(II, RI, sI) {
          if (RI < 0 || null === sI) return;
          const WI = Gs(II.box, RI),
            QI = os(II.kind, WI, sI);
          return "blocked" === QI ? `${zJ}lookWhy_blocked` : "wrong" === QI ? "ctrl" === WI ? `${zJ}lookWhy_ctrl` : `${zJ}lookWhy_reactor_${WI}` : void 0
        }(II, Us(II.box, RI), sI([RI[0], RI[1], RI[2]]));
        if (gI > 0) return {
          key: `${zJ}lookPlanToBuild`,
          kindKey: eI,
          w: WI,
          h: QI,
          d: TI,
          count: gI,
          why: OI
        };
        if (MI > 0) return {
          key: `${zJ}lookPlanTakeOut`,
          kindKey: eI,
          w: WI,
          h: QI,
          d: TI,
          count: MI,
          why: OI
        };
        return {
          key: "reactor" === II.kind ? `${zJ}lookPlanNoRods` : `${zJ}lookPlanDone`,
          kindKey: eI,
          w: WI,
          h: QI,
          d: TI,
          count: 0
        }
      }(QI, RI, sI);
      return "reactor" === QI.kind && WI(QI) ? {
        ...TI,
        ctrl: !0
      } : TI
    }

    function qJ(II, RI) {
      return II === RI || null !== II && null !== RI && II.key === RI.key && II.kindKey === RI.kindKey && II.w === RI.w && II.h === RI.h && II.d === RI.d && II.count === RI.count && II.why === RI.why && II.ctrl === RI.ctrl
    }

    function XJ() {
      return performance.now()
    }
    class wJ {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XJ;
        this.now = II, this.sentAt = void 0, this.sentAt = II()
      }
      answered() {
        return this.age() > xQ.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class EJ {
      constructor() {
        this.echoes = []
      }
      add(II) {
        this.echoes = this.echoes.filter((II => !II.answered())), this.echoes.push(II)
      }
      answered() {
        var II, RI;
        return null === (II = null === (RI = this.echoes.at(-1)) || void 0 === RI ? void 0 : RI.answered()) || void 0 === II || II
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((II => II.answered()))
      }
      age() {
        var II, RI;
        return null !== (II = null === (RI = this.echoes.at(-1)) || void 0 === RI ? void 0 : RI.age()) && void 0 !== II ? II : null
      }
      clear() {
        this.echoes = []
      }
    }
    class kJ {
      constructor(II) {
        this.send = II, this.value = null, this.sent = null, this.echoes = new EJ, this.down = !1, this.timer = null
      }
      shown(II) {
        return null === this.value ? II : this.down || this.value !== this.sent ? this.value : II === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), II) : this.value
      }
      pendingFor(II) {
        return null !== this.value && this.value === this.sent && II !== this.value ? this.echoes.age() : null
      }
      assume(II, RI) {
        this.disarm(), this.down = !1, this.value = II, this.sent = II, this.echoes.clear(), this.echoes.add(RI)
      }
      press() {
        this.down = !0
      }
      drag(II) {
        this.value = II, this.arm(this.down ? 1e3 : 400)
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
      arm(II) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), II)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class bJ {
      constructor() {
        this.pending = new Map
      }
      set(II, RI, sI) {
        var WI;
        const QI = null !== (WI = this.pending.get(II)) && void 0 !== WI ? WI : {
          on: RI,
          echoes: new EJ
        };
        QI.on = RI, QI.echoes.add(sI), this.pending.set(II, QI)
      }
      shown(II) {
        let RI = II;
        for (const [sI, {
            on: WI,
            echoes: QI
          }] of this.pending) 0 !== (II & sI) === WI && QI.agreeCounts() || QI.answered() ? this.pending.delete(sI) : RI = WI ? RI | sI : RI & ~sI;
        return RI
      }
      pendingMask() {
        let II = 0;
        for (const RI of this.pending.keys()) II |= RI;
        return II
      }
      pendingFor(II) {
        let RI = null;
        for (const [WI, {
            on: QI,
            echoes: TI
          }] of this.pending) {
          if (void 0 !== II && 0 !== (II & WI) === QI) continue;
          const eI = TI.age();
          var sI;
          if (null !== eI) RI = Math.max(null !== (sI = RI) && void 0 !== sI ? sI : 0, eI)
        }
        return RI
      }
      clear() {
        this.pending.clear()
      }
    }
    class xJ {
      constructor() {
        this.dims = null, this.echoes = new EJ, this.unmet = null
      }
      shown(II) {
        var RI;
        return this.dims && (SJ(this.dims, II) && this.echoes.agreeCounts() || this.echoes.answered()) && (SJ(this.dims, II) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (RI = this.dims) && void 0 !== RI ? RI : II
      }
      takeUnmet() {
        const II = this.unmet;
        return this.unmet = null, II
      }
      set(II, RI) {
        this.dims = II, this.echoes.add(RI)
      }
      pendingFor(II) {
        return null === this.dims || II && SJ(this.dims, II) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function SJ(II, RI) {
      return II[0] === RI[0] && II[1] === RI[1] && II[2] === RI[2]
    }
    class HJ {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XJ;
        this.now = II, this.taps = new Map
      }
      tap(II, RI, sI) {
        return !this.busy(II) && (this.taps.set(II, {
          at: this.now(),
          done: RI
        }), sI(), !0)
      }
      settle(II) {
        for (const [RI, sI] of [...this.taps]) sI.done(II) && this.taps.delete(RI)
      }
      busy(II) {
        const RI = this.taps.get(II);
        return !!RI && (!(this.now() - RI.at >= xQ.b) || (this.taps.delete(II), !1))
      }
      busyIds() {
        const II = new Set;
        for (const RI of [...this.taps.keys()]) this.busy(RI) && II.add(RI);
        return II
      }
      clear() {
        this.taps.clear()
      }
    }

    function pJ() {
      return performance.now()
    }

    function vJ(II) {
      const RI = II.baf2RxNeed.map((II => {
        let [RI, sI] = II;
        return [RI, sI]
      }));
      return JSON.stringify([II.baf2RxFormed, RI, II.baf2RxBad, II.baf2RxCells])
    }

    function KJ(II, RI) {
      const sI = 0 !== (RI & LI),
        WI = 0 !== (II.baf2RxFlags & LI);
      return !sI || WI || "running" !== II.baf2RxState && "idle" !== II.baf2RxState ? !sI && WI && "scram" === II.baf2RxState && II.baf2RxFuel > 0 ? "idle" : II.baf2RxState : "scram"
    }

    function rJ(II) {
      return JSON.stringify([II.baf2BatFormed, II.baf2BatNeed, II.baf2BatBad])
    }

    function dJ(II) {
      return II.join(",")
    }
    class jJ {
      constructor() {
        this.listeners = new Set
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class nJ {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(II, RI) {
        this.lastAt = II, this.lastUntil = II + RI
      }
      answered(II) {
        return this.lastAt >= II || II < this.lastUntil
      }
    }
    class ZJ {
      constructor(II, RI) {
        this.send = II, this.now = RI, this.hold = new xJ, this.picked = null, this.notTaken = null
      }
      shown(II) {
        const RI = this.hold.shown(II);
        if (this.hold.takeUnmet() && this.picked) {
          var sI;
          const {
            plans: RI,
            ctrl: WI,
            at: QI
          } = this.picked;
          this.picked = null, RI.unpredict(WI), null === (sI = this.notTaken) || void 0 === sI || sI.call(this, II, QI)
        }
        return RI
      }
      pendingFor(II) {
        return this.hold.pendingFor(II)
      }
      qz(II, RI, sI) {
        II.predictSize(RI, sI), this.picked = {
          plans: II,
          ctrl: RI,
          at: this.now()
        }, this.send(ZI(RI, "plan", ...sI)), this.hold.set(sI, new wJ(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class LJ {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pJ;
        this.plans = II, this.readInterior = RI, this.sendRequest = sI, this.now = WI, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new bJ, this.throttle = void 0, this.oneShots = void 0, this.listeners = new jJ, this.redraw = null, this.size = new ZJ(sI, WI), this.oneShots = new HJ(WI), this.throttle = new kJ((II => this.sendEchoed("throttle", II)))
      }
      set(II) {
        !II.baf2RxOpen && this.raw && dJ(this.raw.baf2RxAt) === dJ(II.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(II), this.QA(II)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(II) {
        this.size.notTaken = II
      }
      resize(II) {
        this.raw && (this.size.qz(this.plans, this.raw.baf2RxAt, II), this.QA(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const II = this.raw.baf2RxAt;
        this.plans.setStarter(II, !this.plans.showsStarter(II)), this.QA(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.QA(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.QA(this.raw)
      }
      send(II) {
        if (this.raw) {
          for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
          this.sendRequest(ZI(this.raw.baf2RxAt, II, ...sI))
        }
      }
      tap(II, RI) {
        this.raw && this.oneShots.tap(II, function(II, RI) {
          if ("start" === II) return II => 0 === (II.baf2RxFlags & LI);
          if ("odConfirm" === II) return II => 0 !== (II.baf2RxFlags & CI);
          const sI = vJ(RI);
          return II => vJ(II) !== sI
        }(II, this.raw), RI) && ("start" === II && (this.startedAt = this.now()), this.QA(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(LI, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(II, RI) {
        if (!this.raw) return;
        const sI = II === LI ? this.sendEchoed(RI ? "scram" : "start") : this.sendEchoed("od", RI ? 1 : 0);
        this.flags.set(II, RI, sI), RI && II === LI && this.throttle.assume(0, sI), this.QA(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(II) {
        this.throttle.drag(II), this.raw && this.QA(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.QA(this.raw)
      }
      subscribe(II) {
        return this.listeners.subscribe(II)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(II) {
        for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
        return this.sendRequest(ZI(this.raw.baf2RxAt, II, ...sI)), new wJ(this.now)
      }
      QA(II) {
        var RI;
        this.raw = II;
        const sI = this.flags.shown(II.baf2RxFlags),
          WI = {
            ...II,
            baf2RxFlags: sI,
            baf2RxTarget: this.throttle.shown(II.baf2RxTarget),
            baf2RxState: KJ(II, sI)
          },
          QI = this.size.shown(WI.baf2RxDims),
          TI = this.throttle.pendingFor(),
          eI = [this.throttle.pendingFor(II.baf2RxTarget), this.flags.pendingFor(II.baf2RxFlags), this.size.pendingFor(II.baf2RxDims)].some((II => null !== II)),
          gI = this.oneShots.busyIds(),
          MI = WI.baf2RxAt;
        let OI, lI, AI = null,
          cI = [Math.max(0, QI[0] - 2), Math.max(0, QI[1] - 2), Math.max(0, QI[2] - 2)];
        if (WI.baf2RxFormed) {
          const [II, RI, sI] = WI.baf2RxDims;
          cI = [Math.max(0, II - 2), Math.max(0, RI - 2), Math.max(0, sI - 2)], OI = Array.from(WI.baf2RxCells, Number), lI = `${cI.join(",")}:${WI.baf2RxCells}`
        } else {
          var zI;
          const II = null === (zI = this.plans.planAt(MI)) || void 0 === zI ? void 0 : zI.box,
            RI = II ? is(II, "reactor", ...QI) : Cs(MI, 1, ...QI, Fs("reactor", QI[0])),
            sI = this.readInterior(RI);
          AI = jg(cI, sI), OI = sI, lI = `${cI.join(",")}:${sI.join("")}`
        }(null === (RI = this.looksOf) || void 0 === RI ? void 0 : RI.key) !== lI && (this.looksOf = {
          key: lI,
          looks: ig(cI, OI)
        }), this.view = {
          status: WI,
          dims: QI,
          plan: AI,
          inner: cI,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(MI),
          odConfirmed: this.odConfirmed || 0 !== (WI.baf2RxFlags & BI),
          guide: this.plans.guideOn(),
          throttlePending: null !== TI,
          pendingFlags: this.flags.pendingMask(),
          busy: gI,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (eI || gI.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.QA(this.raw)
        }), 250))
      }
    }
    class CJ {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pJ;
        this.plans = II, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new jJ, this.redraw = null, this.size = new ZJ(RI, sI), this.oneShots = new HJ(sI)
      }
      set(II) {
        !II.baf2BatOpen && this.view && dJ(this.view.status.baf2BatAt) === dJ(II.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(II), this.QA(II)
      }
      tap(II, RI) {
        if (!this.view) return;
        const sI = rJ(this.view.status);
        this.oneShots.tap(II, (II => rJ(II) !== sI), RI) && this.QA(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(II) {
        this.size.notTaken = II
      }
      resize(II) {
        this.view && (this.size.qz(this.plans, this.view.status.baf2BatAt, II), this.QA(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.QA(this.view.status)
      }
      subscribe(II) {
        return this.listeners.subscribe(II)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      QA(II) {
        const RI = this.size.shown(II.baf2BatDims),
          sI = this.oneShots.busyIds();
        this.view = {
          status: II,
          dims: RI,
          capacity: Pg(RI, II.baf2BatDims) ? II.baf2BatCapacity : Dg(...RI),
          guide: this.plans.guideOn(),
          busy: sI
        }, this.listeners.notify(), sI.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.QA(this.view.status)
        }), 250))
      }
    }
    const FJ = "buildAFactory2Game:";

    function iJ() {
      var II;
      const RI = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!RI) return null;
      const sI = RI.querySelector(".ExitButton");
      return function(II, RI) {
        const sI = RI ? RI.left - 8 : II.right;
        return {
          left: II.left,
          top: II.top,
          width: Math.max(0, sI - II.left),
          height: II.height
        }
      }(RI.getBoundingClientRect(), null !== (II = null === sI || void 0 === sI ? void 0 : sI.getBoundingClientRect()) && void 0 !== II ? II : null)
    }
    const mJ = (0, WI.memo)((function(II) {
      let {
        store: RI
      } = II;
      const {
        t: sI
      } = (0, zQ.H)(), [QI, TI] = (0, WI.useState)((() => RI.get())), [eI, gI] = (0, WI.useState)((() => performance.now()));
      (0, WI.useEffect)((() => (TI(RI.get()), RI.subscribe((() => {
        TI(RI.get()), gI(performance.now())
      })))), [RI]);
      const {
        alarm: MI,
        boomAt: OI
      } = QI, lI = null !== MI && null !== MI.secs, [AI, cI] = (0, WI.useState)(null);
      (0, WI.useEffect)((() => {
        if (!lI) return;
        cI(iJ());
        const II = setInterval((() => {
          gI(performance.now()), cI(iJ())
        }), 250);
        return () => {
          clearInterval(II)
        }
      }), [lI]);
      const [zI, JI] = (0, WI.useState)(!1);
      return (0, WI.useEffect)((() => {
        if (OI === -1 / 0) return;
        JI(!0);
        const II = setTimeout((() => {
          JI(!1)
        }), 1300);
        return () => {
          clearTimeout(II)
        }
      }), [OI]), (0, gT.jsxs)(gT.Fragment, {
        children: [null !== MI && (0, gT.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: sI(MI.hot ? `${FJ}rxAlarmSiren` : `${FJ}rxAlarmDamaged`, {
            amount: String(MI.damage)
          })
        }), null !== MI && null !== MI.secs && (0, gT.jsx)("div", {
          className: AI ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== AI && void 0 !== AI ? AI : void 0,
          "aria-live": "assertive",
          children: sI(`${FJ}rxAlarmCountdown`, {
            amount: String((qI = MI.secs, XI = eI - MI.receivedAt, Math.max(1, Math.ceil(qI - XI / 1e3))))
          })
        }), zI && (0, gT.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var qI, XI
    }));
    class VJ {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      mX(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const sI = II.baf2RxAlarmAt.join(",");
        let WI = this.snapshot.boomAt;
        if (II.baf2RxAlarmBoom) this.byReactor.delete(sI), WI = RI;
        else if (II.baf2RxAlarmDamage <= 0) this.byReactor.delete(sI);
        else {
          var QI;
          this.byReactor.set(sI, {
            damage: II.baf2RxAlarmDamage,
            secs: null !== (QI = II.baf2RxAlarmSecs) && void 0 !== QI ? QI : null,
            hot: !0 === II.baf2RxAlarmHot,
            receivedAt: RI
          })
        }
        this.QA(WI)
      }
      retain(II) {
        let RI = !1;
        for (const sI of [...this.byReactor.keys()]) II.has(sI) || (this.byReactor.delete(sI), RI = !0);
        RI && this.QA(this.snapshot.boomAt)
      }
      has(II) {
        return this.byReactor.has(II)
      }
      get() {
        return this.snapshot
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      QA(II) {
        let RI = null;
        for (const sI of this.byReactor.values())(!RI || sI.damage > RI.damage) && (RI = sI);
        this.snapshot = {
          alarm: RI,
          boomAt: II
        };
        for (const sI of this.listeners) sI()
      }
    }
    const DJ = {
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

    function BJ(II) {
      return [II[0], II[1], II[2]]
    }

    function tJ(II) {
      return `${II[0]},${II[1]},${II[2]}`
    }
    class fJ {
      constructor(II) {
        if (this.plans = II, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var II;
            return {
              active: this.glows.flatMap((II => {
                let {
                  record: RI
                } = II;
                return RI ? [RI] : []
              })),
              log: [...null !== (II = this.devLog) && void 0 !== II ? II : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var II;
        return null !== (II = this.devLog) && void 0 !== II ? II : []
      }
      check(II, RI, sI) {
        const WI = new Set(RI.map((II => tJ(II.box.ctrl))));
        for (const eI of function(II, RI) {
            const sI = [],
              WI = new Map(II);
            II.clear();
            for (const QI of RI) {
              const RI = iz(QI.box.ctrl),
                TI = QI.formed ? QI.level : 0;
              II.set(RI, TI), TI > 0 && 0 === WI.get(RI) && sI.push(QI)
            }
            return sI
          }(this.levels, this.plans.all())) WI.has(tJ(eI.box.ctrl)) && this.show(II, eI, "on", sI);
        const QI = this.plans.lastFormed();
        if (null === QI || QI.receivedAt <= this.flashedAt) return null;
        this.flashedAt = QI.receivedAt;
        const TI = function(II, RI) {
          var sI;
          const WI = iz(II);
          return null !== (sI = RI.find((II => iz(II.box.ctrl) === WI))) && void 0 !== sI ? sI : null
        }(QI.ctrl, RI);
        return TI && this.show(II, TI, "formed", sI), TI
      }
      fade(II, RI) {
        0 !== this.glows.length && (this.glows = this.glows.filter((sI => {
          let {
            mesh: WI,
            glow: QI,
            startMs: TI,
            record: eI
          } = sI;
          const gI = (RI - TI) / DJ[QI].ms;
          return gI >= 1 ? (II.disposeGameMesh(WI), eI && (eI.endMs = RI), !1) : (II.setGameMesh(WI, {
            visibility: "formed" === QI ? 1 - gI : Math.sin(Math.PI * gI)
          }), !0)
        })))
      }
      dispose(II) {
        for (const {
            mesh: sI
          }
          of this.glows) II.disposeGameMesh(sI);
        this.glows = [], this.levels.clear();
        const RI = "undefined" !== typeof window ? window : null;
        (null === RI || void 0 === RI ? void 0 : RI.baf2Glows) === this.devAccessor && delete RI.baf2Glows
      }
      show(II, RI, sI, WI) {
        const {
          lo: QI,
          hi: TI
        } = MM(RI.box);
        let eI = null;
        this.devLog && (eI = {
          glow: sI,
          ctrl: BJ(RI.box.ctrl),
          lo: BJ(QI),
          hi: BJ(TI),
          startMs: WI,
          endMs: null
        }, this.devLog.push(eI), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(II, sI, (0, Bz.s)(QI, TI, DJ[sI].thick)),
          glow: sI,
          startMs: WI,
          record: eI
        })
      }
      build(II, RI, sI) {
        const WI = (0, Bz.o)(II, sI, {
          rgb: DJ[RI].colour,
          alpha: 1
        });
        return II.setGameMesh(WI, {
          visibility: 0
        }), WI
      }
    }
    const YJ = 1 / .6,
      UJ = {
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
        blendMode: Ag.i.Standard,
        soft: !0
      },
      GJ = {
        ...UJ,
        size: [.25, .4],
        count: 2
      };

    function uJ(II) {
      return {
        colours: [II, II],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Ag.i.Add,
        soft: !1
      }
    }
    const NJ = uJ([150, 225, 255]),
      aJ = uJ([185, 145, 255]),
      oJ = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function PJ(II) {
      const RI = HR[II];
      return null === RI.fuelSlot || NR(RI) ? oJ.includes(II) ? aJ : NJ : UJ
    }
    const yJ = {
        kind: "smokePuff"
      },
      hJ = [.2, .025, .2];

    function Iq(II, RI) {
      const [
        [sI, WI, QI],
        [TI, eI, gI]
      ] = II.colours;
      return {
        texture: II.soft ? yJ : "square_particle",
        capacity: RI,
        minLifeTime: II.life[0] / YJ,
        maxLifeTime: II.life[1] / YJ,
        minEmitPower: II.power[0] * YJ,
        maxEmitPower: II.power[1] * YJ,
        minSize: II.size[0],
        maxSize: II.size[1],
        emitRate: 0,
        gravity: [0, II.lift * YJ * YJ, 0],
        dir1: [-II.spread, 1, -II.spread],
        dir2: [II.spread, 1, II.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [sI, WI, QI, II.alpha],
          maxColor: [TI, eI, gI, II.alpha]
        }, {
          timeFraction: 1,
          minColor: [sI, WI, QI, 0],
          maxColor: [TI, eI, gI, 0]
        }],
        blendMode: II.blendMode
      }
    }
    class Rq {
      constructor(II) {
        this.fixed = II, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(II, RI, sI) {
        var WI;
        if (sI === this.lastFrame) return !1;
        this.lastFrame = sI;
        const QI = this.at;
        QI[0] = RI[0] + .5, QI[1] = RI[1] + 1.025, QI[2] = RI[2] + .5;
        const TI = null !== (WI = this.fixed) && void 0 !== WI ? WI : gI() ? GJ : UJ;
        let eI = this.particles.get(TI);
        return eI || (eI = II.createParticles(function(II) {
          return Iq(II, Math.ceil(12 * II.count * II.life[1]) + II.count)
        }(TI), {
          pos: QI,
          half: hJ
        }), this.particles.set(TI, eI)), eI.moveTo(QI), eI.emit(TI.count), !0
      }
      dispose() {
        for (const II of this.particles.values()) II.stop();
        this.particles.clear()
      }
    }
    class sq {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(II) {
        this.indexed = !0;
        for (const RI of wR) {
          const sI = PJ(RI);
          for (let WI = 1; WI <= 4; WI++) {
            const QI = II.blockNameToBlockId(`${RI}|meta|rot${WI}|Running`, !0);
            if (null === QI) continue;
            let TI = this.pufferIndexByStyle.get(sI);
            void 0 === TI && (TI = this.pufferList.push(new Rq(sI === UJ ? null : sI)) - 1, this.pufferIndexByStyle.set(sI, TI)), this.pufferIndexById[QI] = TI + 1
          }
        }
      }
      onAfterRender(II, RI) {
        this.indexed || this.index(II);
        const sI = performance.now(),
          WI = 0 === this.lastMs ? 0 : Math.min(sI - this.lastMs, 250) / 1e3;
        this.lastMs = sI, this.frame++, II.particlesEnabled() ? (this.scan(II, RI), this.puff(II, WI)) : this.sources = []
      }
      dispose() {
        for (const II of this.pufferList) II.dispose();
        this.sources = [], this.found = []
      }
      scan(II, RI) {
        0 === this.scanRow && (this.origin = [Math.floor(RI[0]) - 12, Math.floor(RI[1]) - 6, Math.floor(RI[2]) - 12]);
        const sI = Math.min(this.scanRow + 16, 325),
          [WI, QI, TI] = this.origin,
          eI = this.hits;
        eI.length = 0;
        for (let gI = this.scanRow; gI < sI; gI++) {
          const RI = WI + gI % 25,
            sI = QI + Math.floor(gI / 25);
          II.scanBlocks(RI, sI, TI, RI + 1, sI + 1, TI + 25, this.pufferIndexById, eI)
        }
        for (let gI = 0; gI < eI.length; gI += 4) {
          const II = eI[gI + 3];
          this.found.push({
            pos: [eI[gI], eI[gI + 1], eI[gI + 2]],
            Hl: II,
            puffer: this.pufferList[this.pufferIndexById[II] - 1]
          })
        }
        this.scanRow = sI, 325 === sI && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(II, RI) {
        const sI = this.sources.length;
        if (0 !== sI) {
          this.budget = Math.min(this.budget + Math.min(sI / 1.2, 12) * RI, 2);
          for (let RI = 0; RI < sI && this.budget >= 1; RI++) {
            const RI = this.sources[this.cursor % sI];
            this.cursor = (this.cursor + 1) % sI, II.getBlockId(RI.pos[0], RI.pos[1], RI.pos[2]) === RI.Hl && (RI.puffer.puff(II, RI.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Wq = {
        ...uJ([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Qq = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Tq(II) {
      return 0 === II.spots.length ? 0 : Math.min(1 * II.level, 4)
    }

    function eq(II) {
      return 0 === II.glass.length ? 0 : Math.min(.75 * II.level, 3)
    }

    function gq(II) {
      return `${II.ctrl.join(",")}:${II.rot}:${II.cu},${II.cv}:${II.w},${II.h},${II.d}`
    }

    function Mq(II, RI) {
      const sI = RI.w - 2,
        WI = RI.h - 2,
        QI = RI.d - 2,
        TI = [];
      for (let eI = 0; eI < sI * WI * QI; eI++) {
        const gI = eI % sI,
          MI = Math.floor(eI / sI) % QI,
          OI = Math.floor(eI / (sI * QI));
        if (gI > 0 && gI < sI - 1 && MI > 0 && MI < QI - 1 && OI > 0 && OI < WI - 1) continue;
        const lI = Ys(RI, Ns(RI, eI)),
          AI = QJ(II, lI);
        if (null !== AI && "Fuel Rod" === xs(AI))
          for (const RI of Qq) {
            const sI = [lI[0] + RI[0], lI[1] + RI[1], lI[2] + RI[2]];
            lq(II, sI) && TI.push(Aq(sI, RI))
          }
      }
      return TI
    }

    function Oq(II, RI) {
      const {
        lo: sI,
        hi: WI
      } = MM(RI), QI = [];
      for (let TI = sI[0]; TI < WI[0]; TI++)
        for (let RI = sI[1]; RI < WI[1]; RI++) {
          const eI = TI === sI[0] || TI === WI[0] - 1 || RI === sI[1] || RI === WI[1] - 1 ? 1 : Math.max(1, WI[2] - 1 - sI[2]);
          for (let gI = sI[2]; gI < WI[2]; gI += eI) {
            const eI = [TI, RI, gI];
            if (!lq(II, eI)) continue;
            const MI = TI === sI[0] ? Qq[1] : TI === WI[0] - 1 ? Qq[0] : gI === sI[2] ? Qq[5] : gI === WI[2] - 1 ? Qq[4] : RI === sI[1] ? Qq[3] : Qq[2];
            QI.push(Aq(eI, MI))
          }
        }
      return QI
    }

    function lq(II, RI) {
      const sI = QJ(II, RI);
      return null !== sI && "Reactor Glass" === xs(sI)
    }

    function Aq(II, RI) {
      return [
        [II[0] + .5 + .55 * RI[0], II[1] + .5 + .55 * RI[1], II[2] + .5 + .55 * RI[2]],
        [0 === RI[0] ? .4 : .02, 0 === RI[1] ? .4 : .02, 0 === RI[2] ? .4 : .02]
      ]
    }
    class cq {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(II, RI, sI, WI) {
        const QI = [],
          TI = new Set;
        for (const OI of RI) {
          var eI, gI, MI;
          const {
            box: RI
          } = OI;
          if ("reactor" !== OI.kind || OI.level <= 0 || (RI.ctrl[0] - sI[0]) ** 2 + (RI.ctrl[1] - sI[1]) ** 2 + (RI.ctrl[2] - sI[2]) ** 2 > 576) continue;
          const lI = gq(RI);
          TI.add(lI);
          let AI = this.spots.get(lI);
          if ((!AI || WI - AI.at > 3e3) && (AI = {
              at: WI,
              spots: Mq(II, RI),
              glass: Oq(II, RI)
            }, this.spots.set(lI, AI)), 0 === AI.spots.length && 0 === AI.glass.length) continue;
          const cI = this.sparking.find((II => II.key === lI));
          QI.push({
            key: lI,
            level: OI.level,
            spots: AI.spots,
            glass: AI.glass,
            budget: null !== (eI = null === cI || void 0 === cI ? void 0 : cI.budget) && void 0 !== eI ? eI : 0,
            cursor: null !== (gI = null === cI || void 0 === cI ? void 0 : cI.cursor) && void 0 !== gI ? gI : 0,
            glassBudget: null !== (MI = null === cI || void 0 === cI ? void 0 : cI.glassBudget) && void 0 !== MI ? MI : 0
          })
        }
        for (const OI of this.spots.keys()) TI.has(OI) || this.spots.delete(OI);
        this.sparking = QI
      }
      emit(II, RI, sI) {
        var WI;
        if (0 === this.sparking.length || !II.particlesEnabled() || sI === this.lastFrame) return;
        this.lastFrame = sI;
        let QI = 0,
          TI = 0;
        for (const JI of this.sparking) QI += Tq(JI), TI += eq(JI);
        const eI = QI > 8 ? 8 / QI : 1,
          gI = TI > 6 ? 6 / TI : 1;
        let MI, OI = null,
          lI = null;
        for (const JI of this.sparking) JI.budget = Math.min(JI.budget + Tq(JI) * eI * RI, 2), JI.budget >= 1 && (!OI || JI.budget > OI.budget) && (OI = JI), JI.glassBudget = Math.min(JI.glassBudget + eq(JI) * gI * RI, 2), JI.glassBudget >= 1 && (!lI || JI.glassBudget > lI.glassBudget) && (lI = JI);
        if (OI) OI.budget--, MI = OI.spots[OI.cursor++ % OI.spots.length];
        else {
          if (!lI) return;
          lI.glassBudget--, MI = lI.glass[Math.floor(Math.random() * lI.glass.length)]
        }
        const [AI, cI] = MI, zI = null !== (WI = this.emitter) && void 0 !== WI ? WI : this.create(II, AI, cI);
        zI.moveTo(AI, cI), zI.emit(Wq.count)
      }
      dispose() {
        var II;
        null === (II = this.emitter) || void 0 === II || II.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(II, RI, sI) {
        const WI = Math.ceil(14 * Wq.count * Wq.life[1]) + Wq.count;
        return this.emitter = II.createParticles(Iq(Wq, WI), {
          pos: RI,
          half: sI
        }), this.emitter
      }
    }
    const zq = [2, 3.2],
      Jq = 1 / 3,
      qq = 1 / .6,
      Xq = {
        texture: yJ,
        capacity: Math.ceil(18 * zq[1]) + 4,
        minLifeTime: zq[0] / qq,
        maxLifeTime: zq[1] / qq,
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
        blendMode: Ag.i.Standard
      };
    class wq {
      constructor(II) {
        this.plans = II, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new cq, this.frame = 0, this.outline = new fJ(II)
      }
      onAfterRender(II, RI, sI) {
        const WI = performance.now(),
          QI = 0 === this.lastMs ? 0 : Math.min(WI - this.lastMs, 250) / 1e3;
        if (this.lastMs = WI, this.outline.fade(II, WI), this.puff(II, QI, sI), this.sparks.emit(II, QI, this.frame++), WI - this.lastCheckMs < 150) return;
        this.lastCheckMs = WI;
        const TI = this.plans.all().filter((II => II.formed && Eq(II.box.ctrl, sI) <= 4096));
        this.plumes = TI.filter((II => "reactor" === II.kind && II.level > 0)).map((II => ({
          box: II.box,
          level: II.level
        }))), this.updateHums(II, RI, TI, sI), this.sparks.update(II, TI, sI, WI), this.chimeFormed(II, RI, TI, WI)
      }
      dispose(II) {
        var RI;
        this.outline.dispose(II), null === (RI = this.steam) || void 0 === RI || RI.dispose(), this.steam = null, this.sparks.dispose();
        for (const sI of this.hums.values()) sI.stop();
        this.hums.clear()
      }
      chimeFormed(II, RI, sI, WI) {
        const QI = this.outline.check(II, sI, WI);
        QI && II.playSound(RI, "exp_levelup", .6, 1, {
          Ie: [QI.box.ctrl[0] + .5, QI.box.ctrl[1], QI.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(II, RI, sI) {
        const WI = this.plumes;
        if (0 === WI.length || !II.particlesEnabled()) return void(this.plumeBudget = 0);
        const QI = WI.reduce(((II, RI) => II + 3 * RI.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + QI * RI, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let TI = this.plumeCursor % (QI / 3);
        this.plumeCursor++;
        let eI = WI[0];
        for (const AI of WI) {
          if (TI < AI.level) {
            eI = AI;
            break
          }
          TI -= AI.level
        }
        const {
          lo: gI,
          hi: MI
        } = MM(eI.box);
        if (function(II, RI, sI) {
            const WI = Math.max(II[0] - sI[0], 0, sI[0] - RI[0]),
              QI = Math.max(II[2] - sI[2], 0, sI[2] - RI[2]);
            return Math.hypot(WI, sI[1] - RI[1], QI)
          }(gI, MI, sI) < 6 && Math.random() > Jq) return;
        const OI = [(gI[0] + MI[0]) / 2, MI[1] + .05, (gI[2] + MI[2]) / 2],
          lI = [(MI[0] - gI[0]) / 2 - .5, .05, (MI[2] - gI[2]) / 2 - .5];
        this.steam ??= II.createParticles(Xq, {
          pos: OI,
          half: lI
        }), this.steam.moveTo(OI, lI), this.steam.emit(1)
      }
      updateHums(II, RI, sI, WI) {
        const QI = new Map;
        for (const eI of sI) "reactor" === eI.kind && eI.level > 0 && Eq(eI.box.ctrl, WI) <= 576 && QI.set(`${TI=eI.box.ctrl,`${TI[0]},${TI[1]},${TI[2]}`}:${eI.level}`, eI);
        var TI;
        for (const [eI, gI] of this.hums) QI.has(eI) || (gI.stop(), this.hums.delete(eI));
        for (const [eI, gI] of QI) {
          if (this.hums.has(eI)) continue;
          const {
            lo: sI,
            hi: WI
          } = MM(gI.box), QI = [(sI[0] + WI[0]) / 2, sI[1], (sI[2] + WI[2]) / 2], TI = II.playSound(RI, "rocketEngineLoop", .08 + .06 * gI.level, .55, {
            Ie: QI,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          TI && this.hums.set(eI, TI)
        }
      }
    }

    function Eq(II, RI) {
      return (II[0] - RI[0]) ** 2 + (II[1] - RI[1]) ** 2 + (II[2] - RI[2]) ** 2
    }
    class kq {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      mX(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const WI = [II.baf2BombAt[0], II.baf2BombAt[1], II.baf2BombAt[2]],
          QI = II.baf2BombR;
        if (II.baf2BombBoom) {
          const II = Math.hypot(RI[0] - WI[0], RI[1] - WI[1], RI[2] - WI[2]);
          this.QA({
            fuse: null,
            blast: {
              at: WI,
              r: QI,
              receivedAt: sI,
              distance: II,
              flash: II <= 3 * QI
            }
          })
        } else this.QA({
          ...this.snapshot,
          fuse: II.baf2BombMs > 0 ? {
            at: WI,
            r: QI,
            endsAt: sI + II.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      QA(II) {
        this.snapshot = II;
        for (const RI of this.listeners) RI()
      }
    }
    const bq = (0, WI.memo)((function(II) {
      var RI;
      let {
        store: sI
      } = II;
      const {
        t: QI
      } = (0, zQ.H)(), [TI, eI] = (0, WI.useState)((() => sI.get())), [gI, MI] = (0, WI.useState)((() => performance.now()));
      (0, WI.useEffect)((() => (eI(sI.get()), sI.subscribe((() => {
        eI(sI.get()), MI(performance.now())
      })))), [sI]);
      const {
        fuse: OI,
        blast: lI
      } = TI;
      (0, WI.useEffect)((() => {
        if (!OI) return;
        const II = setInterval((() => {
          MI(performance.now())
        }), 250);
        return () => {
          clearInterval(II)
        }
      }), [OI]);
      const [AI, cI] = (0, WI.useState)(!1);
      (0, WI.useEffect)((() => {
        if (null === lI || void 0 === lI || !lI.flash) return;
        cI(!0);
        const II = setTimeout((() => {
          cI(!1)
        }), 2500);
        return () => {
          clearTimeout(II)
        }
      }), [lI]);
      const zI = OI ? function(II, RI) {
        return II.endsAt <= RI ? 0 : Math.ceil((II.endsAt - RI) / 1e3)
      }(OI, gI) : 0;
      return (0, gT.jsxs)(gT.Fragment, {
        children: [zI > 0 && (0, gT.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: QI("buildAFactory2Game:bombCountdown", {
            amount: String(zI),
            radius: String(null !== (RI = null === OI || void 0 === OI ? void 0 : OI.r) && void 0 !== RI ? RI : 0)
          })
        }), AI && (0, gT.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function xq(II) {
      const RI = Math.min(4, Math.max(1, II / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * II / 4)),
        capSpread: Math.min(5 * II / 8, 24 * RI),
        capThick: 6 * RI,
        stemHalfWidth: 3 * RI,
        puffScale: RI
      }
    }
    class Sq {
      constructor() {
        this.GO = !1
      }
      hold(II) {
        II.getCameraFar() < 1e3 && (II.setCameraFar(1e3), this.GO = !0)
      }
      release(II) {
        this.GO && (this.GO = !1, II.setCameraFar(null))
      }
    }
    const Hq = 1 / .6,
      pq = [.2, .1, .2],
      vq = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Kq = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Ag.i.Standard,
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
      rq = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Ag.i.Standard,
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
      dq = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Ag.i.Standard,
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
      jq = {
        texture: yJ,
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
        blendMode: Ag.i.Add
      };
    class nq {
      constructor(II) {
        this.store = II, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Sq, this.timers = []
      }
      onAfterRender(II, RI) {
        const sI = performance.now(),
          WI = 0 === this.lastMs ? 0 : Math.min(sI - this.lastMs, 250) / 1e3;
        this.lastMs = sI;
        const {
          fuse: QI,
          blast: TI
        } = this.store.get();
        null !== TI && TI !== this.shownBlast && (this.shownBlast = TI, this.startBlast(II, RI, TI, sI));
        const eI = II.particlesEnabled();
        null !== QI && QI.endsAt > sI && eI ? this.emitBeacon(II, QI, WI, sI) : this.beaconBudget = 0, null !== this.cloud && (sI - this.cloud.startMs > 33e3 ? this.disposeCloud(II) : (this.far.hold(II), eI && this.emitCloud(II, WI, sI)))
      }
      dispose(II) {
        var RI;
        null === (RI = this.beacon) || void 0 === RI || RI.dispose(), this.beacon = null, this.disposeCloud(II);
        for (const sI of this.timers) clearTimeout(sI);
        this.timers.length = 0
      }
      emitBeacon(II, RI, sI, WI) {
        const QI = RI.endsAt - WI < 5e3 ? 350 : 1e3,
          TI = .5 + .5 * Math.sin(2 * Math.PI * WI / QI);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * TI * sI, 4), this.beaconBudget < 1) return;
        const eI = Math.floor(this.beaconBudget);
        this.beaconBudget -= eI;
        const [gI, MI, OI] = RI.at, lI = [gI + .5, MI + 1.1, OI + .5];
        this.beacon ??= II.createParticles(jq, {
          pos: lI,
          half: pq
        }), this.beacon.moveTo(lI), this.beacon.emit(eI)
      }
      startBlast(II, RI, sI, WI) {
        var QI;
        null === (QI = this.beacon) || void 0 === QI || QI.dispose(), this.beacon = null, this.disposeCloud(II);
        const TI = (0, Og.isMobile)() ? .5 : 1;
        this.streams = [Kq, rq, dq].map((II => {
          const RI = Math.round(II.count * TI);
          return {
            spec: II,
            particles: null,
            rate: RI / ((II.toMs - II.fromMs) / 1e3),
            budget: 0,
            left: RI
          }
        })), this.cloud = {
          blast: sI,
          startMs: WI
        };
        const eI = Math.max(.25, 1 - sI.distance / (6 * sI.r)),
          gI = sI.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [sI, WI, QI] of vq) Lq(II, RI, sI, eI * WI, QI)
        }), gI))
      }
      emitCloud(II, RI, sI) {
        const {
          blast: WI,
          startMs: QI
        } = this.cloud, TI = sI - QI, [eI, gI, MI] = WI.at, OI = xq(WI.r);
        for (const lI of this.streams) {
          const {
            spec: sI
          } = lI;
          if (lI.left <= 0 || TI < sI.fromMs) continue;
          lI.budget += lI.rate * RI;
          const QI = Math.min(Math.floor(lI.budget), lI.left);
          if (QI < 1) continue;
          lI.budget -= QI, lI.left -= QI;
          const AI = lI.particles ??= this.createStream(II, sI, WI);
          if (sI === Kq) {
            const II = OI.stemHalfWidth;
            AI.moveTo([eI, gI + 1, MI], [II, 1, II])
          } else if (sI === rq) {
            const II = OI.capSpread * Math.min(1, (TI - sI.fromMs) / 3e3),
              RI = Math.sqrt(Math.random()),
              WI = 2 * Math.random() * Math.PI,
              QI = Math.cos(WI) * RI,
              lI = Math.sin(WI) * RI,
              cI = eI + QI * II,
              zI = MI + lI * II,
              JI = OI.capThick,
              qI = gI + OI.capHeight + JI * (1 - RI * RI) * 2;
            AI.setDirections([.7 * QI, .05, .7 * lI], [QI, .2, lI]), AI.moveTo([cI, qI, zI], [JI, JI, JI])
          } else {
            this.ringAngle += 2.39996;
            const II = Math.cos(this.ringAngle),
              RI = Math.sin(this.ringAngle);
            AI.setDirections([II, .05, RI], [II, .1, RI]), AI.moveTo([eI + 2 * II, gI + .5, MI + 2 * RI], [0, .5, 0])
          }
          AI.emit(QI)
        }
      }
      createStream(II, RI, sI) {
        const {
          r: WI
        } = sI, QI = Math.max(RI.life[0], WI / 25), TI = RI === dq ? [.9 * QI, QI] : RI.life, eI = xq(WI), gI = RI === dq ? 1 : eI.puffScale, MI = {
          texture: yJ,
          capacity: RI.count + 4,
          minLifeTime: TI[0] / Hq,
          maxLifeTime: TI[1] / Hq,
          minSize: RI.size[0] * gI,
          maxSize: RI.size[1] * gI,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, RI.gravity * Hq * Hq, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: RI.from[0],
            maxColor: RI.from[1]
          }, {
            timeFraction: .6,
            minColor: Zq(RI.from[0], RI.to[0]),
            maxColor: Zq(RI.from[1], RI.to[1])
          }, {
            timeFraction: 1,
            minColor: RI.to[0],
            maxColor: RI.to[1]
          }],
          blendMode: RI.blend
        };
        if (RI === Kq) {
          const II = eI.capHeight / ((TI[0] + TI[1]) / 2);
          MI.minEmitPower = .9 * II * Hq, MI.maxEmitPower = 1.05 * II * Hq, MI.dir1 = [-.1, 1, -.1], MI.dir2 = [.1, 1, .1]
        } else RI === rq ? (MI.minEmitPower = 1.2, MI.maxEmitPower = 2, MI.dir1 = [-1, .05, -1], MI.dir2 = [1, .2, 1]) : (MI.minEmitPower = 39.583333333333336, MI.maxEmitPower = 41.66666666666667, MI.dir1 = [1, 0, 0], MI.dir2 = [1, 0, 0]);
        return II.createParticles(MI, {
          pos: sI.at
        })
      }
      disposeCloud(II) {
        for (const sI of this.streams) {
          var RI;
          null === (RI = sI.particles) || void 0 === RI || RI.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(II)
      }
    }

    function Zq(II, RI) {
      return [(II[0] + RI[0]) / 2, (II[1] + RI[1]) / 2, (II[2] + RI[2]) / 2, .75 * II[3]]
    }

    function Lq(II, RI, sI, WI, QI) {
      try {
        II.playSound(RI, sI, WI, QI)
      } catch (TI) {
        console.error(TI)
      }
    }
    const Cq = {
        capacity: 720,
        perS: 100
      },
      Fq = {
        capacity: 320,
        perS: 44
      };
    class iq {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(II, RI) {
        this.zone = {
          centre: [...II.centre],
          r: II.r,
          band: II.band ? [II.band[0], II.band[1]] : void 0
        }, this.endsAt = RI
      }
      stop() {
        this.zone = null
      }
      mX(II, RI) {
        const {
          baf2FalloutMs: sI,
          baf2FalloutAt: WI,
          baf2FalloutR: QI,
          baf2FalloutY: TI
        } = II;
        sI > 0 && WI && void 0 !== QI ? this.start({
          centre: WI,
          r: QI,
          band: TI
        }, RI + sI) : this.stop()
      }
      perS(II, RI, sI) {
        const WI = this.zone;
        if (!WI) return 0;
        const QI = this.endsAt - II;
        return QI <= 0 ? (this.zone = null, 0) : WI.band && (RI[1] < WI.band[0] || RI[1] > WI.band[1]) || Math.hypot(RI[0] - WI.centre[0], RI[2] - WI.centre[2]) > WI.r ? 0 : sI.perS * Math.min(1, QI / 5e3)
      }
    }
    const mq = [5, 7],
      Vq = [24, 8, 24],
      Dq = .5,
      Bq = 1 / .6,
      tq = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class fq {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Og.isMobile)();
        this.state = new iq, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(II) {
          return II ? Fq : Cq
        }(II)
      }
      startFallout(II, RI) {
        this.state.start(II, RI)
      }
      stopFallout() {
        this.state.stop()
      }
      mX(II) {
        this.state.mX(II, performance.now())
      }
      onAfterRender(II, RI) {
        var sI;
        const WI = performance.now(),
          QI = 0 === this.lastMs ? 0 : Math.min(WI - this.lastMs, 250) / 1e3;
        this.lastMs = WI;
        const TI = this.state.perS(WI, RI, this.tier);
        if (TI <= 0 || !II.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + TI * QI, TI / 4);
        const eI = Math.floor(this.budget);
        if (eI < 1) return;
        this.budget -= eI;
        const gI = this.at;
        gI[0] = RI[0], gI[1] = RI[1] + 12, gI[2] = RI[2];
        const MI = null !== (sI = this.systems) && void 0 !== sI ? sI : this.create(II, gI),
          OI = this.amounts;
        OI[0] = 0, OI[1] = 0;
        for (let lI = 0; lI < eI; lI++) OI[Math.random() < .3 ? 1 : 0]++;
        for (let lI = 0; lI < MI.length; lI++) OI[lI] > 0 && (MI[lI].moveTo(gI, Vq), MI[lI].emit(OI[lI]))
      }
      dispose() {
        for (const RI of null !== (II = this.systems) && void 0 !== II ? II : []) {
          var II;
          RI.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(II, RI) {
        return this.systems = tq.map((sI => {
          let {
            rgba: [WI, QI, TI, eI],
            share: gI
          } = sI;
          const MI = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * gI),
            minLifeTime: mq[0] / Bq,
            maxLifeTime: mq[1] / Bq,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Dq, -1, Dq],
            colorGradients: [{
              timeFraction: 0,
              minColor: [WI, QI, TI, 0]
            }, {
              timeFraction: .15,
              minColor: [WI, QI, TI, eI]
            }, {
              timeFraction: .8,
              minColor: [WI, QI, TI, eI]
            }, {
              timeFraction: 1,
              minColor: [WI, QI, TI, 0]
            }],
            blendMode: Ag.i.Standard
          };
          return II.createParticles(MI, {
            pos: RI,
            half: Vq
          })
        })), this.systems
      }
    }
    const Yq = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Uq(II) {
      const RI = /\|rot(\d)/.exec(II);
      return Yq[RI ? Number(RI[1]) : 1]
    }
    var Gq = sI(735),
      uq = sI(41656);
    const Nq = new Set(Gq.j);

    function aq(II) {
      if (-2 !== II.count) return null;
      const RI = PI(II.item);
      return null !== RI && Nq.has(RI) ? RI : null
    }

    function oq(II) {
      const {
        width: RI,
        height: sI
      } = (0, uq.c)(II).hitBoxDimensions;
      return .55 / Math.max(RI, sI)
    }

    function Pq(II, RI, sI) {
      if (!sI) return !1;
      const WI = II[0] + .5 - RI[0],
        QI = II[1] + .5 - RI[1],
        TI = II[2] + .5 - RI[2];
      return WI * WI + QI * QI + TI * TI <= 576
    }

    function yq(II, RI) {
      return Math.atan2(II[0], II[2]) + Math.PI + RI
    }

    function hq(II, RI) {
      const sI = 2 * Math.PI;
      return (II + sI * RI / 1e4) % sI
    }
    class IX {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = II, this.now = RI, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = II.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(II, RI) {
        if (0 === this.farms.size) return;
        const sI = this.now(),
          WI = Number.isNaN(this.frameMs) ? 0 : Math.min(sI - this.frameMs, 100);
        this.frameMs = sI, sI - this.checkedMs >= 1e3 && (this.checkedMs = sI, this.check(II, RI));
        for (const QI of this.farms.values()) QI.shown && QI.running && null !== QI.model && WI > 0 && (QI.spin = hq(QI.spin, WI), QI.model.setPose(QI.feet, yq(QI.front, QI.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const II of this.farms.values()) this.drop(II);
        this.farms.clear()
      }
      sync() {
        const II = new Set;
        for (const RI of this.labels.list()) {
          const sI = aq(RI);
          if (null === sI) continue;
          II.add(RI.key);
          const WI = this.farms.get(RI.key);
          if ((null === WI || void 0 === WI ? void 0 : WI.mob) === sI) continue;
          WI && this.drop(WI);
          const [QI, TI, eI] = RI.pos;
          this.farms.set(RI.key, {
            pos: RI.pos,
            feet: [QI + .5, TI + 1, eI + .5],
            mob: sI,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [RI, sI] of this.farms) II.has(RI) || (this.drop(sI), this.farms.delete(RI));
        this.checkedMs = -1 / 0
      }
      check(II, RI) {
        for (const sI of this.farms.values()) {
          const [WI, QI, TI] = sI.pos, eI = QJ(II, sI.pos);
          null !== eI && xs(eI) === YI && Pq(sI.pos, RI, "Air" === QJ(II, [WI, QI + 1, TI])) ? (sI.running = eI.endsWith("|Running"), sI.front = Uq(eI), null === sI.model && (sI.model = II.createMobModel(sI.mob, oq(sI.mob)), null === sI.model) || (sI.model.setPose(sI.feet, yq(sI.front, sI.spin)), sI.shown || (sI.model.setVisible(!0), sI.shown = !0))) : (sI.shown && null !== sI.model && sI.model.setVisible(!1), sI.shown = !1)
        }
      }
      drop(II) {
        var RI;
        null === (RI = II.model) || void 0 === RI || RI.dispose(), II.model = null, II.shown = !1
      }
    }
    class RX {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(II) {
        var RI;
        this.island = II.baf2ColIsland, this.islandSite = (RI = II.baf2ColSite) && 8 === RI.length ? {
          spawnXZ: [RI[0], RI[1]],
          coreXZ: [RI[2], RI[3]],
          minXZ: [RI[4], RI[5]],
          maxXZ: [RI[6], RI[7]]
        } : null, this.views = II.baf2ColList.map((II => ({
          entry: lR(II)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(II) {
        this.status = II, this.emit()
      }
      onOpen(II) {
        this.openHeld = II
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
        return this.views.map((II => II.entry))
      }
      entryAtRoot(II) {
        var RI;
        return null === (RI = this.views.find((RI => {
          let {
            entry: sI
          } = RI;
          return sI.focus[0] === II[0] && sI.focus[1] === II[1] + 1 && sI.focus[2] === II[2]
        }))) || void 0 === RI ? void 0 : RI.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(II, RI) {
        return zM(this.entries(), II, RI)
      }
      lookSource() {
        return {
          handles: II => QW(II) >= 0 || TW(II),
          line: (II, RI) => this.lookLine(II, RI),
          version: () => this.beamsVersion
        }
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const II of this.listeners) II()
      }
    }
    const sX = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((II => II / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((II => [II, II + 1, II + 2, II, II + 2, II + 3]))
    };

    function WX(II, RI, sI, WI, QI, TI, eI) {
      let gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const MI = Math.cos(gI),
        OI = Math.sin(gI),
        lI = II.positions.length / 3,
        {
          positions: AI,
          indices: cI
        } = sX;
      for (let zI = 0; zI < AI.length; zI += 3) {
        const gI = AI[zI] * QI,
          lI = AI[zI + 2] * eI;
        II.positions.push(RI + gI * MI + lI * OI, sI + AI[zI + 1] * TI, WI - gI * OI + lI * MI)
      }
      for (const zI of cI) II.indices.push(lI + zI)
    }

    function QX(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return RI < 1 ? {
        rgb: II,
        alpha: RI
      } : {
        rgb: II,
        alpha: 1,
        opaque: !0
      }
    }
    class TX {
      constructor(II, RI) {
        this.style = II, this.perSource = RI, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(II) {
        this.sources = II, 0 === II.length && (this.budget = 0)
      }
      nA(II, RI, sI) {
        const WI = this.sources.length;
        if (0 !== WI) {
          var QI, TI;
          this.budget = Math.min(this.budget + (QI = WI, TI = this.perSource, Math.min(QI * TI, rM) * RI), 2);
          for (let RI = 0; RI < WI && this.budget >= 1; RI++) {
            const RI = this.sources[this.cursor % WI];
            this.cursor = (this.cursor + 1) % WI;
            if (!(Math.max(Math.abs(RI.x - sI[0]), Math.abs(RI.y - sI[1]), Math.abs(RI.z - sI[2])) > 32)) return this.puff(II, RI), void this.budget--
          }
        }
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.dispose(), this.particles = null, this.sources = []
      }
      puff(II, RI) {
        let {
          x: sI,
          y: WI,
          z: QI,
          h: TI,
          faces: eI
        } = RI;
        const gI = function(II, RI, sI, WI, QI) {
            const [TI, eI, gI] = QI[Math.floor(Math.random() * QI.length)], MI = .04, OI = (II, RI, sI) => II > 0 ? RI + sI + MI : II < 0 ? RI - MI : RI + .1, lI = (II, RI, sI) => II > 0 ? RI + sI + MI : II < 0 ? RI - MI : RI + sI - .1, AI = [OI(TI, II, 1), OI(eI, RI, WI), OI(gI, sI, 1)], cI = [lI(TI, II, 1), lI(eI, RI, WI), lI(gI, sI, 1)];
            return {
              pos: [(AI[0] + cI[0]) / 2, (AI[1] + cI[1]) / 2, (AI[2] + cI[2]) / 2],
              half: [(cI[0] - AI[0]) / 2, (cI[1] - AI[1]) / 2, (cI[2] - AI[2]) / 2],
              out: [TI, eI, gI]
            }
          }(sI, WI, QI, TI, eI),
          {
            style: MI
          } = this,
          OI = this.particles ??= II.createParticles(Iq(MI, Math.ceil(MI.count * rM * MI.life[1]) + 4), gI);
        OI.moveTo(gI.pos, gI.half);
        const [lI, AI, cI] = gI.out, zI = MI.spread;
        OI.setDirections([lI - zI, .6 + AI, cI - zI], [lI + zI, 1 + AI, cI + zI]), OI.emit(MI.count)
      }
    }
    const eX = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class gX {
      constructor() {
        this.green = new TX(jM.green, vM), this.pink = new TX(jM.pink, KM), this.colliders = [], this.lastMs = 0
      }
      setSources(II) {
        this.colliders = II;
        const RI = [],
          sI = [];
        for (const WI of II) {
          const [II, QI, TI] = WI.focus;
          RI.push({
            x: II,
            y: QI - 1,
            z: TI,
            h: 2,
            faces: eX
          });
          for (let RI = 0; RI < 4; RI++) {
            if (!WI.live[RI]) continue;
            const [II, QI, TI] = MW(WI.focus, RI, ys.LASER_D), [eI, , gI] = gW[RI], MI = eX.filter((II => II[0] !== eI || II[2] !== gI || 0 !== II[1]));
            sI.push({
              x: II,
              y: QI,
              z: TI,
              h: 1,
              faces: MI
            })
          }
        }
        this.green.setSources(RI), this.pink.setSources(sI)
      }
      onAfterRender(II) {
        const RI = performance.now(),
          sI = 0 === this.lastMs ? 0 : Math.min(RI - this.lastMs, 250) / 1e3;
        if (this.lastMs = RI, 0 === this.colliders.length || !II.particlesEnabled()) return;
        const WI = II.getCameraPosition();
        this.green.nA(II, sI, WI), this.pink.nA(II, sI, WI)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const MX = 1.04,
      OX = QX([1, 120 / 255, 220 / 255]),
      lX = QX([1, .25, .25], .35);
    class AX {
      constructor(II) {
        this.store = II, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new gX
      }
      onAfterRender(II) {
        this.store.version() !== this.builtVersion && this.rebuild(II);
        const RI = performance.now();
        for (const sI of this.beams) {
          const WI = 1 + .35 * Math.sin(RI / 700 * Math.PI * 2 + sI.phase);
          II.setGameMesh(sI.mesh, {
            scale: [sI.alongX ? 1 : WI, WI, sI.alongX ? WI : 1]
          })
        }
        this.glow.onAfterRender(II)
      }
      dispose(II) {
        this.clear(II), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(II) {
        this.clear(II), this.builtVersion = this.store.version();
        const RI = [];
        for (const {
            entry: sI
          }
          of this.store.colliders()) sI.on && sI.live.some(Boolean) && (this.addBeams(II, sI), RI.push(sI)), sI.blockers.length > 0 && this.addMarkers(II, sI);
        this.glow.setSources(RI)
      }
      addBeams(II, RI) {
        const [sI, WI, QI] = RI.focus, TI = pM - .25, eI = (.25 + pM) / 2;
        for (let gI = 0; gI < 4; gI++) {
          if (!RI.live[gI]) continue;
          const [MI, , OI] = gW[gI], lI = 0 !== MI, AI = {
            positions: [],
            indices: []
          };
          WX(AI, 0, 0, 0, lI ? TI : .2, .2, lI ? .2 : TI);
          const cI = [sI + .5 + MI * eI, WI + .5, QI + .5 + OI * eI],
            zI = II.createGameMesh(AI, OX, cI);
          this.meshes.push(zI), this.beams.push({
            mesh: zI,
            alongX: lI,
            phase: gI * Math.PI / 2
          })
        }
      }
      addMarkers(II, RI) {
        const sI = RI.blockers[0],
          WI = {
            positions: [],
            indices: []
          };
        for (const [QI, TI, eI] of RI.blockers) WX(WI, QI - sI[0] + .5, TI - sI[1] + .5, eI - sI[2] + .5, MX, MX, MX);
        this.meshes.push(II.createGameMesh(WI, lX, sI))
      }
      clear(II) {
        for (const RI of this.meshes) II.disposeGameMesh(RI);
        this.meshes = [], this.beams = []
      }
    }
    const cX = [.56, .83, 1],
      zX = [1, .73, .08],
      JX = [1, .25, .25],
      qX = [.85, .85, .85],
      XX = [.3, .45, .6];

    function wX(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const eI = QI / 2,
        gI = QI + TI;
      for (const MI of [-eI, eI])
        for (const QI of [-eI, eI]) WX(II, RI, sI + MI, WI + QI, gI, TI, TI), WX(II, RI + MI, sI, WI + QI, TI, gI, TI), WX(II, RI + MI, sI + QI, WI, TI, TI, gI)
    }

    function EX(II) {
      return RI => II.isBlockInLoadedChunk(RI[0], RI[1], RI[2]) && 0 === II.getBlockId(RI[0], RI[1], RI[2])
    }

    function kX(II) {
      return II.map((II => {
        let {
          free: RI,
          blocked: sI,
          gaps: WI,
          supports: QI
        } = II;
        return `${RI.join(";")}|${sI.join(";")}|${WI.join(";")}|${QI.join(";")}`
      })).join("/")
    }

    function bX(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const TI = RI[0],
        eI = {
          positions: [],
          indices: []
        };
      for (const [gI, MI, OI] of RI) wX(eI, gI - TI[0] + .5, MI - TI[1] + .5, OI - TI[2] + .5, WI, QI);
      return II.createGameMesh(eI, sI, TI)
    }
    class xX {
      constructor(II) {
        this.store = II, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(II, RI, sI) {
        var WI;
        const QI = null === (WI = II.VQI(RI)) || void 0 === WI ? void 0 : WI.name;
        if (QI !== IW && QI !== hs) return void("" !== this.shownKey && this.show(II, "", []));
        const TI = performance.now();
        if (TI - this.lastCheckMs >= 200 && (this.lastCheckMs = TI, QI === IW ? this.check(II, sI) : this.preview(II, sI)), this.pulses.length > 0) {
          const RI = 1 + .12 * Math.sin(TI / 1e3 * 1.25 * Math.PI * 2),
            sI = [RI, RI, RI];
          for (const WI of this.pulses) II.setGameMesh(WI, {
            scale: sI
          })
        }
      }
      dispose(II) {
        this.clear(II), this.shownKey = ""
      }
      check(II, RI) {
        const sI = EX(II),
          WI = [];
        for (const {
            entry: TI
          }
          of this.store.colliders()) {
          TI.focus.every(((II, sI) => Math.abs(II + .5 - RI[sI]) <= ys.GHOST_REACH)) && WI.push(HM(TI, sI))
        }
        const QI = kX(WI);
        QI !== this.shownKey && this.show(II, QI, WI)
      }
      preview(II, RI) {
        const sI = II.getTargetedBlock(),
          WI = sI ? [sI.lX[0], sI.lX[1], sI.lX[2]] : null,
          QI = null !== WI && WI.every(((II, sI) => Math.abs(II + .5 - RI[sI]) <= 8)),
          TI = this.store.site(),
          eI = QI && TI ? function(II, RI, sI) {
            const WI = eW(II);
            if (!WI.every(RI)) return null;
            const QI = AW(II, sI);
            return {
              column: WI,
              spots: HM({
                focus: WI[1],
                lasers: [!1, !1, !1, !1],
                open: QI,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, RI),
              fits: QI.filter(Boolean).length >= ys.MIN_SPOTS
            }
          }(WI, EX(II), TI) : null,
          gI = eI ? [eI.spots] : [],
          MI = eI ? `preview ${WI.join(",")}|${eI.fits}|${kX(gI)}` : "";
        var OI, lI;
        MI !== this.shownKey && this.show(II, MI, gI, null !== (OI = null === eI || void 0 === eI ? void 0 : eI.column) && void 0 !== OI ? OI : [], null === (lI = null === eI || void 0 === eI ? void 0 : eI.fits) || void 0 === lI || lI)
      }
      show(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          QI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(II), this.shownKey = RI, WI.length > 0 && this.meshes.push(bX(II, WI, QX(QI ? qX : JX)));
        for (const {
            free: TI,
            blocked: eI,
            gaps: gI,
            supports: MI
          }
          of sI) {
          for (const [RI, sI, WI] of TI) {
            const QI = {
              positions: [],
              indices: []
            };
            wX(QI, 0, 0, 0);
            const TI = II.createGameMesh(QI, QX(cX), [RI + .5, sI + .5, WI + .5]);
            this.meshes.push(TI), this.pulses.push(TI)
          }
          eI.length > 0 && this.meshes.push(bX(II, eI, QX(zX))), gI.length > 0 && this.meshes.push(bX(II, gI, QX(JX), 1.06, .07)), MI.length > 0 && this.meshes.push(bX(II, MI, QX(XX)))
        }
      }
      clear(II) {
        for (const RI of this.meshes) II.disposeGameMesh(RI);
        this.meshes = [], this.pulses = []
      }
    }
    class SX {
      constructor() {
        this.stored = new Map, this.GO = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(II) {
        if (!II.baf2TermOpen) return !1;
        II.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [RI, sI] of II.baf2TermItems) sI > 0 ? this.stored.set(RI, sI) : this.stored.delete(RI);
        if (II.baf2TermHeld && (this.GO = new Map(II.baf2TermHeld)), this.pending = this.pending.filter((RI => RI.seq > II.baf2TermAcked)), this.silos = II.baf2TermSilos, this.readOnly = II.baf2TermReadOnly, this.pocket = !0 === II.baf2TermPocket, II.baf2TermReset) this.resort();
        else {
          const II = new Set(this.order);
          for (const RI of this.stored.keys()) II.has(RI) || this.order.push(RI)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((II, RI) => this.amount(RI) - this.amount(II) || II.localeCompare(RI))), this.changed()
      }
      take(II, RI) {
        const sI = gR(II, this.amount(RI));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: RI,
          amount: sI,
          put: !1
        }), this.recents = [RI, ...this.recents.filter((II => II !== RI))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: II,
          baf2TerminalItem: RI
        }
      }
      put(II, RI) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: RI,
          amount: gR(II, this.heldAmount(RI)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: II,
          baf2TerminalItem: RI
        }
      }
      putAll() {
        this.seq++;
        for (const II of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: II,
          amount: this.heldAmount(II),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(II) {
        var RI;
        let sI = null !== (RI = this.stored.get(II)) && void 0 !== RI ? RI : 0;
        for (const WI of this.pending) WI.item === II && (sI += WI.put ? WI.amount : -WI.amount);
        return Math.max(0, sI)
      }
      heldAmount(II) {
        var RI;
        let sI = null !== (RI = this.GO.get(II)) && void 0 !== RI ? RI : 0;
        for (const WI of this.pending) WI.put && WI.item === II && (sI -= WI.amount);
        return Math.max(0, sI)
      }
      heldItems() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((RI => RI === II || this.heldAmount(RI) > 0))
      }
      items() {
        return this.order.filter((II => this.amount(II) > 0))
      }
      recent() {
        return this.recents.filter((II => this.amount(II) > 0))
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
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      changed() {
        this.version++;
        for (const II of this.listeners) II()
      }
    }
    var HX = sI(41606);
    const pX = {
      isBlock: II => void 0 !== rI.l[II],
      harvestType: II => {
        var RI;
        return null === (RI = rI.l[II]) || void 0 === RI ? void 0 : RI.harvestType
      },
      harvestLevel: II => {
        var RI;
        return null === (RI = rI.l[II]) || void 0 === RI ? void 0 : RI.harvestLevel
      },
      dropsNothing: II => {
        var RI;
        return null === (null === (RI = rI.l[II]) || void 0 === RI ? void 0 : RI.drops)
      },
      displayName: II => {
        var RI;
        return null === (RI = re.r[II]) || void 0 === RI ? void 0 : RI.displayName
      },
      description: II => {
        var RI;
        return null === (RI = re.r[II]) || void 0 === RI ? void 0 : RI.description
      },
      harvests: II => {
        var RI;
        return null === (RI = re.r[II]) || void 0 === RI ? void 0 : RI.harvests
      },
      level: II => {
        var RI;
        return null === (RI = re.r[II]) || void 0 === RI ? void 0 : RI.level
      }
    };

    function vX(II, RI, sI) {
      return function(II, RI, sI, WI) {
        var QI, TI;
        const eI = RI.split("|")[0],
          gI = II.isBlock(RI) ? RI : II.isBlock(eI) ? eI : null;
        if (null === gI || "rock" !== II.harvestType(gI) || II.dropsNothing(gI) && !rW.has(eI)) return null;
        const MI = sI && "rock" === II.harvests(sI) ? null !== (QI = II.level(sI)) && void 0 !== QI ? QI : 0 : null,
          OI = null !== (TI = null !== WI && void 0 !== WI ? WI : II.harvestLevel(gI)) && void 0 !== TI ? TI : 0;
        return (null !== MI ? OI <= MI : 0 === II.harvestLevel(gI)) ? null : EW(II, OI)
      }(pX, II, RI, sI)
    }

    function KX(II, RI) {
      return function(II, RI, sI) {
        if (RI === wW[0]) return [(0, fI.ye)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, fI.L.whiteUiText)];
        const WI = sI.split("|")[0],
          QI = II.isBlock(WI) ? II.displayName(WI) : void 0,
          TI = "string" === typeof QI ? QI : QI && "translationKey" in QI ? `$t(${QI.translationKey})` : WI;
        return [(0, fI.ye)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: TI
          }
        }, fI.L.whiteUiText), (0, fI.ye)({
          translationKey: `item:${(0,fI.Pe)(RI)}`
        }, fI.L.yellowUiText)]
      }(pX, II, RI)
    }
    const rX = "buildAFactory2Game:";
    const dX = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function jX(II) {
      return II.endsWith(" Ore")
    }
    const nX = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      ZX = [],
      LX = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: nX,
        plan: null,
        atomic: ZX
      },
      CX = "buildAFactory2Game:",
      FX = new Set(["Splitter", "Sorting Gate"]),
      iX = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class mX {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = II, this.planAt = RI, this.tierOf = sI, this.Hl = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.GO = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = LX, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(II, RI, sI) {
        var WI, QI, TI;
        let eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const gI = null !== (WI = null === (QI = II.VQI(RI)) || void 0 === QI ? void 0 : QI.name) && void 0 !== WI ? WI : null,
          MI = II.isPlayerCrouching(RI),
          OI = 0 === sI ? null : this.resolve(II, sI),
          lI = null !== OI && null !== eI && FX.has(OI.rootName) && function(II, RI) {
            return iX.some((sI => {
              let [WI, QI] = sI;
              const TI = II.getBlockId(RI[0] + WI, RI[1], RI[2] + QI);
              return 0 !== TI && "Express Belt" === II.getMetaInfo(TI).rootName
            }))
          }(II, eI),
          AI = this.updatePlan(0 === sI ? null : eI),
          cI = this.tierOf(),
          zI = null === eI ? null : (0, HX.f)(sI),
          JI = null !== zI && null !== eI && (0, HX.h)(function(II) {
            return (RI, sI, WI) => II.getBlockId(RI, sI, WI)
          }(II), eI[0], eI[1], eI[2], zI),
          qI = this.readAfloat(II, sI, eI);
        if (sI === this.Hl && JI === this.missesMaker && qI === this.afloat && gI === this.GO && MI === this.crouching && lI === this.express && cI === this.tier && !AI && (!this.targetsLive || !this.liveMoved(eI))) return;
        this.Hl = sI, this.missesMaker = JI, this.afloat = qI, this.GO = gI, this.crouching = MI, this.express = lI;
        const XI = lI && OI ? function(II) {
          if (null === II.info) return null;
          return II.express ??= {
            ...II.info,
            detail: `${CX}lookKeepsUpExpress`,
            detailItem: null
          }, II.express
        }(OI) : null !== OI && JI && null !== zI ? this.besideMaker(OI, sI, zI) : null !== OI && qI ? this.hanging(OI) : null !== (TI = null === OI || void 0 === OI ? void 0 : OI.info) && void 0 !== TI ? TI : null;
        this.tier = cI;
        const wI = OI && XI ? function(II, RI) {
          var sI, WI;
          const QI = rI.l[II];
          if (!II.endsWith(" Ore") || "rock" !== (null === QI || void 0 === QI ? void 0 : QI.harvestType) || 0 === QI.harvestLevel) return null;
          const TI = null !== (sI = QI.harvestLevel) && void 0 !== sI ? sI : 0,
            eI = RI ? re.r[RI] : void 0;
          if ("rock" === (null === eI || void 0 === eI ? void 0 : eI.harvests) && (null !== (WI = eI.level) && void 0 !== WI ? WI : 0) >= TI) return null;
          const gI = (MI = TI, EW(pX, MI));
          var MI;
          if (null === gI) return null;
          const OI = (0, tQ.e)(gI),
            lI = /^[AEIOU]/.test(gI) ? "An" : "";
          if ("rock" === (null === eI || void 0 === eI ? void 0 : eI.harvests) && RI) return {
            key: `${CX}lookToolTooWeak${lI}`,
            GO: (0, tQ.e)(RI),
            needed: OI
          };
          return {
            key: gI === wW[0] ? `${CX}lookNeedAnyPickaxe` : `${CX}lookNeedPickaxe${lI}`,
            GO: null,
            needed: OI
          }
        }(OI.rootName, gI) : null;
        this.targetsLive = !0 === (null === OI || void 0 === OI ? void 0 : OI.live) && null !== eI;
        let EI = null;
        this.targetsLive && OI && eI && this.live && (this.livePos[0] = eI[0], this.livePos[1] = eI[1], this.livePos[2] = eI[2], this.liveVersion = this.live.version(), EI = this.live.line(OI.rootName, eI));
        const kI = null === XI ? nX : function(II, RI, sI) {
            const WI = function(II, RI, sI) {
              const WI = Hs(II);
              if (null === WI) return null;
              const QI = `${rX}lookPortMode_${WI}`,
                TI = nW(RI);
              if (TI && sI) return {
                mode: null,
                detail: QI,
                next: `${rX}lookWrenchPickUp`,
                nextState: null
              };
              const eI = ps(II),
                gI = null === eI ? null : Hs(eI);
              return null === gI ? {
                mode: null,
                detail: QI,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: QI,
                next: TI ? `${rX}lookWrenchNext` : `${rX}lookPortWrench`,
                nextState: `${rX}lookPortState_${gI}`
              }
            }(II, RI, sI);
            if (null !== WI) return WI;
            const QI = GW(II, RI, sI);
            return null === QI.mode && null === QI.next ? nX : QI
          }(II.blockIdToBlockName(sI), gI, MI),
          bI = this.plan,
          xI = OI && XI ? this.rowsOf(OI.rootName, cI) : ZX,
          SI = this.snapshot;
        if (!(null === XI ? !SI.visible : SI.visible && XI === SI.info && (HI = wI, pI = SI.tool, HI === pI || null !== HI && null !== pI && HI.key === pI.key && HI.GO === pI.GO && HI.needed === pI.needed) && function(II, RI) {
            return II === RI || null !== II && null !== RI && II.key === RI.key && JSON.stringify([II.params, II.keys]) === JSON.stringify([RI.params, RI.keys])
          }(EI, SI.live) && function(II, RI) {
            return II.mode === RI.mode && II.detail === RI.detail && II.next === RI.next && II.nextState === RI.nextState
          }(kI, SI.wrench) && qJ(bI, SI.plan) && xI === SI.atomic)) {
          var HI, pI;
          this.snapshot = null === XI ? {
            ...SI,
            visible: !1
          } : {
            info: XI,
            visible: !0,
            tool: wI,
            live: EI,
            wrench: kI,
            plan: bI,
            atomic: xI
          };
          for (const II of this.listeners) II()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = LX, this.Hl = 0, this.GO = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(II, RI, sI) {
        if (null === sI || 0 === RI || !gI() || !jX(this.resolve(II, RI).rootName)) return !1;
        const WI = `${sI[0]},${sI[1]},${sI[2]},${RI}`,
          QI = performance.now();
        return WI === this.afloatKey && QI - this.afloatAt < VX ? this.afloat : (this.afloatKey = WI, this.afloatAt = QI, function(II, RI) {
          for (const [sI, WI, QI] of dX) {
            const TI = RI(II[0] + sI, II[1] + WI, II[2] + QI);
            if (void 0 === TI || null !== TI && !jX(TI)) return !1
          }
          return !0
        }(sI, ((RI, sI, WI) => function(II, RI, sI, WI) {
          if (!II.isBlockInLoadedChunk(RI, sI, WI)) return;
          const QI = II.getBlockId(RI, sI, WI);
          return 0 === QI ? null : II.getMetaInfo(QI).rootName
        }(II, RI, sI, WI))))
      }
      liveMoved(II) {
        var RI;
        const {
          livePos: sI
        } = this;
        return null === II || II[0] !== sI[0] || II[1] !== sI[1] || II[2] !== sI[2] || (null === (RI = this.live) || void 0 === RI ? void 0 : RI.version()) !== this.liveVersion
      }
      updatePlan(II) {
        const RI = null === II ? "" : II.join(","),
          sI = performance.now();
        if (RI === this.planPos && sI - this.planMs < 250) return !1;
        this.planPos = RI, this.planMs = sI;
        const WI = null === II ? null : this.planAt([II[0], II[1], II[2]]),
          QI = !qJ(WI, this.plan);
        return this.plan = WI, QI
      }
      besideMaker(II, RI, sI) {
        let {
          info: WI
        } = II;
        if (null === WI) return null;
        let QI = this.besideMakerById.get(RI);
        if (void 0 === QI) {
          const II = "cryo" === sI ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          QI = {
            ...WI,
            detail: `${CX}${II}`,
            detailItem: null
          }, this.besideMakerById.set(RI, QI)
        }
        return QI
      }
      hanging(II) {
        let {
          info: RI,
          rootName: sI
        } = II;
        if (null === RI) return null;
        let WI = this.afloatByRoot.get(sI);
        return void 0 === WI && (WI = {
          ...RI,
          detail: `${CX}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(sI, WI)), WI
      }
      rowsOf(II, RI) {
        if (null === RI) return ZX;
        const sI = `${II}|${RI}`;
        let WI = this.rowsByKey.get(sI);
        if (void 0 === WI) {
          const QI = function(II, RI) {
            var sI;
            if (!(II in HR)) return [];
            const WI = null !== (sI = pR[II]) && void 0 !== sI ? sI : [],
              QI = new Map;
            for (const eI of HT(II, RI))
              if ((WI.includes(eI) || ST(eI.output) && bT(eI.output) > WR(II)) && bT(eI.output) <= RI) {
                var TI;
                const II = null !== (TI = QI.get(eI.output)) && void 0 !== TI ? TI : [];
                II.push(eI.input), QI.set(eI.output, II)
              } return vT([...QI], (II => {
              let [RI] = II;
              return -bT(RI)
            })).map((II => {
              let [RI, sI] = II;
              return {
                output: RI,
                inputs: sI
              }
            }))
          }(II, RI);
          WI = QI.length > 0 ? QI : ZX, this.rowsByKey.set(sI, WI)
        }
        return WI
      }
      resolve(II, RI) {
        const {
          rootId: sI,
          rootName: WI
        } = II.getMetaInfo(RI), QI = (0, Qs.j)(WI) ? RI : sI;
        let TI = this.byRootId.get(QI);
        const eI = gI();
        if (void 0 === TI || TI.nuclear !== eI) {
          var MI;
          const sI = function(II) {
            return vW(pX, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II)
          }(WI, II.blockIdToBlockName(RI));
          TI = {
            info: sI,
            rootName: WI,
            live: null !== sI && !0 === (null === (MI = this.live) || void 0 === MI ? void 0 : MI.handles(WI)),
            nuclear: eI
          }, this.byRootId.set(QI, TI)
        }
        return TI
      }
    }
    const VX = 500;
    const DX = (0, WI.memo)((function(II) {
        var RI, sI;
        let {
          store: QI
        } = II;
        const {
          t: TI
        } = (0, zQ.H)(), [eI, gI] = (0, WI.useState)((() => QI.get()));
        (0, WI.useEffect)((() => (gI(QI.get()), QI.subscribe((() => {
          gI(QI.get())
        })))), [QI]);
        const {
          openInGameMenuName: MI,
          openEverythingMenuName: OI,
          isTouchScreen: lI
        } = (0, eQ.n)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: AI,
          tool: cI,
          live: zI,
          wrench: JI,
          atomic: qI
        } = eI, XI = eI.visible && null === MI && null === OI;
        if (null === AI) return null;
        const wI = null !== JI.detail ? TI(JI.detail) : null !== (RI = eI.plan) && void 0 !== RI && RI.ctrl ? TI("buildAFactory2Game:lookPlanCtrl") : null !== AI.detail ? TI(AI.detail, null === AI.detailItem ? void 0 : {
          item: TI(AI.detailItem)
        }) : null;
        return (0, gT.jsxs)("div", {
          className: OQ()("Baf2LookTarget", {
            Visible: XI
          }),
          "aria-hidden": !XI,
          children: [(0, gT.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: TI(AI.name)
          }), null !== eI.plan && (0, gT.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: TI(eI.plan.key, {
              kind: TI(eI.plan.kindKey),
              w: String(eI.plan.w),
              h: String(eI.plan.h),
              d: String(eI.plan.d),
              count: String(eI.plan.count)
            })
          }), void 0 !== (null === (sI = eI.plan) || void 0 === sI ? void 0 : sI.why) && (0, gT.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: TI(eI.plan.why)
          }), null !== JI.mode && (0, gT.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: TI(JI.mode)
          }), null !== cI ? (0, gT.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: TI(cI.key, {
              item: TI(cI.needed),
              GO: null === cI.GO ? "" : TI(cI.GO)
            })
          }) : null !== zI ? (0, gT.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: TI(zI.key, nM(TI, zI))
          }) : null !== wI && (0, gT.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: wI
          }), qI.length > 0 && (0, gT.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: TI("buildAFactory2Game:lookAtomicRecipes", {
              list: qI.map((II => {
                let {
                  output: RI,
                  inputs: sI
                } = II;
                const WI = sI.length > 1 ? ` ${TI("buildAFactory2Game:recipeMore",{count:String(sI.length-1)})}` : "";
                return `${TI((0,tQ.e)(sI[0]))}${WI} \u2192 ${TI((0,tQ.e)(RI))}`
              })).join(", ")
            })
          }), null !== JI.next && (0, gT.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: TI(JI.next, {
              state: null === JI.nextState ? "" : TI(JI.nextState),
              use: TI(lI ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      BX = [],
      tX = [
        [0, -1, 0]
      ];

    function fX(II) {
      const RI = [II];
      for (let sI = 1; sI <= 4; sI++) sI > 1 && RI.push(`${II}|meta|rot${sI}`), RI.push(`${II}|meta|rot${sI}|Running`);
      return RI
    }

    function YX(II, RI) {
      return [Math.floor(II[0] / RI), Math.floor(II[1] / RI), Math.floor(II[2] / RI)]
    }

    function UX(II, RI, sI) {
      return `${II},${RI},${sI}`
    }

    function GX(II) {
      const RI = II.split("|")[0];
      if (!hR(RI)) return BX;
      const sI = HR[RI];
      if (UR(sI)) return tX;
      const WI = Uq(II);
      return GR(sI) ? [
        [-WI[0], -WI[1], -WI[2]]
      ] : lQ(sI) ? function(II, RI) {
        const sI = II[0] - 2 * RI[0],
          WI = II[2] - 2 * RI[2],
          QI = [];
        for (let TI = -1; TI <= 1; TI++)
          for (let RI = -1; RI <= 1; RI++) QI.push([sI + TI, II[1], WI + RI]);
        return QI
      }([0, 0, 0], WI) : BX
    }
    const uX = [.5, .5, .5],
      NX = [.2, .8, .3],
      aX = [.45, 1, .5];
    class oX {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(II) {
        this.indexed = !0;
        for (const RI of wR)
          for (const sI of fX(RI)) {
            const RI = II.blockNameToBlockId(sI, !0),
              WI = GX(sI);
            null !== RI && WI.length > 0 && (this.offsetsList.push(WI), this.offsetsIndexById[RI] = this.offsetsList.length)
          }
      }
      onAfterRender(II, RI) {
        this.indexed || this.index(II);
        const sI = performance.now();
        if (sI - this.lastCheckMs < 100) return;
        this.lastCheckMs = sI, this.checks++;
        const WI = Dz.i.kA,
          [QI, TI, eI] = YX(RI, WI);
        let gI = !1;
        const MI = [];
        let OI = 0;
        for (let lI = QI - 2; lI <= QI + 2; lI++)
          for (let RI = TI - 1; RI <= TI + 1; RI++)
            for (let QI = eI - 2; QI <= eI + 2; QI++) {
              const TI = OI++,
                eI = UX(lI, RI, QI),
                AI = II.getChunkVersion(lI, RI, QI);
              let cI = this.chunks.get(eI);
              null !== AI ? (cI || (cI = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(eI, cI)), cI.seenAt = this.checks, cI.checkedVersion !== AI && (cI.checkedVersion = AI, gI = !0), cI.scannedVersion !== AI && sI - cI.scannedAt >= 500 && MI.push({
                slot: TI,
                entry: cI,
                origin: [lI * WI, RI * WI, QI * WI]
              })) : (gI ||= void 0 !== cI, this.chunks.delete(eI))
            }
        this.scanDue(II, MI) && (gI = !0);
        for (const [lI, AI] of this.chunks) AI.seenAt !== this.checks && (gI ||= AI.machines.length > 0, this.chunks.delete(lI));
        for (const lI of this.chunks.values())
          for (const [RI, sI, WI] of lI.cellChunks)(Math.abs(RI - QI) > 2 || Math.abs(sI - TI) > 1 || Math.abs(WI - eI) > 2) && this.watchCellChunk(II, RI, sI, WI) && (gI = !0);
        for (const [lI, AI] of this.cellChunks) AI.seenAt !== this.checks && this.cellChunks.delete(lI);
        gI && this.refresh(II)
      }
      dispose(II) {
        this.clearMeshes(II), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(II, RI) {
        const sI = Math.max(RI.findIndex((II => {
          let {
            slot: RI
          } = II;
          return RI >= this.scanFrom
        })), 0);
        let WI = 96;
        for (let QI = 0; QI < RI.length; QI++) {
          const {
            slot: TI,
            entry: eI,
            origin: gI
          } = RI[(sI + QI) % RI.length];
          if (WI -= this.scan(II, eI, gI), WI <= 0) {
            this.scanFrom = TI + 1;
            break
          }
        }
        return RI.length > 0
      }
      scan(II, RI, sI) {
        let [WI, QI, TI] = sI;
        const eI = Dz.i.kA,
          gI = this.hits;
        gI.length = 0;
        const MI = II.scanBlocks(WI, QI, TI, WI + eI, QI + eI, TI + eI, this.offsetsIndexById, gI),
          OI = [];
        for (let lI = 0; lI < gI.length; lI += 4) OI.push({
          pos: [gI[lI], gI[lI + 1], gI[lI + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[gI[lI + 3]] - 1]
        });
        return RI.machines = OI, RI.cellChunks = function(II, RI) {
          const sI = new Set,
            WI = [];
          for (const {
              pos: QI,
              offsets: TI
            }
            of II)
            for (const [II, eI, gI] of TI) {
              const TI = YX([QI[0] + II, QI[1] + eI, QI[2] + gI], RI),
                MI = UX(...TI);
              sI.has(MI) || (sI.add(MI), WI.push(TI))
            }
          return WI
        }(OI, eI), RI.scannedVersion = RI.checkedVersion, RI.scannedAt = performance.now(), Math.max(MI, 1)
      }
      watchCellChunk(II, RI, sI, WI) {
        const QI = UX(RI, sI, WI),
          TI = II.getChunkVersion(RI, sI, WI),
          eI = this.cellChunks.get(QI);
        return null === TI ? this.cellChunks.delete(QI) : (null === eI || void 0 === eI ? void 0 : eI.version) === TI ? (eI.seenAt = this.checks, !1) : (this.cellChunks.set(QI, {
          version: TI,
          seenAt: this.checks
        }), !0)
      }
      refresh(II) {
        const RI = function(II, RI) {
            const sI = new Set,
              WI = [];
            for (const {
                pos: QI,
                offsets: TI
              }
              of II)
              for (const [II, eI, gI] of TI) {
                const TI = QI[0] + II,
                  MI = QI[1] + eI,
                  OI = QI[2] + gI,
                  lI = `${TI},${MI},${OI}`;
                sI.has(lI) || (sI.add(lI), RI(TI, MI, OI) && WI.push([TI, MI, OI]))
              }
            return WI
          }([...this.chunks.values()].flatMap((II => II.machines)), ((RI, sI, WI) => II.isBlockInLoadedChunk(RI, sI, WI) && 0 === II.getBlockId(RI, sI, WI))),
          sI = RI.join(";");
        sI !== this.shownKey && (this.shownKey = sI, this.clearMeshes(II), RI.length > 0 && (this.meshes = [this.build(II, RI, !1), this.build(II, RI, !0)]))
      }
      build(II, RI, sI) {
        const WI = RI[0],
          QI = [],
          TI = [];
        for (const [eI, gI, MI] of RI)(0, Bz.g)(QI, TI, [eI - WI[0] + .5, gI - WI[1] + .5, MI - WI[2] + .5], uX, sI);
        return II.createGameMesh({
          positions: QI,
          indices: TI
        }, {
          rgb: sI ? aX : NX,
          alpha: .4
        }, WI)
      }
      clearMeshes(II) {
        for (const RI of this.meshes) II.disposeGameMesh(RI);
        this.meshes = []
      }
    }
    const PX = 1 / .6,
      yX = 200,
      hX = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      Iw = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Rw = 2 * Math.PI / 3;
    class sw {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hX;
        this.style = II, this.particles = null, this.points = new Float32Array(800), this.budget = yX, this.lastMs = 0
      }
      static blade() {
        return new sw(Iw)
      }
      mX(II, RI) {
        const sI = Math.min(RI.arcStruck, RI.arcPoints.length);
        this.draw(II, [RI.arcFrom, ...RI.arcPoints], RI.arcPoints.slice(0, sI))
      }
      onBlade(II, RI) {
        const [sI, WI, QI] = RI.bladeCentre, [TI, eI] = RI.bladeFacing, gI = sI - 1.5 * TI, MI = QI - 1.5 * eI, OI = Math.atan2(eI, TI), lI = [];
        for (let AI = 0; AI <= 8; AI++) {
          const II = OI - Rw / 2 + Rw * AI / 8;
          lI.push([gI + 2.5 * Math.cos(II), WI, MI + 2.5 * Math.sin(II)])
        }
        this.draw(II, lI, RI.bladeStruck)
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null
      }
      draw(II, RI, sI) {
        if (!II.particlesEnabled() || RI.length < 2) return;
        const WI = performance.now();
        this.budget = Math.min(yX, this.budget + (WI - this.lastMs) / 1e3 * yX), this.lastMs = WI;
        const QI = [];
        let TI = 0,
          eI = RI[0];
        for (const wI of RI.slice(1)) {
          const II = Math.min(48, Math.round(Math.hypot(wI[0] - eI[0], wI[1] - eI[1], wI[2] - eI[2]) * this.style.perBlock));
          QI.push([eI, wI, II]), TI += II, eI = wI
        }
        const gI = sI.length;
        TI += 10 * gI;
        const MI = TI > this.budget ? this.budget / TI : 1;
        if (0 === TI || MI * TI < 1) return;
        const OI = RI[0],
          [lI, AI, cI] = OI,
          zI = this.points;
        let JI = 0;
        const qI = (II, RI, sI, WI) => {
          const QI = 4 * JI;
          zI[QI] = II - lI, zI[QI + 1] = RI - AI, zI[QI + 2] = sI - cI, zI[QI + 3] = WI, JI++
        };
        QI.forEach(((II, RI) => {
          let [sI, WI, QI] = II;
          const TI = Math.min(Math.floor(QI * MI), yX - JI),
            eI = Math.hypot(WI[0] - sI[0], WI[1] - sI[1], WI[2] - sI[2]),
            gI = 0 === RI && eI > 0 ? Math.min(.5, .1 * eI) / eI : 0;
          for (let MI = 0; MI < TI; MI++) {
            const II = gI + (MI + .5) / TI * (1 - gI);
            qI(sI[0] + (WI[0] - sI[0]) * II, sI[1] + (WI[1] - sI[1]) * II, sI[2] + (WI[2] - sI[2]) * II, .15)
          }
        }));
        const XI = Math.floor(10 * MI);
        for (let wI = 0; wI < gI; wI++) {
          const [II, RI, WI] = sI[wI];
          for (let sI = 0; sI < XI && JI < yX; sI++) qI(II, RI, WI, 2.5)
        }
        this.budget -= JI, this.particles ??= II.createParticles(function(II) {
          const [RI, sI] = II.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: II.life[0] / PX,
            maxLifeTime: II.life[1] / PX,
            minSize: II.size[0],
            maxSize: II.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [RI[0], RI[1], RI[2], 1],
              maxColor: [sI[0], sI[1], sI[2], 1]
            }, {
              timeFraction: 1,
              minColor: [RI[0], RI[1], RI[2], 0],
              maxColor: [sI[0], sI[1], sI[2], 0]
            }],
            blendMode: Ag.i.Add
          }
        }(this.style), {
          pos: OI
        }), this.particles.emitPoints(OI, zI, JI)
      }
    }
    const Ww = new Set(["Sky Spring"]);

    function Qw(II, RI, sI) {
      const WI = II.split("|")[0];
      return "Air" !== RI || sI || ! function(II) {
        const RI = II.split("|")[0];
        return void 0 !== oR[RI] || Ww.has(RI)
      }(WI) ? null : II
    }
    class Tw {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(II) {
        const RI = II - this.lastTapAt >= 300;
        return this.lastTapAt = II, RI
      }
    }
    class ew {
      constructor() {
        this.presses = new Tw, this.predicted = null
      }
      tap(II, RI) {
        const sI = this.presses.isNewPress(RI);
        return sI && (this.predicted = {
          station: II,
          at: RI
        }), sI
      }
      consumeServerOpen(II, RI) {
        const sI = this.predicted;
        return !(null === sI || sI.station !== II || RI - sI.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class gw {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(II, RI) {
        return II && (this.thrustAt = RI), RI - this.thrustAt < 200
      }
    }
    const Mw = [.1, .05, .1],
      Ow = {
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
        blendMode: Ag.i.OneOne
      };
    class lw {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new gw, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      mX(II, RI) {
        for (const [sI, WI] of RI.baf2JetFlames) II.isLocalPlayer(sI) || (WI ? this.lit.add(sI) : this.lit.delete(sI))
      }
      onAfterRender(II, RI) {
        const sI = performance.now(),
          WI = this.hold.lit(this.selfThrusting(II, RI), sI);
        for (const [QI, TI] of this.flames)(QI === RI ? WI : this.lit.has(QI)) || this.setEmitting(TI, !1), QI === RI || II.getPositionView(QI) ? !TI.emitting && sI - TI.offAt >= 1300 && (TI.particles.stop(), this.flames.delete(QI)) : (TI.particles.dispose(), this.flames.delete(QI), this.lit.delete(QI));
        WI && this.draw(II, RI, RI);
        for (const QI of this.lit) this.draw(II, RI, QI)
      }
      dispose() {
        for (const II of this.flames.values()) II.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(II, RI) {
        var sI;
        const WI = II.getLocalPlayerMovement();
        return !!WI && (null !== (QI = {
          option: null !== (sI = II.getClientOption(RI, "jumpHoldThrust")) && void 0 !== sI ? sI : null,
          jumping: WI.jumpHeld,
          onGround: WI.onGround,
          alive: II.isAlive(RI)
        }).option && QI.option.maxUpSpeed >= 0 && QI.jumping && !QI.onGround && QI.alive);
        var QI
      }
      draw(II, RI, sI) {
        var WI, QI;
        const TI = this.pos;
        if (!II.readDrawnPosition(sI, TI)) return;
        const eI = II.readDrawnPosition(RI, this.camera) ? this.camera : TI;
        if (!((TI[0] - eI[0]) ** 2 + (TI[1] - eI[1]) ** 2 + (TI[2] - eI[2]) ** 2 < 1600) || !II.particlesEnabled()) {
          const II = this.flames.get(sI);
          return void(II && this.setEmitting(II, !1))
        }
        const gI = null !== (WI = this.flames.get(sI)) && void 0 !== WI ? WI : this.create(II, sI, TI),
          MI = null !== (QI = II.getDrawnHeading(sI)) && void 0 !== QI ? QI : 0,
          OI = this.at;
        OI[0] = TI[0] - .35 * Math.sin(MI), OI[1] = TI[1] + 1.05, OI[2] = TI[2] - .35 * Math.cos(MI), gI.particles.moveTo(OI), this.setEmitting(gI, !0)
      }
      setEmitting(II, RI) {
        II.emitting !== RI && (II.emitting = RI, RI || (II.offAt = performance.now()), II.particles.setEmitRate(RI ? 60 : 0))
      }
      create(II, RI, sI) {
        const WI = {
          particles: II.createParticles(Ow, {
            pos: sI,
            half: Mw
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(RI, WI), WI
      }
    }

    function Aw(II) {
      return "Reactor Frame" === as("reactor", II)
    }

    function zw(II) {
      return ds("reactor", II) && !Aw(II) && (II.startsWith("Reactor Glass") || II.startsWith("Reactor Port"))
    }
    const Jw = "baf2Goal";
    class qw {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [kQ.m.subscribe("setDirectionArrow", (II => {
          let {
            id: RI,
            position: sI
          } = II;
          RI === Jw && (this.goal = sI, this.checkedAt = -1 / 0)
        })), kQ.m.subscribe("clearDirectionArrow", (II => {
          let {
            id: RI
          } = II;
          null !== RI && RI !== Jw || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const II of this.subs) kQ.m.unsubscribe(II)
      }
      sideOf(II, RI, sI, WI) {
        const QI = this.goal;
        if (!QI) return 0;
        sI - this.checkedAt > 1e3 && (this.checkedAt = sI, this.open = function(II, RI) {
          const [sI, WI, QI] = II.map(Math.floor);
          if (!zw(RI(sI, WI, QI))) return null;
          for (const [TI, eI] of [
              [1, 0],
              [0, 1]
            ]) {
            const II = RI(sI + TI, WI, QI + eI),
              gI = RI(sI - TI, WI, QI - eI);
            if (Aw(gI) && zw(II)) return [TI, 0, eI];
            if (Aw(II) && zw(gI)) return [0 - TI, 0, 0 - eI]
          }
          return null
        }(QI, ((RI, sI, WI) => II.blockIdToBlockName(II.getBlockId(RI, sI, WI)))));
        const TI = this.open;
        if (!TI) return 0;
        const eI = WI(QI);
        if (Math.abs(eI.x - RI.x) > .05 || Math.abs(eI.y - RI.y) > .05) return 0;
        const gI = WI([QI[0] + TI[0], QI[1], QI[2] + TI[2]]).x - eI.x;
        return Math.abs(gI) < .3 ? 0 : gI > 0 ? 1 : -1
      }
    }
    class Xw {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new qw, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.pJ = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.yE = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((II => {
          for (const RI of II) RI.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(RI.target, RI.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.pJ || this.clear()
        }, window.addEventListener("resize", this.yE)
      }
      onAfterRender(II, RI) {
        var sI;
        this.api = II, this.project = null !== (sI = null === RI || void 0 === RI ? void 0 : RI.projectWorldPosToScreenPos) && void 0 !== sI ? sI : null, this.queued || this.pJ || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.pJ = !0;
        for (const II of this.moved.keys()) II.style.transform = "";
        this.moved.clear();
        for (const II of this.sideLabels.keys()) II.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.yE)
      }
      clear() {
        for (const TI of this.moved.keys()) TI.isConnected || this.moved.delete(TI);
        for (const TI of this.sideLabels.keys()) TI.isConnected || this.sideLabels.delete(TI);
        if (0 === this.arrows.length) return;
        const II = performance.now(),
          RI = II - this.refreshedAt > 1e3;
        RI && (this.refreshedAt = II, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const sI = this.trackerBox(),
          WI = this.barsBox(),
          QI = this.toastBox(RI);
        (sI || WI || QI) && RI && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let TI = 0; TI < this.arrows.length; TI++) {
          const RI = this.arrows[TI];
          this.labelOffsets.set(RI, this.runLabelAside(RI, II));
          const eI = (sI ? this.shiftLeftOf(RI, sI) : 0) || this.shiftOnScreen(RI),
            gI = Math.min(WI ? this.liftAbove(RI, WI, eI) : 0, QI ? this.liftAbove(RI, QI, eI) : 0),
            MI = this.moved.get(RI);
          if (0 !== eI || 0 !== gI) {
            const II = 0 === gI ? `translateX(${eI}px)` : `translate(${eI}px, ${gI}px)`;
            MI !== II && (RI.style.transform = II, this.moved.set(RI, II))
          } else void 0 !== MI && (RI.style.transform = "", this.moved.delete(RI))
        }
      }
      trackerBox() {
        var II, RI;
        const sI = null !== (II = this.tracker) && void 0 !== II && II.isConnected ? this.tracker : null !== (RI = this.trackers[0]) && void 0 !== RI ? RI : null;
        if (sI !== this.tracker && this.watch(sI), this.boxStale && sI) {
          var WI, QI, TI;
          this.boxStale = !1;
          const II = sI.closest(".NoRoom") ? null : sI.getBoundingClientRect(),
            RI = II && II.width > 0 ? null === (WI = this.hud) || void 0 === WI ? void 0 : WI.getBoundingClientRect() : void 0,
            eI = II && RI ? Math.max(II.top, RI.top) : null !== (QI = null === II || void 0 === II ? void 0 : II.top) && void 0 !== QI ? QI : 0,
            gI = II && RI ? Math.min(II.bottom, RI.bottom) : null !== (TI = null === II || void 0 === II ? void 0 : II.bottom) && void 0 !== TI ? TI : 0;
          this.box = II && II.width > 0 && gI > eI ? {
            left: II.left,
            top: eI,
            right: II.right,
            bottom: gI
          } : null
        }
        return sI ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var II;
          this.barsStale = !1;
          const RI = null === (II = this.statBars[0]) || void 0 === II ? void 0 : II.getBoundingClientRect();
          this.bars = RI && RI.width > 0 && RI.height > 0 ? {
            left: RI.left,
            top: RI.top,
            right: RI.right,
            bottom: RI.bottom
          } : null
        }
        return this.bars
      }
      toastBox(II) {
        var RI;
        const sI = null !== (RI = this.toasts[0]) && void 0 !== RI ? RI : null;
        if (sI !== this.toastEl || II && sI) {
          this.toastEl = sI;
          const II = null === sI || void 0 === sI ? void 0 : sI.getBoundingClientRect();
          this.toast = II && II.width > 0 && II.height > 0 ? {
            left: II.left,
            top: II.top,
            right: II.right,
            bottom: II.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(II, RI, sI) {
        var WI;
        const QI = this.anchorOf(II);
        if (!QI) return 0;
        const TI = QI.x + sI + (null !== (WI = this.labelOffsets.get(II)) && void 0 !== WI ? WI : 0),
          {
            halfWidth: eI,
            labelled: gI
          } = this.extentOf(II),
          MI = QI.y + this.em * (gI ? 6.2 : 3);
        return MI < RI.top - 6 || TI + eI < RI.left - 6 || TI - eI > RI.right + 6 ? 0 : RI.top - 6 - MI
      }
      watch(II) {
        var RI, sI;
        this.tracker && this.sizes.unobserve(this.tracker), null === (RI = this.hud) || void 0 === RI || RI.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = II, this.hud = null !== (sI = null === II || void 0 === II ? void 0 : II.closest(".Baf2QuestHud")) && void 0 !== sI ? sI : null, this.box = null, this.boxStale = !0, II && this.sizes.observe(II), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(II, RI) {
        var sI;
        const WI = this.anchorOf(II);
        if (!WI) return 0;
        const {
          y: QI
        } = WI, TI = WI.x + (null !== (sI = this.labelOffsets.get(II)) && void 0 !== sI ? sI : 0), eI = this.em, {
          halfWidth: gI,
          labelled: MI
        } = this.extentOf(II), OI = QI - eI, lI = TI + gI;
        return QI + eI * (MI ? 6.2 : 3) < RI.top || OI > RI.bottom || lI < RI.left - 6 || TI - gI > RI.right ? 0 : Math.max(RI.left - 6 - lI, 6 - (TI - gI))
      }
      shiftOnScreen(II) {
        var RI;
        const sI = this.anchorOf(II);
        if (!sI) return 0;
        const {
          halfWidth: WI
        } = this.extentOf(II), QI = sI.x + (null !== (RI = this.labelOffsets.get(II)) && void 0 !== RI ? RI : 0), TI = QI + WI - (this.innerWidth - 6);
        return TI > 0 ? -TI : Math.max(0, 6 - (QI - WI))
      }
      runLabelAside(II, RI) {
        var sI;
        let WI = null;
        for (let eI = 0; eI < II.children.length; eI++) II.children[eI].classList.contains("DirectionArrowLabel") && (WI = II.children[eI]);
        if (!WI) return 0;
        const QI = II.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(II) : null,
          TI = (QI && this.api ? this.side.sideOf(this.api, {
            x: QI.x / this.innerWidth * 100,
            y: QI.y / this.innerHeight * 100
          }, RI, this.project) : 0) * this.halfWidthOf(WI);
        return TI !== (null !== (sI = this.sideLabels.get(WI)) && void 0 !== sI ? sI : 0) && (WI.style.transform = 0 === TI ? "" : `translateX(-50%) translateX(${TI}px)`, 0 === TI ? this.sideLabels.delete(WI) : this.sideLabels.set(WI, TI)), TI
      }
      extentOf(II) {
        let RI = this.em,
          sI = !1;
        for (let WI = 0; WI < II.children.length; WI++) {
          const QI = II.children[WI],
            TI = QI.classList.contains("DirectionArrowLabel");
          sI ||= TI, (TI || QI.classList.contains("DirectionArrowDistance")) && (RI = Math.max(RI, this.halfWidthOf(QI)))
        }
        return {
          halfWidth: RI,
          labelled: sI
        }
      }
      halfWidthOf(II) {
        let RI = this.halfWidths.get(II);
        return void 0 === RI && (RI = II.offsetWidth / 2, this.halfWidths.set(II, RI), this.sizes.observe(II), this.labels.add(II)), RI
      }
      forgetGoneLabels() {
        for (const II of this.labels) II.isConnected || (this.sizes.unobserve(II), this.halfWidths.delete(II), this.labels.delete(II))
      }
      anchorOf(II) {
        const RI = II.style.translate,
          sI = this.anchors.get(II);
        if (sI && sI.translate === RI && sI.innerWidth === this.innerWidth && sI.innerHeight === this.innerHeight) return sI;
        const WI = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(RI);
        if (!WI) return null;
        const QI = {
          translate: RI,
          x: parseFloat(WI[1]) / 100 * this.innerWidth,
          y: parseFloat(WI[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(II, QI), QI
      }
    }
    const ww = "Baf2ArrowText";

    function Ew(II, RI) {
      const sI = II.rows.find((II => II.current));
      return jI(II.tutorial) && null !== sI && void 0 !== sI && sI.item && nQ(sI) && vI(sI.item).includes(RI) ? sI.item : null
    }
    const kw = new class {
      constructor(II) {
        this.select = II, this.picks = new Map
      }
      open(II, RI, sI) {
        const WI = Ew(RI, II);
        null !== WI && this.qz(II, WI, sI)
      }
      follow(II, RI) {
        if (gI())
          for (const [sI, {
              item: WI,
              had: QI
            }] of this.picks) {
            const TI = Ew(II, sI);
            TI !== WI && (null !== TI && RI(WI) > QI ? this.qz(sI, TI, RI) : this.picks.delete(sI))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      qz(II, RI, sI) {
        this.picks.set(II, {
          item: RI,
          had: sI(RI)
        }), this.select(II, RI)
      }
    }(bQ.q);

    function bw(II) {
      return RI => {
        let sI = 0;
        for (const WI of II.getInventoryItems())(null === WI || void 0 === WI ? void 0 : WI.name) === RI && (sI += null === WI.amount ? 1 : Math.max(WI.amount, 0));
        return sI
      }
    }

    function xw(II, RI, sI, WI) {
      II.getClientOption(RI, "canCraft") && "inventory" !== eQ.b.get("openInGameMenuName") && (kw.open(sI, WI.get(), bw(II)), kQ.m.QA("toggleMenu", `inventory|${sI}`))
    }
    let Sw = null,
      Hw = !1;

    function pw(II) {
      const RI = (0, eT.e)();
      II === Sw && RI === Hw || (Sw = II, Hw = RI, (0, bQ.s)(function(II, RI) {
        const sI = new Map;
        for (let WI = II + 1; WI <= QI.length; WI++) {
          const QI = KT(WI, II, RI);
          if (QI)
            for (const RI of wI(WI).unlocks) sI.set(RI, {
              ...QI,
              stepsAway: WI - II
            })
        }
        return sI
      }(II, RI)))
    }

    function vw() {
      return (0, bQ.v)(vT(Object.keys(pI), bT)), () => {
        (0, bQ.v)([])
      }
    }

    function Kw(II, RI, sI) {
      var WI, QI;
      const TI = II.getTargetedBlock();
      if (!TI || ! function(II, RI, sI) {
          if ("Chest" !== RI) return !1;
          const WI = II.split("|")[0];
          if (!hR(WI) || 0 === HR[WI].outputSlots.length) return !1;
          const QI = Uq(II);
          return sI[0] === QI[0] && sI[1] === QI[1] && sI[2] === QI[2]
        }(sI, null === (WI = II.VQI(RI)) || void 0 === WI ? void 0 : WI.name, TI.normal)) return !1;
      const [eI, gI, MI] = TI.lX, OI = II.getBlockId(eI, gI, MI);
      return 0 === OI || !0 === (null === (QI = rI.l[OI]) || void 0 === QI ? void 0 : QI.canBePlacedOver)
    }
    var rw = sI(39444);
    const dw = new Set(Ts.b);
    class jw {
      constructor(II) {
        this.toasts = II, this.lastAt = -1 / 0
      }
      onAltAction(II, RI, sI) {
        const WI = II.getTargetedBlock();
        if (!WI || function(II) {
            const RI = II.split("|")[0];
            return hR(RI) || null !== qW(RI) || SI(RI) || Ts.b.includes(RI)
          }(sI) && !dw.has(sI.split("|")[0])) return;
        const QI = II.VQI(RI);
        if (!QI || !dw.has(QI.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const TI = QI.typeObj.id,
          [eI, gI, MI] = WI.lX,
          OI = II.getBlockId(eI, gI, MI),
          lI = rI.l[OI];
        (0 === OI || null !== lI && void 0 !== lI && lI.Sz || null !== lI && void 0 !== lI && lI.canBePlacedOver) && II.isSolidToPlayerBlockId(TI) && II.canModifyBlockAt(eI, gI, MI) && II.TQI(eI, gI, MI, TI) && !II.TQI(eI, gI, MI, TI, RI) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, fI.ye)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, fI.L.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class nw {
      constructor(II) {
        this.show = II, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(II, RI, sI) {
        var WI;
        if (!RI) return this.started = null, void this.gatedThisHold.clear();
        if (!II) return void(this.started = null);
        const QI = `${II.x},${II.y},${II.z},${II.GO}`;
        if (QI === this.started) return;
        this.started = QI;
        const TI = KW(II.y) ? vX(II.block, II.GO, II.level) : null;
        if (null === TI || this.gatedThisHold.has(QI)) return;
        this.gatedThisHold.add(QI);
        const eI = II.block.split("|")[0];
        sI - (null !== (WI = this.hintedAt.get(eI)) && void 0 !== WI ? WI : -1 / 0) < 5e3 || (this.hintedAt.set(eI, sI), this.show({
          baf2ToastText: KX(TI, II.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Zw = sI(43);

    function Lw(II, RI) {
      const sI = [...II.baf2CoreBankPaused];
      for (const [QI] of II.baf2CoreBanked) sI.push(QI);
      for (const eI of QI) {
        for (const {
            item: II
          }
          of eI.cost) sI.push(II);
        for (const II of eI.newDeposits) sI.push(II.block);
        for (const II of eI.unlocks) sI.push(II, KI(II));
        eI.reward && sI.push(eI.reward);
        for (const {
            item: II
          }
          of null !== (WI = null === (TI = eI.charge) || void 0 === TI ? void 0 : TI.items) && void 0 !== WI ? WI : []) {
          var WI, TI;
          sI.push(II)
        }
      }
      return {
        message: II,
        itemNames: RI([...new Set(sI)])
      }
    }
    const Cw = "baf2MultiblockGuide";
    const Fw = new Map;
    const iw = function(II, RI, sI, QI) {
      let {
        localPlayerId: TI
      } = QI;
      const eI = new ue,
        gI = new jc,
        OI = new mc,
        lI = new Fc(OI),
        AI = (II, RI) => {
          RI ? lI.observe(II) : lI.unobserve(II)
        },
        cI = new Cc,
        zI = new Dc(AI),
        JI = II => zI.covers(II),
        qI = new Tz;
      let XI;
      const wI = new Je(((II, RI) => {
          XI.sendMessageToServer(II, RI)
        })),
        EI = () => {
          wI.send("baf2QuestBookRequest", null)
        },
        bI = II => {
          wI.send(nI, II)
        },
        xI = II => function(II, RI, sI) {
          const WI = {};
          for (const QI of sI) {
            let sI = Fw.get(QI);
            void 0 === sI && (sI = II.getItemStat(RI, QI, "displayName"), Fw.set(QI, sI)), WI[QI] = sI
          }
          return WI
        }(XI, TI, II),
        HI = new vQ(EI),
        pI = new Xz((() => eQ.b.get("loadingOverlayVisible"))),
        vI = new hO(wI, HI, pI),
        KI = new xz,
        dI = new jw(pI),
        jI = new nw((II => {
          pI.show(II, II.baf2ToastMs)
        })),
        LI = new nz(AI),
        CI = new IX(LI),
        FI = new ee,
        iI = new SX,
        mI = new ne,
        VI = new Vz({
          read: () => !1 !== Zw.j.getItem(Cw),
          write: II => {
            Zw.j.setItem(Cw, II)
          }
        }),
        DI = new OJ(VI),
        BI = new cJ(VI),
        tI = new LJ(VI, (II => function(II, RI) {
          const sI = dg(RI.w, RI.h, RI.d),
            WI = new Uint8Array(sI);
          for (let QI = 0; QI < sI; QI++) {
            const sI = QJ(II, Ys(RI, Ns(RI, QI)));
            WI[QI] = null === sI ? 0 : pg(sI)
          }
          return WI
        }(XI, II)), bI),
        UI = new CJ(VI, bI),
        GI = new nJ,
        uI = (II, RI) => {
          let [sI, WI, QI] = II;
          GI.answered(RI) || pI.show({
            baf2ToastText: [(0, fI.ye)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: sI,
                h: WI,
                d: QI
              }
            }, fI.L.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      tI.onSizeNotTaken(uI), UI.onSizeNotTaken(uI);
      const NI = new VJ,
        aI = new wq(VI),
        yI = new kq,
        hI = new nq(yI),
        IR = new fq,
        sR = new RX,
        WR = new AX(sR),
        QR = new xX(sR),
        gR = sR.lookSource(),
        MR = new mX({
          handles: II => gR.handles(II) || II === YI,
          line: (II, RI) => II === YI ? function(II, RI, sI) {
            var WI;
            const QI = PI(null === (WI = RI.at(sI)) || void 0 === WI ? void 0 : WI.item);
            return null === QI ? {
              key: `${CX}lookFarmEmpty`
            } : {
              key: II.blockIdToBlockName(II.getBlockId(sI[0], sI[1], sI[2])).endsWith("|Running") ? `${CX}lookFarmRunning` : `${CX}lookFarmWaiting`,
              keys: {
                mob: oI(QI)
              }
            }
          }(XI, LI, RI) : gR.line(II, RI),
          version: () => gR.version() + LI.version()
        }, (II => JJ(VI.all(), II, (II => QJ(XI, II)))), (() => HI.get().tier)),
        OR = new sq,
        lR = new oX,
        cR = new sw,
        zR = sw.blade(),
        JR = new lw,
        qR = new pz,
        XR = new Xw,
        ER = new ew,
        kR = new Tw;
      let bR = -1 / 0,
        xR = -1 / 0,
        SR = -1 / 0;
      const pR = () => {
          wI.send(RR, {
            baf2IslandsAction: "close"
          }), SR = Date.now()
        },
        vR = [];

      function KR(II) {
        var RI, sI, WI, QI, TI, eI, MI;
        "core" === (null === (RI = gI.get()) || void 0 === RI ? void 0 : RI.kind) && "core" !== (null === II || void 0 === II ? void 0 : II.kind) && wI.send(kI, {
          baf2CoreAction: "close"
        }), "power" === (null === (sI = gI.get()) || void 0 === sI ? void 0 : sI.kind) && "power" !== (null === II || void 0 === II ? void 0 : II.kind) && wI.send("baf2PowerClose", null), "water" === (null === (WI = gI.get()) || void 0 === WI ? void 0 : WI.kind) && "water" !== (null === II || void 0 === II ? void 0 : II.kind) && wI.send(TR.D, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (QI = gI.get()) || void 0 === QI ? void 0 : QI.kind) && "terminal" !== (null === II || void 0 === II ? void 0 : II.kind) && wI.send(eR, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (TI = gI.get()) || void 0 === TI ? void 0 : TI.kind) && "islands" !== (null === II || void 0 === II ? void 0 : II.kind) && pR();
        const OI = sR.getStatus();
        "collider" === (null === (eI = gI.get()) || void 0 === eI ? void 0 : eI.kind) && "collider" !== (null === II || void 0 === II ? void 0 : II.kind) && OI && wI.send(AR, {
          baf2ColAt: OI.baf2ColAt,
          baf2ColAction: "close"
        });
        const lI = II => "reactor" === II || "battery" === II;
        if (lI(null === (MI = gI.get()) || void 0 === MI ? void 0 : MI.kind) && !lI(null === II || void 0 === II ? void 0 : II.kind)) {
          var AI, cI, zI;
          const II = "reactor" === (null === (AI = gI.get()) || void 0 === AI ? void 0 : AI.kind) ? null === (cI = tI.get()) || void 0 === cI ? void 0 : cI.status.baf2RxAt : null === (zI = UI.get()) || void 0 === zI ? void 0 : zI.status.baf2BatAt;
          II && bI(ZI(II, "close"))
        }
        "quests" === (null === II || void 0 === II ? void 0 : II.kind) && EI(), gI.set(II), null === II && KI.release()
      }

      function rR() {
        (0, TQ.n)(), KR(null)
      }
      let dR = new Set,
        jR = !1;
      const nR = {
        onCreate: II => {
          XI = II, XI.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const RI of wR) {
            const II = HR[RI].inputSlots ? Mg(eI) : Tg(RI, eI, FI, wI);
            vR.push((0, WQ.d)(RI, II))
          }
          vR.push((0, TQ.N)((0, WI.createElement)(WI.Fragment, null, (0, WI.createElement)(fc, {
            controller: zI
          }), (0, WI.createElement)(Cz, {
            store: LI
          }), (0, WI.createElement)(DX, {
            store: MR
          }), (0, WI.createElement)(Jz, {
            store: HI
          }), (0, WI.createElement)(kz, {
            store: pI
          }), (0, WI.createElement)(Sz, {
            store: KI
          }), (0, WI.createElement)(Kz, {
            store: qR
          }), (0, WI.createElement)(mJ, {
            store: NI
          }), (0, WI.createElement)(bq, {
            store: yI
          })), {
            content: (0, WI.createElement)(nc, {
              requests: wI,
              store: gI,
              power: FI,
              water: mI,
              reactor: tI,
              battery: UI,
              collider: sR,
              terminal: iI,
              quests: HI,
              tutorial: vI,
              close: TQ.p,
              leave: () => {
                KI.dropHeld(), (0, TQ.n)()
              },
              askIslands: () => {
                SR = -1 / 0, bR = Date.now(), wI.send(RR, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, TQ.n)(), eQ.b.set({
                  openEverythingMenuName: Rs.p.SOCIAL
                })
              },
              showCore: II => {
                KR({
                  kind: "core",
                  core: II
                }), wI.send(kI, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              KR(null)
            }
          })), vR.push((0, QQ.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              KR({
                kind: "quests"
              }), (0, TQ.B)()
            }
          })), vR.push(function(II, RI) {
            let sI = null,
              WI = () => {};
            const QI = RI => {
              var QI;
              let {
                tutorial: TI,
                tutorialKnown: eI
              } = RI;
              (null === (QI = sI) || void 0 === QI ? void 0 : QI.tutorial) === TI && sI.tutorialKnown === eI || (sI = {
                tutorial: TI,
                tutorialKnown: eI
              }, WI = (0, QQ.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: PO[TI],
                icon: {
                  kind: "icon",
                  name: oO[TI]
                },
                iconOnly: !0,
                disabled: !eI,
                className: "Baf2TutorialButton",
                onClick: () => {
                  II.next()
                }
              }))
            };
            QI(RI.get());
            const TI = kQ.m.subscribe(SQ, QI);
            return () => {
              kQ.m.unsubscribe(TI), WI()
            }
          }(vI, HI)), jR = !1, vR.push((0, eT.h)((() => {
            null !== Sw && pw(Sw)
          }))), vR.push(vw()), vR.push(function() {
            const II = kQ.m.subscribe(SQ, DQ),
              RI = () => {
                if (VQ) {
                  const II = VQ;
                  VQ = null, (0, bQ.u)(II)
                }
              },
              sI = kQ.m.subscribe("toggleMenu", (II => {
                "inventory" === (null === II || void 0 === II ? void 0 : II.split("|")[0]) && RI()
              })),
              WI = kQ.m.subscribe("appManagerUpdated|openInGameMenuName", (II => {
                "inventory" === II && RI()
              }));
            return () => {
              kQ.m.unsubscribe(II), kQ.m.unsubscribe(sI), kQ.m.unsubscribe(WI)
            }
          }()), vR.push(function(II) {
            const RI = bw(II),
              sI = kQ.m.subscribe(SQ, (II => {
                kw.follow(II, RI)
              }));
            return () => {
              kQ.m.unsubscribe(sI), kw.clear()
            }
          }(XI)), vR.push(function() {
            const II = document.documentElement,
              RI = (0, gz.d)(".InvenBodyRight", [], (() => {
                const RI = document.querySelector(".InvenBodyRight");
                RI && II.style.setProperty("--baf2-backpack-width", `${RI.offsetWidth}px`)
              }));
            return () => {
              RI(), II.style.removeProperty("--baf2-backpack-width")
            }
          }()), vR.push(function() {
            const II = document.documentElement;
            return II.classList.add(ww), () => {
              II.classList.remove(ww)
            }
          }()), vR.push((() => {
            lI.dispose(), OI.dispose()
          })), qI.start(XI), vR.push((() => {
            qI.dispose(), JR.dispose(), CI.dispose()
          }))
        },
        onClose: () => {
          (0, bQ.u)([]), VQ = null, mQ = new Set, Sw = null, (0, bQ.s)(new Map), Fw.clear();
          for (const II of vR) II();
          HI.dispose(), MR.dispose(), pI.dispose(), KI.dispose(), OR.dispose(), lR.dispose(XI), DI.dispose(XI), BI.dispose(XI), aI.dispose(XI), hI.dispose(XI), yI.dispose(), IR.dispose(), VI.dispose(), tI.dispose(), UI.dispose(), NI.dispose(), cR.dispose(), zR.dispose(), qR.dispose(), WR.dispose(XI), QR.dispose(XI), sR.dispose(), XR.dispose()
        },
        onAfterRender: (II, RI) => {
          var sI, WI, QI;
          try {
            qI.onAfterRender(RI)
          } catch (OI) {
            console.error("Error drawing BAF2 belt items", OI)
          }
          try {
            JR.onAfterRender(XI, TI)
          } catch (OI) {
            console.error("Error drawing BAF2 jet flames", OI)
          }
          jR || (jR = !0, wI.send("baf2ClientReady", null));
          const eI = XI.getPositionView(TI);
          zI.onAfterRender(RI, eI, cI), LI.onAfterRender(RI, eI, cI, JI), lI.run(cI), OR.onAfterRender(XI, eI), lR.onAfterRender(XI, eI), CI.onAfterRender(XI, eI), DI.onAfterRender(XI, eI), BI.onAfterRender(XI, TI, eI), aI.onAfterRender(XI, TI, eI), hI.onAfterRender(XI, TI), IR.onAfterRender(XI, eI), HI.onPlayerY(eI[1]), WR.onAfterRender(XI), QR.onAfterRender(XI, TI, eI);
          const MI = XI.getTargetedBlock();
          MR.onAfterRender(XI, TI, null !== (sI = null === MI || void 0 === MI ? void 0 : MI.kRI) && void 0 !== sI ? sI : 0, null !== (WI = null === MI || void 0 === MI ? void 0 : MI.position) && void 0 !== WI ? WI : null), XR.onAfterRender(XI, RI), jI.onMining(function(II, RI) {
            var sI, WI;
            const QI = II.getMiningBlock();
            if (!QI) return null;
            const TI = (0, rI.i)(II.getBlockId(QI[0], QI[1], QI[2])),
              eI = null !== (sI = null === (WI = II.VQI(RI)) || void 0 === WI ? void 0 : WI.name) && void 0 !== sI ? sI : null,
              gI = II.getItemStat(RI, TI.split("|")[0], "harvestLevel");
            return {
              block: TI,
              x: QI[0],
              y: QI[1],
              z: QI[2],
              GO: eI,
              level: gI
            }
          }(XI, TI), XI.isMining(), performance.now()), "dropMap" === (null === (QI = gI.get()) || void 0 === QI ? void 0 : QI.kind) && KW(eI[1]) && rR()
        },
        onPlayerChangeBlock: (II, RI, sI, WI, QI, eI) => {
          II === TI && function(II, RI, sI, WI, QI, TI, eI) {
            const gI = Qw(TI, eI, II.isPlayerCrouching(RI));
            if (null === gI) return;
            if (II.BX(sI, WI, QI, gI), !II.getClientOption(RI, "canPickUpItems")) return;
            const MI = oR[gI.split("|")[0]];
            var OI, lI, AI;
            void 0 !== MI && (OI = II.getInventoryItems(), lI = MI, AI = Dz.i.maxItemStackSize, II.getInventoryFreeSlotCount(RI) > 0 || OI.some((II => null !== II && II.name === lI && null !== II.amount && II.amount < AI))) && II.playSound(RI, (0, rw.i)("pickUp"), .5, 1)
          }(XI, II, RI, sI, WI, QI, eI)
        },
        onPlayerAltAction: (II, RI, sI, WI, QI) => {
          var eI, gI;
          if (!XI.getClientOption(TI, "canPickUpItems")) return;
          const MI = null !== (eI = null === (gI = XI.VQI(TI)) || void 0 === gI ? void 0 : gI.name) && void 0 !== eI ? eI : null,
            OI = function(II, RI) {
              const sI = II.split("|")[0];
              return SI(sI) && RI !== NW && "Sky Pack" !== RI ? sI : null
            }(QI, MI);
          if (null !== OI) return void(ER.tap(OI, performance.now()) && xw(XI, TI, OI, HI));
          if (!nW(MI)) return;
          const lI = kR.isNewPress(performance.now()),
            AI = function(II, RI, sI) {
              return !nW(RI) || sI ? null : BW(II)
            }(QI, MI, XI.isPlayerCrouching(TI));
          null !== AI && lI && XI.BX(RI, sI, WI, AI)
        },
        onPlayerAttemptAltAction: (II, RI, sI, WI, QI) => {
          if (function(II, RI, sI, WI, QI) {
              "Workbench" === WI.split("|")[0] && II.getClientOption(sI, "canCraft") && (kw.open("Workbench", QI.get(), bw(II)), RI.send("baf2WorkbenchOpened", null))
            }(XI, wI, TI, QI, HI), Kw(XI, TI, QI)) return "preventAction";
          dI.onAltAction(XI, TI, QI)
        },
        onReceivedMessageFromServer: (II, RI) => {
          if ("baf2MachineStatus" === II) {
            var sI, WI, QI, OI, lI, AI, cI, JI, EI, kI, bI, SI, vI, rI, dI, jI;
            const II = RI,
              TI = II.baf2MachineTaught;
            eI.set(II.baf2MachinePos, {
              status: II.baf2MachineStatus,
              power: null !== (sI = II.baf2MachinePower) && void 0 !== sI ? sI : null,
              opLeftMs: null !== (WI = II.baf2MachineOpLeftMs) && void 0 !== WI ? WI : null,
              dug: II.baf2MachineYield ? {
                item: II.baf2MachineYield,
                name: xI([II.baf2MachineYield])[II.baf2MachineYield]
              } : null,
              powerCap: null !== (QI = II.baf2MachinePowerCap) && void 0 !== QI ? QI : null,
              powerRates: null !== (OI = II.baf2MachinePowerRates) && void 0 !== OI ? OI : null,
              coupled: !0 === II.baf2MachineCoupled,
              couplerLevel: null !== (lI = II.baf2MachineCoupler) && void 0 !== lI ? lI : 1,
              taught: TI,
              taughtName: TI ? xI([TI])[TI] : null,
              tier: null !== (AI = II.baf2MachineTier) && void 0 !== AI ? AI : null,
              input: null !== (cI = II.baf2MachineInput) && void 0 !== cI ? cI : null,
              inertCoupler: null !== (JI = II.baf2MachineInertCoupler) && void 0 !== JI ? JI : null,
              inputShort: null !== (EI = II.baf2MachineInputShort) && void 0 !== EI ? EI : null,
              field: null !== (kI = II.baf2MachineField) && void 0 !== kI ? kI : null,
              noSeeds: !0 === II.baf2MachineNoSeeds,
              fuelFed: !0 === II.baf2MachineFuelFed,
              fuelFeeds: !0 === II.baf2MachineFuelFeeds,
              coreFull: !0 === II.baf2MachineCoreFull,
              waterUnpowered: !0 === II.baf2MachineWaterUnpowered,
              powerShort: !0 === II.baf2MachinePowerShort,
              powerWait: !0 === II.baf2MachinePowerWait,
              reactorPowered: !0 === II.baf2MachineReactorPowered,
              fuelLeftMs: null !== (bI = II.baf2MachineFuelLeftMs) && void 0 !== bI ? bI : null,
              burning: null !== (SI = II.baf2MachineBurning) && void 0 !== SI ? SI : null,
              fuelKeep: null !== (vI = II.baf2MachineFuelKeep) && void 0 !== vI ? vI : null,
              water: null !== (rI = II.baf2MachineWater) && void 0 !== rI ? rI : null,
              farm: null !== (dI = II.baf2MachineFarm) && void 0 !== dI ? dI : null,
              cryo: null !== (jI = II.baf2MachineCryo) && void 0 !== jI ? jI : null
            })
          } else if ("baf2StationOpen" === II) {
            const II = RI.baf2Station;
            ER.consumeServerOpen(II, performance.now()) || xw(XI, TI, II, HI)
          } else if ("baf2Power" === II) {
            const II = RI;
            FI.set(II), II.baf2PowerOpen && (KR({
              kind: "power"
            }), (0, TQ.B)())
          } else if (II === TR.A) {
            const II = RI;
            mI.set(II), II.baf2WaterOpen && (KR({
              kind: "water"
            }), (0, TQ.B)())
          } else if ("baf2RxPlans" === II) {
            var nI, ZI, CI;
            const II = RI;
            VI.mX(II);
            const sI = new Set(II.baf2RxPlanList.map((II => {
              let [RI, sI, WI] = II;
              return `${RI},${sI},${WI}`
            })));
            NI.retain(sI);
            const WI = null === (nI = gI.get()) || void 0 === nI ? void 0 : nI.kind,
              QI = "reactor" === WI ? null === (ZI = tI.get()) || void 0 === ZI ? void 0 : ZI.status.baf2RxAt : "battery" === WI ? null === (CI = UI.get()) || void 0 === CI ? void 0 : CI.status.baf2BatAt : void 0;
            QI && dR.has(QI.join(",")) && !sI.has(QI.join(",")) && rR(), dR = sI
          } else if ("baf2RxStatus" === II) {
            const II = RI;
            tI.set(II), II.baf2RxOpen && (KR({
              kind: "reactor"
            }), (0, TQ.B)())
          } else if ("baf2BatStatus" === II) {
            const II = RI;
            UI.set(II), II.baf2BatOpen && (KR({
              kind: "battery"
            }), (0, TQ.B)())
          } else if ("baf2RxAlarm" === II) NI.mX(RI);
          else if ("baf2Bomb" === II) yI.mX(RI, XI.getPositionView(TI));
          else if ("baf2Fallout" === II) IR.mX(RI);
          else if ("baf2ColBeams" === II) sR.onBeams(RI);
          else if ("baf2ColStatus" === II) {
            const II = RI;
            var DI, BI;
            if (sR.onStatus(II), II.baf2ColOpen) sR.onOpen(null !== (DI = null === (BI = XI.VQI(TI)) || void 0 === BI ? void 0 : BI.name) && void 0 !== DI ? DI : null), KR({
              kind: "collider"
            }), (0, TQ.B)()
          } else if ("baf2Terminal" === II) {
            const II = RI;
            var fI;
            if (iI.apply(II)) II.baf2TermReset && (KR({
              kind: "terminal"
            }), (0, TQ.B)());
            else "terminal" === (null === (fI = gI.get()) || void 0 === fI ? void 0 : fI.kind) && (gI.set(null), (0, TQ.n)())
          } else if ("baf2Core" === II) {
            var YI;
            const II = RI;
            if (MI(!0 === II.baf2CoreNuclear), function(II, RI) {
                return "core" === (null === II || void 0 === II ? void 0 : II.kind) && RI.baf2CoreTier > II.core.message.baf2CoreTier
              }(gI.get(), II)) return void(0, TQ.n)();
            if (II.baf2CoreRefresh && "core" !== (null === (YI = gI.get()) || void 0 === YI ? void 0 : YI.kind)) return;
            KR({
              kind: "core",
              core: Lw(II, xI)
            }), II.baf2CoreRefresh || (0, TQ.B)()
          } else if ("baf2WrenchUndo" === II) {
            const {
              baf2WrenchPos: II,
              baf2WrenchBlock: sI
            } = RI;
            XI.BX(II[0], II[1], II[2], sI)
          } else if ("baf2Toast" === II) {
            const II = RI;
            GI.heard(performance.now(), II.baf2ToastMs), pI.show(II)
          } else if ("baf2Area" === II) KI.arrive(RI, null !== gI.get());
          else if ("baf2Quest" === II) {
            const II = RI;
            MI(!0 === II.baf2QuestNuclear), HI.set(II, function(II, RI) {
              var sI, WI, QI, TI, eI;
              const gI = [];
              for (const [, , lI, , , , , , AI, cI] of II.baf2QuestSteps) null !== lI && gI.push(lI), gI.push(...null !== AI && void 0 !== AI ? AI : [], ...null !== cI && void 0 !== cI ? cI : []);
              II.baf2QuestReward && gI.push(II.baf2QuestReward);
              const MI = null === (sI = II.baf2QuestSide) || void 0 === sI ? void 0 : sI[2][2];
              MI && gI.push(MI), gI.push(...null !== (WI = null === (QI = II.baf2QuestSide) || void 0 === QI ? void 0 : QI[2][8]) && void 0 !== WI ? WI : [], ...null !== (TI = null === (eI = II.baf2QuestSide) || void 0 === eI ? void 0 : eI[2][9]) && void 0 !== TI ? TI : []);
              for (const [lI] of null !== (OI = II.baf2QuestAlso) && void 0 !== OI ? OI : []) {
                var OI;
                gI.push(lI)
              }
              return RI(gI)
            }(II, xI)), pw(II.baf2QuestTier)
          } else if ("baf2Route" === II) ! function(II, RI) {
            let {
              baf2RouteCells: sI,
              baf2RouteInto: WI
            } = RI;
            0 !== sI.length && WI ? II.setRouteChevrons({
              cells: sI.map(((II, RI) => {
                const [QI, , TI] = function(II, RI, sI) {
                  const WI = sI + 1 < II.length ? II[sI + 1] : RI;
                  return [WI[0] - II[sI][0], 0, WI[2] - II[sI][2]]
                }(sI, WI, RI);
                return {
                  pos: II,
                  way: [QI, TI]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : II.setRouteChevrons(null)
          }(XI, RI);
          else if ("baf2QuestBook" === II) HI.setBook(RI);
          else if ("baf2Stalls" === II) zI.set(RI.baf2StallCells);
          else if (II === Ts.l) qI.onMoves(RI);
          else if (II === Ts.h) qI.onLines(RI);
          else if ("baf2Labels" === II) LI.mX(RI);
          else if ("baf2DropMap" === II) KR({
            kind: "dropMap",
            dropMap: RI
          }), (0, TQ.B)();
          else if ("baf2Islands" === II) {
            var uI, aI;
            const II = RI;
            if (wI.syncIslandEdits(II.baf2IslandsAnswered), !II.baf2IslandsOpen && "islands" !== (null === (uI = gI.get()) || void 0 === uI ? void 0 : uI.kind)) return;
            if (II.baf2IslandsOpen) {
              var oI, PI;
              const RI = eQ.b.get("openEverythingMenuName"),
                sI = "other" !== (MR = {
                  askedAtMs: bR,
                  reaskedAtMs: xR,
                  nowMs: Date.now(),
                  panel: null !== (oI = null === (PI = gI.get()) || void 0 === PI ? void 0 : PI.kind) && void 0 !== oI ? oI : null,
                  inGameMenu: eQ.b.get("openInGameMenuName"),
                  everythingMenu: null === RI ? null : RI === Rs.p.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== II.baf2IslandsFocusInvite
                }).everythingMenu && (!!MR.focusInvite || "islands" === MR.panel && "clientGame" === MR.inGameMenu || !(MR.nowMs - MR.reaskedAtMs < xQ.b) && (MR.nowMs - MR.askedAtMs < xQ.b ? "core" === MR.panel && "clientGame" === MR.inGameMenu && null === MR.everythingMenu : "shop" === MR.everythingMenu || null === MR.inGameMenu));
              if (bR = -1 / 0, xR = -1 / 0, !sI) return void pR()
            }
            const sI = (WR = II.baf2IslandsOpen, QR = "islands" === (null === (aI = gI.get()) || void 0 === aI ? void 0 : aI.kind), eR = SR, gR = Date.now(), WR && !QR && gR - eR < xQ.b);
            KR({
              kind: "islands",
              islands: II,
              arrivedAtMs: Date.now(),
              backToCore: eO(gI.get())
            }), sI && (SR = -1 / 0, xR = Date.now(), wI.send(RR, {
              baf2IslandsAction: "open"
            })), II.baf2IslandsOpen && ("clientGame" !== eQ.b.get("openInGameMenuName") && (0, gQ.c)(), (0, TQ.B)())
          } else if ("baf2CoopTransfer" === II) {
            var hI;
            const II = RI;
            II.baf2TransferOn ? (KR({
              kind: "transfer",
              transfer: II,
              arrivedAtMs: Date.now()
            }), (0, TQ.B)()) : "transfer" === (null === (hI = gI.get()) || void 0 === hI ? void 0 : hI.kind) && (0, TQ.n)()
          } else "baf2IslandLeft" === II ? (KI.dropHeld(), null !== gI.get() && rR(), "inventory" === eQ.b.get("openInGameMenuName") && (0, gQ.c)()) : "baf2Arc" === II ? cR.mX(XI, RI) : "baf2Blade" === II ? zR.onBlade(XI, RI) : "baf2JetFlame" === II ? JR.mX(XI, RI) : "baf2GearPower" === II && qR.mX(RI);
          var WR, QR, eR, gR, MR
        }
      };
      return nR
    }
  },
  41677: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      i: () => gI
    });
    var WI = sI(421),
      QI = sI(36625),
      TI = sI(5214);

    function eI(II) {
      const RI = (0, TI.d)(II);
      return (0, WI.ic)(II, void 0 === RI ? void 0 : (0, QI.displayNameOf)(RI))
    }

    function gI(II, RI) {
      return II(eI(RI))
    }
  },
  41712: (II, RI, sI) => {
    function WI(II, RI, sI) {
      const WI = new Set,
        QI = new ResizeObserver(sI),
        TI = () => {
          const RI = new Set(document.querySelectorAll(II));
          let TI = !1;
          for (const II of WI) RI.has(II) || (QI.unobserve(II), WI.delete(II), TI = !0);
          for (const II of RI) WI.has(II) || (QI.observe(II), eI.observe(II, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), WI.add(II));
          TI && sI()
        },
        eI = new MutationObserver((RI => {
          RI.some((II => "attributes" === II.type)) && sI(), RI.some((RI => function(II, RI, sI) {
            if ("childList" !== II.type) return !1;
            for (const WI of II.addedNodes)
              if (WI instanceof Element && (WI.matches(RI) || WI.querySelector(RI))) return !0;
            for (const WI of II.removedNodes)
              if (WI instanceof Element)
                for (const II of sI)
                  if (WI.contains(II)) return !0;
            return !1
          }(RI, II, WI))) && TI()
        }));
      eI.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const gI of RI) QI.observe(gI);
      return window.addEventListener("resize", sI), TI(), sI(), () => {
        QI.disconnect(), eI.disconnect(), window.removeEventListener("resize", sI)
      }
    }
    sI.d(RI, {
      d: () => WI
    })
  },
  41696: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI
    });
    var WI = sI(41687);
    const QI = 5,
      TI = [0, 0, 0],
      eI = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function gI(II, RI, sI, gI, MI, OI) {
      let [lI, AI, cI] = gI;
      const zI = (lI + .5 - sI[0]) ** 2 + (AI - sI[1]) ** 2 + (cI + .5 - sI[2]) ** 2;
      let JI = null;
      zI <= OI ** 2 && (TI[0] = lI + .5, TI[1] = AI + MI, TI[2] = cI + .5, JI = RI.projectWorldPosToViewport(TI));
      const qI = null !== JI && JI.x > -QI && JI.x < 100 + QI && JI.y > -QI && JI.y < 100 + QI;
      return (0, WI.d)(II, !qI), qI ? (eI.x = JI.x, eI.y = JI.y, eI.distSq = zI, eI) : null
    }
  },
  41679: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      g: () => gI,
      h: () => eI
    });
    var WI = sI(950);
    const QI = "(max-height: 420px), (max-width: 650px)";

    function TI() {
      return (0, WI.b)(QI)
    }

    function eI(II) {
      return (0, WI.g)(QI, II)
    }

    function gI() {
      return (0, WI.f)(QI)
    }
  },
  41687: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => TI
    });
    const WI = new WeakMap;

    function QI(II) {
      let RI = WI.get(II);
      return RI || (RI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, WI.set(II, RI)), RI
    }

    function TI(II, RI) {
      const sI = QI(II);
      sI.hidden !== RI && (sI.hidden = RI, II.hidden = RI)
    }

    function eI(II, RI, sI) {
      const WI = QI(II);
      WI.x === RI && WI.y === sI || (WI.x = RI, WI.y = sI, II.style.translate = `${RI}vw ${sI}vh`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);