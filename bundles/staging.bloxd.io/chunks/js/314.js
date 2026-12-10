export const id = 314;
export const ids = [314];
export const modules = {
  42750: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      i: () => uN,
      m: () => KN,
      p: () => FN,
      r: () => rN,
      u: () => dN,
      y: () => fN
    });
    const tN = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ON = [0, 1, 2, 0, 2, 3],
      VN = [4, 5];

    function uN(NN, nN, eN, tN, ON) {
      for (let uN = 0; uN < 6; uN++) VN.includes(uN) === ON && LN(NN, nN, eN, tN, uN)
    }

    function KN(NN, nN, eN, tN) {
      for (let ON = 0; ON < 6; ON++) LN(NN, nN, eN, tN, ON)
    }

    function HN(NN, nN, eN, tN, ON) {
      for (let VN = 0; VN < 3; VN++) {
        const [uN, HN] = [(VN + 1) % 3, (VN + 2) % 3];
        for (const FN of [-1, 1])
          for (const fN of [-1, 1]) {
            const rN = [eN[0], eN[1], eN[2]];
            rN[uN] += FN * tN[uN] / 2, rN[HN] += fN * tN[HN] / 2;
            const dN = [ON, ON, ON];
            dN[VN] = tN[VN] + ON, KN(NN, nN, rN, dN)
          }
      }
    }

    function FN(NN, nN, eN, VN, uN) {
      for (let KN = 0; KN < 6; KN++)
        for (const HN of [0, 1]) {
          const [FN, fN, rN] = [HN + 2, HN + 1, (HN + 3) % 4], dN = NN.length / 3;
          for (const [nN, ON] of [
              [HN, fN],
              [FN, fN],
              [FN, rN],
              [HN, rN]
            ])
            for (let HN = 0; HN < 3; HN++) {
              const FN = tN[3 * (4 * KN + nN) + HN],
                fN = tN[3 * (4 * KN + ON) + HN];
              NN.push((FN + (fN - FN) * uN) * VN / 2 + eN[HN])
            }
          for (const NN of ON) nN.push(dN + NN)
        }
    }

    function fN(NN, nN, eN) {
      const tN = [nN[0] - NN[0], nN[1] - NN[1], nN[2] - NN[2]],
        ON = [(NN[0] + nN[0]) / 2, (NN[1] + nN[1]) / 2, (NN[2] + nN[2]) / 2],
        VN = [];
      for (let uN = 0; uN < 3; uN++) {
        const KN = (uN + 1) % 3,
          HN = (uN + 2) % 3;
        for (const FN of [NN[KN], nN[KN]])
          for (const fN of [NN[HN], nN[HN]]) {
            const NN = [0, 0, 0],
              nN = [eN, eN, eN];
            NN[uN] = ON[uN], nN[uN] = tN[uN] + eN, NN[KN] = FN, NN[HN] = fN, VN.push([NN, nN])
          }
      }
      return VN
    }

    function rN(NN, nN, eN) {
      const tN = nN[0][0],
        ON = [],
        VN = [];
      for (const [uN, HN] of nN) KN(ON, VN, [uN[0] - tN[0], uN[1] - tN[1], uN[2] - tN[2]], HN);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function dN(NN, nN, eN, tN) {
      const ON = [],
        VN = [];
      for (const [uN, HN, FN, fN, rN, dN] of nN) KN(ON, VN, [fN + .5, rN + .5, dN + .5], [uN, HN, FN]);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function LN(NN, nN, eN, VN, uN) {
      let [KN, HN, FN] = eN, [fN, rN, dN] = VN;
      const LN = NN.length / 3;
      for (let ON = 4 * uN; ON < 4 * uN + 4; ON++) NN.push(tN[3 * ON] * fN / 2 + KN, tN[3 * ON + 1] * rN / 2 + HN, tN[3 * ON + 2] * dN / 2 + FN);
      for (const tN of ON) nN.push(LN + tN)
    }
  },
  42706: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => Uh
    });
    var tN = eN(77);
    const ON = [{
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
      VN = 10;
    let uN = !0;

    function KN() {
      return uN
    }

    function HN(NN) {
      uN = NN
    }
    const FN = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function fN() {
      return uN ? ON.length : VN
    }

    function rN(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = ON[NN - 1]) || void 0 === eN ? void 0 : eN.reactorTier) && void 0 !== nN ? nN : 0
    }

    function dN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rN(NN) > 0;
      return eN && !uN ? "hidden" : NN <= nN ? "open" : eN ? nN < 5 ? "hidden" : nN < VN ? "teaser" : "locked" : "locked"
    }

    function LN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: tN,
        n: ON
      } = TN(NN);
      return {
        key: nN[tN],
        params: {
          [tN]: eN ? String(ON) : ON
        }
      }
    }
    const BN = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function jN(NN, nN) {
      return rN(NN) > 0 && nN < VN
    }

    function TN(NN) {
      const nN = rN(NN);
      if (nN > 0) return {
        kind: "atomic",
        n: nN,
        short: `A${nN}`
      };
      const eN = function(NN) {
        return NN >= 6 && NN <= 10 ? NN - 6 + 1 : 0
      }(NN);
      return eN > 0 ? {
        kind: "stage",
        n: eN,
        short: `S${eN}`
      } : {
        kind: "tier",
        n: NN,
        short: String(NN)
      }
    }

    function hN(NN) {
      return ON[Math.max(1, Math.min(NN, ON.length)) - 1]
    }

    function RN(NN, nN) {
      return NN < nN ? function(NN) {
        var nN;
        return null !== (nN = ON[NN]) && void 0 !== nN ? nN : null
      }(NN) : null
    }
    const XN = "baf2CoreRequest";

    function YN(NN) {
      var nN;
      return null !== (nN = NN.baf2CoreOpen) && void 0 !== nN ? nN : VN
    }
    const gN = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function JN(NN) {
      return gN.includes(NN)
    }
    const iN = (NN, nN) => nN.map((nN => [nN, [NN]])),
      wN = Object.fromEntries([...iN("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...iN("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...iN("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...iN("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...iN("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...iN("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...iN("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...iN("Parts Bench", ["Focus Lens"]), ...iN("Machine Bench", ["Laser", "Collider"]), ...iN("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...iN("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...iN("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...iN("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...iN("Tool Bench", ["Mob Cage"]), ...iN("Tool Bench", ["Pocket Terminal"]), ...iN("Tool Bench", ["Comet Beacon"]), ...iN("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function ZN(NN) {
      var nN;
      return null !== (nN = wN[NN]) && void 0 !== nN ? nN : ["Workbench"]
    }

    function bN(NN) {
      return ZN(NN)[0]
    }
    ON.slice(1).map(((NN, nN) => `Core Tier ${nN+2}`));
    var GN = eN(12141);
    const sN = ["on", "hud", "off"];

    function cN(NN) {
      return "on" === NN
    }
    const oN = "baf2RxRequest";

    function yN(NN, nN) {
      for (var eN = arguments.length, tN = new Array(eN > 2 ? eN - 2 : 0), ON = 2; ON < eN; ON++) tN[ON - 2] = arguments[ON];
      return {
        baf2RxAt: [NN[0], NN[1], NN[2]],
        baf2RxVerb: nN,
        baf2RxArgs: tN
      }
    }
    const CN = 2,
      MN = 4,
      DN = 8,
      pN = 16,
      vN = 32,
      IN = 64,
      SN = 128,
      kN = 256,
      UN = 512;
    var QN = eN(448);
    const lN = "Mob Farm",
      xN = {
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
      aN = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      PN = {
        1: 20,
        2: 60,
        3: 120
      },
      EN = "Caged ",
      mN = " Spawner Block";

    function WN(NN) {
      return `lifeform:${(0,QN.nf)(NN)}`
    }

    function zN(NN) {
      if (!NN) return null;
      if (NN.startsWith(EN)) {
        const nN = NN.slice(6);
        return aN.includes(nN) ? nN : null
      }
      if (NN.endsWith(mN)) {
        const nN = NN.slice(0, -14);
        return void 0 !== xN[nN] ? nN : null
      }
      return null
    }

    function qN(NN) {
      return !0 === NN.mobFarm
    }

    function AN(NN, nN) {
      return PN[xN[nN]] * NN.opMs / 1e3
    }
    const Nn = new Map;
    const nn = "baf2IslandsRequest",
      en = "baf2CoopRequest";

    function tn(NN) {
      const nN = ON.findIndex((nN => nN.unlocks.includes(NN)));
      return nN < 0 ? 1 : nN + 1
    }

    function On(NN) {
      return Math.floor(NN).toLocaleString("en-US")
    }
    var Vn = eN(42648);
    const un = "baf2TerminalRequest";

    function Kn(NN, nN) {
      const eN = "number" === typeof NN ? NN : "one" === NN ? 1 : "stack" === NN ? 99 : nN;
      return Math.min(nN, eN)
    }
    const Hn = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Fn(NN) {
      return [0, 1, 2, 3].map((nN => 0 !== (NN & 1 << nN)))
    }

    function fn(NN) {
      const nN = [];
      for (let eN = 8; eN + 2 < NN.length; eN += 3) nN.push([NN[eN], NN[eN + 1], NN[eN + 2]]);
      return {
        focus: [NN[0], NN[1], NN[2]],
        lasers: Fn(NN[3]),
        open: Fn(NN[4]),
        live: Fn(NN[5]),
        on: 1 === NN[6],
        state: Hn[NN[7]],
        blockers: nN
      }
    }
    const rn = "baf2ColRequest",
      dn = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Ln = [{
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
    const Bn = "Biomass",
      jn = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Tn(NN) {
      return {
        input: Bn,
        inputAmount: 1,
        output: NN,
        outputAmount: 1
      }
    }
    const hn = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Rn = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Xn = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Yn = function(NN, nN) {
        return {
          input: NN,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: nN,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      gn = function(NN, nN) {
        return {
          ...Yn(NN, nN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Jn = Rn.map((NN => gn(NN, "Biomass", 2))),
      wn = {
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
          recipes: [Yn("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Yn("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Yn("Raw Gold", "Gold Grit", 2), Yn("Messy Stone", "Sand"), Yn("Gravel", "Sand"), Yn("Raw Voltite", "Voltite Dust", 2), Yn("Moonstone", "Moonstone Dust", 4), Yn("Wheat Seeds", "Fertiliser"), Yn("Raw Uranium", "Uranium Grit", 2), gn("Mossy Messy Stone", "Sand"), ...Jn],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Yn("Iron Grit", "Iron Bar"), Yn("Copper Grit", "Copper Bar"), Yn("Gold Grit", "Gold Bar"), Yn("Raw Iron", "Iron Bar"), Yn("Raw Copper", "Copper Bar"), Yn("Raw Gold", "Gold Bar"), Yn("Sand", "Glass"), Yn("Messy Stone", "Stone"), ...QN.Jd.map((NN => Yn(NN, "Charcoal", 1, 4))), Yn("Wheat", "Bread", 1, 2), ...Rn.map(((NN, nN) => gn(NN, Xn[nN])))],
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
          recipes: [Yn("Iron Bar", "Iron Plate"), Yn("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Yn("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Yn("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Yn("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Yn("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Yn("Raw Gold", "Gold Grit", 3), Yn("Raw Voltite", "Voltite Dust", 3), Yn("Messy Stone", "Sand", 2), Yn("Gravel", "Sand", 2), Yn("Moonstone", "Moonstone Dust", 6), Yn("Raw Uranium", "Uranium Grit", 3), gn("Mossy Messy Stone", "Sand", 2), ...Jn],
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
          table: dn
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Yn("Coal", "Diamond", 1, 24), Yn("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Vn.e
      },
      Zn = {
        Crusher: [Yn("Spent Pellet", "Glow Dust"), Yn("Wheat Seeds", "Biomass"), Yn("Wheat", "Biomass"), Yn("Dead Bush", "Biomass"), Yn("Dusk Moss", "Biomass"), Yn("Rotten Flesh", "Biomass"), Yn("Bone", "Biomass", 2)],
        "Shatter Mill": [Yn("Spent Pellet", "Glow Dust"), Yn("Wheat Seeds", "Biomass"), Yn("Wheat", "Biomass"), Yn("Dead Bush", "Biomass"), Yn("Dusk Moss", "Biomass"), Yn("Rotten Flesh", "Biomass"), Yn("Bone", "Biomass", 2), ...QN.Jd.map((NN => Yn(NN, "Biomass")))],
        Smelter: [Yn("Biomass", "Fertiliser", 2)],
        Press: [Yn("Coal", "Graphite", 1, 4)]
      },
      bn = "Power Coupler",
      Gn = "Advanced Coupler",
      sn = "Nova Coupler",
      cn = [{
        item: bn,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Gn,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: sn,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const yn = new Map;

    function Cn(NN) {
      var nN, eN;
      return null !== (nN = null !== (eN = NN.fuelSlot) && void 0 !== eN ? eN : NN.couplerSlot) && void 0 !== nN ? nN : null
    }

    function Mn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!NN.couplable) throw new Error(`${NN.kind} takes no Power Coupler`);
      let eN = yn.get(NN);
      eN || (eN = [], yn.set(NN, eN));
      let tN = eN[nN];
      if (!tN) {
        var ON;
        const {
          divisor: VN,
          powerPerS: uN
        } = cn[nN - 1], KN = NN.opMs / VN, HN = void 0 !== NN.fluidMade || void 0 !== NN.cryoMade ? NN.powerPerOp : uN * KN / 1e3;
        tN = {
          ...NN,
          fuelSlot: null,
          couplerSlot: null !== (ON = Cn(NN)) && void 0 !== ON ? ON : void 0,
          opMs: KN,
          powerPerOp: HN,
          coupled: !0
        }, nN > 1 && (tN = {
          ...tN,
          couplerLevel: nN
        }), eN[nN] = tN
      }
      return tN
    }
    const Dn = new Map;
    const pn = new Map;

    function vn(NN, nN) {
      if (null === nN || (eN = nN, !jn.includes(eN))) return NN;
      var eN;
      let tN = pn.get(nN);
      return tN || (tN = {
        ...NN,
        recipes: [Tn(nN)]
      }, pn.set(nN, tN)), tN
    }

    function In(NN) {
      return !0 === NN.synth
    }
    const Sn = (NN, nN, eN, tN) => ({
        output: NN,
        outputAmount: nN,
        tier: eN,
        inputs: tN.map((NN => {
          let [nN, eN] = NN;
          return {
            item: nN,
            amount: eN
          }
        }))
      }),
      kn = Object.fromEntries([Sn("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Sn("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Sn("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Sn("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Sn("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Sn("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Sn("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Sn("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Sn("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Sn("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Sn("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Sn("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Sn("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Sn("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Sn("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Sn("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Sn("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Sn("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Sn("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Sn("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Sn("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Sn("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Sn("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Sn("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Sn("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Sn("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Sn("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Sn("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Sn("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Sn("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((NN => [NN.output, NN]))),
      Un = new Map;

    function Qn(NN, nN) {
      let eN = wn[NN];
      if (nN.atomic && (eN = function(NN) {
          const nN = Zn[NN.kind];
          if (!nN) return NN;
          let eN = Dn.get(NN.kind);
          if (!eN) {
            const tN = new Set(nN.map((NN => NN.input))),
              ON = NN.recipes.filter((NN => !tN.has(NN.input)));
            eN = {
              ...NN,
              recipes: [...ON, ...nN]
            }, Dn.set(NN.kind, eN)
          }
          return eN
        }(eN)), eN.synth) return vn(eN, nN.taught);
      if (nN.coupled && eN.couplable) return Mn(eN, nN.level);
      const tN = eN.inputSlots && null !== nN.taught ? kn[nN.taught] : void 0;
      if (!tN) return eN;
      const ON = `${NN}|${tN.output}`;
      let VN = Un.get(ON);
      return VN || (VN = {
        ...eN,
        bench: tN
      }, Un.set(ON, VN)), VN
    }
    const xn = ["Diamond", "Moonstone"];

    function an(NN) {
      return new Set(NN.flatMap((NN => NN.bonus ? [NN.output, NN.bonus.item] : [NN.output])).filter((NN => !xn.includes(NN))))
    }
    const Pn = Object.values(wn).flatMap((NN => NN.recipes));
    an(Pn.filter((NN => !0 !== NN.nuclear))), an([...Pn.filter((NN => !0 === NN.nuclear)), ...Object.values(Zn).flat()]);

    function En(NN) {
      return null === NN.inputSlot && void 0 === NN.inputSlots && void 0 === NN.powerMade && void 0 === NN.fluidMade && !NN.treeCutter && void 0 === NN.table
    }

    function mn(NN) {
      return !0 === NN.treeCutter
    }
    const Wn = ["Voltite Cell"];

    function zn(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = NN.fuels) || void 0 === eN ? void 0 : eN.some((NN => Wn.includes(NN)))) && void 0 !== nN && nN
    }
    const qn = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(QN.Jd.map((NN => [NN, 8e3]))),
        ...Object.fromEntries(QN.pe.map((NN => [NN, 2e3]))),
        "Voltite Cell": 12e4
      },
      An = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Ne = {
        "Uranium Deposit": 4e3
      };

    function ne(NN) {
      var nN;
      return null !== (nN = Object.keys(An).find((nN => An[nN] === NN))) && void 0 !== nN ? nN : null
    }

    function ee(NN) {
      return hn.includes(NN)
    }

    function te(NN) {
      return !0 !== NN.nuclear || KN()
    }
    var Oe = eN(435);
    var Ve = eN(12222),
      ue = eN(12152),
      Ke = eN(12228),
      He = eN(12216);
    const Fe = "Reactor Controller",
      fe = "Reactor Port",
      re = "Battery Cell",
      de = ["fuel", "water", "waste"],
      Le = {
        fuel: fe,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Be = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      je = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Te = "Reactor Frame",
      he = "Reactor Glass",
      Re = {
        edge: [Te],
        cap: [he, fe],
        wall: [he, fe],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Fe]
      },
      Xe = {
        edge: [re],
        cap: [re],
        wall: [re],
        inside: [re],
        ctrl: [re]
      },
      Ye = ["edge", "cap", "wall", "inside"],
      ge = ["Reactor Slag"];

    function Je(NN) {
      return ge.includes(ie(NN))
    }

    function ie(NN) {
      const nN = NN.indexOf("|");
      return nN < 0 ? NN : NN.slice(0, nN)
    }

    function we(NN) {
      return ie(NN) === Fe ? "reactor" : null
    }

    function Ze(NN) {
      return ie(NN) !== fe ? null : NN.endsWith("|Water") ? "water" : NN.endsWith("|Waste") ? "waste" : "fuel"
    }

    function be(NN) {
      const nN = Ze(NN);
      return null === nN ? null : ce(Le[de[(de.indexOf(nN) + 1) % de.length]], function(NN) {
        return NN.includes(Ge)
      }(NN))
    }
    const Ge = "|meta|rot1|Formed",
      se = new Set([Te, he, fe]);

    function ce(NN, nN) {
      var eN;
      const tN = ie(NN);
      if (!se.has(tN)) return NN;
      if (tN !== fe) return nN ? tN + Ge : tN;
      const ON = null !== (eN = Ze(NN)) && void 0 !== eN ? eN : "fuel";
      return nN ? "fuel" === ON ? tN + Ge : `${tN}${Ge}|${"water"===ON?"Water":"Waste"}` : Le[ON]
    }

    function oe(NN, nN) {
      const eN = We(NN, nN);
      if ("Air" === eN) return !1;
      const tN = "reactor" === NN ? Re : Xe;
      return Ye.some((NN => tN[NN].includes(eN))) || "reactor" === NN && ge.includes(eN)
    }

    function ye(NN) {
      return je[NN]
    }

    function Ce(NN) {
      var nN;
      return null !== (nN = Be[NN]) && void 0 !== nN ? nN : Be[1]
    }

    function Me(NN) {
      const [nN, , eN] = Ce(NN);
      return [eN, 0, -nN]
    }

    function De(NN, nN, eN, tN, ON, VN) {
      return {
        ctrl: [NN[0], NN[1], NN[2]],
        rot: Be[nN] ? nN : 1,
        w: eN,
        h: tN,
        d: ON,
        cu: VN[0],
        cv: VN[1]
      }
    }

    function pe(NN, nN) {
      return "reactor" === NN ? [Math.floor((nN - 1) / 2), 0] : [0, 0]
    }

    function ve(NN, nN, eN, tN, ON) {
      let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : NN.rot;
      if (eN === NN.w && tN === NN.h && ON === NN.d && VN === NN.rot) return NN;
      const [uN] = pe(nN, NN.w);
      if (NN.cu === uN && NN.cv <= 1) return De(NN.ctrl, VN, eN, tN, ON, pe(nN, eN));
      const KN = (NN, nN) => Math.max(1, Math.min(nN, NN));
      return De(NN.ctrl, VN, eN, tN, ON, [KN(NN.cu, eN - 2), 0 === NN.cv ? 0 : KN(NN.cv, tN - 2)])
    }
    const Ie = 11,
      Se = 2 * Ie + 1;
    new Uint8Array(Se * Se * Se);

    function ke(NN) {
      return NN.w * NN.h * NN.d
    }

    function Ue(NN) {
      const nN = Me(NN.rot);
      return [NN.ctrl[0] - nN[0] * NN.cu, NN.ctrl[1] - NN.cv, NN.ctrl[2] - nN[2] * NN.cu]
    }

    function Qe(NN) {
      return NN.cv * NN.d * NN.w + NN.cu
    }

    function le(NN, nN) {
      const eN = nN % NN.w,
        tN = Math.floor(nN / NN.w) % NN.d;
      return [eN, Math.floor(nN / (NN.w * NN.d)), tN]
    }

    function xe(NN, nN) {
      const [eN, tN, ON] = le(NN, nN), VN = Ue(NN), uN = Ce(NN.rot), KN = Me(NN.rot);
      return [VN[0] + KN[0] * eN - uN[0] * ON, VN[1] + tN, VN[2] + KN[2] * eN - uN[2] * ON]
    }

    function ae(NN, nN) {
      const eN = Ue(NN),
        tN = Ce(NN.rot),
        ON = Me(NN.rot),
        VN = nN[0] - eN[0],
        uN = nN[2] - eN[2],
        KN = VN * ON[0] + uN * ON[2],
        HN = -(VN * tN[0] + uN * tN[2]),
        FN = nN[1] - eN[1];
      return KN < 0 || KN >= NN.w || FN < 0 || FN >= NN.h || HN < 0 || HN >= NN.d ? -1 : (FN * NN.d + HN) * NN.w + KN
    }

    function Pe(NN, nN) {
      if (nN === Qe(NN)) return "ctrl";
      const [eN, tN, ON] = le(NN, nN), VN = 0 === tN || tN === NN.h - 1, uN = Number(0 === eN || eN === NN.w - 1) + Number(VN) + Number(0 === ON || ON === NN.d - 1);
      return uN >= 2 ? "edge" : 1 === uN ? VN ? "cap" : "wall" : "inside"
    }

    function Ee(NN, nN) {
      const [eN, tN, ON] = le(NN, nN);
      return 0 === eN || eN === NN.w - 1 || 0 === tN || tN === NN.h - 1 || 0 === ON || ON === NN.d - 1 ? -1 : ((tN - 1) * (NN.d - 2) + (ON - 1)) * (NN.w - 2) + (eN - 1)
    }

    function me(NN, nN) {
      const eN = NN.w - 2,
        tN = NN.d - 2,
        ON = nN % eN + 1,
        VN = Math.floor(nN / eN) % tN + 1;
      return ((Math.floor(nN / (eN * tN)) + 1) * NN.d + VN) * NN.w + ON
    }

    function We(NN, nN) {
      const eN = ie(nN);
      return "reactor" === NN && eN === Fe ? Te : eN
    }

    function ze(NN, nN, eN) {
      const tN = "ctrl" === nN ? ie(eN) : We(NN, eN);
      return ("reactor" === NN ? Re : Xe)[nN].includes(tN) ? "ok" : "Air" === tN ? "missing" : oe(NN, eN) ? "wrong" : "blocked"
    }

    function qe(NN, nN) {
      return "battery" === NN ? re : "inside" === nN ? null : function(NN, nN) {
        if ("inside" === nN || "ctrl" === nN || "battery" === NN) return null;
        return "edge" === nN ? Te : he
      }(NN, nN)
    }
    const Ae = {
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
      Nt = "Collider",
      nt = "Laser",
      et = "Star Alloy",
      tt = "Glow Dust",
      Ot = [Nt, "_Collider Focus"];

    function Vt(NN) {
      return Ot.indexOf(ie(NN))
    }

    function ut(NN) {
      return ie(NN) === nt
    }

    function Kt(NN) {
      return [
        [NN[0], NN[1], NN[2]],
        [NN[0], NN[1] + 1, NN[2]]
      ]
    }
    const Ht = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Ft(NN, nN, eN) {
      const tN = Ht[nN];
      return [NN[0] + tN[0] * eN, NN[1], NN[2] + tN[2] * eN]
    }

    function ft(NN, nN) {
      if (nN[1] !== NN[1]) return null;
      const eN = nN[0] - NN[0],
        tN = nN[2] - NN[2];
      if (0 !== eN === (0 !== tN)) return null;
      const ON = Math.abs(eN + tN);
      if (ON > Ae.LASER_D) return null;
      return {
        dir: tN < 0 ? 0 : eN > 0 ? 1 : tN > 0 ? 2 : 3,
        Uu: ON
      }
    }

    function rt(NN, nN, eN) {
      const tN = nN => Math.abs(NN[0] - nN[0]) <= 1 && Math.abs(NN[1] - nN[1]) <= 1;
      return tN(nN) || tN(eN)
    }

    function dt(NN, nN) {
      return function(NN, nN, eN, tN) {
        return [0, 1, 2, 3].map((ON => {
          for (let VN = 1; VN <= Ae.LASER_D; VN++) {
            const uN = Ft(NN, ON, VN);
            if (rt([uN[0], uN[2]], nN, eN) || !tN(uN)) return !1
          }
          return !0
        }))
      }(Kt(NN)[1], nN.spawnXZ, nN.coreXZ, (NN => NN[1] >= Ve.r && NN[1] < Ve.r + Ve.u && NN[0] >= nN.minXZ[0] && NN[0] <= nN.maxXZ[0] && NN[2] >= nN.minXZ[1] && NN[2] <= nN.maxXZ[1]))
    }
    const Lt = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Bt(NN) {
      return Math.max(48 + 16 * NN, hN(NN).machineAllowance)
    }
    const jt = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Tt(NN) {
      const nN = NN.split("|")[0];
      return jt.includes(nN) ? "Solar Panel" : nN === Ke.b ? "Fluid Pipe" : Vt(nN) >= 0 ? "Collider" : (eN = nN, Lt.includes(eN) ? nN : null);
      var eN
    }
    const ht = "buildAFactory2Game:solarPanelDescription";
    const Rt = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Xt(NN, nN) {
      var eN;
      return null !== (eN = Rt.find((eN => {
        var tN;
        return (null !== (tN = NN.level(eN)) && void 0 !== tN ? tN : 0) >= nN
      }))) && void 0 !== eN ? eN : null
    }
    const Yt = "buildAFactory2Game:";
    let gt = null;
    const Jt = {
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
      it = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      wt = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Zt = {
        "Loot Chest": `${Yt}lookRuinChestName`
      };

    function bt(NN, nN) {
      var eN, tN, ON;
      let VN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nN;
      if ("Solar Panel" === Tt(nN)) return {
        name: (0, QN.wf)(NN.displayName("Solar Panel")),
        detail: ht,
        detailItem: null
      };
      const uN = nN.endsWith(" Ore"),
        HN = (gt ??= new Set([...Object.keys((0, ue.i)()), ...Object.keys((0, Ke.r)())].map((NN => NN.split("|")[0]))), gt).has(nN),
        FN = uN || HN ? null : function(NN) {
          var nN;
          return NN.endsWith(" Log") && !NN.startsWith("Barkless ") ? "lookLog" : NN.endsWith(" Sapling") ? "lookSapling" : NN.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (nN = Jt[NN]) && void 0 !== nN ? nN : null
        }(nN);
      if (!NN.isBlock(nN) || !uN && !HN && null === FN) return null;
      const fN = null !== (eN = Zt[nN]) && void 0 !== eN ? eN : (0, QN.wc)(nN, null !== (tN = NN.displayName(VN)) && void 0 !== tN ? tN : NN.displayName(nN));
      if (null !== FN) return {
        name: fN,
        detail: `${Yt}${FN}`,
        detailItem: null
      };
      const rN = null !== (ON = it[nN]) && void 0 !== ON ? ON : KN() ? wt[nN] : void 0;
      if (HN && void 0 !== rN) return {
        name: fN,
        detail: `${Yt}${rN}`,
        detailItem: null
      };
      const dN = An[nN];
      if (void 0 !== dN) return {
        name: fN,
        detail: `${Yt}lookDeposit`,
        detailItem: (0, QN.wc)(dN, NN.displayName(dN))
      };
      const LN = NN.harvestLevel(nN);
      if (uN && "rock" === NN.harvestType(nN) && 0 !== LN) {
        const nN = Xt(NN, null !== LN && void 0 !== LN ? LN : 0);
        if (nN === Rt[0]) return {
          name: fN,
          detail: `${Yt}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== nN) return {
          name: fN,
          detail: `${Yt}lookPickaxe`,
          detailItem: (0, QN.wc)(nN, NN.displayName(nN))
        }
      }
      return {
        name: fN,
        detail: (0, QN.wf)(NN.description(nN)),
        detailItem: null
      }
    }

    function Gt(NN) {
      return NN < Ve.r - 24
    }
    const st = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const ct = "Wrench",
      ot = "Nova Wrench";

    function yt(NN) {
      return NN === ct || NN === ot
    }
    const Ct = [...Ve.N, "Belt Lift", "Belt Drop"];
    const Mt = ["Belt Lift", "Belt Drop"],
      Dt = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function pt(NN) {
      return NN.split("|")[0]
    }

    function vt(NN) {
      const nN = /\|rot(\d)/.exec(NN);
      return nN ? Number(nN[1]) : 1
    }

    function It(NN) {
      return NN % 4 + 1
    }

    function St(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === nN && "" === eN ? NN : `${NN}|meta|rot${nN}${eN}`
    }

    function kt(NN) {
      return pt(NN) === Ve.B ? (0, Ve.V)(NN) ? "gateRight" : "gateLeft" : (0, Ve.Z)(NN)
    }

    function Ut(NN) {
      const nN = pt(NN),
        eN = vt(NN);
      if (Ve.N.includes(nN)) return (0, Ve.R)(nN, It(eN), null);
      if (nN === Ve.j) return (0, Ve.db)(It(eN), (0, Ve.W)(NN));
      if (nN === Ve.D) {
        const tN = Dt[(0, Ve.Z)(NN)];
        return null === tN ? St(nN, It(eN)) : St(nN, eN, Ve.H[tN])
      }
      return nN === Ve.B ? (0, Ve.V)(NN) ? St(nN, It(eN)) : St(nN, eN, Ve.o) : He.c.includes(nN) && !Mt.includes(nN) || ee(nN) ? St(nN, It(eN)) : null
    }

    function Qt(NN) {
      return He.c.includes(NN) || ee(NN) || null !== Tt(NN)
    }

    function lt(NN) {
      return "Solar Panel" === Tt(NN)
    }
    const xt = "buildAFactory2Game:",
      Pt = {
        leftFront: `${xt}lookSplitDetail_leftFront`,
        frontRight: `${xt}lookSplitDetail_frontRight`,
        gateRight: `${xt}lookGateDetail_gateRight`
      };

    function Et(NN, nN) {
      var eN;
      let tN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ON = kt(NN),
        VN = null === ON ? null : `${xt}${ON.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${ON}`,
        uN = null === ON ? null : null !== (eN = Pt[ON]) && void 0 !== eN ? eN : null;
      if (yt(nN) && tN) {
        const eN = pt(NN);
        return nN === ot && KN() && function(NN) {
          return Ct.includes(pt(NN))
        }(NN) ? {
          mode: VN,
          detail: uN,
          next: `${xt}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: VN,
          detail: uN,
          next: Qt(eN) && !lt(eN) ? `${xt}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const HN = yt(nN) ? Ut(NN) : null;
      if (null === HN) return {
        mode: VN,
        detail: uN,
        next: null,
        nextState: null
      };
      const FN = kt(HN);
      return null === FN || vt(HN) !== vt(NN) ? {
        mode: VN,
        detail: uN,
        next: `${xt}lookWrenchTurn`,
        nextState: null
      } : {
        mode: VN,
        detail: uN,
        next: `${xt}lookWrenchNext`,
        nextState: `${xt}lookWrenchState_${FN}`
      }
    }
    const mt = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Wt = "Arc Caster",
      zt = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      qt = (Object.values(zt), "Jet Chestplate"),
      At = "Nova Jet Chestplate",
      NO = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      nO = Object.values(NO);

    function eO(NN, nN, eN) {
      return Math.min(function(NN) {
        return KN() && rN(NN) >= 5 ? 20 : 10
      }(eN), Math.floor(function(NN, nN) {
        return Math.max(0, NN) + (KN() ? Math.max(0, nN) : 0)
      }(NN, nN) / 5))
    }

    function tO(NN, nN, eN) {
      const tN = eO(nN, eN, NN),
        ON = rN(NN),
        VN = (ON >= 3 ? 55 : ON >= 1 ? 50 : NN >= 8 ? 45 : 30) + tN,
        uN = Math.max(100 + tN, 2 * VN);
      return {
        arcDamage: VN,
        arcPierce: NN >= 7 ? 2 : 1,
        arcChain: NN >= 10,
        barrierMax: (ON >= 4 ? 100 : ON >= 2 ? 90 : NN >= 9 ? 80 : NN >= 6 ? 60 : 40) + 5 * tN,
        barrierRegenPerS: ON >= 5 ? 20 : NN >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * tN,
        novaShieldRegenPerS: 32,
        bladeDamage: uN,
        bladePunch: Math.round(.5 * uN),
        forgeRank: tN
      }
    }
    const OO = {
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
    var VO = eN(40962),
      uO = eN(4044),
      KO = eN(4036),
      HO = eN(21),
      FO = eN(2004),
      fO = eN(1354),
      rO = eN.n(fO);

    function dO(NN) {
      return !0 === NN.field
    }
    const LO = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function BO(NN) {
      return LO.has(NN) ? `buildAFactory2Game:itemPlural_${(0,QN.nf)(NN)}` : null
    }
    var jO = eN(1441),
      TO = eN(1709),
      hO = eN(2573),
      RO = eN(2386),
      XO = eN(1733),
      YO = eN(40957),
      gO = eN(27),
      JO = eN(40952),
      iO = eN(42712);
    const wO = "baf2QuestView",
      ZO = "baf2PlayerY",
      bO = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class GO {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = NN, this.view = {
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
      set(NN, nN) {
        var eN, tN, ON, VN, uN, KN, HN, FN;
        const fN = JSON.stringify(NN.baf2QuestName) === JSON.stringify(this.view.name),
          rN = new Set(this.view.rows.filter((NN => NN.done)).map((NN => NN.id))),
          dN = new Set(this.view.rows.filter((NN => NN.justFinished)).map((NN => NN.id))),
          LN = NN.baf2QuestSide,
          BN = null !== LN && !0 === NN.baf2QuestSideFocus;
        let jN = !1,
          TN = 0;
        const hN = NN.baf2QuestSteps.map((NN => {
            const nN = pO(NN, bO.has(NN[0]) ? NN[0] : "" + TN++),
              eN = fN && nN.done && !rN.has(nN.id);
            return nN.justFinished = eN || fN && nN.done && dN.has(nN.id), jN ||= eN, nN
          })),
          RN = DO(hN);
        RN >= 0 && !BN && (hN[RN].current = !0);
        const XN = !fN && null !== NN.baf2QuestName,
          YN = JSON.stringify(LN && [LN[0], LN[1]]),
          gN = YN === JSON.stringify(null !== (eN = null === (tN = this.view.side) || void 0 === tN ? void 0 : tN.name) && void 0 !== eN ? eN : null),
          JN = null !== LN && !this.sidesSeen.has(YN);
        JN && this.sidesSeen.add(YN), this.serverTutorial = null !== (ON = NN.baf2QuestTutorial) && void 0 !== ON ? ON : "on", (null !== (VN = NN.baf2QuestTutorialSeq) && void 0 !== VN ? VN : 0) >= this.pickSeq && this.endPick();
        const iN = !fN || !gN || NN.baf2QuestTier !== this.view.tier;
        this.view = {
          name: NN.baf2QuestName,
          rows: hN,
          reward: NN.baf2QuestReward,
          goal: NN.baf2QuestGoal,
          pulse: this.view.pulse + (jN || XN ? 1 : 0),
          itemNames: nN,
          side: LN && {
            name: [LN[0], LN[1]],
            row: {
              ...pO(LN[2], "side"),
              current: BN
            },
            goal: null !== (uN = LN[3]) && void 0 !== uN ? uN : null
          },
          sideCameUpAt: JN ? Date.now() : this.view.sideCameUpAt,
          tier: NN.baf2QuestTier,
          core: NN.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (KN = NN.baf2QuestAlso) && void 0 !== KN ? KN : [],
          depth: null !== (HN = NN.baf2QuestDepth) && void 0 !== HN ? HN : null,
          tutorial: null !== (FN = this.pickedTutorial) && void 0 !== FN ? FN : this.serverTutorial,
          tutorialKnown: !0
        }, this.dr(), jN && this.scheduleClear(), iN && this.requestBook()
      }
      setTutorial(NN) {
        return this.endPick(), this.pickedTutorial = NN, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.dr()
        }), iO.c), this.view = {
          ...this.view,
          tutorial: NN
        }, this.dr(), this.pickSeq
      }
      onPlayerY(NN) {
        const nN = Math.floor(NN);
        nN !== this.playerY && (this.playerY = nN, this.view.depth && gO.k.dr(ZO, nN))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(NN) {
        this.view = {
          ...this.view,
          chapters: NN.baf2BookChapters
        }, this.dr()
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
            rows: this.view.rows.map((NN => NN.justFinished ? {
              ...NN,
              justFinished: !1
            } : NN))
          }, this.dr()
        }), 2400)
      }
      dr() {
        gO.k.dr(wO, this.view, !0)
      }
    }

    function sO(NN, nN) {
      return NN.sideCameUpAt > 0 && nN - NN.sideCameUpAt < 2400
    }

    function cO(NN) {
      return (null === NN.name || oO(NN)) && null === NN.side && null !== NN.chapters
    }

    function oO(NN) {
      var nN;
      return "quest_forgeOngoing" === (null === (nN = NN.name) || void 0 === nN ? void 0 : nN[0])
    }

    function yO(NN) {
      return NN.filter((NN => !bO.has(NN.key)))
    }

    function CO(NN) {
      return NN.key.startsWith("stepCraft")
    }

    function MO(NN, nN) {
      const eN = new Set,
        tN = NN.side ? [...NN.rows, NN.side.row] : NN.rows;
      for (const VN of tN)
        if (!VN.done) {
          !VN.item || nN && !CO(VN) || eN.add(VN.item);
          for (const [NN, nN, tN] of null !== (ON = VN.chips) && void 0 !== ON ? ON : []) {
            var ON;
            nN < tN && eN.add(NN)
          }
        } return eN
    }

    function DO(NN) {
      const nN = NN.findIndex((NN => !NN.done && !NN.away));
      return nN >= 0 ? nN : NN.findIndex((NN => !NN.done))
    }

    function pO(NN, nN) {
      let [eN, tN, ON, VN, uN, KN, HN, FN, fN, rN] = NN;
      return {
        id: nN,
        key: eN,
        params: tN,
        item: ON,
        amount: VN,
        total: uN,
        done: KN,
        chips: null !== HN && void 0 !== HN ? HN : null,
        current: !1,
        away: !0 === FN,
        madeFor: null !== fN && void 0 !== fN ? fN : [],
        also: null !== rN && void 0 !== rN ? rN : [],
        justFinished: !1
      }
    }
    const vO = "baf2QuestItems",
      IO = new Set;
    let SO = new Set,
      kO = null;

    function UO(NN) {
      const nN = cN(NN.tutorial),
        eN = nN ? MO(NN, !0) : IO;
      "inventory" === HO.d.get("openInGameMenuName") ? (kO = null, (0, JO.x)(eN)) : kO = eN;
      const tN = nN ? MO(NN, !1) : IO;
      (0, YO.d)(tN, SO) || (SO = tN, gO.k.dr(vO, SO))
    }

    function QO() {
      return (0, XO.d)(vO, (() => SO))
    }
    var lO = eN(42715);
    const xO = [{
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

    function aO(NN, nN) {
      return [`Deposit Seed (${NN})`, {
        item: An[`${NN} Deposit`],
        amount: nN
      }]
    }
    const PO = Object.fromEntries([aO("Coal", 8), aO("Iron", 8), aO("Copper", 8), aO("Gold", 6), aO("Voltite", 4), aO("Uranium", 4)]),
      EO = "Relay Coil",
      mO = new Map;

    function WO(NN) {
      let nN = mO.get(NN);
      if (!nN) {
        const eN = Math.max(1, NN);
        nN = xO.filter((NN => {
          var nN;
          return eN >= NN.fromTier && eN <= (null !== (nN = NN.untilTier) && void 0 !== nN ? nN : 1 / 0)
        })).map((NN => NN.later && eN >= NN.later.tier ? {
          ...NN,
          weight: NN.later.weight
        } : NN)), mO.set(NN, nN)
      }
      return nN
    }

    function zO(NN) {
      return WO(NN).some((NN => {
        let {
          item: nN
        } = NN;
        return nN === EO
      }))
    }

    function qO(NN) {
      return NN.startsWith("Deposit Seed (")
    }

    function AO(NN, nN) {
      const eN = WO(NN);
      return nN ? eN.filter((NN => nN(NN.item))) : eN
    }

    function NV(NN) {
      return NN.reduce(((NN, nN) => NN + nN.weight), 0)
    }

    function nV(NN, nN) {
      const eN = AO(NN, nN),
        tN = NV(eN);
      return eN.map((NN => ({
        find: NN,
        chance: NN.weight / tN
      })))
    }
    const eV = 6e4,
      tV = new Intl.NumberFormat("en-US");

    function OV(NN, nN) {
      const eN = NN >= 10 ? Math.round(NN) : Math.round(10 * NN) / 10;
      return 0 === eN ? "0" : `${nN}${tV.format(eN)}`
    }

    function VV(NN) {
      return NN < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? tV.format(NN) : NN < 1e6 ? `${NN<1e5?Math.floor(NN/100)/10:Math.floor(NN/1e3)}k` : Math.floor(NN / 1e5) / 10 + "M"
    }

    function uV(NN) {
      return NN < 0 ? "\u2212" + -NN : String(NN)
    }

    function KV(NN, nN) {
      const eN = Math.max(1, Math.round(nN));
      if (eN < 60) return NN("buildAFactory2Game:durationSeconds", {
        seconds: String(eN)
      });
      const tN = Math.round(eN / 60);
      if (tN < 60) return NN("buildAFactory2Game:durationMinutes", {
        minutes: String(tN)
      });
      const ON = String(Math.floor(tN / 60));
      return tN % 60 === 0 ? NN("buildAFactory2Game:durationWholeHours", {
        hours: ON
      }) : NN("buildAFactory2Game:durationHours", {
        hours: ON,
        minutes: String(tN % 60)
      })
    }
    var HV = eN(42724),
      FV = eN(1521);

    function fV(NN, nN) {
      return null !== NN && NN > nN + 1
    }

    function rV(NN) {
      const nN = 100 * NN;
      return String(nN <= 0 || nN >= 1 ? Math.round(nN) : Math.max(.1, Math.round(10 * nN) / 10))
    }

    function dV(NN) {
      let {
        item: nN,
        amount: eN
      } = NN;
      return (0, FV.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, FV.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, FV.jsx)(hO.e, {
            itemName: nN,
            amount: 0
          })
        }), eN > 1 && (0, FV.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", eN]
        })]
      })
    }

    function LV(NN) {
      let {
        label: nN,
        names: eN
      } = NN;
      const [ON, VN] = (0, tN.useState)(!1), uN = eN.join(" / ");
      return (0, FV.jsxs)(FV.Fragment, {
        children: [(0, FV.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: uN,
          "aria-expanded": ON,
          onClick: () => {
            VN(!ON)
          },
          children: nN
        }), ON && (0, FV.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: uN
        })]
      })
    }

    function BV(NN) {
      let {
        tier: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)(), {
        key: tN,
        params: ON
      } = LN(nN, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), VN = eN(`buildAFactory2Game:${tN}`, ON);
      return (0, FV.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, FV.jsx)(TO.d, {
          name: "lock"
        }), VN]
      })
    }
    const jV = (0, tN.createContext)(null);

    function TV() {
      const {
        t: NN
      } = (0, jO.D)(), nN = (0, tN.useContext)(jV);
      return (0, tN.useEffect)((() => null === nN || void 0 === nN ? void 0 : nN()), [nN]), (0, FV.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: NN("buildAFactory2Game:recipeForQuest"),
        "aria-label": NN("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function hV(NN) {
      let {
        title: nN,
        count: eN,
        children: ON,
        startOpen: VN = !0
      } = NN;
      const {
        t: uN
      } = (0, jO.D)(), [KN, HN] = (0, tN.useState)((() => VN && !(0, HV.d)())), [FN, fN] = (0, tN.useState)(0), rN = (0, tN.useCallback)((() => (fN((NN => NN + 1)), () => {
        fN((NN => NN - 1))
      })), []);
      return (0, FV.jsxs)("div", {
        className: rO()("Baf2Recipes", {
          Open: KN
        }),
        children: [(0, FV.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            HN(!KN)
          },
          "aria-expanded": KN,
          children: [uN("buildAFactory2Game:recipesToggle", {
            title: nN,
            count: String(eN)
          }), (0, FV.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: KN ? "\u25be" : "\u25b8"
          })]
        }), KN && (0, FV.jsxs)(jV.Provider, {
          value: rN,
          children: [(0, FV.jsx)("ul", {
            className: "Baf2RecipeList",
            children: ON
          }), FN > 0 && (0, FV.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, FV.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), uN("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const RV = "buildAFactory2Game:",
      XV = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const YV = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      gV = {
        "Uranium Grit": VN,
        "Raw Uranium": VN
      };

    function JV(NN) {
      var nN;
      return null !== (nN = gV[NN]) && void 0 !== nN ? nN : Math.max(tn(NN), YV[NN] ? tn(YV[NN]) : 1, function(NN) {
        const nN = ON.findIndex((nN => nN.cost.some((nN => nN.item === NN))));
        return nN > VN ? nN : 1
      }(NN))
    }

    function iV(NN, nN) {
      return wV(nN) ? JV(nN) : function(NN) {
        if (XV.has(NN)) return 1;
        const nN = ON.findIndex((nN => nN.newDeposits.some((nN => {
          let {
            block: eN
          } = nN;
          return eN === NN
        }))));
        return nN < 0 ? 1 : nN + 1
      }(NN)
    }

    function wV(NN) {
      return NN in gV || rN(JV(NN)) > 0
    }

    function ZV(NN, nN) {
      return Qn(NN, {
        coupled: !1,
        taught: null,
        atomic: KN() && nN >= 11
      }).recipes
    }

    function bV(NN, nN) {
      const eN = dN(NN, nN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rN(NN) > 0);
      return "open" === eN || "locked" === eN
    }

    function GV(NN, nN) {
      return NN.map(((NN, eN) => ({
        value: NN,
        idx: eN,
        tier: nN(NN)
      }))).sort(((NN, nN) => NN.tier - nN.tier || NN.idx - nN.idx)).map((NN => {
        let {
          value: nN
        } = NN;
        return nN
      }))
    }

    function sV(NN, nN, eN) {
      const tN = dN(NN, nN);
      if ("hidden" === tN || "open" === tN) return null;
      if ("teaser" === tN) return {
        tag: {
          translationKey: `${RV}${eN?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${RV}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const ON = LN(NN, {
          tier: eN ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        VN = LN(NN, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${RV}${ON.key}`,
          params: ON.params
        },
        reason: {
          translationKey: `${RV}${VN.key}`,
          params: VN.params
        }
      }
    }

    function cV(NN) {
      return !qO(NN)
    }

    function oV(NN) {
      let {
        seconds: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)();
      return (0, FV.jsx)(hV, {
        title: eN("buildAFactory2Game:recipesCuts", {
          seconds: nN
        }),
        count: 1,
        children: (0, FV.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, FV.jsx)(dV, {
            item: "Maple Sapling",
            amount: 1
          }), (0, FV.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, FV.jsx)(dV, {
            item: "Maple Log",
            amount: 1
          }), (0, FV.jsx)("span", {
            className: "Baf2RecipeName",
            children: eN("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function yV(NN) {
      let {
        fertilised: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)();
      return (0, FV.jsxs)(hV, {
        title: eN("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, FV.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, FV.jsx)(dV, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, FV.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, FV.jsx)(dV, {
            item: "Wheat",
            amount: 1
          }), (0, FV.jsx)(dV, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, FV.jsx)("span", {
            className: "Baf2RecipeName",
            children: eN("buildAFactory2Game:recipeField")
          })]
        }), (0, FV.jsxs)("li", {
          className: rO()("Baf2Recipe", {
            InUse: nN
          }),
          children: [(0, FV.jsx)(dV, {
            item: "Fertiliser",
            amount: 1
          }), (0, FV.jsx)("span", {
            className: "Baf2RecipeName",
            children: eN("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function CV(NN) {
      let {
        tier: nN,
        seconds: eN
      } = NN;
      const {
        t: tN
      } = (0, jO.D)(), ON = function(NN) {
        return NN >= 5 ? Ln : dn
      }(nN);
      return (0, FV.jsx)(hV, {
        title: tN("buildAFactory2Game:recipesBringsUp", {
          seconds: eN
        }),
        count: ON.length,
        children: ON.map((NN => {
          let {
            item: nN,
            chance: eN
          } = NN;
          return (0, FV.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, FV.jsx)(dV, {
              item: nN,
              amount: 1
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lO.e)(tN, nN)
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: tN("buildAFactory2Game:recipeChance", {
                percent: rV(eN)
              })
            })]
          }, nN)
        }))
      })
    }

    function MV(NN) {
      let {
        tier: nN,
        seconds: eN,
        noSeeds: tN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)(), VN = QO(), uN = nV(nN, tN ? cV : void 0), KN = tN && nV(nN).length > uN.length, HN = zO(nN);
      return (0, FV.jsxs)(hV, {
        title: ON("buildAFactory2Game:recipesRecycles", {
          seconds: eN
        }),
        count: uN.length,
        children: [uN.map((NN => {
          let {
            find: nN,
            chance: eN
          } = NN;
          return (0, FV.jsxs)("li", {
            className: "Baf2Recipe",
            children: [VN.has(nN.item) && (0, FV.jsx)(TV, {}), (0, FV.jsx)(dV, {
              item: nN.item,
              amount: nN.amount
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lO.e)(ON, nN.item)
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: ON("buildAFactory2Game:recipeChance", {
                percent: rV(eN)
              })
            })]
          }, nN.item)
        })), KN && (0, FV.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, FV.jsx)("span", {
            className: "Baf2RecipeName",
            children: ON("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), HN && (0, FV.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, FV.jsx)("span", {
            className: "Baf2RecipeName",
            children: ON("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function DV(NN) {
      let {
        tier: nN,
        seconds: eN
      } = NN;
      const {
        t: tN
      } = (0, jO.D)(), ON = Object.entries(PO).filter((NN => {
        let [, {
          item: eN
        }] = NN;
        return bV(JV(eN), nN, wV(eN))
      }));
      return (0, FV.jsx)(hV, {
        title: tN("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: eN
        }),
        count: ON.length,
        children: ON.map((NN => {
          let [nN, {
            item: eN,
            amount: ON
          }] = NN;
          return (0, FV.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, FV.jsx)(dV, {
              item: nN,
              amount: 1
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, FV.jsx)(dV, {
              item: eN,
              amount: ON
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lO.e)(tN, eN)
            })]
          }, nN)
        }))
      })
    }

    function pV(NN) {
      let {
        tier: nN,
        seconds: eN
      } = NN;
      const {
        t: tN
      } = (0, jO.D)(), ON = QO(), VN = GV(Object.entries(An).filter((NN => {
        let [eN, tN] = NN;
        return bV(iV(eN, tN), nN, wV(tN))
      })), (NN => {
        let [nN, eN] = NN;
        return iV(nN, eN)
      }));
      return (0, FV.jsx)(hV, {
        title: tN("buildAFactory2Game:recipesDigs", {
          seconds: eN
        }),
        count: VN.length,
        children: VN.map((NN => {
          let [eN, VN] = NN;
          const uN = iV(eN, VN),
            KN = uN > nN ? uN : null,
            HN = Ne[eN],
            FN = null === KN && ON.has(VN);
          return (0, FV.jsxs)("li", {
            className: rO()("Baf2Recipe", {
              Locked: null !== KN,
              Far: fV(KN, nN)
            }),
            children: [FN && (0, FV.jsx)(TV, {}), (0, FV.jsx)(dV, {
              item: eN,
              amount: 1
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, FV.jsx)(dV, {
              item: VN,
              amount: 1
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lO.e)(tN, VN)
            }), void 0 !== HN && (0, FV.jsx)("span", {
              className: "Baf2RecipeMore",
              children: tN("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / HN)
              })
            }), null !== KN && (0, FV.jsx)(BV, {
              tier: KN
            })]
          }, eN)
        }))
      })
    }

    function vV(NN) {
      var nN;
      let {
        def: eN,
        seconds: tN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)();
      return (0, FV.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, FV.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (nN = eN.fuels) && void 0 !== nN ? nN : []).map((NN => (0, FV.jsx)(dV, {
            item: NN,
            amount: 1
          }, NN))), (0, FV.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, FV.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, FV.jsx)(TO.d, {
              name: "bolt"
            }), ON("buildAFactory2Game:recipePower", {
              power: On(eN.powerMade),
              seconds: tN
            })]
          })]
        })
      })
    }

    function IV(NN) {
      let {
        def: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)();
      return (0, FV.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, FV.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, FV.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, FV.jsx)(TO.d, {
              name: "bolt"
            }), eN("buildAFactory2Game:recipeMixer", {
              cryo: OV((0, Vn.E)(nN, nN.cryoMade), "")
            })]
          })
        })
      })
    }

    function SV(NN) {
      let {
        def: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)();
      return (0, FV.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, FV.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, FV.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, FV.jsx)(TO.d, {
              name: "bolt"
            }), eN("buildAFactory2Game:recipeCondenser", {
              power: OV((0, Vn.E)(nN, nN.powerPerOp), ""),
              water: OV((0, Vn.E)(nN, nN.fluidMade), "")
            })]
          })
        })
      })
    }

    function kV(NN) {
      let {
        kind: nN,
        def: eN,
        input: tN,
        tier: ON,
        noSeeds: VN = !1
      } = NN;
      const uN = String(eN.opMs / 1e3);
      return mn(eN) ? (0, FV.jsx)(oV, {
        seconds: uN
      }) : eN.field ? (0, FV.jsx)(yV, {
        fertilised: null !== tN
      }) : eN.table ? (0, FV.jsx)(CV, {
        tier: ON,
        seconds: uN
      }) : eN.recycles ? (0, FV.jsxs)(FV.Fragment, {
        children: [(0, FV.jsx)(MV, {
          tier: ON,
          seconds: uN,
          noSeeds: VN
        }), (0, FV.jsx)(DV, {
          tier: ON,
          seconds: uN
        })]
      }) : En(eN) ? (0, FV.jsx)(pV, {
        tier: ON,
        seconds: uN
      }) : void 0 !== eN.fluidMade ? (0, FV.jsx)(SV, {
        def: eN
      }) : void 0 !== eN.cryoMade ? (0, FV.jsx)(IV, {
        def: eN
      }) : void 0 !== eN.powerMade ? (0, FV.jsx)(vV, {
        def: eN,
        seconds: uN
      }) : (0, FV.jsx)(UV, {
        kind: nN,
        input: tN,
        tier: ON,
        seconds: uN
      })
    }

    function UV(NN) {
      let {
        kind: nN,
        input: eN,
        tier: tN,
        seconds: ON
      } = NN;
      const {
        t: VN
      } = (0, jO.D)(), uN = QO(), KN = GV(function(NN) {
        const nN = new Map;
        for (const ON of NN) {
          var eN, tN;
          const NN = [ON.output, ON.outputAmount, ON.inputAmount, null === (eN = ON.bonus) || void 0 === eN ? void 0 : eN.item, null === (tN = ON.bonus) || void 0 === tN ? void 0 : tN.chance].join("|"),
            VN = nN.get(NN);
          VN ? VN.inputs.push(ON.input) : nN.set(NN, {
            inputs: [ON.input],
            inputAmount: ON.inputAmount,
            output: ON.output,
            outputAmount: ON.outputAmount,
            bonus: ON.bonus
          })
        }
        return [...nN.values()]
      }(ZV(nN, tN).filter(te)), (NN => JV(NN.output))).filter((NN => bV(JV(NN.output), tN, wV(NN.output))));
      return (0, FV.jsx)(hV, {
        title: VN("buildAFactory2Game:recipesEach", {
          seconds: ON
        }),
        count: KN.length,
        children: KN.map((NN => {
          const nN = null !== eN && NN.inputs.includes(eN),
            ON = NN.inputs.length > 3 ? [nN ? eN : NN.inputs[0]] : NN.inputs,
            KN = JV(NN.output) > tN ? JV(NN.output) : null,
            HN = null === KN && uN.has(NN.output);
          return (0, FV.jsxs)("li", {
            className: rO()("Baf2Recipe", {
              InUse: nN,
              Locked: null !== KN,
              Far: fV(KN, tN)
            }),
            children: [HN && (0, FV.jsx)(TV, {}), ON.map(((nN, eN) => (0, FV.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [eN > 0 && (0, FV.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, FV.jsx)(dV, {
                item: nN,
                amount: NN.inputAmount
              })]
            }, nN))), ON.length < NN.inputs.length && (0, FV.jsx)(LV, {
              label: VN("buildAFactory2Game:recipeMore", {
                count: String(NN.inputs.length - ON.length)
              }),
              names: NN.inputs.filter((NN => !ON.includes(NN))).map((NN => (0, lO.e)(VN, NN)))
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, FV.jsx)(dV, {
              item: NN.output,
              amount: NN.outputAmount
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lO.e)(VN, NN.output)
            }), NN.bonus && (0, FV.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [VN("buildAFactory2Game:recipeBonus", {
                percent: rV(NN.bonus.chance)
              }), (0, FV.jsx)(dV, {
                item: NN.bonus.item,
                amount: 1
              })]
            }), null !== KN && (0, FV.jsx)(BV, {
              tier: KN
            })]
          }, `${NN.output}|${NN.inputs[0]}`)
        }))
      })
    }

    function QV(NN) {
      let {
        taught: nN,
        tier: eN
      } = NN;
      const {
        t: tN
      } = (0, jO.D)(), ON = QO(), VN = GV(Object.values(kn), (NN => NN.tier)).filter((NN => bV(NN.tier, eN)));
      return (0, FV.jsx)(hV, {
        title: tN("buildAFactory2Game:benchCanMake"),
        count: VN.length,
        startOpen: !1,
        children: VN.map((NN => {
          const VN = NN.tier > eN,
            uN = !VN && ON.has(NN.output);
          return (0, FV.jsxs)("li", {
            className: rO()("Baf2Recipe", {
              InUse: NN.output === nN,
              Locked: VN,
              Far: fV(VN ? NN.tier : null, eN)
            }),
            children: [uN && (0, FV.jsx)(TV, {}), (0, FV.jsx)(dV, {
              item: NN.output,
              amount: NN.outputAmount
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lO.e)(tN, NN.output)
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), NN.inputs.map((NN => (0, FV.jsx)(dV, {
              item: NN.item,
              amount: NN.amount
            }, NN.item))), VN && (0, FV.jsx)(BV, {
              tier: NN.tier
            })]
          }, NN.output)
        }))
      })
    }
    var lV, xV, aV, PV, EV;
    const mV = wn.Generator,
      WV = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      zV = 1e3 * (null !== (lV = mV.powerMade) && void 0 !== lV ? lV : 0) / mV.opMs,
      qV = Math.min(...(null !== (xV = mV.fuels) && void 0 !== xV ? xV : []).map((NN => qn[NN]))) / 1e3,
      AV = wn["Volt Engine"],
      Nu = 1e3 * (null !== (aV = AV.powerMade) && void 0 !== aV ? aV : 0) / AV.opMs,
      nu = qn[null !== (PV = null === (EV = AV.fuels) || void 0 === EV ? void 0 : EV[0]) && void 0 !== PV ? PV : ""] / 1e3;

    function eu(NN) {
      let {
        item: nN,
        label: eN,
        value: tN,
        note: ON,
        dim: VN
      } = NN;
      return (0, FV.jsxs)("li", {
        className: rO()("Baf2PowerRow", {
          Dim: VN
        }),
        children: [(0, FV.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, FV.jsx)(hO.e, {
            itemName: nN,
            amount: 0
          })
        }), (0, FV.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, FV.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: eN
          }), ON && (0, FV.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: ON
          })]
        }), (0, FV.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: tN
        })]
      })
    }

    function tu(NN, nN, eN, tN) {
      var ON;
      const VN = void 0 === tN ? wn[NN] : function(NN, nN) {
          if (null === nN) return NN;
          let eN = Nn.get(nN);
          return eN || (eN = {
            ...NN,
            powerPerOp: AN(NN, nN),
            farmMob: nN
          }, Nn.set(nN, eN)), eN
        }(wn[NN], tN),
        uN = nN && VN.couplable ? Mn(VN, eN) : VN;
      return 1e3 * (null !== (ON = uN.powerPerOp) && void 0 !== ON ? ON : 0) / uN.opMs
    }

    function Ou(NN) {
      var nN, eN, tN, ON, VN, uN, KN, HN;
      let {
        message: FN
      } = NN;
      const {
        t: fN
      } = (0, jO.D)(), rN = (NN, nN) => fN("buildAFactory2Game:powerPerSecond", {
        rate: OV(NN, nN)
      }), [dN, LN] = FN.baf2PowerGenerators, BN = FN.baf2PowerGeneratorFuel, jN = FN.baf2PowerSunPanels, TN = null !== (nN = FN.baf2PowerSunShare) && void 0 !== nN ? nN : 1, hN = FN.baf2PowerVaults, RN = FN.baf2PowerUsers, [XN, YN] = null !== (eN = FN.baf2PowerEngines) && void 0 !== eN ? eN : [0, 0], gN = null !== (tN = FN.baf2PowerEngineCells) && void 0 !== tN ? tN : 0, JN = null !== (ON = FN.baf2PowerPads) && void 0 !== ON ? ON : 0, iN = null !== (VN = FN.baf2PowerCharge) && void 0 !== VN ? VN : 0, [wN, ZN] = null !== (uN = FN.baf2PowerReactors) && void 0 !== uN ? uN : [0, 0], [bN, GN] = null !== (KN = FN.baf2PowerBatteries) && void 0 !== KN ? KN : [0, 0];
      let sN = fN("buildAFactory2Game:powerEngineCells", {
        amount: String(gN)
      });
      gN > 0 && YN > 0 && (sN = fN("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(gN),
        time: KV(fN, gN * nu / YN)
      }));
      let cN = fN("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(BN)
      });
      BN > 0 && LN > 0 && (cN = fN("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(BN),
        time: KV(fN, BN * qV / LN)
      }));
      const oN = dN + XN + jN + wN;
      return (0, FV.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, FV.jsxs)("section", {
          children: [(0, FV.jsxs)("h3", {
            children: [fN("buildAFactory2Game:powerMaking"), (0, FV.jsx)("span", {
              children: rN(FN.baf2PowerMadePerS, "+")
            })]
          }), (0, FV.jsxs)("ul", {
            children: [0 === oN && (0, FV.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: fN("buildAFactory2Game:powerNoMakers")
            }), dN > 0 && (0, FV.jsx)(eu, {
              item: "Generator",
              label: `${(0,lO.e)(fN,"Generator")} \xd7${dN}`,
              note: `${fN("buildAFactory2Game:powerRunning",{amount:String(LN)})} \xb7 ${cN}`,
              value: rN(LN * zV, "+"),
              dim: 0 === LN
            }), XN > 0 && (0, FV.jsx)(eu, {
              item: "Volt Engine",
              label: `${(0,lO.e)(fN,"Volt Engine")} \xd7${XN}`,
              note: `${fN("buildAFactory2Game:powerRunning",{amount:String(YN)})} \xb7 ${sN}`,
              value: rN(YN * Nu, "+"),
              dim: 0 === YN
            }), jN > 0 && (0, FV.jsx)(eu, {
              item: "Solar Panel",
              label: `${(0,lO.e)(fN,"Solar Panel")} \xd7${jN}`,
              note: fN(TN < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: rN(4 * jN * TN, "+")
            }), wN > 0 && (0, FV.jsx)(eu, {
              item: "Reactor Frame",
              label: `${fN("buildAFactory2Game:powerReactors")} \xd7${wN}`,
              note: fN("buildAFactory2Game:powerRunning", {
                amount: String(ZN)
              }),
              value: rN(null !== (HN = FN.baf2PowerReactorPerS) && void 0 !== HN ? HN : 0, "+"),
              dim: 0 === ZN
            })]
          })]
        }), (0, FV.jsxs)("section", {
          children: [(0, FV.jsxs)("h3", {
            children: [fN("buildAFactory2Game:powerStorage"), (0, FV.jsx)("span", {
              children: On(FN.baf2PowerCap)
            })]
          }), (hN > 0 || bN > 0) && (0, FV.jsxs)("ul", {
            children: [hN > 0 && (0, FV.jsx)(eu, {
              item: "Charge Vault",
              label: `${(0,lO.e)(fN,"Charge Vault")} \xd7${hN}`,
              value: `+${On(8e3*hN)}`
            }), bN > 0 && (0, FV.jsx)(eu, {
              item: "Battery Cell",
              label: `${fN("buildAFactory2Game:powerBatteries")} \xd7${bN}`,
              value: `+${On(GN)}`
            })]
          })]
        }), (0, FV.jsxs)("section", {
          children: [(0, FV.jsxs)("h3", {
            children: [fN("buildAFactory2Game:powerUsing"), (0, FV.jsx)("span", {
              children: rN(FN.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, FV.jsxs)("ul", {
            children: [0 === RN.length && 0 === JN && 0 === iN && (0, FV.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: fN("buildAFactory2Game:powerNoUsers")
            }), RN.map((NN => {
              let [nN, eN, tN, ON, VN = 1, uN] = NN, KN = eN ? fN(WV[VN - 1], {
                name: (0, lO.e)(fN, nN)
              }) : (0, lO.e)(fN, nN);
              return void 0 !== uN && (KN = fN("buildAFactory2Game:powerFarmName", {
                name: KN,
                mob: fN(WN(uN))
              })), (0, FV.jsx)(eu, {
                item: nN,
                label: `${KN} \xd7${tN}`,
                note: fN("buildAFactory2Game:powerRunning", {
                  amount: String(ON)
                }),
                value: ON > 0 ? rN(ON * tu(nN, eN, VN, uN), "\u2212") : fN("buildAFactory2Game:powerIdle"),
                dim: 0 === ON
              }, `${nN}|${eN}|${VN}|${uN}`)
            })), JN > 0 && (0, FV.jsx)(eu, {
              item: "Charging Pad",
              label: `${(0,lO.e)(fN,"Charging Pad")} \xd7${JN}`,
              value: fN("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), iN > 0 && (0, FV.jsx)(eu, {
              item: "Homestead Core",
              label: fN("buildAFactory2Game:powerCharge"),
              value: rN(iN, "\u2212")
            }), FN.baf2PowerStarved > 0 && (0, FV.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, FV.jsx)(TO.d, {
                name: "triangle-exclamation"
              }), fN("buildAFactory2Game:powerStarved", {
                amount: String(FN.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Vu = eN(6488),
      uu = eN(1797),
      Ku = eN(40279);
    class Hu extends Ku.e {}

    function Fu(NN, nN) {
      const eN = () => {
          const eN = NN.get();
          if (!eN || !nN) return eN;
          const [tN, ON, VN] = eN.baf2PowerAt;
          return tN === nN[0] && ON === nN[1] && VN === nN[2] ? eN : null
        },
        [ON, VN] = (0, tN.useState)(eN);
      return (0, tN.useEffect)((() => (VN(eN()), NN.subscribe((() => {
        VN(eN())
      })))), [NN, ...null !== nN && void 0 !== nN ? nN : []]), ON
    }

    function fu(NN) {
      return {
        stored: NN.baf2PowerStored,
        cap: NN.baf2PowerCap,
        madePerS: NN.baf2PowerMadePerS,
        usedPerS: NN.baf2PowerUsedPerS
      }
    }

    function ru(NN) {
      let {
        stored: nN,
        cap: eN
      } = NN;
      return (0, FV.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, FV.jsx)("div", {
          style: {
            width: `${Math.min(100,100*nN/Math.max(1,eN))}%`
          }
        })
      })
    }

    function du(NN) {
      let {
        figures: nN,
        labelled: eN = !1
      } = NN;
      const {
        t: tN
      } = (0, jO.D)(), ON = nN.madePerS - nN.usedPerS, {
        text: VN,
        draining: uN
      } = function(NN, nN) {
        let {
          stored: eN,
          cap: tN,
          madePerS: ON,
          usedPerS: VN
        } = nN;
        const uN = ON - VN;
        return eN >= tN ? {
          text: NN("buildAFactory2Game:powerFull"),
          draining: !1
        } : uN > .05 ? {
          text: NN("buildAFactory2Game:powerFullIn", {
            time: KV(NN, (tN - eN) / uN)
          }),
          draining: !1
        } : uN < -.05 ? {
          text: NN("buildAFactory2Game:powerEmptyIn", {
            time: KV(NN, eN / -uN)
          }),
          draining: !0
        } : {
          text: NN("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(tN, nN);
      return (0, FV.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, FV.jsx)(ru, {
          stored: nN.stored,
          cap: nN.cap
        }), (0, FV.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, FV.jsx)("span", {
            children: tN(eN ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: On(nN.stored),
              cap: On(nN.cap)
            })
          }), (0, FV.jsxs)("span", {
            className: rO()("Baf2PowerNet", {
              Draining: uN
            }),
            children: [tN("buildAFactory2Game:powerPerSecond", {
              rate: OV(Math.abs(ON), ON < 0 ? "\u2212" : "+")
            }), " \xb7 ", VN]
          })]
        })]
      })
    }

    function Lu(NN) {
      let {
        stored: nN,
        cap: eN,
        rates: tN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)();
      return tN ? (0, FV.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, FV.jsx)(du, {
          figures: {
            stored: nN,
            cap: eN,
            madePerS: tN[0],
            usedPerS: tN[1]
          },
          labelled: !0
        })
      }) : (0, FV.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, FV.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, FV.jsx)(ru, {
            stored: nN,
            cap: eN
          }), (0, FV.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, FV.jsx)("span", {
              children: ON("buildAFactory2Game:powerStoredLabelled", {
                stored: On(nN),
                cap: On(eN)
              })
            })
          })]
        })
      })
    }

    function Bu(NN) {
      let {
        store: nN,
        close: eN
      } = NN;
      const {
        t: tN
      } = (0, jO.D)(), ON = Fu(nN);
      return (0, FV.jsx)(Vu.c, {
        close: eN,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, FV.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              children: [(0, FV.jsx)("h2", {
                id: "baf2PowerTitle",
                children: tN("buildAFactory2Game:powerTitle")
              }), (0, FV.jsx)("p", {
                children: tN("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, FV.jsx)(uu.i, {
              onClick: eN
            })]
          }), ON && (0, FV.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, FV.jsx)(du, {
              figures: fu(ON)
            }), (0, FV.jsx)(Ou, {
              message: ON
            })]
          })]
        })
      })
    }

    function ju(NN) {
      var nN;
      let {
        kind: eN,
        def: ON,
        rO: VN,
        power: uN,
        stored: KN,
        cap: HN
      } = NN;
      const {
        t: FN
      } = (0, jO.D)(), fN = Fu(uN, VN), [rN, dN] = (0, tN.useState)(!1);
      return (0, FV.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, FV.jsx)(kV, {
          kind: eN,
          def: ON,
          input: null,
          tier: null !== (nN = null === fN || void 0 === fN ? void 0 : fN.baf2PowerTier) && void 0 !== nN ? nN : 1
        }), (0, FV.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: FN("buildAFactory2Game:powerTitle")
        }), fN && (0, FV.jsx)(du, {
          figures: fu(fN)
        }), !fN && (0, FV.jsx)(Lu, {
          stored: KN,
          cap: HN,
          rates: null
        }), fN && (0, FV.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            dN(!rN)
          },
          "aria-expanded": rN,
          children: FN(rN ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), fN && rN && (0, FV.jsx)(Ou, {
          message: fN
        })]
      })
    }
    class Tu {
      constructor(NN) {
        this.sendMessageToServer = NN, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(NN, nN) {
        this.sendMessageToServer(NN, nN)
      }
      sendIslandEdit(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = eN, this.send(NN, nN), this.islandEdits.count
      }
      syncIslandEdits(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: eN
        } = this, tN = nN - eN.lastAtMs < iO.c;
        eN.count = tN ? Math.max(eN.count, NN) : NN
      }
    }
    const hu = (0, tN.createContext)(null);

    function Ru() {
      const NN = (0, tN.useContext)(hu);
      if (!NN) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return NN
    }

    function Xu(NN, nN) {
      return null !== nN && void 0 !== nN ? nN : 1 === NN
    }

    function Yu(NN, nN) {
      return NN.every((NN => {
        var eN;
        let [tN, , ON] = NN;
        return !Xu(ON, null === (eN = nN.get(tN)) || void 0 === eN ? void 0 : eN.jr)
      }))
    }

    function gu(NN, nN, eN) {
      if (0 === NN.size) return NN;
      const tN = new Map(NN);
      for (const [ON, VN] of NN) {
        const NN = nN.find((NN => {
          let [nN] = NN;
          return nN === ON
        }));
        (!NN || VN.jr === (1 === NN[2]) || VN.atMs < eN) && tN.delete(ON)
      }
      return tN
    }

    function Ju(NN) {
      var nN;
      let {
        rO: eN,
        input: ON,
        drops: VN,
        seconds: uN
      } = NN;
      const {
        t: KN
      } = (0, jO.D)(), HN = Ru(), [FN, fN] = (0, tN.useState)(new Map);
      (0, tN.useEffect)((() => {
        VN && fN((NN => gu(NN, VN, Date.now() - iO.c)))
      }), [VN]), (0, tN.useEffect)((() => {
        const NN = function(NN, nN) {
          let eN = null;
          for (const {
              atMs: tN
            }
            of NN.values()) eN = null === eN ? tN : Math.min(eN, tN);
          return null === eN ? null : eN + nN
        }(FN, iO.c);
        if (null === NN || !VN) return;
        const nN = setTimeout((() => {
          fN((NN => gu(NN, VN, Date.now() - iO.c)))
        }), Math.max(0, NN - Date.now()) + 1);
        return () => {
          clearTimeout(nN)
        }
      }), [FN, VN]);
      const rN = zN(ON),
        dN = null !== rN && null !== VN && Yu(VN, FN),
        LN = function(NN, nN, eN) {
          return null === NN || null === nN || Yu(nN, eN) ? 0 : PN[xN[NN]]
        }(rN, VN, FN);
      return (0, FV.jsxs)(hV, {
        title: KN("buildAFactory2Game:farmDropsTitle", {
          seconds: uN
        }),
        count: null !== (nN = null === VN || void 0 === VN ? void 0 : VN.length) && void 0 !== nN ? nN : 0,
        children: [LN > 0 && (0, FV.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: KN("buildAFactory2Game:farmDropsPower", {
            power: String(LN)
          })
        }), (null === rN || !VN) && (0, FV.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: KN("buildAFactory2Game:farmDropsEmpty")
        }), dN && (0, FV.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: KN("buildAFactory2Game:farmDropsAllVoided")
        }), null !== rN && (null === VN || void 0 === VN ? void 0 : VN.map((NN => {
          var nN;
          let [tN, ON, VN] = NN;
          const uN = ON < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            rN = Xu(VN, null === (nN = FN.get(tN)) || void 0 === nN ? void 0 : nN.jr);
          return (0, FV.jsxs)("li", {
            className: rO()("Baf2Recipe Baf2FarmDrop", {
              Voided: !rN
            }),
            children: [(0, FV.jsx)(dV, {
              item: tN,
              amount: 1
            }), (0, FV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lO.e)(KN, tN)
            }), (0, FV.jsx)("span", {
              className: "Baf2FarmRate",
              children: KN(uN, {
                amount: String(ON)
              })
            }), (0, FV.jsx)("button", {
              type: "button",
              className: rO()("Baf2FarmToggle SmallTextBold", {
                Kept: rN
              }),
              "aria-pressed": rN,
              onClick: () => {
                fN(new Map(FN).set(tN, {
                  jr: !rN,
                  atMs: Date.now()
                })), HN.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [eN[0], eN[1], eN[2]],
                  baf2FarmVoidItem: tN
                })
              },
              children: KN(rN ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, tN)
        })))]
      })
    }
    var iu;
    const wu = String(null !== (iu = wn.Synthesizer.waterPerOp) && void 0 !== iu ? iu : 0);

    function Zu(NN) {
      let {
        rO: nN,
        taught: eN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)(), VN = Ru(), [uN, KN] = (0, tN.useState)(null);
      (0, tN.useEffect)((() => {
        null !== uN && eN === uN && KN(null)
      }), [uN, eN]);
      const HN = null !== uN && void 0 !== uN ? uN : eN;
      let FN = ON("buildAFactory2Game:synthPick");
      return null !== HN && (FN = ON("buildAFactory2Game:synthGrows", {
        name: (0, lO.e)(ON, HN),
        input: (0, lO.e)(ON, Bn),
        water: wu
      })), (0, FV.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, FV.jsx)("div", {
          className: rO()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === HN
          }),
          children: FN
        }), (0, FV.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: jn.map(((NN, eN) => {
            const tN = (0, lO.e)(ON, NN),
              uN = NN === HN;
            return (0, FV.jsx)("li", {
              children: (0, FV.jsx)("button", {
                type: "button",
                className: rO()("Baf2SynthTile", {
                  Selected: uN
                }),
                title: tN,
                "aria-label": tN,
                "aria-pressed": uN,
                onClick: () => {
                  uN || (KN(NN), VN.send("baf2Synth", {
                    baf2SynthAt: [nN[0], nN[1], nN[2]],
                    baf2SynthChoice: eN
                  }))
                },
                children: (0, FV.jsx)(hO.e, {
                  itemName: NN,
                  amount: 0
                })
              })
            }, NN)
          }))
        })]
      })
    }
    const bu = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Gu(NN) {
      let {
        kind: nN,
        tier: eN,
        coupled: tN,
        level: ON,
        slot: VN
      } = NN;
      const {
        t: uN
      } = (0, jO.D)(), HN = tn(bn);
      if (!tN && null !== eN && eN < HN) return (0, FV.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, FV.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, FV.jsx)(TO.d, {
            name: "lock"
          })
        }), (0, FV.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: uN("buildAFactory2Game:upgradeLocked")
        }), (0, FV.jsx)("span", {
          className: "Baf2TierTag",
          children: uN("buildAFactory2Game:tierTag", {
            tier: String(HN)
          })
        })]
      });
      const FN = function(NN, nN) {
          if (KN() && "Crusher" !== NN && null !== nN) {
            if (su(sn, nN)) return {
              item: sn,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (su(Gn, nN)) return {
              item: Gn,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: bn,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(nN, eN),
        fN = uN(tN ? bu[ON - 1] : FN.emptyKey),
        rN = null !== eN ? function(NN, nN, eN, tN) {
          if (!KN() || !eN || "Crusher" === NN || nN < 10) return null;
          const ON = tn(sn);
          if (tN < 3 && ON > 1 && (2 === tN || nN >= ON)) return {
            tier: ON,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const VN = tn(Gn);
          if (1 === tN && VN > 1) return {
            tier: VN,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(nN, eN, tN, ON) : null;
      return (0, FV.jsxs)("div", {
        className: rO()("Baf2UpgradeSocket", {
          Fitted: tN
        }),
        children: [(0, FV.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [tN && VN, !tN && (0, FV.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, FV.jsx)(hO.e, {
              itemName: FN.item,
              amount: 0
            })
          })]
        }), (0, FV.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, FV.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: uN("buildAFactory2Game:upgradeTitle")
          }), (0, FV.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: fN
          }), tN && ON >= 2 && "Crusher" === nN && (0, FV.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: uN("buildAFactory2Game:couplerCrusherHint")
          }), rN && null !== eN && eN < rN.tier && (0, FV.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, FV.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, FV.jsx)(TO.d, {
                name: "lock"
              })
            }), uN(rN.lockedKey), (0, FV.jsx)("span", {
              className: "Baf2TierTag",
              children: uN("buildAFactory2Game:tierTag", {
                tier: String(rN.tier)
              })
            })]
          }), rN && null !== eN && eN >= rN.tier && (0, FV.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: uN(rN.nextKey)
          })]
        })]
      })
    }

    function su(NN, nN) {
      const eN = tn(NN);
      return eN > 1 && nN >= eN
    }
    var cu = eN(41197);
    const ou = (0, Vn.E)(wn.Condenser, wn.Condenser.fluidMade),
      yu = .05;
    class Cu extends Ku.e {}

    function Mu(NN) {
      return OV(NN, "")
    }

    function Du(NN, nN, eN) {
      return NN(nN ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: eN
      })
    }

    function pu(NN, nN, eN, tN) {
      return eN <= yu && tN <= yu ? null : tN <= yu || eN <= yu ? Du(NN, nN, tN <= yu ? OV(eN, "+") : OV(tN, "\u2212")) : NN(nN ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Mu(eN),
        used: Mu(tN)
      })
    }

    function vu(NN, nN) {
      return Math.min(100, 100 * NN / Math.max(1, nN))
    }

    function Iu(NN) {
      let {
        stored: nN,
        cap: eN,
        netPerS: tN,
        rates: ON,
        cryo: VN
      } = NN;
      const {
        t: uN
      } = (0, jO.D)(), KN = function(NN, nN, eN, tN) {
        return eN <= 0 ? NN("buildAFactory2Game:waterNoStorage") : nN >= eN ? NN("buildAFactory2Game:powerFull") : tN > yu ? NN("buildAFactory2Game:powerFullIn", {
          time: KV(NN, (eN - nN) / tN)
        }) : tN < -.05 ? nN <= 0 ? NN("buildAFactory2Game:waterEmpty") : NN("buildAFactory2Game:powerEmptyIn", {
          time: KV(NN, nN / -tN)
        }) : NN("buildAFactory2Game:powerSteady")
      }(uN, nN, eN, tN), HN = eN > 0 && nN < eN && Math.abs(tN) <= yu, FN = uN(VN ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), fN = null !== ON ? `${ON} \xb7 ${KN}` : HN ? FN : `${FN} \xb7 ${KN}`;
      return (0, FV.jsxs)(FV.Fragment, {
        children: [(0, FV.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, FV.jsx)("div", {
            style: {
              width: `${vu(nN,eN)}%`
            }
          })
        }), (0, FV.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, FV.jsx)("span", {
            children: eN > 0 && uN("buildAFactory2Game:powerStored", {
              stored: (0, Vn.M)(nN),
              cap: (0, Vn.M)(eN)
            })
          }), (0, FV.jsx)("span", {
            className: rO()("Baf2WaterNet", {
              Draining: tN < -.05
            }),
            children: fN
          })]
        })]
      })
    }

    function Su(NN) {
      let {
        water: nN,
        at: eN,
        side: tN = null
      } = NN;
      const {
        t: ON
      } = (0, jO.D)(), VN = Ru(), [uN, KN, HN] = nN;
      return (0, FV.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, FV.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, FV.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: ON(null === tN ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${tN}`)
          }), (0, FV.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              VN.send(Vn.z, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [eN[0], eN[1], eN[2]],
                baf2WaterOpenCryo: "cryoOut" === tN
              })
            },
            children: ON("buildAFactory2Game:waterDetails")
          })]
        }), (0, FV.jsx)(Iu, {
          stored: uN,
          cap: KN,
          netPerS: HN,
          rates: Du(ON, "cryoOut" === tN, OV(Math.abs(HN), HN < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === tN
        })]
      })
    }

    function ku(NN, nN) {
      var eN, tN, ON;
      const VN = !0 === nN.baf2WaterCryo,
        uN = null !== (eN = null === (tN = nN.baf2WaterMakers.find((NN => NN[0] === (VN ? Vn.b : "Condenser")))) || void 0 === tN ? void 0 : tN[1]) && void 0 !== eN ? eN : 0,
        KN = [],
        HN = (nN, eN, tN) => {
          nN > 0 && KN.push(NN(1 === nN ? eN : tN, {
            count: String(nN)
          }))
        };
      return VN ? HN(uN, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : HN(uN, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), HN(null !== (ON = nN.baf2WaterPipes) && void 0 !== ON ? ON : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), HN(nN.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), KN.join(" \xb7 ")
    }

    function Uu(NN, nN) {
      if (!0 === nN.baf2WaterCryo) return function(NN, nN) {
        const eN = wn[Vn.b];
        switch (nN.baf2WaterThis) {
          case "pipe":
            return {
              text: NN("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: NN("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: NN("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: NN("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: NN("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: NN("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: NN("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var tN;
            const [ON, VN] = null !== (tN = nN.baf2WaterThisRates) && void 0 !== tN ? tN : [(0, Vn.E)(eN, eN.cryoMade), (0, Vn.E)(eN, eN.powerPerOp)];
            return !0 === nN.baf2WaterDriven ? {
              text: NN("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Mu(ON)
              }),
              bad: !1
            } : {
              text: NN("buildAFactory2Game:cryoThisMixer", {
                rate: Mu(ON),
                power: Mu(VN)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: NN("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(NN, nN);
      const eN = !0 === nN.baf2WaterDriven,
        tN = wn.Condenser;
      switch (nN.baf2WaterThis) {
        case "pipe":
          return {
            text: NN("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: NN("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: NN("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: NN("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: NN("buildAFactory2Game:waterThisTank", {
              tank: (0, Vn.M)(Vn.q),
              cap: (0, Vn.M)(nN.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var ON;
          const [VN, uN] = null !== (ON = nN.baf2WaterThisRates) && void 0 !== ON ? ON : [ou, (0, Vn.E)(tN, tN.powerPerOp)];
          return eN ? {
            text: NN("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Mu(VN)
            }),
            bad: !1
          } : {
            text: NN("buildAFactory2Game:waterThisCondenser", {
              rate: Mu(VN),
              power: Mu(uN)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: NN("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Qu(NN, nN) {
      const eN = nN.baf2WaterMakers.some((NN => !0 === NN[5]));
      if (!0 === nN.baf2WaterCryo) {
        const tN = nN.baf2WaterUsedPerS - nN.baf2WaterMadePerS,
          ON = eN || tN <= yu ? 0 : (0, Vn.A)(tN);
        return 0 === ON ? null : ON > 1 ? NN("buildAFactory2Game:cryoNextMixers", {
          mixers: String(ON)
        }) : NN("buildAFactory2Game:cryoNextOne")
      }
      const tN = eN ? null : function(NN, nN) {
        const eN = nN - NN;
        return eN <= yu ? null : Math.ceil(eN / ou)
      }(nN.baf2WaterMadePerS, nN.baf2WaterUsedPerS);
      return null === tN ? null : tN > 1 ? NN("buildAFactory2Game:waterNextCondensers", {
        condensers: String(tN)
      }) : NN("buildAFactory2Game:waterNextOne")
    }

    function lu(NN) {
      let {
        item: nN,
        label: eN,
        note: tN,
        value: ON,
        dim: VN,
        bad: uN
      } = NN;
      return (0, FV.jsxs)("li", {
        className: rO()("Baf2WaterRow", {
          Dim: VN,
          Bad: uN
        }),
        children: [(0, FV.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, FV.jsx)(hO.e, {
            itemName: nN,
            amount: 0
          })
        }), (0, FV.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, FV.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: eN
          }), tN && (0, FV.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: tN
          })]
        }), (0, FV.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: ON
        })]
      })
    }

    function xu(NN) {
      return cu.s[NN] ? NN : "Reactor Port"
    }

    function au(NN) {
      let {
        message: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)(), tN = !0 === nN.baf2WaterCryo, ON = (NN, nN) => Du(eN, tN, OV(NN, nN));
      return (0, FV.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, FV.jsxs)("section", {
          children: [(0, FV.jsxs)("h3", {
            children: [eN("buildAFactory2Game:waterMakes"), (0, FV.jsx)("span", {
              children: ON(nN.baf2WaterMadePerS, "+")
            })]
          }), (0, FV.jsxs)("ul", {
            children: [0 === nN.baf2WaterMakers.length && (0, FV.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: eN(tN ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), nN.baf2WaterMakers.map((NN => {
              let [nN, tN, VN, uN, KN, HN] = NN;
              const FN = eN("buildAFactory2Game:powerRunning", {
                amount: String(VN)
              });
              let fN = KN > 0 ? eN("buildAFactory2Game:waterMakerPower", {
                running: FN,
                power: Mu(KN)
              }) : FN;
              return HN && (fN = eN(0 === VN && uN <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, FV.jsx)(lu, {
                item: nN,
                label: `${(0,lO.e)(eN,nN)} \xd7${tN}`,
                note: fN,
                value: VN > 0 || HN && uN > 0 ? ON(uN, "+") : eN("buildAFactory2Game:powerIdle"),
                dim: 0 === VN && !HN,
                bad: HN
              }, nN)
            }))]
          })]
        }), (0, FV.jsxs)("section", {
          children: [(0, FV.jsxs)("h3", {
            children: [eN("buildAFactory2Game:waterUses"), (0, FV.jsx)("span", {
              children: ON(nN.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, FV.jsxs)("ul", {
            children: [0 === nN.baf2WaterUsers.length && (0, FV.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: eN(tN ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), nN.baf2WaterUsers.map((NN => {
              let [nN, tN, VN, uN] = NN;
              const KN = cu.s[nN] ? (0, lO.e)(eN, nN) : nN;
              return (0, FV.jsx)(lu, {
                item: xu(nN),
                label: tN > 1 ? `${KN} \xd7${tN}` : KN,
                note: uN ? eN("buildAFactory2Game:waterPortFirst") : void 0,
                value: VN > 0 ? ON(VN, "\u2212") : eN("buildAFactory2Game:powerIdle"),
                dim: 0 === VN
              }, nN)
            }))]
          })]
        })]
      })
    }

    function Pu(NN) {
      var nN, eN, tN, ON, VN;
      let {
        store: uN,
        close: KN
      } = NN;
      const {
        t: HN
      } = (0, jO.D)(), FN = (0, Ku.g)(uN), fN = null !== (nN = null === FN || void 0 === FN ? void 0 : FN.baf2WaterStored) && void 0 !== nN ? nN : 0, rN = null !== (eN = null === FN || void 0 === FN ? void 0 : FN.baf2WaterCap) && void 0 !== eN ? eN : 0, dN = null !== (tN = null === FN || void 0 === FN ? void 0 : FN.baf2WaterMadePerS) && void 0 !== tN ? tN : 0, LN = null !== (ON = null === FN || void 0 === FN ? void 0 : FN.baf2WaterUsedPerS) && void 0 !== ON ? ON : 0, BN = null !== (VN = null === FN || void 0 === FN ? void 0 : FN.baf2WaterNetPerS) && void 0 !== VN ? VN : dN - LN, jN = FN && Uu(HN, FN), TN = FN && Qu(HN, FN), hN = !0 === (null === FN || void 0 === FN ? void 0 : FN.baf2WaterCryo);
      return (0, FV.jsx)(Vu.c, {
        close: KN,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, FV.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== FN && rN <= 0 ? (0, FV.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, FV.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, FV.jsx)(hO.e, {
                  itemName: hN ? Ke.f : Vn.f,
                  amount: 0
                })
              }), (0, FV.jsxs)("div", {
                children: [(0, FV.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: HN(hN ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), FN && (0, FV.jsx)("p", {
                  children: ku(HN, FN)
                })]
              })]
            }), (0, FV.jsx)(uu.i, {
              onClick: KN
            })]
          }), FN && jN && (0, FV.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, FV.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, FV.jsx)(Iu, {
                stored: fN,
                cap: rN,
                netPerS: BN,
                cryo: hN,
                rates: pu(HN, hN, dN, LN)
              })
            }), (0, FV.jsx)("div", {
              className: rO()("Baf2WaterThis", {
                Bad: jN.bad
              }),
              children: jN.text
            }), FN.baf2WaterDriven && (0, FV.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, FV.jsx)(TO.d, {
                name: "bolt"
              }), HN(hN ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), TN && (0, FV.jsx)("p", {
              className: "Baf2WaterNext",
              children: TN
            }), (0, FV.jsx)(au, {
              message: FN
            })]
          })]
        })
      })
    }

    function Eu(NN) {
      let {
        requests: nN,
        children: eN
      } = NN;
      return (0, FV.jsx)(hu.Provider, {
        value: nN,
        children: (0, FV.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: NN => {
            NN.repeat && "Enter" === NN.key && (NN.preventDefault(), NN.stopPropagation())
          },
          children: eN
        })
      })
    }
    class mu {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(NN, nN) {
        const eN = this.get(NN);
        eN && null === nN.opLeftMs && null === nN.fuelLeftMs && nN.status === eN.status ? nN = {
          ...nN,
          opLeftMs: eN.opLeftMs,
          fuelLeftMs: eN.fuelLeftMs,
          burning: eN.burning
        } : this.updates++, this.pos = NN, this.view = nN;
        for (const tN of this.listeners) tN()
      }
      get(NN) {
        return null !== this.pos && this.pos[0] === NN[0] && this.pos[1] === NN[1] && this.pos[2] === NN[2] ? this.view : null
      }
      forget(NN) {
        null !== this.get(NN) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function Wu(NN, nN, eN, tN) {
      return "noFuel" === nN && tN && !zn(wn[NN]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === nN && !0 === (null === eN || void 0 === eN ? void 0 : eN.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === nN && !0 === (null === eN || void 0 === eN ? void 0 : eN.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === nN && !0 === (null === eN || void 0 === eN ? void 0 : eN.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === nN && !0 === (null === eN || void 0 === eN ? void 0 : eN.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : zu(nN, eN) ? "buildAFactory2Game:machineStatus_noInputShort" : function(NN, nN) {
        const eN = wn[NN];
        if ("noFuel" === nN && void 0 !== eN.fuels) return zn(eN) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (eN.mobFarm && ("noInput" === nN || "badInput" === nN)) return `buildAFactory2Game:machineStatus_${nN}MobFarm`;
        if ("outputFull" === nN && (void 0 !== eN.table || eN.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === nN && In(eN)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== eN.cryoMade && ("noInput" === nN || "noOutlet" === nN || "fluidFull" === nN)) return `buildAFactory2Game:machineStatus_${nN}Mixer`;
        return `buildAFactory2Game:machineStatus_${nN}`
      }(NN, nN)
    }

    function zu(NN, nN) {
      return "noInput" === NN && null !== nN && void 0 !== nN && nN.input && nN.inputShort ? {
        input: nN.input,
        short: nN.inputShort
      } : null
    }

    function qu(NN) {
      return dO(NN) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== NN.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Au(NN) {
      const nN = (0, QN.nf)(NN);
      return `Baf2Pane Baf2Pane${nN.charAt(0).toUpperCase()}${nN.slice(1)}`
    }

    function NK(NN, nN) {
      const [eN, ON] = (0, tN.useState)((() => NN.get(nN)));
      return (0, tN.useEffect)((() => {
        ON(NN.get(nN));
        const eN = NN.subscribe((() => {
          ON(NN.get(nN))
        }));
        return () => {
          eN(), NN.forget(nN)
        }
      }), [NN, ...nN]), eN
    }

    function nK(NN, nN, eN, tN) {
      const ON = wn[NN],
        VN = nN && ON.couplable ? Mn(ON, eN) : ON,
        uN = null !== tN && En(VN) ? function(NN, nN) {
          var eN;
          return null !== (eN = null !== nN && En(NN) ? Ne[nN] : void 0) && void 0 !== eN ? eN : NN.opMs
        }(VN, ne(tN)) : VN.opMs;
      return uN === VN.opMs ? VN : {
        ...VN,
        opMs: uN
      }
    }

    function eK(NN) {
      let {
        running: nN,
        opMs: eN,
        opLeftMs: tN,
        updateCount: ON
      } = NN;
      return (0, FV.jsx)("div", {
        className: rO()("Baf2MachineProgress", {
          Running: nN
        }),
        children: (0, FV.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: eN / 1e3 + "s",
            animationDelay: null === tN ? void 0 : (tN - eN) / 1e3 + "s"
          }
        }, ON)
      })
    }

    function tK(NN) {
      let {
        running: nN,
        leftMs: eN,
        periodMs: tN,
        updateCount: ON
      } = NN;
      const {
        t: VN
      } = (0, jO.D)(), uN = Math.min(Math.max(null !== eN && void 0 !== eN ? eN : 0, 0), tN), KN = nN && uN > 0, HN = VN("buildAFactory2Game:machineBarFuel");
      return (0, FV.jsx)("div", {
        className: rO()("Baf2FuelBurn", {
          Draining: KN
        }),
        role: "img",
        title: HN,
        "aria-label": HN,
        children: (0, FV.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: KN ? {
            animationDuration: tN / 1e3 + "s",
            animationDelay: (uN - tN) / 1e3 + "s"
          } : {
            transform: `scaleY(${uN/tN})`
          }
        }, ON)
      })
    }

    function OK(NN, nN, eN) {
      let [tN, ON] = eN;
      const VN = 1 !== tN ? BO(nN) : null;
      return {
        amount: tN,
        have: ON,
        item: NN(VN || (0, lO.c)(nN))
      }
    }

    function VK(NN) {
      return En(NN) ? "buildAFactory2Game:machineBarMining" : mn(NN) ? "buildAFactory2Game:machineBarCutting" : void 0 !== NN.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function uK(NN) {
      var nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN, RN, XN;
      let {
        kind: YN,
        rO: gN,
        store: JN,
        power: iN,
        renderSlot: wN
      } = NN;
      const {
        t: ZN
      } = (0, jO.D)(), bN = NK(JN, gN), GN = wn[YN], sN = null !== (nN = null === bN || void 0 === bN ? void 0 : bN.coupled) && void 0 !== nN && nN, cN = null !== (eN = null === bN || void 0 === bN ? void 0 : bN.couplerLevel) && void 0 !== eN ? eN : 1, oN = nK(YN, sN, cN, null !== (tN = null === bN || void 0 === bN || null === (ON = bN.dug) || void 0 === ON ? void 0 : ON.item) && void 0 !== tN ? tN : null), yN = null !== (VN = null === bN || void 0 === bN ? void 0 : bN.status) && void 0 !== VN ? VN : null, CN = null !== (uN = null === bN || void 0 === bN ? void 0 : bN.power) && void 0 !== uN ? uN : null, MN = null !== (KN = null === bN || void 0 === bN ? void 0 : bN.opLeftMs) && void 0 !== KN ? KN : null, DN = null !== (HN = null === bN || void 0 === bN ? void 0 : bN.dug) && void 0 !== HN ? HN : null, pN = null !== DN && En(GN) ? Ne[null !== (FN = ne(DN.item)) && void 0 !== FN ? FN : ""] : void 0, vN = void 0 === pN ? null : 6e4 / pN, IN = null !== (fN = null === bN || void 0 === bN ? void 0 : bN.powerCap) && void 0 !== fN ? fN : 4e3, SN = null !== (rN = null === bN || void 0 === bN ? void 0 : bN.tier) && void 0 !== rN ? rN : null, kN = void 0 !== oN.powerMade, UN = null !== GN.fuelSlot ? wN(GN.fuelSlot) : null, QN = Cn(GN), lN = !sN && !0 === (null === bN || void 0 === bN ? void 0 : bN.fuelFed), xN = !sN && !0 === (null === bN || void 0 === bN ? void 0 : bN.fuelFeeds), aN = null !== GN.fuelSlot && !sN, PN = null !== (dN = null === bN || void 0 === bN ? void 0 : bN.fuelLeftMs) && void 0 !== dN ? dN : null, EN = function(NN, nN, eN) {
        var tN;
        const ON = null === nN ? void 0 : qn[nN];
        return Math.max(null !== (tN = null !== ON && void 0 !== ON ? ON : eN) && void 0 !== tN ? tN : 0, NN.opMs)
      }(oN, null !== (LN = null === bN || void 0 === bN ? void 0 : bN.burning) && void 0 !== LN ? LN : null, PN), mN = null !== (BN = null === bN || void 0 === bN ? void 0 : bN.fuelKeep) && void 0 !== BN ? BN : null, WN = null === yN ? null : Wu(YN, yN, bN, lN), zN = null === yN ? null : zu(yN, bN);
      return (0, FV.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, FV.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, FV.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ZN((0, lO.c)(YN))
          }), DN && (0, FV.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [ZN("Tree Cutter" === YN ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, FV.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, FV.jsx)(hO.e, {
                itemName: DN.item,
                amount: 0
              })
            }), (0, FV.jsx)(RO.b, {
              text: DN.name
            })]
          }), null !== vN && (0, FV.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: ZN("buildAFactory2Game:machineDigsFixed", {
              perMin: String(vN)
            })
          }), (null === bN || void 0 === bN ? void 0 : bN.field) && (0, FV.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, FV.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, FV.jsx)(hO.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), ZN("buildAFactory2Game:machineField", {
              planted: String(bN.field[0]),
              ripe: String(bN.field[1])
            })]
          }), (0, FV.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, FV.jsxs)("div", {
              className: rO()("Baf2MachineColumn", {
                Baf2Burns: aN
              }),
              children: [null !== oN.inputSlot && (0, FV.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, FV.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ZN(qu(oN))
                }), wN(oN.inputSlot)]
              }), null !== GN.fuelSlot && !sN && (0, FV.jsxs)("div", {
                className: rO()("Baf2MachineSlot", {
                  Baf2FuelFed: lN
                }),
                children: [(0, FV.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [lN && (0, FV.jsx)(TO.d, {
                    name: "fire"
                  }), ZN("buildAFactory2Game:machineFuel")]
                }), (0, FV.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, FV.jsx)(tK, {
                    running: "running" === yN,
                    leftMs: PN,
                    periodMs: EN,
                    updateCount: JN.updateCount
                  }), UN]
                })]
              }), null !== GN.fuelSlot && sN && (0, FV.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, FV.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ZN("buildAFactory2Game:machineFuel")
                }), (0, FV.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: ZN("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": ZN("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, FV.jsx)(TO.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, FV.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, FV.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ZN(VK(oN))
              }), (0, FV.jsx)(eK, {
                running: "running" === yN,
                opMs: oN.opMs,
                opLeftMs: MN,
                updateCount: JN.updateCount
              })]
            }), oN.outputSlots.length > 0 && (0, FV.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, FV.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ZN("buildAFactory2Game:machineOutput")
              }), (0, FV.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: oN.outputSlots.map((NN => (0, FV.jsx)("div", {
                  children: wN(NN)
                }, NN)))
              })]
            }), null !== CN && kN && (0, FV.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, FV.jsx)("div", {
                style: {
                  height: 100 * CN / IN + "%"
                }
              })
            })]
          }), aN && null !== mN && (0, FV.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, FV.jsx)(TO.d, {
              name: "arrows-rotate"
            }), ZN(mn(oN) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(mN)
            })]
          }), (lN || xN) && (0, FV.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, FV.jsx)(TO.d, {
              name: "fire"
            }), ZN(lN ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), GN.couplable && (0, FV.jsx)(Gu, {
            kind: YN,
            tier: SN,
            coupled: sN,
            level: cN,
            slot: QN === GN.fuelSlot ? UN : null !== QN ? wN(QN) : null
          }), null !== CN && !kN && !0 === (null === bN || void 0 === bN ? void 0 : bN.reactorPowered) && (0, FV.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: ZN("buildAFactory2Game:machineReactorPowered")
          }), null !== CN && !kN && !0 !== (null === bN || void 0 === bN ? void 0 : bN.reactorPowered) && (0, FV.jsx)(Lu, {
            stored: CN,
            cap: IN,
            rates: null !== (jN = null === bN || void 0 === bN ? void 0 : bN.powerRates) && void 0 !== jN ? jN : null
          }), (null === bN || void 0 === bN ? void 0 : bN.water) && (0, FV.jsx)(Su, {
            water: bN.water,
            at: gN,
            side: bN.cryo ? "waterIn" : null
          }), (null === bN || void 0 === bN ? void 0 : bN.cryo) && (0, FV.jsx)(Su, {
            water: bN.cryo,
            at: gN,
            side: "cryoOut"
          }), null !== bN && void 0 !== bN && bN.inertCoupler ? (0, FV.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: ZN("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, lO.e)(ZN, bN.inertCoupler)
            })
          }) : null !== WN && (0, FV.jsx)("div", {
            className: rO()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== yN
            }),
            children: ZN(WN, zN ? OK(ZN, zN.input, zN.short) : void 0)
          })]
        }), (0, FV.jsxs)("div", {
          className: rO()("Baf2MachineSide", {
            Baf2SynthSide: In(GN)
          }),
          children: [In(GN) && (0, FV.jsx)(Zu, {
            rO: gN,
            taught: null !== (TN = null === bN || void 0 === bN ? void 0 : bN.taught) && void 0 !== TN ? TN : null
          }, gN.join(",")), kN && (0, FV.jsx)(ju, {
            kind: YN,
            def: oN,
            rO: gN,
            power: iN,
            stored: null !== CN && void 0 !== CN ? CN : 0,
            cap: IN
          }), qN(GN) && (0, FV.jsx)(Ju, {
            rO: gN,
            input: null !== (hN = null === bN || void 0 === bN ? void 0 : bN.input) && void 0 !== hN ? hN : null,
            drops: null !== (RN = null === bN || void 0 === bN ? void 0 : bN.farm) && void 0 !== RN ? RN : null,
            seconds: String(oN.opMs / 1e3)
          }), !kN && !qN(GN) && !In(GN) && (0, FV.jsx)(kV, {
            kind: YN,
            def: oN,
            input: null !== (XN = null === bN || void 0 === bN ? void 0 : bN.input) && void 0 !== XN ? XN : null,
            tier: null !== SN && void 0 !== SN ? SN : 1,
            noSeeds: !0 === (null === bN || void 0 === bN ? void 0 : bN.noSeeds)
          })]
        })]
      })
    }

    function KK(NN, nN, eN, tN) {
      var ON;
      const VN = wn[NN],
        uN = [VN.inputSlot, VN.fuelSlot, ...null !== (ON = VN.inputSlots) && void 0 !== ON ? ON : []].filter((NN => null !== NN));
      return {
        render: ON => {
          let {
            rO: VN,
            renderSlot: uN
          } = ON;
          return (0, FV.jsx)(Eu, {
            requests: tN,
            children: (0, FV.jsx)(uK, {
              kind: NN,
              rO: VN,
              store: nN,
              power: eN,
              renderSlot: uN
            })
          })
        },
        quickMoveRange: uN.length > 0 ? [Math.min(...uN), Math.max(...uN) + 1] : [0, 0],
        className: Au(NN)
      }
    }
    const HK = "Assembler";

    function FK(NN) {
      var nN, eN, tN, ON, VN, uN, KN, HN, FN;
      let {
        rO: fN,
        store: rN,
        renderSlot: dN
      } = NN;
      const {
        t: LN
      } = (0, jO.D)(), BN = NK(rN, fN), jN = null !== (nN = null === BN || void 0 === BN ? void 0 : BN.tier) && void 0 !== nN ? nN : 1, TN = null !== (eN = null === BN || void 0 === BN ? void 0 : BN.taught) && void 0 !== eN ? eN : null, hN = Qn(HK, {
        coupled: !1,
        taught: TN
      }), RN = null !== (tN = hN.bench) && void 0 !== tN ? tN : null, XN = null !== (ON = null === BN || void 0 === BN ? void 0 : BN.status) && void 0 !== ON ? ON : null, YN = null !== (VN = null === BN || void 0 === BN ? void 0 : BN.power) && void 0 !== VN ? VN : null, gN = null !== (uN = null === BN || void 0 === BN ? void 0 : BN.powerCap) && void 0 !== uN ? uN : 4e3;
      return (0, FV.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, FV.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, FV.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: LN((0, lO.c)(HK))
          }), RN && (0, FV.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [LN("buildAFactory2Game:benchMakes"), (0, FV.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, FV.jsx)(hO.e, {
                itemName: RN.output,
                amount: 0
              })
            }), (null === BN || void 0 === BN ? void 0 : BN.taughtName) && (0, FV.jsx)(RO.b, {
              text: BN.taughtName
            }), RN.outputAmount > 1 && (0, FV.jsxs)("span", {
              children: ["\xd7", RN.outputAmount]
            })]
          }), !RN && (0, FV.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: LN("buildAFactory2Game:benchTeachHint")
          }), (0, FV.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, FV.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (KN = hN.inputSlots) && void 0 !== KN ? KN : []).map(((NN, nN) => {
                const eN = null === RN || void 0 === RN ? void 0 : RN.inputs[nN];
                return (0, FV.jsxs)("div", {
                  className: rO()("Baf2BenchInput", {
                    Spare: !eN
                  }),
                  children: [(0, FV.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [dN(NN), eN && (0, FV.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, FV.jsx)(hO.e, {
                        itemName: eN.item,
                        amount: 0
                      })
                    })]
                  }), (0, FV.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: eN ? `\xd7${eN.amount}` : "\xa0"
                  })]
                }, NN)
              }))
            }), (0, FV.jsx)(eK, {
              running: "running" === XN,
              opMs: hN.opMs,
              opLeftMs: null !== (HN = null === BN || void 0 === BN ? void 0 : BN.opLeftMs) && void 0 !== HN ? HN : null,
              updateCount: rN.updateCount
            }), (0, FV.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, FV.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: LN("buildAFactory2Game:machineOutput")
              }), (0, FV.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: hN.outputSlots.map((NN => (0, FV.jsx)("div", {
                  children: dN(NN)
                }, NN)))
              })]
            })]
          }), null !== YN && (0, FV.jsx)(Lu, {
            stored: YN,
            cap: gN,
            rates: null !== (FN = null === BN || void 0 === BN ? void 0 : BN.powerRates) && void 0 !== FN ? FN : null
          }), null !== XN && (0, FV.jsx)("div", {
            className: rO()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== XN
            }),
            children: LN(Wu(HK, XN, BN, !1))
          }), RN && RN.inputs.length > 1 && (0, FV.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: LN("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, FV.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, FV.jsx)(QV, {
            taught: TN,
            tier: jN
          }), RN && (0, FV.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: LN("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function fK(NN) {
      var nN;
      const eN = null !== (nN = wn[HK].inputSlots) && void 0 !== nN ? nN : [];
      return {
        render: nN => {
          let {
            rO: eN,
            renderSlot: tN
          } = nN;
          return (0, FV.jsx)(FK, {
            rO: eN,
            store: NN,
            renderSlot: tN
          })
        },
        quickMoveRange: [Math.min(...eN), Math.max(...eN) + 1],
        className: Au(HK)
      }
    }
    var rK = eN(125),
      dK = eN(1373),
      LK = eN(3723);
    const BK = 600,
      jK = .5,
      TK = 4,
      hK = 1200,
      RK = 140,
      XK = 100,
      YK = 32,
      gK = 16,
      JK = 100.5,
      iK = 90,
      wK = 1.5,
      ZK = 50;

    function bK(NN) {
      switch (ie(NN)) {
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
    const GK = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function sK(NN) {
      const nN = Math.ceil(60 * NN / XK);
      return {
        fuel: Math.max(YK, nN),
        waste: Math.max(gK, nN)
      }
    }

    function cK(NN, nN, eN) {
      const [tN, ON, VN] = [NN - 2, nN - 2, eN - 2];
      return 2 * (tN * ON + ON * VN + VN * tN) * RK
    }

    function oK(NN, nN, eN) {
      return Math.max(0, NN - 2) * Math.max(0, nN - 2) * Math.max(0, eN - 2)
    }

    function yK(NN, nN) {
      const [eN, tN, ON] = NN, VN = eN * tN * ON, uN = new Float32Array(VN);
      let KN = 0,
        HN = 0,
        FN = 0,
        fN = 0,
        rN = 0;
      const dN = (NN, VN, uN) => NN < 0 || NN >= eN || VN < 0 || VN >= tN || uN < 0 || uN >= ON ? 0 : nN[(VN * ON + uN) * eN + NN];
      for (let TN = 0; TN < tN; TN++)
        for (let NN = 0; NN < ON; NN++)
          for (let tN = 0; tN < eN; tN++) {
            const VN = (TN * ON + NN) * eN + tN,
              LN = nN[VN];
            if (1 === LN) {
              KN++;
              let nN = 0;
              for (const [eN, ON, VN] of GK) {
                const uN = dN(tN + eN, TN + ON, NN + VN);
                1 !== uN && 2 !== uN || nN++
              }
              uN[VN] = BK * (1 + jK * Math.min(nN, TK)), fN += uN[VN]
            } else if (2 === LN) HN++;
            else if (3 === LN) {
              FN++;
              GK.some((nN => {
                let [eN, ON, VN] = nN;
                return 1 === dN(tN + eN, TN + ON, NN + VN)
              })) && (rN += hK)
            }
          }
      const LN = cK(eN + 2, tN + 2, ON + 2),
        BN = Math.min(fN, rN, LN),
        jN = KN > 0 ? fN * XK / KN : 0;
      return {
        rods: KN,
        graphite: HN,
        channels: FN,
        fuelHeat: fN,
        cooling: rN,
        size: LN,
        max: BN,
        vol: VN,
        powerPerUnit: jN,
        pelletsPerMin: jN > 0 ? BN / jN * 60 : 0,
        waterPerS: BN * Vn.m,
        rodHeat: uN
      }
    }
    const CK = 0,
      MK = 1,
      DK = 6,
      pK = 7,
      vK = 8;

    function IK(NN, nN) {
      const [eN, tN, ON] = NN, VN = new Uint8Array(eN * tN * ON), uN = (NN, VN, uN) => NN < 0 || NN >= eN || VN < 0 || VN >= tN || uN < 0 || uN >= ON ? 0 : nN[(VN * ON + uN) * eN + NN];
      for (let KN = 0; KN < tN; KN++)
        for (let NN = 0; NN < ON; NN++)
          for (let tN = 0; tN < eN; tN++) {
            const HN = (KN * ON + NN) * eN + tN,
              FN = nN[HN];
            if (1 === FN) {
              let nN = 0;
              for (const [eN, ON, VN] of GK) {
                const HN = uN(tN + eN, KN + ON, NN + VN);
                nN += 1 === HN || 2 === HN ? 1 : 0
              }
              VN[HN] = MK + Math.min(nN, TK)
            } else if (3 === FN) {
              const nN = GK.some((nN => {
                let [eN, ON, VN] = nN;
                return 1 === uN(tN + eN, KN + ON, NN + VN)
              }));
              VN[HN] = nN ? DK : pK
            } else 2 === FN && (VN[HN] = vK)
          }
      return VN
    }

    function SK(NN) {
      return NN.fuelHeat <= NN.cooling && NN.fuelHeat <= NN.size ? "fuel" : NN.cooling <= NN.size ? "cooling" : "size"
    }
    const kK = iK;

    function UK(NN, nN, eN) {
      return Math.round(NN * nN * eN * 25e3 * (1 + .25 * (Math.min(NN, nN, eN) - 2)))
    }

    function QK(NN) {
      return Math.max(0, Math.min(Vn.d, NN))
    }

    function lK(NN, nN, eN) {
      const tN = nN * QK(eN);
      return NN <= 0 ? 0 : tN > 0 ? Math.min(200, 100 * NN / tN) : 200
    }

    function xK(NN, nN) {
      const eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? wK : 1;
      return Math.min(NN.fuelHeat * eN, NN.cooling * QK(nN), NN.size * eN)
    }

    function aK(NN) {
      return 2 + NN / 10
    }
    const PK = "buildAFactory2Game:";

    function EK(NN) {
      var nN;
      return null !== (nN = NN.baf2RxMood) && void 0 !== nN ? nN : function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const eN = [
          ["calm", 50],
          ["warm", kK],
          ["hot", JK]
        ];
        for (const [tN, ON] of eN)
          if (NN < ON + (tN === nN ? 3 : 0)) return tN;
        return "alarm"
      }(NN.baf2RxHeat)
    }
    const mK = 120;

    function WK(NN) {
      const nN = NN.baf2RxState;
      if ("running" === nN && NN.baf2RxHeat > JK) return {
        label: `${PK}rxState_tooHot`,
        tone: "bad",
        fix: `${PK}rxFix_tooHot`
      };
      switch (nN) {
        case "running":
          return {
            label: `${PK}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${PK}rxState_idle`, tone: "off", fix: `${PK}rxFix_idle`
          };
        case "scram":
          return {
            label: `${PK}rxState_scram`, tone: "off", fix: NN.baf2RxHeat < ZK ? `${PK}rxFix_scramCool` : `${PK}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${PK}rxState_${nN}`, tone: "off", fix: `${PK}rxFix_${nN}`
          };
        case "melted":
          return {
            label: `${PK}rxState_melted`, tone: "bad", fix: `${PK}rxFix_melted`
          };
        default:
          return {
            label: `${PK}rxState_${nN}`, tone: "warn", fix: `${PK}rxFix_${nN}`
          }
      }
    }

    function zK(NN) {
      const [nN, eN, tN] = NN.baf2RxStats;
      return {
        fuelHeat: nN,
        cooling: eN * (NN.baf2RxCryo ? Math.max(1, QK(NN.baf2RxWater / 100)) : 1),
        size: tN
      }
    }

    function qK(NN) {
      var nN;
      const eN = "idle" === NN.baf2RxState || "running" === NN.baf2RxState && NN.baf2RxHeat <= JK || "scram" === NN.baf2RxState && NN.baf2RxHeat < ZK;
      if (0 === (NN.baf2RxFlags & UN) || !NN.baf2RxFormed || !eN) return null;
      const {
        fuelHeat: tN,
        cooling: ON,
        size: VN
      } = zK(NN), uN = Math.min(tN, ON, VN), KN = SK({
        fuelHeat: tN,
        cooling: ON,
        size: VN
      }), HN = "cooling" === KN && !0 === NN.baf2RxCryoOpen && !NN.baf2RxCryo, FN = null !== (nN = NN.baf2RxCells) && void 0 !== nN ? nN : "", fN = ("fuel" === KN || "cooling" === KN && !0 === NN.baf2RxCryo) && FN.length > 0 && !FN.includes(String(0)), rN = HN ? "Cryo" : "scram" === NN.baf2RxState ? "Off" : "";
      return uN < 12e3 ? {
        key: `${PK}rxGrow_${fN?"full":KN}${rN}`,
        amount: uN
      } : null
    }

    function AK(NN, nN) {
      return NN[0] === nN[0] && NN[1] === nN[1] && NN[2] === nN[2]
    }

    function NH(NN) {
      return [...NN].sort(((NN, nN) => Number(nN[2] < nN[1]) - Number(NN[2] < NN[1])))
    }

    function nH(NN, nN) {
      return nN.some((nN => {
        let [eN, tN] = nN;
        return !(tN <= 0) && ["edge", "cap", "wall", "inside"].some((nN => eN === qe(NN, nN)))
      }))
    }

    function eH(NN, nN, eN) {
      const tN = NN.baf2RxFuel - NN.baf2RxPu > 0 ? eN : 0;
      return {
        full: NN.baf2RxWaste > nN - 3,
        fullInS: tN > 0 ? Math.max(0, nN - NN.baf2RxWaste) / tN : null
      }
    }
    const tH = {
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

    function OH(NN) {
      return VH[NN]
    }
    const VH = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function uH(NN) {
      let [nN, eN, tN] = NN;
      return Math.ceil(cK(nN, eN, tN) * Vn.m)
    }

    function KH(NN, nN) {
      return "battery" === NN ? nN[0] * nN[1] * nN[2] : function(NN) {
        let [nN, eN, tN] = NN;
        return nN * eN * tN - Math.max(0, nN - 2) * Math.max(0, eN - 2) * Math.max(0, tN - 2)
      }(nN) - 1
    }

    function HH(NN) {
      const nN = Math.max(0, NN);
      if (nN < 10) return String(Math.round(10 * nN) / 10);
      if (nN < 1e4) return Math.round(nN).toLocaleString("en-US");
      if (nN < 1e6) return `${nN<1e5?(Math.floor(nN/100)/10).toFixed(1):Math.floor(nN/1e3)}k`;
      const eN = nN / 1e6;
      return `${eN<10?(Math.floor(100*eN)/100).toFixed(2):eN<100?(Math.floor(10*eN)/10).toFixed(1):Math.floor(eN)}M`
    }

    function FH(NN) {
      return NN <= 0 ? "0" : NN >= 10 ? String(Math.round(NN)) : NN.toFixed(NN >= 1 ? 1 : 2)
    }

    function fH(NN) {
      const nN = xe(NN, 0),
        eN = xe(NN, ke(NN) - 1);
      return {
        lo: [Math.min(nN[0], eN[0]), Math.min(nN[1], eN[1]), Math.min(nN[2], eN[2])],
        hi: [Math.max(nN[0], eN[0]) + 1, Math.max(nN[1], eN[1]) + 1, Math.max(nN[2], eN[2]) + 1]
      }
    }
    const rH = "buildAFactory2Game:",
      dH = [`${rH}colNorth`, `${rH}colEast`, `${rH}colSouth`, `${rH}colWest`];

    function LH(NN) {
      return function(NN) {
        if (!Number.isFinite(NN)) return "";
        const nN = Math.max(1, Math.round(NN));
        if (nN < 60) return `${nN}s`;
        const eN = nN % 60;
        return 0 === eN ? nN / 60 + "m" : `${Math.floor(nN/60)}m ${eN}s`
      }(function(NN) {
        const nN = Ae.FOCUS_BY_LASERS[Math.max(0, Math.min(4, NN))];
        return nN > 0 ? Ae.NOVA_FOCUS / nN : 1 / 0
      }(NN))
    }

    function BH(NN) {
      const nN = Math.abs(Math.round(NN));
      return nN < 1e3 ? Math.round(NN).toLocaleString("en-US") : nN < 1e6 ? `${nN<1e5?(NN/1e3).toFixed(1).replace(/\.0$/,""):Math.round(NN/1e3)}k` : `${(NN/1e6).toFixed(nN<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function jH(NN, nN, eN) {
      if (Vt(nN) >= 0) {
        const nN = function(NN, nN) {
          return NN.find((NN => {
            let {
              focus: eN
            } = NN;
            return eN[0] === nN[0] && eN[2] === nN[2] && (nN[1] === eN[1] || nN[1] === eN[1] - 1)
          }))
        }(NN, eN);
        if (!nN) return null;
        const ON = function(NN) {
          let nN = 0,
            eN = 0;
          for (let tN = 0; tN < 4; tN++) nN += NN.laser[tN] ? 1 : 0, eN += NN.live[tN] ? 1 : 0;
          return {
            lasers: nN,
            live: eN,
            focusPerS: Ae.FOCUS_BY_LASERS[eN],
            drawPerS: Ae.LASER_DRAW * eN
          }
        }({
          laser: nN.lasers,
          live: nN.live
        });
        if (0 === ON.lasers || "noLasers" === nN.state) return {
          key: `${rH}lookColNoLasers`
        };
        if (0 === ON.live) return {
          key: `${rH}lookColOff_blocked`
        };
        if (!(nN.on && ON.live > 0) && ("running" !== (tN = nN.state) && "slowed" !== tN)) return {
          key: `${rH}lookColOff_${nN.state}`
        };
        if (ON.live < ON.lasers) return {
          key: `${rH}lookColLasersSome`,
          params: {
            lasers: String(ON.lasers),
            live: String(ON.live)
          }
        };
        const VN = nN.open.filter(Boolean).length;
        return VN < 4 ? {
          key: `${rH}lookColLasersSpots`,
          params: {
            live: String(ON.live),
            spots: String(VN),
            time: LH(ON.live)
          }
        } : {
          key: `${rH}lookColLasers`,
          params: {
            live: String(ON.live),
            time: LH(ON.live)
          }
        }
      }
      var tN;
      if (!ut(nN)) return null;
      const ON = function(NN, nN) {
        for (const eN of NN) {
          const NN = ft(eN.focus, [nN[0], nN[1], nN[2]]);
          if (NN && NN.Uu === Ae.LASER_D && eN.lasers[NN.dir]) return {
            entry: eN,
            dir: NN.dir
          }
        }
        return null
      }(NN, eN);
      if (!ON) return {
        key: `${rH}lookLaserNoCollider`
      };
      const {
        entry: VN,
        dir: uN
      } = ON;
      return VN.open[uN] ? VN.live[uN] ? {
        key: VN.on ? `${rH}lookLaserFiring` : `${rH}lookLaserReady`
      } : {
        key: `${rH}lookLaserBlocked`
      } : {
        key: `${rH}lookLaserClosed`
      }
    }

    function TH(NN, nN) {
      const eN = [];
      for (let tN = 1; tN < Ae.LASER_D; tN++) NN & 1 << nN * (Ae.LASER_D - 1) + tN - 1 && eN.push(tN);
      return eN
    }
    const hH = {
      firing: `${rH}colSlotFiring`,
      ready: `${rH}colSlotReady`,
      blocked: `${rH}colSlotBlocked`,
      empty: `${rH}colSlotEmpty`,
      closed: `${rH}colSlotClosed`
    };

    function RH(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const VN = Fn(NN),
        uN = Fn(nN),
        KN = Fn(eN),
        HN = KN.filter(Boolean).length,
        FN = VN.filter(Boolean).length,
        fN = [0, 1, 2, 3].map((NN => uN[NN] ? VN[NN] ? KN[NN] ? tN ? "firing" : "ready" : "blocked" : (NN => TH(ON, NN).length > 0)(NN) ? "blocked" : "empty" : "closed")),
        rN = fN.indexOf("blocked"),
        dN = rN < 0 && FN > 0 ? fN.indexOf("empty") : -1;
      return fN.map(((NN, nN) => {
        const eN = nN === rN ? {
          key: `${rH}colSlotClear`
        } : nN === dN ? {
          key: `${rH}colSlotAdd`,
          params: {
            time: LH(Math.min(4, HN + 1))
          }
        } : null;
        return {
          dir: nN,
          tone: NN,
          title: {
            key: "blocked" !== NN || VN[nN] ? hH[NN] : `${rH}colSlotGap`,
            keys: {
              dir: dH[nN]
            }
          },
          hint: eN
        }
      }))
    }

    function XH(NN) {
      var nN;
      return "noPower" === NN.baf2ColState && NN.baf2ColRxState ? WK({
        baf2RxState: NN.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (nN = NN.baf2ColRxHeat) && void 0 !== nN ? nN : 0
      }) : null
    }

    function YH(NN) {
      const nN = Fn(NN.baf2ColSpots).filter(Boolean).length,
        eN = Fn(NN.baf2ColLive);
      let tN = 0,
        ON = 0;
      return Fn(NN.baf2ColLasers).forEach(((NN, nN) => {
        NN && (tN++, ON += eN[nN] ? 0 : 1)
      })), ON > 0 ? {
        key: `${rH}colSubSome`,
        params: {
          blocked: String(ON),
          lasers: String(tN)
        }
      } : nN < 4 ? {
        key: `${rH}colSubSpots`,
        params: {
          lasers: String(tN),
          spots: String(nN)
        }
      } : {
        key: `${rH}colSub`,
        params: {
          lasers: String(tN)
        }
      }
    }

    function gH(NN) {
      const nN = XH(NN);
      if ("idle" === NN.baf2ColRxState && nN) return {
        key: `${rH}colState_noPowerIdle`
      };
      if (nN) return {
        key: `${rH}colState_noPowerReactor`,
        keys: {
          state: nN.label
        }
      };
      if ("noInput" !== NN.baf2ColState) return {
        key: `${rH}colState_${NN.baf2ColState}`
      };
      const eN = String(Math.max(0, Ae.NOVA_SA - NN.baf2ColSa)),
        tN = String(Math.max(0, Ae.NOVA_GD - NN.baf2ColGd));
      return "0" !== eN && "0" !== tN ? {
        key: `${rH}colState_noInput`,
        params: {
          sa: eN,
          gd: tN
        }
      } : "0" !== eN ? {
        key: `${rH}colState_noStarAlloy`,
        params: {
          sa: eN
        }
      } : "0" !== tN ? {
        key: `${rH}colState_noGlowDust`,
        params: {
          gd: tN
        }
      } : {
        key: `${rH}colState_running`
      }
    }

    function JH(NN) {
      return NN.baf2ColP < 0 ? `${rH}colNext` : function(NN) {
        const nN = NN.baf2ColState;
        return NN.baf2ColP >= 0 && ("blocked" === nN || "noLasers" === nN || "noPower" === nN)
      }(NN) ? `${rH}colStalled` : null === iH(NN) ? `${rH}colMaking` : `${rH}colNovaIn`
    }

    function iH(NN) {
      if (NN.baf2ColP < 0 || NN.baf2ColWant <= 0) return null;
      const nN = NN.baf2ColFocusPerS * Math.min(1, NN.baf2ColDraw / NN.baf2ColWant);
      return nN > 0 ? Math.max(0, Ae.NOVA_FOCUS - NN.baf2ColP) / nN : null
    }

    function wH(NN, nN) {
      const eN = [];
      for (let tN = 1; tN <= 3; tN++) {
        const ON = [NN[0], NN[1] - tN, NN[2]];
        if (!nN(ON)) return eN;
        eN.push(ON)
      }
      return []
    }

    function ZH(NN, nN) {
      const eN = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let tN = 0; tN < 4; tN++) {
        const ON = tN,
          VN = Ft(NN.focus, ON, Ae.LASER_D);
        if (NN.lasers[tN] || !NN.open[tN] || !nN(VN)) continue;
        const uN = [];
        for (let eN = 1; eN < Ae.LASER_D; eN++) {
          const tN = Ft(NN.focus, ON, eN);
          nN(tN) || uN.push(tN)
        }
        eN.supports.push(...wH(VN, nN)), 0 === uN.length ? eN.free.push(VN) : (eN.blocked.push(VN), eN.gaps.push(...uN))
      }
      return eN
    }
    const bH = Ae.LASER_D - .25,
      GH = 4,
      sH = 2,
      cH = 16;
    const oH = {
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
        blendMode: LK.g.Standard,
        soft: !0
      },
      yH = {
        green: oH,
        pink: {
          ...oH,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function CH(NN, nN) {
      const eN = {
        ...nN.params
      };
      for (const [ON, VN] of Object.entries(null !== (tN = nN.keys) && void 0 !== tN ? tN : {})) {
        var tN;
        eN[ON] = NN(VN)
      }
      return eN
    }
    const MH = "buildAFactory2Game:",
      DH = 2 * Ae.LASER_D + 1,
      pH = Ae.LASER_D;

    function vH(NN) {
      return NN(`${MH}colFocusTip`, {
        need: BH(Ae.NOVA_FOCUS)
      })
    }

    function IH(NN, nN) {
      return NN(nN.key, CH(NN, nN))
    }

    function SH(NN) {
      const nN = NN.getStatus();
      return {
        status: nN,
        entry: nN ? NN.entryAtRoot(nN.baf2ColAt) : void 0
      }
    }

    function kH(NN, nN) {
      return {
        left: 100 * (pH + NN) / DH + "%",
        top: 100 * (pH + nN) / DH + "%"
      }
    }

    function UH(NN) {
      let {
        status: nN,
        entry: eN
      } = NN;
      const tN = Fn(nN.baf2ColLasers),
        ON = Fn(nN.baf2ColSpots),
        VN = Fn(nN.baf2ColLive),
        uN = !0 === (null === eN || void 0 === eN ? void 0 : eN.on),
        KN = Ae.LASER_D,
        HN = [];
      for (let LN = 0; LN < 4; LN++) {
        const [NN, , nN] = Ht[LN];
        if (VN[LN]) {
          const eN = 100 * (KN - 1) / DH,
            tN = NN + nN > 0 ? 100 * (pH + 1) / DH : 100 * (pH - (KN - 1)) / DH,
            ON = 100 * (pH + .35) / DH,
            VN = 30 / DH,
            FN = 0 !== NN ? {
              left: `${tN}%`,
              width: `${eN}%`,
              top: `${ON}%`,
              height: `${VN}%`
            } : {
              top: `${tN}%`,
              height: `${eN}%`,
              left: `${ON}%`,
              width: `${VN}%`
            };
          HN.push((0, FV.jsx)("i", {
            className: rO()("Baf2ColDiagramBeam", {
              Off: !uN
            }),
            style: FN
          }, `beam${LN}`))
        }
        const eN = tN[LN] ? "Baf2ColDiagramLaser" : ON[LN] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        HN.push((0, FV.jsx)("i", {
          className: eN,
          style: kH(NN * KN, nN * KN)
        }, `spot${LN}`))
      }
      for (let LN = 0; LN < 4; LN++) {
        if (tN[LN] || !ON[LN]) continue;
        const [NN, , eN] = Ht[LN];
        for (const tN of TH(null !== (FN = nN.baf2ColGaps) && void 0 !== FN ? FN : 0, LN)) {
          var FN;
          HN.push((0, FV.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: kH(NN * tN, eN * tN)
          }, `gap${LN},${tN}`))
        }
      }
      for (const [LN, , BN] of null !== (fN = null === eN || void 0 === eN ? void 0 : eN.blockers) && void 0 !== fN ? fN : []) {
        var fN, rN, dN;
        const NN = LN - (null !== (rN = null === eN || void 0 === eN ? void 0 : eN.focus[0]) && void 0 !== rN ? rN : 0),
          nN = BN - (null !== (dN = null === eN || void 0 === eN ? void 0 : eN.focus[2]) && void 0 !== dN ? dN : 0);
        HN.push((0, FV.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: kH(NN, nN)
        }, `block${NN},${nN}`))
      }
      return (0, FV.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [HN, (0, FV.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function QH(NN) {
      let {
        status: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)(), tN = Fn(nN.baf2ColLive).filter(Boolean).length;
      return (0, FV.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, FV.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: vH(eN),
          children: eN(`${MH}colLadder`)
        }), (0, FV.jsx)("ul", {
          children: [1, 2, 3, 4].map((NN => (0, FV.jsx)("li", {
            className: rO()({
              On: NN === tN
            }),
            children: eN(`${MH}colLadderChip`, {
              lasers: String(NN),
              time: LH(NN)
            })
          }, NN)))
        })]
      })
    }

    function lH(NN) {
      let {
        item: nN,
        held: eN,
        need: tN,
        cap: ON
      } = NN;
      const {
        t: VN
      } = (0, jO.D)(), uN = Math.min(eN, tN);
      return (0, FV.jsxs)("li", {
        className: rO()("Baf2ColTile", {
          Short: eN < tN
        }),
        children: [(0, FV.jsx)(xH, {
          item: nN
        }), (0, FV.jsx)("b", {
          className: "Baf2ColTileValue",
          children: VN(`${MH}colOutOf`, {
            amount: String(uN),
            cap: String(tN)
          })
        }), (0, FV.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, FV.jsx)("i", {
            style: {
              width: 100 * uN / tN + "%"
            }
          })
        }), eN > tN && (0, FV.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: VN(`${MH}colIntakeHeld`, {
            amount: String(eN),
            cap: String(ON)
          })
        })]
      })
    }

    function xH(NN) {
      let {
        item: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)();
      return (0, FV.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, FV.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, FV.jsx)(hO.e, {
            itemName: nN,
            amount: 0
          })
        }), (0, FV.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, lO.e)(eN, nN)
        })]
      })
    }

    function aH(NN) {
      switch (NN.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function PH(NN) {
      var nN, eN, ON;
      let {
        store: VN,
        close: uN
      } = NN;
      const {
        t: KN
      } = (0, jO.D)(), HN = Ru(), {
        status: FN,
        entry: fN
      } = function(NN) {
        const [nN, eN] = (0, tN.useState)((() => SH(NN)));
        return (0, tN.useEffect)((() => (eN(SH(NN)), NN.subscribe((() => {
          eN(SH(NN))
        })))), [NN]), nN
      }(VN), [rN, dN] = (0, tN.useState)(null), LN = null === FN || void 0 === FN ? void 0 : FN.baf2ColHold;
      (0, tN.useEffect)((() => {
        dN(null)
      }), [LN]);
      const BN = (0, tN.useRef)({
          p: -1,
          n: 0
        }),
        jN = null !== (nN = null === FN || void 0 === FN ? void 0 : FN.baf2ColP) && void 0 !== nN ? nN : -1;
      jN < BN.current.p && BN.current.n++, BN.current.p = jN;
      const TN = (0, tN.useRef)(null),
        [hN] = (0, tN.useState)((() => {
          return (NN = VN.heldAtOpen()) === et || NN === tt ? {
            key: `${rH}colBeltItIn`,
            item: NN
          } : null;
          var NN
        }));
      if (!FN) return null;
      const RN = FN.baf2ColMember,
        XN = FN.baf2ColP >= 0,
        YN = function(NN, nN) {
          if (NN.baf2ColP >= 0 && NN.baf2ColDraw > 0) {
            const nN = NN.baf2ColWant > 0 ? Math.min(1, NN.baf2ColDraw / NN.baf2ColWant) : 0;
            return {
              focus: NN.baf2ColFocusPerS * nN,
              draw: NN.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === NN.baf2ColState && nN && nN.draw > 0 ? {
            ...nN,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(FN, TN.current);
      TN.current = YN.draw > 0 ? YN : null;
      const gN = "slowed" === FN.baf2ColState || "noPower" === FN.baf2ColState,
        JN = iH(FN),
        iN = null !== rN && void 0 !== rN ? rN : FN.baf2ColHold,
        wN = function(NN) {
          var nN, eN;
          return "idle" === NN.baf2ColRxState ? null : null !== (nN = null === (eN = XH(NN)) || void 0 === eN ? void 0 : eN.fix) && void 0 !== nN ? nN : null
        }(FN),
        ZN = null === wN && null === hN ? function(NN) {
          var nN;
          const eN = NN.baf2ColSentTo;
          if (!eN) return null;
          const tN = null !== (nN = NN.baf2ColSentHeld) && void 0 !== nN ? nN : null;
          return {
            key: null === tN ? `${rH}colNovaSentToMachine` : `${rH}colNovaSentTo`,
            target: eN,
            held: tN
          }
        }(FN) : null,
        bN = XN ? KN(`${MH}colFocusOf`, {
          focus: BH(FN.baf2ColP),
          need: BH(Ae.NOVA_FOCUS)
        }) : null;
      return (0, FV.jsx)(Vu.c, {
        close: uN,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, FV.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, FV.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, FV.jsx)(hO.e, {
                  itemName: Nt,
                  amount: 0
                })
              }), (0, FV.jsxs)("div", {
                children: [(0, FV.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, lO.e)(KN, Nt)
                }), (0, FV.jsx)("p", {
                  children: IH(KN, YH(FN))
                })]
              })]
            }), (0, FV.jsx)(uu.i, {
              onClick: uN
            })]
          }), (0, FV.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, FV.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, FV.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, FV.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: KN(JH(FN), {
                    time: null === JN ? "" : KV(KN, JN)
                  })
                }), (0, FV.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, FV.jsx)("i", {
                    style: {
                      width: (XN ? 100 * FN.baf2ColP / Ae.NOVA_FOCUS : 0) + "%"
                    }
                  }, BN.current.n)
                }), (0, FV.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, FV.jsxs)("span", {
                    title: vH(KN),
                    children: [(0, FV.jsx)("b", {
                      children: BH(YN.focus)
                    }), " ", KN(`${MH}colFocusPerS`)]
                  }), (0, FV.jsxs)("span", {
                    className: rO()("Baf2ColDraw", {
                      Short: gN
                    }),
                    children: [(0, FV.jsx)(TO.d, {
                      name: "bolt"
                    }), gN ? KN(`${MH}colDrawOf`, {
                      draw: BH(FN.baf2ColDraw),
                      want: BH(FN.baf2ColWant)
                    }) : KN(`${MH}colPowerPerS`, {
                      rate: BH(YN.draw)
                    })]
                  }), null !== bN && (0, FV.jsx)("span", {
                    className: "Soft",
                    children: bN
                  })]
                })]
              }), (0, FV.jsx)("p", {
                className: rO()("Baf2ColState", aH(FN)),
                children: IH(KN, gH(FN))
              }), null !== wN && (0, FV.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KN(wN)
              }), null === wN && null !== hN && (0, FV.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KN(hN.key, {
                  item: (0, lO.e)(KN, hN.item)
                })
              }), ZN && (0, FV.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KN(ZN.key, {
                  target: (0, lO.e)(KN, ZN.target),
                  amount: String(null !== (eN = ZN.held) && void 0 !== eN ? eN : 0)
                })
              }), (0, FV.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, FV.jsx)(lH, {
                  item: et,
                  held: FN.baf2ColSa,
                  need: Ae.NOVA_SA,
                  cap: Ae.SA_CAP
                }), (0, FV.jsx)(lH, {
                  item: tt,
                  held: FN.baf2ColGd,
                  need: Ae.NOVA_GD,
                  cap: Ae.GD_CAP
                }), (0, FV.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, FV.jsx)(xH, {
                    item: "Nova Matter"
                  }), (0, FV.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: KN(`${MH}colNovaHeld`, {
                      amount: String(FN.baf2ColOut),
                      cap: String(Ae.OUT_CAP)
                    })
                  }), RN && (0, FV.jsx)(uu.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === FN.baf2ColOut,
                    onClick: () => {
                      HN.send(rn, {
                        baf2ColAt: FN.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: KN(`${MH}colTake`)
                  })]
                })]
              }), RN && (0, FV.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": iN,
                className: rO()("Baf2ColHold", {
                  On: iN
                }),
                onClick: NN => {
                  NN.detail > 0 && NN.currentTarget.blur(), dN(!iN), HN.send(rn, {
                    baf2ColAt: FN.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !iN
                  })
                },
                children: [(0, FV.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, FV.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, FV.jsx)("b", {
                    children: KN(`${MH}colHold`)
                  }), (0, FV.jsx)("span", {
                    children: KN(`${MH}colHoldNote`)
                  })]
                })]
              })]
            }), (0, FV.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, FV.jsx)(UH, {
                status: FN,
                entry: fN
              }), (0, FV.jsx)("ul", {
                className: "Baf2ColSlots",
                children: RH(FN.baf2ColLasers, FN.baf2ColSpots, FN.baf2ColLive, YN.beamsOn, null !== (ON = FN.baf2ColGaps) && void 0 !== ON ? ON : 0).map((NN => (0, FV.jsxs)("li", {
                  className: NN.tone,
                  children: [(0, FV.jsx)("b", {
                    children: IH(KN, NN.title)
                  }), null !== NN.hint && (0, FV.jsx)("span", {
                    children: IH(KN, NN.hint)
                  })]
                }, NN.dir)))
              }), (0, FV.jsx)(QH, {
                status: FN
              })]
            })]
          })]
        })
      })
    }
    const EH = "buildAFactory2Game:",
      mH = 36e5,
      WH = 864e5;

    function zH(NN, nN, eN) {
      return Math.max(0, Math.ceil((NN + nN - Math.max(eN, NN)) / 1e3))
    }

    function qH(NN) {
      return NN.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function AH(NN) {
      return "Homestead" === NN
    }

    function NF(NN) {
      return function(NN) {
        let nN = 0;
        for (const eN of NN) {
          const NN = /^Island ([1-9]\d{0,5})$/.exec(eN);
          NN && (nN = Math.max(nN, Number(NN[1])))
        }
        return `Island ${nN+1}`
      }(NN.map((NN => NN.baf2IslandName)))
    }

    function nF(NN, nN) {
      return function(NN) {
        return `${EH}islandsBlocked${NN[0].toUpperCase()}${NN.slice(1)}`
      }("degraded" === NN && 0 === nN ? "stuck" : NN)
    }

    function eF(NN) {
      return NN.filter((NN => {
        var nN;
        return !NN.baf2IslandActive && void 0 === NN.baf2IslandUnreadable && void 0 === (null === (nN = NN.baf2IslandCoop) || void 0 === nN ? void 0 : nN.baf2CoopState)
      })).length
    }

    function tF(NN) {
      return "coopMoving" === NN || "coopUnreachable" === NN
    }

    function OF(NN, nN) {
      const eN = nN > 0;
      return {
        change: null === NN && !eN,
        switch: (null === NN || "degraded" === NN || tF(NN)) && !eN,
        rename: "loading" !== NN && "degraded" !== NN && "stuck" !== NN
      }
    }

    function VF(NN, nN) {
      return void 0 === NN || "corrupt" === NN && nN
    }
    const uF = iO.c + 15e3;

    function KF(NN, nN, eN) {
      if (null !== NN && void 0 !== NN && NN.untilGone) {
        var tN;
        return !("dismiss" === NN.untilGone && void 0 === (null === (tN = nN.baf2IslandCoop) || void 0 === tN ? void 0 : tN.baf2CoopState)) && eN - NN.atMs < uF
      }
      return void 0 !== NN && eN - NN.atMs < iO.c && nN.baf2IslandName === NN.from
    }

    function HF(NN) {
      return "core" === (null === NN || void 0 === NN ? void 0 : NN.kind) ? NN.core : "islands" === (null === NN || void 0 === NN ? void 0 : NN.kind) ? NN.backToCore : void 0
    }

    function FF(NN) {
      return `\0${NN}\0`
    }

    function fF(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tN = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const VN of Object.keys(eN)) tN[VN] = FF(VN);
      let ON = Object.keys(tN).length > 0 ? NN(nN, tN) : NN(nN);
      for (const [VN, uN] of Object.entries(eN)) ON = ON.split(FF(VN)).join(uN);
      return ON
    }

    function rF(NN, nN) {
      return NN ? nN ? "enabled" : "disabled" : "hidden"
    }
    const dF = {
      removed: `${EH}islandsCoopRemoved`,
      deleted: `${EH}islandsCoopDeleted`,
      notReady: `${EH}islandsCoopNotReady`,
      gone: `${EH}islandsCoopGone`
    };

    function LF(NN) {
      var nN;
      return "member" !== (null === (nN = NN.baf2IslandCoop) || void 0 === nN ? void 0 : nN.baf2CoopRole) && "newer" !== NN.baf2IslandUnreadable
    }

    function BF(NN, nN, eN, tN, ON, VN) {
      const uN = NN.baf2IslandActive,
        KN = NN.baf2IslandUnreadable,
        HN = NN.baf2IslandCoop,
        FN = function(NN, nN, eN) {
          return {
            switch: NN.switch && void 0 === nN,
            delete: NN.change && VF(nN, eN)
          }
        }(nN, KN, tN),
        fN = uN && void 0 !== HN && void 0 === HN.baf2CoopState && "coopUnreachable" === VN,
        rN = {
          switch: rF((!uN || fN) && void 0 === KN, fN || FN.switch),
          switchLabel: fN ? "tryAgain" : "switch",
          rename: rF(!0, nN.rename),
          delete: rF(!uN, FN.delete),
          deleteWaits: !uN && VF(KN, tN),
          people: rF(void 0 !== NN.baf2IslandInvitable || ON && uN && void 0 === KN && void 0 === HN, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        dN = !uN && FN.delete;
      if (void 0 === HN) return eN ? {
        ...rN,
        delete: rF(!uN, !1),
        deleteWaits: !1,
        note: dN ? {
          key: `${EH}islandsCoopKeepOwn`
        } : null
      } : rN;
      const LN = HN.baf2CoopState,
        BN = HN.baf2CoopMembers.length > 1,
        jN = {
          ...rN,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== LN && "member" === HN.baf2CoopRole) return {
        ...jN,
        dismiss: rF(!0, nN.rename),
        note: {
          key: dF[LN],
          names: {
            owner: HN.baf2CoopOwner
          }
        }
      };
      if (void 0 !== LN) {
        let NN = {
          key: `${EH}islandsCoopOwnLost`
        };
        return dN && BN ? NN = {
          key: `${EH}islandsCoopDeleteMembers`
        } : dN && eN && (NN = {
          key: `${EH}islandsCoopKeepOwn`
        }), {
          ...jN,
          delete: rF(!uN, FN.delete && !BN && !eN),
          deleteWaits: rN.deleteWaits && !BN && !eN,
          note: NN
        }
      }
      if ("member" === HN.baf2CoopRole) return {
        ...rN,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: rF(!0, uN ? nN.switch : nN.rename)
      };
      const TN = HN.baf2CoopManageHere;
      let hN = null;
      var RN;
      TN || uN ? dN && BN ? hN = {
        key: `${EH}islandsCoopDeleteMembers`
      } : dN && eN && (hN = {
        key: `${EH}islandsCoopKeepOwn`
      }) : hN = {
        key: null !== (RN = HN.baf2CoopLeft) && void 0 !== RN && RN.length ? `${EH}islandsCoopManageThereClaim` : `${EH}islandsCoopManageThere`
      };
      return {
        ...rN,
        rename: rF(!0, nN.rename && TN),
        delete: rF(!uN, FN.delete && !BN && !eN),
        deleteWaits: rN.deleteWaits && !BN && !eN,
        people: "enabled",
        peopleLabel: "players",
        unshare: rF(TN && uN && !BN, nN.change),
        remove: TN,
        note: hN
      }
    }

    function jF(NN) {
      var nN;
      const eN = NN.baf2IslandCoop;
      if ("owner" !== (null === eN || void 0 === eN ? void 0 : eN.baf2CoopRole) || void 0 !== eN.baf2CoopState || null === (nN = eN.baf2CoopLeft) || void 0 === nN || !nN.length) return null;
      const tN = NN.baf2IslandActive && eN.baf2CoopManageHere;
      return {
        left: eN.baf2CoopLeft,
        claim: tN,
        goThere: !tN && eN.baf2CoopManageHere
      }
    }

    function TF(NN) {
      return NN.baf2CoopMembers.length >= NN.baf2CoopMax
    }

    function hF(NN, nN, eN) {
      return void 0 !== NN && nN < NN.answer && eN - NN.atMs < iO.c
    }
    const RF = "buildAFactory2Game:";

    function XF(NN, nN) {
      return {
        onKeyDown: eN => {
          eN.stopPropagation(), eN.nativeEvent.isComposing || 229 === eN.nativeEvent.keyCode || ("Enter" === eN.key ? (eN.preventDefault(), NN()) : "Escape" === eN.key && (eN.preventDefault(), nN()))
        }
      }
    }

    function YF(NN) {
      return {
        onKeyDown: nN => {
          "Escape" !== nN.key || nN.nativeEvent.isComposing || (nN.preventDefault(), nN.stopPropagation(), NN())
        }
      }
    }

    function gF(NN) {
      NN.currentTarget.select()
    }

    function JF(NN, nN) {
      (0, tN.useEffect)((() => {
        var eN;
        NN && (null === (eN = nN.current) || void 0 === eN || eN.scrollIntoView({
          block: "nearest"
        }))
      }), [NN, nN])
    }

    function iF(NN) {
      const [nN, eN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        const nN = document.querySelector(".UiRequests"),
          tN = NN.current;
        if (!nN || !tN || "undefined" === typeof ResizeObserver) return;
        const ON = () => {
          const NN = nN.getBoundingClientRect(),
            ON = tN.getBoundingClientRect(),
            VN = tN.parentElement,
            uN = VN && parseFloat(getComputedStyle(VN).paddingTop) || 0,
            KN = function(NN, nN, eN, tN) {
              if (!NN || NN.height <= 0 || NN.right <= nN.left || NN.left >= nN.right) return null;
              const ON = Math.max(tN, NN.bottom + 8);
              return {
                marginTop: Math.round(ON - tN),
                maxHeight: Math.max(0, Math.floor(eN - ON - tN))
              }
            }(NN, ON, window.innerHeight, uN);
          eN((NN => (null === NN || void 0 === NN ? void 0 : NN.marginTop) === (null === KN || void 0 === KN ? void 0 : KN.marginTop) && (null === NN || void 0 === NN ? void 0 : NN.maxHeight) === (null === KN || void 0 === KN ? void 0 : KN.maxHeight) ? NN : KN))
        };
        ON();
        const VN = new ResizeObserver(ON);
        return VN.observe(nN), window.addEventListener("resize", ON), () => {
          VN.disconnect(), window.removeEventListener("resize", ON)
        }
      }), [NN]), nN
    }

    function wF() {
      (0, tN.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function ZF(NN) {
      (0, tN.useEffect)((() => {
        var nN;
        null === (nN = NN.current) || void 0 === nN || nN.focus()
      }), [NN])
    }

    function bF(NN) {
      const [nN, eN] = (0, tN.useState)(Date.now);
      return (0, tN.useEffect)((() => {
        const nN = window.setInterval((() => {
          eN(Date.now())
        }), NN);
        return () => {
          window.clearInterval(nN)
        }
      }), [NN]), nN
    }

    function GF(NN) {
      let {
        tier: nN,
        t: eN
      } = NN;
      const {
        kind: tN,
        short: ON
      } = TN(nN), VN = LN(nN, BN), uN = eN(`${RF}${VN.key}`, {
        ...VN.params,
        name: eN(`${RF}${hN(nN).nameKey}`)
      });
      return (0, FV.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, FV.jsx)("span", {
          className: rO()("Baf2IslandTierPip", {
            Stage: "tier" !== tN
          }),
          "aria-hidden": "true",
          children: ON
        }), uN]
      })
    }

    function sF(NN) {
      let {
        note: nN,
        className: eN,
        t: tN
      } = NN;
      return (0, FV.jsx)("p", {
        className: rO()("Baf2IslandNote", eN),
        children: fF(tN, nN.key, nN.names, nN.params)
      })
    }
    const cF = "buildAFactory2Game:";

    function oF(NN) {
      let {
        message: nN,
        arrivedAtMs: eN,
        close: ON,
        leave: VN
      } = NN;
      const uN = Ru(),
        {
          t: KN
        } = (0, jO.D)(),
        HN = bF(1e3),
        FN = (0, tN.useRef)(null);
      wF(), (0, tN.useEffect)((() => {
        var NN;
        null === (NN = FN.current) || void 0 === NN || NN.focus()
      }), []);
      const fN = zH(eN, nN.baf2TransferInMs, HN),
        rN = eN + nN.baf2TransferInMs - 1e3,
        [dN, LN] = (0, tN.useState)(null);
      (0, tN.useEffect)((() => {
        const NN = window.setTimeout((() => {
          LN(rN)
        }), Math.max(0, rN - Date.now()));
        return () => {
          window.clearTimeout(NN)
        }
      }), [rN]);
      const BN = dN === rN || HN >= rN,
        jN = nN.baf2TransferIsland,
        TN = nN.baf2TransferOwner;
      return (0, FV.jsx)(Vu.c, {
        close: ON,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, FV.jsxs)("section", {
          ref: FN,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              children: [(0, FV.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === TN ? fF(KN, `${cF}islandsTransferOwn`, {
                  island: jN
                }) : fF(KN, `${cF}islandsTransfer`, {
                  island: jN,
                  owner: TN
                })
              }), (0, FV.jsx)("p", {
                children: BN ? KN(`${cF}islandsTransferNow`) : KN(`${cF}islandsTransferIn`, {
                  time: KV(KN, fN)
                })
              })]
            }), (0, FV.jsx)(uu.i, {
              ariaLabel: KN(`${cF}islandsClose`),
              onClick: ON
            })]
          }), !BN && (0, FV.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, FV.jsx)("p", {
              className: "Baf2TransferNote",
              children: KN(`${cF}islandsTransferNote`)
            }), (0, FV.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, FV.jsx)(uu.f, {
                onClick: () => {
                  uN.send(en, {
                    baf2CoopAction: "stay"
                  }), VN()
                },
                children: KN(`${cF}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var yF = eN(1791),
      CF = eN(1377),
      MF = eN.n(CF);
    const DF = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const pF = "buildAFactory2Game:",
      vF = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function IF(NN, nN, eN) {
      return void 0 === nN ? eN : "string" === typeof nN ? nN : Array.isArray(nN) ? nN.map((nN => "string" === typeof nN ? nN : "translationKey" in nN ? NN(nN.translationKey) : "")).join("") : NN(nN.translationKey)
    }

    function SF(NN) {
      const nN = {};
      for (const [eN, tN] of Object.entries(null !== NN && void 0 !== NN ? NN : {})) nN[eN] = tN < 0 ? uV(tN) : tN.toLocaleString("en-US");
      return nN
    }

    function kF(NN, nN) {
      const eN = nN ? "touch" : "mouse";
      return {
        use: NN(`${pF}lookUse_${eN}`),
        Use: NN(`${pF}lookUseStart_${eN}`)
      }
    }
    const UF = (0, tN.memo)((function(NN) {
      let {
        item: nN
      } = NN;
      return (0, FV.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, FV.jsx)(hO.e, {
          itemName: nN,
          amount: 0
        })
      })
    }));

    function QF(NN) {
      let {
        label: nN,
        percent: eN,
        progress: tN
      } = NN;
      return (0, FV.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, FV.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${nN}: ${tN}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": eN,
          children: (0, FV.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${eN}%`
            }
          })
        }), (0, FV.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: tN
        })]
      })
    }

    function lF(NN) {
      let {
        chips: nN
      } = NN;
      return (0, FV.jsx)("span", {
        className: "Baf2QuestChips",
        children: nN.map((NN => {
          let [nN, eN, tN] = NN;
          const ON = eN >= tN;
          return (0, FV.jsxs)("span", {
            className: rO()("Baf2QuestChip", {
              Met: ON
            }),
            children: [(0, FV.jsx)(UF, {
              item: nN
            }), (0, FV.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: ON ? `\u2713${tN}` : `${eN}/${tN}`
            })]
          }, nN)
        }))
      })
    }

    function xF(NN, nN) {
      const {
        key: eN,
        params: tN
      } = LN(nN, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return NN(`${pF}${eN}`, {
        ...tN,
        name: NN(`${pF}${hN(nN).nameKey}`)
      })
    }

    function aF(NN) {
      let {
        core: nN,
        t: eN
      } = NN;
      const [tN, ON] = nN, VN = ON > 0 ? Math.floor(100 * tN / ON) : 100;
      return (0, FV.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": eN(`${pF}questCoreLabel`, {
          have: String(tN),
          need: String(ON)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": VN,
        children: [(0, FV.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: eN(`${pF}questCore`, {
            percent: String(VN)
          })
        }), (0, FV.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, FV.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${VN}%`
            }
          })
        })]
      })
    }

    function PF(NN) {
      let {
        rows: nN,
        t: eN
      } = NN;
      const tN = nN.filter((NN => NN.done)).length;
      return (0, FV.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": eN(`${pF}questStepsProgress`, {
          done: String(tN),
          total: String(nN.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": nN.length,
        "aria-valuenow": tN,
        children: nN.map((NN => (0, FV.jsx)("span", {
          className: rO()("Baf2QuestSegment", {
            Done: NN.done,
            Current: NN.current
          })
        }, NN.id)))
      })
    }
    const EF = (0, tN.memo)(WF, mF);

    function mF(NN, nN) {
      const eN = eN => NN.view.itemNames[eN] === nN.view.itemNames[eN];
      return NN.t === nN.t && NN.extra === nN.extra && (null === NN.row.item || eN(NN.row.item)) && NN.row.madeFor.every(eN) && NN.row.also.every(eN) && MF()(NN.row, nN.row)
    }

    function WF(NN) {
      let {
        row: nN,
        view: eN,
        t: tN,
        extra: ON
      } = NN;
      const {
        isTouchScreen: VN
      } = (0, HO.s)(["isTouchScreen"]), uN = nN.item ? function(NN, nN, eN) {
        return 1 !== eN && DF.has(NN) ? BO(nN) : null
      }(nN.key, nN.item, nN.total) : null, KN = uN ? tN(uN) : nN.item ? IF(tN, eN.itemNames[nN.item], nN.item) : "", HN = nN.also.map((NN => IF(tN, eN.itemNames[NN], NN))), FN = HN.join(", "), fN = function(NN, nN) {
        var eN;
        return nN.length < 2 ? null !== (eN = nN[0]) && void 0 !== eN ? eN : "" : NN(`${pF}listAnd`, {
          rest: nN.slice(0, -1).join(NN(`${pF}listComma`)),
          last: nN[nN.length - 1]
        })
      }(tN, [KN, ...HN]), rN = tN(`${pF}${nN.key}`, {
        ...kF(tN, VN),
        ...SF(nN.params),
        item: KN,
        also: FN,
        itemList: fN,
        total: String(nN.total)
      }), [dN, ...LN] = rN.split("\n"), BN = nN.total > 1 && !nN.done && !nN.away;
      return (0, FV.jsxs)("li", {
        className: rO()("Baf2QuestStep", {
          Done: nN.done,
          Current: nN.current,
          JustFinished: nN.justFinished,
          Away: nN.away
        }),
        children: [!nN.done && null !== nN.item && (0, FV.jsx)(UF, {
          item: nN.item
        }), (nN.done || null === nN.item) && (0, FV.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: nN.done ? "\u2713" : "\u25cb"
        }), (0, FV.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, FV.jsx)("strong", {
            children: dN
          }), LN.length > 0 && (0, FV.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: LN.join(" ")
          }), !nN.done && nN.madeFor.length > 0 && (0, FV.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: tN("buildAFactory2Game:questRowFor", {
              items: nN.madeFor.map((NN => IF(tN, eN.itemNames[NN], NN))).join(" \u2192 ")
            })
          }), BN && (0, FV.jsx)(QF, {
            label: dN,
            percent: Math.round(100 * nN.amount / nN.total),
            progress: `${nN.amount.toLocaleString("en-US")}/${nN.total.toLocaleString("en-US")}`
          }), !nN.done && !nN.away && nN.chips && nN.chips.length > 0 && (0, FV.jsx)(lF, {
            chips: nN.chips
          }), ON]
        })]
      })
    }
    const zF = "buildAFactory2Game:",
      qF = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      AF = {
        on: `${zF}tutorialButtonOn`,
        hud: `${zF}tutorialButtonHud`,
        off: `${zF}tutorialButtonOff`
      },
      Nf = {
        on: `${zF}tutorialPickedOn`,
        hud: `${zF}tutorialPickedHud`,
        off: `${zF}tutorialPickedOff`
      };
    class nf {
      constructor(NN, nN, eN) {
        this.requests = NN, this.quests = nN, this.toasts = eN
      }
      next() {
        const NN = function(NN) {
            return sN[(sN.indexOf(NN) + 1) % sN.length]
          }(this.quests.get().tutorial),
          nN = this.quests.setTutorial(NN);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: NN,
          baf2TutorialSeq: nN
        }), this.toasts.show({
          baf2ToastText: [(0, QN.Re)({
            translationKey: Nf[NN]
          }, QN.S.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function ef(NN, nN) {
      let [eN, tN] = nN;
      return NN(`${pF}${eN}`, SF(tN))
    }

    function tf(NN) {
      let [nN, eN] = NN;
      return nN + JSON.stringify(eN)
    }

    function Of(NN) {
      let {
        goal: nN,
        t: eN
      } = NN;
      return nN ? (0, FV.jsx)("span", {
        className: "Baf2BookGoal",
        children: eN(`${pF}${nN}`)
      }) : null
    }

    function Vf(NN) {
      let {
        view: nN,
        t: eN
      } = NN;
      if (!nN.name) return null;
      const tN = yO(nN.rows);
      return (0, FV.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, FV.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: eN(`${pF}currentQuest`)
        }), (0, FV.jsx)("strong", {
          className: "Baf2BookTitle",
          children: ef(eN, nN.name)
        }), (0, FV.jsx)(Of, {
          goal: nN.goal,
          t: eN
        }), tN.length > 1 && (0, FV.jsx)(PF, {
          rows: tN,
          t: eN
        }), (0, FV.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: nN.rows.map((NN => (0, FV.jsx)(EF, {
            row: NN,
            view: nN,
            t: eN
          }, NN.id)))
        }), nN.reward && (0, FV.jsxs)("span", {
          className: "Baf2BookReward",
          children: [eN(`${pF}questReward`), (0, FV.jsx)(UF, {
            item: nN.reward
          }), IF(eN, nN.itemNames[nN.reward], nN.reward)]
        })]
      })
    }

    function uf(NN) {
      let {
        quest: nN,
        upcoming: eN,
        t: tN
      } = NN;
      return (0, FV.jsxs)("li", {
        className: rO()("Baf2BookQuest", {
          Done: nN[3],
          Upcoming: eN
        }),
        children: [(0, FV.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: nN[3] ? "\u2713" : "\u25cb"
        }), (0, FV.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, FV.jsx)("strong", {
            className: "Baf2BookTitle",
            children: ef(tN, nN)
          }), (0, FV.jsx)(Of, {
            goal: nN[2],
            t: tN
          })]
        })]
      })
    }

    function Kf(NN) {
      let {
        done: nN,
        total: eN,
        t: tN
      } = NN;
      const ON = eN > 0 ? Math.round(100 * nN / eN) : 0,
        VN = tN(`${pF}questBookChapterProgress`, {
          done: String(nN),
          total: String(eN)
        });
      return (0, FV.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, FV.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": VN,
          "aria-valuemin": 0,
          "aria-valuemax": eN,
          "aria-valuenow": nN,
          children: (0, FV.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${ON}%`
            }
          })
        }), (0, FV.jsx)("span", {
          className: "Baf2BookProgressText",
          children: VN
        })]
      })
    }

    function Hf(NN) {
      let {
        view: nN,
        tier: eN,
        quests: tN,
        t: ON
      } = NN;
      const VN = eN === nN.tier,
        uN = (null !== tN && void 0 !== tN ? tN : []).filter((NN => !NN[4])),
        KN = (null !== tN && void 0 !== tN ? tN : []).filter((NN => NN[4])),
        HN = uN.filter((NN => NN[3])).length,
        FN = VN && nN.name ? tf(nN.name) : null,
        fN = uN.findIndex((NN => !NN[3] && tf(NN) === FN));
      return (0, FV.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, FV.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, FV.jsx)("h3", {
            children: xF(ON, eN)
          }), uN.length > 0 && (0, FV.jsx)(Kf, {
            done: HN,
            total: uN.length,
            t: ON
          }), VN && nN.core && (0, FV.jsx)(aF, {
            core: nN.core,
            t: ON
          })]
        }), (0, FV.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === tN && VN && (0, FV.jsx)(Vf, {
            view: nN,
            t: ON
          }), uN.map(((NN, eN) => eN === fN ? (0, FV.jsx)(Vf, {
            view: nN,
            t: ON
          }, tf(NN)) : (0, FV.jsx)(uf, {
            quest: NN,
            upcoming: !NN[3],
            t: ON
          }, tf(NN))))]
        }), VN && nN.side && (0, FV.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, FV.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: ON(`${pF}questSide`)
          }), (0, FV.jsx)("strong", {
            className: "Baf2BookTitle",
            children: ef(ON, nN.side.name)
          }), (0, FV.jsx)(Of, {
            goal: nN.side.goal,
            t: ON
          }), (0, FV.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, FV.jsx)(EF, {
              row: nN.side.row,
              view: nN,
              t: ON
            })
          })]
        }), KN.length > 0 && (0, FV.jsxs)(FV.Fragment, {
          children: [(0, FV.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: ON(`${pF}questBookSidesDone`)
          }), (0, FV.jsx)("ol", {
            className: "Baf2BookQuests",
            children: KN.map((NN => (0, FV.jsx)(uf, {
              quest: NN,
              upcoming: !1,
              t: ON
            }, tf(NN))))
          })]
        })]
      })
    }

    function Ff(NN) {
      var nN, eN, VN;
      let {
        store: uN,
        tutorial: KN,
        close: HN
      } = NN;
      const {
        t: FN
      } = (0, jO.D)(), rN = (0, yF.f)(wO, uN.get()), dN = null !== (nN = rN.tier) && void 0 !== nN ? nN : 1, [LN, BN] = (0, tN.useState)(null), hN = (null === LN || void 0 === LN ? void 0 : LN.at) === dN ? LN.tier : dN, RN = (0, tN.useRef)(null), XN = null !== rN.chapters;
      (0, tN.useEffect)((() => {
        var NN;
        RN.current && (RN.current.scrollTop = 0);
        const nN = null === (NN = RN.current) || void 0 === NN ? void 0 : NN.querySelector(".Baf2BookQuest.Current");
        if (RN.current && nN) {
          const NN = nN.getBoundingClientRect().bottom - RN.current.getBoundingClientRect().bottom;
          NN > 0 && (RN.current.scrollTop += Math.min(NN, nN.getBoundingClientRect().top - RN.current.getBoundingClientRect().top))
        }
      }), [hN, XN]);
      const YN = null === (eN = rN.chapters) || void 0 === eN ? void 0 : eN.find((NN => {
        let [nN] = NN;
        return nN === hN
      }));
      return (0, FV.jsx)(Vu.c, {
        close: HN,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, FV.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: vF,
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: FN(`${pF}questBookTitle`)
            }), (0, FV.jsx)(uu.m, {
              className: "Baf2BookTutorialButton",
              disabled: !rN.tutorialKnown,
              ariaLabel: FN(AF[rN.tutorial]),
              title: FN(AF[rN.tutorial]),
              onClick: () => {
                KN.next()
              },
              children: (0, FV.jsx)(TO.d, {
                name: qF[rN.tutorial]
              })
            }), (0, FV.jsx)(uu.i, {
              onClick: HN
            })]
          }), (0, FV.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": FN(`${pF}questBookChapters`),
            "data-pad-initial-area": !0,
            children: ON.slice(0, fN()).map(((NN, nN) => {
              const eN = nN + 1,
                {
                  kind: tN,
                  short: ON
                } = TN(eN),
                VN = jN(eN, dN),
                uN = VN ? FN(`${pF}coreAtomicHidden`) : xF(FN, eN);
              return (0, FV.jsx)("li", {
                children: (0, FV.jsx)("button", {
                  type: "button",
                  className: rO()({
                    Stage: "tier" !== tN,
                    Atomic: "atomic" === tN,
                    Current: eN === dN,
                    Selected: eN === hN
                  }),
                  disabled: eN > dN,
                  "aria-pressed": eN === hN,
                  "aria-label": uN,
                  title: VN ? void 0 : uN,
                  onClick: () => {
                    BN({
                      tier: eN,
                      at: dN
                    })
                  },
                  children: VN ? "?" : ON
                })
              }, NN.nameKey)
            }))
          }), (0, FV.jsxs)("div", {
            ref: RN,
            className: "Baf2BookBody",
            children: [cO(rN) && hN === dN && (0, FV.jsx)("p", {
              className: "Baf2BookEmpty",
              children: FN(`${pF}questBookAllDone`)
            }), (0, FV.jsx)(Hf, {
              view: rN,
              tier: hN,
              quests: null !== (VN = null === YN || void 0 === YN ? void 0 : YN[1]) && void 0 !== VN ? VN : null,
              t: FN
            })]
          })]
        })
      })
    }
    const ff = "buildAFactory2Game:";

    function rf(NN) {
      let {
        tiers: nN,
        from: eN,
        tier: tN,
        shown: ON,
        oL: VN
      } = NN;
      const {
        t: uN
      } = (0, jO.D)(), KN = nN.map(((NN, nN) => {
        const KN = eN + nN,
          {
            kind: HN,
            short: FN
          } = TN(KN),
          fN = jN(KN, tN);
        return (0, FV.jsx)("li", {
          children: (0, FV.jsx)("button", {
            type: "button",
            className: rO()({
              Stage: "tier" !== HN,
              Silhouette: fN,
              Reached: KN <= tN,
              Current: KN === tN,
              Next: KN === tN + 1,
              Selected: KN === ON
            }),
            disabled: fN,
            "aria-pressed": KN === ON,
            "aria-label": fN ? uN(`${ff}coreAtomicHidden`) : void 0,
            title: fN ? void 0 : uN(`${ff}${NN.nameKey}`),
            onClick: () => {
              VN(KN)
            },
            children: fN ? "?" : FN
          })
        }, NN.nameKey)
      }));
      return (0, FV.jsx)(FV.Fragment, {
        children: KN
      })
    }

    function df(NN) {
      let {
        id: nN,
        label: eN,
        tiers: tN,
        from: ON,
        ...VN
      } = NN;
      return (0, FV.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, FV.jsx)("span", {
          id: nN,
          className: "Baf2CoreLadderLabel",
          children: eN
        }), (0, FV.jsx)("ol", {
          "aria-labelledby": nN,
          children: (0, FV.jsx)(rf, {
            ...VN,
            tiers: tN,
            from: ON
          })
        })]
      })
    }

    function Lf(NN) {
      const {
        t: nN
      } = (0, jO.D)(), eN = ON.findIndex((NN => void 0 !== NN.stage)), tN = ON.findIndex((NN => void 0 !== NN.reactorTier)), VN = eN < 0 ? ON : ON.slice(0, eN), uN = eN < 0 ? [] : ON.slice(eN, tN < 0 ? void 0 : tN), HN = tN < 0 || !KN() ? [] : ON.slice(tN);
      return (0, FV.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, FV.jsx)(df, {
          ...NN,
          id: "baf2CoreTiersLabel",
          label: nN(`${ff}coreTiersLabel`),
          tiers: VN,
          from: 1
        }), uN.length > 0 && (0, FV.jsx)(df, {
          ...NN,
          id: "baf2CoreStagesLabel",
          label: nN(`${ff}coreStagesLabel`),
          tiers: uN,
          from: eN + 1
        }), HN.length > 0 && (0, FV.jsx)(df, {
          ...NN,
          id: "baf2CoreAtomicLabel",
          label: nN(`${ff}coreAtomicLabel`),
          tiers: HN,
          from: tN + 1
        })]
      })
    }
    const Bf = "buildAFactory2Game:";

    function jf(NN) {
      let {
        item: nN,
        itemNames: eN,
        children: tN
      } = NN;
      return (0, FV.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, FV.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, FV.jsx)(hO.e, {
            itemName: nN,
            amount: 0
          })
        }), (0, FV.jsx)(RO.b, {
          text: eN[nN]
        }), tN]
      })
    }

    function Tf(NN) {
      const nN = new Map;
      for (const {
          block: tN
        }
        of NN.newDeposits) {
        var eN;
        nN.set(tN, (null !== (eN = nN.get(tN)) && void 0 !== eN ? eN : 0) + 1)
      }
      return [...nN]
    }

    function hf(NN) {
      let {
        value: nN,
        label: eN,
        more: tN
      } = NN;
      return (0, FV.jsxs)("li", {
        children: [(0, FV.jsx)("strong", {
          children: nN
        }), (0, FV.jsx)("span", {
          children: eN
        }), tN > 0 && (0, FV.jsxs)("em", {
          children: ["+", tN]
        })]
      })
    }

    function Rf(NN) {
      let {
        items: nN,
        itemNames: eN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)(), [VN, uN] = (0, tN.useState)(null), KN = null !== VN && nN.includes(VN) ? VN : null;
      return (0, FV.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, FV.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: ON(`${Bf}coreRewardUnlocks`)
        }), (0, FV.jsx)("ul", {
          children: nN.map((NN => (0, FV.jsx)("li", {
            children: (0, FV.jsx)("button", {
              type: "button",
              className: rO()("Baf2PanelIcon", {
                Picked: NN === KN
              }),
              title: (0, lO.e)(ON, NN),
              "aria-label": (0, lO.e)(ON, NN),
              "aria-pressed": NN === KN,
              onClick: () => {
                uN(NN === KN ? null : NN)
              },
              children: (0, FV.jsx)(hO.e, {
                itemName: NN,
                amount: 0
              })
            })
          }, NN)))
        }), (0, FV.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== KN && (0, FV.jsxs)(FV.Fragment, {
            children: [(0, FV.jsx)(RO.b, {
              text: eN[KN]
            }), " \xb7 ", (0, FV.jsx)(RO.b, {
              text: eN[bN(KN)]
            })]
          }), null === KN && ON(`${Bf}coreRecipeTap`)]
        })]
      })
    }

    function Xf(NN) {
      var nN, eN;
      let {
        def: tN,
        tier: ON,
        itemNames: VN
      } = NN;
      const {
        t: uN
      } = (0, jO.D)(), KN = ON > 1 ? hN(ON - 1) : void 0, HN = Math.round(2 * tN.islandRadius), FN = KN ? Math.round(2 * KN.islandRadius) : HN, fN = ON >= 3 ? Bt(ON) : null;
      return (0, FV.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, FV.jsxs)("ul", {
          className: rO()("Baf2CoreStats", {
            Four: null !== fN
          }),
          children: [(0, FV.jsx)(hf, {
            value: `${HN}\xd7${HN}`,
            label: uN(`${Bf}coreStatIsland`),
            more: HN - FN
          }), (0, FV.jsx)(hf, {
            value: String(tN.machineAllowance),
            label: uN(`${Bf}coreStatMachines`),
            more: tN.machineAllowance - (null !== (nN = null === KN || void 0 === KN ? void 0 : KN.machineAllowance) && void 0 !== nN ? nN : tN.machineAllowance)
          }), (0, FV.jsx)(hf, {
            value: String(tN.beltAllowance),
            label: uN(`${Bf}coreStatBelts`),
            more: tN.beltAllowance - (null !== (eN = null === KN || void 0 === KN ? void 0 : KN.beltAllowance) && void 0 !== eN ? eN : tN.beltAllowance)
          }), null !== fN && (0, FV.jsx)(hf, {
            value: String(fN),
            label: uN(`${Bf}coreStatStorage`),
            more: fN - (KN ? Bt(ON - 1) : fN)
          })]
        }), tN.reward && (0, FV.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, FV.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: uN(`${Bf}coreRewardItem`)
          }), (0, FV.jsx)(jf, {
            item: tN.reward,
            itemNames: VN
          })]
        }), tN.newDeposits.length > 0 && (0, FV.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, FV.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: uN(tN.newDeposits.length > 1 ? `${Bf}coreRewardDeposits` : `${Bf}coreRewardDeposit`)
          }), Tf(tN).map((NN => {
            let [nN, eN] = NN;
            return (0, FV.jsx)(jf, {
              item: nN,
              itemNames: VN,
              children: eN > 1 && ` \xd7${eN}`
            }, nN)
          }))]
        }), tN.unlocks.length > 0 && (0, FV.jsx)(Rf, {
          items: tN.unlocks,
          itemNames: VN
        }), (0, FV.jsx)(Yf, {
          tier: ON
        })]
      })
    }

    function Yf(NN) {
      let {
        tier: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)(), tN = OO[nN];
      if (!tN) return null;
      const ON = tO(nN, 0, 0).barrierMax !== tO(nN - 1, 0, 0).barrierMax;
      return (0, FV.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, FV.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, FV.jsx)(hO.e, {
            itemName: ON ? zt.Chestplate : Wt,
            amount: 0
          })
        }), eN(`${Bf}gearPerkLine`, {
          perk: eN(`${Bf}${tN}`)
        })]
      })
    }

    function gf(NN, nN) {
      return null === NN ? nN : NN.value
    }

    function Jf(NN, nN, eN, tN) {
      return null === NN || eN - NN.atMs >= tN ? null : Object.is(NN.value, nN) ? NN.armed ? null : NN : NN.armed ? NN : {
        ...NN,
        armed: !0
      }
    }

    function wf(NN, nN) {
      const eN = nN.filter((nN => {
        var eN;
        return !1 !== (null === (eN = NN.get(nN)) || void 0 === eN ? void 0 : eN.value)
      }));
      for (const [tN, ON] of NN) ON.value && !nN.includes(tN) && eN.push(tN);
      return eN
    }

    function Zf(NN, nN) {
      const [eN, ON] = (0, tN.useState)((() => new Map)), VN = () => {
        ON((nN => function(NN, nN, eN, tN) {
          var ON;
          let VN = null;
          for (const [uN, KN] of NN) {
            const ON = Jf(KN, nN(uN), eN, tN);
            ON !== KN && (VN ??= new Map(NN), null === ON ? VN.delete(uN) : VN.set(uN, ON))
          }
          return null !== (ON = VN) && void 0 !== ON ? ON : NN
        }(nN, NN, Date.now(), iO.c)))
      };
      (0, tN.useEffect)((() => {
        VN()
      }), [nN]), (0, tN.useEffect)((() => {
        if (0 === eN.size) return;
        const NN = Math.min(...[...eN.values()].map((NN => NN.atMs))),
          nN = setTimeout(VN, Math.max(0, NN + iO.c - Date.now()) + 1);
        return () => {
          clearTimeout(nN)
        }
      }), [eN, nN]);
      return [eN, (nN, eN) => {
        ON((tN => {
          const ON = new Map(tN);
          return ON.set(nN, function(NN, nN, eN) {
            return {
              value: NN,
              atMs: eN,
              armed: !Object.is(NN, nN)
            }
          }(eN, NN(nN), Date.now())), ON
        }))
      }]
    }
    const bf = "buildAFactory2Game:";

    function Gf(NN) {
      let {
        message: nN,
        itemNames: eN
      } = NN;
      const ON = Ru(),
        {
          t: VN
        } = (0, jO.D)(),
        [uN, KN] = (0, tN.useState)(!1),
        [HN, FN] = function(NN) {
          const [nN, eN] = Zf((nN => NN.includes(nN)), NN);
          return [wf(nN, NN), eN]
        }(nN.baf2CoreBankPaused),
        fN = new Set(HN),
        rN = [...nN.baf2CoreBanked];
      for (const tN of fN) rN.some((NN => {
        let [nN] = NN;
        return nN === tN
      })) || rN.push([tN, 0]);
      return 0 === rN.length ? null : (0, FV.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, FV.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": uN,
          onClick: () => {
            KN(!uN)
          },
          children: [(0, FV.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: VN(`${bf}coreBankedLater`)
          }), (0, FV.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: rN.map((NN => {
              let [nN, eN] = NN;
              const tN = fN.has(nN);
              return (0, FV.jsxs)("span", {
                className: rO()({
                  Paused: tN
                }),
                title: tN ? VN(`${bf}coreBankPausedTag`) : void 0,
                children: [(0, FV.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, FV.jsx)(hO.e, {
                    itemName: nN,
                    amount: 0
                  })
                }), eN, tN && (0, FV.jsx)(TO.d, {
                  name: "pause"
                })]
              }, nN)
            }))
          }), (0, FV.jsx)(TO.d, {
            name: uN ? "angle-up" : "angle-down"
          })]
        }), uN && (0, FV.jsxs)(FV.Fragment, {
          children: [(0, FV.jsx)("ul", {
            children: rN.map((NN => {
              let [nN, tN] = NN;
              const uN = fN.has(nN);
              return (0, FV.jsxs)("li", {
                children: [(0, FV.jsxs)(jf, {
                  item: nN,
                  itemNames: eN,
                  children: [(0, FV.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: tN
                  }), uN && (0, FV.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: VN(`${bf}coreBankPausedTag`)
                  })]
                }), (0, FV.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, FV.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === tN,
                    onClick: () => {
                      ON.send(XN, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: nN,
                        baf2CoreAmount: tN
                      })
                    },
                    children: VN(`${bf}coreTake`)
                  }), (0, FV.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      ON.send(XN, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: nN
                      }), FN(nN, !uN)
                    },
                    children: VN(uN ? `${bf}coreBankResume` : `${bf}coreBankStop`)
                  })]
                })]
              }, nN)
            }))
          }), (0, FV.jsx)("p", {
            className: "Baf2CoreHint",
            children: VN(`${bf}coreBankNote`)
          })]
        })]
      })
    }
    const sf = "buildAFactory2Game:";

    function of(NN) {
      const nN = Math.max(0, Math.floor(NN));
      return `${Math.floor(nN/60)}:${String(nN%60).padStart(2,"0")}`
    }

    function yf(NN) {
      let {
        item: nN
      } = NN;
      return (0, FV.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, FV.jsx)(hO.e, {
          itemName: nN,
          amount: 0
        })
      })
    }

    function Cf() {
      return (0, FV.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, FV.jsx)(TO.d, {
          name: "bolt"
        })
      })
    }

    function Mf(NN) {
      let {
        charge: nN,
        hint: eN,
        itemNames: tN
      } = NN;
      const ON = Ru(),
        {
          t: VN
        } = (0, jO.D)(),
        [uN, KN, HN, FN, fN, rN, dN] = nN,
        [LN, BN] = function(NN) {
          var nN;
          const [eN, tN] = Zf((() => NN), NN);
          return [gf(null !== (nN = eN.get("")) && void 0 !== nN ? nN : null, NN), NN => {
            tN("", NN)
          }]
        }(dN),
        jN = LN === dN ? rN : !LN,
        TN = FN >= fN,
        hN = uN.find((NN => {
          let [, nN, eN] = NN;
          return eN < .9 * nN
        }));
      let RN = `${sf}coreChargeWaiting`,
        YN = {};
      return TN ? RN = `${sf}coreChargeDone` : LN ? RN = `${sf}coreChargeStopped` : jN && eN ? (RN = `${sf}${eN[0]}`, YN = {
        item: (0, lO.e)(VN, eN[1])
      }) : jN && hN ? (RN = `${sf}coreChargeShort`, YN = {
        item: (0, lO.e)(VN, hN[0])
      }) : jN && KN > 0 && !HN ? RN = `${sf}coreChargePower` : jN && (RN = `${sf}coreChargeRunning`), (0, FV.jsxs)("div", {
        className: rO()("Baf2CoreCharge", {
          Waiting: !jN && !TN,
          Done: TN
        }),
        children: [(0, FV.jsxs)("h4", {
          children: [VN(`${sf}coreChargeTitle`), (0, FV.jsx)("span", {
            children: VN(`${sf}coreChargeProgress`, {
              done: of(FN),
              need: of(fN)
            })
          })]
        }), (0, FV.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, FV.jsx)("div", {
            style: {
              width: 100 * Math.min(FN, fN) / fN + "%"
            }
          })
        }), (0, FV.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [uN.map((NN => {
            var nN;
            let [eN, ON, uN] = NN;
            const KN = uN >= .9 * ON;
            return (0, FV.jsxs)("li", {
              className: rO()({
                Done: KN,
                Short: jN && !KN
              }),
              children: [(0, FV.jsx)(yf, {
                item: eN
              }), (0, FV.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, FV.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, FV.jsx)(RO.b, {
                    text: null !== (nN = tN[eN]) && void 0 !== nN ? nN : eN
                  }), (0, FV.jsx)("span", {
                    children: VN(`${sf}coreChargeItem`, {
                      now: String(uN),
                      need: String(ON)
                    })
                  })]
                }), (0, FV.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, FV.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*uN/ON)}%`
                    }
                  })
                })]
              })]
            }, eN)
          })), KN > 0 && (0, FV.jsxs)("li", {
            className: rO()("Baf2CoreChargePower", {
              Short: jN && !HN
            }),
            children: [(0, FV.jsx)(Cf, {}), (0, FV.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, FV.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, FV.jsx)("span", {
                  children: VN(`${sf}coreChargePowerRow`, {
                    power: On(KN)
                  })
                })
              })
            })]
          })]
        }), (0, FV.jsx)("p", {
          className: "Baf2CoreHint",
          children: VN(RN, YN)
        }), !TN && (jN || LN) && (0, FV.jsx)("button", {
          type: "button",
          className: rO()("Baf2CoreChargeToggle", {
            Stopped: LN
          }),
          onClick: () => {
            ON.send(XN, {
              baf2CoreAction: "chargePause"
            }), BN(!LN)
          },
          children: VN(LN ? `${sf}coreChargeRestart` : `${sf}coreChargeStop`)
        })]
      })
    }

    function Df(NN) {
      let {
        charge: nN,
        reached: eN,
        itemNames: tN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)();
      return (0, FV.jsxs)("div", {
        className: rO()("Baf2CoreCharge", {
          Done: eN
        }),
        children: [(0, FV.jsxs)("h4", {
          children: [ON(`${sf}coreChargeTitle`), (0, FV.jsx)("span", {
            children: ON(`${sf}coreChargeSpecTime`, {
              time: of(nN.seconds)
            })
          })]
        }), (0, FV.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [nN.items.map((NN => {
            var nN;
            let {
              item: VN,
              amount: uN
            } = NN;
            return (0, FV.jsxs)("li", {
              className: rO()({
                Done: eN
              }),
              children: [(0, FV.jsx)(yf, {
                item: VN
              }), (0, FV.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, FV.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, FV.jsx)(RO.b, {
                    text: null !== (nN = tN[VN]) && void 0 !== nN ? nN : VN
                  }), (0, FV.jsx)("span", {
                    children: ON(`${sf}coreChargeSpecItem`, {
                      need: String(uN)
                    })
                  })]
                })
              })]
            }, VN)
          })), nN.powerPerS > 0 && (0, FV.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, FV.jsx)(Cf, {}), (0, FV.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, FV.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, FV.jsx)("span", {
                  children: ON(`${sf}coreChargePowerRow`, {
                    power: On(nN.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const pf = "buildAFactory2Game:";

    function vf(NN) {
      let {
        def: nN,
        reached: eN,
        banked: tN,
        itemNames: ON
      } = NN;
      const {
        t: VN
      } = (0, jO.D)();
      return (0, FV.jsx)("ul", {
        className: "Baf2CoreCost",
        children: nN.cost.map((NN => {
          let {
            item: nN,
            amount: uN
          } = NN;
          const KN = eN ? 0 : tN(nN);
          return (0, FV.jsx)("li", {
            children: (0, FV.jsx)(jf, {
              item: nN,
              itemNames: ON,
              children: (0, FV.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: KN > 0 ? VN(`${pf}coreBankedFor`, {
                  amount: String(KN),
                  total: String(uN)
                }) : `\xd7${uN}`
              })
            })
          }, nN)
        }))
      })
    }

    function If(NN, nN) {
      if (nN >= fN()) return NN(`${pf}coreMaxTier`);
      const eN = FN[nN + 1];
      return eN && !eN.startsWith("upgradeCore") ? NN(`${pf}coreGateQuest`, {
        quest: NN(`${pf}quest_${eN}`)
      }) : NN(`${pf}coreGateClosed`)
    }

    function Sf() {
      const {
        t: NN
      } = (0, jO.D)(), nN = Ru(), eN = (0, tN.useRef)(null), ON = (0, tN.useRef)(Date.now());
      return JF(!0, eN), (0, FV.jsx)("div", {
        ref: eN,
        className: "Baf2CoreGrow",
        children: (0, FV.jsx)(uu.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - ON.current >= 600 && nN.send(XN, {
              baf2CoreAction: "submit"
            })
          },
          children: NN(`${pf}coreGrow`)
        })
      })
    }

    function kf(NN) {
      let {
        message: nN,
        itemNames: eN,
        next: tN
      } = NN;
      const ON = Ru(),
        {
          t: VN
        } = (0, jO.D)(),
        uN = nN.baf2CoreTier,
        KN = nN.baf2CoreReady,
        HN = nN.baf2CoreNeeds.filter((NN => {
          let [, nN, eN, tN] = NN;
          return tN > 0 && nN < eN
        })),
        FN = nN.baf2CoreNeeds.every((NN => {
          let [, nN, eN] = NN;
          return nN >= eN
        })),
        fN = nN.baf2CoreKeep;
      return (0, FV.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, FV.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [KN && (0, FV.jsx)(Sf, {}), (0, FV.jsx)("h3", {
            children: VN(`${pf}coreBring`)
          }), (0, FV.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: nN.baf2CoreNeeds.map((NN => {
              let [nN, tN, uN, KN] = NN;
              return (0, FV.jsxs)("li", {
                className: rO()({
                  Done: tN >= uN
                }),
                children: [(0, FV.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, FV.jsx)(hO.e, {
                    itemName: nN,
                    amount: 0
                  })
                }), (0, FV.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, FV.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, FV.jsx)(RO.b, {
                      text: eN[nN]
                    }), (0, FV.jsxs)("span", {
                      children: [tN, "/", uN]
                    })]
                  }), (0, FV.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, FV.jsx)("div", {
                      style: {
                        width: 100 * tN / uN + "%"
                      }
                    }), KN > 0 && (0, FV.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * KN / uN + "%"
                      }
                    })]
                  })]
                }), KN > 0 && tN < uN && (0, FV.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    ON.send(XN, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: nN
                    })
                  },
                  children: VN(`${pf}coreDeposit`, {
                    amount: String(KN)
                  })
                })]
              }, nN)
            }))
          }), nN.baf2CoreCharge && (0, FV.jsx)(Mf, {
            charge: nN.baf2CoreCharge,
            hint: nN.baf2CoreChargeHint,
            itemNames: eN
          }), !KN && HN.length > 1 && (0, FV.jsx)(uu.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              ON.send(XN, {
                baf2CoreAction: "submit"
              })
            },
            children: VN(`${pf}coreHandOver`)
          }), !KN && void 0 !== fN && (0, FV.jsx)("p", {
            className: "Baf2CoreHint",
            children: VN(`${pf}coreKeepRest`, {
              item: (0, lO.e)(VN, fN)
            })
          }), !KN && !FN && 0 === HN.length && void 0 === fN && (0, FV.jsx)("p", {
            className: "Baf2CoreHint",
            children: VN(`${pf}coreNothingHeld`)
          }), (0, FV.jsx)(Gf, {
            message: nN,
            itemNames: eN
          })]
        }), (0, FV.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, FV.jsx)("h3", {
            children: VN(`${pf}coreRewards`)
          }), (0, FV.jsx)(Xf, {
            def: tN,
            tier: uN + 1,
            itemNames: eN
          })]
        })]
      })
    }

    function Uf(NN) {
      let {
        message: nN,
        itemNames: eN,
        shown: tN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)(), VN = nN.baf2CoreTier, uN = hN(tN), KN = tN <= VN, HN = new Map(nN.baf2CoreBanked), FN = !RN(VN, YN(nN)) && tN === VN;
      return (0, FV.jsxs)("div", {
        className: rO()("Baf2CoreBody", {
          Locked: !KN
        }),
        children: [(0, FV.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, FV.jsx)("h3", {
            children: ON(KN ? `${pf}coreItTook` : `${pf}coreItNeeds`)
          }), 0 === uN.cost.length && (0, FV.jsx)("p", {
            className: "Baf2CoreHint",
            children: ON(`${pf}coreTierStart`)
          }), uN.cost.length > 0 && (0, FV.jsx)(vf, {
            def: uN,
            reached: KN,
            banked: NN => {
              var nN;
              return function(NN, nN, eN, tN) {
                let ON = NN;
                for (let uN = nN + 2; uN <= eN; uN++) {
                  var VN;
                  const NN = hN(uN).cost.find((NN => NN.item === tN)),
                    nN = Math.min(ON, null !== (VN = null === NN || void 0 === NN ? void 0 : NN.amount) && void 0 !== VN ? VN : 0);
                  if (uN === eN) return nN;
                  ON -= nN
                }
                return 0
              }(null !== (nN = HN.get(NN)) && void 0 !== nN ? nN : 0, VN, tN, NN)
            },
            itemNames: eN
          }), uN.charge && (0, FV.jsx)(Df, {
            charge: uN.charge,
            reached: KN,
            itemNames: eN
          }), FN && (0, FV.jsxs)(FV.Fragment, {
            children: [(0, FV.jsx)("p", {
              className: "Baf2CoreHint",
              children: If(ON, VN)
            }), (0, FV.jsx)(Gf, {
              message: nN,
              itemNames: eN
            })]
          })]
        }), (0, FV.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, FV.jsx)("h3", {
            children: ON(KN ? `${pf}coreGave` : `${pf}coreLockedRewards`)
          }), (0, FV.jsx)(Xf, {
            def: uN,
            tier: tN,
            itemNames: eN
          })]
        })]
      })
    }

    function Qf(NN, nN) {
      const {
        key: eN,
        params: tN
      } = LN(nN - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return NN(`${pf}${eN}`, tN)
    }
    const lf = "buildAFactory2Game:",
      xf = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      af = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Pf(NN) {
      let {
        view: nN,
        close: eN,
        askIslands: ON
      } = NN;
      const {
        t: VN
      } = (0, jO.D)(), [uN, KN] = (0, tN.useState)(!1);
      (0, tN.useEffect)((() => {
        if (!uN) return;
        const NN = window.setTimeout((() => {
          KN(!1)
        }), iO.c);
        return () => {
          window.clearTimeout(NN)
        }
      }), [uN]);
      const {
        message: HN,
        itemNames: FN
      } = nN, fN = HN.baf2CoreTier, rN = hN(fN), dN = RN(fN, YN(HN)), [jN, TN] = HN.baf2CoreMachines, [XN, gN] = HN.baf2CoreBelts, JN = HN.baf2CoreStorage, iN = HN.baf2CoreReady, [wN, ZN] = (0, tN.useState)(null), bN = (null === wN || void 0 === wN ? void 0 : wN.at) === fN && wN.ready === iN ? wN.tier : dN ? fN + 1 : fN;
      let GN = "coreTierLocked";
      bN <= fN ? GN = "coreTierReached" : bN === fN + 1 && (GN = "coreTierNext");
      const sN = VN(`${lf}${hN(bN).nameKey}`),
        cN = bN === fN + 1 ? dN : null,
        oN = LN(bN, {
          tier: GN,
          stage: xf[GN],
          atomic: af[GN]
        }),
        yN = VN(`${lf}${oN.key}`, {
          ...oN.params,
          name: sN
        }),
        CN = LN(fN, BN),
        MN = VN(`${lf}${CN.key}`, {
          ...CN.params,
          name: VN(`${lf}${rN.nameKey}`)
        });
      return (0, FV.jsx)(Vu.c, {
        close: eN,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, FV.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              children: [(0, FV.jsx)("h2", {
                id: "baf2CoreTitle",
                children: VN(`${lf}coreTitle`)
              }), void 0 !== HN.baf2CoreIslandName && (0, FV.jsx)("p", {
                className: "Baf2CoreIsland",
                children: HN.baf2CoreIslandName
              }), (0, FV.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, FV.jsx)("span", {
                  children: MN
                }), (0, FV.jsx)("span", {
                  className: rO()({
                    Full: jN >= TN
                  }),
                  children: VN(`${lf}coreMachineCount`, {
                    amount: String(jN),
                    total: String(TN)
                  })
                }), (0, FV.jsx)("span", {
                  className: rO()({
                    Full: XN >= gN
                  }),
                  children: VN(`${lf}coreBeltCount`, {
                    amount: String(XN),
                    total: String(gN)
                  })
                }), void 0 !== JN && (0, FV.jsx)("span", {
                  className: rO()({
                    Full: JN[0] >= JN[1]
                  }),
                  children: VN(`${lf}coreStorageCount`, {
                    amount: String(JN[0]),
                    total: String(JN[1])
                  })
                })]
              })]
            }), (0, FV.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [HN.baf2CoreIslands && (0, FV.jsx)(uu.f, {
                className: "Baf2CoreIslandsButton",
                disabled: uN,
                onClick: () => {
                  KN(!0), ON()
                },
                children: VN(`${lf}islandsOpenButton`)
              }), (0, FV.jsx)(uu.i, {
                onClick: eN
              })]
            })]
          }), (0, FV.jsx)(Lf, {
            tier: fN,
            shown: bN,
            oL: NN => {
              ZN({
                tier: NN,
                at: fN,
                ready: iN
              })
            }
          }), (0, FV.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [yN, bN > fN + 1 && (0, FV.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Qf(VN, bN)
            })]
          }), 6 === bN && bN > fN && (0, FV.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: VN(`${lf}coreStagesNote`)
          }), 11 === bN && bN > fN && (0, FV.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: VN(`${lf}coreAtomicNote`)
          }), cN && (0, FV.jsx)(kf, {
            message: HN,
            itemNames: FN,
            next: cN
          }), !cN && (0, FV.jsx)(Uf, {
            message: HN,
            itemNames: FN,
            shown: bN
          })]
        })
      })
    }
    const Ef = {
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
    const mf = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: EO,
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

    function Wf(NN) {
      return NN.baf2DropCometOreOnly ? "dropCometOre" : NN.baf2DropCometIsotope ? "seed" === NN.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function zf(NN) {
      let {
        message: nN,
        quests: eN,
        close: ON,
        leave: VN
      } = NN;
      const uN = Ru(),
        {
          t: KN
        } = (0, jO.D)(),
        HN = (0, yF.f)(wO, eN.get()),
        FN = function(NN) {
          var nN;
          if (!cN(NN.tutorial)) return null;
          const eN = NN.rows.find((NN => NN.current)),
            tN = eN ? Ef[eN.key] : void 0;
          return null !== (nN = null !== tN && void 0 !== tN ? tN : NN.side ? Ef[NN.side.row.key] : void 0) && void 0 !== nN ? nN : null
        }(HN),
        fN = null === HN.tier || zO(HN.tier),
        rN = fN ? mf : mf.filter((NN => {
          let {
            item: nN
          } = NN;
          return nN !== EO
        })),
        [dN, LN] = (0, tN.useState)(null),
        BN = null !== dN && void 0 !== dN ? dN : !nN.baf2DropFoundSalvage && fN,
        jN = nN.baf2DropRuinDistance,
        TN = nN.baf2DropComet,
        hN = nN.baf2DropOldWorks,
        RN = nN.baf2DropGrove,
        XN = function(NN) {
          return 2 + Number(void 0 !== NN.baf2DropComet) + Number(!!NN.baf2DropOwedComet || void 0 !== NN.baf2DropOwedWaitMinutes) + Number(void 0 !== NN.baf2DropDigDistance) + Number(void 0 !== NN.baf2DropOldWorks) + Number(void 0 !== NN.baf2DropGrove)
        }(nN),
        YN = NN => {
          uN.send("baf2Drop", {
            baf2DropTo: NN
          }), VN()
        };
      let gN = KN("buildAFactory2Game:dropRuinNone");
      if (null !== jN) {
        let NN = nN.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        nN.baf2DropRuinOldWorks && (NN = "dropRuinOldWorks");
        const eN = void 0 === nN.baf2DropRuinCluster ? KN("buildAFactory2Game:dropRuinOpen") : KN("buildAFactory2Game:dropRuinCluster", {
          count: String(nN.baf2DropRuinCluster)
        });
        gN = `${KN(`buildAFactory2Game:${NN}`,{fL:String(jN)})} ${eN}`
      }
      let JN = KN("buildAFactory2Game:dropBelowDescription");
      void 0 !== nN.baf2DropBelowLook && (JN = KN("buildAFactory2Game:dropBelowLook", {
        look: KN(nN.baf2DropBelowLook)
      }));
      const iN = "buildAFactory2Game:wildsRegion_survivorGrove" === nN.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        wN = KV(KN, 60 * function(NN) {
          const [nN, eN] = (0, tN.useState)((() => Date.now())), [ON, VN] = (0, tN.useState)(nN);
          return (0, tN.useEffect)((() => {
            const NN = Date.now();
            eN(NN), VN(NN)
          }), [NN]), (0, tN.useEffect)((() => {
            const NN = window.setInterval((() => {
              VN(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(NN)
            }
          }), []), Math.max(1, NN.baf2DropRenewMinutes - Math.floor((ON - nN) / 6e4))
        }(nN)),
        ZN = function(NN, nN, eN) {
          return "ruin" === NN && !eN || "owed" === NN && !nN.baf2DropOwedComet ? null : NN
        }(FN, nN, null !== jN),
        bN = function(NN) {
          for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
          return rO()("Baf2DropTile", ...eN, {
            Wanted: ZN === NN
          })
        };
      return (0, FV.jsx)(Vu.c, {
        close: ON,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, FV.jsxs)("section", {
          className: rO()("Baf2Panel Baf2DropMap", {
            Many: XN >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              children: [(0, FV.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: KN("buildAFactory2Game:dropMapTitle")
              }), (0, FV.jsx)("p", {
                children: KN("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, FV.jsx)(uu.i, {
              onClick: ON
            })]
          }), (0, FV.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== TN && (0, FV.jsxs)(uu.D, {
              className: bN("comet", "Baf2DropComet"),
              onClick: () => {
                YN("comet")
              },
              children: [(0, FV.jsx)("strong", {
                children: KN("buildAFactory2Game:dropComet")
              }), (0, FV.jsx)("span", {
                children: KN(`buildAFactory2Game:${Wf(nN)}`, {
                  fL: String(TN)
                })
              })]
            }), nN.baf2DropOwedComet && (0, FV.jsxs)(uu.D, {
              className: bN("owed", "Baf2DropComet"),
              onClick: () => {
                YN("owed")
              },
              children: [(0, FV.jsx)("strong", {
                children: KN("buildAFactory2Game:dropOwedComet")
              }), (0, FV.jsx)("span", {
                children: nN.baf2DropOwedIsotope ? KN("buildAFactory2Game:dropOwedIsotopeDescription") : KN("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== nN.baf2DropOwedWaitMinutes && (0, FV.jsxs)(uu.D, {
              className: bN("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, FV.jsx)("strong", {
                children: KN("buildAFactory2Game:dropOwedComet")
              }), (0, FV.jsx)("span", {
                children: KN("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(nN.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, FV.jsxs)(uu.f, {
              className: bN("below"),
              onClick: () => {
                YN("below")
              },
              children: [(0, FV.jsx)("strong", {
                children: KN("buildAFactory2Game:dropBelow")
              }), (0, FV.jsx)("span", {
                children: JN
              })]
            }), void 0 !== nN.baf2DropDigDistance && (0, FV.jsxs)(uu.t, {
              className: bN("dig"),
              onClick: () => {
                YN("dig")
              },
              children: [(0, FV.jsx)("strong", {
                children: KN("buildAFactory2Game:dropDig")
              }), (0, FV.jsx)("span", {
                children: KN("buildAFactory2Game:dropDigDescription", {
                  fL: String(nN.baf2DropDigDistance),
                  y: uV(nN.baf2DropDigY)
                })
              })]
            }), void 0 !== RN && (0, FV.jsxs)(uu.t, {
              className: bN("grove", "Baf2DropGrove"),
              onClick: () => {
                YN("grove")
              },
              children: [(0, FV.jsx)("strong", {
                children: KN("buildAFactory2Game:dropGrove")
              }), (0, FV.jsx)("span", {
                children: KN(`buildAFactory2Game:${iN}`, {
                  fL: String(RN)
                })
              })]
            }), (0, FV.jsxs)(uu.m, {
              className: bN("ruin"),
              disabled: null === jN,
              onClick: () => {
                YN("ruin")
              },
              children: [(0, FV.jsx)("strong", {
                children: KN("buildAFactory2Game:dropRuin")
              }), (0, FV.jsx)("span", {
                children: gN
              })]
            }), void 0 !== hN && (0, FV.jsxs)(uu.T, {
              className: bN("works"),
              onClick: () => {
                YN("works")
              },
              children: [(0, FV.jsx)("strong", {
                children: KN("buildAFactory2Game:dropOldWorks")
              }), (0, FV.jsx)("span", {
                children: KN("buildAFactory2Game:dropOldWorksDescription", {
                  fL: String(hN)
                })
              })]
            })]
          }), (0, FV.jsx)("p", {
            className: "Baf2DropRenew",
            children: KN("buildAFactory2Game:dropRenew", {
              time: wN
            })
          }), (0, FV.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: BN,
            onToggle: NN => {
              NN.currentTarget.open !== BN && LN(NN.currentTarget.open)
            },
            children: [(0, FV.jsx)("summary", {
              children: KN("buildAFactory2Game:dropSalvageWhat")
            }), (0, FV.jsx)("p", {
              children: KN("buildAFactory2Game:dropSalvageIntro")
            }), (0, FV.jsx)("ul", {
              children: rN.map((NN => {
                let {
                  item: nN,
                  nameKey: eN,
                  useKey: tN,
                  params: ON
                } = NN;
                return (0, FV.jsxs)("li", {
                  children: [(0, FV.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, FV.jsx)(hO.e, {
                      itemName: nN,
                      amount: 0
                    })
                  }), (0, FV.jsxs)("span", {
                    children: [(0, FV.jsx)("strong", {
                      children: KN(eN)
                    }), ": ", KN(tN, ON)]
                  })]
                }, nN)
              }))
            })]
          })]
        })
      })
    }
    const qf = "buildAFactory2Game:";

    function Af(NN, nN) {
      return NN.sendIslandEdit(en, {
        baf2CoopAction: "leave",
        baf2IslandId: nN.baf2IslandId
      })
    }

    function Nr(NN) {
      let {
        card: nN,
        canRename: eN,
        done: ON,
        t: VN
      } = NN;
      const uN = Ru(),
        [KN, HN] = (0, tN.useState)(nN.baf2IslandName),
        FN = qH(KN),
        fN = "" === FN || AH(FN),
        rN = () => {
          !fN && eN && (FN !== nN.baf2IslandName ? ON(uN.sendIslandEdit(nn, {
            baf2IslandsAction: "rename",
            baf2IslandId: nN.baf2IslandId,
            baf2IslandName: FN
          })) : ON(null))
        },
        dN = () => {
          ON(null)
        };
      return (0, FV.jsxs)("div", {
        className: "Baf2IslandForm",
        ...YF(dN),
        children: [(0, FV.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [VN(`${qf}islandsRenameLabel`), (0, FV.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: KN,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: gF,
            onChange: NN => {
              HN(NN.target.value)
            },
            ...XF(rN, dN)
          })]
        }), "" === FN && (0, FV.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: VN(`${qf}islandsRenameEmpty`)
        }), AH(FN) && (0, FV.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: VN(`${qf}islandsNameReserved`)
        }), (0, FV.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, FV.jsx)(uu.t, {
            disabled: fN || !eN,
            onClick: rN,
            children: VN(`${qf}islandsRenameSave`)
          }), (0, FV.jsx)(uu.f, {
            onClick: dN,
            children: VN(`${qf}islandsCancel`)
          })]
        })]
      })
    }

    function nr(NN) {
      let {
        card: nN,
        canDelete: eN,
        done: ON,
        t: VN
      } = NN;
      const uN = Ru(),
        [KN, HN] = (0, tN.useState)(""),
        FN = function(NN, nN) {
          return qH(NN).toLowerCase() === qH(nN).toLowerCase()
        }(KN, nN.baf2IslandName),
        fN = () => {
          FN && eN && ON(uN.sendIslandEdit(nn, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: nN.baf2IslandId
          }))
        },
        rN = () => {
          ON(null)
        },
        dN = FF("name"),
        [LN, BN = ""] = VN(`${qf}islandsDeleteConfirm`, {
          name: dN
        }).split(dN);
      return (0, FV.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...YF(rN),
        children: [(0, FV.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, FV.jsxs)("span", {
            children: [LN, (0, FV.jsx)("strong", {
              children: nN.baf2IslandName
            }), BN]
          }), (0, FV.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: KN,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: gF,
            onChange: NN => {
              HN(NN.target.value)
            },
            ...XF(fN, rN)
          })]
        }), jF(nN) && (0, FV.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: VN(`${qf}islandsDeleteLeftBack`)
        }), (0, FV.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, FV.jsx)(uu.T, {
            disabled: !FN || !eN,
            onClick: fN,
            children: VN(`${qf}islandsDeleteForGood`)
          }), (0, FV.jsx)(uu.f, {
            onClick: rN,
            children: VN(`${qf}islandsCancel`)
          })]
        })]
      })
    }

    function er(NN) {
      let {
        members: nN,
        t: eN
      } = NN;
      const tN = nN.length;
      return (0, FV.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, FV.jsxs)("span", {
          children: [1 === tN ? eN(`${qf}islandsPlayersOne`) : eN(`${qf}islandsPlayers`, {
            count: String(tN)
          }), " "]
        }), nN.map(((NN, nN) => (0, FV.jsxs)("span", {
          className: rO()("Baf2IslandMember", {
            Here: NN.baf2MemberHere
          }),
          title: NN.baf2MemberHere ? eN(`${qf}islandsPlayerHere`) : void 0,
          children: [NN.baf2MemberName, nN < tN - 1 ? ", " : ""]
        }, NN.baf2MemberKey)))]
      })
    }

    function tr(NN) {
      let {
        card: nN,
        answered: eN,
        nowMs: ON,
        t: VN
      } = NN;
      const uN = Ru(),
        [KN, HN] = (0, tN.useState)(new Map),
        FN = jF(nN);
      if (!FN) return null;
      return (0, FV.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, FV.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: VN(`${qf}islandsLeftTitle`)
        }), (0, FV.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: FN.left.map((NN => {
            const tN = NN.baf2LeftKey,
              fN = hF(KN.get(tN), eN, ON),
              rN = function(NN) {
                return 1 === NN ? [`${EH}islandsLeftItemsOne`] : [`${EH}islandsLeftItems`, {
                  count: String(NN)
                }]
              }(NN.baf2LeftItems);
            return (0, FV.jsx)("li", {
              className: rO()("Baf2IslandPerson", {
                Pending: fN
              }),
              children: (0, FV.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, FV.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: NN.baf2LeftName
                }), (0, FV.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: VN(rN[0], rN[1])
                }), FN.claim && (0, FV.jsx)(uu.t, {
                  className: "Baf2IslandPersonButton",
                  disabled: fN,
                  onClick: () => {
                    (NN => {
                      const eN = uN.sendIslandEdit(en, {
                        baf2CoopAction: "claim",
                        baf2IslandId: nN.baf2IslandId,
                        baf2LeftKey: NN
                      });
                      HN((nN => new Map(nN).set(NN, {
                        atMs: Date.now(),
                        answer: eN
                      })))
                    })(tN)
                  },
                  children: VN(`${qf}islandsClaim`)
                })]
              })
            }, tN)
          }))
        }), FN.goThere && (0, FV.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: VN(`${qf}islandsClaimGoThere`)
        })]
      })
    }

    function Or(NN) {
      let {
        card: nN,
        view: eN,
        blocked: ON,
        maxIslands: VN,
        answered: uN,
        nowMs: KN,
        done: HN,
        openSocial: FN,
        t: fN
      } = NN;
      const rN = Ru(),
        [dN, LN] = (0, tN.useState)(new Map),
        [BN, jN] = (0, tN.useState)(new Map),
        [TN, hN] = (0, tN.useState)(null),
        RN = (0, tN.useRef)(null);
      ZF(RN);
      const XN = nN.baf2IslandId,
        YN = nN.baf2IslandCoop,
        gN = null !== YN && void 0 !== YN && YN.baf2CoopMembers.some((NN => NN.baf2MemberKey === TN)) ? TN : null,
        JN = function(NN, nN) {
          const eN = NN.baf2IslandCoop;
          return eN && TF(eN) || null !== nN ? void 0 : NN.baf2IslandInvitable
        }(nN, ON),
        iN = function(NN, nN) {
          const eN = NN.baf2IslandCoop;
          return eN && TF(eN) ? {
            key: `${EH}islandsCoopFull`,
            params: {
              max: String(eN.baf2CoopMax)
            }
          } : void 0 !== NN.baf2IslandInvitable && null === nN || eN && !eN.baf2CoopManageHere ? null : "degraded" === nN || "stuck" === nN ? {
            key: `${EH}islandsInviteNotLoaded`
          } : null === nN || function(NN) {
            return "notHome" === NN || "wilds" === NN || "visiting" === NN
          }(nN) || tF(nN) ? {
            key: `${EH}islandsInviteGoThere`
          } : {
            key: `${EH}islandsInviteBusy`
          }
        }(nN, ON),
        wN = () => {
          var NN;
          hN(null), null === (NN = RN.current) || void 0 === NN || NN.focus()
        };
      return (0, FV.jsxs)("div", {
        ref: RN,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...YF(null === gN ? HN : wN),
        children: [YN && (0, FV.jsxs)(FV.Fragment, {
          children: [(0, FV.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: fN(`${qf}islandsPlayersTitle`, {
              count: String(YN.baf2CoopMembers.length),
              max: String(YN.baf2CoopMax)
            })
          }), (0, FV.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: YN.baf2CoopMembers.map(((NN, nN) => {
              const tN = NN.baf2MemberKey,
                ON = hF(dN.get(tN), uN, KN);
              return (0, FV.jsxs)("li", {
                className: rO()("Baf2IslandPerson", {
                  Pending: ON
                }),
                children: [(0, FV.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, FV.jsx)("span", {
                    className: rO()("Baf2IslandPersonName", {
                      Here: NN.baf2MemberHere
                    }),
                    children: NN.baf2MemberName
                  }), NN.baf2MemberHere && (0, FV.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: fN(`${qf}islandsPlayerHere`)
                  }), 0 === nN && (0, FV.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: fN(`${qf}islandsPlayerOwner`)
                  }), eN.remove && nN > 0 && !ON && gN !== tN && (0, FV.jsx)(uu.W, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var NN;
                      hN(tN), null === (NN = RN.current) || void 0 === NN || NN.focus()
                    },
                    children: fN(`${qf}islandsRemove`)
                  })]
                }), gN === tN && (0, FV.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, FV.jsx)("p", {
                    children: fF(fN, `${qf}islandsRemoveConfirm`, {
                      player: NN.baf2MemberName
                    })
                  }), (0, FV.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, FV.jsx)(uu.T, {
                      onClick: () => {
                        (NN => {
                          const nN = rN.sendIslandEdit(en, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: XN,
                            baf2MemberKey: NN.baf2MemberKey
                          });
                          LN((eN => new Map(eN).set(NN.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: nN
                          }))), wN()
                        })(NN)
                      },
                      children: fN(`${qf}islandsRemoveYes`)
                    }), (0, FV.jsx)(uu.f, {
                      onClick: wN,
                      children: fN(`${qf}islandsCancel`)
                    })]
                  })]
                })]
              }, tN)
            }))
          })]
        }), (void 0 !== JN || null !== iN) && (0, FV.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: fN(`${qf}islandsInviteTitle`)
        }), !YN && (void 0 !== JN || null !== iN) && (0, FV.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: fN(`${qf}islandsInviteShareNote`)
        }), 0 === (null === JN || void 0 === JN ? void 0 : JN.length) && (0, FV.jsx)(Vr, {
          openSocial: FN,
          t: fN
        }), void 0 !== JN && JN.length > 0 && (0, FV.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: JN.map((NN => {
            const nN = !0 === NN.baf2InvitableSent || hF(BN.get(NN.baf2InvitableId), uN, KN);
            return (0, FV.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, FV.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, FV.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: NN.baf2InvitableName
                }), NN.baf2InvitableFull && !nN && (0, FV.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: fN(`${qf}islandsInviteTheirFull`, {
                    max: String(VN)
                  })
                }), (nN || !NN.baf2InvitableFull) && (0, FV.jsx)(uu.t, {
                  className: "Baf2IslandPersonButton",
                  disabled: nN,
                  onClick: () => {
                    (NN => {
                      const nN = rN.sendIslandEdit(en, {
                        baf2CoopAction: "invite",
                        baf2IslandId: XN,
                        baf2InvitableId: NN
                      });
                      jN((eN => new Map(eN).set(NN, {
                        atMs: Date.now(),
                        answer: nN
                      })))
                    })(NN.baf2InvitableId)
                  },
                  children: fN(nN ? `${qf}islandsInvited` : `${qf}islandsInvite`)
                })]
              })
            }, NN.baf2InvitableId)
          }))
        }), iN && (0, FV.jsx)(sF, {
          note: iN,
          t: fN
        }), (0, FV.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, FV.jsx)(uu.f, {
            onClick: HN,
            children: fN(`${qf}islandsDone`)
          })
        })]
      })
    }

    function Vr(NN) {
      let {
        openSocial: nN,
        t: eN
      } = NN;
      return (0, FV.jsxs)(FV.Fragment, {
        children: [(0, FV.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: eN(nN ? `${qf}islandsInviteNobody` : `${qf}islandsInviteNobodyGuest`)
        }), nN && (0, FV.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, FV.jsx)(uu.f, {
            onClick: nN,
            children: eN("socialBar:social")
          })
        })]
      })
    }

    function ur(NN) {
      let {
        className: nN,
        text: eN,
        ConfirmButton: ON,
        confirmLabel: VN,
        canConfirm: uN,
        send: KN,
        done: HN,
        t: FN
      } = NN;
      const fN = (0, tN.useRef)(null);
      ZF(fN);
      const rN = () => {
        HN(null)
      };
      return (0, FV.jsxs)("div", {
        ref: fN,
        tabIndex: -1,
        className: rO()("Baf2IslandForm", nN),
        ...YF(rN),
        children: [(0, FV.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: eN
        }), (0, FV.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, FV.jsx)(ON, {
            disabled: !uN,
            onClick: () => {
              uN && HN(KN())
            },
            children: VN
          }), (0, FV.jsx)(uu.f, {
            onClick: rN,
            children: FN(`${qf}islandsCancel`)
          })]
        })]
      })
    }

    function Kr(NN) {
      return "hidden" !== NN
    }

    function Hr(NN) {
      var nN, eN;
      let {
        card: ON,
        keepOwn: VN,
        blocked: uN,
        maxIslands: KN,
        serverNowMs: HN,
        nowMs: FN,
        actions: fN,
        full: rN,
        waits: dN,
        answered: LN,
        mode: BN,
        setMode: jN,
        pending: TN,
        onSent: hN,
        switchTo: RN,
        leave: XN,
        coopOn: YN,
        openSocial: gN,
        t: JN
      } = NN;
      const iN = Ru(),
        wN = ON.baf2IslandActive,
        ZN = wN ? null : function(NN, nN) {
          if (NN <= 0) return null;
          const eN = nN - NN;
          if (eN < eV) return [`${EH}islandsPlayedJustNow`];
          if (eN < mH) return [`${EH}islandsPlayedMinutes`, {
            minutes: String(Math.floor(eN / eV))
          }];
          if (eN < WH) return [`${EH}islandsPlayedHours`, {
            hours: String(Math.floor(eN / mH))
          }];
          const tN = Math.floor(eN / WH);
          return 1 === tN ? [`${EH}islandsPlayedDay`] : [`${EH}islandsPlayedDays`, {
            days: String(tN)
          }]
        }(ON.baf2IslandLastPlayedMs, HN),
        bN = void 0 === (GN = ON.baf2IslandItems) ? null : 0 === GN ? [`${EH}islandsItemsNone`] : 1 === GN ? [`${EH}islandsItemsOne`] : [`${EH}islandsItems`, {
          count: String(GN)
        }];
      var GN;
      const sN = function(NN) {
          return NN ? 1 === NN ? [`${EH}islandsWaitingOne`] : [`${EH}islandsWaiting`, {
            count: String(NN)
          }] : null
        }(ON.baf2IslandWaiting),
        cN = ON.baf2IslandUnreadable,
        oN = ON.baf2IslandCoop,
        yN = BF(ON, fN, VN, rN, YN, uN),
        CN = (0, tN.useRef)(null);
      JF(null !== BN, CN);
      const MN = () => {
          var NN;
          jN(null), null === (NN = CN.current) || void 0 === NN || NN.focus()
        },
        DN = (NN, nN) => {
          MN(), null !== NN && hN(NN, nN)
        },
        pN = (NN, nN) => JN(`${qf}${NN}`, {
          time: KV(JN, nN)
        });
      return (0, FV.jsxs)("li", {
        ref: CN,
        tabIndex: -1,
        className: rO()("Baf2IslandCard", {
          Active: wN,
          Pending: TN,
          Shared: void 0 !== oN
        }),
        children: [(0, FV.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, FV.jsx)("strong", {
            className: "Baf2IslandName",
            children: ON.baf2IslandName
          }), wN && (0, FV.jsx)("span", {
            className: "Baf2IslandBadge",
            children: JN(`${qf}islandsOnThis`)
          }), oN && (0, FV.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: JN(`${qf}islandsShared`)
          })]
        }), "member" === (null === oN || void 0 === oN ? void 0 : oN.baf2CoopRole) && (0, FV.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: fF(JN, `${qf}islandsSharedBy`, {
            owner: oN.baf2CoopOwner
          })
        }), void 0 !== cN && (0, FV.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: JN("newer" === cN ? `${qf}islandsUnreadable` : `${qf}islandsDamaged`)
        }), "corrupt" === cN && rN && (0, FV.jsx)("p", {
          className: "Baf2IslandStats",
          children: JN(`${qf}islandsDamagedFull`)
        }), void 0 === cN && (0, FV.jsxs)(FV.Fragment, {
          children: [(0, FV.jsx)(GF, {
            tier: ON.baf2IslandTier,
            t: JN
          }), (0, FV.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, FV.jsx)("span", {
              children: 1 === ON.baf2IslandQuestsDone ? JN(`${qf}islandsQuestsDoneOne`) : JN(`${qf}islandsQuestsDone`, {
                count: String(ON.baf2IslandQuestsDone)
              })
            }), (0, FV.jsx)("span", {
              children: 1 === ON.baf2IslandMachines ? JN(`${qf}islandsMachinesOne`) : JN(`${qf}islandsMachines`, {
                count: String(ON.baf2IslandMachines)
              })
            }), bN && (0, FV.jsx)("span", {
              children: JN(bN[0], bN[1])
            }), sN && (0, FV.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: JN(sN[0], sN[1])
            }), ZN && (0, FV.jsx)("span", {
              children: JN(ZN[0], ZN[1])
            })]
          })]
        }), oN && void 0 === oN.baf2CoopState && "people" !== BN && (0, FV.jsx)(er, {
          members: oN.baf2CoopMembers,
          t: JN
        }), null === BN && (0, FV.jsx)(tr, {
          card: ON,
          answered: LN,
          nowMs: FN,
          t: JN
        }), yN.note && (0, FV.jsx)(sF, {
          note: yN.note,
          className: rO()({
            Unreachable: void 0 !== (null === oN || void 0 === oN ? void 0 : oN.baf2CoopState)
          }),
          t: JN
        }), "rename" === BN && (0, FV.jsx)(Nr, {
          card: ON,
          canRename: "enabled" === yN.rename,
          done: DN,
          t: JN
        }), "delete" === BN && (0, FV.jsx)(nr, {
          card: ON,
          canDelete: "enabled" === yN.delete,
          done: NN => {
            DN(NN, oN ? "delete" : void 0)
          },
          t: JN
        }), "people" === BN && (0, FV.jsx)(Or, {
          card: ON,
          view: yN,
          blocked: uN,
          maxIslands: KN,
          answered: LN,
          nowMs: FN,
          done: MN,
          openSocial: gN,
          t: JN
        }), "leave" === BN && (0, FV.jsx)(ur, {
          className: "Leave",
          text: fF(JN, `${qf}islandsLeaveConfirm`, {
            island: ON.baf2IslandName,
            owner: null !== (nN = null === (eN = ON.baf2IslandCoop) || void 0 === eN ? void 0 : eN.baf2CoopOwner) && void 0 !== nN ? nN : ""
          }),
          ConfirmButton: uu.T,
          confirmLabel: JN(`${qf}islandsLeaveYes`),
          canConfirm: "enabled" === yN.leave,
          send: () => Af(iN, ON),
          done: NN => {
            DN(NN, "leave"), null !== NN && wN && XN()
          },
          t: JN
        }), "unshare" === BN && (0, FV.jsx)(ur, {
          className: "Unshare",
          text: fF(JN, `${qf}islandsStopSharingConfirm`, {
            island: ON.baf2IslandName
          }),
          ConfirmButton: uu.t,
          confirmLabel: JN(`${qf}islandsStopSharing`),
          canConfirm: "enabled" === yN.unshare,
          send: () => iN.sendIslandEdit(en, {
            baf2CoopAction: "unshare",
            baf2IslandId: ON.baf2IslandId
          }),
          done: NN => {
            DN(NN), null !== NN && XN()
          },
          t: JN
        }), null === BN && !TN && (0, FV.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": ON.baf2IslandName,
          children: [Kr(yN.switch) && (0, FV.jsx)(uu.t, {
            disabled: "enabled" !== yN.switch,
            onClick: RN,
            children: "tryAgain" === yN.switchLabel ? JN(`${qf}islandsTryAgain`) : dN.switch > 0 ? pN("islandsSwitchIn", dN.switch) : JN(`${qf}islandsSwitch`)
          }), Kr(yN.rename) && (0, FV.jsx)(uu.f, {
            disabled: "enabled" !== yN.rename,
            onClick: () => {
              jN("rename")
            },
            children: JN(`${qf}islandsRename`)
          }), Kr(yN.people) && (0, FV.jsx)(uu.f, {
            disabled: "enabled" !== yN.people,
            onClick: () => {
              jN("people")
            },
            children: JN("players" === yN.peopleLabel ? `${qf}islandsPlayersButton` : `${qf}islandsInviteButton`)
          }), Kr(yN.unshare) && (0, FV.jsx)(uu.f, {
            disabled: "enabled" !== yN.unshare,
            onClick: () => {
              jN("unshare")
            },
            children: JN(`${qf}islandsStopSharing`)
          }), Kr(yN.dismiss) && (0, FV.jsx)(uu.f, {
            disabled: "enabled" !== yN.dismiss,
            onClick: () => {
              hN(Af(iN, ON), "dismiss"), wN && XN()
            },
            children: JN(`${qf}islandsDismiss`)
          }), Kr(yN.leave) && (0, FV.jsx)(uu.W, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== yN.leave,
            onClick: () => {
              jN("leave")
            },
            children: wN && dN.switch > 0 ? pN("islandsLeaveIn", dN.switch) : JN(`${qf}islandsLeave`)
          }), Kr(yN.delete) && (0, FV.jsx)(uu.W, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== yN.delete,
            onClick: () => {
              jN("delete")
            },
            children: dN.change > 0 && yN.deleteWaits ? pN("islandsDeleteIn", dN.change) : JN(`${qf}islandsDelete`)
          })]
        })]
      })
    }
    const Fr = "buildAFactory2Game:";

    function fr(NN) {
      let {
        invite: nN,
        actions: eN,
        full: ON,
        maxIslands: VN,
        waitSeconds: uN,
        focus: KN,
        focused: HN,
        join: FN,
        decline: fN,
        t: rN
      } = NN;
      const [dN, LN] = (0, tN.useState)(!1), BN = (0, tN.useRef)(null);
      JF(dN, BN), (0, tN.useEffect)((() => {
        var NN;
        KN && (LN(!0), null === (NN = BN.current) || void 0 === NN || NN.focus(), HN())
      }), [KN, HN]);
      const jN = function(NN, nN, eN, tN, ON) {
          return eN ? {
            join: !1,
            note: {
              key: `${EH}islandsJoinTooMany`,
              params: {
                max: String(tN)
              }
            }
          } : NN.baf2InvitePlayers >= ON ? {
            join: !1,
            note: {
              key: `${EH}islandsJoinFull`
            }
          } : {
            join: nN.switch,
            note: null
          }
        }(nN, eN, ON, VN, 10),
        TN = nN.baf2InviteIsland,
        hN = nN.baf2InvitePlayers,
        RN = () => {
          var NN;
          LN(!1), null === (NN = BN.current) || void 0 === NN || NN.focus()
        },
        XN = uN > 0 && null === jN.note ? rN(`${Fr}islandsJoinIn`, {
          time: KV(rN, uN)
        }) : rN(`${Fr}islandsJoin`);
      return (0, FV.jsxs)("li", {
        ref: BN,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...dN ? YF(RN) : {},
        children: [(0, FV.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, FV.jsx)("strong", {
            className: "Baf2IslandName",
            children: TN
          })
        }), (0, FV.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: fF(rN, `${Fr}islandsInvitedBy`, {
            owner: nN.baf2InviteOwner
          })
        }), (0, FV.jsx)(GF, {
          tier: nN.baf2InviteTier,
          t: rN
        }), (0, FV.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, FV.jsx)("span", {
            children: 1 === hN ? rN(`${Fr}islandsPlayersCountOne`) : rN(`${Fr}islandsPlayersCount`, {
              count: String(hN)
            })
          })
        }), jN.note && (0, FV.jsx)(sF, {
          note: jN.note,
          t: rN
        }), dN && (0, FV.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: fF(rN, `${Fr}islandsJoinConfirm`, {
            island: TN
          })
        }), !dN && (0, FV.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": TN,
          children: [(0, FV.jsx)(uu.t, {
            disabled: !jN.join,
            onClick: () => {
              var NN;
              LN(!0), null === (NN = BN.current) || void 0 === NN || NN.focus()
            },
            children: XN
          }), (0, FV.jsx)(uu.f, {
            onClick: fN,
            children: rN(`${Fr}islandsDecline`)
          })]
        }), dN && (0, FV.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, FV.jsx)(uu.t, {
            disabled: !jN.join,
            onClick: FN,
            children: rN(`${Fr}islandsJoinYes`)
          }), (0, FV.jsx)(uu.f, {
            onClick: RN,
            children: rN(`${Fr}islandsCancel`)
          })]
        })]
      })
    }

    function rr(NN) {
      let {
        invites: nN,
        actions: eN,
        full: tN,
        maxIslands: ON,
        waitSeconds: VN,
        focus: uN,
        focused: KN,
        leave: HN,
        declined: FN,
        t: fN
      } = NN;
      const rN = Ru();
      return (0, FV.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, FV.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: fN(`${Fr}islandsInvitesTitle`)
        }), (0, FV.jsx)("ul", {
          className: "Baf2IslandCards",
          children: nN.map((NN => {
            const nN = NN.baf2InviteId;
            return (0, FV.jsx)(fr, {
              invite: NN,
              actions: eN,
              full: tN,
              maxIslands: ON,
              waitSeconds: VN,
              focus: uN === nN,
              focused: KN,
              join: () => {
                rN.send(en, {
                  baf2CoopAction: "accept",
                  baf2InviteId: nN
                }), HN()
              },
              decline: () => {
                rN.send(en, {
                  baf2CoopAction: "decline",
                  baf2InviteId: nN
                }), FN(nN)
              },
              t: fN
            }, nN)
          }))
        })]
      })
    }
    const dr = "buildAFactory2Game:";

    function Lr(NN) {
      let {
        cards: nN,
        activeName: eN,
        canStart: ON,
        waitSeconds: VN,
        leave: uN,
        t: KN
      } = NN;
      const HN = Ru(),
        [FN, fN] = (0, tN.useState)(!1),
        [rN, dN] = (0, tN.useState)(""),
        LN = (0, tN.useRef)(null);
      JF(FN, LN), (0, tN.useEffect)((() => {
        var NN;
        FN && (null === (NN = LN.current) || void 0 === NN || NN.focus())
      }), [FN]);
      const BN = NF(nN),
        jN = qH(rN),
        TN = AH(jN),
        hN = () => {
          ON && !TN && (HN.send(nn, {
            baf2IslandsAction: "new",
            baf2IslandName: jN === BN ? "" : jN
          }), uN())
        },
        RN = () => {
          var NN;
          fN(!1), null === (NN = LN.current) || void 0 === NN || NN.focus()
        };
      return (0, FV.jsxs)("li", {
        ref: LN,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...FN ? YF(RN) : {},
        children: [(0, FV.jsx)("strong", {
          className: "Baf2IslandName",
          children: KN(`${dr}islandsNewTitle`)
        }), !FN && (0, FV.jsx)("p", {
          className: "Baf2IslandStats",
          children: KN(`${dr}islandsNewNote`)
        }), FN && (0, FV.jsxs)(FV.Fragment, {
          children: [(0, FV.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: fF(KN, `${dr}islandsNewConfirm`, {
              name: eN
            })
          }), (0, FV.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [KN(`${dr}islandsNewNameLabel`), (0, FV.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: rN,
              placeholder: BN,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: gF,
              onChange: NN => {
                dN(NN.target.value)
              },
              ...XF(hN, RN)
            })]
          }), TN && (0, FV.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: KN(`${dr}islandsNameReserved`)
          })]
        }), (0, FV.jsxs)("div", {
          className: rO()("Baf2IslandButtons", {
            Stacked: FN
          }),
          children: [(0, FV.jsx)(uu.t, {
            disabled: !ON || FN && TN,
            onClick: () => {
              if (!FN) return dN(BN), void fN(!0);
              hN()
            },
            children: VN > 0 ? KN(`${dr}islandsNewIn`, {
              time: KV(KN, VN)
            }) : KN(FN ? `${dr}islandsNewConfirmButton` : `${dr}islandsNew`)
          }), FN && (0, FV.jsx)(uu.f, {
            onClick: RN,
            children: KN(`${dr}islandsCancel`)
          })]
        })]
      })
    }

    function Br(NN) {
      var nN, eN;
      let {
        message: ON,
        arrivedAtMs: VN,
        close: uN,
        leave: KN,
        openSocial: HN
      } = NN;
      const FN = Ru(),
        {
          t: fN
        } = (0, jO.D)(),
        rN = bF(1e3),
        [dN, LN] = (0, tN.useState)(null),
        [BN, jN] = (0, tN.useState)(new Map),
        [TN, hN] = (0, tN.useState)(new Set),
        RN = ON.baf2IslandCards,
        XN = function(NN, nN, eN, tN) {
          return (null !== NN && void 0 !== NN ? NN : []).filter((NN => nN + NN.baf2InviteLeftMs > eN && !tN.has(NN.baf2InviteId)))
        }(ON.baf2IslandsInvites, VN, rN, TN),
        YN = XN.map((NN => NN.baf2InviteId)).join(" "),
        gN = (0, tN.useRef)(null),
        JN = iF(gN);
      wF(), (0, tN.useEffect)((() => {
        var NN, nN;
        null !== (NN = gN.current) && void 0 !== NN && NN.contains(document.activeElement) || (null === (nN = gN.current) || void 0 === nN || nN.focus())
      }), [ON, YN]), (0, tN.useEffect)((() => {
        jN((NN => function(NN, nN, eN, tN) {
          const ON = new Map;
          for (const VN of nN) {
            const nN = NN.get(VN.baf2IslandId);
            nN && (void 0 !== nN.untilGone || tN < nN.answer) && KF(nN, VN, eN) && ON.set(VN.baf2IslandId, nN)
          }
          return ON.size === NN.size ? NN : ON
        }(NN, ON.baf2IslandCards, Date.now(), ON.baf2IslandsAnswered)))
      }), [ON]);
      const iN = zH(VN, ON.baf2IslandsWaitMs, rN),
        wN = ON.baf2IslandsBlocked,
        ZN = OF(wN, iN),
        bN = function(NN, nN) {
          const eN = OF(NN, 0);
          return {
            switch: eN.switch ? nN : 0,
            change: eN.change ? nN : 0
          }
        }(wN, iN),
        GN = RN.length >= ON.baf2IslandsMax,
        sN = RN.length > 0,
        cN = function(NN, nN, eN) {
          return NN + Math.max(0, eN - nN)
        }(ON.baf2IslandsNowMs, VN, rN),
        oN = null !== (nN = null === (eN = RN.find((NN => NN.baf2IslandActive))) || void 0 === eN ? void 0 : eN.baf2IslandName) && void 0 !== nN ? nN : "",
        yN = function(NN) {
          const nN = NN.filter(LF).length;
          return nN <= 1 && nN < NN.length
        }(RN),
        CN = !0 === ON.baf2IslandsCoop,
        MN = function(NN, nN) {
          const eN = NN.find((NN => NN.baf2IslandActive)),
            tN = null === eN || void 0 === eN ? void 0 : eN.baf2IslandCoop;
          return eN && "member" === (null === tN || void 0 === tN ? void 0 : tN.baf2CoopRole) ? {
            key: `${EH}islandsKeepOwnMember`,
            names: {
              owner: tN.baf2CoopOwner,
              island: eN.baf2IslandName
            }
          } : {
            key: nN ? `${EH}islandsKeepOwn` : `${EH}islandsKeepOwnSolo`
          }
        }(RN, CN),
        [DN, pN] = (0, tN.useState)(null);
      (0, tN.useEffect)((() => {
        void 0 !== ON.baf2IslandsFocusInvite && pN(ON.baf2IslandsFocusInvite)
      }), [ON]);
      const vN = (0, tN.useCallback)((() => {
          pN(null)
        }), []),
        IN = dN ? RN.find((NN => NN.baf2IslandId === dN.id)) : void 0,
        SN = dN && IN && "hidden" !== BF(IN, ZN, yN, GN, CN, wN)[dN.mode] ? dN : null;
      return (0, FV.jsx)(Vu.c, {
        close: uN,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, FV.jsxs)("section", {
          ref: gN,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: JN ? {
            marginTop: `${JN.marginTop}px`,
            maxHeight: `${JN.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              children: [(0, FV.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: fN(`${dr}islandsTitle`)
              }), sN && (0, FV.jsx)("p", {
                children: fN(`${dr}islandsSubtitle`, {
                  count: String(RN.length),
                  max: String(ON.baf2IslandsMax)
                })
              })]
            }), (0, FV.jsx)(uu.i, {
              ariaLabel: fN(`${dr}islandsClose`),
              onClick: uN
            })]
          }), (0, FV.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== wN && (0, FV.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: fF(fN, nF(wN, eF(RN)), {
                island: oN
              })
            }), sN && XN.length > 0 && (0, FV.jsx)(rr, {
              invites: XN,
              actions: ZN,
              full: GN,
              maxIslands: ON.baf2IslandsMax,
              waitSeconds: bN.switch,
              focus: DN,
              focused: vN,
              leave: KN,
              declined: NN => {
                hN((nN => new Set(nN).add(NN)))
              },
              t: fN
            }), sN && (0, FV.jsxs)(FV.Fragment, {
              children: [GN && (0, FV.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: fN(`${dr}islandsFull`, {
                  max: String(ON.baf2IslandsMax)
                })
              }), (0, FV.jsx)("p", {
                className: "Baf2IslandsNote",
                children: fF(fN, MN.key, MN.names)
              }), (0, FV.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [RN.map((NN => {
                  const nN = NN.baf2IslandId;
                  return (0, FV.jsx)(Hr, {
                    card: NN,
                    keepOwn: yN,
                    coopOn: CN,
                    openSocial: HN,
                    blocked: wN,
                    maxIslands: ON.baf2IslandsMax,
                    serverNowMs: cN,
                    nowMs: rN,
                    actions: ZN,
                    full: GN,
                    waits: bN,
                    answered: ON.baf2IslandsAnswered,
                    mode: (null === SN || void 0 === SN ? void 0 : SN.id) === nN ? SN.mode : null,
                    setMode: NN => {
                      LN(null === NN ? null : {
                        id: nN,
                        mode: NN
                      })
                    },
                    pending: KF(BN.get(nN), NN, rN),
                    onSent: (eN, tN) => {
                      jN((ON => {
                        const VN = {
                          atMs: Date.now(),
                          from: NN.baf2IslandName,
                          answer: eN
                        };
                        return new Map(ON).set(nN, tN ? {
                          ...VN,
                          untilGone: tN
                        } : VN)
                      }))
                    },
                    leave: KN,
                    switchTo: () => {
                      FN.send(nn, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: nN
                      }), KN()
                    },
                    t: fN
                  }, nN)
                })), !GN && (0, FV.jsx)(Lr, {
                  cards: RN,
                  activeName: oN,
                  canStart: ZN.change,
                  waitSeconds: bN.change,
                  leave: KN,
                  t: fN
                })]
              })]
            })]
          })]
        })
      })
    }
    var jr = eN(4695);
    const Tr = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        xn: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      hr = Object.keys(Tr),
      Rr = new Set([...Object.keys(kn), ...[...wn.Press.recipes, ...wn["Wire Mill"].recipes].map((NN => NN.output))]),
      Xr = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Yr = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      gr = / Bar$|Alloy$/,
      Jr = /Porkchop|Beef|Mutton|Venison|Steak/,
      ir = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const wr = (0, tN.memo)((function(NN) {
      let {
        item: nN,
        name: eN,
        amount: tN,
        selected: ON,
        small: VN,
        onPick: uN
      } = NN;
      return (0, FV.jsxs)("button", {
        type: "button",
        className: rO()("Baf2TermTile", {
          On: ON,
          Small: VN
        }),
        "aria-label": `${eN}: ${tN}`,
        "aria-pressed": ON,
        onClick: () => {
          uN(nN)
        },
        children: [(0, FV.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, FV.jsx)(hO.e, {
            itemName: nN,
            amount: 0
          })
        }), (0, FV.jsx)("span", {
          className: "Baf2TermCount",
          children: VV(tN, 1e4)
        }), !VN && (0, FV.jsx)("span", {
          className: "Baf2TermName",
          children: eN
        })]
      })
    }));

    function Zr(NN) {
      let {
        store: nN,
        close: eN,
        send: ON
      } = NN;
      const {
        t: VN
      } = (0, jO.D)(), {
        isTouchScreen: uN
      } = (0, HO.s)(["isTouchScreen"]);
      ! function(NN) {
        const [nN, eN] = (0, tN.useState)(NN.version);
        (0, tN.useEffect)((() => (eN(NN.version), NN.subscribe((() => {
          eN(NN.version)
        })))), [NN])
      }(nN);
      const [KN, HN] = (0, tN.useState)("all"), [FN, fN] = (0, tN.useState)(!1), [rN, dN] = (0, tN.useState)(""), [LN, BN] = (0, tN.useState)(""), [jN, TN] = (0, tN.useState)(null), [hN, RN] = (0, tN.useState)(!1), [XN, YN, gN] = function() {
        const NN = (0, tN.useRef)(null),
          [nN, eN] = (0, tN.useState)(!1),
          ON = () => {
            const nN = NN.current;
            eN(null !== nN && nN.scrollLeft + nN.clientWidth < nN.scrollWidth - 1)
          };
        return (0, tN.useEffect)(ON), (0, tN.useEffect)((() => {
          const nN = NN.current;
          if (!nN) return;
          const eN = new ResizeObserver(ON);
          return eN.observe(nN), () => {
            eN.disconnect()
          }
        }), []), [NN, nN, ON]
      }(), JN = (0, tN.useMemo)((() => new Map), [VN]), iN = NN => {
        let nN = JN.get(NN);
        return void 0 === nN && (nN = function(NN, nN) {
          const eN = /^(.+) \((.+)\)$/.exec(NN);
          return eN ? nN(eN[2], eN[1]) : NN
        }((0, lO.e)(VN, NN), ((NN, nN) => VN("buildAFactory2Game:terminalTileKind", {
          kind: NN,
          base: nN
        }))), JN.set(NN, nN)), nN
      }, wN = nN.isReadOnly(), ZN = hN && !wN, bN = nN.recent(), GN = nN.items(), sN = LN.trim().toLowerCase(), cN = ZN ? nN.heldItems(jN) : ("recent" === KN ? bN : GN).filter((NN => {
        const nN = iN(NN);
        return ("all" === KN || "recent" === KN || function(NN) {
          return qO(NN) ? "farm" : Xr.test(NN) ? "nuclear" : gr.test(NN) ? "bars" : Jr.test(NN) ? "farm" : Yr.test(NN) ? "xn" : Rr.has(NN) ? "parts" : ir.test(NN) ? "farm" : "other"
        }(NN) === KN) && ("" === sN || nN.toLowerCase().includes(sN)) && ("" === rN || nN.toUpperCase().startsWith(rN))
      })), oN = new Set(GN.map((NN => iN(NN).charAt(0).toUpperCase()))), yN = NN => ZN ? nN.heldAmount(NN) : nN.amount(NN), CN = !ZN && "recent" !== KN && bN.length > 0, MN = function(NN, nN) {
        return null !== NN && nN.includes(NN) ? NN : null
      }(jN, CN ? [...cN, ...bN] : cN), DN = null === MN ? 0 : nN.amount(MN), pN = null === MN ? 0 : yN(MN), vN = (0, tN.useCallback)((NN => {
        TN((nN => nN === NN ? null : NN))
      }), []), IN = NN => pN > 0 || ZN && null === MN && "fill" === NN && cN.length > 0, SN = ZN ? [
        ["one", VN("buildAFactory2Game:terminalStoreOne")],
        ["stack", VN("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", VN(null === MN ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", VN("buildAFactory2Game:terminalTakeOne")],
        ["stack", VN("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", VN("buildAFactory2Game:terminalFill")]
      ], kN = ZN ? VN("buildAFactory2Game:terminalStoreEmpty") : "" !== rN ? VN("buildAFactory2Game:terminalEmptyLetter", {
        letter: rN
      }) : "" !== sN ? VN("buildAFactory2Game:terminalEmptySearch", {
        query: LN
      }) : VN("buildAFactory2Game:terminalEmpty");
      return (0, FV.jsx)(Vu.c, {
        close: eN,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, FV.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              children: [(0, FV.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: VN(nN.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, FV.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, FV.jsx)("span", {
                  className: rO()({
                    Off: ZN
                  }),
                  children: VN("buildAFactory2Game:terminalSubtitle", {
                    count: String(nN.siloCount())
                  })
                }), !wN && (0, FV.jsx)("span", {
                  className: rO()({
                    Off: !ZN
                  }),
                  children: VN("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !wN && (0, FV.jsx)(jr.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: VN("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: VN("buildAFactory2Game:terminalModeStore")
              }],
              value: ZN ? "store" : "take",
              onChange: NN => {
                RN("store" === NN), TN(null)
              },
              ariaLabel: VN("buildAFactory2Game:terminalModes")
            }), (0, FV.jsx)(uu.i, {
              onClick: eN
            })]
          }), (0, FV.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, FV.jsxs)("div", {
              className: rO()("Baf2TermTools", {
                Hidden: ZN
              }),
              children: [(0, FV.jsx)("div", {
                ref: XN,
                className: rO()("Baf2TermChips", {
                  MoreRight: YN
                }),
                onScroll: gN,
                children: FN ? (0, FV.jsxs)(FV.Fragment, {
                  children: [(0, FV.jsx)("button", {
                    type: "button",
                    "aria-label": VN("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      fN(!1), dN("")
                    },
                    children: "\u2190"
                  }), [...oN].sort().map((NN => (0, FV.jsx)("button", {
                    type: "button",
                    className: rO()({
                      On: rN === NN
                    }),
                    onClick: () => {
                      dN(rN === NN ? "" : NN)
                    },
                    children: NN
                  }, NN)))]
                }) : (0, FV.jsxs)(FV.Fragment, {
                  children: [(0, FV.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      fN(!0)
                    },
                    children: VN("buildAFactory2Game:terminalLetters")
                  }), hr.map((NN => (0, FV.jsx)("button", {
                    type: "button",
                    className: rO()({
                      On: KN === NN
                    }),
                    onClick: () => {
                      HN(NN)
                    },
                    children: VN(Tr[NN])
                  }, NN)))]
                })
              }), !uN && (0, FV.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: LN,
                placeholder: VN("buildAFactory2Game:terminalSearch"),
                "aria-label": VN("buildAFactory2Game:terminalSearch"),
                onChange: NN => {
                  BN(NN.target.value)
                },
                onKeyDown: NN => {
                  NN.stopPropagation()
                }
              }), (0, FV.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": VN("buildAFactory2Game:terminalResort"),
                title: VN("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  nN.resort()
                },
                children: "\u21c5"
              })]
            }), CN && (0, FV.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, FV.jsx)("span", {
                children: VN(Tr.recent)
              }), bN.map((NN => (0, FV.jsx)(wr, {
                item: NN,
                name: iN(NN),
                amount: nN.amount(NN),
                selected: MN === NN,
                small: !0,
                onPick: vN
              }, NN)))]
            }), (0, FV.jsx)("div", {
              className: "Baf2TermTiles",
              children: cN.length > 0 ? cN.map((NN => (0, FV.jsx)(wr, {
                item: NN,
                name: iN(NN),
                amount: yN(NN),
                selected: MN === NN,
                onPick: vN
              }, NN))) : (0, FV.jsx)("p", {
                className: "Baf2TermEmpty",
                children: kN
              })
            }), (0, FV.jsxs)("div", {
              className: rO()("Baf2TermActions", {
                Hidden: ZN && 0 === cN.length
              }),
              children: [(0, FV.jsx)("span", {
                className: "Baf2TermPicked",
                children: wN ? (0, FV.jsxs)(FV.Fragment, {
                  children: [null !== MN && DN > 0 ? iN(MN) : VN("buildAFactory2Game:terminalVisiting"), (0, FV.jsx)("small", {
                    children: VN("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== MN ? (0, FV.jsxs)(FV.Fragment, {
                  children: [iN(MN), (0, FV.jsx)("small", {
                    children: VN("buildAFactory2Game:terminalStored", {
                      amount: DN.toLocaleString()
                    })
                  })]
                }) : VN(ZN ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !wN && SN.map((NN => {
                let [eN, tN] = NN;
                const VN = "fill" === eN ? uu.m : uu.f;
                return (0, FV.jsx)(VN, {
                  className: "Baf2TermTake",
                  disabled: !IN(eN),
                  onClick: () => {
                    (NN => {
                      IN(NN) && ON(null === MN ? nN.putAll() : ZN ? nN.put(NN, MN) : nN.take(NN, MN))
                    })(eN)
                  },
                  children: tN
                }, eN)
              }))]
            })]
          })]
        })
      })
    }

    function br(NN) {
      let {
        kind: nN,
        icon: eN,
        label: tN,
        number: ON,
        preview: VN,
        note: uN,
        tone: KN = null,
        share: HN,
        onExplain: FN
      } = NN;
      return (0, FV.jsxs)("button", {
        type: "button",
        className: rO()("NxLane", nN, {
          Warn: "warn" === KN,
          Danger: "danger" === KN
        }),
        onClick: FN,
        children: [(0, FV.jsxs)("span", {
          className: "NxLaneHead",
          children: [eN, (0, FV.jsx)("span", {
            className: "NxLaneLabel",
            children: tN
          })]
        }), (0, FV.jsxs)("span", {
          className: "NxLaneNum",
          children: [ON, VN && (0, FV.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", VN]
          })]
        }), (0, FV.jsx)("span", {
          className: "NxLaneNote",
          children: uN
        }), void 0 !== HN && (0, FV.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, HN)) + "%"
          }
        })]
      })
    }

    function Gr(NN) {
      let {
        kind: nN,
        step: eN,
        short: tN,
        planned: ON
      } = NN;
      return (0, FV.jsx)("i", {
        className: rO()("NxPipe", nN, `Step${eN}`, {
          Short: tN,
          Planned: ON
        }),
        "aria-hidden": "true"
      })
    }

    function sr(NN) {
      let {
        max: nN,
        bands: eN,
        ticks: tN,
        now: ON,
        settle: VN,
        settleTone: uN,
        onExplain: KN
      } = NN;
      const HN = NN => Math.max(0, Math.min(nN, NN)) / nN * 100 + "%";
      let FN = 0;
      return (0, FV.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: KN,
        children: [(0, FV.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [eN.map((NN => {
            const nN = {
              bottom: HN(FN),
              height: `calc(${HN(NN.upTo)} - ${HN(FN)})`
            };
            return FN = NN.upTo, (0, FV.jsx)("i", {
              className: rO()("NxGaugeBand", NN.kind),
              style: nN
            }, NN.kind)
          })), null !== ON && (0, FV.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: HN(ON)
            }
          }), void 0 !== VN && null !== VN && (0, FV.jsx)("i", {
            className: rO()("NxGaugeSettle", {
              Bad: "bad" === uN
            }),
            style: {
              bottom: HN(VN)
            }
          })]
        }), (0, FV.jsx)("span", {
          className: "NxGaugeTicks",
          children: tN.map((NN => (0, FV.jsx)("small", {
            style: {
              bottom: HN(NN)
            },
            children: NN
          }, NN)))
        })]
      })
    }

    function cr(NN) {
      const [nN, eN] = (0, tN.useState)(null), [ON, VN] = (0, tN.useState)((() => {
        try {
          return null === window.localStorage.getItem(NN)
        } catch {
          return !1
        }
      })), uN = (0, tN.useRef)(null);
      (0, tN.useEffect)((() => () => {
        null !== uN.current && clearTimeout(uN.current)
      }), []);
      const KN = (0, tN.useCallback)((nN => {
          eN(nN), VN(!1);
          try {
            window.localStorage.setItem(NN, "1")
          } catch {}
          null !== uN.current && clearTimeout(uN.current), uN.current = setTimeout((() => {
            uN.current = null, eN(null)
          }), 5e3)
        }), [NN]),
        HN = (0, tN.useCallback)(((nN, eN) => {
          const tN = `${NN}:${nN}`;
          try {
            if (null !== window.localStorage.getItem(tN)) return;
            window.localStorage.setItem(tN, "1")
          } catch {
            return
          }
          KN(eN)
        }), [KN, NN]);
      return {
        explained: nN,
        hinting: ON,
        explain: KN,
        explainOnce: HN
      }
    }

    function or(NN) {
      let {
        text: nN,
        tone: eN,
        explained: tN
      } = NN;
      return (0, FV.jsxs)("p", {
        className: rO()("NxStatus", null === tN ? eN : "Explain"),
        "aria-live": "polite",
        children: [null !== tN && (0, FV.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== tN && void 0 !== tN ? tN : nN]
      })
    }
    const yr = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Cr(NN, nN) {
      const eN = Number(NN[nN]);
      return 1 === eN || 2 === eN || 3 === eN ? eN : 0
    }

    function Mr(NN) {
      return !!nH("reactor", NN.baf2RxNeed) || void 0 !== NN.baf2RxLayout && NN.baf2RxNeed.some((NN => {
        let [nN, eN] = NN;
        return eN > 0 && yr.includes(nN)
      }))
    }
    const Dr = "buildAFactory2Game:";

    function pr(NN) {
      let {
        status: nN,
        store: eN,
        busy: tN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)();
      return function(NN) {
        return 0 !== (NN.baf2RxFlags & pN) && (!NN.baf2RxFormed || void 0 !== NN.baf2RxLayout)
      }(nN) ? (0, FV.jsx)(uu.m, {
        disabled: !Mr(nN) || tN,
        onClick: () => {
          eN.tap("fill", (() => {
            eN.send("fill")
          }))
        },
        children: ON(void 0 !== nN.baf2RxLayout ? `${Dr}rxFillLayout` : `${Dr}rxFill`)
      }) : null
    }

    function vr(NN) {
      let {
        status: nN,
        store: eN,
        readOnly: ON,
        bare: VN = !1
      } = NN;
      const {
        t: uN
      } = (0, jO.D)(), KN = nN.baf2RxLayout, [HN, FN, fN] = nN.baf2RxDims, rN = (0, tN.useMemo)((() => {
        if (void 0 === KN) return 0;
        const NN = Uint8Array.from(KN, ((NN, nN) => Cr(KN, nN)));
        return yK([HN - 2, FN - 2, fN - 2], NN).max
      }), [KN, HN, FN, fN]);
      return void 0 === KN ? null : (0, FV.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!VN && (0, FV.jsx)("span", {
          className: "Baf2RxHint",
          children: uN(`${Dr}rxLayoutLine`, {
            amount: HH(rN)
          })
        }), !ON && (0, FV.jsx)(uu.f, {
          onClick: () => {
            eN.send("layout", 0)
          },
          children: uN(`${Dr}rxLayoutHide`)
        })]
      })
    }
    const Ir = "buildAFactory2Game:",
      Sr = {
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

    function kr(NN) {
      let {
        id: nN,
        title: eN,
        body: tN,
        bodyParams: ON,
        yes: VN,
        cancel: uN,
        confirm: KN
      } = NN;
      const {
        t: HN
      } = (0, jO.D)();
      return (0, FV.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": nN,
        children: [(0, FV.jsx)("h3", {
          id: nN,
          children: HN(eN)
        }), (0, FV.jsx)("p", {
          children: HN(tN, ON)
        }), (0, FV.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, FV.jsx)(uu.h, {
            onClick: uN,
            children: HN(`${Ir}rxCancel`)
          }), (0, FV.jsx)(uu.T, {
            onClick: KN,
            children: HN(VN)
          })]
        })]
      })
    }

    function Ur(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }

    function Qr(NN) {
      let {
        kind: nN,
        cap: eN,
        busy: ON = !1,
        whyNot: VN = null,
        apart: uN
      } = NN;
      const {
        t: KN
      } = (0, jO.D)(), [HN, FN] = (0, tN.useState)(!1), fN = null !== VN, rN = (0, tN.useRef)(null);
      if ((0, tN.useEffect)((() => {
          fN && FN(!1)
        }), [fN]), (0, tN.useLayoutEffect)((() => {
          var NN;
          const nN = null === (NN = rN.current) || void 0 === NN ? void 0 : NN.firstElementChild;
          fN ? null === nN || void 0 === nN || nN.setAttribute("aria-disabled", "true") : ON || null === nN || void 0 === nN || nN.removeAttribute("aria-disabled")
        })), !HN || fN) return (0, FV.jsx)("span", {
        ref: rN,
        className: "Baf2RxApartWrap",
        children: (0, FV.jsx)(uu.h, {
          disabled: ON,
          className: rO()({
            Baf2RxNotYet: fN
          }),
          onClick: () => {
            VN ? VN() : FN(!0)
          },
          children: KN(`${Ir}rxApart`)
        })
      });
      const dN = "battery" === nN,
        LN = void 0 === eN ? `${Ir}batApartConfirmBodyPlan` : `${Ir}batApartConfirmBody`;
      return (0, FV.jsx)(kr, {
        id: `baf2ApartTitle_${nN}`,
        title: dN ? `${Ir}batApartConfirmTitle` : `${Ir}rxApartConfirmTitle`,
        body: dN ? LN : `${Ir}rxApartConfirmBody`,
        bodyParams: void 0 === eN ? void 0 : {
          cap: eN
        },
        yes: `${Ir}rxApart`,
        cancel: () => {
          FN(!1)
        },
        confirm: () => {
          FN(!1), uN()
        }
      })
    }

    function lr(NN) {
      let {
        mood: nN,
        big: eN
      } = NN;
      const tN = Sr[nN],
        ON = [];
      return tN.rows.forEach(((NN, nN) => {
        for (let eN = 0; eN < NN.length; eN++) "." !== NN[eN] && ON.push((0, FV.jsx)("rect", {
          x: eN + 1,
          y: nN + 1,
          width: 1,
          height: 1,
          fill: "w" === NN[eN] ? "#8fd3ff" : tN.colour
        }, `${eN},${nN}`))
      })), (0, FV.jsxs)("svg", {
        className: rO()("Baf2RxFace", {
          Big: eN,
          Alarm: "alarm" === nN
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, FV.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, FV.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), ON]
      })
    }

    function xr(NN) {
      return OV(NN, "+").replace("+", "")
    }

    function ar(NN) {
      let {
        kind: nN,
        dims: eN,
        cap: tN,
        disabled: ON,
        compact: VN,
        resize: uN
      } = NN;
      const {
        t: KN
      } = (0, jO.D)(), {
        min: HN,
        max: FN
      } = ye(nN), fN = Math.min(tN, FN), rN = [`${Ir}rxWide`, `${Ir}rxTall`, `${Ir}rxDeep`], dN = {
        w: String(eN[0]),
        h: String(eN[1]),
        d: String(eN[2]),
        blocks: String(KH(nN, eN))
      };
      return (0, FV.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, FV.jsx)("div", {
          className: "Baf2RxSteppers",
          children: eN.map(((NN, nN) => {
            const VN = tN => {
                const ON = [eN[0], eN[1], eN[2]];
                ON[nN] = NN + tN, uN(ON)
              },
              dN = NN >= fN;
            return (0, FV.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, FV.jsx)("button", {
                type: "button",
                "aria-label": KN(`${Ir}rxSmaller`),
                disabled: ON || NN <= HN,
                onClick: () => {
                  VN(-1)
                },
                children: "\u2212"
              }), (0, FV.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [NN, (0, FV.jsx)("small", {
                  children: KN(rN[nN])
                })]
              }), (0, FV.jsx)("button", {
                type: "button",
                "aria-label": KN(`${Ir}rxBigger`),
                disabled: ON || dN,
                onClick: () => {
                  VN(1)
                },
                children: dN && tN < FN ? "\ud83d\udd12" : "+"
              })]
            }, rN[nN])
          }))
        }), !VN && (0, FV.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === nN ? KN(`${Ir}rxSizeLine`, {
            ...dN,
            water: String(uH(eN))
          }) : KN(`${Ir}batSizeLine`, dN)
        })]
      })
    }

    function Pr(NN) {
      let {
        on: nN,
        label: eN,
        disabled: tN,
        locked: ON,
        pending: VN,
        toggle: uN
      } = NN;
      return (0, FV.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": nN,
        disabled: tN,
        "aria-disabled": ON || void 0,
        className: rO()("Baf2RxSwitch", {
          On: nN,
          Locked: ON,
          Pending: VN
        }),
        onClick: uN,
        children: [(0, FV.jsx)("span", {
          className: "Baf2RxKnob"
        }), eN]
      })
    }
    const Er = "buildAFactory2Game:",
      mr = .95;

    function Wr(NN, nN) {
      return 0 !== (NN.baf2RxFlags & nN)
    }

    function zr(NN) {
      return "cryo" === NN ? Vn.j : Vn.m
    }

    function qr(NN) {
      var nN, eN, tN, ON, VN, uN, KN, HN, FN;
      return NN.baf2RxCryo ? {
        IL: "cryo",
        usePerS: null !== (ON = NN.baf2RxCryoUse) && void 0 !== ON ? ON : 0,
        needPerS: null !== (VN = NN.baf2RxCryoNeed) && void 0 !== VN ? VN : 0,
        inPerS: null !== (uN = NN.baf2RxCryoIn) && void 0 !== uN ? uN : 0,
        stored: null !== (KN = NN.baf2RxCryoStored) && void 0 !== KN ? KN : 0,
        makersShort: null !== (HN = NN.baf2RxMixersShort) && void 0 !== HN ? HN : 0,
        waterBeside: null !== (FN = NN.baf2RxWaterUse) && void 0 !== FN ? FN : 0,
        pct: NN.baf2RxWater
      } : {
        IL: "water",
        usePerS: null !== (nN = NN.baf2RxWaterUse) && void 0 !== nN ? nN : 0,
        needPerS: null !== (eN = NN.baf2RxWaterNeed) && void 0 !== eN ? eN : 0,
        inPerS: NN.baf2RxWaterIn,
        stored: NN.baf2RxWaterStored,
        makersShort: null !== (tN = NN.baf2RxCondensersShort) && void 0 !== tN ? tN : 0,
        waterBeside: 0,
        pct: NN.baf2RxWater
      }
    }

    function Ar(NN) {
      const nN = "running" === NN.baf2RxState || "idle" === NN.baf2RxState;
      return NN.baf2RxFormed && NN.baf2RxTarget !== NN.baf2RxThrottle && nN ? Nd(NN, NN.baf2RxTarget) : null
    }

    function Nd(NN, nN) {
      const [eN, tN, ON, , , , VN, , uN] = NN.baf2RxStats, KN = Wr(NN, MN), HN = qr(NN), FN = HN.pct / 100, {
        gen: fN,
        out: rN,
        load: dN
      } = function(NN, nN, eN, tN) {
        const ON = eN ? wK : 1,
          VN = Math.min(NN.fuelHeat * ON * Math.max(0, Math.min(1, nN)), NN.size * ON);
        return {
          gen: VN,
          out: VN,
          load: lK(VN, NN.cooling, tN)
        }
      }({
        fuelHeat: eN,
        cooling: tN,
        size: ON
      }, nN / 100, KN, FN), LN = aK(VN || oK(...NN.baf2RxDims)), BN = NN.baf2RxHeat, jN = Math.abs(dN - BN), TN = function(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Vn.m;
        const VN = eN ? wK : 1,
          uN = Math.min(NN.fuelHeat * VN * nN / 100, NN.size * VN),
          KN = uN,
          HN = NN.fuelHeat * VN,
          FN = NN.cooling * QK(tN.pct / 100),
          fN = HN > 0 && FN < NN.size * VN ? Math.floor(100 * FN / HN) : 100,
          rN = uN * ON - tN.inPerS;
        return {
          out: KN,
          hotAbove: fN >= 100 ? null : Math.max(0, fN),
          waterSecs: tN.pct >= 100 && rN > 1e-6 ? Math.max(0, tN.stored) / rN : null
        }
      }({
        fuelHeat: eN,
        cooling: tN,
        size: ON
      }, nN, KN, {
        pct: HN.pct,
        inPerS: HN.inPerS,
        stored: HN.stored
      }, zr(HN.IL));
      return {
        pct: nN,
        out: rN,
        coolPerS: fN * zr(HN.IL),
        pelletsPerMin: uN > 0 ? rN / uN * 60 : 0,
        settle: dN,
        settleS: jN > 2 ? LN * Math.log(jN / 2) : 0,
        overheatS: dN > 100 && BN < 100 ? LN * Math.log((dN - BN) / (dN - 100)) : null,
        hotAbove: TN.hotAbove,
        coolantSecs: TN.waterSecs
      }
    }

    function nd(NN) {
      return NN.baf2RxThrottle <= 0 && "running" !== NN.baf2RxState ? 0 : Nd(NN, NN.baf2RxTarget).pelletsPerMin / 60
    }

    function ed(NN, nN) {
      if (NN <= 0 || nN <= 0) return 0;
      const eN = NN / nN;
      return eN < .25 ? 1 : eN < .5 ? 2 : eN < .8 ? 3 : 4
    }

    function td(NN, nN) {
      const eN = {};
      for (const [tN, ON] of Object.entries(nN.params)) eN[tN] = "time" === tN ? KV(NN, ON) : "amount" === tN ? HH(ON) : String(Math.round(ON));
      return NN(nN.key, eN)
    }

    function Od(NN, nN) {
      return {
        key: `${Er}${NN}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: nN
      }
    }

    function Vd(NN) {
      var nN;
      const eN = Wr(NN, MN),
        tN = "running" === NN.baf2RxState,
        ON = WK(NN),
        VN = NN.baf2RxHeat;
      var uN;
      if (tN && VN > JK) return {
        key: null !== (uN = ON.fix) && void 0 !== uN ? uN : `${Er}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const KN = tN ? Nd(NN, NN.baf2RxTarget).coolantSecs : null,
        HN = "cryo" === qr(NN).IL;
      if (null !== KN && KN >= 1 && KN <= 30) return Od(HN ? "rxWarnCryo" : "rxWarnWater", "bad");
      const FN = sK(oK(...NN.baf2RxDims)).waste,
        fN = tN ? eH(NN, FN, nd(NN)).fullInS : null;
      if (null !== fN && fN <= 120 && NN.baf2RxWaste >= .5 * FN) return Od("rxWarnWaste", "warn");
      if (null !== KN && KN >= 1) return Od(HN ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: KN
      });
      const rN = "noWater" === NN.baf2RxState && VN > JK;
      if (NN.baf2RxDamage >= 1 && !rN) return Od("rxDamagedHeals", "warn", {
        pct: NN.baf2RxDamage
      });
      if (NN.baf2RxCryoCut) return Od("rxFix_cryoCut", "warn");
      const dN = qr(NN);
      if ("noWater" === NN.baf2RxState && "cryo" === dN.IL) return Od("noWater" === NN.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const LN = ON.fix === `${Er}rxFix_scramCool` || "idle" === NN.baf2RxState && NN.baf2RxTarget <= 0;
      if (LN && NN.baf2RxFuel <= 0) return Od("rxFix_noFuel", "warn");
      if (LN && NN.baf2RxWaterIn <= 0 && (null !== (nN = NN.baf2RxCryoIn) && void 0 !== nN ? nN : 0) <= 0) return Od("rxFix_noWater", "warn");
      const BN = ON.fix === `${Er}rxFix_scramCool` ? qK(NN) : null;
      if (null !== BN) return {
        key: BN.key,
        params: {
          amount: BN.amount
        },
        tone: "info"
      };
      if ("running" !== NN.baf2RxState && "idle" !== NN.baf2RxState && null !== ON.fix) return {
        key: ON.fix,
        params: {},
        tone: "scram" === NN.baf2RxState ? "info" : rN ? "bad" : "warn"
      };
      var jN;
      if ("idle" === NN.baf2RxState && NN.baf2RxTarget <= 0) return {
        key: null !== (jN = ON.fix) && void 0 !== jN ? jN : `${Er}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const TN = NN.baf2RxCryoStarved;
      if ("cryo" === dN.IL && TN && dN.needPerS > 0 && dN.usePerS < mr * dN.needPerS) return Od("noWater" === TN ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const hN = "cryo" === dN.IL,
        RN = dN.needPerS > 0 && dN.usePerS < mr * dN.needPerS;
      if (hN ? RN || dN.makersShort > 0 && dN.pct < 100 : dN.pct < 100) {
        const nN = hN && RN ? Math.floor(100 * dN.usePerS / dN.needPerS) : Math.min(100, dN.pct);
        if (dN.makersShort > 0) {
          return Od(`${hN?"rxCryoShortLine":"rxWaterShortLine"}${1===dN.makersShort?"One":""}${!hN&&NN.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: nN,
            count: dN.makersShort
          })
        }
        return Od(hN ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: nN
        })
      }
      const XN = function(NN) {
        const [nN, eN, tN] = NN.baf2RxStats, ON = qr(NN), VN = xK({
          fuelHeat: nN,
          cooling: eN,
          size: tN
        }, "cryo" === ON.IL ? Vn.d : 1, !0);
        return Math.max(0, VN * zr(ON.IL) - ON.inPerS)
      }(NN);
      if (eN && XN > 0) return Od("cryo" === dN.IL ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(XN)
      });
      if (VN >= kK) return Od("rxHotLine", "warn");
      const YN = Nd(NN, NN.baf2RxTarget);
      var gN;
      if (null !== YN.overheatS) return Od("rxWillOverheat", "bad", {
        pct: NN.baf2RxTarget,
        time: YN.overheatS,
        safe: null !== (gN = YN.hotAbove) && void 0 !== gN ? gN : 100
      });
      if (Math.abs(YN.settle - VN) >= 3) return Od("rxSettling", "info", {
        pct: NN.baf2RxTarget,
        heat: Math.round(YN.settle),
        time: YN.settleS
      });
      const JN = qK(NN);
      if (null !== JN) return {
        key: JN.key,
        params: {
          amount: JN.amount
        },
        tone: "info"
      };
      const iN = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== nN && ("running" !== nN || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === NN.rods ? `${PK}rxLimitNoRods` : `${PK}rxLimit_${SK(NN)}`
      }({
        rods: NN.baf2RxStats[3],
        ...zK(NN)
      }, NN.baf2RxState, NN.baf2RxOut >= mr * NN.baf2RxMaxNow, !1);
      if (iN === `${Er}rxLimit_size`) {
        const [nN, , eN, tN] = NN.baf2RxStats, ON = tN > 0 && nN > 0 ? Math.ceil(eN / (nN / tN) - 1e-9) : tN, VN = NN.baf2RxDims.every((NN => NN >= ye("reactor").max));
        if (ON < tN) return Od(VN ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: ON,
          have: tN
        });
        if (VN) return Od("rxLimit_sizeMax", "info")
      }
      return null !== iN ? {
        key: iN,
        params: {},
        tone: "info"
      } : Od("rxSteady", "ok", {
        pct: NN.baf2RxTarget
      })
    }

    function ud(NN) {
      var nN;
      if (NN.melted) return Od("rxMeltedBody", "bad");
      if (-1 === NN.bad) return Od("rxFix_noRoom", "warn");
      if (NN.bad > 0) return Od(1 === NN.bad ? "rxBadOne" : "rxBad", "warn", {
        count: NN.bad
      });
      if (NN.left > 0) {
        const nN = 1 === NN.left ? "One" : "";
        return Od(NN.canFill ? `rxPlanLeft${nN}` : `rxPlanLeftNoFill${nN}`, "info", {
          count: NN.left
        })
      }
      if (0 === NN.rods) return Od("rxLimitNoRods", "warn");
      const eN = null !== (nN = NN.idle) && void 0 !== nN ? nN : 0;
      return eN > 0 ? Od(1 === eN ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: eN
      }) : Od("rxPlanReady", "ok")
    }

    function Kd(NN) {
      return Math.floor(Math.max(0, NN[1] - 1) / 2)
    }

    function Hd(NN) {
      if (NN >= MK && NN < DK) {
        const nN = NN - MK;
        return {
          key: 0 === nN ? `${Er}rxWhy_rodAlone` : 1 === nN ? `${Er}rxWhy_rodOne` : `${Er}rxWhy_rod`,
          params: {
            count: String(nN),
            heat: String(BK * (1 + jK * nN))
          }
        }
      }
      return NN === DK ? {
        key: `${Er}rxWhy_channel`,
        params: {
          amount: String(hK)
        }
      } : NN === pK ? {
        key: `${Er}rxWhy_deadChannel`,
        params: {}
      } : NN === vK ? {
        key: `${Er}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Er}rxWhy_core`,
        params: {}
      }
    }
    const Fd = "buildAFactory2Game:";

    function fd(NN, nN) {
      return 0 !== (NN.baf2RxFlags & nN)
    }

    function rd(NN) {
      let {
        status: nN,
        pending: eN,
        store: tN,
        explain: ON
      } = NN;
      const {
        t: VN
      } = (0, jO.D)(), uN = fd(nN, CN), KN = nN.baf2RxTarget, HN = nN.baf2RxThrottle, FN = function(NN) {
        return {
          press: () => {
            NN.throttlePress()
          },
          drag: nN => {
            NN.throttleDrag(nN)
          },
          release: () => {
            NN.throttleRelease()
          }
        }
      }(tN), fN = null === (rN = Nd(nN, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, rN - 10),
        red: rN
      };
      var rN;
      return (0, FV.jsxs)("div", {
        className: rO()("Baf2RxThrottle", {
          Off: uN
        }),
        onClick: () => {
          uN && ON(`${Fd}rxWhy_startFirst`)
        },
        children: [(0, FV.jsx)("span", {
          className: "HideNarrow",
          children: VN(`${Fd}rxThrottle`)
        }), (0, FV.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, FV.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: KN,
            disabled: uN,
            style: uN ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": VN(`${Fd}rxThrottle`),
            onPointerDown: () => {
              FN.press();
              const NN = () => {
                window.removeEventListener("pointerup", NN), window.removeEventListener("pointercancel", NN), FN.release()
              };
              window.addEventListener("pointerup", NN), window.addEventListener("pointercancel", NN)
            },
            onKeyUp: FN.release,
            onChange: NN => {
              FN.drag(Number(NN.target.value))
            }
          }), (0, FV.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${fN.amber}%, #ffb020 ${fN.amber}% ${fN.red}%, #ff3b30 ${fN.red}%)`
            },
            "aria-hidden": "true"
          }), (0, FV.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${HN}% + ${8*(1-HN/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, FV.jsxs)("b", {
          children: [`${KN}%`, (0, FV.jsx)("i", {
            className: rO()("Baf2RxPendingDot", {
              On: eN
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function dd(NN) {
      let {
        status: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)(), tN = Nd(nN, nN.baf2RxTarget), ON = qr(nN).IL, VN = eN("cryo" === ON ? `${Fd}rxRateCryo` : `${Fd}rxRateWater`, {
        rate: xr(tN.coolPerS)
      }), uN = eN(`${Fd}rxChain`, {
        pct: String(nN.baf2RxTarget),
        out: HH(tN.out),
        heat: String(Math.round(tN.settle)),
        coolant: VN
      }), KN = null !== tN.coolantSecs ? tN.coolantSecs >= 1 ? eN("cryo" === ON ? `${Fd}rxThrottleCryoOut` : `${Fd}rxThrottleWaterOut`, {
        time: KV(eN, tN.coolantSecs)
      }) : eN("cryo" === ON ? `${Fd}rxThrottleCryoDry` : `${Fd}rxThrottleWaterDry`) : null;
      return (0, FV.jsxs)("p", {
        className: "Baf2RxChain",
        children: [uN, null !== KN ? (0, FV.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", KN]
        }) : (0, FV.jsxs)("span", {
          children: [" \xb7 ", eN(`${Fd}rxChainPellets`, {
            amount: FH(tN.pelletsPerMin)
          })]
        })]
      })
    }

    function Ld(NN) {
      let {
        view: nN,
        store: eN,
        explain: ON,
        explainOnce: VN
      } = NN;
      const {
        t: uN
      } = (0, jO.D)(), {
        status: KN
      } = nN, [HN, FN] = (0, tN.useState)(!1), fN = fd(KN, CN), dN = fd(KN, MN), LN = !fd(KN, vN), BN = KN.baf2RxHeat > 100;
      return (0, FV.jsxs)(FV.Fragment, {
        children: [(0, FV.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, FV.jsx)(rd, {
            status: KN,
            pending: nN.throttlePending,
            store: eN,
            explain: ON
          }), (0, FV.jsx)(Pr, {
            on: dN,
            label: dN ? uN(`${Fd}rxOdLeft`, {
              time: KV(uN, KN.baf2RxOdLeft)
            }) : uN(`${Fd}rxOverdrive`),
            locked: LN,
            pending: 0 !== (nN.pendingFlags & MN),
            toggle: () => {
              LN ? ON(`${Fd}rxOverdriveTier`, {
                amount: String(rN(13))
              }) : dN ? eN.setFlag(MN, !1) : nN.odConfirmed ? eN.setFlag(MN, !0) : FN(!0)
            }
          }), fN || nN.startGuard ? (0, FV.jsx)(uu.t, {
            disabled: nN.busy.has("start") || nN.startGuard,
            onClick: () => {
              eN.tap("start", (() => {
                eN.setFlag(CN, !1)
              }))
            },
            children: uN(nN.startGuard ? `${Fd}rxStarting` : `${Fd}rxStart`)
          }) : (0, FV.jsx)("span", {
            className: rO()("Baf2RxScram", {
              Pulse: BN
            }),
            children: (0, FV.jsx)(uu.T, {
              onClick: () => {
                eN.shutDown()
              },
              children: uN(`${Fd}rxScram`)
            })
          })]
        }), (0, FV.jsx)(dd, {
          status: KN
        }), HN && (0, FV.jsx)(kr, {
          id: "baf2RxOdTitle",
          title: `${Fd}rxOdConfirmTitle`,
          body: `${Fd}rxOdConfirmBody`,
          yes: `${Fd}rxOdConfirm`,
          cancel: () => {
            FN(!1)
          },
          confirm: () => {
            FN(!1), eN.tap("odConfirm", (() => {
              eN.confirmOverdrive(), eN.setFlag(MN, !0)
            })), VN(`${Fd}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Bd(NN) {
      let {
        view: nN,
        store: eN,
        keepSize: tN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)(), {
        status: VN
      } = nN;
      return (0, FV.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, FV.jsx)(ar, {
          kind: "reactor",
          dims: nN.dims,
          cap: VN.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: NN => {
            eN.resize(NN)
          }
        }), tN ? (0, FV.jsx)(uu.h, {
          onClick: tN,
          children: ON(`${Fd}rxKeepSize`)
        }) : (0, FV.jsxs)(FV.Fragment, {
          children: [(0, FV.jsx)(Pr, {
            on: nN.guide,
            label: ON(`${Fd}rxGuide`),
            toggle: () => {
              eN.toggleGuide()
            }
          }), fd(VN, SN) && (0, FV.jsx)(Pr, {
            on: nN.starter,
            label: ON(`${Fd}rxStarter`),
            toggle: () => {
              eN.toggleStarter()
            }
          }), (0, FV.jsx)(pr, {
            status: VN,
            store: eN,
            busy: nN.busy.has("fill")
          })]
        })]
      })
    }

    function jd(NN) {
      let {
        need: nN,
        kind: eN = "reactor",
        explain: tN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)(), VN = nN.length <= 3, uN = nN.reduce(((NN, nN) => {
        let [, eN] = nN;
        return NN + eN
      }), 0);
      return (0, FV.jsxs)("div", {
        className: rO()("Baf2RxParts", {
          Compact: !VN
        }),
        onClick: () => {
          tN("battery" === eN ? `${Fd}batWhy_store` : `${Fd}rxShellHint`)
        },
        children: [uN > 0 && (0, FV.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === uN ? ON(`${Fd}rxBlocksOne`) : ON(`${Fd}rxBlocks`, {
            blocks: String(uN)
          })
        }), 0 === nN.length ? (0, FV.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: ON("battery" === eN ? `${Fd}batPartsDone` : `${Fd}rxShellDone`)
        }) : NH(nN).map((NN => {
          let [nN, eN, tN] = NN;
          const uN = function(NN) {
            const nN = VH[NN];
            if (void 0 === nN) return null;
            const [eN, tN, ON] = tH[nN].colour.map((NN => Math.round(255 * NN)));
            return `rgb(${eN}, ${tN}, ${ON})`
          }(nN);
          return (0, FV.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, lO.e)(ON, nN),
            children: [(0, FV.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === uN ? {
                visibility: "hidden"
              } : {
                background: uN
              },
              title: ON(`${Fd}rxShopGhost`)
            }), (0, FV.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, FV.jsx)(hO.e, {
                itemName: nN,
                amount: 0
              })
            }), (0, FV.jsx)("span", {
              className: "Baf2RxChipName",
              children: VN ? `${eN} ${KN=(0,lO.e)(ON,nN),KN.replace(/^(Reactor|Battery) (?=\S)/,"")}` : eN
            }), tN >= eN ? (0, FV.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, FV.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: VN ? ON(`${Fd}rxShopShort`, {
                count: String(eN - tN)
              }) : "\u2212" + (eN - tN)
            })]
          }, nN);
          var KN
        }))]
      })
    }
    const Td = "buildAFactory2Game:";

    function hd(NN) {
      var nN, eN, ON, VN, uN, KN, HN;
      let {
        store: FN,
        close: fN
      } = NN;
      const {
        t: rN
      } = (0, jO.D)(), dN = Ru(), LN = Ur(FN), {
        explained: BN,
        explain: jN
      } = cr("baf2RxExplained"), TN = (0, tN.useCallback)(((NN, nN) => {
        jN(rN(NN, nN))
      }), [jN, rN]), hN = null === LN || void 0 === LN ? void 0 : LN.status, RN = !0 === (null === hN || void 0 === hN ? void 0 : hN.baf2BatReadOnly), XN = NN => {
        hN && dN.send(oN, yN(hN.baf2BatAt, NN))
      }, [YN, gN, JN] = null !== (nN = null === LN || void 0 === LN ? void 0 : LN.dims) && void 0 !== nN ? nN : [0, 0, 0], iN = HH(null !== (eN = null === LN || void 0 === LN ? void 0 : LN.capacity) && void 0 !== eN ? eN : 0), wN = !0 === (null === hN || void 0 === hN ? void 0 : hN.baf2BatFormed), ZN = null !== (ON = null === hN || void 0 === hN ? void 0 : hN.baf2BatStored) && void 0 !== ON ? ON : 0, bN = Math.max(1, null !== (VN = null === hN || void 0 === hN ? void 0 : hN.baf2BatIslandCap) && void 0 !== VN ? VN : 1), GN = Math.min(100, 100 * ZN / bN), sN = null === hN || void 0 === hN ? void 0 : hN.baf2BatNetPerS, cN = function(NN, nN, eN) {
        return eN > 0 && nN >= eN ? "full" : void 0 !== NN && NN >= .05 ? "charging" : void 0 !== NN && NN <= -.05 && nN > 0 ? "draining" : "steady"
      }(sN, ZN, null !== (uN = null === hN || void 0 === hN ? void 0 : hN.baf2BatIslandCap) && void 0 !== uN ? uN : 0), CN = null !== (KN = null === hN || void 0 === hN ? void 0 : hN.baf2BatMadePerS) && void 0 !== KN ? KN : 0, MN = null !== (HN = null === hN || void 0 === hN ? void 0 : hN.baf2BatUsedPerS) && void 0 !== HN ? HN : 0;
      let DN, pN = {},
        vN = "info";
      if (hN)
        if (wN) "charging" === cN ? (DN = `${Td}batLine_charging`, pN = {
          time: KV(rN, (bN - ZN) / Math.max(.05, null !== sN && void 0 !== sN ? sN : 0))
        }, vN = "ok") : "draining" === cN ? (DN = `${Td}batLine_draining`, pN = {
          time: KV(rN, ZN / Math.max(.05, -(null !== sN && void 0 !== sN ? sN : 0)))
        }, vN = "warn") : DN = "full" === cN ? `${Td}batLine_full` : ZN <= 0 && MN > 0 ? `${Td}batLine_empty` : `${Td}batLine_steady`;
        else {
          var IN;
          const NN = ud({
            left: hN.baf2BatNeed.reduce(((NN, nN) => {
              let [, eN] = nN;
              return NN + eN
            }), 0),
            bad: hN.baf2BatBad,
            rods: 1,
            canFill: !0 === hN.baf2BatCanFill,
            melted: !1
          });
          DN = NN.key, pN = {
            count: String(null !== (IN = NN.params.count) && void 0 !== IN ? IN : 0)
          }, vN = NN.tone
        }
      else DN = `${Td}batLine_steady`;
      const SN = Math.max(CN, MN, 1);
      return (0, FV.jsx)(Vu.c, {
        close: fN,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, FV.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, FV.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, FV.jsx)(hO.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, FV.jsxs)("div", {
                children: [(0, FV.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: rN(`${Td}batTitle`)
                }), hN && (0, FV.jsxs)("p", {
                  className: rO()("Baf2RxSubtitle", {
                    good: wN && "charging" === cN,
                    warn: wN && "draining" === cN
                  }),
                  children: [YN, "\xd7", gN, "\xd7", JN, " \xb7 ", rN(wN ? `${Td}batState_${cN}` : `${Td}rxSubPlanShort`)]
                })]
              })]
            }), (0, FV.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [hN && !RN && (0, FV.jsx)(Qr, {
                kind: "battery",
                cap: wN ? iN : void 0,
                busy: null === LN || void 0 === LN ? void 0 : LN.busy.has("apart"),
                apart: () => {
                  FN.tap("apart", (() => {
                    XN("apart")
                  }))
                }
              }), (0, FV.jsx)(uu.i, {
                onClick: fN
              })]
            })]
          }), LN && hN && (0, FV.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, FV.jsxs)("div", {
              className: rO()("Baf2RxFlow Baf2BatFlow", {
                Plan: !wN
              }),
              children: [(0, FV.jsx)(br, {
                kind: "Power",
                label: rN(`${Td}batMade`),
                number: wN ? `\u26a1 ${HH(CN)}/s` : "\u2014",
                note: rN(`${Td}batMadeNote`),
                share: wN ? CN / SN : void 0,
                onExplain: () => {
                  TN(`${Td}batWhy_made`)
                }
              }), (0, FV.jsx)(Gr, {
                kind: "Power",
                step: wN ? ed(CN, SN) : 0,
                planned: !wN
              }), (0, FV.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  TN(`${Td}batWhy_store`)
                },
                children: [(0, FV.jsx)(sr, {
                  max: 100,
                  bands: [{
                    upTo: wN ? GN : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, FV.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, FV.jsx)("b", {
                    className: "Baf2BatStored",
                    children: wN ? rN(`${Td}batStoredOf`, {
                      amount: HH(ZN),
                      cap: HH(hN.baf2BatIslandCap)
                    }) : rN(`${Td}batWillHold`, {
                      cap: iN
                    })
                  }), (0, FV.jsx)("span", {
                    children: rN(`${Td}batAdds`, {
                      cap: iN
                    })
                  }), wN && (0, FV.jsx)("small", {
                    children: rN(`${Td}batBreakNote`, {
                      cap: iN
                    })
                  })]
                })]
              }), (0, FV.jsx)(Gr, {
                kind: "Power",
                step: wN ? ed(MN, SN) : 0,
                planned: !wN
              }), (0, FV.jsx)(br, {
                kind: "Power",
                label: rN(`${Td}batUsed`),
                number: wN ? `\u26a1 ${HH(MN)}/s` : "\u2014",
                note: rN(`${Td}batUsedNote`),
                share: wN ? MN / SN : void 0,
                onExplain: () => {
                  TN(`${Td}batWhy_used`)
                }
              })]
            }), (0, FV.jsx)(or, {
              text: rN(DN, pN),
              tone: vN,
              explained: BN
            }), RN ? (0, FV.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: rN(`${Td}rxNotYours`)
            }) : !wN && (0, FV.jsxs)(FV.Fragment, {
              children: [(0, FV.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, FV.jsx)(ar, {
                  kind: "battery",
                  dims: LN.dims,
                  cap: hN.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: NN => {
                    FN.resize(NN)
                  }
                }), (0, FV.jsx)(Pr, {
                  on: LN.guide,
                  label: rN(`${Td}rxGuide`),
                  toggle: () => {
                    FN.toggleGuide()
                  }
                }), hN.baf2BatCanFill && (0, FV.jsx)(uu.m, {
                  disabled: !nH("battery", hN.baf2BatNeed) || LN.busy.has("fill"),
                  onClick: () => {
                    FN.tap("fill", (() => {
                      XN("fill")
                    }))
                  },
                  children: rN(`${Td}rxFill`)
                })]
              }), (0, FV.jsx)(jd, {
                need: hN.baf2BatNeed,
                kind: "battery",
                explain: TN
              })]
            })]
          })]
        })
      })
    }
    const Rd = "buildAFactory2Game:",
      Xd = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Yd(NN, nN) {
      return NN === CK ? null : nN ? "#4a4440" : NN < DK ? Xd[NN - MK] : NN === DK ? "#3fd0f0" : NN === pK ? "#2c3e4c" : "#55585e"
    }

    function gd(NN) {
      let {
        inner: nN,
        looks: eN,
        layer: tN,
        setLayer: ON,
        glow: VN,
        melted: uN,
        explain: KN
      } = NN;
      const {
        t: HN
      } = (0, jO.D)(), [FN, fN, rN] = nN, dN = Math.max(0, Math.min(fN - 1, tN)), LN = [];
      for (let jN = 0; jN < rN; jN++)
        for (let NN = 0; NN < FN; NN++) {
          var BN;
          const nN = null !== (BN = eN[(dN * rN + jN) * FN + NN]) && void 0 !== BN ? BN : CK,
            tN = Yd(nN, uN),
            ON = nN >= MK && nN < DK;
          LN.push(null === tN ? (0, FV.jsx)("circle", {
            cx: NN + .5,
            cy: jN + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${NN},${jN}`) : (0, FV.jsx)("rect", {
            x: NN + .06,
            y: jN + .06,
            width: .88,
            height: .88,
            fill: tN,
            opacity: ON && !uN ? .5 + .5 * VN : 1,
            onClick: NN => {
              NN.stopPropagation();
              const eN = Hd(nN);
              KN(eN.key, eN.params)
            }
          }, `${NN},${jN}`))
        }
      return (0, FV.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, FV.jsx)("svg", {
          className: rO()("Baf2RxMapGrid", {
            Melted: uN
          }),
          viewBox: `0 0 ${Math.max(1,FN)} ${Math.max(1,rN)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": HN(`${Rd}rxWhy_core`),
          onClick: () => {
            KN(`${Rd}rxWhy_core`, {})
          },
          children: LN
        }), fN > 1 && (0, FV.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, FV.jsx)("button", {
            type: "button",
            "aria-label": HN(`${Rd}rxLayerDown`),
            disabled: dN <= 0,
            onClick: () => {
              ON(dN - 1)
            },
            children: "\u25bc"
          }), (0, FV.jsxs)("span", {
            children: [(0, FV.jsx)("span", {
              className: "HideNarrow",
              children: HN(`${Rd}rxLayer`, {
                n: String(dN + 1),
                of: String(fN)
              })
            }), (0, FV.jsx)("span", {
              className: "ShowNarrow",
              children: HN(`${Rd}rxLayerShort`, {
                n: String(dN + 1),
                of: String(fN)
              })
            })]
          }), (0, FV.jsx)("button", {
            type: "button",
            "aria-label": HN(`${Rd}rxLayerUp`),
            disabled: dN >= fN - 1,
            onClick: () => {
              ON(dN + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Jd = "buildAFactory2Game:",
      wd = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: iK,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: mK,
        kind: "red"
      }],
      Zd = [50, iK, 100];

    function bd(NN) {
      let {
        stats: nN,
        t: eN,
        explain: tN
      } = NN;
      const ON = SK(nN),
        VN = Math.max(1, nN.fuelHeat, nN.cooling, nN.size),
        uN = [
          ["fuel", `${Jd}rxBarRods`, nN.fuelHeat],
          ["cooling", `${Jd}rxBarCooling`, nN.cooling],
          ["size", `${Jd}rxBarSize`, nN.size]
        ];
      return (0, FV.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          tN(`${Jd}rxWhy_bars`)
        },
        children: [(0, FV.jsx)("span", {
          className: "Baf2RxMostLine",
          children: eN(`${Jd}rxMost`, {
            amount: HH(Math.min(nN.fuelHeat, nN.cooling, nN.size))
          })
        }), (0, FV.jsx)("span", {
          className: "Baf2RxMostBars",
          children: uN.map((NN => {
            let [nN, tN, uN] = NN;
            return (0, FV.jsxs)("span", {
              className: rO()("Baf2RxMostBar", nN, {
                Low: nN === ON
              }),
              children: [(0, FV.jsx)("small", {
                children: eN(tN)
              }), (0, FV.jsx)("i", {
                children: (0, FV.jsx)("b", {
                  style: {
                    width: 100 * uN / VN + "%"
                  }
                })
              })]
            }, nN)
          }))
        })]
      })
    }

    function Gd(NN) {
      var nN;
      let {
        view: eN,
        heat: ON,
        settle: VN,
        settleLine: uN,
        settleBad: KN,
        explain: HN
      } = NN;
      const {
        t: FN
      } = (0, jO.D)(), {
        status: fN
      } = eN, rN = fN.baf2RxAt.join(","), [dN, LN] = (0, tN.useState)((() => Kd(eN.inner)));
      (0, tN.useEffect)((() => {
        LN(Kd(eN.inner))
      }), [rN, eN.inner[1]]);
      const BN = null !== (nN = eN.plan) && void 0 !== nN ? nN : zK(fN),
        jN = eN.plan ? eN.plan.powerPerUnit : fN.baf2RxStats[8],
        TN = null === ON ? null : "alarm" === (hN = EK(fN)) ? "red" : "hot" === hN ? "hot" : "warm" === hN ? "warm" : "cold";
      var hN;
      const RN = !fN.baf2RxFormed && function(NN, nN) {
          return 0 !== (NN.baf2RxFlags & nN)
        }(fN, DN),
        XN = fN.baf2RxDamage,
        YN = fN.baf2RxDamageTrend;
      return (0, FV.jsxs)("div", {
        className: rO()("Baf2RxCore", null !== TN && void 0 !== TN ? TN : "plan"),
        children: [(0, FV.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, FV.jsx)(gd, {
            inner: eN.inner,
            looks: eN.looks,
            layer: dN,
            setLayer: LN,
            glow: fN.baf2RxFormed ? fN.baf2RxThrottle / 100 : 1,
            melted: RN,
            explain: HN
          }), (0, FV.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              HN(`${Jd}rxWhy_heat`)
            },
            children: [null !== ON ? (0, FV.jsxs)(FV.Fragment, {
              children: [(0, FV.jsx)("b", {
                children: FN(`${Jd}rxHeatPct`, {
                  pct: String(ON)
                })
              }), (0, FV.jsx)("span", {
                className: rO()("Baf2RxBand", TN),
                children: FN(`${Jd}rxBand_${TN}`)
              })]
            }) : (0, FV.jsx)("b", {
              children: FN(`${Jd}rxHeat`)
            }), null !== uN && (0, FV.jsx)("span", {
              className: rO()("Baf2RxSettle", {
                Bad: KN
              }),
              children: uN
            }), XN >= 1 && (0, FV.jsxs)("span", {
              className: rO()("Baf2RxDamage", YN),
              children: [FN(`${Jd}rxDamageLine`, {
                pct: String(XN)
              }), " \xb7 ", FN(`${Jd}rxDamage_${YN}`), (0, FV.jsx)("i", {
                children: (0, FV.jsx)("b", {
                  style: {
                    width: `${Math.min(100,XN)}%`
                  }
                })
              })]
            })]
          }), (0, FV.jsx)(sr, {
            max: mK,
            bands: wd,
            ticks: Zd,
            now: ON,
            settle: VN,
            settleTone: KN ? "bad" : null,
            onExplain: () => {
              HN(`${Jd}rxWhy_heat`)
            }
          })]
        }), (0, FV.jsx)(bd, {
          stats: BN,
          t: FN,
          explain: HN
        }), jN > 0 && (0, FV.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            HN(`${Jd}rxWhy_perPellet`)
          },
          children: FN(`${Jd}rxPerPellet`, {
            amount: HH(jN)
          })
        })]
      })
    }

    function sd(NN, nN) {
      var eN;
      if (!NN.baf2RxStore) return {
        note: nN(`${Jd}rxUpTo`, {
          amount: HH(NN.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [tN, ON] = NN.baf2RxStore, VN = ON > 0 ? tN / ON : 0, uN = String(Math.floor(100 * VN)), KN = null !== (eN = NN.baf2RxStoreNetPerS) && void 0 !== eN ? eN : 0, HN = function(NN) {
        var nN, eN;
        const [tN, ON] = null !== (nN = NN.baf2RxStore) && void 0 !== nN ? nN : [0, 0], VN = null !== (eN = NN.baf2RxStoreNetPerS) && void 0 !== eN ? eN : 0;
        return ON > 0 && tN >= ON - 1 ? "running" === NN.baf2RxState ? `${Er}rxStoreFull` : `${Er}rxStoreFullOnly` : VN > .05 ? `${Er}rxStoreLine` : VN < -.05 ? "running" === NN.baf2RxState ? `${Er}rxStoreUsesMore` : `${Er}rxStoreDraining` : `${Er}rxStorePct`
      }(NN);
      return {
        note: nN(HN, HN === `${Jd}rxStoreLine` ? {
          pct: uN,
          time: KV(nN, (ON - tN) / KN)
        } : {
          pct: uN
        }),
        share: VN
      }
    }

    function cd(NN) {
      let {
        view: nN,
        explain: eN,
        preview: tN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)(), {
        status: VN
      } = nN, uN = sK(oK(...nN.dims)), KN = nd(VN), HN = Math.min(Math.round(VN.baf2RxFuel), uN.fuel), FN = "running" === VN.baf2RxState, fN = FN ? ed(VN.baf2RxOut, VN.baf2RxMaxNow) : 0, rN = function(NN, nN, eN) {
        const tN = qr(NN),
          ON = "cryo" === tN.IL,
          VN = eN ? eN.coolantSecs : tN.pct >= 100 && NN.baf2RxOut >= 1 ? Nd(NN, NN.baf2RxThrottle).coolantSecs : null;
        let uN, KN = !1;
        if (tN.pct < 100) {
          const eN = 1 === tN.makersShort,
            VN = !ON && NN.baf2RxCryoOpen ? "OrCryo" : "";
          uN = tN.makersShort > 0 ? nN(ON ? `${Jd}rxCryoAddMixer${eN?"":"s"}` : `${Jd}rxWaterAddCondenser${eN?"":"s"}${VN}`, {
            count: String(tN.makersShort)
          }) : nN(`${Jd}rxWaterNeeds`, {
            rate: xr(tN.needPerS)
          })
        } else if (null !== VN) uN = nN(`${Jd}rxWaterRunsOut`, {
          time: KV(nN, VN)
        });
        else if (tN.waterBeside > 0) uN = nN(`${Jd}rxCryoPlusWater`, {
          rate: xr(tN.waterBeside)
        });
        else {
          const NN = function(NN) {
            return NN.inPerS <= 0 ? "rxWaterNoSupply" : NN.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(tN);
          KN = "rxWaterNoSupply" === NN, uN = nN(`${Jd}${NN}`, {
            amount: HH(tN.stored)
          })
        }
        return {
          kind: ON ? "Cryo" : "Water",
          label: nN(ON ? `${Jd}rxCryo` : `${Jd}rxWater`),
          number: `${xr(tN.usePerS)}/s`,
          preview: eN ? `${xr(eN.coolPerS)}/s` : null,
          note: uN,
          tone: "noWater" === NN.baf2RxState ? "danger" : KN ? "warn" : (HN = tN.pct, FN = VN, HN < 100 ? "danger" : null === FN ? null : FN < 300 ? "danger" : "warn"),
          share: tN.pct / 100,
          why: ON ? `${Jd}rxWhy_cryo` : `${Jd}rxWhy_water`,
          short: tN.pct < 100
        };
        var HN, FN
      }(VN, ON, tN), dN = eH(VN, uN.waste, KN), LN = sd(VN, ON), BN = Nd(VN, VN.baf2RxTarget), jN = FN && Math.abs(BN.settle - VN.baf2RxHeat) >= 3, TN = tN ? tN.pelletsPerMin / 60 : null;
      return (0, FV.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, FV.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, FV.jsx)(br, {
            kind: "Fuel",
            label: ON(`${Jd}rxFuel`),
            number: String(HN),
            preview: null !== TN && TN > 0 && VN.baf2RxFuel > 0 ? KV(ON, VN.baf2RxFuel / TN) : null,
            note: VN.baf2RxFuel <= 0 ? ON(`${Jd}rxFuelEmpty`) : KN > 0 ? ON(`${Jd}rxFuelLeft`, {
              time: KV(ON, VN.baf2RxFuel / KN)
            }) : ON(1 === HN ? `${Jd}rxFuelPellet` : `${Jd}rxFuelPellets`),
            tone: "noFuel" === VN.baf2RxState ? "danger" : VN.baf2RxFuel < 2 ? "warn" : null,
            share: VN.baf2RxFuel / uN.fuel,
            onExplain: () => {
              eN(`${Jd}rxWhy_fuel`)
            }
          }), (0, FV.jsx)(br, {
            kind: rN.kind,
            label: rN.label,
            number: rN.number,
            preview: rN.preview,
            note: rN.note,
            tone: rN.tone,
            share: rN.share,
            onExplain: () => {
              eN(rN.why)
            }
          })]
        }), (0, FV.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, FV.jsx)(Gr, {
            kind: "Fuel",
            step: fN,
            short: "noFuel" === VN.baf2RxState
          }), (0, FV.jsx)(Gr, {
            kind: rN.kind,
            step: fN,
            short: rN.short || "noWater" === VN.baf2RxState
          })]
        }), (0, FV.jsx)(Gd, {
          view: nN,
          heat: VN.baf2RxHeat,
          settle: Math.min(mK, BN.settle),
          settleLine: jN ? ON(`${Jd}rxHeatSettles`, {
            pct: String(Math.round(BN.settle)),
            time: KV(ON, BN.settleS)
          }) : null,
          settleBad: BN.settle > 100,
          explain: eN
        }), (0, FV.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, FV.jsx)(Gr, {
            kind: "Power",
            step: fN
          }), (0, FV.jsx)(Gr, {
            kind: "Waste",
            step: FN && VN.baf2RxFuel - VN.baf2RxPu > 0 ? fN : 0,
            short: dN.full
          })]
        }), (0, FV.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, FV.jsx)(br, {
            kind: "Power",
            label: ON(`${Jd}rxPowerOut`),
            number: `\u26a1 ${HH(VN.baf2RxOut)}/s`,
            preview: tN ? HH(tN.out) : null,
            note: LN.note,
            share: LN.share,
            onExplain: () => {
              eN(`${Jd}rxWhy_power`)
            }
          }), (0, FV.jsx)(br, {
            kind: "Waste",
            label: ON(`${Jd}rxWaste`),
            number: `${Math.floor(VN.baf2RxWaste)}/${uN.waste}`,
            note: dN.full ? ON(`${Jd}rxWasteFull`) : null !== dN.fullInS ? ON(`${Jd}rxWasteFullIn`, {
              time: KV(ON, dN.fullInS)
            }) : ON(`${Jd}rxWasteSpent`),
            tone: "wasteFull" === VN.baf2RxState ? "danger" : dN.full ? "warn" : null,
            share: VN.baf2RxWaste / uN.waste,
            onExplain: () => {
              eN(`${Jd}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function od(NN) {
      let {
        view: nN,
        explain: eN
      } = NN;
      const {
        t: tN
      } = (0, jO.D)(), ON = nN.plan;
      if (!ON) return null;
      const VN = ON.fuelHeat <= 0 ? null : ON.cooling > 0 ? Math.min(mK, 100 * ON.fuelHeat / ON.cooling) : mK,
        uN = tN(`${Jd}rxPlanAtFull`);
      return (0, FV.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, FV.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, FV.jsx)(br, {
            kind: "Fuel",
            label: tN(`${Jd}rxFuel`),
            number: tN(`${Jd}rxPlanPerMin`, {
              amount: FH(ON.pelletsPerMin)
            }),
            note: tN(`${Jd}rxPlanPellets`),
            onExplain: () => {
              eN(`${Jd}rxWhy_fuel`)
            }
          }), (0, FV.jsx)(br, {
            kind: "Water",
            label: tN(`${Jd}rxWater`),
            number: `${xr(ON.waterPerS)}/s`,
            note: nN.status.baf2RxCryoOpen && ON.waterPerS > 0 ? tN(`${Jd}rxPlanOrCryo`, {
              rate: xr(xK(ON, Vn.d) * Vn.j)
            }) : uN,
            onExplain: () => {
              eN(`${Jd}rxWhy_water`)
            }
          })]
        }), (0, FV.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, FV.jsx)(Gr, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, FV.jsx)(Gr, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, FV.jsx)(Gd, {
          view: nN,
          heat: null,
          settle: VN,
          settleLine: null === VN ? null : tN(`${Jd}rxPlanHeat`, {
            pct: String(Math.round(VN))
          }),
          settleBad: null !== VN && VN > 100,
          explain: eN
        }), (0, FV.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, FV.jsx)(Gr, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, FV.jsx)(Gr, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, FV.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, FV.jsx)(br, {
            kind: "Power",
            label: tN(`${Jd}rxPowerOut`),
            number: `\u26a1 ${HH(ON.max)}/s`,
            note: uN,
            onExplain: () => {
              eN(`${Jd}rxWhy_power`)
            }
          }), (0, FV.jsx)(br, {
            kind: "Waste",
            label: tN(`${Jd}rxWaste`),
            number: tN(`${Jd}rxPlanPerMin`, {
              amount: FH(ON.pelletsPerMin)
            }),
            note: tN(`${Jd}rxWasteSpent`),
            onExplain: () => {
              eN(`${Jd}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const yd = "buildAFactory2Game:";

    function Cd(NN, nN) {
      return 0 !== (NN.baf2RxFlags & nN)
    }

    function Md(NN) {
      var nN, eN;
      let {
        store: ON,
        close: VN
      } = NN;
      const {
        t: uN
      } = (0, jO.D)(), KN = Ur(ON), {
        explained: HN,
        hinting: FN,
        explain: fN,
        explainOnce: rN
      } = cr("baf2RxExplained"), dN = (0, tN.useCallback)(((NN, nN) => {
        fN(uN(NN, nN))
      }), [fN, uN]), LN = (0, tN.useCallback)(((NN, nN) => {
        rN(NN, uN(NN, nN))
      }), [rN, uN]), [BN, jN] = (0, tN.useState)(!1), [TN, hN] = (0, tN.useState)(!1), RN = null === KN || void 0 === KN ? void 0 : KN.status, XN = null === RN || void 0 === RN ? void 0 : RN.baf2RxAt.join(","), YN = !0 === (null === RN || void 0 === RN ? void 0 : RN.baf2RxFormed);
      (0, tN.useEffect)((() => {
        hN(!1), jN(!1)
      }), [XN, YN]), (0, tN.useEffect)((() => () => {
        ON.closed()
      }), [ON]);
      const gN = void 0 !== RN && Cd(RN, IN),
        JN = RN ? YN ? EK(RN) : null !== KN && void 0 !== KN && KN.plan ? function(NN, nN) {
          if (NN <= 0) return "off";
          if (nN <= 0) return "alarm";
          const eN = 100 * NN / nN;
          return eN < 50 ? "calm" : eN < kK ? "warm" : eN <= 100 ? "hot" : "alarm"
        }(KN.plan.fuelHeat, KN.plan.cooling) : "off" : "off",
        iN = RN ? WK(RN) : null,
        wN = KN ? YN ? Vd(KN.status) : function(NN) {
          var nN, eN;
          const {
            status: tN
          } = NN;
          return ud({
            left: tN.baf2RxNeed.reduce(((NN, nN) => {
              let [, eN] = nN;
              return NN + eN
            }), 0),
            bad: tN.baf2RxBad,
            rods: null !== (nN = null === (eN = NN.plan) || void 0 === eN ? void 0 : eN.rods) && void 0 !== nN ? nN : 0,
            canFill: Cd(tN, pN),
            melted: Cd(tN, DN),
            idle: NN.looks.reduce(((NN, nN) => NN + (nN === pK ? 1 : 0)), 0)
          })
        }(KN) : null,
        ZN = FN && null !== wN && ("ok" === wN.tone || "info" === wN.tone),
        bN = RN ? function(NN) {
          const nN = 0 !== (NN.baf2RxFlags & CN),
            eN = NN.baf2RxHeat < ZK;
          return 0 !== (NN.baf2RxFlags & DN) || eN && (nN || !NN.baf2RxFormed) ? null : NN.baf2RxFormed && !nN ? {
            key: `${PK}rxApartScram`,
            params: {}
          } : {
            key: `${PK}rxApartCooling`,
            params: {
              pct: String(ZK)
            }
          }
        }(RN) : null,
        [GN, sN, cN] = null !== (nN = null === KN || void 0 === KN ? void 0 : KN.dims) && void 0 !== nN ? nN : [0, 0, 0],
        oN = `${GN}\xd7${sN}\xd7${cN}`;
      return (0, FV.jsx)(Vu.c, {
        close: VN,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, FV.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, FV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, FV.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, FV.jsx)(lr, {
                mood: JN
              }), (0, FV.jsxs)("div", {
                children: [(0, FV.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: uN(`${yd}rxTitle`)
                }), KN && (0, FV.jsxs)("p", {
                  className: rO()("Baf2RxSubtitle", YN && (null === iN || void 0 === iN ? void 0 : iN.tone)),
                  children: [YN && !gN ? (0, FV.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": uN(`${yd}rxChangeSize`),
                    onClick: () => {
                      if (!RN) return;
                      const NN = Cd(RN, CN);
                      var nN;
                      (nN = {
                        scram: NN,
                        heat: RN.baf2RxHeat
                      }).scram && nN.heat < ZK ? jN(!0) : dN(NN ? `${yd}rxResizeCooling` : `${yd}rxResizeHot`, {
                        pct: String(ZK)
                      })
                    },
                    children: [oN, " \u270e"]
                  }) : oN, " \xb7 ", uN(YN ? null !== (eN = null === iN || void 0 === iN ? void 0 : iN.label) && void 0 !== eN ? eN : `${yd}rxState_running` : `${yd}rxSubPlanShort`)]
                })]
              })]
            }), (0, FV.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [KN && !gN && (0, FV.jsx)(Qr, {
                kind: "reactor",
                busy: KN.busy.has("apart"),
                whyNot: bN ? () => {
                  dN(bN.key, bN.params)
                } : null,
                apart: () => {
                  ON.tap("apart", (() => {
                    ON.send("apart")
                  }))
                }
              }), (0, FV.jsx)(uu.i, {
                onClick: VN
              })]
            })]
          }), KN && wN && (0, FV.jsxs)("div", {
            className: "Baf2RxBody",
            children: [YN ? (0, FV.jsx)(cd, {
              view: KN,
              explain: dN,
              preview: Ar(KN.status)
            }) : (0, FV.jsx)(od, {
              view: KN,
              explain: dN
            }), (0, FV.jsx)(or, {
              text: ZN ? `${td(uN,wN)} ${uN(`${yd}rxTapHint`)}` : td(uN, wN),
              tone: wN.tone,
              explained: HN
            }), gN ? (0, FV.jsxs)(FV.Fragment, {
              children: [(0, FV.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: uN(`${yd}rxNotYours`)
              }), (0, FV.jsx)(vr, {
                status: KN.status,
                store: ON,
                readOnly: !0
              })]
            }) : YN && !TN ? (0, FV.jsxs)(FV.Fragment, {
              children: [(0, FV.jsx)(Ld, {
                view: KN,
                store: ON,
                explain: dN,
                explainOnce: LN
              }), void 0 !== KN.status.baf2RxLayout && Mr(KN.status) && (0, FV.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, FV.jsx)(vr, {
                  status: KN.status,
                  store: ON,
                  readOnly: !1,
                  bare: !0
                }), (0, FV.jsx)(pr, {
                  status: KN.status,
                  store: ON,
                  busy: KN.busy.has("fill")
                })]
              })]
            }) : (0, FV.jsxs)(FV.Fragment, {
              children: [(0, FV.jsx)(Bd, {
                view: KN,
                store: ON,
                keepSize: YN ? () => {
                  hN(!1)
                } : void 0
              }), AK(KN.dims, KN.status.baf2RxDims) && (0, FV.jsx)(jd, {
                need: KN.status.baf2RxNeed,
                explain: dN
              }), (0, FV.jsx)(vr, {
                status: KN.status,
                store: ON,
                readOnly: !1
              })]
            }), BN && (0, FV.jsx)(kr, {
              id: "baf2ResizeTitle",
              title: `${yd}rxResizeConfirmTitle`,
              body: `${yd}rxResizeConfirmBody`,
              yes: `${yd}rxChangeSize`,
              cancel: () => {
                jN(!1)
              },
              confirm: () => {
                jN(!1), hN(!0)
              }
            })]
          })]
        })
      })
    }
    class Dd {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(NN) {
        this.view = NN;
        for (const nN of this.listeners) nN()
      }
      get() {
        return this.view
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function pd(NN) {
      let {
        requests: nN,
        store: eN,
        power: ON,
        water: VN,
        reactor: uN,
        battery: KN,
        collider: HN,
        terminal: FN,
        quests: fN,
        tutorial: rN,
        close: dN,
        leave: LN,
        askIslands: BN,
        showCore: jN,
        openSocial: TN
      } = NN;
      const {
        userContext: hN
      } = (0, dK.b)(), RN = rK.featureFlags.useSocialFeatures && hN.isLoggedIn(), [XN, YN] = (0, tN.useState)((() => eN.get()));
      (0, tN.useEffect)((() => eN.subscribe((() => {
        YN(eN.get())
      }))), [eN]);
      const gN = "islands" === (null === XN || void 0 === XN ? void 0 : XN.kind) ? XN.backToCore : void 0;
      return (0, FV.jsxs)(Eu, {
        requests: nN,
        children: ["core" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(Pf, {
          view: XN.core,
          close: dN,
          askIslands: BN
        }), "dropMap" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(zf, {
          message: XN.dropMap,
          quests: fN,
          close: dN,
          leave: LN
        }), "islands" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(Br, {
          message: XN.islands,
          arrivedAtMs: XN.arrivedAtMs,
          close: gN ? () => {
            jN(gN)
          } : dN,
          leave: LN,
          openSocial: RN ? TN : null
        }), "quests" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(Ff, {
          store: fN,
          tutorial: rN,
          close: dN
        }), "transfer" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(oF, {
          message: XN.transfer,
          arrivedAtMs: XN.arrivedAtMs,
          close: dN,
          leave: LN
        }), "power" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(Bu, {
          store: ON,
          close: dN
        }), "water" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(Pu, {
          store: VN,
          close: dN
        }), "reactor" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(Md, {
          store: uN,
          close: dN
        }), "battery" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(hd, {
          store: KN,
          close: dN
        }), "collider" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(PH, {
          store: HN,
          close: dN
        }), "terminal" === (null === XN || void 0 === XN ? void 0 : XN.kind) && (0, FV.jsx)(Zr, {
          store: FN,
          close: dN,
          send: NN => {
            nN.send(un, NN)
          }
        })]
      })
    }
    var vd = eN(42727);

    function Id(NN, nN) {
      return NN.distSq - nN.distSq
    }
    class Sd {
      constructor() {
        this.list = [], this.pool = []
      }
      add(NN, nN, eN, tN) {
        let ON = this.pool[this.list.length];
        ON || (ON = {
          x: 0,
          y: 0,
          distSq: 0,
          element: nN,
          liftRem: eN,
          dot: tN
        }, this.pool.push(ON)), ON.x = NN.x, ON.y = NN.y, ON.distSq = NN.distSq, ON.element = nN, ON.liftRem = eN, ON.dot = tN, this.list.push(ON)
      }
    }
    class kd {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = NN, this.sizes = new WeakMap, this.observer = new ResizeObserver((NN => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const nN of NN) {
            const NN = nN.borderBoxSize[0];
            "dot" !== nN.target.dataset.crowded && 0 !== NN.inlineSize && 0 !== NN.blockSize && this.sizes.set(nN.target, {
              width: NN.inlineSize,
              height: NN.blockSize
            })
          }
        })), this.remPx = 16, this.jr = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.ZY = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.ZY)
      }
      observe(NN) {
        this.observer.observe(NN)
      }
      unobserve(NN) {
        this.observer.unobserve(NN)
      }
      run(NN) {
        const nN = NN.list;
        nN.sort(Id);
        const eN = this.pxPerVw,
          tN = this.pxPerVh;
        this.jr.length = 0, this.hud && this.jr.push(...this.hud.boxes(performance.now()));
        for (const VN of nN) {
          var ON;
          const NN = this.sizes.get(VN.element);
          let nN = "no";
          if (NN && NN.width > 0) {
            const ON = VN.x * eN,
              uN = VN.y * tN - VN.liftRem * this.remPx;
            this.fit(ON, uN, NN.width, NN.height) || (nN = VN.dot && this.fit(ON, uN, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (ON = VN.element.dataset.crowded) && void 0 !== ON ? ON : "no") !== nN && ("no" === nN ? delete VN.element.dataset.crowded : VN.element.dataset.crowded = nN), "hidden" !== nN && (0, vd.e)(VN.element, VN.x, VN.y)
        }
        nN.length = 0
      }
      fit(NN, nN, eN, tN) {
        const ON = NN - eN / 2,
          VN = NN + eN / 2,
          uN = nN - tN,
          KN = this.jr;
        for (let HN = 0; HN < KN.length; HN += 4)
          if (ON < KN[HN + 1] - 2 && VN > KN[HN] + 2 && uN < KN[HN + 3] - 2 && nN > KN[HN + 2] + 2) return !1;
        return KN.push(ON, VN, uN, nN), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.ZY)
      }
    }
    const Ud = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Qd {
      constructor() {
        this.cards = Ud.map((NN => document.getElementsByClassName(NN))), this.watched = Ud.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(NN) {
        NN - this.refreshedAt > 1e3 && (this.refreshedAt = NN, this.stale = !0);
        for (let eN = 0; eN < this.cards.length; eN++) {
          var nN;
          const NN = null !== (nN = this.cards[eN][0]) && void 0 !== nN ? nN : null;
          NN !== this.watched[eN] && this.watch(eN, NN)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let NN = 0; NN < this.watched.length; NN++) this.watch(NN, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const NN = this.list;
        NN.length = 0;
        for (const nN of this.watched) {
          if (!nN || nN.closest(".NoRoom")) continue;
          const eN = nN.getBoundingClientRect();
          let tN = eN.top,
            ON = eN.bottom;
          if (nN === this.watched[0] && this.hud) {
            const NN = this.hud.getBoundingClientRect();
            tN = Math.max(tN, NN.top), ON = Math.min(ON, NN.bottom)
          }
          eN.width > 0 && ON > tN && NN.push(eN.left, eN.right, tN, ON)
        }
      }
      watch(NN, nN) {
        const eN = this.watched[NN];
        var tN, ON;
        (eN && this.sizes.unobserve(eN), this.watched[NN] = nN, this.stale = !0, nN && this.sizes.observe(nN), 0 === NN) && (null === (tN = this.hud) || void 0 === tN || tN.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (ON = null === nN || void 0 === nN ? void 0 : nN.closest(".Baf2QuestHud")) && void 0 !== ON ? ON : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var ld = eN(42731);
    class xd {
      constructor(NN) {
        this.onElement = NN, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(NN) {
        const nN = [];
        for (let eN = 0; eN + 4 < NN.length; eN += 5) {
          const tN = [NN[eN], NN[eN + 1], NN[eN + 2]];
          nN.push({
            key: tN.join(","),
            pos: tN,
            status: mt[NN[eN + 3]],
            kind: hn[NN[eN + 4]]
          })
        }
        this.markers = nN, this.keys = new Set(nN.map((NN => {
          let {
            key: nN
          } = NN;
          return nN
        }))), this.notify()
      }
      covers(NN) {
        return this.keys.has(NN)
      }
      get() {
        return this.markers
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      bind(NN) {
        let nN = this.refs.get(NN);
        return nN || (nN = nN => {
          const eN = this.elements.get(NN);
          var tN, ON;
          eN && (null === (tN = this.onElement) || void 0 === tN || tN.call(this, eN, !1));
          nN ? (this.elements.set(NN, nN), null === (ON = this.onElement) || void 0 === ON || ON.call(this, nN, !0)) : (this.elements.delete(NN), this.refs.delete(NN))
        }, this.refs.set(NN, nN)), nN
      }
      onAfterRender(NN, nN, eN) {
        for (const tN of this.markers) {
          const ON = this.elements.get(tN.key);
          if (!ON) continue;
          const VN = (0, ld.b)(ON, NN, nN, tN.pos, 1.05, 24);
          VN && eN.add(VN, ON, .45, !0)
        }
      }
      notify() {
        for (const NN of this.listeners) NN()
      }
    }
    const Pd = {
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
    const Ed = (0, tN.memo)((function(NN) {
        let {
          status: nN,
          kind: eN,
          bindRef: tN
        } = NN;
        const {
          t: ON
        } = (0, jO.D)(), VN = function(NN, nN) {
          var eN;
          if ("noFuel" === NN) {
            var tN, ON;
            const NN = null === (tN = wn[nN]) || void 0 === tN || null === (ON = tN.fuels) || void 0 === ON ? void 0 : ON.find((NN => Wn.includes(NN)));
            return null !== NN && void 0 !== NN ? NN : Pd.noFuel
          }
          return void 0 !== (null === (eN = wn[nN]) || void 0 === eN ? void 0 : eN.cryoMade) ? "noOutlet" === NN ? "Fluid Pipe" : "noInput" === NN ? "Biomass" : Pd[NN] : Pd[NN]
        }(nN, eN);
        return (0, FV.jsxs)("div", {
          className: rO()("Baf2StallMarker", nN),
          ref: tN,
          hidden: !0,
          children: [VN && (0, FV.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, FV.jsx)(hO.e, {
              itemName: VN,
              amount: 0
            })
          }), (0, FV.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === nN ? "?" : "!"
          }), (0, FV.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: ON(`buildAFactory2Game:stallTag_${nN}`)
          })]
        })
      })),
      md = (0, tN.memo)((function(NN) {
        let {
          controller: nN
        } = NN;
        const [eN, ON] = (0, tN.useState)((() => nN.get()));
        return (0, tN.useEffect)((() => (ON(nN.get()), nN.subscribe((() => {
          ON(nN.get())
        })))), [nN]), (0, FV.jsx)("div", {
          className: "Baf2StallMarkers",
          children: eN.map((NN => (0, FV.jsx)(Ed, {
            status: NN.status,
            kind: NN.kind,
            bindRef: nN.bind(NN.key)
          }, NN.key)))
        })
      })),
      Wd = He.i + 150;
    class zd {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(NN, nN) {
        const eN = nN - NN;
        null === this.offset || eN < this.offset ? this.offset = eN : this.offset = Math.min(eN, this.offset + .02 * (nN - this.sampledAt)), this.sampledAt = nN
      }
      toLocal(NN) {
        var nN;
        return NN + (null !== (nN = this.offset) && void 0 !== nN ? nN : 0) + Wd
      }
    }
    var qd = eN(42733);
    const Ad = 15 * Math.PI / 180,
      NL = Math.SQRT2,
      nL = [4, 2];

    function eL(NN, nN) {
      const eN = [1 / 0, 1 / 0, 1 / 0],
        tN = [-1 / 0, -1 / 0, -1 / 0];
      for (const HN of NN)
        for (let NN = 0; NN < 3; NN++) eN[NN] = Math.min(eN[NN], HN[NN]), tN[NN] = Math.max(tN[NN], HN[NN]);
      const ON = (eN[0] + tN[0]) / 2,
        VN = (eN[1] + tN[1]) / 2,
        uN = (eN[2] + tN[2]) / 2;
      let KN = 0;
      for (const HN of NN) KN = Math.max(KN, Math.hypot(HN[0] - ON, HN[1] - VN, HN[2] - uN));
      return {
        x: ON,
        y: VN,
        z: uN,
        r: KN + nN
      }
    }

    function tL(NN, nN, eN) {
      const tN = nN.x - NN.x,
        ON = nN.y - NN.y,
        VN = nN.z - NN.z,
        uN = Math.sqrt(tN * tN + ON * ON + VN * VN);
      if (uN <= nN.r + 8) return 1;
      const KN = nN.r / uN,
        HN = Math.sqrt(1 - KN * KN),
        FN = HN < -NN.cosHalf,
        fN = (tN * NN.dx + ON * NN.dy + VN * NN.dz) / uN;
      if (!FN && fN < NN.cosHalf * HN - NN.sinHalf * KN) return 0;
      const rN = eN * NL * NN.frameMs * NN.pxPerBlock / (uN - nN.r);
      for (let dN = 0; dN < nL.length; dN++)
        if (rN * nL[dN] <= 1) return nL[dN];
      return 1
    }

    function OL(NN, nN) {
      return {
        name: NN,
        at: nN,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const VL = [0, 0, 0];

    function uL(NN, nN, eN) {
      let [, tN, ON, VN, uN, KN] = nN;
      const HN = He.e * (null !== uN && void 0 !== uN ? uN : 1),
        FN = [];
      for (let LN = 0; LN < tN.length; LN += 3) FN.push([tN[LN] + .5, tN[LN + 1] + .65, tN[LN + 2] + .5]);
      const fN = [];
      for (let LN = 0; LN < FN.length - 1; LN++) {
        const [NN, nN] = [FN[LN], FN[LN + 1]];
        fN.push([(NN[0] + nN[0]) / 2, (NN[1] + nN[1]) / 2, (NN[2] + nN[2]) / 2])
      }
      const rN = FN.slice(1, -1),
        dN = new Uint8Array(rN.length);
      for (const LN of null !== KN && void 0 !== KN ? KN : []) dN[LN >> 1] |= 1 & LN ? 2 : 1;
      return {
        island: NN,
        length: rN.length,
        loop: VN,
        cellsPerMs: HN,
        edges: fN,
        YT: rN,
        bounds: eL([...fN, ...rN], .3),
        changed: !0,
        culled: !1,
        hide: dN,
        items: ON.map((NN => {
          let [nN, tN] = NN;
          return OL(nN, (0, He.z)(nN, tN, eN, HN).at)
        }))
      }
    }

    function KL(NN, nN) {
      const {
        items: eN
      } = NN;
      if (0 === eN.length) return;
      const tN = NN.length / NN.cellsPerMs,
        ON = Math.floor((nN - eN[0].at) / tN) - 1;
      if (ON > 0)
        for (const VN of eN) VN.at += ON * tN
    }

    function HL(NN, nN) {
      const eN = Math.min(Math.floor(nN), NN.length - 1),
        tN = NN.hide[eN];
      return 0 !== tN && 0 !== (tN & (nN - eN < .5 ? 1 : 2))
    }

    function FL(NN, nN) {
      const eN = Math.min(Math.floor(nN), NN.length - 1),
        tN = nN - eN,
        ON = tN < .5,
        VN = ON ? NN.edges[eN] : NN.YT[eN],
        uN = ON ? NN.YT[eN] : NN.edges[eN + 1],
        KN = ON ? 2 * tN : 2 * tN - 1;
      VL[0] = VN[0] + (uN[0] - VN[0]) * KN, VL[1] = VN[1] + (uN[1] - VN[1]) * KN, VL[2] = VN[2] + (uN[2] - VN[2]) * KN
    }
    const fL = Math.PI / 4;
    class rL {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new zd, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.ZY = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(NN) {
        const nN = performance.now();
        this.clock.sample(NN.baf2BeltLinesAt, nN), this.queue(NN.baf2BeltLinesAt, NN, 0, null, null, 0), this.applyDue(nN)
      }
      onMoves(NN) {
        const nN = performance.now(),
          eN = NN.baf2BeltMovesAt;
        this.clock.sample(eN, nN);
        for (const [tN, ON, VN, uN] of NN.baf2BeltMoveList) null === ON ? this.queue(eN - VN, null, tN, null, null, null !== uN && void 0 !== uN ? uN : 0) : this.queue(eN - VN, null, tN, ON, null !== uN && void 0 !== uN ? uN : null, 0);
        this.applyDue(nN)
      }
      start(NN) {
        this.pool = new qd.c(NN, {
          scale: .3,
          yaw: fL
        }, 64), this.ZY(), window.addEventListener("resize", this.ZY)
      }
      onAfterRender(NN) {
        const {
          pool: nN
        } = this;
        if (!nN) return;
        const eN = performance.now(),
          tN = eN - this.lastRenderAt;
        this.lastRenderAt = eN, tN < 100 && (this.frameMs += .1 * (tN - this.frameMs));
        const ON = eN + this.frameMs;
        this.applyDue(ON);
        const VN = NN.cameraPosition,
          uN = nN.follow(VN);
        this.setView(NN, VN);
        const KN = this.frame++;
        for (let HN = 0; HN < this.shown.length; HN++) {
          const NN = this.shown[HN],
            eN = tL(this.view, NN.bounds, NN.cellsPerMs),
            tN = NN.culled && 0 !== eN;
          if (NN.culled = 0 === eN, !uN && !NN.changed && !tN && (0 === eN || (KN + HN) % eN !== 0)) continue;
          NN.changed = !1, NN.loop && (KL(NN, ON), (0, He.r)(NN.items, NN.length, ON, NN.cellsPerMs));
          let VN = NN.length;
          for (let KN = 0; KN < NN.items.length; KN++) {
            const eN = NN.items[KN],
              tN = (0, He.C)(eN.at, VN, ON, NN.cellsPerMs);
            if (VN = tN - He.k, HL(NN, tN)) {
              null === eN.kind || eN.hidden || (eN.kind.hide(eN.slot), eN.hidden = !0);
              continue
            }
            let HN = eN.kind;
            if (null === HN) {
              if (HN = nN.kindOf(eN.name), null === HN) continue;
              eN.kind = HN, eN.slot = HN.take(), eN.hidden = !0, eN.drawn = NaN
            } else if (tN === eN.drawn && !eN.hidden && !uN) continue;
            FL(NN, tN), HN.write(eN.slot, VL[0], VL[1], VL[2]), eN.hidden = !1, eN.drawn = tN
          }
        }
        nN.commit()
      }
      dispose() {
        var NN;
        window.removeEventListener("resize", this.ZY), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (NN = this.pool) || void 0 === NN || NN.dispose(), this.pool = null
      }
      setView(NN, nN) {
        const {
          cameraDir: eN,
          lastDir: tN
        } = this, ON = NN.cameraDirection;
        for (let fN = 0; fN < 3; fN++) tN[fN] = eN[fN], eN[fN] = ON[fN];
        const VN = eN[0] * tN[0] + eN[1] * tN[1] + eN[2] * tN[2],
          uN = Number.isNaN(VN) ? 0 : Math.acos(Math.min(1, Math.max(-1, VN))),
          {
            width: KN,
            height: HN
          } = this,
          FN = NN.tanHalfFovX;
        ! function(NN, nN, eN, tN, ON, VN, uN) {
          let KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          NN.x = nN[0], NN.y = nN[1], NN.z = nN[2], NN.dx = eN[0], NN.dy = eN[1], NN.dz = eN[2];
          const HN = Math.min(Math.PI, Math.atan(Math.sqrt(tN * tN + ON * ON)) + Ad + KN);
          NN.cosHalf = Math.cos(HN), NN.sinHalf = Math.sin(HN), NN.pxPerBlock = VN / (2 * ON), NN.frameMs = uN
        }(this.view, nN, eN, FN, FN * HN / KN, HN * window.devicePixelRatio, this.frameMs, uN)
      }
      queue(NN, nN, eN, tN, ON, VN) {
        const uN = Math.max(this.clock.toLocal(NN), this.lastPendingAt);
        this.lastPendingAt = uN, this.pending.push({
          at: uN,
          lines: nN,
          line: eN,
          name: tN,
          pos: ON,
          idx: VN
        })
      }
      applyDue(NN) {
        const {
          pending: nN
        } = this;
        for (; this.pendingHead < nN.length && nN[this.pendingHead].at <= NN;) {
          const NN = nN[this.pendingHead++];
          if (NN.lines) this.applyLines(NN.lines, NN.at), NN.lines = null;
          else {
            const nN = this.lines.get(NN.line);
            nN && this.applyMove(nN, NN, NN.at)
          }
        }
        this.pendingHead === nN.length ? (nN.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > nN.length && (nN.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(NN, nN) {
        this.clearIsland(NN.baf2BeltIsland);
        for (const eN of NN.baf2BeltLineList) this.lines.set(eN[0], uL(NN.baf2BeltIsland, eN, nN));
        this.shown = [...this.lines.values()]
      }
      applyMove(NN, nN, eN) {
        let {
          name: tN,
          pos: ON,
          idx: VN
        } = nN;
        NN.changed = !0, NN.loop && (KL(NN, eN), (0, He.r)(NN.items, NN.length, eN, NN.cellsPerMs)), null !== tN && null !== ON ? (0, He.v)(NN.items, NN.length, OL(tN, eN), ON, eN, NN.cellsPerMs) : null !== tN ? NN.items.push(OL(tN, eN)) : NN.items.length > VN && this.release((0, He.F)(NN.items, NN.length, eN, NN.cellsPerMs, VN))
      }
      clearIsland(NN) {
        for (const [nN, eN] of this.lines)
          if (eN.island === NN) {
            for (const NN of eN.items) this.release(NN);
            this.lines.delete(nN)
          }
      }
      release(NN) {
        null !== NN.kind && (NN.kind.release(NN.slot), NN.kind = null, NN.slot = -1, NN.hidden = !0, NN.drawn = NaN)
      }
    }
    var dL = eN(40798),
      LL = eN(42743);

    function BL(NN) {
      let {
        depth: nN,
        store: eN,
        t: ON
      } = NN;
      const VN = function(NN) {
        const [nN, eN] = (0, tN.useState)(NN.lastPlayerY());
        return (0, yF.e)(ZO, eN), (0, tN.useEffect)((() => {
          eN(NN.lastPlayerY())
        }), [NN]), nN
      }(eN);
      if (null === VN) return null;
      const [uN, KN] = nN, HN = VN > uN ? uN : null !== KN && VN < KN ? KN : null, FN = {
        y: uV(VN),
        target: null === HN ? "" : uV(HN)
      };
      return (0, FV.jsx)("span", {
        className: rO()("Baf2QuestDepth", {
          Reached: null === HN
        }),
        children: ON(`${pF}${null===HN?"questDepthReached":"questDepth"}`, FN)
      })
    }

    function jL(NN) {
      let {
        also: nN,
        view: eN,
        t: tN
      } = NN;
      return (0, FV.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, FV.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, FV.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, FV.jsx)("strong", {
            children: tN(`${pF}questAlsoDownHere`)
          }), (0, FV.jsx)("span", {
            className: "Baf2QuestChips",
            children: nN.map((NN => {
              let [nN, ON, VN, uN] = NN;
              return (0, FV.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": tN(`${pF}questAlsoItem`, {
                  item: IF(tN, eN.itemNames[nN], nN),
                  have: String(ON),
                  need: String(VN)
                }),
                children: [(0, FV.jsx)(UF, {
                  item: nN
                }), (0, FV.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${ON}/${VN}`
                }), null !== uN && (0, FV.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: tN(`${pF}questAlsoDepth`, {
                    y: uV(uN)
                  })
                })]
              }, nN)
            }))
          })]
        })]
      })
    }
    var TL = eN(5874);

    function hL(NN) {
      let {
        expanded: nN,
        inventoryOpen: eN,
        children: ON
      } = NN;
      const VN = (0, tN.useRef)(null);
      return (0, tN.useEffect)((() => {
        const NN = VN.current,
          nN = null === NN || void 0 === NN ? void 0 : NN.closest(".RightElements"),
          tN = null === NN || void 0 === NN ? void 0 : NN.firstElementChild;
        if (!NN || !nN || !tN) return;
        return (0, LL.d)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [nN, tN], (() => {
          const ON = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === ON.length) return;
          const VN = Math.max(...ON.map((NN => NN.getBoundingClientRect().bottom))),
            uN = nN.getBoundingClientRect(),
            KN = eN ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (KN) {
            const nN = parseFloat(getComputedStyle(tN).marginLeft) + parseFloat(getComputedStyle(tN).marginRight),
              eN = uN.right - KN.getBoundingClientRect().right - 8 - nN;
            NN.style.setProperty("--baf2-quest-room", `${eN}px`), NN.classList.toggle("NoRoom", eN < 150)
          } else NN.style.removeProperty("--baf2-quest-room"), NN.classList.remove("NoRoom");
          const HN = VN - uN.top + 8,
            FN = function(NN, nN, eN) {
              const tN = nN.getBoundingClientRect(),
                ON = NN.getBoundingClientRect(),
                VN = (0, TL.j)(ON.left, ON.right, tN.top + eN);
              if (null !== VN && VN < tN.bottom) return VN - tN.top;
              return tN.height - (parseFloat(getComputedStyle(nN).paddingBottom) || 0)
            }(NN, nN, HN) - 8,
            fN = window.innerHeight / 2 - uN.top,
            {
              top: rN,
              maxHeight: dN
            } = function(NN, nN, eN, tN, ON) {
              const VN = Math.min(eN, Math.max(0, nN - NN)),
                uN = ON ? NN : Math.max(NN, Math.min(tN - VN / 2, nN - VN));
              return {
                top: uN,
                maxHeight: Math.max(0, nN - uN)
              }
            }(HN, FN, function(NN) {
              const nN = NN.firstElementChild,
                eN = nN ? nN.scrollHeight - nN.clientHeight : 0;
              return NN.getBoundingClientRect().height + Math.max(0, eN)
            }(tN), fN, (0, HV.d)());
          NN.style.top = `${rN}px`, NN.style.maxHeight = `${dN}px`
        }))
      }), [eN]), (0, FV.jsx)("div", {
        ref: VN,
        className: rO()("Baf2QuestHud", {
          Expanded: nN
        }),
        children: ON
      })
    }

    function RL(NN) {
      let {
        amount: nN,
        t: eN
      } = NN;
      return (0, FV.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, FV.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, FV.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: eN(`${pF}questStepsDone`, {
            amount: String(nN)
          })
        })]
      })
    }

    function XL(NN) {
      let {
        pulse: nN
      } = NN;
      return 0 === nN ? null : (0, FV.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, nN)
    }

    function YL(NN) {
      var nN;
      let {
        store: eN
      } = NN;
      const ON = (0, yF.f)(wO, eN.get()),
        [VN, uN] = (0, tN.useState)(!1),
        {
          t: KN
        } = (0, jO.D)(),
        HN = (0, HV.e)(),
        {
          openInGameMenuName: FN,
          openEverythingMenuName: fN
        } = (0, HO.s)(["openInGameMenuName", "openEverythingMenuName"]),
        rN = "inventory" === FN && null === fN,
        dN = null !== FN && !rN || null !== fN;
      if (! function(NN) {
          return null !== NN.name || null !== NN.side
        }(ON) || dN || "off" === ON.tutorial) return null;
      const LN = yO(ON.rows),
        BN = LN.filter((NN => NN.done)).length,
        jN = function(NN, nN) {
          const eN = DO(NN);
          let tN = 0;
          return NN.filter(((NN, ON) => !!NN.justFinished || !(NN.done || ON < eN || tN > nN) && (tN++, !0)))
        }(ON.rows, HN ? 0 : 2),
        TN = HN ? jN : function(NN, nN) {
          const eN = nN.filter((NN => !NN.justFinished));
          if (eN.length < 2) return [...nN];
          const tN = NN.indexOf(eN[0]),
            ON = NN.indexOf(eN[eN.length - 1]),
            VN = new Set(yO(NN));
          return NN.filter(((NN, eN) => nN.includes(NN) || NN.done && VN.has(NN) && eN > tN && eN < ON))
        }(ON.rows, jN),
        hN = VN ? ON.rows : TN,
        RN = VN || HN ? [] : function(NN, nN) {
          const eN = new Array(nN.length + 1).fill(0),
            tN = new Set(yO(NN));
          let ON = 0;
          for (const VN of NN) ON < nN.length && VN === nN[ON] ? ON++ : VN.done && tN.has(VN) && eN[ON]++;
          return eN
        }(ON.rows, TN),
        XN = VN || TN.length < ON.rows.length || null !== ON.reward,
        YN = oO(ON),
        gN = YN ? KN(`${pF}questLineComplete`) : ON.tier ? xF(KN, ON.tier) : KN(`${pF}currentQuest`),
        JN = function(NN) {
          var nN, eN;
          if (oO(NN)) return null;
          const tN = null === (nN = NN.chapters) || void 0 === nN ? void 0 : nN.find((nN => {
            let [eN] = nN;
            return eN === NN.tier
          }));
          if (!tN) return null;
          const ON = tN[1].filter((NN => !NN[4]));
          if (0 === ON.length) return null;
          const VN = null === (eN = NN.name) || void 0 === eN ? void 0 : eN[0],
            uN = NN => ON.findIndex((nN => nN[0] === VN && (!NN || !nN[3]))),
            KN = uN(!0),
            HN = KN >= 0 ? KN : uN(!1);
          if (HN >= 0) return [HN + 1, ON.length];
          const FN = ON.filter((NN => NN[3])).length;
          return [Math.min(FN + 1, ON.length), ON.length]
        }(ON);
      return (0, FV.jsx)(dL.g, {
        placement: "topRight",
        children: (0, FV.jsx)(hL, {
          expanded: VN,
          inventoryOpen: rN,
          children: (0, FV.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: vF,
            children: [null !== ON.name && (0, FV.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, FV.jsx)(XL, {
                pulse: ON.pulse
              }), (0, FV.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, FV.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [gN, JN && (0, FV.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": KN(`${pF}questPlaceLabel`, {
                      n: String(JN[0]),
                      total: String(JN[1])
                    }),
                    children: KN(`${pF}questPlace`, {
                      n: String(JN[0]),
                      total: String(JN[1])
                    })
                  }), ON.tier && ON.core && !YN && (0, FV.jsx)(aF, {
                    core: ON.core,
                    t: KN
                  })]
                })
              }), (0, FV.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: KN(`${pF}${ON.name[0]}`, SF(ON.name[1]))
              }), (LN.length > 1 || XN) && (0, FV.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [LN.length > 1 && (0, FV.jsx)(PF, {
                  rows: LN,
                  t: KN
                }), XN && (0, FV.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": VN,
                  onClick: () => {
                    uN(!VN)
                  },
                  children: [(0, FV.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: KN(`${pF}questStepsToggle`, {
                      done: String(BN),
                      total: String(LN.length)
                    })
                  }), (0, FV.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: VN ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, FV.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [hN.map(((NN, nN) => {
                  var VN;
                  const uN = NN.current && ON.depth;
                  return (0, FV.jsxs)(tN.Fragment, {
                    children: [(null !== (VN = RN[nN]) && void 0 !== VN ? VN : 0) > 0 && (0, FV.jsx)(RL, {
                      amount: RN[nN],
                      t: KN
                    }), (0, FV.jsx)(EF, {
                      row: NN,
                      view: ON,
                      t: KN,
                      extra: uN && (0, FV.jsx)(BL, {
                        depth: uN,
                        store: eN,
                        t: KN
                      })
                    })]
                  }, NN.id)
                })), (null !== (nN = RN[hN.length]) && void 0 !== nN ? nN : 0) > 0 && (0, FV.jsx)(RL, {
                  amount: RN[hN.length],
                  t: KN
                }), ON.also.length > 0 && (0, FV.jsx)(jL, {
                  also: ON.also,
                  view: ON,
                  t: KN
                })]
              }), VN && ON.reward && (0, FV.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [KN(`${pF}questReward`), (0, FV.jsx)(UF, {
                  item: ON.reward
                }), IF(KN, ON.itemNames[ON.reward], ON.reward)]
              })]
            }), ON.side && (0, FV.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [sO(ON, Date.now()) && (0, FV.jsx)(XL, {
                pulse: ON.sideCameUpAt
              }), (0, FV.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: KN(`${pF}questSide`)
              }), (0, FV.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: KN(`${pF}${ON.side.name[0]}`, SF(ON.side.name[1]))
              }), (0, FV.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, FV.jsx)(EF, {
                  row: ON.side.row,
                  view: ON,
                  t: KN
                })
              })]
            })]
          })
        })
      })
    }
    const gL = "baf2ToastView";
    class JL {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = NN, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: NN,
          holdMs: nN
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const NN = this.dropCovered();
          NN && this.show(NN.message, NN.holdMs)
        }), 250));
        const eN = this.dropCovered();
        null !== eN && (eN.holdMs > 0 || "baf2ToastCelebrate" === eN.message.baf2ToastStyle) && "baf2ToastCelebrate" !== NN.baf2ToastStyle && this.show(eN.message, eN.holdMs);
        const tN = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== NN.baf2ToastStyle && tN > 0) return this.pending = {
          message: NN,
          holdMs: nN
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const NN = this.pending;
          this.pending = null, NN && this.present(NN.message, NN.holdMs)
        }), tN));
        this.present(NN, nN)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(NN, nN) {
        this.clearTimers(), this.pending = null;
        const eN = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: NN.baf2ToastText,
          style: NN.baf2ToastStyle,
          swapped: eN,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === NN.baf2ToastStyle ? 1500 : nN), this.dr();
        const tN = Math.min(8e3, Math.max(1e3, NN.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), tN)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.dr(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.dr()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const NN = this.covering;
        return this.covering = null, NN
      }
      dr() {
        gO.k.dr(gL, this.view, !0)
      }
    }
    var iL = eN(99);
    const wL = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function ZL(NN) {
      let {
        store: nN
      } = NN;
      const eN = (0, yF.f)(gL, nN.get()),
        {
          openInGameMenuName: tN,
          openEverythingMenuName: ON
        } = (0, HO.s)(["openInGameMenuName", "openEverythingMenuName"]),
        VN = eN && (0, FV.jsxs)("div", {
          className: rO()("Baf2Toast", wL[eN.style], {
            Swapped: eN.swapped,
            Leaving: eN.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === eN.style && (0, FV.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, FV.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, FV.jsx)(RO.b, {
              text: eN.text
            })
          })]
        }, eN.id);
      return null !== tN && null === ON ? (0, iL.createPortal)((0, FV.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: VN
      }), document.body) : (0, FV.jsx)(dL.g, {
        children: VN
      })
    }
    const bL = "baf2AreaView";
    class GL {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(NN, nN) {
        nN && function(NN) {
          return "home" === NN.baf2AreaPlace && void 0 !== NN.baf2AreaNameText
        }(NN) ? this.held = NN : this.show(NN)
      }
      release() {
        const NN = this.held;
        null !== NN && this.show(NN)
      }
      show(NN) {
        this.clearTimer(), this.held = null;
        const nN = void 0 === NN.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: NN,
          ms: nN
        }, this.dr(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.dr()
        }), nN)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      dr() {
        gO.k.dr(bL, this.view, !0)
      }
    }

    function sL(NN) {
      var nN;
      let {
        store: eN
      } = NN;
      const {
        t: tN
      } = (0, jO.D)(), ON = (0, yF.f)(bL, eN.get());
      if (!ON) return null;
      const {
        area: VN
      } = ON, uN = VN.baf2AreaResetMinutes;
      return (0, FV.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": VN.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${ON.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, FV.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), VN.baf2AreaHeading && (0, FV.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: tN(VN.baf2AreaHeading)
        }), (0, FV.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (nN = VN.baf2AreaNameText) && void 0 !== nN ? nN : tN(VN.baf2AreaName)
        }), VN.baf2AreaNote && (0, FV.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: tN(VN.baf2AreaNote)
        }), void 0 !== uN && (0, FV.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: tN("buildAFactory2Game:areaWildsReset", {
            time: KV(tN, 60 * uN)
          })
        })]
      }, ON.id)
    }
    const cL = "baf2GearGauge";
    class oL {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      ET(NN) {
        var nN;
        if (this.clearLinger(), null === NN.gearPowerKind) return void this.set(null);
        const eN = "jetpack" === NN.gearPowerKind && (tN = NN.gearChargeState, ON = NN.gearCharge, "flying" === tN || "charging" === tN || "outOfCharge" === tN || "ceiling" === tN || "offPlot" === tN || "noPower" === tN && ON <= 0);
        var tN, ON;
        const VN = !0 === (null === (nN = this.view) || void 0 === nN ? void 0 : nN.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          uN = eN || "jetpack" === NN.gearPowerKind && VN;
        this.set({
          gauge: NN,
          jetShown: uN
        }), uN && !eN && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(NN) {
        this.view = NN, gO.k.dr(cL, NN, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const yL = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function CL(NN) {
      let {
        store: nN
      } = NN;
      const eN = (0, yF.f)(cL, nN.get());
      return eN ? "jetpack" === eN.gauge.gearPowerKind ? (0, FV.jsx)(ML, {
        view: eN
      }) : (0, FV.jsx)(DL, {
        gauge: eN.gauge
      }) : null
    }

    function ML(NN) {
      let {
        view: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)(), {
        gauge: tN
      } = nN, ON = tN.gearChargeMax > 0 ? Math.max(0, Math.min(1, tN.gearCharge / tN.gearChargeMax)) : 0, VN = yL[tN.gearChargeState], uN = VN ? eN(VN) : null;
      return (0, FV.jsxs)("div", {
        className: rO()("Baf2JetArc", {
          Shown: nN.jetShown,
          Low: ON < .2,
          Warm: ON >= .2 && ON < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - ON)
        },
        "aria-hidden": !nN.jetShown,
        children: [(0, FV.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, FV.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: pL,
            pathLength: 100
          }), (0, FV.jsx)("path", {
            className: "Baf2JetArcFill",
            d: pL,
            pathLength: 100
          })]
        }), (0, FV.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * ON), "%"]
        }), uN && (0, FV.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: uN
        })]
      })
    }

    function DL(NN) {
      let {
        gauge: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)(), tN = function(NN, nN) {
        switch (nN.gearPowerKind) {
          case "skyPack":
            return NN("buildAFactory2Game:gearSkyPack", {
              charge: nN.gearCharge,
              max: nN.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return NN("buildAFactory2Game:gearIslandDraw", {
              power: On(nN.gearIslandPower),
              cost: On(nN.gearCostPerUse)
            });
          case "barrier":
            return NN("buildAFactory2Game:gearBarrier", {
              shield: Math.round(nN.gearCharge),
              max: nN.gearChargeMax,
              power: On(nN.gearIslandPower)
            });
          default:
            return null
        }
      }(eN, nN);
      return null === tN ? null : (0, FV.jsx)(dL.g, {
        children: (0, FV.jsx)("div", {
          className: rO()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === nN.gearChargeState || "outOfCharge" === nN.gearChargeState
          }),
          role: "status",
          children: tN
        })
      })
    }
    const pL = (() => {
      const NN = NN => {
        const nN = NN * Math.PI / 180;
        return `${(40*Math.cos(nN)).toFixed(2)} ${(40*Math.sin(nN)).toFixed(2)}`
      };
      return `M ${NN(160)} A 40 40 0 1 1 ${NN(380)}`
    })();
    class vL {
      constructor(NN) {
        this.onElement = NN, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      ET(NN) {
        let nN = NN.baf2LabelsReset || NN.baf2LabelsIsland !== this.island;
        nN && (this.labels.clear(), this.island = NN.baf2LabelsIsland);
        for (const [eN, tN, ON, VN, uN] of NN.baf2LabelsList) {
          const NN = `${eN},${tN},${ON}`,
            KN = this.labels.get(NN);
          null === VN ? nN = this.labels.delete(NN) || nN : KN && KN.item === VN && (KN.count === uN || KN.count >= 0 && uN >= 0) ? KN.count !== uN && (KN.count = uN, this.writeCount(NN, uN)) : (this.labels.set(NN, {
            key: NN,
            pos: [eN, tN, ON],
            item: VN,
            count: uN
          }), this.writeCount(NN, uN), nN = !0)
        }
        if (this.changes++, nN) {
          this.snapshot = [...this.labels.values()];
          for (const NN of this.listeners) NN()
        }
      }
      bindCount(NN) {
        const nN = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${NN}`;
        let eN = this.countRefs.get(nN);
        return eN || (eN = eN => {
          var tN, ON;
          eN ? (this.countElements.set(nN, eN), this.writeCount(NN, null !== (tN = null === (ON = this.labels.get(NN)) || void 0 === ON ? void 0 : ON.count) && void 0 !== tN ? tN : -1)) : (this.countElements.delete(nN), this.countRefs.delete(nN))
        }, this.countRefs.set(nN, eN)), eN
      }
      setCountWords(NN) {
        this.countWords = NN;
        for (const [nN, eN] of this.labels) this.writePart(`words|${nN}`, NN(eN.count), eN.count)
      }
      writeCount(NN, nN) {
        this.writePart(`bare|${NN}`, VV(nN), nN), this.countElements.has(`words|${NN}`) && this.writePart(`words|${NN}`, this.countWords(nN), nN)
      }
      writePart(NN, nN, eN) {
        const tN = this.countElements.get(NN);
        if (!tN || eN < 0) return;
        const ON = tN.firstChild;
        ON && 3 === ON.nodeType && !ON.nextSibling ? ON.nodeValue !== nN && (ON.nodeValue = nN) : tN.textContent !== nN && (tN.textContent = nN)
      }
      list() {
        return this.snapshot
      }
      at(NN) {
        return this.labels.get(`${NN[0]},${NN[1]},${NN[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      bind(NN) {
        let nN = this.refs.get(NN);
        return nN || (nN = nN => {
          const eN = this.elements.get(NN);
          var tN, ON;
          eN && (null === (tN = this.onElement) || void 0 === tN || tN.call(this, eN, !1));
          nN ? (this.elements.set(NN, nN), null === (ON = this.onElement) || void 0 === ON || ON.call(this, nN, !0)) : (this.elements.delete(NN), this.refs.delete(NN))
        }, this.refs.set(NN, nN)), nN
      }
      onAfterRender(NN, nN, eN, tN) {
        for (const ON of this.snapshot) {
          const VN = this.elements.get(ON.key);
          if (!VN) continue;
          if (tN(ON.key)) {
            (0, vd.g)(VN, !0);
            continue
          }
          const uN = (0, ld.b)(VN, NN, nN, ON.pos, 1.1, 24);
          uN && eN.add(uN, VN, 0, !1)
        }
      }
    }
    const IL = (0, tN.memo)((function(NN) {
        let {
          item: nN
        } = NN;
        return (0, FV.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, FV.jsx)(hO.e, {
            itemName: nN,
            amount: 0
          })
        })
      })),
      SL = (0, tN.memo)((function(NN) {
        let {
          label: nN,
          bindRef: eN,
          countRef: tN,
          wordsRef: ON
        } = NN;
        return (0, FV.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: eN,
          hidden: !0,
          children: [(0, FV.jsx)(IL, {
            item: nN.item
          }), nN.count >= 0 && (0, FV.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, FV.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: ON
            }), (0, FV.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: tN
            })]
          })]
        })
      })),
      kL = (0, tN.memo)((function(NN) {
        let {
          store: nN
        } = NN;
        const {
          t: eN
        } = (0, jO.D)(), [ON, VN] = (0, tN.useState)((() => nN.list()));
        return (0, tN.useEffect)((() => (VN(nN.list()), nN.subscribe((() => {
          VN(nN.list())
        })))), [nN]), (0, tN.useEffect)((() => {
          nN.setCountWords((NN => eN("buildAFactory2Game:labelSiloCount", {
            count: VV(NN)
          })))
        }), [nN, eN]), (0, FV.jsx)("div", {
          className: "Baf2IslandLabels",
          children: ON.map((NN => -2 === NN.count ? null : (0, FV.jsx)(SL, {
            label: NN,
            bindRef: nN.bind(NN.key),
            countRef: nN.bindCount(NN.key),
            wordsRef: nN.bindCount(NN.key, "words")
          }, NN.key)))
        })
      })),
      UL = {
        read: () => !0,
        write: () => {}
      };

    function QL(NN) {
      return `${NN[0]},${NN[1]},${NN[2]}`
    }

    function lL(NN) {
      let [nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN] = NN;
      const LN = void 0 === rN || void 0 === dN ? function(NN) {
        return [Math.floor((NN - 1) / 2), 0]
      }(VN) : [rN, dN];
      return {
        kind: 0 === HN ? "reactor" : "battery",
        box: De([nN, eN, tN], ON, VN, uN, KN, LN),
        formed: 1 === FN,
        level: fN
      }
    }
    class xL {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UL;
        this.guideSetting = NN, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = NN.read()
      }
      ET(NN) {
        var nN;
        const eN = new Map;
        for (const tN of NN.baf2RxPlanList) {
          const NN = lL(tN);
          eN.set(QL(NN.box.ctrl), NN)
        }
        this.plans = eN, this.layouts = new Map((null !== (nN = NN.baf2RxLayouts) && void 0 !== nN ? nN : []).map((NN => {
          let [nN, eN, tN, ON] = NN;
          return [QL([nN, eN, tN]), ON]
        }))), this.predicted.clear(), NN.baf2RxFormedAt && (this.formed = {
          ctrl: NN.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const tN of [...this.startersOff]) {
          const NN = eN.get(tN);
          NN && !NN.formed || this.startersOff.delete(tN)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((NN => this.planByKey(NN)))
      }
      planAt(NN) {
        return this.planByKey(QL(NN))
      }
      predictSize(NN, nN) {
        this.predicted.set(QL(NN), nN), this.changed()
      }
      unpredict(NN) {
        this.predicted.delete(QL(NN)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(NN) {
        var nN;
        const eN = QL(NN);
        return this.predicted.has(eN) ? null : null !== (nN = this.layouts.get(eN)) && void 0 !== nN ? nN : null
      }
      showsStarter(NN) {
        return !this.startersOff.has(QL(NN))
      }
      setStarter(NN, nN) {
        const eN = QL(NN);
        nN ? this.startersOff.delete(eN) : this.startersOff.add(eN), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(NN) {
        this.guide = NN, this.guideSetting.write(NN), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(NN) {
        const nN = this.plans.get(NN);
        if (!nN) return null;
        const eN = this.predicted.get(NN);
        return eN ? {
          ...nN,
          box: ve(nN.box, nN.kind, eN[0], eN[1], eN[2])
        } : nN
      }
      changed() {
        this.version++;
        for (const NN of this.listeners) NN()
      }
    }
    var aL = eN(888),
      PL = eN(42750);

    function EL(NN, nN) {
      const eN = NN.w - 2,
        tN = NN.d - 2;
      return 1 === function(NN, nN, eN, tN) {
        const [ON, VN, uN] = NN;
        if (Number(ON <= 2) + Number(VN <= 2) + Number(uN <= 2) >= 2) return function(NN, nN, eN) {
          return (NN + nN + eN) % 2 === 0 ? 1 : 3
        }(nN, eN, tN);
        const [KN, HN] = ON >= VN && ON >= uN ? [eN, tN] : VN >= uN ? [nN, tN] : [nN, eN];
        return KN % 2 === 0 && HN % 2 === 0 ? 1 : 3
      }([eN, NN.h - 2, tN], nN % eN, Math.floor(nN / (eN * tN)), Math.floor(nN / eN) % tN) ? "rod" : "channel"
    }

    function mL(NN, nN, eN) {
      if ("reactor" !== NN.kind || NN.formed || !nN) return !1;
      const tN = ke(NN.box);
      for (let ON = 0; ON < tN; ON++) {
        const NN = eN(ON);
        if (null !== NN && Je(NN)) return !1
      }
      return !0
    }

    function WL(NN, nN, eN, tN, ON) {
      var VN;
      let uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const KN = Pe(NN.box, nN),
        HN = ze(NN.kind, KN, eN);
      if ("wrong" === HN || "blocked" === HN) return "wrong";
      if (!ON) return null;
      if ("inside" === KN && "reactor" === NN.kind && "Air" === ie(eN)) {
        if (null !== uN) {
          var FN;
          const eN = yr[Cr(uN, Ee(NN.box, nN))];
          return eN && null !== (FN = OH(eN)) && void 0 !== FN ? FN : null
        }
        if (tN) return EL(NN.box, Ee(NN.box, nN))
      }
      if ("missing" !== HN) return null;
      const fN = qe(NN.kind, KN);
      return null === fN ? null : null !== (VN = OH(fN)) && void 0 !== VN ? VN : null
    }
    const zL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function qL(NN, nN, eN) {
      const tN = eN => {
        const tN = nN(xe(NN.box, eN));
        return null !== tN && function(NN, nN) {
          return "reactor" !== NN.kind || nN !== Qe(NN.box) && "inside" !== Pe(NN.box, nN)
        }(NN, eN) && "ok" !== ze(NN.kind, Pe(NN.box, eN), tN)
      };
      if (eN) {
        const VN = ae(NN.box, [Math.floor(eN[0]), Math.floor(eN[1]), Math.floor(eN[2])]);
        if (VN >= 0 && (tN(VN) || (ON = VN, "reactor" === NN.kind && "inside" === Pe(NN.box, ON) && "Air" === nN(xe(NN.box, ON))))) return VN
      }
      var ON;
      const VN = ke(NN.box);
      for (let uN = 0; uN < VN; uN++)
        if (tN(uN)) return uN;
      return -1
    }

    function AL(NN, nN) {
      return Math.floor(nN / (NN.w * NN.d))
    }

    function NB(NN, nN, eN) {
      return eN >= 0 && AL(NN, nN) > AL(NN, eN)
    }

    function nB(NN, nN) {
      return nN >= 0 && NN.h >= 3 && AL(NN, nN) === NN.h - 1
    }

    function eB(NN) {
      const nN = ie(NN);
      return nN === re || "Collider" === nN || "Laser" === nN || nN.startsWith("_Collider ")
    }

    function tB(NN, nN, eN, tN) {
      if (tN(NN)) return null;
      if (!zL.every((nN => {
          let [tN, ON, VN] = nN;
          const uN = eN([NN[0] + tN, NN[1] + ON, NN[2] + VN]);
          return null !== uN && !oe("reactor", uN) && "reactor" !== we(uN)
        }))) return null;
      const ON = ye("reactor").min,
        VN = De([NN[0], NN[1], NN[2]], function(NN, nN) {
          const eN = nN[0] - (NN[0] + .5),
            tN = nN[2] - (NN[2] + .5);
          return Math.abs(eN) >= Math.abs(tN) ? eN >= 0 ? 2 : 4 : tN >= 0 ? 1 : 3
        }(NN, nN), ON, ON, ON, pe("reactor", ON)),
        uN = Qe(VN);
      let KN = !0;
      for (let HN = 0; HN < ke(VN) && KN; HN++) {
        if (HN === uN) continue;
        const NN = xe(VN, HN),
          nN = eN(NN);
        KN = !tN(NN) && (null === nN || !eB(nN))
      }
      return {
        box: VN,
        fits: KN
      }
    }
    const OB = tH,
      VB = "baf2Goal",
      uB = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      KB = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      HB = .4;

    function FB(NN, nN) {
      let [eN, tN, ON] = NN;
      const VN = (0, PL.y)([eN - .02, tN - .02, ON - .02], [eN + 1.02, tN + 1.02, ON + 1.02], .07);
      return nN && (VN.push([
        [eN + .5, tN + 1 + .7, ON + .5],
        [.08, 1.4, .08]
      ]), VN.push([
        [eN + .5, tN + 1 + 1.4 + .2, ON + .5],
        [HB, HB, HB]
      ])), VN
    }

    function fB(NN, nN) {
      let [eN, tN, ON] = nN;
      return NN.isBlockInLoadedChunk(eN, tN, ON) ? NN.blockIdToBlockName(NN.getBlockId(eN, tN, ON)) : null
    }
    let rB = null;
    const dB = new Set;
    let LB = null;

    function BB(NN) {
      rB = NN;
      for (const nN of dB) nN(NN)
    }
    class jB {
      constructor(NN) {
        var nN;
        this.plans = NN, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (nN = NN => {
          var nN, eN;
          this.setGoal(null !== (nN = null === NN || void 0 === NN ? void 0 : NN.goal) && void 0 !== nN ? nN : null, null !== (eN = null === NN || void 0 === NN ? void 0 : NN.startsBattery) && void 0 !== eN && eN)
        }, LB ??= [gO.k.subscribe("setDirectionArrow", (NN => {
          let {
            id: nN,
            position: eN,
            text: tN
          } = NN;
          nN === VB && BB({
            goal: [Math.floor(eN[0]), Math.floor(eN[1]), Math.floor(eN[2])],
            startsBattery: JSON.stringify(null !== tN && void 0 !== tN ? tN : null).includes("arrowStartBattery")
          })
        })), gO.k.subscribe("clearDirectionArrow", (NN => {
          let {
            id: nN
          } = NN;
          null !== nN && nN !== VB || BB(null)
        }))], dB.add(nN), nN(rB), () => {
          dB.delete(nN)
        })
      }
      onAfterRender(NN, nN) {
        const eN = performance.now();
        if (this.cues.length > 0) {
          const nN = .55 + .45 * Math.sin(eN / 1100 * Math.PI * 2);
          for (const eN of this.cues) NN.setGameMesh(eN, {
            visibility: nN
          })
        }
        if (eN - this.lastCheckMs < 150) return;
        this.lastCheckMs = eN;
        const tN = this.plans.all().filter((NN => {
            const [eN, tN, ON] = NN.box.ctrl;
            return (!NN.formed || null !== this.plans.layoutOf(NN.box.ctrl)) && (eN - nN[0]) ** 2 + (tN - nN[1]) ** 2 + (ON - nN[2]) ** 2 <= 2304
          })),
          ON = function(NN, nN) {
            const eN = aL.d.Gr,
              tN = new Map;
            for (const VN of nN) {
              const nN = xe(VN.box, 0),
                uN = xe(VN.box, ke(VN.box) - 1),
                KN = [Math.min(nN[0], uN[0]), Math.min(nN[1], uN[1]), Math.min(nN[2], uN[2])].map((NN => Math.floor(NN / eN))),
                HN = [Math.max(nN[0], uN[0]), Math.max(nN[1], uN[1]), Math.max(nN[2], uN[2])].map((NN => Math.floor(NN / eN)));
              for (let eN = KN[0]; eN <= HN[0]; eN++)
                for (let nN = KN[1]; nN <= HN[1]; nN++)
                  for (let VN = KN[2]; VN <= HN[2]; VN++) {
                    var ON;
                    tN.set(`${eN},${nN},${VN}`, null !== (ON = NN.getChunkVersion(eN, nN, VN)) && void 0 !== ON ? ON : -1)
                  }
            }
            return tN
          }(NN, tN);
        this.plans.getVersion() === this.storeVersion && (function(NN, nN) {
          if (NN.size !== nN.size) return !1;
          for (const [eN, tN] of NN)
            if (nN.get(eN) !== tN) return !1;
          return !0
        }(ON, this.chunkVersions) || eN - this.lastRescanMs < 600) || (this.lastRescanMs = eN, this.storeVersion = this.plans.getVersion(), this.chunkVersions = ON, this.redraw(NN, tN))
      }
      dispose(NN) {
        this.unwatch(), rB = null, this.clearMeshes(NN), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(NN, nN) {
        var eN;
        (null === NN || void 0 === NN ? void 0 : NN.join()) === (null === (eN = this.goal) || void 0 === eN ? void 0 : eN.join()) && nN === this.startsBattery || (this.goal = NN, this.startsBattery = nN, this.storeVersion = -1)
      }
      redraw(NN, nN) {
        const eN = nN => fB(NN, nN),
          tN = new Map,
          ON = [],
          VN = this.plans.guideOn();
        for (const FN of nN) {
          const NN = VN && mL(FN, this.plans.showsStarter(FN.box.ctrl), (NN => eN(xe(FN.box, NN)))),
            nN = "reactor" === FN.kind ? this.plans.layoutOf(FN.box.ctrl) : null,
            uN = VN && !FN.formed ? qL(FN, eN, this.goal) : -1;
          uN >= 0 && ON.push([xe(FN.box, uN), nB(FN.box, uN)]);
          const KN = ke(FN.box);
          for (let ON = 0; ON < KN; ON++) {
            const KN = xe(FN.box, ON),
              HN = eN(KN),
              fN = null === HN ? null : WL(FN, ON, HN, NN, VN, nN);
            if (null !== fN) {
              const NN = "wrong" !== fN && NB(FN.box, ON, uN),
                nN = NN ? `${fN}Dim` : fN;
              let eN = tN.get(nN);
              eN || (eN = {
                draw: {
                  ghost: fN,
                  dim: NN
                },
                list: []
              }, tN.set(nN, eN)), eN.list.push(KN)
            }
          }
        }
        if (VN && this.startsBattery && this.goal) {
          const [NN, nN, ON] = this.goal, VN = [];
          for (const [tN, uN, KN] of uB) {
            const HN = [NN + tN, nN + uN, ON + KN];
            "Air" === eN(HN) && VN.push(HN)
          }
          if (VN.length > 0) {
            var uN;
            const NN = null !== (uN = tN.get("cell")) && void 0 !== uN ? uN : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            NN.list.push(...VN), tN.set("cell", NN)
          }
        }
        const KN = [...tN.keys()].sort(),
          HN = [...KN.map((NN => `${NN}:${tN.get(NN).list.join(";")}`)), `cue:${ON.join(";")}`].join("|");
        if (HN !== this.shownKey) {
          this.shownKey = HN, this.clearMeshes(NN);
          for (const nN of KN) {
            const {
              draw: eN,
              list: ON
            } = tN.get(nN);
            this.meshes.push(this.build(NN, eN, ON))
          }
          for (const [nN, eN] of ON) this.cues.push((0, PL.r)(NN, FB(nN, eN), KB))
        }
      }
      build(NN, nN, eN) {
        let {
          ghost: tN,
          dim: ON
        } = nN;
        const {
          size: VN,
          colour: uN,
          alpha: KN
        } = OB[tN], HN = eN[0], FN = [], fN = [];
        for (const [rN, dN, LN] of eN)(0, PL.m)(FN, fN, [rN - HN[0] + .5, dN - HN[1] + .5, LN - HN[2] + .5], [VN, VN, VN]);
        return NN.createGameMesh({
          positions: FN,
          indices: fN
        }, {
          rgb: uN,
          alpha: KN * (ON ? .3 : 1)
        }, HN)
      }
      clearMeshes(NN) {
        for (const nN of [...this.meshes, ...this.cues]) NN.disposeGameMesh(nN);
        this.meshes = [], this.cues = []
      }
    }
    const TB = [.56, .83, 1],
      hB = [1, .3, .25];
    class RB {
      constructor(NN) {
        this.plans = NN, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(NN, nN, eN) {
        var tN;
        const ON = performance.now();
        if (ON - this.lastCheckMs < 150) return;
        this.lastCheckMs = ON;
        const VN = nN => fB(NN, nN),
          uN = null === (tN = NN.TVN(nN)) || void 0 === tN ? void 0 : tN.name,
          KN = uN && "Reactor Frame" === ie(uN) ? NN.getTargetedBlock() : null,
          HN = KN ? [KN.ZT[0], KN.ZT[1], KN.ZT[2]] : null,
          FN = null !== HN && "Air" === VN(HN) && HN.every(((NN, nN) => Math.abs(NN + .5 - eN[nN]) <= 8)) ? tB(HN, eN, VN, (NN => this.inPlan(NN))) : null,
          fN = FN ? `${FN.box.ctrl.join()}|${FN.box.rot}|${FN.fits}` : "";
        fN !== this.shownKey && this.show(NN, fN, FN)
      }
      dispose(NN) {
        this.clear(NN), this.shownKey = ""
      }
      inPlan(NN) {
        return this.plans.all().some((nN => ae(nN.box, NN) >= 0))
      }
      show(NN, nN, eN) {
        if (this.clear(NN), this.shownKey = nN, !eN) return;
        const {
          box: tN,
          fits: ON
        } = eN, VN = ON ? TB : hB, {
          lo: uN,
          hi: KN
        } = fH(tN);
        this.meshes.push((0, PL.r)(NN, (0, PL.y)(uN, KN, .05), {
          rgb: VN,
          alpha: 1
        }));
        const HN = [],
          FN = xe(tN, 0)[1];
        for (let fN = 0; fN < tN.w * tN.d; fN++) {
          const [NN, , nN] = xe(tN, fN);
          HN.push([
            [NN + .5, FN + .02 + .01, nN + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, PL.r)(NN, HN, {
          rgb: VN,
          alpha: .25
        }))
      }
      clear(NN) {
        for (const nN of this.meshes) NN.disposeGameMesh(nN);
        this.meshes = []
      }
    }
    const XB = "buildAFactory2Game:";

    function YB(NN, nN, eN) {
      const tN = NN => {
          const [eN, tN, ON] = NN.box.ctrl;
          return eN === nN[0] && tN === nN[1] && ON === nN[2]
        },
        ON = NN.find((NN => tN(NN) || ae(NN.box, nN) >= 0));
      if (!ON) return null;
      const VN = function(NN, nN, eN) {
        const {
          w: tN,
          h: ON,
          d: VN
        } = NN.box, uN = "reactor" === NN.kind ? `${XB}rxTitle` : `${XB}batTitle`;
        if (NN.formed) return {
          key: `${XB}lookPlanFormed`,
          kindKey: uN,
          w: tN,
          h: ON,
          d: VN,
          count: 0
        };
        let KN = 0,
          HN = 0;
        for (let fN = 0; fN < ke(NN.box); fN++) {
          const nN = eN(xe(NN.box, fN)),
            tN = null === nN ? "ok" : ze(NN.kind, Pe(NN.box, fN), nN);
          KN += "missing" === tN ? 1 : 0, HN += "wrong" === tN || "blocked" === tN ? 1 : 0
        }
        const FN = function(NN, nN, eN) {
          if (nN < 0 || null === eN) return;
          const tN = Pe(NN.box, nN),
            ON = ze(NN.kind, tN, eN);
          return "blocked" === ON ? `${XB}lookWhy_blocked` : "wrong" === ON ? "ctrl" === tN ? `${XB}lookWhy_ctrl` : `${XB}lookWhy_reactor_${tN}` : void 0
        }(NN, ae(NN.box, nN), eN([nN[0], nN[1], nN[2]]));
        if (KN > 0) return {
          key: `${XB}lookPlanToBuild`,
          kindKey: uN,
          w: tN,
          h: ON,
          d: VN,
          count: KN,
          why: FN
        };
        if (HN > 0) return {
          key: `${XB}lookPlanTakeOut`,
          kindKey: uN,
          w: tN,
          h: ON,
          d: VN,
          count: HN,
          why: FN
        };
        return {
          key: "reactor" === NN.kind ? `${XB}lookPlanNoRods` : `${XB}lookPlanDone`,
          kindKey: uN,
          w: tN,
          h: ON,
          d: VN,
          count: 0
        }
      }(ON, nN, eN);
      return "reactor" === ON.kind && tN(ON) ? {
        ...VN,
        ctrl: !0
      } : VN
    }

    function gB(NN, nN) {
      return NN === nN || null !== NN && null !== nN && NN.key === nN.key && NN.kindKey === nN.kindKey && NN.w === nN.w && NN.h === nN.h && NN.d === nN.d && NN.count === nN.count && NN.why === nN.why && NN.ctrl === nN.ctrl
    }

    function JB() {
      return performance.now()
    }
    class iB {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JB;
        this.now = NN, this.sentAt = void 0, this.sentAt = NN()
      }
      answered() {
        return this.age() > iO.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class wB {
      constructor() {
        this.echoes = []
      }
      add(NN) {
        this.echoes = this.echoes.filter((NN => !NN.answered())), this.echoes.push(NN)
      }
      answered() {
        var NN, nN;
        return null === (NN = null === (nN = this.echoes.at(-1)) || void 0 === nN ? void 0 : nN.answered()) || void 0 === NN || NN
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((NN => NN.answered()))
      }
      age() {
        var NN, nN;
        return null !== (NN = null === (nN = this.echoes.at(-1)) || void 0 === nN ? void 0 : nN.age()) && void 0 !== NN ? NN : null
      }
      clear() {
        this.echoes = []
      }
    }
    class ZB {
      constructor(NN) {
        this.send = NN, this.value = null, this.sent = null, this.echoes = new wB, this.down = !1, this.timer = null
      }
      shown(NN) {
        return null === this.value ? NN : this.down || this.value !== this.sent ? this.value : NN === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), NN) : this.value
      }
      pendingFor(NN) {
        return null !== this.value && this.value === this.sent && NN !== this.value ? this.echoes.age() : null
      }
      assume(NN, nN) {
        this.disarm(), this.down = !1, this.value = NN, this.sent = NN, this.echoes.clear(), this.echoes.add(nN)
      }
      press() {
        this.down = !0
      }
      drag(NN) {
        this.value = NN, this.arm(this.down ? 1e3 : 400)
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
      arm(NN) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), NN)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class bB {
      constructor() {
        this.pending = new Map
      }
      set(NN, nN, eN) {
        var tN;
        const ON = null !== (tN = this.pending.get(NN)) && void 0 !== tN ? tN : {
          on: nN,
          echoes: new wB
        };
        ON.on = nN, ON.echoes.add(eN), this.pending.set(NN, ON)
      }
      shown(NN) {
        let nN = NN;
        for (const [eN, {
            on: tN,
            echoes: ON
          }] of this.pending) 0 !== (NN & eN) === tN && ON.agreeCounts() || ON.answered() ? this.pending.delete(eN) : nN = tN ? nN | eN : nN & ~eN;
        return nN
      }
      pendingMask() {
        let NN = 0;
        for (const nN of this.pending.keys()) NN |= nN;
        return NN
      }
      pendingFor(NN) {
        let nN = null;
        for (const [tN, {
            on: ON,
            echoes: VN
          }] of this.pending) {
          if (void 0 !== NN && 0 !== (NN & tN) === ON) continue;
          const uN = VN.age();
          var eN;
          if (null !== uN) nN = Math.max(null !== (eN = nN) && void 0 !== eN ? eN : 0, uN)
        }
        return nN
      }
      clear() {
        this.pending.clear()
      }
    }
    class GB {
      constructor() {
        this.dims = null, this.echoes = new wB, this.unmet = null
      }
      shown(NN) {
        var nN;
        return this.dims && (sB(this.dims, NN) && this.echoes.agreeCounts() || this.echoes.answered()) && (sB(this.dims, NN) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (nN = this.dims) && void 0 !== nN ? nN : NN
      }
      takeUnmet() {
        const NN = this.unmet;
        return this.unmet = null, NN
      }
      set(NN, nN) {
        this.dims = NN, this.echoes.add(nN)
      }
      pendingFor(NN) {
        return null === this.dims || NN && sB(this.dims, NN) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function sB(NN, nN) {
      return NN[0] === nN[0] && NN[1] === nN[1] && NN[2] === nN[2]
    }
    class cB {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JB;
        this.now = NN, this.taps = new Map
      }
      tap(NN, nN, eN) {
        return !this.busy(NN) && (this.taps.set(NN, {
          at: this.now(),
          done: nN
        }), eN(), !0)
      }
      settle(NN) {
        for (const [nN, eN] of [...this.taps]) eN.done(NN) && this.taps.delete(nN)
      }
      busy(NN) {
        const nN = this.taps.get(NN);
        return !!nN && (!(this.now() - nN.at >= iO.c) || (this.taps.delete(NN), !1))
      }
      busyIds() {
        const NN = new Set;
        for (const nN of [...this.taps.keys()]) this.busy(nN) && NN.add(nN);
        return NN
      }
      clear() {
        this.taps.clear()
      }
    }

    function oB() {
      return performance.now()
    }

    function yB(NN) {
      const nN = NN.baf2RxNeed.map((NN => {
        let [nN, eN] = NN;
        return [nN, eN]
      }));
      return JSON.stringify([NN.baf2RxFormed, nN, NN.baf2RxBad, NN.baf2RxCells])
    }

    function CB(NN, nN) {
      const eN = 0 !== (nN & CN),
        tN = 0 !== (NN.baf2RxFlags & CN);
      return !eN || tN || "running" !== NN.baf2RxState && "idle" !== NN.baf2RxState ? !eN && tN && "scram" === NN.baf2RxState && NN.baf2RxFuel > 0 ? "idle" : NN.baf2RxState : "scram"
    }

    function MB(NN) {
      return JSON.stringify([NN.baf2BatFormed, NN.baf2BatNeed, NN.baf2BatBad])
    }

    function DB(NN) {
      return NN.join(",")
    }
    class pB {
      constructor() {
        this.listeners = new Set
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      notify() {
        for (const NN of this.listeners) NN()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class vB {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(NN, nN) {
        this.lastAt = NN, this.lastUntil = NN + nN
      }
      answered(NN) {
        return this.lastAt >= NN || NN < this.lastUntil
      }
    }
    class IB {
      constructor(NN, nN) {
        this.send = NN, this.now = nN, this.hold = new GB, this.picked = null, this.notTaken = null
      }
      shown(NN) {
        const nN = this.hold.shown(NN);
        if (this.hold.takeUnmet() && this.picked) {
          var eN;
          const {
            plans: nN,
            ctrl: tN,
            at: ON
          } = this.picked;
          this.picked = null, nN.unpredict(tN), null === (eN = this.notTaken) || void 0 === eN || eN.call(this, NN, ON)
        }
        return nN
      }
      pendingFor(NN) {
        return this.hold.pendingFor(NN)
      }
      oL(NN, nN, eN) {
        NN.predictSize(nN, eN), this.picked = {
          plans: NN,
          ctrl: nN,
          at: this.now()
        }, this.send(yN(nN, "plan", ...eN)), this.hold.set(eN, new iB(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class SB {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oB;
        this.plans = NN, this.readInterior = nN, this.sendRequest = eN, this.now = tN, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new bB, this.throttle = void 0, this.oneShots = void 0, this.listeners = new pB, this.redraw = null, this.size = new IB(eN, tN), this.oneShots = new cB(tN), this.throttle = new ZB((NN => this.sendEchoed("throttle", NN)))
      }
      set(NN) {
        !NN.baf2RxOpen && this.raw && DB(this.raw.baf2RxAt) === DB(NN.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(NN), this.dr(NN)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(NN) {
        this.size.notTaken = NN
      }
      resize(NN) {
        this.raw && (this.size.oL(this.plans, this.raw.baf2RxAt, NN), this.dr(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const NN = this.raw.baf2RxAt;
        this.plans.setStarter(NN, !this.plans.showsStarter(NN)), this.dr(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.dr(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.dr(this.raw)
      }
      send(NN) {
        if (this.raw) {
          for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
          this.sendRequest(yN(this.raw.baf2RxAt, NN, ...eN))
        }
      }
      tap(NN, nN) {
        this.raw && this.oneShots.tap(NN, function(NN, nN) {
          if ("start" === NN) return NN => 0 === (NN.baf2RxFlags & CN);
          if ("odConfirm" === NN) return NN => 0 !== (NN.baf2RxFlags & MN);
          const eN = yB(nN);
          return NN => yB(NN) !== eN
        }(NN, this.raw), nN) && ("start" === NN && (this.startedAt = this.now()), this.dr(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(CN, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(NN, nN) {
        if (!this.raw) return;
        const eN = NN === CN ? this.sendEchoed(nN ? "scram" : "start") : this.sendEchoed("od", nN ? 1 : 0);
        this.flags.set(NN, nN, eN), nN && NN === CN && this.throttle.assume(0, eN), this.dr(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(NN) {
        this.throttle.drag(NN), this.raw && this.dr(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.dr(this.raw)
      }
      subscribe(NN) {
        return this.listeners.subscribe(NN)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(NN) {
        for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
        return this.sendRequest(yN(this.raw.baf2RxAt, NN, ...eN)), new iB(this.now)
      }
      dr(NN) {
        var nN;
        this.raw = NN;
        const eN = this.flags.shown(NN.baf2RxFlags),
          tN = {
            ...NN,
            baf2RxFlags: eN,
            baf2RxTarget: this.throttle.shown(NN.baf2RxTarget),
            baf2RxState: CB(NN, eN)
          },
          ON = this.size.shown(tN.baf2RxDims),
          VN = this.throttle.pendingFor(),
          uN = [this.throttle.pendingFor(NN.baf2RxTarget), this.flags.pendingFor(NN.baf2RxFlags), this.size.pendingFor(NN.baf2RxDims)].some((NN => null !== NN)),
          KN = this.oneShots.busyIds(),
          HN = tN.baf2RxAt;
        let FN, fN, rN = null,
          dN = [Math.max(0, ON[0] - 2), Math.max(0, ON[1] - 2), Math.max(0, ON[2] - 2)];
        if (tN.baf2RxFormed) {
          const [NN, nN, eN] = tN.baf2RxDims;
          dN = [Math.max(0, NN - 2), Math.max(0, nN - 2), Math.max(0, eN - 2)], FN = Array.from(tN.baf2RxCells, Number), fN = `${dN.join(",")}:${tN.baf2RxCells}`
        } else {
          var LN;
          const NN = null === (LN = this.plans.planAt(HN)) || void 0 === LN ? void 0 : LN.box,
            nN = NN ? ve(NN, "reactor", ...ON) : De(HN, 1, ...ON, pe("reactor", ON[0])),
            eN = this.readInterior(nN);
          rN = yK(dN, eN), FN = eN, fN = `${dN.join(",")}:${eN.join("")}`
        }(null === (nN = this.looksOf) || void 0 === nN ? void 0 : nN.key) !== fN && (this.looksOf = {
          key: fN,
          looks: IK(dN, FN)
        }), this.view = {
          status: tN,
          dims: ON,
          plan: rN,
          inner: dN,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(HN),
          odConfirmed: this.odConfirmed || 0 !== (tN.baf2RxFlags & kN),
          guide: this.plans.guideOn(),
          throttlePending: null !== VN,
          pendingFlags: this.flags.pendingMask(),
          busy: KN,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (uN || KN.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.dr(this.raw)
        }), 250))
      }
    }
    class kB {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oB;
        this.plans = NN, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new pB, this.redraw = null, this.size = new IB(nN, eN), this.oneShots = new cB(eN)
      }
      set(NN) {
        !NN.baf2BatOpen && this.view && DB(this.view.status.baf2BatAt) === DB(NN.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(NN), this.dr(NN)
      }
      tap(NN, nN) {
        if (!this.view) return;
        const eN = MB(this.view.status);
        this.oneShots.tap(NN, (NN => MB(NN) !== eN), nN) && this.dr(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(NN) {
        this.size.notTaken = NN
      }
      resize(NN) {
        this.view && (this.size.oL(this.plans, this.view.status.baf2BatAt, NN), this.dr(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.dr(this.view.status)
      }
      subscribe(NN) {
        return this.listeners.subscribe(NN)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      dr(NN) {
        const nN = this.size.shown(NN.baf2BatDims),
          eN = this.oneShots.busyIds();
        this.view = {
          status: NN,
          dims: nN,
          capacity: AK(nN, NN.baf2BatDims) ? NN.baf2BatCapacity : UK(...nN),
          guide: this.plans.guideOn(),
          busy: eN
        }, this.listeners.notify(), eN.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.dr(this.view.status)
        }), 250))
      }
    }
    const UB = "buildAFactory2Game:";

    function QB() {
      var NN;
      const nN = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!nN) return null;
      const eN = nN.querySelector(".ExitButton");
      return function(NN, nN) {
        const eN = nN ? nN.left - 8 : NN.right;
        return {
          left: NN.left,
          top: NN.top,
          width: Math.max(0, eN - NN.left),
          height: NN.height
        }
      }(nN.getBoundingClientRect(), null !== (NN = null === eN || void 0 === eN ? void 0 : eN.getBoundingClientRect()) && void 0 !== NN ? NN : null)
    }
    const lB = (0, tN.memo)((function(NN) {
      let {
        store: nN
      } = NN;
      const {
        t: eN
      } = (0, jO.D)(), [ON, VN] = (0, tN.useState)((() => nN.get())), [uN, KN] = (0, tN.useState)((() => performance.now()));
      (0, tN.useEffect)((() => (VN(nN.get()), nN.subscribe((() => {
        VN(nN.get()), KN(performance.now())
      })))), [nN]);
      const {
        alarm: HN,
        boomAt: FN
      } = ON, fN = null !== HN && null !== HN.secs, [rN, dN] = (0, tN.useState)(null);
      (0, tN.useEffect)((() => {
        if (!fN) return;
        dN(QB());
        const NN = setInterval((() => {
          KN(performance.now()), dN(QB())
        }), 250);
        return () => {
          clearInterval(NN)
        }
      }), [fN]);
      const [LN, BN] = (0, tN.useState)(!1);
      return (0, tN.useEffect)((() => {
        if (FN === -1 / 0) return;
        BN(!0);
        const NN = setTimeout((() => {
          BN(!1)
        }), 1300);
        return () => {
          clearTimeout(NN)
        }
      }), [FN]), (0, FV.jsxs)(FV.Fragment, {
        children: [null !== HN && (0, FV.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: eN(HN.hot ? `${UB}rxAlarmSiren` : `${UB}rxAlarmDamaged`, {
            amount: String(HN.damage)
          })
        }), null !== HN && null !== HN.secs && (0, FV.jsx)("div", {
          className: rN ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== rN && void 0 !== rN ? rN : void 0,
          "aria-live": "assertive",
          children: eN(`${UB}rxAlarmCountdown`, {
            amount: String((jN = HN.secs, TN = uN - HN.receivedAt, Math.max(1, Math.ceil(jN - TN / 1e3))))
          })
        }), LN && (0, FV.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var jN, TN
    }));
    class xB {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      ET(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const eN = NN.baf2RxAlarmAt.join(",");
        let tN = this.snapshot.boomAt;
        if (NN.baf2RxAlarmBoom) this.byReactor.delete(eN), tN = nN;
        else if (NN.baf2RxAlarmDamage <= 0) this.byReactor.delete(eN);
        else {
          var ON;
          this.byReactor.set(eN, {
            damage: NN.baf2RxAlarmDamage,
            secs: null !== (ON = NN.baf2RxAlarmSecs) && void 0 !== ON ? ON : null,
            hot: !0 === NN.baf2RxAlarmHot,
            receivedAt: nN
          })
        }
        this.dr(tN)
      }
      retain(NN) {
        let nN = !1;
        for (const eN of [...this.byReactor.keys()]) NN.has(eN) || (this.byReactor.delete(eN), nN = !0);
        nN && this.dr(this.snapshot.boomAt)
      }
      has(NN) {
        return this.byReactor.has(NN)
      }
      get() {
        return this.snapshot
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      dr(NN) {
        let nN = null;
        for (const eN of this.byReactor.values())(!nN || eN.damage > nN.damage) && (nN = eN);
        this.snapshot = {
          alarm: nN,
          boomAt: NN
        };
        for (const eN of this.listeners) eN()
      }
    }
    const aB = {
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

    function PB(NN) {
      return [NN[0], NN[1], NN[2]]
    }

    function EB(NN) {
      return `${NN[0]},${NN[1]},${NN[2]}`
    }
    class mB {
      constructor(NN) {
        if (this.plans = NN, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var NN;
            return {
              active: this.glows.flatMap((NN => {
                let {
                  record: nN
                } = NN;
                return nN ? [nN] : []
              })),
              log: [...null !== (NN = this.devLog) && void 0 !== NN ? NN : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var NN;
        return null !== (NN = this.devLog) && void 0 !== NN ? NN : []
      }
      check(NN, nN, eN) {
        const tN = new Set(nN.map((NN => EB(NN.box.ctrl))));
        for (const uN of function(NN, nN) {
            const eN = [],
              tN = new Map(NN);
            NN.clear();
            for (const ON of nN) {
              const nN = QL(ON.box.ctrl),
                VN = ON.formed ? ON.level : 0;
              NN.set(nN, VN), VN > 0 && 0 === tN.get(nN) && eN.push(ON)
            }
            return eN
          }(this.levels, this.plans.all())) tN.has(EB(uN.box.ctrl)) && this.show(NN, uN, "on", eN);
        const ON = this.plans.lastFormed();
        if (null === ON || ON.receivedAt <= this.flashedAt) return null;
        this.flashedAt = ON.receivedAt;
        const VN = function(NN, nN) {
          var eN;
          const tN = QL(NN);
          return null !== (eN = nN.find((NN => QL(NN.box.ctrl) === tN))) && void 0 !== eN ? eN : null
        }(ON.ctrl, nN);
        return VN && this.show(NN, VN, "formed", eN), VN
      }
      fade(NN, nN) {
        0 !== this.glows.length && (this.glows = this.glows.filter((eN => {
          let {
            mesh: tN,
            glow: ON,
            startMs: VN,
            record: uN
          } = eN;
          const KN = (nN - VN) / aB[ON].ms;
          return KN >= 1 ? (NN.disposeGameMesh(tN), uN && (uN.endMs = nN), !1) : (NN.setGameMesh(tN, {
            visibility: "formed" === ON ? 1 - KN : Math.sin(Math.PI * KN)
          }), !0)
        })))
      }
      dispose(NN) {
        for (const {
            mesh: eN
          }
          of this.glows) NN.disposeGameMesh(eN);
        this.glows = [], this.levels.clear();
        const nN = "undefined" !== typeof window ? window : null;
        (null === nN || void 0 === nN ? void 0 : nN.baf2Glows) === this.devAccessor && delete nN.baf2Glows
      }
      show(NN, nN, eN, tN) {
        const {
          lo: ON,
          hi: VN
        } = fH(nN.box);
        let uN = null;
        this.devLog && (uN = {
          glow: eN,
          ctrl: PB(nN.box.ctrl),
          lo: PB(ON),
          hi: PB(VN),
          startMs: tN,
          endMs: null
        }, this.devLog.push(uN), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(NN, eN, (0, PL.y)(ON, VN, aB[eN].thick)),
          glow: eN,
          startMs: tN,
          record: uN
        })
      }
      build(NN, nN, eN) {
        const tN = (0, PL.r)(NN, eN, {
          rgb: aB[nN].colour,
          alpha: 1
        });
        return NN.setGameMesh(tN, {
          visibility: 0
        }), tN
      }
    }
    const WB = 1 / .6,
      zB = {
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
        blendMode: LK.g.Standard,
        soft: !0
      },
      qB = {
        ...zB,
        size: [.25, .4],
        count: 2
      };

    function AB(NN) {
      return {
        colours: [NN, NN],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: LK.g.Add,
        soft: !1
      }
    }
    const Nj = AB([150, 225, 255]),
      nj = AB([185, 145, 255]),
      ej = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function tj(NN) {
      const nN = wn[NN];
      return null === nN.fuelSlot || zn(nN) ? ej.includes(NN) ? nj : Nj : zB
    }
    const Oj = {
        kind: "smokePuff"
      },
      Vj = [.2, .025, .2];

    function uj(NN, nN) {
      const [
        [eN, tN, ON],
        [VN, uN, KN]
      ] = NN.colours;
      return {
        texture: NN.soft ? Oj : "square_particle",
        capacity: nN,
        minLifeTime: NN.life[0] / WB,
        maxLifeTime: NN.life[1] / WB,
        minEmitPower: NN.power[0] * WB,
        maxEmitPower: NN.power[1] * WB,
        minSize: NN.size[0],
        maxSize: NN.size[1],
        emitRate: 0,
        gravity: [0, NN.lift * WB * WB, 0],
        dir1: [-NN.spread, 1, -NN.spread],
        dir2: [NN.spread, 1, NN.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [eN, tN, ON, NN.alpha],
          maxColor: [VN, uN, KN, NN.alpha]
        }, {
          timeFraction: 1,
          minColor: [eN, tN, ON, 0],
          maxColor: [VN, uN, KN, 0]
        }],
        blendMode: NN.blendMode
      }
    }
    class Kj {
      constructor(NN) {
        this.fixed = NN, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(NN, nN, eN) {
        var tN;
        if (eN === this.lastFrame) return !1;
        this.lastFrame = eN;
        const ON = this.at;
        ON[0] = nN[0] + .5, ON[1] = nN[1] + 1.025, ON[2] = nN[2] + .5;
        const VN = null !== (tN = this.fixed) && void 0 !== tN ? tN : KN() ? qB : zB;
        let uN = this.particles.get(VN);
        return uN || (uN = NN.createParticles(function(NN) {
          return uj(NN, Math.ceil(12 * NN.count * NN.life[1]) + NN.count)
        }(VN), {
          pos: ON,
          half: Vj
        }), this.particles.set(VN, uN)), uN.moveTo(ON), uN.emit(VN.count), !0
      }
      dispose() {
        for (const NN of this.particles.values()) NN.stop();
        this.particles.clear()
      }
    }
    class Hj {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(NN) {
        this.indexed = !0;
        for (const nN of hn) {
          const eN = tj(nN);
          for (let tN = 1; tN <= 4; tN++) {
            const ON = NN.blockNameToBlockId(`${nN}|meta|rot${tN}|Running`, !0);
            if (null === ON) continue;
            let VN = this.pufferIndexByStyle.get(eN);
            void 0 === VN && (VN = this.pufferList.push(new Kj(eN === zB ? null : eN)) - 1, this.pufferIndexByStyle.set(eN, VN)), this.pufferIndexById[ON] = VN + 1
          }
        }
      }
      onAfterRender(NN, nN) {
        this.indexed || this.index(NN);
        const eN = performance.now(),
          tN = 0 === this.lastMs ? 0 : Math.min(eN - this.lastMs, 250) / 1e3;
        this.lastMs = eN, this.frame++, NN.particlesEnabled() ? (this.scan(NN, nN), this.puff(NN, tN)) : this.sources = []
      }
      dispose() {
        for (const NN of this.pufferList) NN.dispose();
        this.sources = [], this.found = []
      }
      scan(NN, nN) {
        0 === this.scanRow && (this.origin = [Math.floor(nN[0]) - 12, Math.floor(nN[1]) - 6, Math.floor(nN[2]) - 12]);
        const eN = Math.min(this.scanRow + 16, 325),
          [tN, ON, VN] = this.origin,
          uN = this.hits;
        uN.length = 0;
        for (let KN = this.scanRow; KN < eN; KN++) {
          const nN = tN + KN % 25,
            eN = ON + Math.floor(KN / 25);
          NN.scanBlocks(nN, eN, VN, nN + 1, eN + 1, VN + 25, this.pufferIndexById, uN)
        }
        for (let KN = 0; KN < uN.length; KN += 4) {
          const NN = uN[KN + 3];
          this.found.push({
            pos: [uN[KN], uN[KN + 1], uN[KN + 2]],
            zf: NN,
            puffer: this.pufferList[this.pufferIndexById[NN] - 1]
          })
        }
        this.scanRow = eN, 325 === eN && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(NN, nN) {
        const eN = this.sources.length;
        if (0 !== eN) {
          this.budget = Math.min(this.budget + Math.min(eN / 1.2, 12) * nN, 2);
          for (let nN = 0; nN < eN && this.budget >= 1; nN++) {
            const nN = this.sources[this.cursor % eN];
            this.cursor = (this.cursor + 1) % eN, NN.getBlockId(nN.pos[0], nN.pos[1], nN.pos[2]) === nN.zf && (nN.puffer.puff(NN, nN.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Fj = {
        ...AB([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      fj = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function rj(NN) {
      return 0 === NN.spots.length ? 0 : Math.min(1 * NN.level, 4)
    }

    function dj(NN) {
      return 0 === NN.glass.length ? 0 : Math.min(.75 * NN.level, 3)
    }

    function Lj(NN) {
      return `${NN.ctrl.join(",")}:${NN.rot}:${NN.cu},${NN.cv}:${NN.w},${NN.h},${NN.d}`
    }

    function Bj(NN, nN) {
      const eN = nN.w - 2,
        tN = nN.h - 2,
        ON = nN.d - 2,
        VN = [];
      for (let uN = 0; uN < eN * tN * ON; uN++) {
        const KN = uN % eN,
          HN = Math.floor(uN / eN) % ON,
          FN = Math.floor(uN / (eN * ON));
        if (KN > 0 && KN < eN - 1 && HN > 0 && HN < ON - 1 && FN > 0 && FN < tN - 1) continue;
        const fN = xe(nN, me(nN, uN)),
          rN = fB(NN, fN);
        if (null !== rN && "Fuel Rod" === ie(rN))
          for (const nN of fj) {
            const eN = [fN[0] + nN[0], fN[1] + nN[1], fN[2] + nN[2]];
            Tj(NN, eN) && VN.push(hj(eN, nN))
          }
      }
      return VN
    }

    function jj(NN, nN) {
      const {
        lo: eN,
        hi: tN
      } = fH(nN), ON = [];
      for (let VN = eN[0]; VN < tN[0]; VN++)
        for (let nN = eN[1]; nN < tN[1]; nN++) {
          const uN = VN === eN[0] || VN === tN[0] - 1 || nN === eN[1] || nN === tN[1] - 1 ? 1 : Math.max(1, tN[2] - 1 - eN[2]);
          for (let KN = eN[2]; KN < tN[2]; KN += uN) {
            const uN = [VN, nN, KN];
            if (!Tj(NN, uN)) continue;
            const HN = VN === eN[0] ? fj[1] : VN === tN[0] - 1 ? fj[0] : KN === eN[2] ? fj[5] : KN === tN[2] - 1 ? fj[4] : nN === eN[1] ? fj[3] : fj[2];
            ON.push(hj(uN, HN))
          }
        }
      return ON
    }

    function Tj(NN, nN) {
      const eN = fB(NN, nN);
      return null !== eN && "Reactor Glass" === ie(eN)
    }

    function hj(NN, nN) {
      return [
        [NN[0] + .5 + .55 * nN[0], NN[1] + .5 + .55 * nN[1], NN[2] + .5 + .55 * nN[2]],
        [0 === nN[0] ? .4 : .02, 0 === nN[1] ? .4 : .02, 0 === nN[2] ? .4 : .02]
      ]
    }
    class Rj {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(NN, nN, eN, tN) {
        const ON = [],
          VN = new Set;
        for (const FN of nN) {
          var uN, KN, HN;
          const {
            box: nN
          } = FN;
          if ("reactor" !== FN.kind || FN.level <= 0 || (nN.ctrl[0] - eN[0]) ** 2 + (nN.ctrl[1] - eN[1]) ** 2 + (nN.ctrl[2] - eN[2]) ** 2 > 576) continue;
          const fN = Lj(nN);
          VN.add(fN);
          let rN = this.spots.get(fN);
          if ((!rN || tN - rN.at > 3e3) && (rN = {
              at: tN,
              spots: Bj(NN, nN),
              glass: jj(NN, nN)
            }, this.spots.set(fN, rN)), 0 === rN.spots.length && 0 === rN.glass.length) continue;
          const dN = this.sparking.find((NN => NN.key === fN));
          ON.push({
            key: fN,
            level: FN.level,
            spots: rN.spots,
            glass: rN.glass,
            budget: null !== (uN = null === dN || void 0 === dN ? void 0 : dN.budget) && void 0 !== uN ? uN : 0,
            cursor: null !== (KN = null === dN || void 0 === dN ? void 0 : dN.cursor) && void 0 !== KN ? KN : 0,
            glassBudget: null !== (HN = null === dN || void 0 === dN ? void 0 : dN.glassBudget) && void 0 !== HN ? HN : 0
          })
        }
        for (const FN of this.spots.keys()) VN.has(FN) || this.spots.delete(FN);
        this.sparking = ON
      }
      emit(NN, nN, eN) {
        var tN;
        if (0 === this.sparking.length || !NN.particlesEnabled() || eN === this.lastFrame) return;
        this.lastFrame = eN;
        let ON = 0,
          VN = 0;
        for (const BN of this.sparking) ON += rj(BN), VN += dj(BN);
        const uN = ON > 8 ? 8 / ON : 1,
          KN = VN > 6 ? 6 / VN : 1;
        let HN, FN = null,
          fN = null;
        for (const BN of this.sparking) BN.budget = Math.min(BN.budget + rj(BN) * uN * nN, 2), BN.budget >= 1 && (!FN || BN.budget > FN.budget) && (FN = BN), BN.glassBudget = Math.min(BN.glassBudget + dj(BN) * KN * nN, 2), BN.glassBudget >= 1 && (!fN || BN.glassBudget > fN.glassBudget) && (fN = BN);
        if (FN) FN.budget--, HN = FN.spots[FN.cursor++ % FN.spots.length];
        else {
          if (!fN) return;
          fN.glassBudget--, HN = fN.glass[Math.floor(Math.random() * fN.glass.length)]
        }
        const [rN, dN] = HN, LN = null !== (tN = this.emitter) && void 0 !== tN ? tN : this.create(NN, rN, dN);
        LN.moveTo(rN, dN), LN.emit(Fj.count)
      }
      dispose() {
        var NN;
        null === (NN = this.emitter) || void 0 === NN || NN.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(NN, nN, eN) {
        const tN = Math.ceil(14 * Fj.count * Fj.life[1]) + Fj.count;
        return this.emitter = NN.createParticles(uj(Fj, tN), {
          pos: nN,
          half: eN
        }), this.emitter
      }
    }
    const Xj = [2, 3.2],
      Yj = 1 / 3,
      gj = 1 / .6,
      Jj = {
        texture: Oj,
        capacity: Math.ceil(18 * Xj[1]) + 4,
        minLifeTime: Xj[0] / gj,
        maxLifeTime: Xj[1] / gj,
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
        blendMode: LK.g.Standard
      };
    class ij {
      constructor(NN) {
        this.plans = NN, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Rj, this.frame = 0, this.outline = new mB(NN)
      }
      onAfterRender(NN, nN, eN) {
        const tN = performance.now(),
          ON = 0 === this.lastMs ? 0 : Math.min(tN - this.lastMs, 250) / 1e3;
        if (this.lastMs = tN, this.outline.fade(NN, tN), this.puff(NN, ON, eN), this.sparks.emit(NN, ON, this.frame++), tN - this.lastCheckMs < 150) return;
        this.lastCheckMs = tN;
        const VN = this.plans.all().filter((NN => NN.formed && wj(NN.box.ctrl, eN) <= 4096));
        this.plumes = VN.filter((NN => "reactor" === NN.kind && NN.level > 0)).map((NN => ({
          box: NN.box,
          level: NN.level
        }))), this.updateHums(NN, nN, VN, eN), this.sparks.update(NN, VN, eN, tN), this.chimeFormed(NN, nN, VN, tN)
      }
      dispose(NN) {
        var nN;
        this.outline.dispose(NN), null === (nN = this.steam) || void 0 === nN || nN.dispose(), this.steam = null, this.sparks.dispose();
        for (const eN of this.hums.values()) eN.stop();
        this.hums.clear()
      }
      chimeFormed(NN, nN, eN, tN) {
        const ON = this.outline.check(NN, eN, tN);
        ON && NN.playSound(nN, "exp_levelup", .6, 1, {
          lV: [ON.box.ctrl[0] + .5, ON.box.ctrl[1], ON.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(NN, nN, eN) {
        const tN = this.plumes;
        if (0 === tN.length || !NN.particlesEnabled()) return void(this.plumeBudget = 0);
        const ON = tN.reduce(((NN, nN) => NN + 3 * nN.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + ON * nN, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let VN = this.plumeCursor % (ON / 3);
        this.plumeCursor++;
        let uN = tN[0];
        for (const rN of tN) {
          if (VN < rN.level) {
            uN = rN;
            break
          }
          VN -= rN.level
        }
        const {
          lo: KN,
          hi: HN
        } = fH(uN.box);
        if (function(NN, nN, eN) {
            const tN = Math.max(NN[0] - eN[0], 0, eN[0] - nN[0]),
              ON = Math.max(NN[2] - eN[2], 0, eN[2] - nN[2]);
            return Math.hypot(tN, eN[1] - nN[1], ON)
          }(KN, HN, eN) < 6 && Math.random() > Yj) return;
        const FN = [(KN[0] + HN[0]) / 2, HN[1] + .05, (KN[2] + HN[2]) / 2],
          fN = [(HN[0] - KN[0]) / 2 - .5, .05, (HN[2] - KN[2]) / 2 - .5];
        this.steam ??= NN.createParticles(Jj, {
          pos: FN,
          half: fN
        }), this.steam.moveTo(FN, fN), this.steam.emit(1)
      }
      updateHums(NN, nN, eN, tN) {
        const ON = new Map;
        for (const uN of eN) "reactor" === uN.kind && uN.level > 0 && wj(uN.box.ctrl, tN) <= 576 && ON.set(`${VN=uN.box.ctrl,`${VN[0]},${VN[1]},${VN[2]}`}:${uN.level}`, uN);
        var VN;
        for (const [uN, KN] of this.hums) ON.has(uN) || (KN.stop(), this.hums.delete(uN));
        for (const [uN, KN] of ON) {
          if (this.hums.has(uN)) continue;
          const {
            lo: eN,
            hi: tN
          } = fH(KN.box), ON = [(eN[0] + tN[0]) / 2, eN[1], (eN[2] + tN[2]) / 2], VN = NN.playSound(nN, "rocketEngineLoop", .08 + .06 * KN.level, .55, {
            lV: ON,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          VN && this.hums.set(uN, VN)
        }
      }
    }

    function wj(NN, nN) {
      return (NN[0] - nN[0]) ** 2 + (NN[1] - nN[1]) ** 2 + (NN[2] - nN[2]) ** 2
    }
    class Zj {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      ET(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const tN = [NN.baf2BombAt[0], NN.baf2BombAt[1], NN.baf2BombAt[2]],
          ON = NN.baf2BombR;
        if (NN.baf2BombBoom) {
          const NN = Math.hypot(nN[0] - tN[0], nN[1] - tN[1], nN[2] - tN[2]);
          this.dr({
            fuse: null,
            blast: {
              at: tN,
              r: ON,
              receivedAt: eN,
              fL: NN,
              flash: NN <= 3 * ON
            }
          })
        } else this.dr({
          ...this.snapshot,
          fuse: NN.baf2BombMs > 0 ? {
            at: tN,
            r: ON,
            endsAt: eN + NN.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      dr(NN) {
        this.snapshot = NN;
        for (const nN of this.listeners) nN()
      }
    }
    const bj = (0, tN.memo)((function(NN) {
      var nN;
      let {
        store: eN
      } = NN;
      const {
        t: ON
      } = (0, jO.D)(), [VN, uN] = (0, tN.useState)((() => eN.get())), [KN, HN] = (0, tN.useState)((() => performance.now()));
      (0, tN.useEffect)((() => (uN(eN.get()), eN.subscribe((() => {
        uN(eN.get()), HN(performance.now())
      })))), [eN]);
      const {
        fuse: FN,
        blast: fN
      } = VN;
      (0, tN.useEffect)((() => {
        if (!FN) return;
        const NN = setInterval((() => {
          HN(performance.now())
        }), 250);
        return () => {
          clearInterval(NN)
        }
      }), [FN]);
      const [rN, dN] = (0, tN.useState)(!1);
      (0, tN.useEffect)((() => {
        if (null === fN || void 0 === fN || !fN.flash) return;
        dN(!0);
        const NN = setTimeout((() => {
          dN(!1)
        }), 2500);
        return () => {
          clearTimeout(NN)
        }
      }), [fN]);
      const LN = FN ? function(NN, nN) {
        return NN.endsAt <= nN ? 0 : Math.ceil((NN.endsAt - nN) / 1e3)
      }(FN, KN) : 0;
      return (0, FV.jsxs)(FV.Fragment, {
        children: [LN > 0 && (0, FV.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: ON("buildAFactory2Game:bombCountdown", {
            amount: String(LN),
            radius: String(null !== (nN = null === FN || void 0 === FN ? void 0 : FN.r) && void 0 !== nN ? nN : 0)
          })
        }), rN && (0, FV.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Gj(NN) {
      const nN = Math.min(4, Math.max(1, NN / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * NN / 4)),
        capSpread: Math.min(5 * NN / 8, 24 * nN),
        capThick: 6 * nN,
        stemHalfWidth: 3 * nN,
        puffScale: nN
      }
    }
    class sj {
      constructor() {
        this.held = !1
      }
      hold(NN) {
        NN.getCameraFar() < 1e3 && (NN.setCameraFar(1e3), this.held = !0)
      }
      release(NN) {
        this.held && (this.held = !1, NN.setCameraFar(null))
      }
    }
    const cj = 1 / .6,
      oj = [.2, .1, .2],
      yj = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Cj = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: LK.g.Standard,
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
      Mj = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: LK.g.Standard,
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
      Dj = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: LK.g.Standard,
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
      pj = {
        texture: Oj,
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
        blendMode: LK.g.Add
      };
    class vj {
      constructor(NN) {
        this.store = NN, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new sj, this.timers = []
      }
      onAfterRender(NN, nN) {
        const eN = performance.now(),
          tN = 0 === this.lastMs ? 0 : Math.min(eN - this.lastMs, 250) / 1e3;
        this.lastMs = eN;
        const {
          fuse: ON,
          blast: VN
        } = this.store.get();
        null !== VN && VN !== this.shownBlast && (this.shownBlast = VN, this.startBlast(NN, nN, VN, eN));
        const uN = NN.particlesEnabled();
        null !== ON && ON.endsAt > eN && uN ? this.emitBeacon(NN, ON, tN, eN) : this.beaconBudget = 0, null !== this.cloud && (eN - this.cloud.startMs > 33e3 ? this.disposeCloud(NN) : (this.far.hold(NN), uN && this.emitCloud(NN, tN, eN)))
      }
      dispose(NN) {
        var nN;
        null === (nN = this.beacon) || void 0 === nN || nN.dispose(), this.beacon = null, this.disposeCloud(NN);
        for (const eN of this.timers) clearTimeout(eN);
        this.timers.length = 0
      }
      emitBeacon(NN, nN, eN, tN) {
        const ON = nN.endsAt - tN < 5e3 ? 350 : 1e3,
          VN = .5 + .5 * Math.sin(2 * Math.PI * tN / ON);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * VN * eN, 4), this.beaconBudget < 1) return;
        const uN = Math.floor(this.beaconBudget);
        this.beaconBudget -= uN;
        const [KN, HN, FN] = nN.at, fN = [KN + .5, HN + 1.1, FN + .5];
        this.beacon ??= NN.createParticles(pj, {
          pos: fN,
          half: oj
        }), this.beacon.moveTo(fN), this.beacon.emit(uN)
      }
      startBlast(NN, nN, eN, tN) {
        var ON;
        null === (ON = this.beacon) || void 0 === ON || ON.dispose(), this.beacon = null, this.disposeCloud(NN);
        const VN = (0, rK.isMobile)() ? .5 : 1;
        this.streams = [Cj, Mj, Dj].map((NN => {
          const nN = Math.round(NN.count * VN);
          return {
            spec: NN,
            particles: null,
            rate: nN / ((NN.toMs - NN.fromMs) / 1e3),
            budget: 0,
            left: nN
          }
        })), this.cloud = {
          blast: eN,
          startMs: tN
        };
        const uN = Math.max(.25, 1 - eN.fL / (6 * eN.r)),
          KN = eN.fL / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [eN, tN, ON] of yj) Sj(NN, nN, eN, uN * tN, ON)
        }), KN))
      }
      emitCloud(NN, nN, eN) {
        const {
          blast: tN,
          startMs: ON
        } = this.cloud, VN = eN - ON, [uN, KN, HN] = tN.at, FN = Gj(tN.r);
        for (const fN of this.streams) {
          const {
            spec: eN
          } = fN;
          if (fN.left <= 0 || VN < eN.fromMs) continue;
          fN.budget += fN.rate * nN;
          const ON = Math.min(Math.floor(fN.budget), fN.left);
          if (ON < 1) continue;
          fN.budget -= ON, fN.left -= ON;
          const rN = fN.particles ??= this.createStream(NN, eN, tN);
          if (eN === Cj) {
            const NN = FN.stemHalfWidth;
            rN.moveTo([uN, KN + 1, HN], [NN, 1, NN])
          } else if (eN === Mj) {
            const NN = FN.capSpread * Math.min(1, (VN - eN.fromMs) / 3e3),
              nN = Math.sqrt(Math.random()),
              tN = 2 * Math.random() * Math.PI,
              ON = Math.cos(tN) * nN,
              fN = Math.sin(tN) * nN,
              dN = uN + ON * NN,
              LN = HN + fN * NN,
              BN = FN.capThick,
              jN = KN + FN.capHeight + BN * (1 - nN * nN) * 2;
            rN.setDirections([.7 * ON, .05, .7 * fN], [ON, .2, fN]), rN.moveTo([dN, jN, LN], [BN, BN, BN])
          } else {
            this.ringAngle += 2.39996;
            const NN = Math.cos(this.ringAngle),
              nN = Math.sin(this.ringAngle);
            rN.setDirections([NN, .05, nN], [NN, .1, nN]), rN.moveTo([uN + 2 * NN, KN + .5, HN + 2 * nN], [0, .5, 0])
          }
          rN.emit(ON)
        }
      }
      createStream(NN, nN, eN) {
        const {
          r: tN
        } = eN, ON = Math.max(nN.life[0], tN / 25), VN = nN === Dj ? [.9 * ON, ON] : nN.life, uN = Gj(tN), KN = nN === Dj ? 1 : uN.puffScale, HN = {
          texture: Oj,
          capacity: nN.count + 4,
          minLifeTime: VN[0] / cj,
          maxLifeTime: VN[1] / cj,
          minSize: nN.size[0] * KN,
          maxSize: nN.size[1] * KN,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, nN.gravity * cj * cj, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: nN.from[0],
            maxColor: nN.from[1]
          }, {
            timeFraction: .6,
            minColor: Ij(nN.from[0], nN.to[0]),
            maxColor: Ij(nN.from[1], nN.to[1])
          }, {
            timeFraction: 1,
            minColor: nN.to[0],
            maxColor: nN.to[1]
          }],
          blendMode: nN.blend
        };
        if (nN === Cj) {
          const NN = uN.capHeight / ((VN[0] + VN[1]) / 2);
          HN.minEmitPower = .9 * NN * cj, HN.maxEmitPower = 1.05 * NN * cj, HN.dir1 = [-.1, 1, -.1], HN.dir2 = [.1, 1, .1]
        } else nN === Mj ? (HN.minEmitPower = 1.2, HN.maxEmitPower = 2, HN.dir1 = [-1, .05, -1], HN.dir2 = [1, .2, 1]) : (HN.minEmitPower = 39.583333333333336, HN.maxEmitPower = 41.66666666666667, HN.dir1 = [1, 0, 0], HN.dir2 = [1, 0, 0]);
        return NN.createParticles(HN, {
          pos: eN.at
        })
      }
      disposeCloud(NN) {
        for (const eN of this.streams) {
          var nN;
          null === (nN = eN.particles) || void 0 === nN || nN.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(NN)
      }
    }

    function Ij(NN, nN) {
      return [(NN[0] + nN[0]) / 2, (NN[1] + nN[1]) / 2, (NN[2] + nN[2]) / 2, .75 * NN[3]]
    }

    function Sj(NN, nN, eN, tN, ON) {
      try {
        NN.playSound(nN, eN, tN, ON)
      } catch (VN) {
        console.error(VN)
      }
    }
    const kj = {
        capacity: 720,
        perS: 100
      },
      Uj = {
        capacity: 320,
        perS: 44
      };
    class Qj {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(NN, nN) {
        this.zone = {
          centre: [...NN.centre],
          r: NN.r,
          band: NN.band ? [NN.band[0], NN.band[1]] : void 0
        }, this.endsAt = nN
      }
      stop() {
        this.zone = null
      }
      ET(NN, nN) {
        const {
          baf2FalloutMs: eN,
          baf2FalloutAt: tN,
          baf2FalloutR: ON,
          baf2FalloutY: VN
        } = NN;
        eN > 0 && tN && void 0 !== ON ? this.start({
          centre: tN,
          r: ON,
          band: VN
        }, nN + eN) : this.stop()
      }
      perS(NN, nN, eN) {
        const tN = this.zone;
        if (!tN) return 0;
        const ON = this.endsAt - NN;
        return ON <= 0 ? (this.zone = null, 0) : tN.band && (nN[1] < tN.band[0] || nN[1] > tN.band[1]) || Math.hypot(nN[0] - tN.centre[0], nN[2] - tN.centre[2]) > tN.r ? 0 : eN.perS * Math.min(1, ON / 5e3)
      }
    }
    const lj = [5, 7],
      xj = [24, 8, 24],
      aj = .5,
      Pj = 1 / .6,
      Ej = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class mj {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rK.isMobile)();
        this.state = new Qj, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(NN) {
          return NN ? Uj : kj
        }(NN)
      }
      startFallout(NN, nN) {
        this.state.start(NN, nN)
      }
      stopFallout() {
        this.state.stop()
      }
      ET(NN) {
        this.state.ET(NN, performance.now())
      }
      onAfterRender(NN, nN) {
        var eN;
        const tN = performance.now(),
          ON = 0 === this.lastMs ? 0 : Math.min(tN - this.lastMs, 250) / 1e3;
        this.lastMs = tN;
        const VN = this.state.perS(tN, nN, this.tier);
        if (VN <= 0 || !NN.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + VN * ON, VN / 4);
        const uN = Math.floor(this.budget);
        if (uN < 1) return;
        this.budget -= uN;
        const KN = this.at;
        KN[0] = nN[0], KN[1] = nN[1] + 12, KN[2] = nN[2];
        const HN = null !== (eN = this.systems) && void 0 !== eN ? eN : this.create(NN, KN),
          FN = this.amounts;
        FN[0] = 0, FN[1] = 0;
        for (let fN = 0; fN < uN; fN++) FN[Math.random() < .3 ? 1 : 0]++;
        for (let fN = 0; fN < HN.length; fN++) FN[fN] > 0 && (HN[fN].moveTo(KN, xj), HN[fN].emit(FN[fN]))
      }
      dispose() {
        for (const nN of null !== (NN = this.systems) && void 0 !== NN ? NN : []) {
          var NN;
          nN.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(NN, nN) {
        return this.systems = Ej.map((eN => {
          let {
            rgba: [tN, ON, VN, uN],
            share: KN
          } = eN;
          const HN = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * KN),
            minLifeTime: lj[0] / Pj,
            maxLifeTime: lj[1] / Pj,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [aj, -1, aj],
            colorGradients: [{
              timeFraction: 0,
              minColor: [tN, ON, VN, 0]
            }, {
              timeFraction: .15,
              minColor: [tN, ON, VN, uN]
            }, {
              timeFraction: .8,
              minColor: [tN, ON, VN, uN]
            }, {
              timeFraction: 1,
              minColor: [tN, ON, VN, 0]
            }],
            blendMode: LK.g.Standard
          };
          return NN.createParticles(HN, {
            pos: nN,
            half: xj
          })
        })), this.systems
      }
    }
    const Wj = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function zj(NN) {
      const nN = /\|rot(\d)/.exec(NN);
      return Wj[nN ? Number(nN[1]) : 1]
    }
    var qj = eN(740),
      Aj = eN(42688);
    const NT = new Set(qj.m);

    function nT(NN) {
      if (-2 !== NN.count) return null;
      const nN = zN(NN.item);
      return null !== nN && NT.has(nN) ? nN : null
    }

    function eT(NN) {
      const {
        width: nN,
        height: eN
      } = (0, Aj.f)(NN).hitBoxDimensions;
      return .55 / Math.max(nN, eN)
    }

    function tT(NN, nN, eN) {
      if (!eN) return !1;
      const tN = NN[0] + .5 - nN[0],
        ON = NN[1] + .5 - nN[1],
        VN = NN[2] + .5 - nN[2];
      return tN * tN + ON * ON + VN * VN <= 576
    }

    function OT(NN, nN) {
      return Math.atan2(NN[0], NN[2]) + Math.PI + nN
    }

    function VT(NN, nN) {
      const eN = 2 * Math.PI;
      return (NN + eN * nN / 1e4) % eN
    }
    class uT {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = NN, this.now = nN, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = NN.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(NN, nN) {
        if (0 === this.farms.size) return;
        const eN = this.now(),
          tN = Number.isNaN(this.frameMs) ? 0 : Math.min(eN - this.frameMs, 100);
        this.frameMs = eN, eN - this.checkedMs >= 1e3 && (this.checkedMs = eN, this.check(NN, nN));
        for (const ON of this.farms.values()) ON.shown && ON.running && null !== ON.model && tN > 0 && (ON.spin = VT(ON.spin, tN), ON.model.setPose(ON.feet, OT(ON.front, ON.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const NN of this.farms.values()) this.drop(NN);
        this.farms.clear()
      }
      sync() {
        const NN = new Set;
        for (const nN of this.labels.list()) {
          const eN = nT(nN);
          if (null === eN) continue;
          NN.add(nN.key);
          const tN = this.farms.get(nN.key);
          if ((null === tN || void 0 === tN ? void 0 : tN.mob) === eN) continue;
          tN && this.drop(tN);
          const [ON, VN, uN] = nN.pos;
          this.farms.set(nN.key, {
            pos: nN.pos,
            feet: [ON + .5, VN + 1, uN + .5],
            mob: eN,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [nN, eN] of this.farms) NN.has(nN) || (this.drop(eN), this.farms.delete(nN));
        this.checkedMs = -1 / 0
      }
      check(NN, nN) {
        for (const eN of this.farms.values()) {
          const [tN, ON, VN] = eN.pos, uN = fB(NN, eN.pos);
          null !== uN && ie(uN) === lN && tT(eN.pos, nN, "Air" === fB(NN, [tN, ON + 1, VN])) ? (eN.running = uN.endsWith("|Running"), eN.front = zj(uN), null === eN.model && (eN.model = NN.createMobModel(eN.mob, eT(eN.mob)), null === eN.model) || (eN.model.setPose(eN.feet, OT(eN.front, eN.spin)), eN.shown || (eN.model.setVisible(!0), eN.shown = !0))) : (eN.shown && null !== eN.model && eN.model.setVisible(!1), eN.shown = !1)
        }
      }
      drop(NN) {
        var nN;
        null === (nN = NN.model) || void 0 === nN || nN.dispose(), NN.model = null, NN.shown = !1
      }
    }
    class KT {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(NN) {
        var nN;
        this.island = NN.baf2ColIsland, this.islandSite = (nN = NN.baf2ColSite) && 8 === nN.length ? {
          spawnXZ: [nN[0], nN[1]],
          coreXZ: [nN[2], nN[3]],
          minXZ: [nN[4], nN[5]],
          maxXZ: [nN[6], nN[7]]
        } : null, this.views = NN.baf2ColList.map((NN => ({
          entry: fn(NN)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(NN) {
        this.status = NN, this.emit()
      }
      onOpen(NN) {
        this.openHeld = NN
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
        return this.views.map((NN => NN.entry))
      }
      entryAtRoot(NN) {
        var nN;
        return null === (nN = this.views.find((nN => {
          let {
            entry: eN
          } = nN;
          return eN.focus[0] === NN[0] && eN.focus[1] === NN[1] + 1 && eN.focus[2] === NN[2]
        }))) || void 0 === nN ? void 0 : nN.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(NN, nN) {
        return jH(this.entries(), NN, nN)
      }
      lookSource() {
        return {
          handles: NN => Vt(NN) >= 0 || ut(NN),
          line: (NN, nN) => this.lookLine(NN, nN),
          version: () => this.beamsVersion
        }
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const NN of this.listeners) NN()
      }
    }
    const HT = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((NN => NN / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((NN => [NN, NN + 1, NN + 2, NN, NN + 2, NN + 3]))
    };

    function FT(NN, nN, eN, tN, ON, VN, uN) {
      let KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const HN = Math.cos(KN),
        FN = Math.sin(KN),
        fN = NN.positions.length / 3,
        {
          positions: rN,
          indices: dN
        } = HT;
      for (let LN = 0; LN < rN.length; LN += 3) {
        const KN = rN[LN] * ON,
          fN = rN[LN + 2] * uN;
        NN.positions.push(nN + KN * HN + fN * FN, eN + rN[LN + 1] * VN, tN - KN * FN + fN * HN)
      }
      for (const LN of dN) NN.indices.push(fN + LN)
    }

    function fT(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return nN < 1 ? {
        rgb: NN,
        alpha: nN
      } : {
        rgb: NN,
        alpha: 1,
        opaque: !0
      }
    }
    class rT {
      constructor(NN, nN) {
        this.style = NN, this.perSource = nN, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(NN) {
        this.sources = NN, 0 === NN.length && (this.budget = 0)
      }
      kr(NN, nN, eN) {
        const tN = this.sources.length;
        if (0 !== tN) {
          var ON, VN;
          this.budget = Math.min(this.budget + (ON = tN, VN = this.perSource, Math.min(ON * VN, cH) * nN), 2);
          for (let nN = 0; nN < tN && this.budget >= 1; nN++) {
            const nN = this.sources[this.cursor % tN];
            this.cursor = (this.cursor + 1) % tN;
            if (!(Math.max(Math.abs(nN.x - eN[0]), Math.abs(nN.y - eN[1]), Math.abs(nN.z - eN[2])) > 32)) return this.puff(NN, nN), void this.budget--
          }
        }
      }
      dispose() {
        var NN;
        null === (NN = this.particles) || void 0 === NN || NN.dispose(), this.particles = null, this.sources = []
      }
      puff(NN, nN) {
        let {
          x: eN,
          y: tN,
          z: ON,
          h: VN,
          faces: uN
        } = nN;
        const KN = function(NN, nN, eN, tN, ON) {
            const [VN, uN, KN] = ON[Math.floor(Math.random() * ON.length)], HN = .04, FN = (NN, nN, eN) => NN > 0 ? nN + eN + HN : NN < 0 ? nN - HN : nN + .1, fN = (NN, nN, eN) => NN > 0 ? nN + eN + HN : NN < 0 ? nN - HN : nN + eN - .1, rN = [FN(VN, NN, 1), FN(uN, nN, tN), FN(KN, eN, 1)], dN = [fN(VN, NN, 1), fN(uN, nN, tN), fN(KN, eN, 1)];
            return {
              pos: [(rN[0] + dN[0]) / 2, (rN[1] + dN[1]) / 2, (rN[2] + dN[2]) / 2],
              half: [(dN[0] - rN[0]) / 2, (dN[1] - rN[1]) / 2, (dN[2] - rN[2]) / 2],
              out: [VN, uN, KN]
            }
          }(eN, tN, ON, VN, uN),
          {
            style: HN
          } = this,
          FN = this.particles ??= NN.createParticles(uj(HN, Math.ceil(HN.count * cH * HN.life[1]) + 4), KN);
        FN.moveTo(KN.pos, KN.half);
        const [fN, rN, dN] = KN.out, LN = HN.spread;
        FN.setDirections([fN - LN, .6 + rN, dN - LN], [fN + LN, 1 + rN, dN + LN]), FN.emit(HN.count)
      }
    }
    const dT = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class LT {
      constructor() {
        this.green = new rT(yH.green, GH), this.pink = new rT(yH.pink, sH), this.colliders = [], this.lastMs = 0
      }
      setSources(NN) {
        this.colliders = NN;
        const nN = [],
          eN = [];
        for (const tN of NN) {
          const [NN, ON, VN] = tN.focus;
          nN.push({
            x: NN,
            y: ON - 1,
            z: VN,
            h: 2,
            faces: dT
          });
          for (let nN = 0; nN < 4; nN++) {
            if (!tN.live[nN]) continue;
            const [NN, ON, VN] = Ft(tN.focus, nN, Ae.LASER_D), [uN, , KN] = Ht[nN], HN = dT.filter((NN => NN[0] !== uN || NN[2] !== KN || 0 !== NN[1]));
            eN.push({
              x: NN,
              y: ON,
              z: VN,
              h: 1,
              faces: HN
            })
          }
        }
        this.green.setSources(nN), this.pink.setSources(eN)
      }
      onAfterRender(NN) {
        const nN = performance.now(),
          eN = 0 === this.lastMs ? 0 : Math.min(nN - this.lastMs, 250) / 1e3;
        if (this.lastMs = nN, 0 === this.colliders.length || !NN.particlesEnabled()) return;
        const tN = NN.getCameraPosition();
        this.green.kr(NN, eN, tN), this.pink.kr(NN, eN, tN)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const BT = 1.04,
      jT = fT([1, 120 / 255, 220 / 255]),
      TT = fT([1, .25, .25], .35);
    class hT {
      constructor(NN) {
        this.store = NN, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new LT
      }
      onAfterRender(NN) {
        this.store.version() !== this.builtVersion && this.rebuild(NN);
        const nN = performance.now();
        for (const eN of this.beams) {
          const tN = 1 + .35 * Math.sin(nN / 700 * Math.PI * 2 + eN.phase);
          NN.setGameMesh(eN.mesh, {
            scale: [eN.alongX ? 1 : tN, tN, eN.alongX ? tN : 1]
          })
        }
        this.glow.onAfterRender(NN)
      }
      dispose(NN) {
        this.clear(NN), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(NN) {
        this.clear(NN), this.builtVersion = this.store.version();
        const nN = [];
        for (const {
            entry: eN
          }
          of this.store.colliders()) eN.on && eN.live.some(Boolean) && (this.addBeams(NN, eN), nN.push(eN)), eN.blockers.length > 0 && this.addMarkers(NN, eN);
        this.glow.setSources(nN)
      }
      addBeams(NN, nN) {
        const [eN, tN, ON] = nN.focus, VN = bH - .25, uN = (.25 + bH) / 2;
        for (let KN = 0; KN < 4; KN++) {
          if (!nN.live[KN]) continue;
          const [HN, , FN] = Ht[KN], fN = 0 !== HN, rN = {
            positions: [],
            indices: []
          };
          FT(rN, 0, 0, 0, fN ? VN : .2, .2, fN ? .2 : VN);
          const dN = [eN + .5 + HN * uN, tN + .5, ON + .5 + FN * uN],
            LN = NN.createGameMesh(rN, jT, dN);
          this.meshes.push(LN), this.beams.push({
            mesh: LN,
            alongX: fN,
            phase: KN * Math.PI / 2
          })
        }
      }
      addMarkers(NN, nN) {
        const eN = nN.blockers[0],
          tN = {
            positions: [],
            indices: []
          };
        for (const [ON, VN, uN] of nN.blockers) FT(tN, ON - eN[0] + .5, VN - eN[1] + .5, uN - eN[2] + .5, BT, BT, BT);
        this.meshes.push(NN.createGameMesh(tN, TT, eN))
      }
      clear(NN) {
        for (const nN of this.meshes) NN.disposeGameMesh(nN);
        this.meshes = [], this.beams = []
      }
    }
    const RT = [.56, .83, 1],
      XT = [1, .73, .08],
      YT = [1, .25, .25],
      gT = [.85, .85, .85],
      JT = [.3, .45, .6];

    function iT(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const uN = ON / 2,
        KN = ON + VN;
      for (const HN of [-uN, uN])
        for (const ON of [-uN, uN]) FT(NN, nN, eN + HN, tN + ON, KN, VN, VN), FT(NN, nN + HN, eN, tN + ON, VN, KN, VN), FT(NN, nN + HN, eN + ON, tN, VN, VN, KN)
    }

    function wT(NN) {
      return nN => NN.isBlockInLoadedChunk(nN[0], nN[1], nN[2]) && 0 === NN.getBlockId(nN[0], nN[1], nN[2])
    }

    function ZT(NN) {
      return NN.map((NN => {
        let {
          free: nN,
          blocked: eN,
          gaps: tN,
          supports: ON
        } = NN;
        return `${nN.join(";")}|${eN.join(";")}|${tN.join(";")}|${ON.join(";")}`
      })).join("/")
    }

    function bT(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const VN = nN[0],
        uN = {
          positions: [],
          indices: []
        };
      for (const [KN, HN, FN] of nN) iT(uN, KN - VN[0] + .5, HN - VN[1] + .5, FN - VN[2] + .5, tN, ON);
      return NN.createGameMesh(uN, eN, VN)
    }
    class GT {
      constructor(NN) {
        this.store = NN, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(NN, nN, eN) {
        var tN;
        const ON = null === (tN = NN.TVN(nN)) || void 0 === tN ? void 0 : tN.name;
        if (ON !== nt && ON !== Nt) return void("" !== this.shownKey && this.show(NN, "", []));
        const VN = performance.now();
        if (VN - this.lastCheckMs >= 200 && (this.lastCheckMs = VN, ON === nt ? this.check(NN, eN) : this.preview(NN, eN)), this.pulses.length > 0) {
          const nN = 1 + .12 * Math.sin(VN / 1e3 * 1.25 * Math.PI * 2),
            eN = [nN, nN, nN];
          for (const tN of this.pulses) NN.setGameMesh(tN, {
            scale: eN
          })
        }
      }
      dispose(NN) {
        this.clear(NN), this.shownKey = ""
      }
      check(NN, nN) {
        const eN = wT(NN),
          tN = [];
        for (const {
            entry: VN
          }
          of this.store.colliders()) {
          VN.focus.every(((NN, eN) => Math.abs(NN + .5 - nN[eN]) <= Ae.GHOST_REACH)) && tN.push(ZH(VN, eN))
        }
        const ON = ZT(tN);
        ON !== this.shownKey && this.show(NN, ON, tN)
      }
      preview(NN, nN) {
        const eN = NN.getTargetedBlock(),
          tN = eN ? [eN.ZT[0], eN.ZT[1], eN.ZT[2]] : null,
          ON = null !== tN && tN.every(((NN, eN) => Math.abs(NN + .5 - nN[eN]) <= 8)),
          VN = this.store.site(),
          uN = ON && VN ? function(NN, nN, eN) {
            const tN = Kt(NN);
            if (!tN.every(nN)) return null;
            const ON = dt(NN, eN);
            return {
              column: tN,
              spots: ZH({
                focus: tN[1],
                lasers: [!1, !1, !1, !1],
                open: ON,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, nN),
              fits: ON.filter(Boolean).length >= Ae.MIN_SPOTS
            }
          }(tN, wT(NN), VN) : null,
          KN = uN ? [uN.spots] : [],
          HN = uN ? `preview ${tN.join(",")}|${uN.fits}|${ZT(KN)}` : "";
        var FN, fN;
        HN !== this.shownKey && this.show(NN, HN, KN, null !== (FN = null === uN || void 0 === uN ? void 0 : uN.column) && void 0 !== FN ? FN : [], null === (fN = null === uN || void 0 === uN ? void 0 : uN.fits) || void 0 === fN || fN)
      }
      show(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          ON = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(NN), this.shownKey = nN, tN.length > 0 && this.meshes.push(bT(NN, tN, fT(ON ? gT : YT)));
        for (const {
            free: VN,
            blocked: uN,
            gaps: KN,
            supports: HN
          }
          of eN) {
          for (const [nN, eN, tN] of VN) {
            const ON = {
              positions: [],
              indices: []
            };
            iT(ON, 0, 0, 0);
            const VN = NN.createGameMesh(ON, fT(RT), [nN + .5, eN + .5, tN + .5]);
            this.meshes.push(VN), this.pulses.push(VN)
          }
          uN.length > 0 && this.meshes.push(bT(NN, uN, fT(XT))), KN.length > 0 && this.meshes.push(bT(NN, KN, fT(YT), 1.06, .07)), HN.length > 0 && this.meshes.push(bT(NN, HN, fT(JT)))
        }
      }
      clear(NN) {
        for (const nN of this.meshes) NN.disposeGameMesh(nN);
        this.meshes = [], this.pulses = []
      }
    }
    class sT {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(NN) {
        if (!NN.baf2TermOpen) return !1;
        NN.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [nN, eN] of NN.baf2TermItems) eN > 0 ? this.stored.set(nN, eN) : this.stored.delete(nN);
        if (NN.baf2TermHeld && (this.held = new Map(NN.baf2TermHeld)), this.pending = this.pending.filter((nN => nN.seq > NN.baf2TermAcked)), this.silos = NN.baf2TermSilos, this.readOnly = NN.baf2TermReadOnly, this.pocket = !0 === NN.baf2TermPocket, NN.baf2TermReset) this.resort();
        else {
          const NN = new Set(this.order);
          for (const nN of this.stored.keys()) NN.has(nN) || this.order.push(nN)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((NN, nN) => this.amount(nN) - this.amount(NN) || NN.localeCompare(nN))), this.changed()
      }
      take(NN, nN) {
        const eN = Kn(NN, this.amount(nN));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: nN,
          amount: eN,
          put: !1
        }), this.recents = [nN, ...this.recents.filter((NN => NN !== nN))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: NN,
          baf2TerminalItem: nN
        }
      }
      put(NN, nN) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: nN,
          amount: Kn(NN, this.heldAmount(nN)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: NN,
          baf2TerminalItem: nN
        }
      }
      putAll() {
        this.seq++;
        for (const NN of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: NN,
          amount: this.heldAmount(NN),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(NN) {
        var nN;
        let eN = null !== (nN = this.stored.get(NN)) && void 0 !== nN ? nN : 0;
        for (const tN of this.pending) tN.item === NN && (eN += tN.put ? tN.amount : -tN.amount);
        return Math.max(0, eN)
      }
      heldAmount(NN) {
        var nN;
        let eN = null !== (nN = this.held.get(NN)) && void 0 !== nN ? nN : 0;
        for (const tN of this.pending) tN.put && tN.item === NN && (eN -= tN.amount);
        return Math.max(0, eN)
      }
      heldItems() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((nN => nN === NN || this.heldAmount(nN) > 0))
      }
      items() {
        return this.order.filter((NN => this.amount(NN) > 0))
      }
      recent() {
        return this.recents.filter((NN => this.amount(NN) > 0))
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
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      changed() {
        this.version++;
        for (const NN of this.listeners) NN()
      }
    }
    var cT = eN(42639);
    const oT = {
      isBlock: NN => void 0 !== GN.j[NN],
      harvestType: NN => {
        var nN;
        return null === (nN = GN.j[NN]) || void 0 === nN ? void 0 : nN.harvestType
      },
      harvestLevel: NN => {
        var nN;
        return null === (nN = GN.j[NN]) || void 0 === nN ? void 0 : nN.harvestLevel
      },
      dropsNothing: NN => {
        var nN;
        return null === (null === (nN = GN.j[NN]) || void 0 === nN ? void 0 : nN.drops)
      },
      displayName: NN => {
        var nN;
        return null === (nN = cu.s[NN]) || void 0 === nN ? void 0 : nN.displayName
      },
      description: NN => {
        var nN;
        return null === (nN = cu.s[NN]) || void 0 === nN ? void 0 : nN.description
      },
      harvests: NN => {
        var nN;
        return null === (nN = cu.s[NN]) || void 0 === nN ? void 0 : nN.harvests
      },
      level: NN => {
        var nN;
        return null === (nN = cu.s[NN]) || void 0 === nN ? void 0 : nN.level
      }
    };

    function yT(NN, nN, eN) {
      return function(NN, nN, eN, tN) {
        var ON, VN;
        const uN = nN.split("|")[0],
          KN = NN.isBlock(nN) ? nN : NN.isBlock(uN) ? uN : null;
        if (null === KN || "rock" !== NN.harvestType(KN) || NN.dropsNothing(KN) && !st.has(uN)) return null;
        const HN = eN && "rock" === NN.harvests(eN) ? null !== (ON = NN.level(eN)) && void 0 !== ON ? ON : 0 : null,
          FN = null !== (VN = null !== tN && void 0 !== tN ? tN : NN.harvestLevel(KN)) && void 0 !== VN ? VN : 0;
        return (null !== HN ? FN <= HN : 0 === NN.harvestLevel(KN)) ? null : Xt(NN, FN)
      }(oT, NN, nN, eN)
    }

    function CT(NN, nN) {
      return function(NN, nN, eN) {
        if (nN === Rt[0]) return [(0, QN.Re)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, QN.S.whiteUiText)];
        const tN = eN.split("|")[0],
          ON = NN.isBlock(tN) ? NN.displayName(tN) : void 0,
          VN = "string" === typeof ON ? ON : ON && "translationKey" in ON ? `$t(${ON.translationKey})` : tN;
        return [(0, QN.Re)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: VN
          }
        }, QN.S.whiteUiText), (0, QN.Re)({
          translationKey: `item:${(0,QN.nf)(nN)}`
        }, QN.S.yellowUiText)]
      }(oT, NN, nN)
    }
    const MT = "buildAFactory2Game:";
    const DT = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function pT(NN) {
      return NN.endsWith(" Ore")
    }
    const vT = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      IT = [],
      ST = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: vT,
        plan: null,
        atomic: IT
      },
      kT = "buildAFactory2Game:",
      UT = new Set(["Splitter", "Sorting Gate"]),
      QT = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class lT {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = NN, this.planAt = nN, this.tierOf = eN, this.zf = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = ST, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(NN, nN, eN) {
        var tN, ON, VN;
        let uN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const KN = null !== (tN = null === (ON = NN.TVN(nN)) || void 0 === ON ? void 0 : ON.name) && void 0 !== tN ? tN : null,
          HN = NN.isPlayerCrouching(nN),
          FN = 0 === eN ? null : this.resolve(NN, eN),
          fN = null !== FN && null !== uN && UT.has(FN.rootName) && function(NN, nN) {
            return QT.some((eN => {
              let [tN, ON] = eN;
              const VN = NN.getBlockId(nN[0] + tN, nN[1], nN[2] + ON);
              return 0 !== VN && "Express Belt" === NN.getMetaInfo(VN).rootName
            }))
          }(NN, uN),
          rN = this.updatePlan(0 === eN ? null : uN),
          dN = this.tierOf(),
          LN = null === uN ? null : (0, cT.h)(eN),
          BN = null !== LN && null !== uN && (0, cT.l)(function(NN) {
            return (nN, eN, tN) => NN.getBlockId(nN, eN, tN)
          }(NN), uN[0], uN[1], uN[2], LN),
          jN = this.readAfloat(NN, eN, uN);
        if (eN === this.zf && BN === this.missesMaker && jN === this.afloat && KN === this.held && HN === this.crouching && fN === this.express && dN === this.tier && !rN && (!this.targetsLive || !this.liveMoved(uN))) return;
        this.zf = eN, this.missesMaker = BN, this.afloat = jN, this.held = KN, this.crouching = HN, this.express = fN;
        const TN = fN && FN ? function(NN) {
          if (null === NN.info) return null;
          return NN.express ??= {
            ...NN.info,
            detail: `${kT}lookKeepsUpExpress`,
            detailItem: null
          }, NN.express
        }(FN) : null !== FN && BN && null !== LN ? this.besideMaker(FN, eN, LN) : null !== FN && jN ? this.hanging(FN) : null !== (VN = null === FN || void 0 === FN ? void 0 : FN.info) && void 0 !== VN ? VN : null;
        this.tier = dN;
        const hN = FN && TN ? function(NN, nN) {
          var eN, tN;
          const ON = GN.j[NN];
          if (!NN.endsWith(" Ore") || "rock" !== (null === ON || void 0 === ON ? void 0 : ON.harvestType) || 0 === ON.harvestLevel) return null;
          const VN = null !== (eN = ON.harvestLevel) && void 0 !== eN ? eN : 0,
            uN = nN ? cu.s[nN] : void 0;
          if ("rock" === (null === uN || void 0 === uN ? void 0 : uN.harvests) && (null !== (tN = uN.level) && void 0 !== tN ? tN : 0) >= VN) return null;
          const KN = (HN = VN, Xt(oT, HN));
          var HN;
          if (null === KN) return null;
          const FN = (0, lO.c)(KN),
            fN = /^[AEIOU]/.test(KN) ? "An" : "";
          if ("rock" === (null === uN || void 0 === uN ? void 0 : uN.harvests) && nN) return {
            key: `${kT}lookToolTooWeak${fN}`,
            held: (0, lO.c)(nN),
            needed: FN
          };
          return {
            key: KN === Rt[0] ? `${kT}lookNeedAnyPickaxe` : `${kT}lookNeedPickaxe${fN}`,
            held: null,
            needed: FN
          }
        }(FN.rootName, KN) : null;
        this.targetsLive = !0 === (null === FN || void 0 === FN ? void 0 : FN.live) && null !== uN;
        let RN = null;
        this.targetsLive && FN && uN && this.live && (this.livePos[0] = uN[0], this.livePos[1] = uN[1], this.livePos[2] = uN[2], this.liveVersion = this.live.version(), RN = this.live.line(FN.rootName, uN));
        const XN = null === TN ? vT : function(NN, nN, eN) {
            const tN = function(NN, nN, eN) {
              const tN = Ze(NN);
              if (null === tN) return null;
              const ON = `${MT}lookPortMode_${tN}`,
                VN = yt(nN);
              if (VN && eN) return {
                mode: null,
                detail: ON,
                next: `${MT}lookWrenchPickUp`,
                nextState: null
              };
              const uN = be(NN),
                KN = null === uN ? null : Ze(uN);
              return null === KN ? {
                mode: null,
                detail: ON,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: ON,
                next: VN ? `${MT}lookWrenchNext` : `${MT}lookPortWrench`,
                nextState: `${MT}lookPortState_${KN}`
              }
            }(NN, nN, eN);
            if (null !== tN) return tN;
            const ON = Et(NN, nN, eN);
            return null === ON.mode && null === ON.next ? vT : ON
          }(NN.blockIdToBlockName(eN), KN, HN),
          YN = this.plan,
          gN = FN && TN ? this.rowsOf(FN.rootName, dN) : IT,
          JN = this.snapshot;
        if (!(null === TN ? !JN.visible : JN.visible && TN === JN.info && (iN = hN, wN = JN.tool, iN === wN || null !== iN && null !== wN && iN.key === wN.key && iN.held === wN.held && iN.needed === wN.needed) && function(NN, nN) {
            return NN === nN || null !== NN && null !== nN && NN.key === nN.key && JSON.stringify([NN.params, NN.keys]) === JSON.stringify([nN.params, nN.keys])
          }(RN, JN.live) && function(NN, nN) {
            return NN.mode === nN.mode && NN.detail === nN.detail && NN.next === nN.next && NN.nextState === nN.nextState
          }(XN, JN.wrench) && gB(YN, JN.plan) && gN === JN.atomic)) {
          var iN, wN;
          this.snapshot = null === TN ? {
            ...JN,
            visible: !1
          } : {
            info: TN,
            visible: !0,
            tool: hN,
            live: RN,
            wrench: XN,
            plan: YN,
            atomic: gN
          };
          for (const NN of this.listeners) NN()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = ST, this.zf = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(NN, nN, eN) {
        if (null === eN || 0 === nN || !KN() || !pT(this.resolve(NN, nN).rootName)) return !1;
        const tN = `${eN[0]},${eN[1]},${eN[2]},${nN}`,
          ON = performance.now();
        return tN === this.afloatKey && ON - this.afloatAt < xT ? this.afloat : (this.afloatKey = tN, this.afloatAt = ON, function(NN, nN) {
          for (const [eN, tN, ON] of DT) {
            const VN = nN(NN[0] + eN, NN[1] + tN, NN[2] + ON);
            if (void 0 === VN || null !== VN && !pT(VN)) return !1
          }
          return !0
        }(eN, ((nN, eN, tN) => function(NN, nN, eN, tN) {
          if (!NN.isBlockInLoadedChunk(nN, eN, tN)) return;
          const ON = NN.getBlockId(nN, eN, tN);
          return 0 === ON ? null : NN.getMetaInfo(ON).rootName
        }(NN, nN, eN, tN))))
      }
      liveMoved(NN) {
        var nN;
        const {
          livePos: eN
        } = this;
        return null === NN || NN[0] !== eN[0] || NN[1] !== eN[1] || NN[2] !== eN[2] || (null === (nN = this.live) || void 0 === nN ? void 0 : nN.version()) !== this.liveVersion
      }
      updatePlan(NN) {
        const nN = null === NN ? "" : NN.join(","),
          eN = performance.now();
        if (nN === this.planPos && eN - this.planMs < 250) return !1;
        this.planPos = nN, this.planMs = eN;
        const tN = null === NN ? null : this.planAt([NN[0], NN[1], NN[2]]),
          ON = !gB(tN, this.plan);
        return this.plan = tN, ON
      }
      besideMaker(NN, nN, eN) {
        let {
          info: tN
        } = NN;
        if (null === tN) return null;
        let ON = this.besideMakerById.get(nN);
        if (void 0 === ON) {
          const NN = "cryo" === eN ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          ON = {
            ...tN,
            detail: `${kT}${NN}`,
            detailItem: null
          }, this.besideMakerById.set(nN, ON)
        }
        return ON
      }
      hanging(NN) {
        let {
          info: nN,
          rootName: eN
        } = NN;
        if (null === nN) return null;
        let tN = this.afloatByRoot.get(eN);
        return void 0 === tN && (tN = {
          ...nN,
          detail: `${kT}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(eN, tN)), tN
      }
      rowsOf(NN, nN) {
        if (null === nN) return IT;
        const eN = `${NN}|${nN}`;
        let tN = this.rowsByKey.get(eN);
        if (void 0 === tN) {
          const ON = function(NN, nN) {
            var eN;
            if (!(NN in wn)) return [];
            const tN = null !== (eN = Zn[NN]) && void 0 !== eN ? eN : [],
              ON = new Map;
            for (const uN of ZV(NN, nN))
              if ((tN.includes(uN) || wV(uN.output) && JV(uN.output) > tn(NN)) && JV(uN.output) <= nN) {
                var VN;
                const NN = null !== (VN = ON.get(uN.output)) && void 0 !== VN ? VN : [];
                NN.push(uN.input), ON.set(uN.output, NN)
              } return GV([...ON], (NN => {
              let [nN] = NN;
              return -JV(nN)
            })).map((NN => {
              let [nN, eN] = NN;
              return {
                output: nN,
                inputs: eN
              }
            }))
          }(NN, nN);
          tN = ON.length > 0 ? ON : IT, this.rowsByKey.set(eN, tN)
        }
        return tN
      }
      resolve(NN, nN) {
        const {
          rootId: eN,
          rootName: tN
        } = NN.getMetaInfo(nN), ON = (0, Ke.k)(tN) ? nN : eN;
        let VN = this.byRootId.get(ON);
        const uN = KN();
        if (void 0 === VN || VN.nuclear !== uN) {
          var HN;
          const eN = function(NN) {
            return bt(oT, NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN)
          }(tN, NN.blockIdToBlockName(nN));
          VN = {
            info: eN,
            rootName: tN,
            live: null !== eN && !0 === (null === (HN = this.live) || void 0 === HN ? void 0 : HN.handles(tN)),
            nuclear: uN
          }, this.byRootId.set(ON, VN)
        }
        return VN
      }
    }
    const xT = 500;
    const aT = (0, tN.memo)((function(NN) {
        var nN, eN;
        let {
          store: ON
        } = NN;
        const {
          t: VN
        } = (0, jO.D)(), [uN, KN] = (0, tN.useState)((() => ON.get()));
        (0, tN.useEffect)((() => (KN(ON.get()), ON.subscribe((() => {
          KN(ON.get())
        })))), [ON]);
        const {
          openInGameMenuName: HN,
          openEverythingMenuName: FN,
          isTouchScreen: fN
        } = (0, HO.s)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: rN,
          tool: dN,
          live: LN,
          wrench: BN,
          atomic: jN
        } = uN, TN = uN.visible && null === HN && null === FN;
        if (null === rN) return null;
        const hN = null !== BN.detail ? VN(BN.detail) : null !== (nN = uN.plan) && void 0 !== nN && nN.ctrl ? VN("buildAFactory2Game:lookPlanCtrl") : null !== rN.detail ? VN(rN.detail, null === rN.detailItem ? void 0 : {
          item: VN(rN.detailItem)
        }) : null;
        return (0, FV.jsxs)("div", {
          className: rO()("Baf2LookTarget", {
            Visible: TN
          }),
          "aria-hidden": !TN,
          children: [(0, FV.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: VN(rN.name)
          }), null !== uN.plan && (0, FV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: VN(uN.plan.key, {
              kind: VN(uN.plan.kindKey),
              w: String(uN.plan.w),
              h: String(uN.plan.h),
              d: String(uN.plan.d),
              count: String(uN.plan.count)
            })
          }), void 0 !== (null === (eN = uN.plan) || void 0 === eN ? void 0 : eN.why) && (0, FV.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: VN(uN.plan.why)
          }), null !== BN.mode && (0, FV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: VN(BN.mode)
          }), null !== dN ? (0, FV.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: VN(dN.key, {
              item: VN(dN.needed),
              held: null === dN.held ? "" : VN(dN.held)
            })
          }) : null !== LN ? (0, FV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: VN(LN.key, CH(VN, LN))
          }) : null !== hN && (0, FV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: hN
          }), jN.length > 0 && (0, FV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: VN("buildAFactory2Game:lookAtomicRecipes", {
              list: jN.map((NN => {
                let {
                  output: nN,
                  inputs: eN
                } = NN;
                const tN = eN.length > 1 ? ` ${VN("buildAFactory2Game:recipeMore",{count:String(eN.length-1)})}` : "";
                return `${VN((0,lO.c)(eN[0]))}${tN} \u2192 ${VN((0,lO.c)(nN))}`
              })).join(", ")
            })
          }), null !== BN.next && (0, FV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: VN(BN.next, {
              state: null === BN.nextState ? "" : VN(BN.nextState),
              use: VN(fN ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      PT = [],
      ET = [
        [0, -1, 0]
      ];

    function mT(NN) {
      const nN = [NN];
      for (let eN = 1; eN <= 4; eN++) eN > 1 && nN.push(`${NN}|meta|rot${eN}`), nN.push(`${NN}|meta|rot${eN}|Running`);
      return nN
    }

    function WT(NN, nN) {
      return [Math.floor(NN[0] / nN), Math.floor(NN[1] / nN), Math.floor(NN[2] / nN)]
    }

    function zT(NN, nN, eN) {
      return `${NN},${nN},${eN}`
    }

    function qT(NN) {
      const nN = NN.split("|")[0];
      if (!ee(nN)) return PT;
      const eN = wn[nN];
      if (En(eN)) return ET;
      const tN = zj(NN);
      return mn(eN) ? [
        [-tN[0], -tN[1], -tN[2]]
      ] : dO(eN) ? function(NN, nN) {
        const eN = NN[0] - 2 * nN[0],
          tN = NN[2] - 2 * nN[2],
          ON = [];
        for (let VN = -1; VN <= 1; VN++)
          for (let nN = -1; nN <= 1; nN++) ON.push([eN + VN, NN[1], tN + nN]);
        return ON
      }([0, 0, 0], tN) : PT
    }
    const AT = [.5, .5, .5],
      Nh = [.2, .8, .3],
      nh = [.45, 1, .5];
    class eh {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(NN) {
        this.indexed = !0;
        for (const nN of hn)
          for (const eN of mT(nN)) {
            const nN = NN.blockNameToBlockId(eN, !0),
              tN = qT(eN);
            null !== nN && tN.length > 0 && (this.offsetsList.push(tN), this.offsetsIndexById[nN] = this.offsetsList.length)
          }
      }
      onAfterRender(NN, nN) {
        this.indexed || this.index(NN);
        const eN = performance.now();
        if (eN - this.lastCheckMs < 100) return;
        this.lastCheckMs = eN, this.checks++;
        const tN = aL.d.Gr,
          [ON, VN, uN] = WT(nN, tN);
        let KN = !1;
        const HN = [];
        let FN = 0;
        for (let fN = ON - 2; fN <= ON + 2; fN++)
          for (let nN = VN - 1; nN <= VN + 1; nN++)
            for (let ON = uN - 2; ON <= uN + 2; ON++) {
              const VN = FN++,
                uN = zT(fN, nN, ON),
                rN = NN.getChunkVersion(fN, nN, ON);
              let dN = this.chunks.get(uN);
              null !== rN ? (dN || (dN = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(uN, dN)), dN.seenAt = this.checks, dN.checkedVersion !== rN && (dN.checkedVersion = rN, KN = !0), dN.scannedVersion !== rN && eN - dN.scannedAt >= 500 && HN.push({
                slot: VN,
                entry: dN,
                origin: [fN * tN, nN * tN, ON * tN]
              })) : (KN ||= void 0 !== dN, this.chunks.delete(uN))
            }
        this.scanDue(NN, HN) && (KN = !0);
        for (const [fN, rN] of this.chunks) rN.seenAt !== this.checks && (KN ||= rN.machines.length > 0, this.chunks.delete(fN));
        for (const fN of this.chunks.values())
          for (const [nN, eN, tN] of fN.cellChunks)(Math.abs(nN - ON) > 2 || Math.abs(eN - VN) > 1 || Math.abs(tN - uN) > 2) && this.watchCellChunk(NN, nN, eN, tN) && (KN = !0);
        for (const [fN, rN] of this.cellChunks) rN.seenAt !== this.checks && this.cellChunks.delete(fN);
        KN && this.refresh(NN)
      }
      dispose(NN) {
        this.clearMeshes(NN), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(NN, nN) {
        const eN = Math.max(nN.findIndex((NN => {
          let {
            slot: nN
          } = NN;
          return nN >= this.scanFrom
        })), 0);
        let tN = 96;
        for (let ON = 0; ON < nN.length; ON++) {
          const {
            slot: VN,
            entry: uN,
            origin: KN
          } = nN[(eN + ON) % nN.length];
          if (tN -= this.scan(NN, uN, KN), tN <= 0) {
            this.scanFrom = VN + 1;
            break
          }
        }
        return nN.length > 0
      }
      scan(NN, nN, eN) {
        let [tN, ON, VN] = eN;
        const uN = aL.d.Gr,
          KN = this.hits;
        KN.length = 0;
        const HN = NN.scanBlocks(tN, ON, VN, tN + uN, ON + uN, VN + uN, this.offsetsIndexById, KN),
          FN = [];
        for (let fN = 0; fN < KN.length; fN += 4) FN.push({
          pos: [KN[fN], KN[fN + 1], KN[fN + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[KN[fN + 3]] - 1]
        });
        return nN.machines = FN, nN.cellChunks = function(NN, nN) {
          const eN = new Set,
            tN = [];
          for (const {
              pos: ON,
              offsets: VN
            }
            of NN)
            for (const [NN, uN, KN] of VN) {
              const VN = WT([ON[0] + NN, ON[1] + uN, ON[2] + KN], nN),
                HN = zT(...VN);
              eN.has(HN) || (eN.add(HN), tN.push(VN))
            }
          return tN
        }(FN, uN), nN.scannedVersion = nN.checkedVersion, nN.scannedAt = performance.now(), Math.max(HN, 1)
      }
      watchCellChunk(NN, nN, eN, tN) {
        const ON = zT(nN, eN, tN),
          VN = NN.getChunkVersion(nN, eN, tN),
          uN = this.cellChunks.get(ON);
        return null === VN ? this.cellChunks.delete(ON) : (null === uN || void 0 === uN ? void 0 : uN.version) === VN ? (uN.seenAt = this.checks, !1) : (this.cellChunks.set(ON, {
          version: VN,
          seenAt: this.checks
        }), !0)
      }
      refresh(NN) {
        const nN = function(NN, nN) {
            const eN = new Set,
              tN = [];
            for (const {
                pos: ON,
                offsets: VN
              }
              of NN)
              for (const [NN, uN, KN] of VN) {
                const VN = ON[0] + NN,
                  HN = ON[1] + uN,
                  FN = ON[2] + KN,
                  fN = `${VN},${HN},${FN}`;
                eN.has(fN) || (eN.add(fN), nN(VN, HN, FN) && tN.push([VN, HN, FN]))
              }
            return tN
          }([...this.chunks.values()].flatMap((NN => NN.machines)), ((nN, eN, tN) => NN.isBlockInLoadedChunk(nN, eN, tN) && 0 === NN.getBlockId(nN, eN, tN))),
          eN = nN.join(";");
        eN !== this.shownKey && (this.shownKey = eN, this.clearMeshes(NN), nN.length > 0 && (this.meshes = [this.build(NN, nN, !1), this.build(NN, nN, !0)]))
      }
      build(NN, nN, eN) {
        const tN = nN[0],
          ON = [],
          VN = [];
        for (const [uN, KN, HN] of nN)(0, PL.i)(ON, VN, [uN - tN[0] + .5, KN - tN[1] + .5, HN - tN[2] + .5], AT, eN);
        return NN.createGameMesh({
          positions: ON,
          indices: VN
        }, {
          rgb: eN ? nh : Nh,
          alpha: .4
        }, tN)
      }
      clearMeshes(NN) {
        for (const nN of this.meshes) NN.disposeGameMesh(nN);
        this.meshes = []
      }
    }
    const th = 1 / .6,
      Oh = 200,
      Vh = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      uh = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Kh = 2 * Math.PI / 3;
    class Hh {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh;
        this.style = NN, this.particles = null, this.points = new Float32Array(800), this.budget = Oh, this.lastMs = 0
      }
      static blade() {
        return new Hh(uh)
      }
      ET(NN, nN) {
        const eN = Math.min(nN.arcStruck, nN.arcPoints.length);
        this.draw(NN, [nN.arcFrom, ...nN.arcPoints], nN.arcPoints.slice(0, eN))
      }
      onBlade(NN, nN) {
        const [eN, tN, ON] = nN.bladeCentre, [VN, uN] = nN.bladeFacing, KN = eN - 1.5 * VN, HN = ON - 1.5 * uN, FN = Math.atan2(uN, VN), fN = [];
        for (let rN = 0; rN <= 8; rN++) {
          const NN = FN - Kh / 2 + Kh * rN / 8;
          fN.push([KN + 2.5 * Math.cos(NN), tN, HN + 2.5 * Math.sin(NN)])
        }
        this.draw(NN, fN, nN.bladeStruck)
      }
      dispose() {
        var NN;
        null === (NN = this.particles) || void 0 === NN || NN.stop(), this.particles = null
      }
      draw(NN, nN, eN) {
        if (!NN.particlesEnabled() || nN.length < 2) return;
        const tN = performance.now();
        this.budget = Math.min(Oh, this.budget + (tN - this.lastMs) / 1e3 * Oh), this.lastMs = tN;
        const ON = [];
        let VN = 0,
          uN = nN[0];
        for (const hN of nN.slice(1)) {
          const NN = Math.min(48, Math.round(Math.hypot(hN[0] - uN[0], hN[1] - uN[1], hN[2] - uN[2]) * this.style.perBlock));
          ON.push([uN, hN, NN]), VN += NN, uN = hN
        }
        const KN = eN.length;
        VN += 10 * KN;
        const HN = VN > this.budget ? this.budget / VN : 1;
        if (0 === VN || HN * VN < 1) return;
        const FN = nN[0],
          [fN, rN, dN] = FN,
          LN = this.points;
        let BN = 0;
        const jN = (NN, nN, eN, tN) => {
          const ON = 4 * BN;
          LN[ON] = NN - fN, LN[ON + 1] = nN - rN, LN[ON + 2] = eN - dN, LN[ON + 3] = tN, BN++
        };
        ON.forEach(((NN, nN) => {
          let [eN, tN, ON] = NN;
          const VN = Math.min(Math.floor(ON * HN), Oh - BN),
            uN = Math.hypot(tN[0] - eN[0], tN[1] - eN[1], tN[2] - eN[2]),
            KN = 0 === nN && uN > 0 ? Math.min(.5, .1 * uN) / uN : 0;
          for (let HN = 0; HN < VN; HN++) {
            const NN = KN + (HN + .5) / VN * (1 - KN);
            jN(eN[0] + (tN[0] - eN[0]) * NN, eN[1] + (tN[1] - eN[1]) * NN, eN[2] + (tN[2] - eN[2]) * NN, .15)
          }
        }));
        const TN = Math.floor(10 * HN);
        for (let hN = 0; hN < KN; hN++) {
          const [NN, nN, tN] = eN[hN];
          for (let eN = 0; eN < TN && BN < Oh; eN++) jN(NN, nN, tN, 2.5)
        }
        this.budget -= BN, this.particles ??= NN.createParticles(function(NN) {
          const [nN, eN] = NN.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: NN.life[0] / th,
            maxLifeTime: NN.life[1] / th,
            minSize: NN.size[0],
            maxSize: NN.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [nN[0], nN[1], nN[2], 1],
              maxColor: [eN[0], eN[1], eN[2], 1]
            }, {
              timeFraction: 1,
              minColor: [nN[0], nN[1], nN[2], 0],
              maxColor: [eN[0], eN[1], eN[2], 0]
            }],
            blendMode: LK.g.Add
          }
        }(this.style), {
          pos: FN
        }), this.particles.emitPoints(FN, LN, BN)
      }
    }
    const Fh = new Set(["Sky Spring"]);

    function fh(NN, nN, eN) {
      const tN = NN.split("|")[0];
      return "Air" !== nN || eN || ! function(NN) {
        const nN = NN.split("|")[0];
        return void 0 !== An[nN] || Fh.has(nN)
      }(tN) ? null : NN
    }
    class rh {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(NN) {
        const nN = NN - this.lastTapAt >= 300;
        return this.lastTapAt = NN, nN
      }
    }
    class dh {
      constructor() {
        this.presses = new rh, this.predicted = null
      }
      tap(NN, nN) {
        const eN = this.presses.isNewPress(nN);
        return eN && (this.predicted = {
          station: NN,
          at: nN
        }), eN
      }
      consumeServerOpen(NN, nN) {
        const eN = this.predicted;
        return !(null === eN || eN.station !== NN || nN - eN.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Lh {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(NN, nN) {
        return NN && (this.thrustAt = nN), nN - this.thrustAt < 200
      }
    }
    const Bh = [.1, .05, .1],
      jh = {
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
        blendMode: LK.g.OneOne
      };
    class Th {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Lh, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      ET(NN, nN) {
        for (const [eN, tN] of nN.baf2JetFlames) NN.isLocalPlayer(eN) || (tN ? this.lit.add(eN) : this.lit.delete(eN))
      }
      onAfterRender(NN, nN) {
        const eN = performance.now(),
          tN = this.hold.lit(this.selfThrusting(NN, nN), eN);
        for (const [ON, VN] of this.flames)(ON === nN ? tN : this.lit.has(ON)) || this.setEmitting(VN, !1), ON === nN || NN.getPositionView(ON) ? !VN.emitting && eN - VN.offAt >= 1300 && (VN.particles.stop(), this.flames.delete(ON)) : (VN.particles.dispose(), this.flames.delete(ON), this.lit.delete(ON));
        tN && this.draw(NN, nN, nN);
        for (const ON of this.lit) this.draw(NN, nN, ON)
      }
      dispose() {
        for (const NN of this.flames.values()) NN.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(NN, nN) {
        var eN;
        const tN = NN.getLocalPlayerMovement();
        return !!tN && (null !== (ON = {
          option: null !== (eN = NN.getClientOption(nN, "jumpHoldThrust")) && void 0 !== eN ? eN : null,
          jumping: tN.jumpHeld,
          onGround: tN.onGround,
          alive: NN.isAlive(nN)
        }).option && ON.option.maxUpSpeed >= 0 && ON.jumping && !ON.onGround && ON.alive);
        var ON
      }
      draw(NN, nN, eN) {
        var tN, ON;
        const VN = this.pos;
        if (!NN.readDrawnPosition(eN, VN)) return;
        const uN = NN.readDrawnPosition(nN, this.camera) ? this.camera : VN;
        if (!((VN[0] - uN[0]) ** 2 + (VN[1] - uN[1]) ** 2 + (VN[2] - uN[2]) ** 2 < 1600) || !NN.particlesEnabled()) {
          const NN = this.flames.get(eN);
          return void(NN && this.setEmitting(NN, !1))
        }
        const KN = null !== (tN = this.flames.get(eN)) && void 0 !== tN ? tN : this.create(NN, eN, VN),
          HN = null !== (ON = NN.getDrawnHeading(eN)) && void 0 !== ON ? ON : 0,
          FN = this.at;
        FN[0] = VN[0] - .35 * Math.sin(HN), FN[1] = VN[1] + 1.05, FN[2] = VN[2] - .35 * Math.cos(HN), KN.particles.moveTo(FN), this.setEmitting(KN, !0)
      }
      setEmitting(NN, nN) {
        NN.emitting !== nN && (NN.emitting = nN, nN || (NN.offAt = performance.now()), NN.particles.setEmitRate(nN ? 60 : 0))
      }
      create(NN, nN, eN) {
        const tN = {
          particles: NN.createParticles(jh, {
            pos: eN,
            half: Bh
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(nN, tN), tN
      }
    }

    function hh(NN) {
      return "Reactor Frame" === We("reactor", NN)
    }

    function Rh(NN) {
      return oe("reactor", NN) && !hh(NN) && (NN.startsWith("Reactor Glass") || NN.startsWith("Reactor Port"))
    }
    const Xh = "baf2Goal";
    class Yh {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [gO.k.subscribe("setDirectionArrow", (NN => {
          let {
            id: nN,
            position: eN
          } = NN;
          nN === Xh && (this.goal = eN, this.checkedAt = -1 / 0)
        })), gO.k.subscribe("clearDirectionArrow", (NN => {
          let {
            id: nN
          } = NN;
          null !== nN && nN !== Xh || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const NN of this.subs) gO.k.unsubscribe(NN)
      }
      sideOf(NN, nN, eN, tN) {
        const ON = this.goal;
        if (!ON) return 0;
        eN - this.checkedAt > 1e3 && (this.checkedAt = eN, this.open = function(NN, nN) {
          const [eN, tN, ON] = NN.map(Math.floor);
          if (!Rh(nN(eN, tN, ON))) return null;
          for (const [VN, uN] of [
              [1, 0],
              [0, 1]
            ]) {
            const NN = nN(eN + VN, tN, ON + uN),
              KN = nN(eN - VN, tN, ON - uN);
            if (hh(KN) && Rh(NN)) return [VN, 0, uN];
            if (hh(NN) && Rh(KN)) return [0 - VN, 0, 0 - uN]
          }
          return null
        }(ON, ((nN, eN, tN) => NN.blockIdToBlockName(NN.getBlockId(nN, eN, tN)))));
        const VN = this.open;
        if (!VN) return 0;
        const uN = tN(ON);
        if (Math.abs(uN.x - nN.x) > .05 || Math.abs(uN.y - nN.y) > .05) return 0;
        const KN = tN([ON[0] + VN[0], ON[1], ON[2] + VN[2]]).x - uN.x;
        return Math.abs(KN) < .3 ? 0 : KN > 0 ? 1 : -1
      }
    }
    class gh {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Yh, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.SB = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.ZY = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((NN => {
          for (const nN of NN) nN.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(nN.target, nN.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.SB || this.clear()
        }, window.addEventListener("resize", this.ZY)
      }
      onAfterRender(NN, nN) {
        var eN;
        this.api = NN, this.project = null !== (eN = null === nN || void 0 === nN ? void 0 : nN.projectWorldPosToScreenPos) && void 0 !== eN ? eN : null, this.queued || this.SB || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.SB = !0;
        for (const NN of this.moved.keys()) NN.style.transform = "";
        this.moved.clear();
        for (const NN of this.sideLabels.keys()) NN.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.ZY)
      }
      clear() {
        for (const VN of this.moved.keys()) VN.isConnected || this.moved.delete(VN);
        for (const VN of this.sideLabels.keys()) VN.isConnected || this.sideLabels.delete(VN);
        if (0 === this.arrows.length) return;
        const NN = performance.now(),
          nN = NN - this.refreshedAt > 1e3;
        nN && (this.refreshedAt = NN, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const eN = this.trackerBox(),
          tN = this.barsBox(),
          ON = this.toastBox(nN);
        (eN || tN || ON) && nN && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let VN = 0; VN < this.arrows.length; VN++) {
          const nN = this.arrows[VN];
          this.labelOffsets.set(nN, this.runLabelAside(nN, NN));
          const uN = (eN ? this.shiftLeftOf(nN, eN) : 0) || this.shiftOnScreen(nN),
            KN = Math.min(tN ? this.liftAbove(nN, tN, uN) : 0, ON ? this.liftAbove(nN, ON, uN) : 0),
            HN = this.moved.get(nN);
          if (0 !== uN || 0 !== KN) {
            const NN = 0 === KN ? `translateX(${uN}px)` : `translate(${uN}px, ${KN}px)`;
            HN !== NN && (nN.style.transform = NN, this.moved.set(nN, NN))
          } else void 0 !== HN && (nN.style.transform = "", this.moved.delete(nN))
        }
      }
      trackerBox() {
        var NN, nN;
        const eN = null !== (NN = this.tracker) && void 0 !== NN && NN.isConnected ? this.tracker : null !== (nN = this.trackers[0]) && void 0 !== nN ? nN : null;
        if (eN !== this.tracker && this.watch(eN), this.boxStale && eN) {
          var tN, ON, VN;
          this.boxStale = !1;
          const NN = eN.closest(".NoRoom") ? null : eN.getBoundingClientRect(),
            nN = NN && NN.width > 0 ? null === (tN = this.hud) || void 0 === tN ? void 0 : tN.getBoundingClientRect() : void 0,
            uN = NN && nN ? Math.max(NN.top, nN.top) : null !== (ON = null === NN || void 0 === NN ? void 0 : NN.top) && void 0 !== ON ? ON : 0,
            KN = NN && nN ? Math.min(NN.bottom, nN.bottom) : null !== (VN = null === NN || void 0 === NN ? void 0 : NN.bottom) && void 0 !== VN ? VN : 0;
          this.box = NN && NN.width > 0 && KN > uN ? {
            left: NN.left,
            top: uN,
            right: NN.right,
            bottom: KN
          } : null
        }
        return eN ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var NN;
          this.barsStale = !1;
          const nN = null === (NN = this.statBars[0]) || void 0 === NN ? void 0 : NN.getBoundingClientRect();
          this.bars = nN && nN.width > 0 && nN.height > 0 ? {
            left: nN.left,
            top: nN.top,
            right: nN.right,
            bottom: nN.bottom
          } : null
        }
        return this.bars
      }
      toastBox(NN) {
        var nN;
        const eN = null !== (nN = this.toasts[0]) && void 0 !== nN ? nN : null;
        if (eN !== this.toastEl || NN && eN) {
          this.toastEl = eN;
          const NN = null === eN || void 0 === eN ? void 0 : eN.getBoundingClientRect();
          this.toast = NN && NN.width > 0 && NN.height > 0 ? {
            left: NN.left,
            top: NN.top,
            right: NN.right,
            bottom: NN.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(NN, nN, eN) {
        var tN;
        const ON = this.anchorOf(NN);
        if (!ON) return 0;
        const VN = ON.x + eN + (null !== (tN = this.labelOffsets.get(NN)) && void 0 !== tN ? tN : 0),
          {
            halfWidth: uN,
            labelled: KN
          } = this.extentOf(NN),
          HN = ON.y + this.em * (KN ? 6.2 : 3);
        return HN < nN.top - 6 || VN + uN < nN.left - 6 || VN - uN > nN.right + 6 ? 0 : nN.top - 6 - HN
      }
      watch(NN) {
        var nN, eN;
        this.tracker && this.sizes.unobserve(this.tracker), null === (nN = this.hud) || void 0 === nN || nN.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = NN, this.hud = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.closest(".Baf2QuestHud")) && void 0 !== eN ? eN : null, this.box = null, this.boxStale = !0, NN && this.sizes.observe(NN), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(NN, nN) {
        var eN;
        const tN = this.anchorOf(NN);
        if (!tN) return 0;
        const {
          y: ON
        } = tN, VN = tN.x + (null !== (eN = this.labelOffsets.get(NN)) && void 0 !== eN ? eN : 0), uN = this.em, {
          halfWidth: KN,
          labelled: HN
        } = this.extentOf(NN), FN = ON - uN, fN = VN + KN;
        return ON + uN * (HN ? 6.2 : 3) < nN.top || FN > nN.bottom || fN < nN.left - 6 || VN - KN > nN.right ? 0 : Math.max(nN.left - 6 - fN, 6 - (VN - KN))
      }
      shiftOnScreen(NN) {
        var nN;
        const eN = this.anchorOf(NN);
        if (!eN) return 0;
        const {
          halfWidth: tN
        } = this.extentOf(NN), ON = eN.x + (null !== (nN = this.labelOffsets.get(NN)) && void 0 !== nN ? nN : 0), VN = ON + tN - (this.innerWidth - 6);
        return VN > 0 ? -VN : Math.max(0, 6 - (ON - tN))
      }
      runLabelAside(NN, nN) {
        var eN;
        let tN = null;
        for (let uN = 0; uN < NN.children.length; uN++) NN.children[uN].classList.contains("DirectionArrowLabel") && (tN = NN.children[uN]);
        if (!tN) return 0;
        const ON = NN.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(NN) : null,
          VN = (ON && this.api ? this.side.sideOf(this.api, {
            x: ON.x / this.innerWidth * 100,
            y: ON.y / this.innerHeight * 100
          }, nN, this.project) : 0) * this.halfWidthOf(tN);
        return VN !== (null !== (eN = this.sideLabels.get(tN)) && void 0 !== eN ? eN : 0) && (tN.style.transform = 0 === VN ? "" : `translateX(-50%) translateX(${VN}px)`, 0 === VN ? this.sideLabels.delete(tN) : this.sideLabels.set(tN, VN)), VN
      }
      extentOf(NN) {
        let nN = this.em,
          eN = !1;
        for (let tN = 0; tN < NN.children.length; tN++) {
          const ON = NN.children[tN],
            VN = ON.classList.contains("DirectionArrowLabel");
          eN ||= VN, (VN || ON.classList.contains("DirectionArrowDistance")) && (nN = Math.max(nN, this.halfWidthOf(ON)))
        }
        return {
          halfWidth: nN,
          labelled: eN
        }
      }
      halfWidthOf(NN) {
        let nN = this.halfWidths.get(NN);
        return void 0 === nN && (nN = NN.offsetWidth / 2, this.halfWidths.set(NN, nN), this.sizes.observe(NN), this.labels.add(NN)), nN
      }
      forgetGoneLabels() {
        for (const NN of this.labels) NN.isConnected || (this.sizes.unobserve(NN), this.halfWidths.delete(NN), this.labels.delete(NN))
      }
      anchorOf(NN) {
        const nN = NN.style.translate,
          eN = this.anchors.get(NN);
        if (eN && eN.translate === nN && eN.innerWidth === this.innerWidth && eN.innerHeight === this.innerHeight) return eN;
        const tN = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(nN);
        if (!tN) return null;
        const ON = {
          translate: nN,
          x: parseFloat(tN[1]) / 100 * this.innerWidth,
          y: parseFloat(tN[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(NN, ON), ON
      }
    }
    const Jh = "Baf2ArrowText";

    function ih(NN, nN) {
      const eN = NN.rows.find((NN => NN.current));
      return cN(NN.tutorial) && null !== eN && void 0 !== eN && eN.item && CO(eN) && ZN(eN.item).includes(nN) ? eN.item : null
    }
    const wh = new class {
      constructor(NN) {
        this.select = NN, this.picks = new Map
      }
      open(NN, nN, eN) {
        const tN = ih(nN, NN);
        null !== tN && this.oL(NN, tN, eN)
      }
      follow(NN, nN) {
        if (KN())
          for (const [eN, {
              item: tN,
              had: ON
            }] of this.picks) {
            const VN = ih(NN, eN);
            VN !== tN && (null !== VN && nN(tN) > ON ? this.oL(eN, VN, nN) : this.picks.delete(eN))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      oL(NN, nN, eN) {
        this.picks.set(NN, {
          item: nN,
          had: eN(nN)
        }), this.select(NN, nN)
      }
    }(JO.t);

    function Zh(NN) {
      return nN => {
        let eN = 0;
        for (const tN of NN.getInventoryItems())(null === tN || void 0 === tN ? void 0 : tN.name) === nN && (eN += null === tN.amount ? 1 : Math.max(tN.amount, 0));
        return eN
      }
    }

    function bh(NN, nN, eN, tN) {
      NN.getClientOption(nN, "canCraft") && "inventory" !== HO.d.get("openInGameMenuName") && (wh.open(eN, tN.get(), Zh(NN)), gO.k.dr("toggleMenu", `inventory|${eN}`))
    }
    let Gh = null,
      sh = !1;

    function ch(NN) {
      const nN = (0, HV.d)();
      NN === Gh && nN === sh || (Gh = NN, sh = nN, (0, JO.u)(function(NN, nN) {
        const eN = new Map;
        for (let tN = NN + 1; tN <= ON.length; tN++) {
          const ON = sV(tN, NN, nN);
          if (ON)
            for (const nN of hN(tN).unlocks) eN.set(nN, {
              ...ON,
              stepsAway: tN - NN
            })
        }
        return eN
      }(NN, nN)))
    }

    function oh() {
      return (0, JO.y)(GV(Object.keys(wN), JV)), () => {
        (0, JO.y)([])
      }
    }

    function yh(NN, nN, eN) {
      var tN, ON;
      const VN = NN.getTargetedBlock();
      if (!VN || ! function(NN, nN, eN) {
          if ("Chest" !== nN) return !1;
          const tN = NN.split("|")[0];
          if (!ee(tN) || 0 === wn[tN].outputSlots.length) return !1;
          const ON = zj(NN);
          return eN[0] === ON[0] && eN[1] === ON[1] && eN[2] === ON[2]
        }(eN, null === (tN = NN.TVN(nN)) || void 0 === tN ? void 0 : tN.name, VN.normal)) return !1;
      const [uN, KN, HN] = VN.ZT, FN = NN.getBlockId(uN, KN, HN);
      return 0 === FN || !0 === (null === (ON = GN.j[FN]) || void 0 === ON ? void 0 : ON.canBePlacedOver)
    }
    var Ch = eN(40324);
    const Mh = new Set(He.c);
    class Dh {
      constructor(NN) {
        this.toasts = NN, this.lastAt = -1 / 0
      }
      onAltAction(NN, nN, eN) {
        const tN = NN.getTargetedBlock();
        if (!tN || function(NN) {
            const nN = NN.split("|")[0];
            return ee(nN) || null !== Tt(nN) || JN(nN) || He.c.includes(nN)
          }(eN) && !Mh.has(eN.split("|")[0])) return;
        const ON = NN.TVN(nN);
        if (!ON || !Mh.has(ON.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const VN = ON.typeObj.id,
          [uN, KN, HN] = tN.ZT,
          FN = NN.getBlockId(uN, KN, HN),
          fN = GN.j[FN];
        (0 === FN || null !== fN && void 0 !== fN && fN.IL || null !== fN && void 0 !== fN && fN.canBePlacedOver) && NN.isSolidToPlayerBlockId(VN) && NN.canModifyBlockAt(uN, KN, HN) && NN.pON(uN, KN, HN, VN) && !NN.pON(uN, KN, HN, VN, nN) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, QN.Re)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, QN.S.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class ph {
      constructor(NN) {
        this.show = NN, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(NN, nN, eN) {
        var tN;
        if (!nN) return this.started = null, void this.gatedThisHold.clear();
        if (!NN) return void(this.started = null);
        const ON = `${NN.x},${NN.y},${NN.z},${NN.held}`;
        if (ON === this.started) return;
        this.started = ON;
        const VN = Gt(NN.y) ? yT(NN.block, NN.held, NN.level) : null;
        if (null === VN || this.gatedThisHold.has(ON)) return;
        this.gatedThisHold.add(ON);
        const uN = NN.block.split("|")[0];
        eN - (null !== (tN = this.hintedAt.get(uN)) && void 0 !== tN ? tN : -1 / 0) < 5e3 || (this.hintedAt.set(uN, eN), this.show({
          baf2ToastText: CT(VN, NN.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var vh = eN(40);

    function Ih(NN, nN) {
      const eN = [...NN.baf2CoreBankPaused];
      for (const [ON] of NN.baf2CoreBanked) eN.push(ON);
      for (const uN of ON) {
        for (const {
            item: NN
          }
          of uN.cost) eN.push(NN);
        for (const NN of uN.newDeposits) eN.push(NN.block);
        for (const NN of uN.unlocks) eN.push(NN, bN(NN));
        uN.reward && eN.push(uN.reward);
        for (const {
            item: NN
          }
          of null !== (tN = null === (VN = uN.charge) || void 0 === VN ? void 0 : VN.items) && void 0 !== tN ? tN : []) {
          var tN, VN;
          eN.push(NN)
        }
      }
      return {
        message: NN,
        itemNames: nN([...new Set(eN)])
      }
    }
    const Sh = "baf2MultiblockGuide";
    const kh = new Map;
    const Uh = function(NN, nN, eN, ON) {
      let {
        localPlayerId: VN
      } = ON;
      const uN = new mu,
        KN = new Dd,
        FN = new Qd,
        fN = new kd(FN),
        rN = (NN, nN) => {
          nN ? fN.observe(NN) : fN.unobserve(NN)
        },
        dN = new Sd,
        LN = new xd(rN),
        BN = NN => LN.covers(NN),
        jN = new rL;
      let TN;
      const hN = new Tu(((NN, nN) => {
          TN.sendMessageToServer(NN, nN)
        })),
        RN = () => {
          hN.send("baf2QuestBookRequest", null)
        },
        YN = NN => {
          hN.send(oN, NN)
        },
        gN = NN => function(NN, nN, eN) {
          const tN = {};
          for (const ON of eN) {
            let eN = kh.get(ON);
            void 0 === eN && (eN = NN.getItemStat(nN, ON, "displayName"), kh.set(ON, eN)), tN[ON] = eN
          }
          return tN
        }(TN, VN, NN),
        iN = new GO(RN),
        wN = new JL((() => HO.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        ZN = new nf(hN, iN, wN),
        bN = new GL,
        sN = new Dh(wN),
        cN = new ph((NN => {
          wN.show(NN, NN.baf2ToastMs)
        })),
        CN = new vL(rN),
        MN = new uT(CN),
        DN = new Hu,
        pN = new sT,
        vN = new Cu,
        IN = new xL({
          read: () => !1 !== vh.h.getItem(Sh),
          write: NN => {
            vh.h.setItem(Sh, NN)
          }
        }),
        SN = new jB(IN),
        kN = new RB(IN),
        UN = new SB(IN, (NN => function(NN, nN) {
          const eN = oK(nN.w, nN.h, nN.d),
            tN = new Uint8Array(eN);
          for (let ON = 0; ON < eN; ON++) {
            const eN = fB(NN, xe(nN, me(nN, ON)));
            tN[ON] = null === eN ? 0 : bK(eN)
          }
          return tN
        }(TN, NN)), YN),
        xN = new kB(IN, YN),
        aN = new vB,
        PN = (NN, nN) => {
          let [eN, tN, ON] = NN;
          aN.answered(nN) || wN.show({
            baf2ToastText: [(0, QN.Re)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: eN,
                h: tN,
                d: ON
              }
            }, QN.S.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      UN.onSizeNotTaken(PN), xN.onSizeNotTaken(PN);
      const EN = new xB,
        mN = new ij(IN),
        qN = new Zj,
        AN = new vj(qN),
        Nn = new mj,
        en = new KT,
        tn = new hT(en),
        On = new GT(en),
        Kn = en.lookSource(),
        Hn = new lT({
          handles: NN => Kn.handles(NN) || NN === lN,
          line: (NN, nN) => NN === lN ? function(NN, nN, eN) {
            var tN;
            const ON = zN(null === (tN = nN.at(eN)) || void 0 === tN ? void 0 : tN.item);
            return null === ON ? {
              key: `${kT}lookFarmEmpty`
            } : {
              key: NN.blockIdToBlockName(NN.getBlockId(eN[0], eN[1], eN[2])).endsWith("|Running") ? `${kT}lookFarmRunning` : `${kT}lookFarmWaiting`,
              keys: {
                mob: WN(ON)
              }
            }
          }(TN, CN, nN) : Kn.line(NN, nN),
          version: () => Kn.version() + CN.version()
        }, (NN => YB(IN.all(), NN, (NN => fB(TN, NN)))), (() => iN.get().tier)),
        Fn = new Hj,
        fn = new eh,
        dn = new Hh,
        Ln = Hh.blade(),
        Bn = new Th,
        jn = new oL,
        Tn = new gh,
        Rn = new dh,
        Xn = new rh;
      let Yn = -1 / 0,
        gn = -1 / 0,
        Jn = -1 / 0;
      const Zn = () => {
          hN.send(nn, {
            baf2IslandsAction: "close"
          }), Jn = Date.now()
        },
        bn = [];

      function Gn(NN) {
        var nN, eN, tN, ON, VN, uN, HN;
        "core" === (null === (nN = KN.get()) || void 0 === nN ? void 0 : nN.kind) && "core" !== (null === NN || void 0 === NN ? void 0 : NN.kind) && hN.send(XN, {
          baf2CoreAction: "close"
        }), "power" === (null === (eN = KN.get()) || void 0 === eN ? void 0 : eN.kind) && "power" !== (null === NN || void 0 === NN ? void 0 : NN.kind) && hN.send("baf2PowerClose", null), "water" === (null === (tN = KN.get()) || void 0 === tN ? void 0 : tN.kind) && "water" !== (null === NN || void 0 === NN ? void 0 : NN.kind) && hN.send(Vn.z, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (ON = KN.get()) || void 0 === ON ? void 0 : ON.kind) && "terminal" !== (null === NN || void 0 === NN ? void 0 : NN.kind) && hN.send(un, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (VN = KN.get()) || void 0 === VN ? void 0 : VN.kind) && "islands" !== (null === NN || void 0 === NN ? void 0 : NN.kind) && Zn();
        const FN = en.getStatus();
        "collider" === (null === (uN = KN.get()) || void 0 === uN ? void 0 : uN.kind) && "collider" !== (null === NN || void 0 === NN ? void 0 : NN.kind) && FN && hN.send(rn, {
          baf2ColAt: FN.baf2ColAt,
          baf2ColAction: "close"
        });
        const fN = NN => "reactor" === NN || "battery" === NN;
        if (fN(null === (HN = KN.get()) || void 0 === HN ? void 0 : HN.kind) && !fN(null === NN || void 0 === NN ? void 0 : NN.kind)) {
          var rN, dN, LN;
          const NN = "reactor" === (null === (rN = KN.get()) || void 0 === rN ? void 0 : rN.kind) ? null === (dN = UN.get()) || void 0 === dN ? void 0 : dN.status.baf2RxAt : null === (LN = xN.get()) || void 0 === LN ? void 0 : LN.status.baf2BatAt;
          NN && YN(yN(NN, "close"))
        }
        "quests" === (null === NN || void 0 === NN ? void 0 : NN.kind) && RN(), KN.set(NN), null === NN && bN.release()
      }

      function sn() {
        (0, KO.k)(), Gn(null)
      }
      let cn = new Set,
        yn = !1;
      const Cn = {
        onCreate: NN => {
          TN = NN, TN.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const nN of hn) {
            const NN = wn[nN].inputSlots ? fK(uN) : KK(nN, uN, DN, hN);
            bn.push((0, VO.e)(nN, NN))
          }
          bn.push((0, KO.R)((0, tN.createElement)(tN.Fragment, null, (0, tN.createElement)(md, {
            controller: LN
          }), (0, tN.createElement)(kL, {
            store: CN
          }), (0, tN.createElement)(aT, {
            store: Hn
          }), (0, tN.createElement)(YL, {
            store: iN
          }), (0, tN.createElement)(ZL, {
            store: wN
          }), (0, tN.createElement)(sL, {
            store: bN
          }), (0, tN.createElement)(CL, {
            store: jn
          }), (0, tN.createElement)(lB, {
            store: EN
          }), (0, tN.createElement)(bj, {
            store: qN
          })), {
            content: (0, tN.createElement)(pd, {
              requests: hN,
              store: KN,
              power: DN,
              water: vN,
              reactor: UN,
              battery: xN,
              collider: en,
              terminal: pN,
              quests: iN,
              tutorial: ZN,
              close: KO.n,
              leave: () => {
                bN.dropHeld(), (0, KO.k)()
              },
              askIslands: () => {
                Jn = -1 / 0, Yn = Date.now(), hN.send(nn, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, KO.k)(), HO.d.set({
                  openEverythingMenuName: Oe.o.SOCIAL
                })
              },
              showCore: NN => {
                Gn({
                  kind: "core",
                  core: NN
                }), hN.send(XN, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Gn(null)
            }
          })), bn.push((0, uO.B)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Gn({
                kind: "quests"
              }), (0, KO.D)()
            }
          })), bn.push(function(NN, nN) {
            let eN = null,
              tN = () => {};
            const ON = nN => {
              var ON;
              let {
                tutorial: VN,
                tutorialKnown: uN
              } = nN;
              (null === (ON = eN) || void 0 === ON ? void 0 : ON.tutorial) === VN && eN.tutorialKnown === uN || (eN = {
                tutorial: VN,
                tutorialKnown: uN
              }, tN = (0, uO.B)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: AF[VN],
                icon: {
                  kind: "icon",
                  name: qF[VN]
                },
                iconOnly: !0,
                disabled: !uN,
                className: "Baf2TutorialButton",
                onClick: () => {
                  NN.next()
                }
              }))
            };
            ON(nN.get());
            const VN = gO.k.subscribe(wO, ON);
            return () => {
              gO.k.unsubscribe(VN), tN()
            }
          }(ZN, iN)), yn = !1, bn.push((0, HV.h)((() => {
            null !== Gh && ch(Gh)
          }))), bn.push(oh()), bn.push(function() {
            const NN = gO.k.subscribe(wO, UO),
              nN = () => {
                if (kO) {
                  const NN = kO;
                  kO = null, (0, JO.x)(NN)
                }
              },
              eN = gO.k.subscribe("toggleMenu", (NN => {
                "inventory" === (null === NN || void 0 === NN ? void 0 : NN.split("|")[0]) && nN()
              })),
              tN = gO.k.subscribe("appManagerUpdated|openInGameMenuName", (NN => {
                "inventory" === NN && nN()
              }));
            return () => {
              gO.k.unsubscribe(NN), gO.k.unsubscribe(eN), gO.k.unsubscribe(tN)
            }
          }()), bn.push(function(NN) {
            const nN = Zh(NN),
              eN = gO.k.subscribe(wO, (NN => {
                wh.follow(NN, nN)
              }));
            return () => {
              gO.k.unsubscribe(eN), wh.clear()
            }
          }(TN)), bn.push(function() {
            const NN = document.documentElement,
              nN = (0, LL.d)(".InvenBodyRight", [], (() => {
                const nN = document.querySelector(".InvenBodyRight");
                nN && NN.style.setProperty("--baf2-backpack-width", `${nN.offsetWidth}px`)
              }));
            return () => {
              nN(), NN.style.removeProperty("--baf2-backpack-width")
            }
          }()), bn.push(function() {
            const NN = document.documentElement;
            return NN.classList.add(Jh), () => {
              NN.classList.remove(Jh)
            }
          }()), bn.push((() => {
            fN.dispose(), FN.dispose()
          })), jN.start(TN), bn.push((() => {
            jN.dispose(), Bn.dispose(), MN.dispose()
          }))
        },
        onClose: () => {
          (0, JO.x)([]), kO = null, SO = new Set, Gh = null, (0, JO.u)(new Map), kh.clear();
          for (const NN of bn) NN();
          iN.dispose(), Hn.dispose(), wN.dispose(), bN.dispose(), Fn.dispose(), fn.dispose(TN), SN.dispose(TN), kN.dispose(TN), mN.dispose(TN), AN.dispose(TN), qN.dispose(), Nn.dispose(), IN.dispose(), UN.dispose(), xN.dispose(), EN.dispose(), dn.dispose(), Ln.dispose(), jn.dispose(), tn.dispose(TN), On.dispose(TN), en.dispose(), Tn.dispose()
        },
        onAfterRender: (NN, nN) => {
          var eN, tN, ON;
          try {
            jN.onAfterRender(nN)
          } catch (FN) {
            console.error("Error drawing BAF2 belt items", FN)
          }
          try {
            Bn.onAfterRender(TN, VN)
          } catch (FN) {
            console.error("Error drawing BAF2 jet flames", FN)
          }
          yn || (yn = !0, hN.send("baf2ClientReady", null));
          const uN = TN.getPositionView(VN);
          LN.onAfterRender(nN, uN, dN), CN.onAfterRender(nN, uN, dN, BN), fN.run(dN), Fn.onAfterRender(TN, uN), fn.onAfterRender(TN, uN), MN.onAfterRender(TN, uN), SN.onAfterRender(TN, uN), kN.onAfterRender(TN, VN, uN), mN.onAfterRender(TN, VN, uN), AN.onAfterRender(TN, VN), Nn.onAfterRender(TN, uN), iN.onPlayerY(uN[1]), tn.onAfterRender(TN), On.onAfterRender(TN, VN, uN);
          const HN = TN.getTargetedBlock();
          Hn.onAfterRender(TN, VN, null !== (eN = null === HN || void 0 === HN ? void 0 : HN.EnN) && void 0 !== eN ? eN : 0, null !== (tN = null === HN || void 0 === HN ? void 0 : HN.position) && void 0 !== tN ? tN : null), Tn.onAfterRender(TN, nN), cN.onMining(function(NN, nN) {
            var eN, tN;
            const ON = NN.getMiningBlock();
            if (!ON) return null;
            const VN = (0, GN.h)(NN.getBlockId(ON[0], ON[1], ON[2])),
              uN = null !== (eN = null === (tN = NN.TVN(nN)) || void 0 === tN ? void 0 : tN.name) && void 0 !== eN ? eN : null,
              KN = NN.getItemStat(nN, VN.split("|")[0], "harvestLevel");
            return {
              block: VN,
              x: ON[0],
              y: ON[1],
              z: ON[2],
              held: uN,
              level: KN
            }
          }(TN, VN), TN.isMining(), performance.now()), "dropMap" === (null === (ON = KN.get()) || void 0 === ON ? void 0 : ON.kind) && Gt(uN[1]) && sn()
        },
        onPlayerChangeBlock: (NN, nN, eN, tN, ON, uN) => {
          NN === VN && function(NN, nN, eN, tN, ON, VN, uN) {
            const KN = fh(VN, uN, NN.isPlayerCrouching(nN));
            if (null === KN) return;
            if (NN.zT(eN, tN, ON, KN), !NN.getClientOption(nN, "canPickUpItems")) return;
            const HN = An[KN.split("|")[0]];
            var FN, fN, rN;
            void 0 !== HN && (FN = NN.getInventoryItems(), fN = HN, rN = aL.d.maxItemStackSize, NN.getInventoryFreeSlotCount(nN) > 0 || FN.some((NN => null !== NN && NN.name === fN && null !== NN.amount && NN.amount < rN))) && NN.playSound(nN, (0, Ch.e)("pickUp"), .5, 1)
          }(TN, NN, nN, eN, tN, ON, uN)
        },
        onPlayerAltAction: (NN, nN, eN, tN, ON) => {
          var uN, KN;
          if (!TN.getClientOption(VN, "canPickUpItems")) return;
          const HN = null !== (uN = null === (KN = TN.TVN(VN)) || void 0 === KN ? void 0 : KN.name) && void 0 !== uN ? uN : null,
            FN = function(NN, nN) {
              const eN = NN.split("|")[0];
              return JN(eN) && nN !== Wt && "Sky Pack" !== nN ? eN : null
            }(ON, HN);
          if (null !== FN) return void(Rn.tap(FN, performance.now()) && bh(TN, VN, FN, iN));
          if (!yt(HN)) return;
          const fN = Xn.isNewPress(performance.now()),
            rN = function(NN, nN, eN) {
              return !yt(nN) || eN ? null : Ut(NN)
            }(ON, HN, TN.isPlayerCrouching(VN));
          null !== rN && fN && TN.zT(nN, eN, tN, rN)
        },
        onPlayerAttemptAltAction: (NN, nN, eN, tN, ON) => {
          if (function(NN, nN, eN, tN, ON) {
              "Workbench" === tN.split("|")[0] && NN.getClientOption(eN, "canCraft") && (wh.open("Workbench", ON.get(), Zh(NN)), nN.send("baf2WorkbenchOpened", null))
            }(TN, hN, VN, ON, iN), yh(TN, VN, ON)) return "preventAction";
          sN.onAltAction(TN, VN, ON)
        },
        onReceivedMessageFromServer: (NN, nN) => {
          if ("baf2MachineStatus" === NN) {
            var eN, tN, ON, FN, fN, rN, dN, BN, RN, XN, YN, JN, ZN, GN, sN, cN;
            const NN = nN,
              VN = NN.baf2MachineTaught;
            uN.set(NN.baf2MachinePos, {
              status: NN.baf2MachineStatus,
              power: null !== (eN = NN.baf2MachinePower) && void 0 !== eN ? eN : null,
              opLeftMs: null !== (tN = NN.baf2MachineOpLeftMs) && void 0 !== tN ? tN : null,
              dug: NN.baf2MachineYield ? {
                item: NN.baf2MachineYield,
                name: gN([NN.baf2MachineYield])[NN.baf2MachineYield]
              } : null,
              powerCap: null !== (ON = NN.baf2MachinePowerCap) && void 0 !== ON ? ON : null,
              powerRates: null !== (FN = NN.baf2MachinePowerRates) && void 0 !== FN ? FN : null,
              coupled: !0 === NN.baf2MachineCoupled,
              couplerLevel: null !== (fN = NN.baf2MachineCoupler) && void 0 !== fN ? fN : 1,
              taught: VN,
              taughtName: VN ? gN([VN])[VN] : null,
              tier: null !== (rN = NN.baf2MachineTier) && void 0 !== rN ? rN : null,
              input: null !== (dN = NN.baf2MachineInput) && void 0 !== dN ? dN : null,
              inertCoupler: null !== (BN = NN.baf2MachineInertCoupler) && void 0 !== BN ? BN : null,
              inputShort: null !== (RN = NN.baf2MachineInputShort) && void 0 !== RN ? RN : null,
              field: null !== (XN = NN.baf2MachineField) && void 0 !== XN ? XN : null,
              noSeeds: !0 === NN.baf2MachineNoSeeds,
              fuelFed: !0 === NN.baf2MachineFuelFed,
              fuelFeeds: !0 === NN.baf2MachineFuelFeeds,
              coreFull: !0 === NN.baf2MachineCoreFull,
              waterUnpowered: !0 === NN.baf2MachineWaterUnpowered,
              powerShort: !0 === NN.baf2MachinePowerShort,
              powerWait: !0 === NN.baf2MachinePowerWait,
              reactorPowered: !0 === NN.baf2MachineReactorPowered,
              fuelLeftMs: null !== (YN = NN.baf2MachineFuelLeftMs) && void 0 !== YN ? YN : null,
              burning: null !== (JN = NN.baf2MachineBurning) && void 0 !== JN ? JN : null,
              fuelKeep: null !== (ZN = NN.baf2MachineFuelKeep) && void 0 !== ZN ? ZN : null,
              water: null !== (GN = NN.baf2MachineWater) && void 0 !== GN ? GN : null,
              farm: null !== (sN = NN.baf2MachineFarm) && void 0 !== sN ? sN : null,
              cryo: null !== (cN = NN.baf2MachineCryo) && void 0 !== cN ? cN : null
            })
          } else if ("baf2StationOpen" === NN) {
            const NN = nN.baf2Station;
            Rn.consumeServerOpen(NN, performance.now()) || bh(TN, VN, NN, iN)
          } else if ("baf2Power" === NN) {
            const NN = nN;
            DN.set(NN), NN.baf2PowerOpen && (Gn({
              kind: "power"
            }), (0, KO.D)())
          } else if (NN === Vn.v) {
            const NN = nN;
            vN.set(NN), NN.baf2WaterOpen && (Gn({
              kind: "water"
            }), (0, KO.D)())
          } else if ("baf2RxPlans" === NN) {
            var oN, yN, MN;
            const NN = nN;
            IN.ET(NN);
            const eN = new Set(NN.baf2RxPlanList.map((NN => {
              let [nN, eN, tN] = NN;
              return `${nN},${eN},${tN}`
            })));
            EN.retain(eN);
            const tN = null === (oN = KN.get()) || void 0 === oN ? void 0 : oN.kind,
              ON = "reactor" === tN ? null === (yN = UN.get()) || void 0 === yN ? void 0 : yN.status.baf2RxAt : "battery" === tN ? null === (MN = xN.get()) || void 0 === MN ? void 0 : MN.status.baf2BatAt : void 0;
            ON && cn.has(ON.join(",")) && !eN.has(ON.join(",")) && sn(), cn = eN
          } else if ("baf2RxStatus" === NN) {
            const NN = nN;
            UN.set(NN), NN.baf2RxOpen && (Gn({
              kind: "reactor"
            }), (0, KO.D)())
          } else if ("baf2BatStatus" === NN) {
            const NN = nN;
            xN.set(NN), NN.baf2BatOpen && (Gn({
              kind: "battery"
            }), (0, KO.D)())
          } else if ("baf2RxAlarm" === NN) EN.ET(nN);
          else if ("baf2Bomb" === NN) qN.ET(nN, TN.getPositionView(VN));
          else if ("baf2Fallout" === NN) Nn.ET(nN);
          else if ("baf2ColBeams" === NN) en.onBeams(nN);
          else if ("baf2ColStatus" === NN) {
            const NN = nN;
            var SN, kN;
            if (en.onStatus(NN), NN.baf2ColOpen) en.onOpen(null !== (SN = null === (kN = TN.TVN(VN)) || void 0 === kN ? void 0 : kN.name) && void 0 !== SN ? SN : null), Gn({
              kind: "collider"
            }), (0, KO.D)()
          } else if ("baf2Terminal" === NN) {
            const NN = nN;
            var QN;
            if (pN.apply(NN)) NN.baf2TermReset && (Gn({
              kind: "terminal"
            }), (0, KO.D)());
            else "terminal" === (null === (QN = KN.get()) || void 0 === QN ? void 0 : QN.kind) && (KN.set(null), (0, KO.k)())
          } else if ("baf2Core" === NN) {
            var lN;
            const NN = nN;
            if (HN(!0 === NN.baf2CoreNuclear), function(NN, nN) {
                return "core" === (null === NN || void 0 === NN ? void 0 : NN.kind) && nN.baf2CoreTier > NN.core.message.baf2CoreTier
              }(KN.get(), NN)) return void(0, KO.k)();
            if (NN.baf2CoreRefresh && "core" !== (null === (lN = KN.get()) || void 0 === lN ? void 0 : lN.kind)) return;
            Gn({
              kind: "core",
              core: Ih(NN, gN)
            }), NN.baf2CoreRefresh || (0, KO.D)()
          } else if ("baf2WrenchUndo" === NN) {
            const {
              baf2WrenchPos: NN,
              baf2WrenchBlock: eN
            } = nN;
            TN.zT(NN[0], NN[1], NN[2], eN)
          } else if ("baf2Toast" === NN) {
            const NN = nN;
            aN.heard(performance.now(), NN.baf2ToastMs), wN.show(NN)
          } else if ("baf2Area" === NN) bN.arrive(nN, null !== KN.get());
          else if ("baf2Quest" === NN) {
            const NN = nN;
            HN(!0 === NN.baf2QuestNuclear), iN.set(NN, function(NN, nN) {
              var eN, tN, ON, VN, uN;
              const KN = [];
              for (const [, , fN, , , , , , rN, dN] of NN.baf2QuestSteps) null !== fN && KN.push(fN), KN.push(...null !== rN && void 0 !== rN ? rN : [], ...null !== dN && void 0 !== dN ? dN : []);
              NN.baf2QuestReward && KN.push(NN.baf2QuestReward);
              const HN = null === (eN = NN.baf2QuestSide) || void 0 === eN ? void 0 : eN[2][2];
              HN && KN.push(HN), KN.push(...null !== (tN = null === (ON = NN.baf2QuestSide) || void 0 === ON ? void 0 : ON[2][8]) && void 0 !== tN ? tN : [], ...null !== (VN = null === (uN = NN.baf2QuestSide) || void 0 === uN ? void 0 : uN[2][9]) && void 0 !== VN ? VN : []);
              for (const [fN] of null !== (FN = NN.baf2QuestAlso) && void 0 !== FN ? FN : []) {
                var FN;
                KN.push(fN)
              }
              return nN(KN)
            }(NN, gN)), ch(NN.baf2QuestTier)
          } else if ("baf2Route" === NN) ! function(NN, nN) {
            let {
              baf2RouteCells: eN,
              baf2RouteInto: tN
            } = nN;
            0 !== eN.length && tN ? NN.setRouteChevrons({
              cells: eN.map(((NN, nN) => {
                const [ON, , VN] = function(NN, nN, eN) {
                  const tN = eN + 1 < NN.length ? NN[eN + 1] : nN;
                  return [tN[0] - NN[eN][0], 0, tN[2] - NN[eN][2]]
                }(eN, tN, nN);
                return {
                  pos: NN,
                  way: [ON, VN]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : NN.setRouteChevrons(null)
          }(TN, nN);
          else if ("baf2QuestBook" === NN) iN.setBook(nN);
          else if ("baf2Stalls" === NN) LN.set(nN.baf2StallCells);
          else if (NN === He.j) jN.onMoves(nN);
          else if (NN === He.f) jN.onLines(nN);
          else if ("baf2Labels" === NN) CN.ET(nN);
          else if ("baf2DropMap" === NN) Gn({
            kind: "dropMap",
            dropMap: nN
          }), (0, KO.D)();
          else if ("baf2Islands" === NN) {
            var PN, mN;
            const NN = nN;
            if (hN.syncIslandEdits(NN.baf2IslandsAnswered), !NN.baf2IslandsOpen && "islands" !== (null === (PN = KN.get()) || void 0 === PN ? void 0 : PN.kind)) return;
            if (NN.baf2IslandsOpen) {
              var WN, zN;
              const nN = HO.d.get("openEverythingMenuName"),
                eN = "other" !== (Hn = {
                  askedAtMs: Yn,
                  reaskedAtMs: gn,
                  nowMs: Date.now(),
                  panel: null !== (WN = null === (zN = KN.get()) || void 0 === zN ? void 0 : zN.kind) && void 0 !== WN ? WN : null,
                  inGameMenu: HO.d.get("openInGameMenuName"),
                  everythingMenu: null === nN ? null : nN === Oe.o.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== NN.baf2IslandsFocusInvite
                }).everythingMenu && (!!Hn.focusInvite || "islands" === Hn.panel && "clientGame" === Hn.inGameMenu || !(Hn.nowMs - Hn.reaskedAtMs < iO.c) && (Hn.nowMs - Hn.askedAtMs < iO.c ? "core" === Hn.panel && "clientGame" === Hn.inGameMenu && null === Hn.everythingMenu : "shop" === Hn.everythingMenu || null === Hn.inGameMenu));
              if (Yn = -1 / 0, gn = -1 / 0, !eN) return void Zn()
            }
            const eN = (tn = NN.baf2IslandsOpen, On = "islands" === (null === (mN = KN.get()) || void 0 === mN ? void 0 : mN.kind), un = Jn, Kn = Date.now(), tn && !On && Kn - un < iO.c);
            Gn({
              kind: "islands",
              islands: NN,
              arrivedAtMs: Date.now(),
              backToCore: HF(KN.get())
            }), eN && (Jn = -1 / 0, gn = Date.now(), hN.send(nn, {
              baf2IslandsAction: "open"
            })), NN.baf2IslandsOpen && ("clientGame" !== HO.d.get("openInGameMenuName") && (0, FO.g)(), (0, KO.D)())
          } else if ("baf2CoopTransfer" === NN) {
            var AN;
            const NN = nN;
            NN.baf2TransferOn ? (Gn({
              kind: "transfer",
              transfer: NN,
              arrivedAtMs: Date.now()
            }), (0, KO.D)()) : "transfer" === (null === (AN = KN.get()) || void 0 === AN ? void 0 : AN.kind) && (0, KO.k)()
          } else "baf2IslandLeft" === NN ? (bN.dropHeld(), null !== KN.get() && sn(), "inventory" === HO.d.get("openInGameMenuName") && (0, FO.g)()) : "baf2Arc" === NN ? dn.ET(TN, nN) : "baf2Blade" === NN ? Ln.onBlade(TN, nN) : "baf2JetFlame" === NN ? Bn.ET(TN, nN) : "baf2GearPower" === NN && jn.ET(nN);
          var tn, On, un, Kn, Hn
        }
      };
      return Cn
    }
  },
  42715: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      e: () => KN
    });
    var tN = eN(448),
      ON = eN(37438),
      VN = eN(5750);

    function uN(NN) {
      const nN = (0, VN.d)(NN);
      return (0, tN.wc)(NN, void 0 === nN ? void 0 : (0, ON.displayNameOf)(nN))
    }

    function KN(NN, nN) {
      return NN(uN(nN))
    }
  },
  42743: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      const tN = new Set,
        ON = new ResizeObserver(eN),
        VN = () => {
          const nN = new Set(document.querySelectorAll(NN));
          let VN = !1;
          for (const NN of tN) nN.has(NN) || (ON.unobserve(NN), tN.delete(NN), VN = !0);
          for (const NN of nN) tN.has(NN) || (ON.observe(NN), uN.observe(NN, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), tN.add(NN));
          VN && eN()
        },
        uN = new MutationObserver((nN => {
          nN.some((NN => "attributes" === NN.type)) && eN(), nN.some((nN => function(NN, nN, eN) {
            if ("childList" !== NN.type) return !1;
            for (const tN of NN.addedNodes)
              if (tN instanceof Element && (tN.matches(nN) || tN.querySelector(nN))) return !0;
            for (const tN of NN.removedNodes)
              if (tN instanceof Element)
                for (const NN of eN)
                  if (tN.contains(NN)) return !0;
            return !1
          }(nN, NN, tN))) && VN()
        }));
      uN.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const KN of nN) ON.observe(KN);
      return window.addEventListener("resize", eN), VN(), eN(), () => {
        ON.disconnect(), uN.disconnect(), window.removeEventListener("resize", eN)
      }
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  42731: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN
    });
    var tN = eN(42727);
    const ON = 5,
      VN = [0, 0, 0],
      uN = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function KN(NN, nN, eN, KN, HN, FN) {
      let [fN, rN, dN] = KN;
      const LN = (fN + .5 - eN[0]) ** 2 + (rN - eN[1]) ** 2 + (dN + .5 - eN[2]) ** 2;
      let BN = null;
      LN <= FN ** 2 && (VN[0] = fN + .5, VN[1] = rN + HN, VN[2] = dN + .5, BN = nN.projectWorldPosToViewport(VN));
      const jN = null !== BN && BN.x > -ON && BN.x < 100 + ON && BN.y > -ON && BN.y < 100 + ON;
      return (0, tN.g)(NN, !jN), jN ? (uN.x = BN.x, uN.y = BN.y, uN.distSq = LN, uN) : null
    }
  },
  42724: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => KN,
      h: () => uN
    });
    var tN = eN(1236);
    const ON = "(max-height: 420px), (max-width: 650px)";

    function VN() {
      return (0, tN.b)(ON)
    }

    function uN(NN) {
      return (0, tN.i)(ON, NN)
    }

    function KN() {
      return (0, tN.e)(ON)
    }
  },
  42727: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN
    });
    const tN = new WeakMap;

    function ON(NN) {
      let nN = tN.get(NN);
      return nN || (nN = {
        hidden: NN.hidden,
        x: NaN,
        y: NaN
      }, tN.set(NN, nN)), nN
    }

    function VN(NN, nN) {
      const eN = ON(NN);
      eN.hidden !== nN && (eN.hidden = nN, NN.hidden = nN)
    }

    function uN(NN, nN, eN) {
      const tN = ON(NN);
      tN.x === nN && tN.y === eN || (tN.x = nN, tN.y = eN, NN.style.translate = `${nN}vw ${eN}vh`)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);