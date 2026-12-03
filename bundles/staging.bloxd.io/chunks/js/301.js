export const id = 301;
export const ids = [301];
export const modules = {
  41856: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      e: () => pU,
      g: () => nU,
      j: () => dU,
      m: () => oU,
      p: () => WU,
      t: () => AU
    });
    const tU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aU = [0, 1, 2, 0, 2, 3],
      gU = [4, 5];

    function pU(UU, uU, FU, tU, aU) {
      for (let pU = 0; pU < 6; pU++) gU.includes(pU) === aU && KU(UU, uU, FU, tU, pU)
    }

    function nU(UU, uU, FU, tU) {
      for (let aU = 0; aU < 6; aU++) KU(UU, uU, FU, tU, aU)
    }

    function NU(UU, uU, FU, tU, aU) {
      for (let gU = 0; gU < 3; gU++) {
        const [pU, NU] = [(gU + 1) % 3, (gU + 2) % 3];
        for (const dU of [-1, 1])
          for (const AU of [-1, 1]) {
            const oU = [FU[0], FU[1], FU[2]];
            oU[pU] += dU * tU[pU] / 2, oU[NU] += AU * tU[NU] / 2;
            const WU = [aU, aU, aU];
            WU[gU] = tU[gU] + aU, nU(UU, uU, oU, WU)
          }
      }
    }

    function dU(UU, uU, FU, gU, pU) {
      for (let nU = 0; nU < 6; nU++)
        for (const NU of [0, 1]) {
          const [dU, AU, oU] = [NU + 2, NU + 1, (NU + 3) % 4], WU = UU.length / 3;
          for (const [uU, aU] of [
              [NU, AU],
              [dU, AU],
              [dU, oU],
              [NU, oU]
            ])
            for (let NU = 0; NU < 3; NU++) {
              const dU = tU[3 * (4 * nU + uU) + NU],
                AU = tU[3 * (4 * nU + aU) + NU];
              UU.push((dU + (AU - dU) * pU) * gU / 2 + FU[NU])
            }
          for (const UU of aU) uU.push(WU + UU)
        }
    }

    function AU(UU, uU, FU) {
      const tU = [uU[0] - UU[0], uU[1] - UU[1], uU[2] - UU[2]],
        aU = [(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2],
        gU = [];
      for (let pU = 0; pU < 3; pU++) {
        const nU = (pU + 1) % 3,
          NU = (pU + 2) % 3;
        for (const dU of [UU[nU], uU[nU]])
          for (const AU of [UU[NU], uU[NU]]) {
            const UU = [0, 0, 0],
              uU = [FU, FU, FU];
            UU[pU] = aU[pU], uU[pU] = tU[pU] + FU, UU[nU] = dU, UU[NU] = AU, gU.push([UU, uU])
          }
      }
      return gU
    }

    function oU(UU, uU, FU) {
      const tU = uU[0][0],
        aU = [],
        gU = [];
      for (const [pU, NU] of uU) nU(aU, gU, [pU[0] - tU[0], pU[1] - tU[1], pU[2] - tU[2]], NU);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function WU(UU, uU, FU, tU) {
      const aU = [],
        gU = [];
      for (const [pU, NU, dU, AU, oU, WU] of uU) nU(aU, gU, [AU + .5, oU + .5, WU + .5], [pU, NU, dU]);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function KU(UU, uU, FU, gU, pU) {
      let [nU, NU, dU] = FU, [AU, oU, WU] = gU;
      const KU = UU.length / 3;
      for (let aU = 4 * pU; aU < 4 * pU + 4; aU++) UU.push(tU[3 * aU] * AU / 2 + nU, tU[3 * aU + 1] * oU / 2 + NU, tU[3 * aU + 2] * WU / 2 + dU);
      for (const tU of aU) uU.push(KU + tU)
    }
  },
  41797: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => Rb
    });
    var tU = FU(55);
    const aU = [{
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
      gU = 10;
    let pU = !0;

    function nU() {
      return pU
    }

    function NU(UU) {
      pU = UU
    }
    const dU = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function AU() {
      return pU ? aU.length : gU
    }

    function oU(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = aU[UU - 1]) || void 0 === FU ? void 0 : FU.reactorTier) && void 0 !== uU ? uU : 0
    }

    function WU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oU(UU) > 0;
      return FU && !pU ? "hidden" : UU <= uU ? "open" : FU ? uU < 5 ? "hidden" : uU < gU ? "teaser" : "locked" : "locked"
    }

    function KU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: tU,
        n: aU
      } = eU(UU);
      return {
        key: uU[tU],
        params: {
          [tU]: FU ? String(aU) : aU
        }
      }
    }
    const xU = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function LU(UU, uU) {
      return oU(UU) > 0 && uU < gU
    }

    function eU(UU) {
      const uU = oU(UU);
      if (uU > 0) return {
        kind: "atomic",
        n: uU,
        short: `A${uU}`
      };
      const FU = function(UU) {
        return UU >= 6 && UU <= 10 ? UU - 6 + 1 : 0
      }(UU);
      return FU > 0 ? {
        kind: "stage",
        n: FU,
        short: `S${FU}`
      } : {
        kind: "tier",
        n: UU,
        short: String(UU)
      }
    }

    function bU(UU) {
      return aU[Math.max(1, Math.min(UU, aU.length)) - 1]
    }

    function qU(UU, uU) {
      return UU < uU ? function(UU) {
        var uU;
        return null !== (uU = aU[UU]) && void 0 !== uU ? uU : null
      }(UU) : null
    }
    const CU = "baf2CoreRequest";

    function vU(UU) {
      var uU;
      return null !== (uU = UU.baf2CoreOpen) && void 0 !== uU ? uU : gU
    }
    const iU = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function sU(UU) {
      return iU.includes(UU)
    }
    const GU = (UU, uU) => uU.map((uU => [uU, [UU]])),
      PU = Object.fromEntries([...GU("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...GU("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...GU("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...GU("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...GU("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...GU("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...GU("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...GU("Parts Bench", ["Focus Lens"]), ...GU("Machine Bench", ["Laser", "Collider"]), ...GU("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...GU("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...GU("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...GU("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...GU("Tool Bench", ["Mob Cage"]), ...GU("Tool Bench", ["Pocket Terminal"]), ...GU("Tool Bench", ["Comet Beacon"]), ...GU("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function hU(UU) {
      var uU;
      return null !== (uU = PU[UU]) && void 0 !== uU ? uU : ["Workbench"]
    }

    function EU(UU) {
      return hU(UU)[0]
    }
    aU.slice(1).map(((UU, uU) => `Core Tier ${uU+2}`));
    var yU = FU(11314);
    const cU = ["on", "hud", "off"];

    function zU(UU) {
      return "on" === UU
    }
    const JU = "baf2RxRequest";

    function SU(UU, uU) {
      for (var FU = arguments.length, tU = new Array(FU > 2 ? FU - 2 : 0), aU = 2; aU < FU; aU++) tU[aU - 2] = arguments[aU];
      return {
        baf2RxAt: [UU[0], UU[1], UU[2]],
        baf2RxVerb: uU,
        baf2RxArgs: tU
      }
    }
    const ZU = 2,
      jU = 4,
      QU = 8,
      rU = 16,
      IU = 32,
      kU = 64,
      BU = 128,
      MU = 256,
      XU = 512;
    var RU = FU(384);
    const fU = "Mob Farm",
      lU = {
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
      OU = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      TU = {
        1: 20,
        2: 60,
        3: 120
      },
      HU = "Caged ",
      mU = " Spawner Block";

    function wU(UU) {
      return `lifeform:${(0,RU.Ee)(UU)}`
    }

    function YU(UU) {
      if (!UU) return null;
      if (UU.startsWith(HU)) {
        const uU = UU.slice(6);
        return OU.includes(uU) ? uU : null
      }
      if (UU.endsWith(mU)) {
        const uU = UU.slice(0, -14);
        return void 0 !== lU[uU] ? uU : null
      }
      return null
    }

    function VU(UU) {
      return !0 === UU.mobFarm
    }

    function DU(UU, uU) {
      return TU[lU[uU]] * UU.opMs / 1e3
    }
    const Uu = new Map;
    const uu = "baf2IslandsRequest",
      Fu = "baf2CoopRequest";

    function tu(UU) {
      const uU = aU.findIndex((uU => uU.unlocks.includes(UU)));
      return uU < 0 ? 1 : uU + 1
    }

    function au(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    var gu = FU(41744);
    const pu = "baf2TerminalRequest";

    function nu(UU, uU) {
      const FU = "number" === typeof UU ? UU : "one" === UU ? 1 : "stack" === UU ? 99 : uU;
      return Math.min(uU, FU)
    }
    const Nu = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function du(UU) {
      return [0, 1, 2, 3].map((uU => 0 !== (UU & 1 << uU)))
    }

    function Au(UU) {
      const uU = [];
      for (let FU = 8; FU + 2 < UU.length; FU += 3) uU.push([UU[FU], UU[FU + 1], UU[FU + 2]]);
      return {
        focus: [UU[0], UU[1], UU[2]],
        lasers: du(UU[3]),
        open: du(UU[4]),
        live: du(UU[5]),
        on: 1 === UU[6],
        state: Nu[UU[7]],
        blockers: uU
      }
    }
    const ou = "baf2ColRequest",
      Wu = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Ku = [{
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
    const xu = "Biomass",
      Lu = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function eu(UU) {
      return {
        input: xu,
        inputAmount: 1,
        output: UU,
        outputAmount: 1
      }
    }
    const bu = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      qu = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Cu = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      vu = function(UU, uU) {
        return {
          input: UU,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: uU,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      iu = function(UU, uU) {
        return {
          ...vu(UU, uU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      su = qu.map((UU => iu(UU, "Biomass", 2))),
      Gu = {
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
          recipes: [vu("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), vu("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), vu("Raw Gold", "Gold Grit", 2), vu("Messy Stone", "Sand"), vu("Gravel", "Sand"), vu("Raw Voltite", "Voltite Dust", 2), vu("Moonstone", "Moonstone Dust", 4), vu("Wheat Seeds", "Fertiliser"), vu("Raw Uranium", "Uranium Grit", 2), iu("Mossy Messy Stone", "Sand"), ...su],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [vu("Iron Grit", "Iron Bar"), vu("Copper Grit", "Copper Bar"), vu("Gold Grit", "Gold Bar"), vu("Raw Iron", "Iron Bar"), vu("Raw Copper", "Copper Bar"), vu("Raw Gold", "Gold Bar"), vu("Sand", "Glass"), vu("Messy Stone", "Stone"), ...RU.ed.map((UU => vu(UU, "Charcoal", 1, 4))), vu("Wheat", "Bread", 1, 2), ...qu.map(((UU, uU) => iu(UU, Cu[uU])))],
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
          recipes: [vu("Iron Bar", "Iron Plate"), vu("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [vu("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [vu("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [vu("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), vu("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), vu("Raw Gold", "Gold Grit", 3), vu("Raw Voltite", "Voltite Dust", 3), vu("Messy Stone", "Sand", 2), vu("Gravel", "Sand", 2), vu("Moonstone", "Moonstone Dust", 6), vu("Raw Uranium", "Uranium Grit", 3), iu("Mossy Messy Stone", "Sand", 2), ...su],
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
          table: Wu
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [vu("Coal", "Diamond", 1, 24), vu("Voltite Dust", "Moonstone", 1, 12)],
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
        ...gu.g
      },
      Pu = {
        Crusher: [vu("Spent Pellet", "Glow Dust"), vu("Wheat Seeds", "Biomass"), vu("Wheat", "Biomass"), vu("Dead Bush", "Biomass"), vu("Dusk Moss", "Biomass"), vu("Rotten Flesh", "Biomass"), vu("Bone", "Biomass", 2)],
        "Shatter Mill": [vu("Spent Pellet", "Glow Dust"), vu("Wheat Seeds", "Biomass"), vu("Wheat", "Biomass"), vu("Dead Bush", "Biomass"), vu("Dusk Moss", "Biomass"), vu("Rotten Flesh", "Biomass"), vu("Bone", "Biomass", 2), ...RU.ed.map((UU => vu(UU, "Biomass")))],
        Smelter: [vu("Biomass", "Fertiliser", 2)],
        Press: [vu("Coal", "Graphite", 1, 4)]
      },
      hu = "Power Coupler",
      Eu = "Advanced Coupler",
      yu = "Nova Coupler",
      cu = [{
        item: hu,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Eu,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: yu,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const zu = new Map;

    function Ju(UU) {
      var uU, FU;
      return null !== (uU = null !== (FU = UU.fuelSlot) && void 0 !== FU ? FU : UU.couplerSlot) && void 0 !== uU ? uU : null
    }

    function Su(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!UU.couplable) throw new Error(`${UU.kind} takes no Power Coupler`);
      let FU = zu.get(UU);
      FU || (FU = [], zu.set(UU, FU));
      let tU = FU[uU];
      if (!tU) {
        var aU;
        const {
          divisor: gU,
          powerPerS: pU
        } = cu[uU - 1], nU = UU.opMs / gU, NU = void 0 !== UU.fluidMade || void 0 !== UU.cryoMade ? UU.powerPerOp : pU * nU / 1e3;
        tU = {
          ...UU,
          fuelSlot: null,
          couplerSlot: null !== (aU = Ju(UU)) && void 0 !== aU ? aU : void 0,
          opMs: nU,
          powerPerOp: NU,
          coupled: !0
        }, uU > 1 && (tU = {
          ...tU,
          couplerLevel: uU
        }), FU[uU] = tU
      }
      return tU
    }
    const Zu = new Map;
    const ju = new Map;

    function Qu(UU, uU) {
      if (null === uU || (FU = uU, !Lu.includes(FU))) return UU;
      var FU;
      let tU = ju.get(uU);
      return tU || (tU = {
        ...UU,
        recipes: [eu(uU)]
      }, ju.set(uU, tU)), tU
    }

    function ru(UU) {
      return !0 === UU.synth
    }
    const Iu = (UU, uU, FU, tU) => ({
        output: UU,
        outputAmount: uU,
        tier: FU,
        inputs: tU.map((UU => {
          let [uU, FU] = UU;
          return {
            item: uU,
            amount: FU
          }
        }))
      }),
      ku = Object.fromEntries([Iu("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Iu("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Iu("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Iu("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Iu("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Iu("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Iu("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Iu("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Iu("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Iu("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Iu("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Iu("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Iu("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Iu("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Iu("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Iu("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Iu("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Iu("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Iu("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Iu("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Iu("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Iu("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Iu("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Iu("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Iu("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Iu("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Iu("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Iu("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Iu("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Iu("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((UU => [UU.output, UU]))),
      Bu = new Map;

    function Mu(UU, uU) {
      let FU = Gu[UU];
      if (uU.atomic && (FU = function(UU) {
          const uU = Pu[UU.kind];
          if (!uU) return UU;
          let FU = Zu.get(UU.kind);
          if (!FU) {
            const tU = new Set(uU.map((UU => UU.input))),
              aU = UU.recipes.filter((UU => !tU.has(UU.input)));
            FU = {
              ...UU,
              recipes: [...aU, ...uU]
            }, Zu.set(UU.kind, FU)
          }
          return FU
        }(FU)), FU.synth) return Qu(FU, uU.taught);
      if (uU.coupled && FU.couplable) return Su(FU, uU.level);
      const tU = FU.inputSlots && null !== uU.taught ? ku[uU.taught] : void 0;
      if (!tU) return FU;
      const aU = `${UU}|${tU.output}`;
      let gU = Bu.get(aU);
      return gU || (gU = {
        ...FU,
        bench: tU
      }, Bu.set(aU, gU)), gU
    }
    const Xu = ["Diamond", "Moonstone"];

    function Ru(UU) {
      return new Set(UU.flatMap((UU => UU.bonus ? [UU.output, UU.bonus.item] : [UU.output])).filter((UU => !Xu.includes(UU))))
    }
    const fu = Object.values(Gu).flatMap((UU => UU.recipes));
    Ru(fu.filter((UU => !0 !== UU.nuclear))), Ru([...fu.filter((UU => !0 === UU.nuclear)), ...Object.values(Pu).flat()]);

    function lu(UU) {
      return null === UU.inputSlot && void 0 === UU.inputSlots && void 0 === UU.powerMade && void 0 === UU.fluidMade && !UU.treeCutter && void 0 === UU.table
    }

    function Ou(UU) {
      return !0 === UU.treeCutter
    }
    const Tu = ["Voltite Cell"];

    function Hu(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = UU.fuels) || void 0 === FU ? void 0 : FU.some((UU => Tu.includes(UU)))) && void 0 !== uU && uU
    }
    const mu = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(RU.ed.map((UU => [UU, 8e3]))),
        ...Object.fromEntries(RU.Kd.map((UU => [UU, 2e3]))),
        "Voltite Cell": 12e4
      },
      wu = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Yu = {
        "Uranium Deposit": 4e3
      };

    function Vu(UU) {
      var uU;
      return null !== (uU = Object.keys(wu).find((uU => wu[uU] === UU))) && void 0 !== uU ? uU : null
    }

    function Du(UU) {
      return bu.includes(UU)
    }

    function UF(UU) {
      return !0 !== UU.nuclear || nU()
    }
    var uF = FU(371);
    var FF = FU(11397),
      tF = FU(11324),
      aF = FU(11404),
      gF = FU(11390);
    const pF = "Reactor Controller",
      nF = "Reactor Port",
      NF = "Battery Cell",
      dF = ["fuel", "water", "waste"],
      AF = {
        fuel: nF,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      oF = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      WF = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      KF = "Reactor Frame",
      xF = "Reactor Glass",
      LF = {
        edge: [KF],
        cap: [xF, nF],
        wall: [xF, nF],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [pF]
      },
      eF = {
        edge: [NF],
        cap: [NF],
        wall: [NF],
        inside: [NF],
        ctrl: [NF]
      },
      bF = ["edge", "cap", "wall", "inside"],
      qF = ["Reactor Slag"];

    function CF(UU) {
      return qF.includes(vF(UU))
    }

    function vF(UU) {
      const uU = UU.indexOf("|");
      return uU < 0 ? UU : UU.slice(0, uU)
    }

    function iF(UU) {
      return vF(UU) === pF ? "reactor" : null
    }

    function sF(UU) {
      return vF(UU) !== nF ? null : UU.endsWith("|Water") ? "water" : UU.endsWith("|Waste") ? "waste" : "fuel"
    }

    function GF(UU) {
      const uU = sF(UU);
      return null === uU ? null : EF(AF[dF[(dF.indexOf(uU) + 1) % dF.length]], function(UU) {
        return UU.includes(PF)
      }(UU))
    }
    const PF = "|meta|rot1|Formed",
      hF = new Set([KF, xF, nF]);

    function EF(UU, uU) {
      var FU;
      const tU = vF(UU);
      if (!hF.has(tU)) return UU;
      if (tU !== nF) return uU ? tU + PF : tU;
      const aU = null !== (FU = sF(UU)) && void 0 !== FU ? FU : "fuel";
      return uU ? "fuel" === aU ? tU + PF : `${tU}${PF}|${"water"===aU?"Water":"Waste"}` : AF[aU]
    }

    function yF(UU, uU) {
      const FU = TF(UU, uU);
      if ("Air" === FU) return !1;
      const tU = "reactor" === UU ? LF : eF;
      return bF.some((UU => tU[UU].includes(FU))) || "reactor" === UU && qF.includes(FU)
    }

    function cF(UU) {
      return WF[UU]
    }

    function zF(UU) {
      var uU;
      return null !== (uU = oF[UU]) && void 0 !== uU ? uU : oF[1]
    }

    function JF(UU) {
      const [uU, , FU] = zF(UU);
      return [FU, 0, -uU]
    }

    function SF(UU, uU, FU, tU, aU, gU) {
      return {
        ctrl: [UU[0], UU[1], UU[2]],
        rot: oF[uU] ? uU : 1,
        w: FU,
        h: tU,
        d: aU,
        cu: gU[0],
        cv: gU[1]
      }
    }

    function ZF(UU, uU) {
      return "reactor" === UU ? [Math.floor((uU - 1) / 2), 0] : [0, 0]
    }

    function jF(UU, uU, FU, tU, aU) {
      let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.rot;
      if (FU === UU.w && tU === UU.h && aU === UU.d && gU === UU.rot) return UU;
      const [pU] = ZF(uU, UU.w);
      if (UU.cu === pU && UU.cv <= 1) return SF(UU.ctrl, gU, FU, tU, aU, ZF(uU, FU));
      const nU = (UU, uU) => Math.max(1, Math.min(uU, UU));
      return SF(UU.ctrl, gU, FU, tU, aU, [nU(UU.cu, FU - 2), 0 === UU.cv ? 0 : nU(UU.cv, tU - 2)])
    }
    const QF = 11,
      rF = 2 * QF + 1;
    new Uint8Array(rF * rF * rF);

    function IF(UU) {
      return UU.w * UU.h * UU.d
    }

    function kF(UU) {
      const uU = JF(UU.rot);
      return [UU.ctrl[0] - uU[0] * UU.cu, UU.ctrl[1] - UU.cv, UU.ctrl[2] - uU[2] * UU.cu]
    }

    function BF(UU) {
      return UU.cv * UU.d * UU.w + UU.cu
    }

    function MF(UU, uU) {
      const FU = uU % UU.w,
        tU = Math.floor(uU / UU.w) % UU.d;
      return [FU, Math.floor(uU / (UU.w * UU.d)), tU]
    }

    function XF(UU, uU) {
      const [FU, tU, aU] = MF(UU, uU), gU = kF(UU), pU = zF(UU.rot), nU = JF(UU.rot);
      return [gU[0] + nU[0] * FU - pU[0] * aU, gU[1] + tU, gU[2] + nU[2] * FU - pU[2] * aU]
    }

    function RF(UU, uU) {
      const FU = kF(UU),
        tU = zF(UU.rot),
        aU = JF(UU.rot),
        gU = uU[0] - FU[0],
        pU = uU[2] - FU[2],
        nU = gU * aU[0] + pU * aU[2],
        NU = -(gU * tU[0] + pU * tU[2]),
        dU = uU[1] - FU[1];
      return nU < 0 || nU >= UU.w || dU < 0 || dU >= UU.h || NU < 0 || NU >= UU.d ? -1 : (dU * UU.d + NU) * UU.w + nU
    }

    function fF(UU, uU) {
      if (uU === BF(UU)) return "ctrl";
      const [FU, tU, aU] = MF(UU, uU), gU = 0 === tU || tU === UU.h - 1, pU = Number(0 === FU || FU === UU.w - 1) + Number(gU) + Number(0 === aU || aU === UU.d - 1);
      return pU >= 2 ? "edge" : 1 === pU ? gU ? "cap" : "wall" : "inside"
    }

    function lF(UU, uU) {
      const [FU, tU, aU] = MF(UU, uU);
      return 0 === FU || FU === UU.w - 1 || 0 === tU || tU === UU.h - 1 || 0 === aU || aU === UU.d - 1 ? -1 : ((tU - 1) * (UU.d - 2) + (aU - 1)) * (UU.w - 2) + (FU - 1)
    }

    function OF(UU, uU) {
      const FU = UU.w - 2,
        tU = UU.d - 2,
        aU = uU % FU + 1,
        gU = Math.floor(uU / FU) % tU + 1;
      return ((Math.floor(uU / (FU * tU)) + 1) * UU.d + gU) * UU.w + aU
    }

    function TF(UU, uU) {
      const FU = vF(uU);
      return "reactor" === UU && FU === pF ? KF : FU
    }

    function HF(UU, uU, FU) {
      const tU = "ctrl" === uU ? vF(FU) : TF(UU, FU);
      return ("reactor" === UU ? LF : eF)[uU].includes(tU) ? "ok" : "Air" === tU ? "missing" : yF(UU, FU) ? "wrong" : "blocked"
    }

    function mF(UU, uU) {
      return "battery" === UU ? NF : "inside" === uU ? null : function(UU, uU) {
        if ("inside" === uU || "ctrl" === uU || "battery" === UU) return null;
        return "edge" === uU ? KF : xF
      }(UU, uU)
    }
    const wF = {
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
      YF = "Collider",
      VF = "Laser",
      DF = "Star Alloy",
      Ut = "Glow Dust",
      ut = [YF, "_Collider Focus"];

    function Ft(UU) {
      return ut.indexOf(vF(UU))
    }

    function tt(UU) {
      return vF(UU) === VF
    }

    function gt(UU) {
      return [
        [UU[0], UU[1], UU[2]],
        [UU[0], UU[1] + 1, UU[2]]
      ]
    }
    const pt = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function nt(UU, uU, FU) {
      const tU = pt[uU];
      return [UU[0] + tU[0] * FU, UU[1], UU[2] + tU[2] * FU]
    }

    function Nt(UU, uU) {
      if (uU[1] !== UU[1]) return null;
      const FU = uU[0] - UU[0],
        tU = uU[2] - UU[2];
      if (0 !== FU === (0 !== tU)) return null;
      const aU = Math.abs(FU + tU);
      if (aU > wF.LASER_D) return null;
      return {
        dir: tU < 0 ? 0 : FU > 0 ? 1 : tU > 0 ? 2 : 3,
        Zp: aU
      }
    }

    function dt(UU, uU, FU) {
      const tU = uU => Math.abs(UU[0] - uU[0]) <= 1 && Math.abs(UU[1] - uU[1]) <= 1;
      return tU(uU) || tU(FU)
    }

    function At(UU, uU) {
      return function(UU, uU, FU, tU) {
        return [0, 1, 2, 3].map((aU => {
          for (let gU = 1; gU <= wF.LASER_D; gU++) {
            const pU = nt(UU, aU, gU);
            if (dt([pU[0], pU[2]], uU, FU) || !tU(pU)) return !1
          }
          return !0
        }))
      }(gt(UU)[1], uU.spawnXZ, uU.coreXZ, (UU => UU[1] >= FF.n && UU[1] < FF.n + FF.p && UU[0] >= uU.minXZ[0] && UU[0] <= uU.maxXZ[0] && UU[2] >= uU.minXZ[1] && UU[2] <= uU.maxXZ[1]))
    }
    const ot = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Wt(UU) {
      return Math.max(48 + 16 * UU, bU(UU).machineAllowance)
    }
    const Kt = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function xt(UU) {
      const uU = UU.split("|")[0];
      return Kt.includes(uU) ? "Solar Panel" : uU === aF.c ? "Fluid Pipe" : Ft(uU) >= 0 ? "Collider" : (FU = uU, ot.includes(FU) ? uU : null);
      var FU
    }
    const Lt = "buildAFactory2Game:solarPanelDescription";
    const et = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function bt(UU, uU) {
      var FU;
      return null !== (FU = et.find((FU => {
        var tU;
        return (null !== (tU = UU.level(FU)) && void 0 !== tU ? tU : 0) >= uU
      }))) && void 0 !== FU ? FU : null
    }
    const qt = "buildAFactory2Game:";
    let Ct = null;
    const vt = {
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
      st = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Gt = {
        "Loot Chest": `${qt}lookRuinChestName`
      };

    function Pt(UU, uU) {
      var FU, tU, aU;
      let gU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uU;
      if ("Solar Panel" === xt(uU)) return {
        name: (0, RU.Le)(UU.displayName("Solar Panel")),
        detail: Lt,
        detailItem: null
      };
      const pU = uU.endsWith(" Ore"),
        NU = (Ct ??= new Set([...Object.keys((0, tF.g)()), ...Object.keys((0, aF.q)())].map((UU => UU.split("|")[0]))), Ct).has(uU),
        dU = pU || NU ? null : function(UU) {
          var uU;
          return UU.endsWith(" Log") && !UU.startsWith("Barkless ") ? "lookLog" : UU.endsWith(" Sapling") ? "lookSapling" : UU.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (uU = vt[UU]) && void 0 !== uU ? uU : null
        }(uU);
      if (!UU.isBlock(uU) || !pU && !NU && null === dU) return null;
      const AU = null !== (FU = Gt[uU]) && void 0 !== FU ? FU : (0, RU.ac)(uU, null !== (tU = UU.displayName(gU)) && void 0 !== tU ? tU : UU.displayName(uU));
      if (null !== dU) return {
        name: AU,
        detail: `${qt}${dU}`,
        detailItem: null
      };
      const oU = null !== (aU = it[uU]) && void 0 !== aU ? aU : nU() ? st[uU] : void 0;
      if (NU && void 0 !== oU) return {
        name: AU,
        detail: `${qt}${oU}`,
        detailItem: null
      };
      const WU = wu[uU];
      if (void 0 !== WU) return {
        name: AU,
        detail: `${qt}lookDeposit`,
        detailItem: (0, RU.ac)(WU, UU.displayName(WU))
      };
      const KU = UU.harvestLevel(uU);
      if (pU && "rock" === UU.harvestType(uU) && 0 !== KU) {
        const uU = bt(UU, null !== KU && void 0 !== KU ? KU : 0);
        if (uU === et[0]) return {
          name: AU,
          detail: `${qt}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== uU) return {
          name: AU,
          detail: `${qt}lookPickaxe`,
          detailItem: (0, RU.ac)(uU, UU.displayName(uU))
        }
      }
      return {
        name: AU,
        detail: (0, RU.Le)(UU.description(uU)),
        detailItem: null
      }
    }

    function ht(UU) {
      return UU < FF.n - 24
    }
    const Et = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const yt = "Wrench",
      ct = "Nova Wrench";

    function zt(UU) {
      return UU === yt || UU === ct
    }
    const Jt = [...FF.E, "Belt Lift", "Belt Drop"];
    const St = ["Belt Lift", "Belt Drop"],
      Zt = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function jt(UU) {
      return UU.split("|")[0]
    }

    function Qt(UU) {
      const uU = /\|rot(\d)/.exec(UU);
      return uU ? Number(uU[1]) : 1
    }

    function rt(UU) {
      return UU % 4 + 1
    }

    function It(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === uU && "" === FU ? UU : `${UU}|meta|rot${uU}${FU}`
    }

    function kt(UU) {
      return jt(UU) === FF.t ? (0, FF.M)(UU) ? "gateRight" : "gateLeft" : (0, FF.R)(UU)
    }

    function Bt(UU) {
      const uU = jt(UU),
        FU = Qt(UU);
      if (FF.E.includes(uU)) return (0, FF.H)(uU, rt(FU), null);
      if (uU === FF.j) return (0, FF.V)(rt(FU), (0, FF.Q)(UU));
      if (uU === FF.x) {
        const tU = Zt[(0, FF.R)(UU)];
        return null === tU ? It(uU, rt(FU)) : It(uU, FU, FF.y[tU])
      }
      return uU === FF.t ? (0, FF.M)(UU) ? It(uU, rt(FU)) : It(uU, FU, FF.l) : gF.d.includes(uU) && !St.includes(uU) || Du(uU) ? It(uU, rt(FU)) : null
    }

    function Mt(UU) {
      return gF.d.includes(UU) || Du(UU) || null !== xt(UU)
    }

    function Xt(UU) {
      return "Solar Panel" === xt(UU)
    }
    const Rt = "buildAFactory2Game:",
      ft = {
        leftFront: `${Rt}lookSplitDetail_leftFront`,
        frontRight: `${Rt}lookSplitDetail_frontRight`,
        gateRight: `${Rt}lookGateDetail_gateRight`
      };

    function lt(UU, uU) {
      var FU;
      let tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aU = kt(UU),
        gU = null === aU ? null : `${Rt}${aU.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${aU}`,
        pU = null === aU ? null : null !== (FU = ft[aU]) && void 0 !== FU ? FU : null;
      if (zt(uU) && tU) {
        const FU = jt(UU);
        return uU === ct && nU() && function(UU) {
          return Jt.includes(jt(UU))
        }(UU) ? {
          mode: gU,
          detail: pU,
          next: `${Rt}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: gU,
          detail: pU,
          next: Mt(FU) && !Xt(FU) ? `${Rt}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const NU = zt(uU) ? Bt(UU) : null;
      if (null === NU) return {
        mode: gU,
        detail: pU,
        next: null,
        nextState: null
      };
      const dU = kt(NU);
      return null === dU || Qt(NU) !== Qt(UU) ? {
        mode: gU,
        detail: pU,
        next: `${Rt}lookWrenchTurn`,
        nextState: null
      } : {
        mode: gU,
        detail: pU,
        next: `${Rt}lookWrenchNext`,
        nextState: `${Rt}lookWrenchState_${dU}`
      }
    }
    const Ot = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Tt = "Arc Caster",
      Ht = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      mt = (Object.values(Ht), "Jet Chestplate"),
      wt = "Nova Jet Chestplate",
      Yt = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Vt = Object.values(Yt);

    function Dt(UU, uU, FU) {
      return Math.min(function(UU) {
        return nU() && oU(UU) >= 5 ? 20 : 10
      }(FU), Math.floor(function(UU, uU) {
        return Math.max(0, UU) + (nU() ? Math.max(0, uU) : 0)
      }(UU, uU) / 5))
    }

    function Ua(UU, uU, FU) {
      const tU = Dt(uU, FU, UU),
        aU = oU(UU),
        gU = (aU >= 3 ? 55 : aU >= 1 ? 50 : UU >= 8 ? 45 : 30) + tU,
        pU = Math.max(100 + tU, 2 * gU);
      return {
        arcDamage: gU,
        arcPierce: UU >= 7 ? 2 : 1,
        arcChain: UU >= 10,
        barrierMax: (aU >= 4 ? 100 : aU >= 2 ? 90 : UU >= 9 ? 80 : UU >= 6 ? 60 : 40) + 5 * tU,
        barrierRegenPerS: aU >= 5 ? 20 : UU >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * tU,
        novaShieldRegenPerS: 32,
        bladeDamage: pU,
        bladePunch: Math.round(.5 * pU),
        forgeRank: tU
      }
    }
    const ua = {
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
    var Fa = FU(40116),
      ta = FU(3925),
      aa = FU(3919),
      ga = FU(22),
      pa = FU(1999),
      na = FU(1331),
      Na = FU.n(na);

    function da(UU) {
      return !0 === UU.field
    }
    const Aa = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function oa(UU) {
      return Aa.has(UU) ? `buildAFactory2Game:itemPlural_${(0,RU.Ee)(UU)}` : null
    }
    var Wa = FU(1424),
      Ka = FU(1712),
      xa = FU(2539),
      La = FU(2363),
      ea = FU(1730),
      ba = FU(40114),
      qa = FU(25),
      Ca = FU(40110),
      va = FU(41801);
    const ia = "baf2QuestView",
      sa = "baf2PlayerY",
      Ga = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Pa {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = UU, this.view = {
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
      set(UU, uU) {
        var FU, tU, aU, gU, pU, nU, NU, dU;
        const AU = JSON.stringify(UU.baf2QuestName) === JSON.stringify(this.view.name),
          oU = new Set(this.view.rows.filter((UU => UU.done)).map((UU => UU.id))),
          WU = new Set(this.view.rows.filter((UU => UU.justFinished)).map((UU => UU.id))),
          KU = UU.baf2QuestSide,
          xU = null !== KU && !0 === UU.baf2QuestSideFocus;
        let LU = !1,
          eU = 0;
        const bU = UU.baf2QuestSteps.map((UU => {
            const uU = Za(UU, Ga.has(UU[0]) ? UU[0] : "" + eU++),
              FU = AU && uU.done && !oU.has(uU.id);
            return uU.justFinished = FU || AU && uU.done && WU.has(uU.id), LU ||= FU, uU
          })),
          qU = Sa(bU);
        qU >= 0 && !xU && (bU[qU].current = !0);
        const CU = !AU && null !== UU.baf2QuestName,
          vU = JSON.stringify(KU && [KU[0], KU[1]]),
          iU = vU === JSON.stringify(null !== (FU = null === (tU = this.view.side) || void 0 === tU ? void 0 : tU.name) && void 0 !== FU ? FU : null),
          sU = null !== KU && !this.sidesSeen.has(vU);
        sU && this.sidesSeen.add(vU), this.serverTutorial = null !== (aU = UU.baf2QuestTutorial) && void 0 !== aU ? aU : "on", (null !== (gU = UU.baf2QuestTutorialSeq) && void 0 !== gU ? gU : 0) >= this.pickSeq && this.endPick();
        const GU = !AU || !iU || UU.baf2QuestTier !== this.view.tier;
        this.view = {
          name: UU.baf2QuestName,
          rows: bU,
          reward: UU.baf2QuestReward,
          goal: UU.baf2QuestGoal,
          pulse: this.view.pulse + (LU || CU ? 1 : 0),
          itemNames: uU,
          side: KU && {
            name: [KU[0], KU[1]],
            row: {
              ...Za(KU[2], "side"),
              current: xU
            },
            goal: null !== (pU = KU[3]) && void 0 !== pU ? pU : null
          },
          sideCameUpAt: sU ? Date.now() : this.view.sideCameUpAt,
          tier: UU.baf2QuestTier,
          core: UU.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (nU = UU.baf2QuestAlso) && void 0 !== nU ? nU : [],
          depth: null !== (NU = UU.baf2QuestDepth) && void 0 !== NU ? NU : null,
          tutorial: null !== (dU = this.pickedTutorial) && void 0 !== dU ? dU : this.serverTutorial,
          tutorialKnown: !0
        }, this.ao(), LU && this.scheduleClear(), GU && this.requestBook()
      }
      setTutorial(UU) {
        return this.endPick(), this.pickedTutorial = UU, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.ao()
        }), va.d), this.view = {
          ...this.view,
          tutorial: UU
        }, this.ao(), this.pickSeq
      }
      onPlayerY(UU) {
        const uU = Math.floor(UU);
        uU !== this.playerY && (this.playerY = uU, this.view.depth && qa.h.ao(sa, uU))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(UU) {
        this.view = {
          ...this.view,
          chapters: UU.baf2BookChapters
        }, this.ao()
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
            rows: this.view.rows.map((UU => UU.justFinished ? {
              ...UU,
              justFinished: !1
            } : UU))
          }, this.ao()
        }), 2400)
      }
      ao() {
        qa.h.ao(ia, this.view, !0)
      }
    }

    function ha(UU, uU) {
      return UU.sideCameUpAt > 0 && uU - UU.sideCameUpAt < 2400
    }

    function Ea(UU) {
      return (null === UU.name || ya(UU)) && null === UU.side && null !== UU.chapters
    }

    function ya(UU) {
      var uU;
      return "quest_forgeOngoing" === (null === (uU = UU.name) || void 0 === uU ? void 0 : uU[0])
    }

    function ca(UU) {
      return UU.filter((UU => !Ga.has(UU.key)))
    }

    function za(UU) {
      return UU.key.startsWith("stepCraft")
    }

    function Ja(UU, uU) {
      const FU = new Set,
        tU = UU.side ? [...UU.rows, UU.side.row] : UU.rows;
      for (const gU of tU)
        if (!gU.done) {
          !gU.item || uU && !za(gU) || FU.add(gU.item);
          for (const [UU, uU, tU] of null !== (aU = gU.chips) && void 0 !== aU ? aU : []) {
            var aU;
            uU < tU && FU.add(UU)
          }
        } return FU
    }

    function Sa(UU) {
      const uU = UU.findIndex((UU => !UU.done && !UU.away));
      return uU >= 0 ? uU : UU.findIndex((UU => !UU.done))
    }

    function Za(UU, uU) {
      let [FU, tU, aU, gU, pU, nU, NU, dU, AU, oU] = UU;
      return {
        id: uU,
        key: FU,
        params: tU,
        item: aU,
        amount: gU,
        total: pU,
        done: nU,
        chips: null !== NU && void 0 !== NU ? NU : null,
        current: !1,
        away: !0 === dU,
        madeFor: null !== AU && void 0 !== AU ? AU : [],
        also: null !== oU && void 0 !== oU ? oU : [],
        justFinished: !1
      }
    }
    const ja = "baf2QuestItems",
      Qa = new Set;
    let ra = new Set,
      Ia = null;

    function ka(UU) {
      const uU = zU(UU.tutorial),
        FU = uU ? Ja(UU, !0) : Qa;
      "inventory" === ga.d.get("openInGameMenuName") ? (Ia = null, (0, Ca.s)(FU)) : Ia = FU;
      const tU = uU ? Ja(UU, !1) : Qa;
      (0, ba.b)(tU, ra) || (ra = tU, qa.h.ao(ja, ra))
    }

    function Ba() {
      return (0, ea.c)(ja, (() => ra))
    }
    var Ma = FU(41809);
    const Xa = [{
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

    function Ra(UU, uU) {
      return [`Deposit Seed (${UU})`, {
        item: wu[`${UU} Deposit`],
        amount: uU
      }]
    }
    const fa = Object.fromEntries([Ra("Coal", 8), Ra("Iron", 8), Ra("Copper", 8), Ra("Gold", 6), Ra("Voltite", 4), Ra("Uranium", 4)]),
      la = "Relay Coil",
      Oa = new Map;

    function Ta(UU) {
      let uU = Oa.get(UU);
      if (!uU) {
        const FU = Math.max(1, UU);
        uU = Xa.filter((UU => {
          var uU;
          return FU >= UU.fromTier && FU <= (null !== (uU = UU.untilTier) && void 0 !== uU ? uU : 1 / 0)
        })).map((UU => UU.later && FU >= UU.later.tier ? {
          ...UU,
          weight: UU.later.weight
        } : UU)), Oa.set(UU, uU)
      }
      return uU
    }

    function Ha(UU) {
      return Ta(UU).some((UU => {
        let {
          item: uU
        } = UU;
        return uU === la
      }))
    }

    function ma(UU) {
      return UU.startsWith("Deposit Seed (")
    }

    function wa(UU, uU) {
      const FU = Ta(UU);
      return uU ? FU.filter((UU => uU(UU.item))) : FU
    }

    function Ya(UU) {
      return UU.reduce(((UU, uU) => UU + uU.weight), 0)
    }

    function Va(UU, uU) {
      const FU = wa(UU, uU),
        tU = Ya(FU);
      return FU.map((UU => ({
        find: UU,
        chance: UU.weight / tU
      })))
    }
    const Da = 6e4,
      Ug = new Intl.NumberFormat("en-US");

    function ug(UU, uU) {
      const FU = UU >= 10 ? Math.round(UU) : Math.round(10 * UU) / 10;
      return 0 === FU ? "0" : `${uU}${Ug.format(FU)}`
    }

    function Fg(UU) {
      return UU < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Ug.format(UU) : UU < 1e6 ? `${UU<1e5?Math.floor(UU/100)/10:Math.floor(UU/1e3)}k` : Math.floor(UU / 1e5) / 10 + "M"
    }

    function tg(UU) {
      return UU < 0 ? "\u2212" + -UU : String(UU)
    }

    function ag(UU, uU) {
      const FU = Math.max(1, Math.round(uU));
      if (FU < 60) return UU("buildAFactory2Game:durationSeconds", {
        seconds: String(FU)
      });
      const tU = Math.round(FU / 60);
      if (tU < 60) return UU("buildAFactory2Game:durationMinutes", {
        minutes: String(tU)
      });
      const aU = String(Math.floor(tU / 60));
      return tU % 60 === 0 ? UU("buildAFactory2Game:durationWholeHours", {
        hours: aU
      }) : UU("buildAFactory2Game:durationHours", {
        hours: aU,
        minutes: String(tU % 60)
      })
    }
    var gg = FU(41812),
      pg = FU(1548);

    function ng(UU, uU) {
      return null !== UU && UU > uU + 1
    }

    function Ng(UU) {
      const uU = 100 * UU;
      return String(uU <= 0 || uU >= 1 ? Math.round(uU) : Math.max(.1, Math.round(10 * uU) / 10))
    }

    function dg(UU) {
      let {
        item: uU,
        amount: FU
      } = UU;
      return (0, pg.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, pg.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, pg.jsx)(xa.e, {
            itemName: uU,
            amount: 0
          })
        }), FU > 1 && (0, pg.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", FU]
        })]
      })
    }

    function Ag(UU) {
      let {
        label: uU,
        names: FU
      } = UU;
      const [aU, gU] = (0, tU.useState)(!1), pU = FU.join(" / ");
      return (0, pg.jsxs)(pg.Fragment, {
        children: [(0, pg.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: pU,
          "aria-expanded": aU,
          onClick: () => {
            gU(!aU)
          },
          children: uU
        }), aU && (0, pg.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: pU
        })]
      })
    }

    function og(UU) {
      let {
        tier: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)(), {
        key: tU,
        params: aU
      } = KU(uU, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), gU = FU(`buildAFactory2Game:${tU}`, aU);
      return (0, pg.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, pg.jsx)(Ka.c, {
          name: "lock"
        }), gU]
      })
    }
    const Wg = (0, tU.createContext)(null);

    function Kg() {
      const {
        t: UU
      } = (0, Wa.C)(), uU = (0, tU.useContext)(Wg);
      return (0, tU.useEffect)((() => null === uU || void 0 === uU ? void 0 : uU()), [uU]), (0, pg.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: UU("buildAFactory2Game:recipeForQuest"),
        "aria-label": UU("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function xg(UU) {
      let {
        title: uU,
        count: FU,
        children: aU,
        startOpen: gU = !0
      } = UU;
      const {
        t: pU
      } = (0, Wa.C)(), [nU, NU] = (0, tU.useState)((() => gU && !(0, gg.d)())), [dU, AU] = (0, tU.useState)(0), oU = (0, tU.useCallback)((() => (AU((UU => UU + 1)), () => {
        AU((UU => UU - 1))
      })), []);
      return (0, pg.jsxs)("div", {
        className: Na()("Baf2Recipes", {
          Open: nU
        }),
        children: [(0, pg.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            NU(!nU)
          },
          "aria-expanded": nU,
          children: [pU("buildAFactory2Game:recipesToggle", {
            title: uU,
            count: String(FU)
          }), (0, pg.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: nU ? "\u25be" : "\u25b8"
          })]
        }), nU && (0, pg.jsxs)(Wg.Provider, {
          value: oU,
          children: [(0, pg.jsx)("ul", {
            className: "Baf2RecipeList",
            children: aU
          }), dU > 0 && (0, pg.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, pg.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), pU("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Lg = "buildAFactory2Game:",
      eg = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const bg = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      qg = {
        "Uranium Grit": gU,
        "Raw Uranium": gU
      };

    function Cg(UU) {
      var uU;
      return null !== (uU = qg[UU]) && void 0 !== uU ? uU : Math.max(tu(UU), bg[UU] ? tu(bg[UU]) : 1, function(UU) {
        const uU = aU.findIndex((uU => uU.cost.some((uU => uU.item === UU))));
        return uU > gU ? uU : 1
      }(UU))
    }

    function vg(UU, uU) {
      return ig(uU) ? Cg(uU) : function(UU) {
        if (eg.has(UU)) return 1;
        const uU = aU.findIndex((uU => uU.newDeposits.some((uU => {
          let {
            block: FU
          } = uU;
          return FU === UU
        }))));
        return uU < 0 ? 1 : uU + 1
      }(UU)
    }

    function ig(UU) {
      return UU in qg || oU(Cg(UU)) > 0
    }

    function sg(UU, uU) {
      return Mu(UU, {
        coupled: !1,
        taught: null,
        atomic: nU() && uU >= 11
      }).recipes
    }

    function Gg(UU, uU) {
      const FU = WU(UU, uU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oU(UU) > 0);
      return "open" === FU || "locked" === FU
    }

    function Pg(UU, uU) {
      return UU.map(((UU, FU) => ({
        value: UU,
        idx: FU,
        tier: uU(UU)
      }))).sort(((UU, uU) => UU.tier - uU.tier || UU.idx - uU.idx)).map((UU => {
        let {
          value: uU
        } = UU;
        return uU
      }))
    }

    function hg(UU, uU, FU) {
      const tU = WU(UU, uU);
      if ("hidden" === tU || "open" === tU) return null;
      if ("teaser" === tU) return {
        tag: {
          translationKey: `${Lg}${FU?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Lg}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const aU = KU(UU, {
          tier: FU ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        gU = KU(UU, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Lg}${aU.key}`,
          params: aU.params
        },
        reason: {
          translationKey: `${Lg}${gU.key}`,
          params: gU.params
        }
      }
    }

    function Eg(UU) {
      return !ma(UU)
    }

    function yg(UU) {
      let {
        seconds: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)();
      return (0, pg.jsx)(xg, {
        title: FU("buildAFactory2Game:recipesCuts", {
          seconds: uU
        }),
        count: 1,
        children: (0, pg.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, pg.jsx)(dg, {
            item: "Maple Sapling",
            amount: 1
          }), (0, pg.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, pg.jsx)(dg, {
            item: "Maple Log",
            amount: 1
          }), (0, pg.jsx)("span", {
            className: "Baf2RecipeName",
            children: FU("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function cg(UU) {
      let {
        fertilised: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)();
      return (0, pg.jsxs)(xg, {
        title: FU("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, pg.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, pg.jsx)(dg, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, pg.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, pg.jsx)(dg, {
            item: "Wheat",
            amount: 1
          }), (0, pg.jsx)(dg, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, pg.jsx)("span", {
            className: "Baf2RecipeName",
            children: FU("buildAFactory2Game:recipeField")
          })]
        }), (0, pg.jsxs)("li", {
          className: Na()("Baf2Recipe", {
            InUse: uU
          }),
          children: [(0, pg.jsx)(dg, {
            item: "Fertiliser",
            amount: 1
          }), (0, pg.jsx)("span", {
            className: "Baf2RecipeName",
            children: FU("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function zg(UU) {
      let {
        tier: uU,
        seconds: FU
      } = UU;
      const {
        t: tU
      } = (0, Wa.C)(), aU = function(UU) {
        return UU >= 5 ? Ku : Wu
      }(uU);
      return (0, pg.jsx)(xg, {
        title: tU("buildAFactory2Game:recipesBringsUp", {
          seconds: FU
        }),
        count: aU.length,
        children: aU.map((UU => {
          let {
            item: uU,
            chance: FU
          } = UU;
          return (0, pg.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, pg.jsx)(dg, {
              item: uU,
              amount: 1
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ma.g)(tU, uU)
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: tU("buildAFactory2Game:recipeChance", {
                percent: Ng(FU)
              })
            })]
          }, uU)
        }))
      })
    }

    function Jg(UU) {
      let {
        tier: uU,
        seconds: FU,
        noSeeds: tU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)(), gU = Ba(), pU = Va(uU, tU ? Eg : void 0), nU = tU && Va(uU).length > pU.length, NU = Ha(uU);
      return (0, pg.jsxs)(xg, {
        title: aU("buildAFactory2Game:recipesRecycles", {
          seconds: FU
        }),
        count: pU.length,
        children: [pU.map((UU => {
          let {
            find: uU,
            chance: FU
          } = UU;
          return (0, pg.jsxs)("li", {
            className: "Baf2Recipe",
            children: [gU.has(uU.item) && (0, pg.jsx)(Kg, {}), (0, pg.jsx)(dg, {
              item: uU.item,
              amount: uU.amount
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ma.g)(aU, uU.item)
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: aU("buildAFactory2Game:recipeChance", {
                percent: Ng(FU)
              })
            })]
          }, uU.item)
        })), nU && (0, pg.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, pg.jsx)("span", {
            className: "Baf2RecipeName",
            children: aU("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), NU && (0, pg.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, pg.jsx)("span", {
            className: "Baf2RecipeName",
            children: aU("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Sg(UU) {
      let {
        tier: uU,
        seconds: FU
      } = UU;
      const {
        t: tU
      } = (0, Wa.C)(), aU = Object.entries(fa).filter((UU => {
        let [, {
          item: FU
        }] = UU;
        return Gg(Cg(FU), uU, ig(FU))
      }));
      return (0, pg.jsx)(xg, {
        title: tU("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: FU
        }),
        count: aU.length,
        children: aU.map((UU => {
          let [uU, {
            item: FU,
            amount: aU
          }] = UU;
          return (0, pg.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, pg.jsx)(dg, {
              item: uU,
              amount: 1
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, pg.jsx)(dg, {
              item: FU,
              amount: aU
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ma.g)(tU, FU)
            })]
          }, uU)
        }))
      })
    }

    function Zg(UU) {
      let {
        tier: uU,
        seconds: FU
      } = UU;
      const {
        t: tU
      } = (0, Wa.C)(), aU = Ba(), gU = Pg(Object.entries(wu).filter((UU => {
        let [FU, tU] = UU;
        return Gg(vg(FU, tU), uU, ig(tU))
      })), (UU => {
        let [uU, FU] = UU;
        return vg(uU, FU)
      }));
      return (0, pg.jsx)(xg, {
        title: tU("buildAFactory2Game:recipesDigs", {
          seconds: FU
        }),
        count: gU.length,
        children: gU.map((UU => {
          let [FU, gU] = UU;
          const pU = vg(FU, gU),
            nU = pU > uU ? pU : null,
            NU = Yu[FU],
            dU = null === nU && aU.has(gU);
          return (0, pg.jsxs)("li", {
            className: Na()("Baf2Recipe", {
              Locked: null !== nU,
              Far: ng(nU, uU)
            }),
            children: [dU && (0, pg.jsx)(Kg, {}), (0, pg.jsx)(dg, {
              item: FU,
              amount: 1
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, pg.jsx)(dg, {
              item: gU,
              amount: 1
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ma.g)(tU, gU)
            }), void 0 !== NU && (0, pg.jsx)("span", {
              className: "Baf2RecipeMore",
              children: tU("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / NU)
              })
            }), null !== nU && (0, pg.jsx)(og, {
              tier: nU
            })]
          }, FU)
        }))
      })
    }

    function jg(UU) {
      var uU;
      let {
        def: FU,
        seconds: tU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)();
      return (0, pg.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, pg.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (uU = FU.fuels) && void 0 !== uU ? uU : []).map((UU => (0, pg.jsx)(dg, {
            item: UU,
            amount: 1
          }, UU))), (0, pg.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, pg.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, pg.jsx)(Ka.c, {
              name: "bolt"
            }), aU("buildAFactory2Game:recipePower", {
              power: au(FU.powerMade),
              seconds: tU
            })]
          })]
        })
      })
    }

    function Qg(UU) {
      let {
        def: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)();
      return (0, pg.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, pg.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, pg.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, pg.jsx)(Ka.c, {
              name: "bolt"
            }), FU("buildAFactory2Game:recipeMixer", {
              cryo: ug((0, gu.H)(uU, uU.cryoMade), "")
            })]
          })
        })
      })
    }

    function rg(UU) {
      let {
        def: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)();
      return (0, pg.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, pg.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, pg.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, pg.jsx)(Ka.c, {
              name: "bolt"
            }), FU("buildAFactory2Game:recipeCondenser", {
              power: ug((0, gu.H)(uU, uU.powerPerOp), ""),
              water: ug((0, gu.H)(uU, uU.fluidMade), "")
            })]
          })
        })
      })
    }

    function Ig(UU) {
      let {
        kind: uU,
        def: FU,
        input: tU,
        tier: aU,
        noSeeds: gU = !1
      } = UU;
      const pU = String(FU.opMs / 1e3);
      return Ou(FU) ? (0, pg.jsx)(yg, {
        seconds: pU
      }) : FU.field ? (0, pg.jsx)(cg, {
        fertilised: null !== tU
      }) : FU.table ? (0, pg.jsx)(zg, {
        tier: aU,
        seconds: pU
      }) : FU.recycles ? (0, pg.jsxs)(pg.Fragment, {
        children: [(0, pg.jsx)(Jg, {
          tier: aU,
          seconds: pU,
          noSeeds: gU
        }), (0, pg.jsx)(Sg, {
          tier: aU,
          seconds: pU
        })]
      }) : lu(FU) ? (0, pg.jsx)(Zg, {
        tier: aU,
        seconds: pU
      }) : void 0 !== FU.fluidMade ? (0, pg.jsx)(rg, {
        def: FU
      }) : void 0 !== FU.cryoMade ? (0, pg.jsx)(Qg, {
        def: FU
      }) : void 0 !== FU.powerMade ? (0, pg.jsx)(jg, {
        def: FU,
        seconds: pU
      }) : (0, pg.jsx)(kg, {
        kind: uU,
        input: tU,
        tier: aU,
        seconds: pU
      })
    }

    function kg(UU) {
      let {
        kind: uU,
        input: FU,
        tier: tU,
        seconds: aU
      } = UU;
      const {
        t: gU
      } = (0, Wa.C)(), pU = Ba(), nU = Pg(function(UU) {
        const uU = new Map;
        for (const aU of UU) {
          var FU, tU;
          const UU = [aU.output, aU.outputAmount, aU.inputAmount, null === (FU = aU.bonus) || void 0 === FU ? void 0 : FU.item, null === (tU = aU.bonus) || void 0 === tU ? void 0 : tU.chance].join("|"),
            gU = uU.get(UU);
          gU ? gU.inputs.push(aU.input) : uU.set(UU, {
            inputs: [aU.input],
            inputAmount: aU.inputAmount,
            output: aU.output,
            outputAmount: aU.outputAmount,
            bonus: aU.bonus
          })
        }
        return [...uU.values()]
      }(sg(uU, tU).filter(UF)), (UU => Cg(UU.output))).filter((UU => Gg(Cg(UU.output), tU, ig(UU.output))));
      return (0, pg.jsx)(xg, {
        title: gU("buildAFactory2Game:recipesEach", {
          seconds: aU
        }),
        count: nU.length,
        children: nU.map((UU => {
          const uU = null !== FU && UU.inputs.includes(FU),
            aU = UU.inputs.length > 3 ? [uU ? FU : UU.inputs[0]] : UU.inputs,
            nU = Cg(UU.output) > tU ? Cg(UU.output) : null,
            NU = null === nU && pU.has(UU.output);
          return (0, pg.jsxs)("li", {
            className: Na()("Baf2Recipe", {
              InUse: uU,
              Locked: null !== nU,
              Far: ng(nU, tU)
            }),
            children: [NU && (0, pg.jsx)(Kg, {}), aU.map(((uU, FU) => (0, pg.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [FU > 0 && (0, pg.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, pg.jsx)(dg, {
                item: uU,
                amount: UU.inputAmount
              })]
            }, uU))), aU.length < UU.inputs.length && (0, pg.jsx)(Ag, {
              label: gU("buildAFactory2Game:recipeMore", {
                count: String(UU.inputs.length - aU.length)
              }),
              names: UU.inputs.filter((UU => !aU.includes(UU))).map((UU => (0, Ma.g)(gU, UU)))
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, pg.jsx)(dg, {
              item: UU.output,
              amount: UU.outputAmount
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ma.g)(gU, UU.output)
            }), UU.bonus && (0, pg.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [gU("buildAFactory2Game:recipeBonus", {
                percent: Ng(UU.bonus.chance)
              }), (0, pg.jsx)(dg, {
                item: UU.bonus.item,
                amount: 1
              })]
            }), null !== nU && (0, pg.jsx)(og, {
              tier: nU
            })]
          }, `${UU.output}|${UU.inputs[0]}`)
        }))
      })
    }

    function Bg(UU) {
      let {
        taught: uU,
        tier: FU
      } = UU;
      const {
        t: tU
      } = (0, Wa.C)(), aU = Ba(), gU = Pg(Object.values(ku), (UU => UU.tier)).filter((UU => Gg(UU.tier, FU)));
      return (0, pg.jsx)(xg, {
        title: tU("buildAFactory2Game:benchCanMake"),
        count: gU.length,
        startOpen: !1,
        children: gU.map((UU => {
          const gU = UU.tier > FU,
            pU = !gU && aU.has(UU.output);
          return (0, pg.jsxs)("li", {
            className: Na()("Baf2Recipe", {
              InUse: UU.output === uU,
              Locked: gU,
              Far: ng(gU ? UU.tier : null, FU)
            }),
            children: [pU && (0, pg.jsx)(Kg, {}), (0, pg.jsx)(dg, {
              item: UU.output,
              amount: UU.outputAmount
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ma.g)(tU, UU.output)
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), UU.inputs.map((UU => (0, pg.jsx)(dg, {
              item: UU.item,
              amount: UU.amount
            }, UU.item))), gU && (0, pg.jsx)(og, {
              tier: UU.tier
            })]
          }, UU.output)
        }))
      })
    }
    var Mg, Xg, Rg, fg, lg;
    const Og = Gu.Generator,
      Tg = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Hg = 1e3 * (null !== (Mg = Og.powerMade) && void 0 !== Mg ? Mg : 0) / Og.opMs,
      mg = Math.min(...(null !== (Xg = Og.fuels) && void 0 !== Xg ? Xg : []).map((UU => mu[UU]))) / 1e3,
      wg = Gu["Volt Engine"],
      Yg = 1e3 * (null !== (Rg = wg.powerMade) && void 0 !== Rg ? Rg : 0) / wg.opMs,
      Vg = mu[null !== (fg = null === (lg = wg.fuels) || void 0 === lg ? void 0 : lg[0]) && void 0 !== fg ? fg : ""] / 1e3;

    function Dg(UU) {
      let {
        item: uU,
        label: FU,
        value: tU,
        note: aU,
        dim: gU
      } = UU;
      return (0, pg.jsxs)("li", {
        className: Na()("Baf2PowerRow", {
          Dim: gU
        }),
        children: [(0, pg.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, pg.jsx)(xa.e, {
            itemName: uU,
            amount: 0
          })
        }), (0, pg.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, pg.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: FU
          }), aU && (0, pg.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: aU
          })]
        }), (0, pg.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: tU
        })]
      })
    }

    function Up(UU, uU, FU, tU) {
      var aU;
      const gU = void 0 === tU ? Gu[UU] : function(UU, uU) {
          if (null === uU) return UU;
          let FU = Uu.get(uU);
          return FU || (FU = {
            ...UU,
            powerPerOp: DU(UU, uU),
            farmMob: uU
          }, Uu.set(uU, FU)), FU
        }(Gu[UU], tU),
        pU = uU && gU.couplable ? Su(gU, FU) : gU;
      return 1e3 * (null !== (aU = pU.powerPerOp) && void 0 !== aU ? aU : 0) / pU.opMs
    }

    function Fp(UU) {
      var uU, FU, tU, aU, gU, pU, nU, NU;
      let {
        message: dU
      } = UU;
      const {
        t: AU
      } = (0, Wa.C)(), oU = (UU, uU) => AU("buildAFactory2Game:powerPerSecond", {
        rate: ug(UU, uU)
      }), [WU, KU] = dU.baf2PowerGenerators, xU = dU.baf2PowerGeneratorFuel, LU = dU.baf2PowerSunPanels, eU = null !== (uU = dU.baf2PowerSunShare) && void 0 !== uU ? uU : 1, bU = dU.baf2PowerVaults, qU = dU.baf2PowerUsers, [CU, vU] = null !== (FU = dU.baf2PowerEngines) && void 0 !== FU ? FU : [0, 0], iU = null !== (tU = dU.baf2PowerEngineCells) && void 0 !== tU ? tU : 0, sU = null !== (aU = dU.baf2PowerPads) && void 0 !== aU ? aU : 0, GU = null !== (gU = dU.baf2PowerCharge) && void 0 !== gU ? gU : 0, [PU, hU] = null !== (pU = dU.baf2PowerReactors) && void 0 !== pU ? pU : [0, 0], [EU, yU] = null !== (nU = dU.baf2PowerBatteries) && void 0 !== nU ? nU : [0, 0];
      let cU = AU("buildAFactory2Game:powerEngineCells", {
        amount: String(iU)
      });
      iU > 0 && vU > 0 && (cU = AU("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(iU),
        time: ag(AU, iU * Vg / vU)
      }));
      let zU = AU("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(xU)
      });
      xU > 0 && KU > 0 && (zU = AU("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(xU),
        time: ag(AU, xU * mg / KU)
      }));
      const JU = WU + CU + LU + PU;
      return (0, pg.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, pg.jsxs)("section", {
          children: [(0, pg.jsxs)("h3", {
            children: [AU("buildAFactory2Game:powerMaking"), (0, pg.jsx)("span", {
              children: oU(dU.baf2PowerMadePerS, "+")
            })]
          }), (0, pg.jsxs)("ul", {
            children: [0 === JU && (0, pg.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: AU("buildAFactory2Game:powerNoMakers")
            }), WU > 0 && (0, pg.jsx)(Dg, {
              item: "Generator",
              label: `${(0,Ma.g)(AU,"Generator")} \xd7${WU}`,
              note: `${AU("buildAFactory2Game:powerRunning",{amount:String(KU)})} \xb7 ${zU}`,
              value: oU(KU * Hg, "+"),
              dim: 0 === KU
            }), CU > 0 && (0, pg.jsx)(Dg, {
              item: "Volt Engine",
              label: `${(0,Ma.g)(AU,"Volt Engine")} \xd7${CU}`,
              note: `${AU("buildAFactory2Game:powerRunning",{amount:String(vU)})} \xb7 ${cU}`,
              value: oU(vU * Yg, "+"),
              dim: 0 === vU
            }), LU > 0 && (0, pg.jsx)(Dg, {
              item: "Solar Panel",
              label: `${(0,Ma.g)(AU,"Solar Panel")} \xd7${LU}`,
              note: AU(eU < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: oU(4 * LU * eU, "+")
            }), PU > 0 && (0, pg.jsx)(Dg, {
              item: "Reactor Frame",
              label: `${AU("buildAFactory2Game:powerReactors")} \xd7${PU}`,
              note: AU("buildAFactory2Game:powerRunning", {
                amount: String(hU)
              }),
              value: oU(null !== (NU = dU.baf2PowerReactorPerS) && void 0 !== NU ? NU : 0, "+"),
              dim: 0 === hU
            })]
          })]
        }), (0, pg.jsxs)("section", {
          children: [(0, pg.jsxs)("h3", {
            children: [AU("buildAFactory2Game:powerStorage"), (0, pg.jsx)("span", {
              children: au(dU.baf2PowerCap)
            })]
          }), (bU > 0 || EU > 0) && (0, pg.jsxs)("ul", {
            children: [bU > 0 && (0, pg.jsx)(Dg, {
              item: "Charge Vault",
              label: `${(0,Ma.g)(AU,"Charge Vault")} \xd7${bU}`,
              value: `+${au(8e3*bU)}`
            }), EU > 0 && (0, pg.jsx)(Dg, {
              item: "Battery Cell",
              label: `${AU("buildAFactory2Game:powerBatteries")} \xd7${EU}`,
              value: `+${au(yU)}`
            })]
          })]
        }), (0, pg.jsxs)("section", {
          children: [(0, pg.jsxs)("h3", {
            children: [AU("buildAFactory2Game:powerUsing"), (0, pg.jsx)("span", {
              children: oU(dU.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, pg.jsxs)("ul", {
            children: [0 === qU.length && 0 === sU && 0 === GU && (0, pg.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: AU("buildAFactory2Game:powerNoUsers")
            }), qU.map((UU => {
              let [uU, FU, tU, aU, gU = 1, pU] = UU, nU = FU ? AU(Tg[gU - 1], {
                name: (0, Ma.g)(AU, uU)
              }) : (0, Ma.g)(AU, uU);
              return void 0 !== pU && (nU = AU("buildAFactory2Game:powerFarmName", {
                name: nU,
                mob: AU(wU(pU))
              })), (0, pg.jsx)(Dg, {
                item: uU,
                label: `${nU} \xd7${tU}`,
                note: AU("buildAFactory2Game:powerRunning", {
                  amount: String(aU)
                }),
                value: aU > 0 ? oU(aU * Up(uU, FU, gU, pU), "\u2212") : AU("buildAFactory2Game:powerIdle"),
                dim: 0 === aU
              }, `${uU}|${FU}|${gU}|${pU}`)
            })), sU > 0 && (0, pg.jsx)(Dg, {
              item: "Charging Pad",
              label: `${(0,Ma.g)(AU,"Charging Pad")} \xd7${sU}`,
              value: AU("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), GU > 0 && (0, pg.jsx)(Dg, {
              item: "Homestead Core",
              label: AU("buildAFactory2Game:powerCharge"),
              value: oU(GU, "\u2212")
            }), dU.baf2PowerStarved > 0 && (0, pg.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, pg.jsx)(Ka.c, {
                name: "triangle-exclamation"
              }), AU("buildAFactory2Game:powerStarved", {
                amount: String(dU.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var tp = FU(6043),
      ap = FU(1796);
    class gp {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(UU) {
        this.message = UU;
        for (const uU of this.listeners) uU()
      }
      get() {
        return this.message
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    }
    class pp extends gp {}

    function np(UU, uU) {
      const FU = () => {
          const FU = UU.get();
          if (!FU || !uU) return FU;
          const [tU, aU, gU] = FU.baf2PowerAt;
          return tU === uU[0] && aU === uU[1] && gU === uU[2] ? FU : null
        },
        [aU, gU] = (0, tU.useState)(FU);
      return (0, tU.useEffect)((() => (gU(FU()), UU.subscribe((() => {
        gU(FU())
      })))), [UU, ...null !== uU && void 0 !== uU ? uU : []]), aU
    }

    function Np(UU) {
      return {
        stored: UU.baf2PowerStored,
        cap: UU.baf2PowerCap,
        madePerS: UU.baf2PowerMadePerS,
        usedPerS: UU.baf2PowerUsedPerS
      }
    }

    function dp(UU) {
      let {
        stored: uU,
        cap: FU
      } = UU;
      return (0, pg.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, pg.jsx)("div", {
          style: {
            width: `${Math.min(100,100*uU/Math.max(1,FU))}%`
          }
        })
      })
    }

    function Ap(UU) {
      let {
        figures: uU,
        labelled: FU = !1
      } = UU;
      const {
        t: tU
      } = (0, Wa.C)(), aU = uU.madePerS - uU.usedPerS, {
        text: gU,
        draining: pU
      } = function(UU, uU) {
        let {
          stored: FU,
          cap: tU,
          madePerS: aU,
          usedPerS: gU
        } = uU;
        const pU = aU - gU;
        return FU >= tU ? {
          text: UU("buildAFactory2Game:powerFull"),
          draining: !1
        } : pU > .05 ? {
          text: UU("buildAFactory2Game:powerFullIn", {
            time: ag(UU, (tU - FU) / pU)
          }),
          draining: !1
        } : pU < -.05 ? {
          text: UU("buildAFactory2Game:powerEmptyIn", {
            time: ag(UU, FU / -pU)
          }),
          draining: !0
        } : {
          text: UU("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(tU, uU);
      return (0, pg.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, pg.jsx)(dp, {
          stored: uU.stored,
          cap: uU.cap
        }), (0, pg.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, pg.jsx)("span", {
            children: tU(FU ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: au(uU.stored),
              cap: au(uU.cap)
            })
          }), (0, pg.jsxs)("span", {
            className: Na()("Baf2PowerNet", {
              Draining: pU
            }),
            children: [tU("buildAFactory2Game:powerPerSecond", {
              rate: ug(Math.abs(aU), aU < 0 ? "\u2212" : "+")
            }), " \xb7 ", gU]
          })]
        })]
      })
    }

    function op(UU) {
      let {
        stored: uU,
        cap: FU,
        rates: tU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)();
      return tU ? (0, pg.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, pg.jsx)(Ap, {
          figures: {
            stored: uU,
            cap: FU,
            madePerS: tU[0],
            usedPerS: tU[1]
          },
          labelled: !0
        })
      }) : (0, pg.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, pg.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, pg.jsx)(dp, {
            stored: uU,
            cap: FU
          }), (0, pg.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, pg.jsx)("span", {
              children: aU("buildAFactory2Game:powerStoredLabelled", {
                stored: au(uU),
                cap: au(FU)
              })
            })
          })]
        })
      })
    }

    function Wp(UU) {
      let {
        store: uU,
        close: FU
      } = UU;
      const {
        t: tU
      } = (0, Wa.C)(), aU = np(uU);
      return (0, pg.jsx)(tp.c, {
        close: FU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, pg.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              children: [(0, pg.jsx)("h2", {
                id: "baf2PowerTitle",
                children: tU("buildAFactory2Game:powerTitle")
              }), (0, pg.jsx)("p", {
                children: tU("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, pg.jsx)(ap.n, {
              onClick: FU
            })]
          }), aU && (0, pg.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, pg.jsx)(Ap, {
              figures: Np(aU)
            }), (0, pg.jsx)(Fp, {
              message: aU
            })]
          })]
        })
      })
    }

    function Kp(UU) {
      var uU;
      let {
        kind: FU,
        def: aU,
        vg: gU,
        power: pU,
        stored: nU,
        cap: NU
      } = UU;
      const {
        t: dU
      } = (0, Wa.C)(), AU = np(pU, gU), [oU, WU] = (0, tU.useState)(!1);
      return (0, pg.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, pg.jsx)(Ig, {
          kind: FU,
          def: aU,
          input: null,
          tier: null !== (uU = null === AU || void 0 === AU ? void 0 : AU.baf2PowerTier) && void 0 !== uU ? uU : 1
        }), (0, pg.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: dU("buildAFactory2Game:powerTitle")
        }), AU && (0, pg.jsx)(Ap, {
          figures: Np(AU)
        }), !AU && (0, pg.jsx)(op, {
          stored: nU,
          cap: NU,
          rates: null
        }), AU && (0, pg.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            WU(!oU)
          },
          "aria-expanded": oU,
          children: dU(oU ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), AU && oU && (0, pg.jsx)(Fp, {
          message: AU
        })]
      })
    }
    class xp {
      constructor(UU) {
        this.sendMessageToServer = UU, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(UU, uU) {
        this.sendMessageToServer(UU, uU)
      }
      sendIslandEdit(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = FU, this.send(UU, uU), this.islandEdits.count
      }
      syncIslandEdits(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: FU
        } = this, tU = uU - FU.lastAtMs < va.d;
        FU.count = tU ? Math.max(FU.count, UU) : UU
      }
    }
    const Lp = (0, tU.createContext)(null);

    function ep() {
      const UU = (0, tU.useContext)(Lp);
      if (!UU) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return UU
    }

    function bp(UU, uU) {
      return null !== uU && void 0 !== uU ? uU : 1 === UU
    }

    function qp(UU, uU) {
      return UU.every((UU => {
        var FU;
        let [tU, , aU] = UU;
        return !bp(aU, null === (FU = uU.get(tU)) || void 0 === FU ? void 0 : FU.oo)
      }))
    }

    function Cp(UU, uU, FU) {
      if (0 === UU.size) return UU;
      const tU = new Map(UU);
      for (const [aU, gU] of UU) {
        const UU = uU.find((UU => {
          let [uU] = UU;
          return uU === aU
        }));
        (!UU || gU.oo === (1 === UU[2]) || gU.atMs < FU) && tU.delete(aU)
      }
      return tU
    }

    function vp(UU) {
      var uU;
      let {
        vg: FU,
        input: aU,
        drops: gU,
        seconds: pU
      } = UU;
      const {
        t: nU
      } = (0, Wa.C)(), NU = ep(), [dU, AU] = (0, tU.useState)(new Map);
      (0, tU.useEffect)((() => {
        gU && AU((UU => Cp(UU, gU, Date.now() - va.d)))
      }), [gU]), (0, tU.useEffect)((() => {
        const UU = function(UU, uU) {
          let FU = null;
          for (const {
              atMs: tU
            }
            of UU.values()) FU = null === FU ? tU : Math.min(FU, tU);
          return null === FU ? null : FU + uU
        }(dU, va.d);
        if (null === UU || !gU) return;
        const uU = setTimeout((() => {
          AU((UU => Cp(UU, gU, Date.now() - va.d)))
        }), Math.max(0, UU - Date.now()) + 1);
        return () => {
          clearTimeout(uU)
        }
      }), [dU, gU]);
      const oU = YU(aU),
        WU = null !== oU && null !== gU && qp(gU, dU),
        KU = function(UU, uU, FU) {
          return null === UU || null === uU || qp(uU, FU) ? 0 : TU[lU[UU]]
        }(oU, gU, dU);
      return (0, pg.jsxs)(xg, {
        title: nU("buildAFactory2Game:farmDropsTitle", {
          seconds: pU
        }),
        count: null !== (uU = null === gU || void 0 === gU ? void 0 : gU.length) && void 0 !== uU ? uU : 0,
        children: [KU > 0 && (0, pg.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: nU("buildAFactory2Game:farmDropsPower", {
            power: String(KU)
          })
        }), (null === oU || !gU) && (0, pg.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: nU("buildAFactory2Game:farmDropsEmpty")
        }), WU && (0, pg.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: nU("buildAFactory2Game:farmDropsAllVoided")
        }), null !== oU && (null === gU || void 0 === gU ? void 0 : gU.map((UU => {
          var uU;
          let [tU, aU, gU] = UU;
          const pU = aU < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            oU = bp(gU, null === (uU = dU.get(tU)) || void 0 === uU ? void 0 : uU.oo);
          return (0, pg.jsxs)("li", {
            className: Na()("Baf2Recipe Baf2FarmDrop", {
              Voided: !oU
            }),
            children: [(0, pg.jsx)(dg, {
              item: tU,
              amount: 1
            }), (0, pg.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ma.g)(nU, tU)
            }), (0, pg.jsx)("span", {
              className: "Baf2FarmRate",
              children: nU(pU, {
                amount: String(aU)
              })
            }), (0, pg.jsx)("button", {
              type: "button",
              className: Na()("Baf2FarmToggle SmallTextBold", {
                Kept: oU
              }),
              "aria-pressed": oU,
              onClick: () => {
                AU(new Map(dU).set(tU, {
                  oo: !oU,
                  atMs: Date.now()
                })), NU.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [FU[0], FU[1], FU[2]],
                  baf2FarmVoidItem: tU
                })
              },
              children: nU(oU ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, tU)
        })))]
      })
    }
    var ip;
    const sp = String(null !== (ip = Gu.Synthesizer.waterPerOp) && void 0 !== ip ? ip : 0);

    function Gp(UU) {
      let {
        vg: uU,
        taught: FU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)(), gU = ep(), [pU, nU] = (0, tU.useState)(null);
      (0, tU.useEffect)((() => {
        null !== pU && FU === pU && nU(null)
      }), [pU, FU]);
      const NU = null !== pU && void 0 !== pU ? pU : FU;
      let dU = aU("buildAFactory2Game:synthPick");
      return null !== NU && (dU = aU("buildAFactory2Game:synthGrows", {
        name: (0, Ma.g)(aU, NU),
        input: (0, Ma.g)(aU, xu),
        water: sp
      })), (0, pg.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, pg.jsx)("div", {
          className: Na()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === NU
          }),
          children: dU
        }), (0, pg.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Lu.map(((UU, FU) => {
            const tU = (0, Ma.g)(aU, UU),
              pU = UU === NU;
            return (0, pg.jsx)("li", {
              children: (0, pg.jsx)("button", {
                type: "button",
                className: Na()("Baf2SynthTile", {
                  Selected: pU
                }),
                title: tU,
                "aria-label": tU,
                "aria-pressed": pU,
                onClick: () => {
                  pU || (nU(UU), gU.send("baf2Synth", {
                    baf2SynthAt: [uU[0], uU[1], uU[2]],
                    baf2SynthChoice: FU
                  }))
                },
                children: (0, pg.jsx)(xa.e, {
                  itemName: UU,
                  amount: 0
                })
              })
            }, UU)
          }))
        })]
      })
    }
    const Pp = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function hp(UU) {
      let {
        kind: uU,
        tier: FU,
        coupled: tU,
        level: aU,
        slot: gU
      } = UU;
      const {
        t: pU
      } = (0, Wa.C)(), NU = tu(hu);
      if (!tU && null !== FU && FU < NU) return (0, pg.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, pg.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, pg.jsx)(Ka.c, {
            name: "lock"
          })
        }), (0, pg.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: pU("buildAFactory2Game:upgradeLocked")
        }), (0, pg.jsx)("span", {
          className: "Baf2TierTag",
          children: pU("buildAFactory2Game:tierTag", {
            tier: String(NU)
          })
        })]
      });
      const dU = function(UU, uU) {
          if (nU() && "Crusher" !== UU && null !== uU) {
            if (Ep(yu, uU)) return {
              item: yu,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Ep(Eu, uU)) return {
              item: Eu,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: hu,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(uU, FU),
        AU = pU(tU ? Pp[aU - 1] : dU.emptyKey),
        oU = null !== FU ? function(UU, uU, FU, tU) {
          if (!nU() || !FU || "Crusher" === UU || uU < 10) return null;
          const aU = tu(yu);
          if (tU < 3 && aU > 1 && (2 === tU || uU >= aU)) return {
            tier: aU,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const gU = tu(Eu);
          if (1 === tU && gU > 1) return {
            tier: gU,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(uU, FU, tU, aU) : null;
      return (0, pg.jsxs)("div", {
        className: Na()("Baf2UpgradeSocket", {
          Fitted: tU
        }),
        children: [(0, pg.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [tU && gU, !tU && (0, pg.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, pg.jsx)(xa.e, {
              itemName: dU.item,
              amount: 0
            })
          })]
        }), (0, pg.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, pg.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: pU("buildAFactory2Game:upgradeTitle")
          }), (0, pg.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: AU
          }), tU && aU >= 2 && "Crusher" === uU && (0, pg.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: pU("buildAFactory2Game:couplerCrusherHint")
          }), oU && null !== FU && FU < oU.tier && (0, pg.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, pg.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, pg.jsx)(Ka.c, {
                name: "lock"
              })
            }), pU(oU.lockedKey), (0, pg.jsx)("span", {
              className: "Baf2TierTag",
              children: pU("buildAFactory2Game:tierTag", {
                tier: String(oU.tier)
              })
            })]
          }), oU && null !== FU && FU >= oU.tier && (0, pg.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: pU(oU.nextKey)
          })]
        })]
      })
    }

    function Ep(UU, uU) {
      const FU = tu(UU);
      return FU > 1 && uU >= FU
    }
    var yp = FU(40334);
    const cp = (0, gu.H)(Gu.Condenser, Gu.Condenser.fluidMade),
      zp = .05;
    class Jp extends gp {}

    function Sp(UU) {
      return ug(UU, "")
    }

    function Zp(UU, uU, FU) {
      return UU(uU ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: FU
      })
    }

    function jp(UU, uU, FU, tU) {
      return FU <= zp && tU <= zp ? null : tU <= zp || FU <= zp ? Zp(UU, uU, tU <= zp ? ug(FU, "+") : ug(tU, "\u2212")) : UU(uU ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Sp(FU),
        used: Sp(tU)
      })
    }

    function Qp(UU, uU) {
      return Math.min(100, 100 * UU / Math.max(1, uU))
    }

    function rp(UU) {
      let {
        stored: uU,
        cap: FU,
        netPerS: tU,
        rates: aU,
        cryo: gU
      } = UU;
      const {
        t: pU
      } = (0, Wa.C)(), nU = function(UU, uU, FU, tU) {
        return FU <= 0 ? UU("buildAFactory2Game:waterNoStorage") : uU >= FU ? UU("buildAFactory2Game:powerFull") : tU > zp ? UU("buildAFactory2Game:powerFullIn", {
          time: ag(UU, (FU - uU) / tU)
        }) : tU < -.05 ? uU <= 0 ? UU("buildAFactory2Game:waterEmpty") : UU("buildAFactory2Game:powerEmptyIn", {
          time: ag(UU, uU / -tU)
        }) : UU("buildAFactory2Game:powerSteady")
      }(pU, uU, FU, tU), NU = FU > 0 && uU < FU && Math.abs(tU) <= zp, dU = pU(gU ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), AU = null !== aU ? `${aU} \xb7 ${nU}` : NU ? dU : `${dU} \xb7 ${nU}`;
      return (0, pg.jsxs)(pg.Fragment, {
        children: [(0, pg.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, pg.jsx)("div", {
            style: {
              width: `${Qp(uU,FU)}%`
            }
          })
        }), (0, pg.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, pg.jsx)("span", {
            children: FU > 0 && pU("buildAFactory2Game:powerStored", {
              stored: (0, gu.N)(uU),
              cap: (0, gu.N)(FU)
            })
          }), (0, pg.jsx)("span", {
            className: Na()("Baf2WaterNet", {
              Draining: tU < -.05
            }),
            children: AU
          })]
        })]
      })
    }

    function Ip(UU) {
      let {
        water: uU,
        at: FU,
        side: tU = null
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)(), gU = ep(), [pU, nU, NU] = uU;
      return (0, pg.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, pg.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, pg.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: aU(null === tU ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${tU}`)
          }), (0, pg.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              gU.send(gu.B, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [FU[0], FU[1], FU[2]],
                baf2WaterOpenCryo: "cryoOut" === tU
              })
            },
            children: aU("buildAFactory2Game:waterDetails")
          })]
        }), (0, pg.jsx)(rp, {
          stored: pU,
          cap: nU,
          netPerS: NU,
          rates: Zp(aU, "cryoOut" === tU, ug(Math.abs(NU), NU < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === tU
        })]
      })
    }

    function kp(UU, uU) {
      var FU, tU, aU;
      const gU = !0 === uU.baf2WaterCryo,
        pU = null !== (FU = null === (tU = uU.baf2WaterMakers.find((UU => UU[0] === (gU ? gu.c : "Condenser")))) || void 0 === tU ? void 0 : tU[1]) && void 0 !== FU ? FU : 0,
        nU = [],
        NU = (uU, FU, tU) => {
          uU > 0 && nU.push(UU(1 === uU ? FU : tU, {
            count: String(uU)
          }))
        };
      return gU ? NU(pU, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : NU(pU, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), NU(null !== (aU = uU.baf2WaterPipes) && void 0 !== aU ? aU : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), NU(uU.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), nU.join(" \xb7 ")
    }

    function Bp(UU, uU) {
      if (!0 === uU.baf2WaterCryo) return function(UU, uU) {
        const FU = Gu[gu.c];
        switch (uU.baf2WaterThis) {
          case "pipe":
            return {
              text: UU("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: UU("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: UU("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: UU("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: UU("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: UU("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: UU("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var tU;
            const [aU, gU] = null !== (tU = uU.baf2WaterThisRates) && void 0 !== tU ? tU : [(0, gu.H)(FU, FU.cryoMade), (0, gu.H)(FU, FU.powerPerOp)];
            return !0 === uU.baf2WaterDriven ? {
              text: UU("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Sp(aU)
              }),
              bad: !1
            } : {
              text: UU("buildAFactory2Game:cryoThisMixer", {
                rate: Sp(aU),
                power: Sp(gU)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: UU("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(UU, uU);
      const FU = !0 === uU.baf2WaterDriven,
        tU = Gu.Condenser;
      switch (uU.baf2WaterThis) {
        case "pipe":
          return {
            text: UU("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: UU("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: UU("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: UU("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: UU("buildAFactory2Game:waterThisTank", {
              tank: (0, gu.N)(gu.q),
              cap: (0, gu.N)(uU.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var aU;
          const [gU, pU] = null !== (aU = uU.baf2WaterThisRates) && void 0 !== aU ? aU : [cp, (0, gu.H)(tU, tU.powerPerOp)];
          return FU ? {
            text: UU("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Sp(gU)
            }),
            bad: !1
          } : {
            text: UU("buildAFactory2Game:waterThisCondenser", {
              rate: Sp(gU),
              power: Sp(pU)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: UU("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Mp(UU, uU) {
      const FU = uU.baf2WaterMakers.some((UU => !0 === UU[5]));
      if (!0 === uU.baf2WaterCryo) {
        const tU = uU.baf2WaterUsedPerS - uU.baf2WaterMadePerS,
          aU = FU || tU <= zp ? 0 : (0, gu.F)(tU);
        return 0 === aU ? null : aU > 1 ? UU("buildAFactory2Game:cryoNextMixers", {
          mixers: String(aU)
        }) : UU("buildAFactory2Game:cryoNextOne")
      }
      const tU = FU ? null : function(UU, uU) {
        const FU = uU - UU;
        return FU <= zp ? null : Math.ceil(FU / cp)
      }(uU.baf2WaterMadePerS, uU.baf2WaterUsedPerS);
      return null === tU ? null : tU > 1 ? UU("buildAFactory2Game:waterNextCondensers", {
        condensers: String(tU)
      }) : UU("buildAFactory2Game:waterNextOne")
    }

    function Xp(UU) {
      let {
        item: uU,
        label: FU,
        note: tU,
        value: aU,
        dim: gU,
        bad: pU
      } = UU;
      return (0, pg.jsxs)("li", {
        className: Na()("Baf2WaterRow", {
          Dim: gU,
          Bad: pU
        }),
        children: [(0, pg.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, pg.jsx)(xa.e, {
            itemName: uU,
            amount: 0
          })
        }), (0, pg.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, pg.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: FU
          }), tU && (0, pg.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: tU
          })]
        }), (0, pg.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: aU
        })]
      })
    }

    function Rp(UU) {
      return yp.o[UU] ? UU : "Reactor Port"
    }

    function fp(UU) {
      let {
        message: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)(), tU = !0 === uU.baf2WaterCryo, aU = (UU, uU) => Zp(FU, tU, ug(UU, uU));
      return (0, pg.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, pg.jsxs)("section", {
          children: [(0, pg.jsxs)("h3", {
            children: [FU("buildAFactory2Game:waterMakes"), (0, pg.jsx)("span", {
              children: aU(uU.baf2WaterMadePerS, "+")
            })]
          }), (0, pg.jsxs)("ul", {
            children: [0 === uU.baf2WaterMakers.length && (0, pg.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: FU(tU ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), uU.baf2WaterMakers.map((UU => {
              let [uU, tU, gU, pU, nU, NU] = UU;
              const dU = FU("buildAFactory2Game:powerRunning", {
                amount: String(gU)
              });
              let AU = nU > 0 ? FU("buildAFactory2Game:waterMakerPower", {
                running: dU,
                power: Sp(nU)
              }) : dU;
              return NU && (AU = FU(0 === gU && pU <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, pg.jsx)(Xp, {
                item: uU,
                label: `${(0,Ma.g)(FU,uU)} \xd7${tU}`,
                note: AU,
                value: gU > 0 || NU && pU > 0 ? aU(pU, "+") : FU("buildAFactory2Game:powerIdle"),
                dim: 0 === gU && !NU,
                bad: NU
              }, uU)
            }))]
          })]
        }), (0, pg.jsxs)("section", {
          children: [(0, pg.jsxs)("h3", {
            children: [FU("buildAFactory2Game:waterUses"), (0, pg.jsx)("span", {
              children: aU(uU.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, pg.jsxs)("ul", {
            children: [0 === uU.baf2WaterUsers.length && (0, pg.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: FU(tU ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), uU.baf2WaterUsers.map((UU => {
              let [uU, tU, gU, pU] = UU;
              const nU = yp.o[uU] ? (0, Ma.g)(FU, uU) : uU;
              return (0, pg.jsx)(Xp, {
                item: Rp(uU),
                label: tU > 1 ? `${nU} \xd7${tU}` : nU,
                note: pU ? FU("buildAFactory2Game:waterPortFirst") : void 0,
                value: gU > 0 ? aU(gU, "\u2212") : FU("buildAFactory2Game:powerIdle"),
                dim: 0 === gU
              }, uU)
            }))]
          })]
        })]
      })
    }

    function lp(UU) {
      var uU, FU, aU, gU, pU;
      let {
        store: nU,
        close: NU
      } = UU;
      const {
        t: dU
      } = (0, Wa.C)(), AU = function(UU) {
        const [uU, FU] = (0, tU.useState)((() => UU.get()));
        return (0, tU.useEffect)((() => (FU(UU.get()), UU.subscribe((() => {
          FU(UU.get())
        })))), [UU]), uU
      }(nU), oU = null !== (uU = null === AU || void 0 === AU ? void 0 : AU.baf2WaterStored) && void 0 !== uU ? uU : 0, WU = null !== (FU = null === AU || void 0 === AU ? void 0 : AU.baf2WaterCap) && void 0 !== FU ? FU : 0, KU = null !== (aU = null === AU || void 0 === AU ? void 0 : AU.baf2WaterMadePerS) && void 0 !== aU ? aU : 0, xU = null !== (gU = null === AU || void 0 === AU ? void 0 : AU.baf2WaterUsedPerS) && void 0 !== gU ? gU : 0, LU = null !== (pU = null === AU || void 0 === AU ? void 0 : AU.baf2WaterNetPerS) && void 0 !== pU ? pU : KU - xU, eU = AU && Bp(dU, AU), bU = AU && Mp(dU, AU), qU = !0 === (null === AU || void 0 === AU ? void 0 : AU.baf2WaterCryo);
      return (0, pg.jsx)(tp.c, {
        close: NU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, pg.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== AU && WU <= 0 ? (0, pg.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, pg.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, pg.jsx)(xa.e, {
                  itemName: qU ? aF.f : gu.j,
                  amount: 0
                })
              }), (0, pg.jsxs)("div", {
                children: [(0, pg.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: dU(qU ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), AU && (0, pg.jsx)("p", {
                  children: kp(dU, AU)
                })]
              })]
            }), (0, pg.jsx)(ap.n, {
              onClick: NU
            })]
          }), AU && eU && (0, pg.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, pg.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, pg.jsx)(rp, {
                stored: oU,
                cap: WU,
                netPerS: LU,
                cryo: qU,
                rates: jp(dU, qU, KU, xU)
              })
            }), (0, pg.jsx)("div", {
              className: Na()("Baf2WaterThis", {
                Bad: eU.bad
              }),
              children: eU.text
            }), AU.baf2WaterDriven && (0, pg.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, pg.jsx)(Ka.c, {
                name: "bolt"
              }), dU(qU ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), bU && (0, pg.jsx)("p", {
              className: "Baf2WaterNext",
              children: bU
            }), (0, pg.jsx)(fp, {
              message: AU
            })]
          })]
        })
      })
    }

    function Op(UU) {
      let {
        requests: uU,
        children: FU
      } = UU;
      return (0, pg.jsx)(Lp.Provider, {
        value: uU,
        children: (0, pg.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: UU => {
            UU.repeat && "Enter" === UU.key && (UU.preventDefault(), UU.stopPropagation())
          },
          children: FU
        })
      })
    }
    class Tp {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(UU, uU) {
        const FU = this.get(UU);
        FU && null === uU.opLeftMs && null === uU.fuelLeftMs && uU.status === FU.status ? uU = {
          ...uU,
          opLeftMs: FU.opLeftMs,
          fuelLeftMs: FU.fuelLeftMs,
          burning: FU.burning
        } : this.updates++, this.pos = UU, this.view = uU;
        for (const tU of this.listeners) tU()
      }
      get(UU) {
        return null !== this.pos && this.pos[0] === UU[0] && this.pos[1] === UU[1] && this.pos[2] === UU[2] ? this.view : null
      }
      forget(UU) {
        null !== this.get(UU) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    }

    function Hp(UU, uU, FU, tU) {
      return "noFuel" === uU && tU && !Hu(Gu[UU]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === uU && !0 === (null === FU || void 0 === FU ? void 0 : FU.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === uU && !0 === (null === FU || void 0 === FU ? void 0 : FU.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === uU && !0 === (null === FU || void 0 === FU ? void 0 : FU.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === uU && !0 === (null === FU || void 0 === FU ? void 0 : FU.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : mp(uU, FU) ? "buildAFactory2Game:machineStatus_noInputShort" : function(UU, uU) {
        const FU = Gu[UU];
        if ("noFuel" === uU && void 0 !== FU.fuels) return Hu(FU) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (FU.mobFarm && ("noInput" === uU || "badInput" === uU)) return `buildAFactory2Game:machineStatus_${uU}MobFarm`;
        if ("outputFull" === uU && (void 0 !== FU.table || FU.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === uU && ru(FU)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== FU.cryoMade && ("noInput" === uU || "noOutlet" === uU || "fluidFull" === uU)) return `buildAFactory2Game:machineStatus_${uU}Mixer`;
        return `buildAFactory2Game:machineStatus_${uU}`
      }(UU, uU)
    }

    function mp(UU, uU) {
      return "noInput" === UU && null !== uU && void 0 !== uU && uU.input && uU.inputShort ? {
        input: uU.input,
        short: uU.inputShort
      } : null
    }

    function wp(UU) {
      return da(UU) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== UU.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Yp(UU) {
      const uU = (0, RU.Ee)(UU);
      return `Baf2Pane Baf2Pane${uU.charAt(0).toUpperCase()}${uU.slice(1)}`
    }

    function Vp(UU, uU) {
      const [FU, aU] = (0, tU.useState)((() => UU.get(uU)));
      return (0, tU.useEffect)((() => {
        aU(UU.get(uU));
        const FU = UU.subscribe((() => {
          aU(UU.get(uU))
        }));
        return () => {
          FU(), UU.forget(uU)
        }
      }), [UU, ...uU]), FU
    }

    function Dp(UU, uU, FU, tU) {
      const aU = Gu[UU],
        gU = uU && aU.couplable ? Su(aU, FU) : aU,
        pU = null !== tU && lu(gU) ? function(UU, uU) {
          var FU;
          return null !== (FU = null !== uU && lu(UU) ? Yu[uU] : void 0) && void 0 !== FU ? FU : UU.opMs
        }(gU, Vu(tU)) : gU.opMs;
      return pU === gU.opMs ? gU : {
        ...gU,
        opMs: pU
      }
    }

    function Un(UU) {
      let {
        running: uU,
        opMs: FU,
        opLeftMs: tU,
        updateCount: aU
      } = UU;
      return (0, pg.jsx)("div", {
        className: Na()("Baf2MachineProgress", {
          Running: uU
        }),
        children: (0, pg.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: FU / 1e3 + "s",
            animationDelay: null === tU ? void 0 : (tU - FU) / 1e3 + "s"
          }
        }, aU)
      })
    }

    function un(UU) {
      let {
        running: uU,
        leftMs: FU,
        periodMs: tU,
        updateCount: aU
      } = UU;
      const {
        t: gU
      } = (0, Wa.C)(), pU = Math.min(Math.max(null !== FU && void 0 !== FU ? FU : 0, 0), tU), nU = uU && pU > 0, NU = gU("buildAFactory2Game:machineBarFuel");
      return (0, pg.jsx)("div", {
        className: Na()("Baf2FuelBurn", {
          Draining: nU
        }),
        role: "img",
        title: NU,
        "aria-label": NU,
        children: (0, pg.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: nU ? {
            animationDuration: tU / 1e3 + "s",
            animationDelay: (pU - tU) / 1e3 + "s"
          } : {
            transform: `scaleY(${pU/tU})`
          }
        }, aU)
      })
    }

    function Fn(UU, uU, FU) {
      let [tU, aU] = FU;
      const gU = 1 !== tU ? oa(uU) : null;
      return {
        amount: tU,
        have: aU,
        item: UU(gU || (0, Ma.d)(uU))
      }
    }

    function tn(UU) {
      return lu(UU) ? "buildAFactory2Game:machineBarMining" : Ou(UU) ? "buildAFactory2Game:machineBarCutting" : void 0 !== UU.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function an(UU) {
      var uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU;
      let {
        kind: vU,
        vg: iU,
        store: sU,
        power: GU,
        renderSlot: PU
      } = UU;
      const {
        t: hU
      } = (0, Wa.C)(), EU = Vp(sU, iU), yU = Gu[vU], cU = null !== (uU = null === EU || void 0 === EU ? void 0 : EU.coupled) && void 0 !== uU && uU, zU = null !== (FU = null === EU || void 0 === EU ? void 0 : EU.couplerLevel) && void 0 !== FU ? FU : 1, JU = Dp(vU, cU, zU, null !== (tU = null === EU || void 0 === EU || null === (aU = EU.dug) || void 0 === aU ? void 0 : aU.item) && void 0 !== tU ? tU : null), SU = null !== (gU = null === EU || void 0 === EU ? void 0 : EU.status) && void 0 !== gU ? gU : null, ZU = null !== (pU = null === EU || void 0 === EU ? void 0 : EU.power) && void 0 !== pU ? pU : null, jU = null !== (nU = null === EU || void 0 === EU ? void 0 : EU.opLeftMs) && void 0 !== nU ? nU : null, QU = null !== (NU = null === EU || void 0 === EU ? void 0 : EU.dug) && void 0 !== NU ? NU : null, rU = null !== QU && lu(yU) ? Yu[null !== (dU = Vu(QU.item)) && void 0 !== dU ? dU : ""] : void 0, IU = void 0 === rU ? null : 6e4 / rU, kU = null !== (AU = null === EU || void 0 === EU ? void 0 : EU.powerCap) && void 0 !== AU ? AU : 4e3, BU = null !== (oU = null === EU || void 0 === EU ? void 0 : EU.tier) && void 0 !== oU ? oU : null, MU = void 0 !== JU.powerMade, XU = null !== yU.fuelSlot ? PU(yU.fuelSlot) : null, RU = Ju(yU), fU = !cU && !0 === (null === EU || void 0 === EU ? void 0 : EU.fuelFed), lU = !cU && !0 === (null === EU || void 0 === EU ? void 0 : EU.fuelFeeds), OU = null !== yU.fuelSlot && !cU, TU = null !== (WU = null === EU || void 0 === EU ? void 0 : EU.fuelLeftMs) && void 0 !== WU ? WU : null, HU = function(UU, uU, FU) {
        var tU;
        const aU = null === uU ? void 0 : mu[uU];
        return Math.max(null !== (tU = null !== aU && void 0 !== aU ? aU : FU) && void 0 !== tU ? tU : 0, UU.opMs)
      }(JU, null !== (KU = null === EU || void 0 === EU ? void 0 : EU.burning) && void 0 !== KU ? KU : null, TU), mU = null !== (xU = null === EU || void 0 === EU ? void 0 : EU.fuelKeep) && void 0 !== xU ? xU : null, wU = null === SU ? null : Hp(vU, SU, EU, fU), YU = null === SU ? null : mp(SU, EU);
      return (0, pg.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, pg.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, pg.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: hU((0, Ma.d)(vU))
          }), QU && (0, pg.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [hU("Tree Cutter" === vU ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, pg.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, pg.jsx)(xa.e, {
                itemName: QU.item,
                amount: 0
              })
            }), (0, pg.jsx)(La.c, {
              text: QU.name
            })]
          }), null !== IU && (0, pg.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: hU("buildAFactory2Game:machineDigsFixed", {
              perMin: String(IU)
            })
          }), (null === EU || void 0 === EU ? void 0 : EU.field) && (0, pg.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, pg.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, pg.jsx)(xa.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), hU("buildAFactory2Game:machineField", {
              planted: String(EU.field[0]),
              ripe: String(EU.field[1])
            })]
          }), (0, pg.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, pg.jsxs)("div", {
              className: Na()("Baf2MachineColumn", {
                Baf2Burns: OU
              }),
              children: [null !== JU.inputSlot && (0, pg.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, pg.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: hU(wp(JU))
                }), PU(JU.inputSlot)]
              }), null !== yU.fuelSlot && !cU && (0, pg.jsxs)("div", {
                className: Na()("Baf2MachineSlot", {
                  Baf2FuelFed: fU
                }),
                children: [(0, pg.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [fU && (0, pg.jsx)(Ka.c, {
                    name: "fire"
                  }), hU("buildAFactory2Game:machineFuel")]
                }), (0, pg.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, pg.jsx)(un, {
                    running: "running" === SU,
                    leftMs: TU,
                    periodMs: HU,
                    updateCount: sU.updateCount
                  }), XU]
                })]
              }), null !== yU.fuelSlot && cU && (0, pg.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, pg.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: hU("buildAFactory2Game:machineFuel")
                }), (0, pg.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: hU("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": hU("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, pg.jsx)(Ka.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, pg.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, pg.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: hU(tn(JU))
              }), (0, pg.jsx)(Un, {
                running: "running" === SU,
                opMs: JU.opMs,
                opLeftMs: jU,
                updateCount: sU.updateCount
              })]
            }), JU.outputSlots.length > 0 && (0, pg.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, pg.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: hU("buildAFactory2Game:machineOutput")
              }), (0, pg.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: JU.outputSlots.map((UU => (0, pg.jsx)("div", {
                  children: PU(UU)
                }, UU)))
              })]
            }), null !== ZU && MU && (0, pg.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, pg.jsx)("div", {
                style: {
                  height: 100 * ZU / kU + "%"
                }
              })
            })]
          }), OU && null !== mU && (0, pg.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, pg.jsx)(Ka.c, {
              name: "arrows-rotate"
            }), hU(Ou(JU) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(mU)
            })]
          }), (fU || lU) && (0, pg.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, pg.jsx)(Ka.c, {
              name: "fire"
            }), hU(fU ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), yU.couplable && (0, pg.jsx)(hp, {
            kind: vU,
            tier: BU,
            coupled: cU,
            level: zU,
            slot: RU === yU.fuelSlot ? XU : null !== RU ? PU(RU) : null
          }), null !== ZU && !MU && !0 === (null === EU || void 0 === EU ? void 0 : EU.reactorPowered) && (0, pg.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: hU("buildAFactory2Game:machineReactorPowered")
          }), null !== ZU && !MU && !0 !== (null === EU || void 0 === EU ? void 0 : EU.reactorPowered) && (0, pg.jsx)(op, {
            stored: ZU,
            cap: kU,
            rates: null !== (LU = null === EU || void 0 === EU ? void 0 : EU.powerRates) && void 0 !== LU ? LU : null
          }), (null === EU || void 0 === EU ? void 0 : EU.water) && (0, pg.jsx)(Ip, {
            water: EU.water,
            at: iU,
            side: EU.cryo ? "waterIn" : null
          }), (null === EU || void 0 === EU ? void 0 : EU.cryo) && (0, pg.jsx)(Ip, {
            water: EU.cryo,
            at: iU,
            side: "cryoOut"
          }), null !== EU && void 0 !== EU && EU.inertCoupler ? (0, pg.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: hU("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Ma.g)(hU, EU.inertCoupler)
            })
          }) : null !== wU && (0, pg.jsx)("div", {
            className: Na()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== SU
            }),
            children: hU(wU, YU ? Fn(hU, YU.input, YU.short) : void 0)
          })]
        }), (0, pg.jsxs)("div", {
          className: Na()("Baf2MachineSide", {
            Baf2SynthSide: ru(yU)
          }),
          children: [ru(yU) && (0, pg.jsx)(Gp, {
            vg: iU,
            taught: null !== (eU = null === EU || void 0 === EU ? void 0 : EU.taught) && void 0 !== eU ? eU : null
          }, iU.join(",")), MU && (0, pg.jsx)(Kp, {
            kind: vU,
            def: JU,
            vg: iU,
            power: GU,
            stored: null !== ZU && void 0 !== ZU ? ZU : 0,
            cap: kU
          }), VU(yU) && (0, pg.jsx)(vp, {
            vg: iU,
            input: null !== (bU = null === EU || void 0 === EU ? void 0 : EU.input) && void 0 !== bU ? bU : null,
            drops: null !== (qU = null === EU || void 0 === EU ? void 0 : EU.farm) && void 0 !== qU ? qU : null,
            seconds: String(JU.opMs / 1e3)
          }), !MU && !VU(yU) && !ru(yU) && (0, pg.jsx)(Ig, {
            kind: vU,
            def: JU,
            input: null !== (CU = null === EU || void 0 === EU ? void 0 : EU.input) && void 0 !== CU ? CU : null,
            tier: null !== BU && void 0 !== BU ? BU : 1,
            noSeeds: !0 === (null === EU || void 0 === EU ? void 0 : EU.noSeeds)
          })]
        })]
      })
    }

    function gn(UU, uU, FU, tU) {
      var aU;
      const gU = Gu[UU],
        pU = [gU.inputSlot, gU.fuelSlot, ...null !== (aU = gU.inputSlots) && void 0 !== aU ? aU : []].filter((UU => null !== UU));
      return {
        render: aU => {
          let {
            vg: gU,
            renderSlot: pU
          } = aU;
          return (0, pg.jsx)(Op, {
            requests: tU,
            children: (0, pg.jsx)(an, {
              kind: UU,
              vg: gU,
              store: uU,
              power: FU,
              renderSlot: pU
            })
          })
        },
        quickMoveRange: pU.length > 0 ? [Math.min(...pU), Math.max(...pU) + 1] : [0, 0],
        className: Yp(UU)
      }
    }
    const pn = "Assembler";

    function nn(UU) {
      var uU, FU, tU, aU, gU, pU, nU, NU, dU;
      let {
        vg: AU,
        store: oU,
        renderSlot: WU
      } = UU;
      const {
        t: KU
      } = (0, Wa.C)(), xU = Vp(oU, AU), LU = null !== (uU = null === xU || void 0 === xU ? void 0 : xU.tier) && void 0 !== uU ? uU : 1, eU = null !== (FU = null === xU || void 0 === xU ? void 0 : xU.taught) && void 0 !== FU ? FU : null, bU = Mu(pn, {
        coupled: !1,
        taught: eU
      }), qU = null !== (tU = bU.bench) && void 0 !== tU ? tU : null, CU = null !== (aU = null === xU || void 0 === xU ? void 0 : xU.status) && void 0 !== aU ? aU : null, vU = null !== (gU = null === xU || void 0 === xU ? void 0 : xU.power) && void 0 !== gU ? gU : null, iU = null !== (pU = null === xU || void 0 === xU ? void 0 : xU.powerCap) && void 0 !== pU ? pU : 4e3;
      return (0, pg.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, pg.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, pg.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: KU((0, Ma.d)(pn))
          }), qU && (0, pg.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [KU("buildAFactory2Game:benchMakes"), (0, pg.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, pg.jsx)(xa.e, {
                itemName: qU.output,
                amount: 0
              })
            }), (null === xU || void 0 === xU ? void 0 : xU.taughtName) && (0, pg.jsx)(La.c, {
              text: xU.taughtName
            }), qU.outputAmount > 1 && (0, pg.jsxs)("span", {
              children: ["\xd7", qU.outputAmount]
            })]
          }), !qU && (0, pg.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: KU("buildAFactory2Game:benchTeachHint")
          }), (0, pg.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, pg.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (nU = bU.inputSlots) && void 0 !== nU ? nU : []).map(((UU, uU) => {
                const FU = null === qU || void 0 === qU ? void 0 : qU.inputs[uU];
                return (0, pg.jsxs)("div", {
                  className: Na()("Baf2BenchInput", {
                    Spare: !FU
                  }),
                  children: [(0, pg.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [WU(UU), FU && (0, pg.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, pg.jsx)(xa.e, {
                        itemName: FU.item,
                        amount: 0
                      })
                    })]
                  }), (0, pg.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: FU ? `\xd7${FU.amount}` : "\xa0"
                  })]
                }, UU)
              }))
            }), (0, pg.jsx)(Un, {
              running: "running" === CU,
              opMs: bU.opMs,
              opLeftMs: null !== (NU = null === xU || void 0 === xU ? void 0 : xU.opLeftMs) && void 0 !== NU ? NU : null,
              updateCount: oU.updateCount
            }), (0, pg.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, pg.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: KU("buildAFactory2Game:machineOutput")
              }), (0, pg.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: bU.outputSlots.map((UU => (0, pg.jsx)("div", {
                  children: WU(UU)
                }, UU)))
              })]
            })]
          }), null !== vU && (0, pg.jsx)(op, {
            stored: vU,
            cap: iU,
            rates: null !== (dU = null === xU || void 0 === xU ? void 0 : xU.powerRates) && void 0 !== dU ? dU : null
          }), null !== CU && (0, pg.jsx)("div", {
            className: Na()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== CU
            }),
            children: KU(Hp(pn, CU, xU, !1))
          }), qU && qU.inputs.length > 1 && (0, pg.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: KU("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, pg.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, pg.jsx)(Bg, {
            taught: eU,
            tier: LU
          }), qU && (0, pg.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: KU("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Nn(UU) {
      var uU;
      const FU = null !== (uU = Gu[pn].inputSlots) && void 0 !== uU ? uU : [];
      return {
        render: uU => {
          let {
            vg: FU,
            renderSlot: tU
          } = uU;
          return (0, pg.jsx)(nn, {
            vg: FU,
            store: UU,
            renderSlot: tU
          })
        },
        quickMoveRange: [Math.min(...FU), Math.max(...FU) + 1],
        className: Yp(pn)
      }
    }
    var dn = FU(101),
      An = FU(1342),
      Wn = FU(3436);
    const Kn = 600,
      xn = .5,
      Ln = 4,
      en = 1200,
      bn = 140,
      qn = 100,
      Cn = 32,
      vn = 16,
      sn = 100.5,
      Gn = 90,
      Pn = 1.5,
      hn = 50;

    function En(UU) {
      switch (vF(UU)) {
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
    const yn = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cn(UU) {
      const uU = Math.ceil(60 * UU / qn);
      return {
        fuel: Math.max(Cn, uU),
        waste: Math.max(vn, uU)
      }
    }

    function zn(UU, uU, FU) {
      const [tU, aU, gU] = [UU - 2, uU - 2, FU - 2];
      return 2 * (tU * aU + aU * gU + gU * tU) * bn
    }

    function Jn(UU, uU, FU) {
      return Math.max(0, UU - 2) * Math.max(0, uU - 2) * Math.max(0, FU - 2)
    }

    function Sn(UU, uU) {
      const [FU, tU, aU] = UU, gU = FU * tU * aU, pU = new Float32Array(gU);
      let nU = 0,
        NU = 0,
        dU = 0,
        AU = 0,
        oU = 0;
      const WU = (UU, gU, pU) => UU < 0 || UU >= FU || gU < 0 || gU >= tU || pU < 0 || pU >= aU ? 0 : uU[(gU * aU + pU) * FU + UU];
      for (let eU = 0; eU < tU; eU++)
        for (let UU = 0; UU < aU; UU++)
          for (let tU = 0; tU < FU; tU++) {
            const gU = (eU * aU + UU) * FU + tU,
              KU = uU[gU];
            if (1 === KU) {
              nU++;
              let uU = 0;
              for (const [FU, aU, gU] of yn) {
                const pU = WU(tU + FU, eU + aU, UU + gU);
                1 !== pU && 2 !== pU || uU++
              }
              pU[gU] = Kn * (1 + xn * Math.min(uU, Ln)), AU += pU[gU]
            } else if (2 === KU) NU++;
            else if (3 === KU) {
              dU++;
              yn.some((uU => {
                let [FU, aU, gU] = uU;
                return 1 === WU(tU + FU, eU + aU, UU + gU)
              })) && (oU += en)
            }
          }
      const KU = zn(FU + 2, tU + 2, aU + 2),
        xU = Math.min(AU, oU, KU),
        LU = nU > 0 ? AU * qn / nU : 0;
      return {
        rods: nU,
        graphite: NU,
        channels: dU,
        fuelHeat: AU,
        cooling: oU,
        size: KU,
        max: xU,
        vol: gU,
        powerPerUnit: LU,
        pelletsPerMin: LU > 0 ? xU / LU * 60 : 0,
        waterPerS: xU * gu.m,
        rodHeat: pU
      }
    }
    const Zn = 0,
      jn = 1,
      Qn = 6,
      rn = 7,
      In = 8;

    function kn(UU, uU) {
      const [FU, tU, aU] = UU, gU = new Uint8Array(FU * tU * aU), pU = (UU, gU, pU) => UU < 0 || UU >= FU || gU < 0 || gU >= tU || pU < 0 || pU >= aU ? 0 : uU[(gU * aU + pU) * FU + UU];
      for (let nU = 0; nU < tU; nU++)
        for (let UU = 0; UU < aU; UU++)
          for (let tU = 0; tU < FU; tU++) {
            const NU = (nU * aU + UU) * FU + tU,
              dU = uU[NU];
            if (1 === dU) {
              let uU = 0;
              for (const [FU, aU, gU] of yn) {
                const NU = pU(tU + FU, nU + aU, UU + gU);
                uU += 1 === NU || 2 === NU ? 1 : 0
              }
              gU[NU] = jn + Math.min(uU, Ln)
            } else if (3 === dU) {
              const uU = yn.some((uU => {
                let [FU, aU, gU] = uU;
                return 1 === pU(tU + FU, nU + aU, UU + gU)
              }));
              gU[NU] = uU ? Qn : rn
            } else 2 === dU && (gU[NU] = In)
          }
      return gU
    }

    function Bn(UU) {
      return UU.fuelHeat <= UU.cooling && UU.fuelHeat <= UU.size ? "fuel" : UU.cooling <= UU.size ? "cooling" : "size"
    }
    const Mn = Gn;

    function Xn(UU, uU, FU) {
      return Math.round(UU * uU * FU * 25e3 * (1 + .25 * (Math.min(UU, uU, FU) - 2)))
    }

    function Rn(UU) {
      return Math.max(0, Math.min(gu.d, UU))
    }

    function fn(UU, uU, FU) {
      const tU = uU * Rn(FU);
      return UU <= 0 ? 0 : tU > 0 ? Math.min(200, 100 * UU / tU) : 200
    }

    function On(UU, uU) {
      const FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Pn : 1;
      return Math.min(UU.fuelHeat * FU, UU.cooling * Rn(uU), UU.size * FU)
    }

    function Tn(UU) {
      return 2 + UU / 10
    }
    const Hn = "buildAFactory2Game:";

    function mn(UU) {
      var uU;
      return null !== (uU = UU.baf2RxMood) && void 0 !== uU ? uU : function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const FU = [
          ["calm", 50],
          ["warm", Mn],
          ["hot", sn]
        ];
        for (const [tU, aU] of FU)
          if (UU < aU + (tU === uU ? 3 : 0)) return tU;
        return "alarm"
      }(UU.baf2RxHeat)
    }
    const wn = 120;

    function Yn(UU) {
      const uU = UU.baf2RxState;
      if ("running" === uU && UU.baf2RxHeat > sn) return {
        label: `${Hn}rxState_tooHot`,
        tone: "bad",
        fix: `${Hn}rxFix_tooHot`
      };
      switch (uU) {
        case "running":
          return {
            label: `${Hn}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Hn}rxState_idle`, tone: "off", fix: `${Hn}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Hn}rxState_scram`, tone: "off", fix: UU.baf2RxHeat < hn ? `${Hn}rxFix_scramCool` : `${Hn}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Hn}rxState_${uU}`, tone: "off", fix: `${Hn}rxFix_${uU}`
          };
        case "melted":
          return {
            label: `${Hn}rxState_melted`, tone: "bad", fix: `${Hn}rxFix_melted`
          };
        default:
          return {
            label: `${Hn}rxState_${uU}`, tone: "warn", fix: `${Hn}rxFix_${uU}`
          }
      }
    }

    function Vn(UU) {
      const [uU, FU, tU] = UU.baf2RxStats;
      return {
        fuelHeat: uU,
        cooling: FU * (UU.baf2RxCryo ? Math.max(1, Rn(UU.baf2RxWater / 100)) : 1),
        size: tU
      }
    }

    function Dn(UU) {
      var uU;
      const FU = "idle" === UU.baf2RxState || "running" === UU.baf2RxState && UU.baf2RxHeat <= sn || "scram" === UU.baf2RxState && UU.baf2RxHeat < hn;
      if (0 === (UU.baf2RxFlags & XU) || !UU.baf2RxFormed || !FU) return null;
      const {
        fuelHeat: tU,
        cooling: aU,
        size: gU
      } = Vn(UU), pU = Math.min(tU, aU, gU), nU = Bn({
        fuelHeat: tU,
        cooling: aU,
        size: gU
      }), NU = "cooling" === nU && !0 === UU.baf2RxCryoOpen && !UU.baf2RxCryo, dU = null !== (uU = UU.baf2RxCells) && void 0 !== uU ? uU : "", AU = ("fuel" === nU || "cooling" === nU && !0 === UU.baf2RxCryo) && dU.length > 0 && !dU.includes(String(0)), oU = NU ? "Cryo" : "scram" === UU.baf2RxState ? "Off" : "";
      return pU < 12e3 ? {
        key: `${Hn}rxGrow_${AU?"full":nU}${oU}`,
        amount: pU
      } : null
    }

    function UN(UU, uU) {
      return UU[0] === uU[0] && UU[1] === uU[1] && UU[2] === uU[2]
    }

    function uN(UU) {
      return [...UU].sort(((UU, uU) => Number(uU[2] < uU[1]) - Number(UU[2] < UU[1])))
    }

    function FN(UU, uU) {
      return uU.some((uU => {
        let [FU, tU] = uU;
        return !(tU <= 0) && ["edge", "cap", "wall", "inside"].some((uU => FU === mF(UU, uU)))
      }))
    }

    function tN(UU, uU, FU) {
      const tU = UU.baf2RxFuel - UU.baf2RxPu > 0 ? FU : 0;
      return {
        full: UU.baf2RxWaste > uU - 3,
        fullInS: tU > 0 ? Math.max(0, uU - UU.baf2RxWaste) / tU : null
      }
    }
    const aN = {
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

    function gN(UU) {
      return pN[UU]
    }
    const pN = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function nN(UU) {
      let [uU, FU, tU] = UU;
      return Math.ceil(zn(uU, FU, tU) * gu.m)
    }

    function NN(UU, uU) {
      return "battery" === UU ? uU[0] * uU[1] * uU[2] : function(UU) {
        let [uU, FU, tU] = UU;
        return uU * FU * tU - Math.max(0, uU - 2) * Math.max(0, FU - 2) * Math.max(0, tU - 2)
      }(uU) - 1
    }

    function dN(UU) {
      const uU = Math.max(0, UU);
      if (uU < 10) return String(Math.round(10 * uU) / 10);
      if (uU < 1e4) return Math.round(uU).toLocaleString("en-US");
      if (uU < 1e6) return `${uU<1e5?(Math.floor(uU/100)/10).toFixed(1):Math.floor(uU/1e3)}k`;
      const FU = uU / 1e6;
      return `${FU<10?(Math.floor(100*FU)/100).toFixed(2):FU<100?(Math.floor(10*FU)/10).toFixed(1):Math.floor(FU)}M`
    }

    function AN(UU) {
      return UU <= 0 ? "0" : UU >= 10 ? String(Math.round(UU)) : UU.toFixed(UU >= 1 ? 1 : 2)
    }

    function oN(UU) {
      const uU = XF(UU, 0),
        FU = XF(UU, IF(UU) - 1);
      return {
        lo: [Math.min(uU[0], FU[0]), Math.min(uU[1], FU[1]), Math.min(uU[2], FU[2])],
        hi: [Math.max(uU[0], FU[0]) + 1, Math.max(uU[1], FU[1]) + 1, Math.max(uU[2], FU[2]) + 1]
      }
    }
    const WN = "buildAFactory2Game:",
      KN = [`${WN}colNorth`, `${WN}colEast`, `${WN}colSouth`, `${WN}colWest`];

    function xN(UU) {
      return function(UU) {
        if (!Number.isFinite(UU)) return "";
        const uU = Math.max(1, Math.round(UU));
        if (uU < 60) return `${uU}s`;
        const FU = uU % 60;
        return 0 === FU ? uU / 60 + "m" : `${Math.floor(uU/60)}m ${FU}s`
      }(function(UU) {
        const uU = wF.FOCUS_BY_LASERS[Math.max(0, Math.min(4, UU))];
        return uU > 0 ? wF.NOVA_FOCUS / uU : 1 / 0
      }(UU))
    }

    function LN(UU) {
      const uU = Math.abs(Math.round(UU));
      return uU < 1e3 ? Math.round(UU).toLocaleString("en-US") : uU < 1e6 ? `${uU<1e5?(UU/1e3).toFixed(1).replace(/\.0$/,""):Math.round(UU/1e3)}k` : `${(UU/1e6).toFixed(uU<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function eN(UU, uU, FU) {
      if (Ft(uU) >= 0) {
        const uU = function(UU, uU) {
          return UU.find((UU => {
            let {
              focus: FU
            } = UU;
            return FU[0] === uU[0] && FU[2] === uU[2] && (uU[1] === FU[1] || uU[1] === FU[1] - 1)
          }))
        }(UU, FU);
        if (!uU) return null;
        const aU = function(UU) {
          let uU = 0,
            FU = 0;
          for (let tU = 0; tU < 4; tU++) uU += UU.laser[tU] ? 1 : 0, FU += UU.live[tU] ? 1 : 0;
          return {
            lasers: uU,
            live: FU,
            focusPerS: wF.FOCUS_BY_LASERS[FU],
            drawPerS: wF.LASER_DRAW * FU
          }
        }({
          laser: uU.lasers,
          live: uU.live
        });
        if (0 === aU.lasers || "noLasers" === uU.state) return {
          key: `${WN}lookColNoLasers`
        };
        if (0 === aU.live) return {
          key: `${WN}lookColOff_blocked`
        };
        if (!(uU.on && aU.live > 0) && ("running" !== (tU = uU.state) && "slowed" !== tU)) return {
          key: `${WN}lookColOff_${uU.state}`
        };
        if (aU.live < aU.lasers) return {
          key: `${WN}lookColLasersSome`,
          params: {
            lasers: String(aU.lasers),
            live: String(aU.live)
          }
        };
        const gU = uU.open.filter(Boolean).length;
        return gU < 4 ? {
          key: `${WN}lookColLasersSpots`,
          params: {
            live: String(aU.live),
            spots: String(gU),
            time: xN(aU.live)
          }
        } : {
          key: `${WN}lookColLasers`,
          params: {
            live: String(aU.live),
            time: xN(aU.live)
          }
        }
      }
      var tU;
      if (!tt(uU)) return null;
      const aU = function(UU, uU) {
        for (const FU of UU) {
          const UU = Nt(FU.focus, [uU[0], uU[1], uU[2]]);
          if (UU && UU.Zp === wF.LASER_D && FU.lasers[UU.dir]) return {
            entry: FU,
            dir: UU.dir
          }
        }
        return null
      }(UU, FU);
      if (!aU) return {
        key: `${WN}lookLaserNoCollider`
      };
      const {
        entry: gU,
        dir: pU
      } = aU;
      return gU.open[pU] ? gU.live[pU] ? {
        key: gU.on ? `${WN}lookLaserFiring` : `${WN}lookLaserReady`
      } : {
        key: `${WN}lookLaserBlocked`
      } : {
        key: `${WN}lookLaserClosed`
      }
    }

    function bN(UU, uU) {
      const FU = [];
      for (let tU = 1; tU < wF.LASER_D; tU++) UU & 1 << uU * (wF.LASER_D - 1) + tU - 1 && FU.push(tU);
      return FU
    }
    const qN = {
      firing: `${WN}colSlotFiring`,
      ready: `${WN}colSlotReady`,
      blocked: `${WN}colSlotBlocked`,
      empty: `${WN}colSlotEmpty`,
      closed: `${WN}colSlotClosed`
    };

    function CN(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const gU = du(UU),
        pU = du(uU),
        nU = du(FU),
        NU = nU.filter(Boolean).length,
        dU = gU.filter(Boolean).length,
        AU = [0, 1, 2, 3].map((UU => pU[UU] ? gU[UU] ? nU[UU] ? tU ? "firing" : "ready" : "blocked" : (UU => bN(aU, UU).length > 0)(UU) ? "blocked" : "empty" : "closed")),
        oU = AU.indexOf("blocked"),
        WU = oU < 0 && dU > 0 ? AU.indexOf("empty") : -1;
      return AU.map(((UU, uU) => {
        const FU = uU === oU ? {
          key: `${WN}colSlotClear`
        } : uU === WU ? {
          key: `${WN}colSlotAdd`,
          params: {
            time: xN(Math.min(4, NU + 1))
          }
        } : null;
        return {
          dir: uU,
          tone: UU,
          title: {
            key: "blocked" !== UU || gU[uU] ? qN[UU] : `${WN}colSlotGap`,
            keys: {
              dir: KN[uU]
            }
          },
          hint: FU
        }
      }))
    }

    function vN(UU) {
      var uU;
      return "noPower" === UU.baf2ColState && UU.baf2ColRxState ? Yn({
        baf2RxState: UU.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (uU = UU.baf2ColRxHeat) && void 0 !== uU ? uU : 0
      }) : null
    }

    function iN(UU) {
      const uU = du(UU.baf2ColSpots).filter(Boolean).length,
        FU = du(UU.baf2ColLive);
      let tU = 0,
        aU = 0;
      return du(UU.baf2ColLasers).forEach(((UU, uU) => {
        UU && (tU++, aU += FU[uU] ? 0 : 1)
      })), aU > 0 ? {
        key: `${WN}colSubSome`,
        params: {
          blocked: String(aU),
          lasers: String(tU)
        }
      } : uU < 4 ? {
        key: `${WN}colSubSpots`,
        params: {
          lasers: String(tU),
          spots: String(uU)
        }
      } : {
        key: `${WN}colSub`,
        params: {
          lasers: String(tU)
        }
      }
    }

    function sN(UU) {
      const uU = vN(UU);
      if ("idle" === UU.baf2ColRxState && uU) return {
        key: `${WN}colState_noPowerIdle`
      };
      if (uU) return {
        key: `${WN}colState_noPowerReactor`,
        keys: {
          state: uU.label
        }
      };
      if ("noInput" !== UU.baf2ColState) return {
        key: `${WN}colState_${UU.baf2ColState}`
      };
      const FU = String(Math.max(0, wF.NOVA_SA - UU.baf2ColSa)),
        tU = String(Math.max(0, wF.NOVA_GD - UU.baf2ColGd));
      return "0" !== FU && "0" !== tU ? {
        key: `${WN}colState_noInput`,
        params: {
          sa: FU,
          gd: tU
        }
      } : "0" !== FU ? {
        key: `${WN}colState_noStarAlloy`,
        params: {
          sa: FU
        }
      } : "0" !== tU ? {
        key: `${WN}colState_noGlowDust`,
        params: {
          gd: tU
        }
      } : {
        key: `${WN}colState_running`
      }
    }

    function GN(UU) {
      return UU.baf2ColP < 0 ? `${WN}colNext` : function(UU) {
        const uU = UU.baf2ColState;
        return UU.baf2ColP >= 0 && ("blocked" === uU || "noLasers" === uU || "noPower" === uU)
      }(UU) ? `${WN}colStalled` : null === PN(UU) ? `${WN}colMaking` : `${WN}colNovaIn`
    }

    function PN(UU) {
      if (UU.baf2ColP < 0 || UU.baf2ColWant <= 0) return null;
      const uU = UU.baf2ColFocusPerS * Math.min(1, UU.baf2ColDraw / UU.baf2ColWant);
      return uU > 0 ? Math.max(0, wF.NOVA_FOCUS - UU.baf2ColP) / uU : null
    }

    function hN(UU, uU) {
      const FU = [];
      for (let tU = 1; tU <= 3; tU++) {
        const aU = [UU[0], UU[1] - tU, UU[2]];
        if (!uU(aU)) return FU;
        FU.push(aU)
      }
      return []
    }

    function EN(UU, uU) {
      const FU = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let tU = 0; tU < 4; tU++) {
        const aU = tU,
          gU = nt(UU.focus, aU, wF.LASER_D);
        if (UU.lasers[tU] || !UU.open[tU] || !uU(gU)) continue;
        const pU = [];
        for (let FU = 1; FU < wF.LASER_D; FU++) {
          const tU = nt(UU.focus, aU, FU);
          uU(tU) || pU.push(tU)
        }
        FU.supports.push(...hN(gU, uU)), 0 === pU.length ? FU.free.push(gU) : (FU.blocked.push(gU), FU.gaps.push(...pU))
      }
      return FU
    }
    const yN = wF.LASER_D - .25,
      cN = 4,
      zN = 2,
      JN = 16;
    const SN = {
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
        blendMode: Wn.g.Standard,
        soft: !0
      },
      ZN = {
        green: SN,
        pink: {
          ...SN,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function jN(UU, uU) {
      const FU = {
        ...uU.params
      };
      for (const [aU, gU] of Object.entries(null !== (tU = uU.keys) && void 0 !== tU ? tU : {})) {
        var tU;
        FU[aU] = UU(gU)
      }
      return FU
    }
    const QN = "buildAFactory2Game:",
      rN = 2 * wF.LASER_D + 1,
      IN = wF.LASER_D;

    function kN(UU) {
      return UU(`${QN}colFocusTip`, {
        need: LN(wF.NOVA_FOCUS)
      })
    }

    function BN(UU, uU) {
      return UU(uU.key, jN(UU, uU))
    }

    function MN(UU) {
      const uU = UU.getStatus();
      return {
        status: uU,
        entry: uU ? UU.entryAtRoot(uU.baf2ColAt) : void 0
      }
    }

    function XN(UU, uU) {
      return {
        left: 100 * (IN + UU) / rN + "%",
        top: 100 * (IN + uU) / rN + "%"
      }
    }

    function RN(UU) {
      let {
        status: uU,
        entry: FU
      } = UU;
      const tU = du(uU.baf2ColLasers),
        aU = du(uU.baf2ColSpots),
        gU = du(uU.baf2ColLive),
        pU = !0 === (null === FU || void 0 === FU ? void 0 : FU.on),
        nU = wF.LASER_D,
        NU = [];
      for (let KU = 0; KU < 4; KU++) {
        const [UU, , uU] = pt[KU];
        if (gU[KU]) {
          const FU = 100 * (nU - 1) / rN,
            tU = UU + uU > 0 ? 100 * (IN + 1) / rN : 100 * (IN - (nU - 1)) / rN,
            aU = 100 * (IN + .35) / rN,
            gU = 30 / rN,
            dU = 0 !== UU ? {
              left: `${tU}%`,
              width: `${FU}%`,
              top: `${aU}%`,
              height: `${gU}%`
            } : {
              top: `${tU}%`,
              height: `${FU}%`,
              left: `${aU}%`,
              width: `${gU}%`
            };
          NU.push((0, pg.jsx)("i", {
            className: Na()("Baf2ColDiagramBeam", {
              Off: !pU
            }),
            style: dU
          }, `beam${KU}`))
        }
        const FU = tU[KU] ? "Baf2ColDiagramLaser" : aU[KU] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        NU.push((0, pg.jsx)("i", {
          className: FU,
          style: XN(UU * nU, uU * nU)
        }, `spot${KU}`))
      }
      for (let KU = 0; KU < 4; KU++) {
        if (tU[KU] || !aU[KU]) continue;
        const [UU, , FU] = pt[KU];
        for (const tU of bN(null !== (dU = uU.baf2ColGaps) && void 0 !== dU ? dU : 0, KU)) {
          var dU;
          NU.push((0, pg.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: XN(UU * tU, FU * tU)
          }, `gap${KU},${tU}`))
        }
      }
      for (const [KU, , xU] of null !== (AU = null === FU || void 0 === FU ? void 0 : FU.blockers) && void 0 !== AU ? AU : []) {
        var AU, oU, WU;
        const UU = KU - (null !== (oU = null === FU || void 0 === FU ? void 0 : FU.focus[0]) && void 0 !== oU ? oU : 0),
          uU = xU - (null !== (WU = null === FU || void 0 === FU ? void 0 : FU.focus[2]) && void 0 !== WU ? WU : 0);
        NU.push((0, pg.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: XN(UU, uU)
        }, `block${UU},${uU}`))
      }
      return (0, pg.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [NU, (0, pg.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function fN(UU) {
      let {
        status: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)(), tU = du(uU.baf2ColLive).filter(Boolean).length;
      return (0, pg.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, pg.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: kN(FU),
          children: FU(`${QN}colLadder`)
        }), (0, pg.jsx)("ul", {
          children: [1, 2, 3, 4].map((UU => (0, pg.jsx)("li", {
            className: Na()({
              On: UU === tU
            }),
            children: FU(`${QN}colLadderChip`, {
              lasers: String(UU),
              time: xN(UU)
            })
          }, UU)))
        })]
      })
    }

    function lN(UU) {
      let {
        item: uU,
        ld: FU,
        need: tU,
        cap: aU
      } = UU;
      const {
        t: gU
      } = (0, Wa.C)(), pU = Math.min(FU, tU);
      return (0, pg.jsxs)("li", {
        className: Na()("Baf2ColTile", {
          Short: FU < tU
        }),
        children: [(0, pg.jsx)(ON, {
          item: uU
        }), (0, pg.jsx)("b", {
          className: "Baf2ColTileValue",
          children: gU(`${QN}colOutOf`, {
            amount: String(pU),
            cap: String(tU)
          })
        }), (0, pg.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, pg.jsx)("i", {
            style: {
              width: 100 * pU / tU + "%"
            }
          })
        }), FU > tU && (0, pg.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: gU(`${QN}colIntakeHeld`, {
            amount: String(FU),
            cap: String(aU)
          })
        })]
      })
    }

    function ON(UU) {
      let {
        item: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)();
      return (0, pg.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, pg.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, pg.jsx)(xa.e, {
            itemName: uU,
            amount: 0
          })
        }), (0, pg.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Ma.g)(FU, uU)
        })]
      })
    }

    function TN(UU) {
      switch (UU.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function HN(UU) {
      var uU, FU, aU;
      let {
        store: gU,
        close: pU
      } = UU;
      const {
        t: nU
      } = (0, Wa.C)(), NU = ep(), {
        status: dU,
        entry: AU
      } = function(UU) {
        const [uU, FU] = (0, tU.useState)((() => MN(UU)));
        return (0, tU.useEffect)((() => (FU(MN(UU)), UU.subscribe((() => {
          FU(MN(UU))
        })))), [UU]), uU
      }(gU), [oU, WU] = (0, tU.useState)(null), KU = null === dU || void 0 === dU ? void 0 : dU.baf2ColHold;
      (0, tU.useEffect)((() => {
        WU(null)
      }), [KU]);
      const xU = (0, tU.useRef)({
          p: -1,
          n: 0
        }),
        LU = null !== (uU = null === dU || void 0 === dU ? void 0 : dU.baf2ColP) && void 0 !== uU ? uU : -1;
      LU < xU.current.p && xU.current.n++, xU.current.p = LU;
      const eU = (0, tU.useRef)(null),
        [bU] = (0, tU.useState)((() => {
          return (UU = gU.heldAtOpen()) === DF || UU === Ut ? {
            key: `${WN}colBeltItIn`,
            item: UU
          } : null;
          var UU
        }));
      if (!dU) return null;
      const qU = dU.baf2ColMember,
        CU = dU.baf2ColP >= 0,
        vU = function(UU, uU) {
          if (UU.baf2ColP >= 0 && UU.baf2ColDraw > 0) {
            const uU = UU.baf2ColWant > 0 ? Math.min(1, UU.baf2ColDraw / UU.baf2ColWant) : 0;
            return {
              focus: UU.baf2ColFocusPerS * uU,
              draw: UU.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === UU.baf2ColState && uU && uU.draw > 0 ? {
            ...uU,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(dU, eU.current);
      eU.current = vU.draw > 0 ? vU : null;
      const iU = "slowed" === dU.baf2ColState || "noPower" === dU.baf2ColState,
        sU = PN(dU),
        GU = null !== oU && void 0 !== oU ? oU : dU.baf2ColHold,
        PU = function(UU) {
          var uU, FU;
          return "idle" === UU.baf2ColRxState ? null : null !== (uU = null === (FU = vN(UU)) || void 0 === FU ? void 0 : FU.fix) && void 0 !== uU ? uU : null
        }(dU),
        hU = null === PU && null === bU ? function(UU) {
          var uU;
          const FU = UU.baf2ColSentTo;
          if (!FU) return null;
          const tU = null !== (uU = UU.baf2ColSentHeld) && void 0 !== uU ? uU : null;
          return {
            key: null === tU ? `${WN}colNovaSentToMachine` : `${WN}colNovaSentTo`,
            target: FU,
            ld: tU
          }
        }(dU) : null,
        EU = CU ? nU(`${QN}colFocusOf`, {
          focus: LN(dU.baf2ColP),
          need: LN(wF.NOVA_FOCUS)
        }) : null;
      return (0, pg.jsx)(tp.c, {
        close: pU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, pg.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, pg.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, pg.jsx)(xa.e, {
                  itemName: YF,
                  amount: 0
                })
              }), (0, pg.jsxs)("div", {
                children: [(0, pg.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Ma.g)(nU, YF)
                }), (0, pg.jsx)("p", {
                  children: BN(nU, iN(dU))
                })]
              })]
            }), (0, pg.jsx)(ap.n, {
              onClick: pU
            })]
          }), (0, pg.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, pg.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, pg.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, pg.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: nU(GN(dU), {
                    time: null === sU ? "" : ag(nU, sU)
                  })
                }), (0, pg.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, pg.jsx)("i", {
                    style: {
                      width: (CU ? 100 * dU.baf2ColP / wF.NOVA_FOCUS : 0) + "%"
                    }
                  }, xU.current.n)
                }), (0, pg.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, pg.jsxs)("span", {
                    title: kN(nU),
                    children: [(0, pg.jsx)("b", {
                      children: LN(vU.focus)
                    }), " ", nU(`${QN}colFocusPerS`)]
                  }), (0, pg.jsxs)("span", {
                    className: Na()("Baf2ColDraw", {
                      Short: iU
                    }),
                    children: [(0, pg.jsx)(Ka.c, {
                      name: "bolt"
                    }), iU ? nU(`${QN}colDrawOf`, {
                      draw: LN(dU.baf2ColDraw),
                      want: LN(dU.baf2ColWant)
                    }) : nU(`${QN}colPowerPerS`, {
                      rate: LN(vU.draw)
                    })]
                  }), null !== EU && (0, pg.jsx)("span", {
                    className: "Soft",
                    children: EU
                  })]
                })]
              }), (0, pg.jsx)("p", {
                className: Na()("Baf2ColState", TN(dU)),
                children: BN(nU, sN(dU))
              }), null !== PU && (0, pg.jsx)("p", {
                className: "Baf2ColStateFix",
                children: nU(PU)
              }), null === PU && null !== bU && (0, pg.jsx)("p", {
                className: "Baf2ColStateFix",
                children: nU(bU.key, {
                  item: (0, Ma.g)(nU, bU.item)
                })
              }), hU && (0, pg.jsx)("p", {
                className: "Baf2ColStateFix",
                children: nU(hU.key, {
                  target: (0, Ma.g)(nU, hU.target),
                  amount: String(null !== (FU = hU.ld) && void 0 !== FU ? FU : 0)
                })
              }), (0, pg.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, pg.jsx)(lN, {
                  item: DF,
                  ld: dU.baf2ColSa,
                  need: wF.NOVA_SA,
                  cap: wF.SA_CAP
                }), (0, pg.jsx)(lN, {
                  item: Ut,
                  ld: dU.baf2ColGd,
                  need: wF.NOVA_GD,
                  cap: wF.GD_CAP
                }), (0, pg.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, pg.jsx)(ON, {
                    item: "Nova Matter"
                  }), (0, pg.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: nU(`${QN}colNovaHeld`, {
                      amount: String(dU.baf2ColOut),
                      cap: String(wF.OUT_CAP)
                    })
                  }), qU && (0, pg.jsx)(ap.r, {
                    className: "Baf2ColTake",
                    disabled: 0 === dU.baf2ColOut,
                    onClick: () => {
                      NU.send(ou, {
                        baf2ColAt: dU.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: nU(`${QN}colTake`)
                  })]
                })]
              }), qU && (0, pg.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": GU,
                className: Na()("Baf2ColHold", {
                  On: GU
                }),
                onClick: UU => {
                  UU.detail > 0 && UU.currentTarget.blur(), WU(!GU), NU.send(ou, {
                    baf2ColAt: dU.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !GU
                  })
                },
                children: [(0, pg.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, pg.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, pg.jsx)("b", {
                    children: nU(`${QN}colHold`)
                  }), (0, pg.jsx)("span", {
                    children: nU(`${QN}colHoldNote`)
                  })]
                })]
              })]
            }), (0, pg.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, pg.jsx)(RN, {
                status: dU,
                entry: AU
              }), (0, pg.jsx)("ul", {
                className: "Baf2ColSlots",
                children: CN(dU.baf2ColLasers, dU.baf2ColSpots, dU.baf2ColLive, vU.beamsOn, null !== (aU = dU.baf2ColGaps) && void 0 !== aU ? aU : 0).map((UU => (0, pg.jsxs)("li", {
                  className: UU.tone,
                  children: [(0, pg.jsx)("b", {
                    children: BN(nU, UU.title)
                  }), null !== UU.hint && (0, pg.jsx)("span", {
                    children: BN(nU, UU.hint)
                  })]
                }, UU.dir)))
              }), (0, pg.jsx)(fN, {
                status: dU
              })]
            })]
          })]
        })
      })
    }
    const mN = "buildAFactory2Game:",
      wN = 36e5,
      YN = 864e5;

    function VN(UU, uU, FU) {
      return Math.max(0, Math.ceil((UU + uU - Math.max(FU, UU)) / 1e3))
    }

    function DN(UU) {
      return UU.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function Ud(UU) {
      return "Homestead" === UU
    }

    function ud(UU) {
      return function(UU) {
        let uU = 0;
        for (const FU of UU) {
          const UU = /^Island ([1-9]\d{0,5})$/.exec(FU);
          UU && (uU = Math.max(uU, Number(UU[1])))
        }
        return `Island ${uU+1}`
      }(UU.map((UU => UU.baf2IslandName)))
    }

    function Fd(UU, uU) {
      return function(UU) {
        return `${mN}islandsBlocked${UU[0].toUpperCase()}${UU.slice(1)}`
      }("degraded" === UU && 0 === uU ? "stuck" : UU)
    }

    function td(UU) {
      return UU.filter((UU => {
        var uU;
        return !UU.baf2IslandActive && void 0 === UU.baf2IslandUnreadable && void 0 === (null === (uU = UU.baf2IslandCoop) || void 0 === uU ? void 0 : uU.baf2CoopState)
      })).length
    }

    function gd(UU) {
      return "coopMoving" === UU || "coopUnreachable" === UU
    }

    function pd(UU, uU) {
      const FU = uU > 0;
      return {
        change: null === UU && !FU,
        switch: (null === UU || "degraded" === UU || gd(UU)) && !FU,
        rename: "loading" !== UU && "degraded" !== UU && "stuck" !== UU
      }
    }

    function nd(UU, uU) {
      return void 0 === UU || "corrupt" === UU && uU
    }
    const Nd = va.d + 15e3;

    function dd(UU, uU, FU) {
      if (null !== UU && void 0 !== UU && UU.untilGone) {
        var tU;
        return !("dismiss" === UU.untilGone && void 0 === (null === (tU = uU.baf2IslandCoop) || void 0 === tU ? void 0 : tU.baf2CoopState)) && FU - UU.atMs < Nd
      }
      return void 0 !== UU && FU - UU.atMs < va.d && uU.baf2IslandName === UU.from
    }

    function Ad(UU) {
      return "core" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.core : "islands" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.backToCore : void 0
    }

    function od(UU) {
      return `\0${UU}\0`
    }

    function Wd(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tU = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const gU of Object.keys(FU)) tU[gU] = od(gU);
      let aU = Object.keys(tU).length > 0 ? UU(uU, tU) : UU(uU);
      for (const [gU, pU] of Object.entries(FU)) aU = aU.split(od(gU)).join(pU);
      return aU
    }

    function Kd(UU, uU) {
      return UU ? uU ? "enabled" : "disabled" : "hidden"
    }
    const xd = {
      removed: `${mN}islandsCoopRemoved`,
      deleted: `${mN}islandsCoopDeleted`,
      notReady: `${mN}islandsCoopNotReady`,
      gone: `${mN}islandsCoopGone`
    };

    function Ld(UU) {
      var uU;
      return "member" !== (null === (uU = UU.baf2IslandCoop) || void 0 === uU ? void 0 : uU.baf2CoopRole) && "newer" !== UU.baf2IslandUnreadable
    }

    function ed(UU, uU, FU, tU, aU, gU) {
      const pU = UU.baf2IslandActive,
        nU = UU.baf2IslandUnreadable,
        NU = UU.baf2IslandCoop,
        dU = function(UU, uU, FU) {
          return {
            switch: UU.switch && void 0 === uU,
            delete: UU.change && nd(uU, FU)
          }
        }(uU, nU, tU),
        AU = pU && void 0 !== NU && void 0 === NU.baf2CoopState && "coopUnreachable" === gU,
        oU = {
          switch: Kd((!pU || AU) && void 0 === nU, AU || dU.switch),
          switchLabel: AU ? "tryAgain" : "switch",
          rename: Kd(!0, uU.rename),
          delete: Kd(!pU, dU.delete),
          deleteWaits: !pU && nd(nU, tU),
          people: Kd(void 0 !== UU.baf2IslandInvitable || aU && pU && void 0 === nU && void 0 === NU, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        WU = !pU && dU.delete;
      if (void 0 === NU) return FU ? {
        ...oU,
        delete: Kd(!pU, !1),
        deleteWaits: !1,
        note: WU ? {
          key: `${mN}islandsCoopKeepOwn`
        } : null
      } : oU;
      const KU = NU.baf2CoopState,
        xU = NU.baf2CoopMembers.length > 1,
        LU = {
          ...oU,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== KU && "member" === NU.baf2CoopRole) return {
        ...LU,
        dismiss: Kd(!0, uU.rename),
        note: {
          key: xd[KU],
          names: {
            owner: NU.baf2CoopOwner
          }
        }
      };
      if (void 0 !== KU) {
        let UU = {
          key: `${mN}islandsCoopOwnLost`
        };
        return WU && xU ? UU = {
          key: `${mN}islandsCoopDeleteMembers`
        } : WU && FU && (UU = {
          key: `${mN}islandsCoopKeepOwn`
        }), {
          ...LU,
          delete: Kd(!pU, dU.delete && !xU && !FU),
          deleteWaits: oU.deleteWaits && !xU && !FU,
          note: UU
        }
      }
      if ("member" === NU.baf2CoopRole) return {
        ...oU,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Kd(!0, pU ? uU.switch : uU.rename)
      };
      const eU = NU.baf2CoopManageHere;
      let bU = null;
      var qU;
      eU || pU ? WU && xU ? bU = {
        key: `${mN}islandsCoopDeleteMembers`
      } : WU && FU && (bU = {
        key: `${mN}islandsCoopKeepOwn`
      }) : bU = {
        key: null !== (qU = NU.baf2CoopLeft) && void 0 !== qU && qU.length ? `${mN}islandsCoopManageThereClaim` : `${mN}islandsCoopManageThere`
      };
      return {
        ...oU,
        rename: Kd(!0, uU.rename && eU),
        delete: Kd(!pU, dU.delete && !xU && !FU),
        deleteWaits: oU.deleteWaits && !xU && !FU,
        people: "enabled",
        peopleLabel: "players",
        unshare: Kd(eU && pU && !xU, uU.change),
        remove: eU,
        note: bU
      }
    }

    function bd(UU) {
      var uU;
      const FU = UU.baf2IslandCoop;
      if ("owner" !== (null === FU || void 0 === FU ? void 0 : FU.baf2CoopRole) || void 0 !== FU.baf2CoopState || null === (uU = FU.baf2CoopLeft) || void 0 === uU || !uU.length) return null;
      const tU = UU.baf2IslandActive && FU.baf2CoopManageHere;
      return {
        left: FU.baf2CoopLeft,
        claim: tU,
        goThere: !tU && FU.baf2CoopManageHere
      }
    }

    function qd(UU) {
      return UU.baf2CoopMembers.length >= UU.baf2CoopMax
    }

    function Cd(UU, uU, FU) {
      return void 0 !== UU && uU < UU.answer && FU - UU.atMs < va.d
    }
    const vd = "buildAFactory2Game:";

    function sd(UU, uU) {
      return {
        onKeyDown: FU => {
          FU.stopPropagation(), FU.nativeEvent.isComposing || 229 === FU.nativeEvent.keyCode || ("Enter" === FU.key ? (FU.preventDefault(), UU()) : "Escape" === FU.key && (FU.preventDefault(), uU()))
        }
      }
    }

    function Gd(UU) {
      return {
        onKeyDown: uU => {
          "Escape" !== uU.key || uU.nativeEvent.isComposing || (uU.preventDefault(), uU.stopPropagation(), UU())
        }
      }
    }

    function Pd(UU) {
      UU.currentTarget.select()
    }

    function hd(UU, uU) {
      (0, tU.useEffect)((() => {
        var FU;
        UU && (null === (FU = uU.current) || void 0 === FU || FU.scrollIntoView({
          block: "nearest"
        }))
      }), [UU, uU])
    }

    function Ed(UU) {
      const [uU, FU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        const uU = document.querySelector(".UiRequests"),
          tU = UU.current;
        if (!uU || !tU || "undefined" === typeof ResizeObserver) return;
        const aU = () => {
          const UU = uU.getBoundingClientRect(),
            aU = tU.getBoundingClientRect(),
            gU = tU.parentElement,
            pU = gU && parseFloat(getComputedStyle(gU).paddingTop) || 0,
            nU = function(UU, uU, FU, tU) {
              if (!UU || UU.height <= 0 || UU.right <= uU.left || UU.left >= uU.right) return null;
              const aU = Math.max(tU, UU.bottom + 8);
              return {
                marginTop: Math.round(aU - tU),
                maxHeight: Math.max(0, Math.floor(FU - aU - tU))
              }
            }(UU, aU, window.innerHeight, pU);
          FU((UU => (null === UU || void 0 === UU ? void 0 : UU.marginTop) === (null === nU || void 0 === nU ? void 0 : nU.marginTop) && (null === UU || void 0 === UU ? void 0 : UU.maxHeight) === (null === nU || void 0 === nU ? void 0 : nU.maxHeight) ? UU : nU))
        };
        aU();
        const gU = new ResizeObserver(aU);
        return gU.observe(uU), window.addEventListener("resize", aU), () => {
          gU.disconnect(), window.removeEventListener("resize", aU)
        }
      }), [UU]), uU
    }

    function yd() {
      (0, tU.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function cd(UU) {
      (0, tU.useEffect)((() => {
        var uU;
        null === (uU = UU.current) || void 0 === uU || uU.focus()
      }), [UU])
    }

    function zd(UU) {
      const [uU, FU] = (0, tU.useState)(Date.now);
      return (0, tU.useEffect)((() => {
        const uU = window.setInterval((() => {
          FU(Date.now())
        }), UU);
        return () => {
          window.clearInterval(uU)
        }
      }), [UU]), uU
    }

    function Jd(UU) {
      let {
        tier: uU,
        t: FU
      } = UU;
      const {
        kind: tU,
        short: aU
      } = eU(uU), gU = KU(uU, xU), pU = FU(`${vd}${gU.key}`, {
        ...gU.params,
        name: FU(`${vd}${bU(uU).nameKey}`)
      });
      return (0, pg.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, pg.jsx)("span", {
          className: Na()("Baf2IslandTierPip", {
            Stage: "tier" !== tU
          }),
          "aria-hidden": "true",
          children: aU
        }), pU]
      })
    }

    function Sd(UU) {
      let {
        note: uU,
        className: FU,
        t: tU
      } = UU;
      return (0, pg.jsx)("p", {
        className: Na()("Baf2IslandNote", FU),
        children: Wd(tU, uU.key, uU.names, uU.params)
      })
    }
    const Zd = "buildAFactory2Game:";

    function jd(UU) {
      let {
        message: uU,
        arrivedAtMs: FU,
        close: aU,
        leave: gU
      } = UU;
      const pU = ep(),
        {
          t: nU
        } = (0, Wa.C)(),
        NU = zd(1e3),
        dU = (0, tU.useRef)(null);
      yd(), (0, tU.useEffect)((() => {
        var UU;
        null === (UU = dU.current) || void 0 === UU || UU.focus()
      }), []);
      const AU = VN(FU, uU.baf2TransferInMs, NU),
        oU = FU + uU.baf2TransferInMs - 1e3,
        [WU, KU] = (0, tU.useState)(null);
      (0, tU.useEffect)((() => {
        const UU = window.setTimeout((() => {
          KU(oU)
        }), Math.max(0, oU - Date.now()));
        return () => {
          window.clearTimeout(UU)
        }
      }), [oU]);
      const xU = WU === oU || NU >= oU,
        LU = uU.baf2TransferIsland,
        eU = uU.baf2TransferOwner;
      return (0, pg.jsx)(tp.c, {
        close: aU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, pg.jsxs)("section", {
          ref: dU,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              children: [(0, pg.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === eU ? Wd(nU, `${Zd}islandsTransferOwn`, {
                  island: LU
                }) : Wd(nU, `${Zd}islandsTransfer`, {
                  island: LU,
                  owner: eU
                })
              }), (0, pg.jsx)("p", {
                children: xU ? nU(`${Zd}islandsTransferNow`) : nU(`${Zd}islandsTransferIn`, {
                  time: ag(nU, AU)
                })
              })]
            }), (0, pg.jsx)(ap.n, {
              ariaLabel: nU(`${Zd}islandsClose`),
              onClick: aU
            })]
          }), !xU && (0, pg.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, pg.jsx)("p", {
              className: "Baf2TransferNote",
              children: nU(`${Zd}islandsTransferNote`)
            }), (0, pg.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, pg.jsx)(ap.f, {
                onClick: () => {
                  pU.send(Fu, {
                    baf2CoopAction: "stay"
                  }), gU()
                },
                children: nU(`${Zd}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Qd = FU(1789),
      rd = FU(1351),
      Id = FU.n(rd);
    const kd = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Bd = "buildAFactory2Game:",
      Md = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Xd(UU, uU, FU) {
      return void 0 === uU ? FU : "string" === typeof uU ? uU : Array.isArray(uU) ? uU.map((uU => "string" === typeof uU ? uU : "translationKey" in uU ? UU(uU.translationKey) : "")).join("") : UU(uU.translationKey)
    }

    function Rd(UU) {
      const uU = {};
      for (const [FU, tU] of Object.entries(null !== UU && void 0 !== UU ? UU : {})) uU[FU] = tU < 0 ? tg(tU) : tU.toLocaleString("en-US");
      return uU
    }

    function fd(UU, uU) {
      const FU = uU ? "touch" : "mouse";
      return {
        use: UU(`${Bd}lookUse_${FU}`),
        Use: UU(`${Bd}lookUseStart_${FU}`)
      }
    }
    const ld = (0, tU.memo)((function(UU) {
      let {
        item: uU
      } = UU;
      return (0, pg.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, pg.jsx)(xa.e, {
          itemName: uU,
          amount: 0
        })
      })
    }));

    function Od(UU) {
      let {
        label: uU,
        percent: FU,
        progress: tU
      } = UU;
      return (0, pg.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, pg.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${uU}: ${tU}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": FU,
          children: (0, pg.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${FU}%`
            }
          })
        }), (0, pg.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: tU
        })]
      })
    }

    function Td(UU) {
      let {
        chips: uU
      } = UU;
      return (0, pg.jsx)("span", {
        className: "Baf2QuestChips",
        children: uU.map((UU => {
          let [uU, FU, tU] = UU;
          const aU = FU >= tU;
          return (0, pg.jsxs)("span", {
            className: Na()("Baf2QuestChip", {
              Met: aU
            }),
            children: [(0, pg.jsx)(ld, {
              item: uU
            }), (0, pg.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: aU ? `\u2713${tU}` : `${FU}/${tU}`
            })]
          }, uU)
        }))
      })
    }

    function Hd(UU, uU) {
      const {
        key: FU,
        params: tU
      } = KU(uU, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return UU(`${Bd}${FU}`, {
        ...tU,
        name: UU(`${Bd}${bU(uU).nameKey}`)
      })
    }

    function md(UU) {
      let {
        core: uU,
        t: FU
      } = UU;
      const [tU, aU] = uU, gU = aU > 0 ? Math.floor(100 * tU / aU) : 100;
      return (0, pg.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": FU(`${Bd}questCoreLabel`, {
          have: String(tU),
          need: String(aU)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": gU,
        children: [(0, pg.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: FU(`${Bd}questCore`, {
            percent: String(gU)
          })
        }), (0, pg.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, pg.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${gU}%`
            }
          })
        })]
      })
    }

    function wd(UU) {
      let {
        rows: uU,
        t: FU
      } = UU;
      const tU = uU.filter((UU => UU.done)).length;
      return (0, pg.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": FU(`${Bd}questStepsProgress`, {
          done: String(tU),
          total: String(uU.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": uU.length,
        "aria-valuenow": tU,
        children: uU.map((UU => (0, pg.jsx)("span", {
          className: Na()("Baf2QuestSegment", {
            Done: UU.done,
            Current: UU.current
          })
        }, UU.id)))
      })
    }
    const Yd = (0, tU.memo)(Dd, Vd);

    function Vd(UU, uU) {
      const FU = FU => UU.view.itemNames[FU] === uU.view.itemNames[FU];
      return UU.t === uU.t && UU.extra === uU.extra && (null === UU.row.item || FU(UU.row.item)) && UU.row.madeFor.every(FU) && UU.row.also.every(FU) && Id()(UU.row, uU.row)
    }

    function Dd(UU) {
      let {
        row: uU,
        view: FU,
        t: tU,
        extra: aU
      } = UU;
      const {
        isTouchScreen: gU
      } = (0, ga.m)(["isTouchScreen"]), pU = uU.item ? function(UU, uU, FU) {
        return 1 !== FU && kd.has(UU) ? oa(uU) : null
      }(uU.key, uU.item, uU.total) : null, nU = pU ? tU(pU) : uU.item ? Xd(tU, FU.itemNames[uU.item], uU.item) : "", NU = uU.also.map((UU => Xd(tU, FU.itemNames[UU], UU))), dU = NU.join(", "), AU = function(UU, uU) {
        var FU;
        return uU.length < 2 ? null !== (FU = uU[0]) && void 0 !== FU ? FU : "" : UU(`${Bd}listAnd`, {
          rest: uU.slice(0, -1).join(UU(`${Bd}listComma`)),
          last: uU[uU.length - 1]
        })
      }(tU, [nU, ...NU]), oU = tU(`${Bd}${uU.key}`, {
        ...fd(tU, gU),
        ...Rd(uU.params),
        item: nU,
        also: dU,
        itemList: AU,
        total: String(uU.total)
      }), [WU, ...KU] = oU.split("\n"), xU = uU.total > 1 && !uU.done && !uU.away;
      return (0, pg.jsxs)("li", {
        className: Na()("Baf2QuestStep", {
          Done: uU.done,
          Current: uU.current,
          JustFinished: uU.justFinished,
          Away: uU.away
        }),
        children: [!uU.done && null !== uU.item && (0, pg.jsx)(ld, {
          item: uU.item
        }), (uU.done || null === uU.item) && (0, pg.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: uU.done ? "\u2713" : "\u25cb"
        }), (0, pg.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, pg.jsx)("strong", {
            children: WU
          }), KU.length > 0 && (0, pg.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: KU.join(" ")
          }), !uU.done && uU.madeFor.length > 0 && (0, pg.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: tU("buildAFactory2Game:questRowFor", {
              items: uU.madeFor.map((UU => Xd(tU, FU.itemNames[UU], UU))).join(" \u2192 ")
            })
          }), xU && (0, pg.jsx)(Od, {
            label: WU,
            percent: Math.round(100 * uU.amount / uU.total),
            progress: `${uU.amount.toLocaleString("en-US")}/${uU.total.toLocaleString("en-US")}`
          }), !uU.done && !uU.away && uU.chips && uU.chips.length > 0 && (0, pg.jsx)(Td, {
            chips: uU.chips
          }), aU]
        })]
      })
    }
    const UA = "buildAFactory2Game:",
      uA = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      FA = {
        on: `${UA}tutorialButtonOn`,
        hud: `${UA}tutorialButtonHud`,
        off: `${UA}tutorialButtonOff`
      },
      tA = {
        on: `${UA}tutorialPickedOn`,
        hud: `${UA}tutorialPickedHud`,
        off: `${UA}tutorialPickedOff`
      };
    class aA {
      constructor(UU, uU, FU) {
        this.requests = UU, this.quests = uU, this.toasts = FU
      }
      next() {
        const UU = function(UU) {
            return cU[(cU.indexOf(UU) + 1) % cU.length]
          }(this.quests.get().tutorial),
          uU = this.quests.setTutorial(UU);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: UU,
          baf2TutorialSeq: uU
        }), this.toasts.show({
          baf2ToastText: [(0, RU.je)({
            translationKey: tA[UU]
          }, RU.I.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function gA(UU, uU) {
      let [FU, tU] = uU;
      return UU(`${Bd}${FU}`, Rd(tU))
    }

    function pA(UU) {
      let [uU, FU] = UU;
      return uU + JSON.stringify(FU)
    }

    function nA(UU) {
      let {
        goal: uU,
        t: FU
      } = UU;
      return uU ? (0, pg.jsx)("span", {
        className: "Baf2BookGoal",
        children: FU(`${Bd}${uU}`)
      }) : null
    }

    function NA(UU) {
      let {
        view: uU,
        t: FU
      } = UU;
      if (!uU.name) return null;
      const tU = ca(uU.rows);
      return (0, pg.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, pg.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: FU(`${Bd}currentQuest`)
        }), (0, pg.jsx)("strong", {
          className: "Baf2BookTitle",
          children: gA(FU, uU.name)
        }), (0, pg.jsx)(nA, {
          goal: uU.goal,
          t: FU
        }), tU.length > 1 && (0, pg.jsx)(wd, {
          rows: tU,
          t: FU
        }), (0, pg.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: uU.rows.map((UU => (0, pg.jsx)(Yd, {
            row: UU,
            view: uU,
            t: FU
          }, UU.id)))
        }), uU.reward && (0, pg.jsxs)("span", {
          className: "Baf2BookReward",
          children: [FU(`${Bd}questReward`), (0, pg.jsx)(ld, {
            item: uU.reward
          }), Xd(FU, uU.itemNames[uU.reward], uU.reward)]
        })]
      })
    }

    function dA(UU) {
      let {
        quest: uU,
        upcoming: FU,
        t: tU
      } = UU;
      return (0, pg.jsxs)("li", {
        className: Na()("Baf2BookQuest", {
          Done: uU[3],
          Upcoming: FU
        }),
        children: [(0, pg.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: uU[3] ? "\u2713" : "\u25cb"
        }), (0, pg.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, pg.jsx)("strong", {
            className: "Baf2BookTitle",
            children: gA(tU, uU)
          }), (0, pg.jsx)(nA, {
            goal: uU[2],
            t: tU
          })]
        })]
      })
    }

    function AA(UU) {
      let {
        done: uU,
        total: FU,
        t: tU
      } = UU;
      const aU = FU > 0 ? Math.round(100 * uU / FU) : 0,
        gU = tU(`${Bd}questBookChapterProgress`, {
          done: String(uU),
          total: String(FU)
        });
      return (0, pg.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, pg.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": gU,
          "aria-valuemin": 0,
          "aria-valuemax": FU,
          "aria-valuenow": uU,
          children: (0, pg.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${aU}%`
            }
          })
        }), (0, pg.jsx)("span", {
          className: "Baf2BookProgressText",
          children: gU
        })]
      })
    }

    function oA(UU) {
      let {
        view: uU,
        tier: FU,
        quests: tU,
        t: aU
      } = UU;
      const gU = FU === uU.tier,
        pU = (null !== tU && void 0 !== tU ? tU : []).filter((UU => !UU[4])),
        nU = (null !== tU && void 0 !== tU ? tU : []).filter((UU => UU[4])),
        NU = pU.filter((UU => UU[3])).length,
        dU = gU && uU.name ? pA(uU.name) : null,
        AU = pU.findIndex((UU => !UU[3] && pA(UU) === dU));
      return (0, pg.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, pg.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, pg.jsx)("h3", {
            children: Hd(aU, FU)
          }), pU.length > 0 && (0, pg.jsx)(AA, {
            done: NU,
            total: pU.length,
            t: aU
          }), gU && uU.core && (0, pg.jsx)(md, {
            core: uU.core,
            t: aU
          })]
        }), (0, pg.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === tU && gU && (0, pg.jsx)(NA, {
            view: uU,
            t: aU
          }), pU.map(((UU, FU) => FU === AU ? (0, pg.jsx)(NA, {
            view: uU,
            t: aU
          }, pA(UU)) : (0, pg.jsx)(dA, {
            quest: UU,
            upcoming: !UU[3],
            t: aU
          }, pA(UU))))]
        }), gU && uU.side && (0, pg.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, pg.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: aU(`${Bd}questSide`)
          }), (0, pg.jsx)("strong", {
            className: "Baf2BookTitle",
            children: gA(aU, uU.side.name)
          }), (0, pg.jsx)(nA, {
            goal: uU.side.goal,
            t: aU
          }), (0, pg.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, pg.jsx)(Yd, {
              row: uU.side.row,
              view: uU,
              t: aU
            })
          })]
        }), nU.length > 0 && (0, pg.jsxs)(pg.Fragment, {
          children: [(0, pg.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: aU(`${Bd}questBookSidesDone`)
          }), (0, pg.jsx)("ol", {
            className: "Baf2BookQuests",
            children: nU.map((UU => (0, pg.jsx)(dA, {
              quest: UU,
              upcoming: !1,
              t: aU
            }, pA(UU))))
          })]
        })]
      })
    }

    function WA(UU) {
      var uU, FU, gU;
      let {
        store: pU,
        tutorial: nU,
        close: NU
      } = UU;
      const {
        t: dU
      } = (0, Wa.C)(), oU = (0, Qd.h)(ia, pU.get()), WU = null !== (uU = oU.tier) && void 0 !== uU ? uU : 1, [KU, xU] = (0, tU.useState)(null), bU = (null === KU || void 0 === KU ? void 0 : KU.at) === WU ? KU.tier : WU, qU = (0, tU.useRef)(null), CU = null !== oU.chapters;
      (0, tU.useEffect)((() => {
        var UU;
        qU.current && (qU.current.scrollTop = 0);
        const uU = null === (UU = qU.current) || void 0 === UU ? void 0 : UU.querySelector(".Baf2BookQuest.Current");
        if (qU.current && uU) {
          const UU = uU.getBoundingClientRect().bottom - qU.current.getBoundingClientRect().bottom;
          UU > 0 && (qU.current.scrollTop += Math.min(UU, uU.getBoundingClientRect().top - qU.current.getBoundingClientRect().top))
        }
      }), [bU, CU]);
      const vU = null === (FU = oU.chapters) || void 0 === FU ? void 0 : FU.find((UU => {
        let [uU] = UU;
        return uU === bU
      }));
      return (0, pg.jsx)(tp.c, {
        close: NU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, pg.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Md,
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: dU(`${Bd}questBookTitle`)
            }), (0, pg.jsx)(ap.r, {
              className: "Baf2BookTutorialButton",
              disabled: !oU.tutorialKnown,
              ariaLabel: dU(FA[oU.tutorial]),
              title: dU(FA[oU.tutorial]),
              onClick: () => {
                nU.next()
              },
              children: (0, pg.jsx)(Ka.c, {
                name: uA[oU.tutorial]
              })
            }), (0, pg.jsx)(ap.n, {
              onClick: NU
            })]
          }), (0, pg.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": dU(`${Bd}questBookChapters`),
            "data-pad-initial-area": !0,
            children: aU.slice(0, AU()).map(((UU, uU) => {
              const FU = uU + 1,
                {
                  kind: tU,
                  short: aU
                } = eU(FU),
                gU = LU(FU, WU),
                pU = gU ? dU(`${Bd}coreAtomicHidden`) : Hd(dU, FU);
              return (0, pg.jsx)("li", {
                children: (0, pg.jsx)("button", {
                  type: "button",
                  className: Na()({
                    Stage: "tier" !== tU,
                    Atomic: "atomic" === tU,
                    Current: FU === WU,
                    Selected: FU === bU
                  }),
                  disabled: FU > WU,
                  "aria-pressed": FU === bU,
                  "aria-label": pU,
                  title: gU ? void 0 : pU,
                  onClick: () => {
                    xU({
                      tier: FU,
                      at: WU
                    })
                  },
                  children: gU ? "?" : aU
                })
              }, UU.nameKey)
            }))
          }), (0, pg.jsxs)("div", {
            ref: qU,
            className: "Baf2BookBody",
            children: [Ea(oU) && bU === WU && (0, pg.jsx)("p", {
              className: "Baf2BookEmpty",
              children: dU(`${Bd}questBookAllDone`)
            }), (0, pg.jsx)(oA, {
              view: oU,
              tier: bU,
              quests: null !== (gU = null === vU || void 0 === vU ? void 0 : vU[1]) && void 0 !== gU ? gU : null,
              t: dU
            })]
          })]
        })
      })
    }
    const KA = "buildAFactory2Game:";

    function xA(UU) {
      let {
        tiers: uU,
        from: FU,
        tier: tU,
        shown: aU,
        hK: gU
      } = UU;
      const {
        t: pU
      } = (0, Wa.C)(), nU = uU.map(((UU, uU) => {
        const nU = FU + uU,
          {
            kind: NU,
            short: dU
          } = eU(nU),
          AU = LU(nU, tU);
        return (0, pg.jsx)("li", {
          children: (0, pg.jsx)("button", {
            type: "button",
            className: Na()({
              Stage: "tier" !== NU,
              Silhouette: AU,
              Reached: nU <= tU,
              Current: nU === tU,
              Next: nU === tU + 1,
              Selected: nU === aU
            }),
            disabled: AU,
            "aria-pressed": nU === aU,
            "aria-label": AU ? pU(`${KA}coreAtomicHidden`) : void 0,
            title: AU ? void 0 : pU(`${KA}${UU.nameKey}`),
            onClick: () => {
              gU(nU)
            },
            children: AU ? "?" : dU
          })
        }, UU.nameKey)
      }));
      return (0, pg.jsx)(pg.Fragment, {
        children: nU
      })
    }

    function LA(UU) {
      let {
        id: uU,
        label: FU,
        tiers: tU,
        from: aU,
        ...gU
      } = UU;
      return (0, pg.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, pg.jsx)("span", {
          id: uU,
          className: "Baf2CoreLadderLabel",
          children: FU
        }), (0, pg.jsx)("ol", {
          "aria-labelledby": uU,
          children: (0, pg.jsx)(xA, {
            ...gU,
            tiers: tU,
            from: aU
          })
        })]
      })
    }

    function eA(UU) {
      const {
        t: uU
      } = (0, Wa.C)(), FU = aU.findIndex((UU => void 0 !== UU.stage)), tU = aU.findIndex((UU => void 0 !== UU.reactorTier)), gU = FU < 0 ? aU : aU.slice(0, FU), pU = FU < 0 ? [] : aU.slice(FU, tU < 0 ? void 0 : tU), NU = tU < 0 || !nU() ? [] : aU.slice(tU);
      return (0, pg.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, pg.jsx)(LA, {
          ...UU,
          id: "baf2CoreTiersLabel",
          label: uU(`${KA}coreTiersLabel`),
          tiers: gU,
          from: 1
        }), pU.length > 0 && (0, pg.jsx)(LA, {
          ...UU,
          id: "baf2CoreStagesLabel",
          label: uU(`${KA}coreStagesLabel`),
          tiers: pU,
          from: FU + 1
        }), NU.length > 0 && (0, pg.jsx)(LA, {
          ...UU,
          id: "baf2CoreAtomicLabel",
          label: uU(`${KA}coreAtomicLabel`),
          tiers: NU,
          from: tU + 1
        })]
      })
    }
    const bA = "buildAFactory2Game:";

    function qA(UU) {
      let {
        item: uU,
        itemNames: FU,
        children: tU
      } = UU;
      return (0, pg.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, pg.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, pg.jsx)(xa.e, {
            itemName: uU,
            amount: 0
          })
        }), (0, pg.jsx)(La.c, {
          text: FU[uU]
        }), tU]
      })
    }

    function CA(UU) {
      const uU = new Map;
      for (const {
          block: tU
        }
        of UU.newDeposits) {
        var FU;
        uU.set(tU, (null !== (FU = uU.get(tU)) && void 0 !== FU ? FU : 0) + 1)
      }
      return [...uU]
    }

    function vA(UU) {
      let {
        value: uU,
        label: FU,
        more: tU
      } = UU;
      return (0, pg.jsxs)("li", {
        children: [(0, pg.jsx)("strong", {
          children: uU
        }), (0, pg.jsx)("span", {
          children: FU
        }), tU > 0 && (0, pg.jsxs)("em", {
          children: ["+", tU]
        })]
      })
    }

    function iA(UU) {
      let {
        items: uU,
        itemNames: FU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)(), [gU, pU] = (0, tU.useState)(null), nU = null !== gU && uU.includes(gU) ? gU : null;
      return (0, pg.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, pg.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: aU(`${bA}coreRewardUnlocks`)
        }), (0, pg.jsx)("ul", {
          children: uU.map((UU => (0, pg.jsx)("li", {
            children: (0, pg.jsx)("button", {
              type: "button",
              className: Na()("Baf2PanelIcon", {
                Picked: UU === nU
              }),
              title: (0, Ma.g)(aU, UU),
              "aria-label": (0, Ma.g)(aU, UU),
              "aria-pressed": UU === nU,
              onClick: () => {
                pU(UU === nU ? null : UU)
              },
              children: (0, pg.jsx)(xa.e, {
                itemName: UU,
                amount: 0
              })
            })
          }, UU)))
        }), (0, pg.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== nU && (0, pg.jsxs)(pg.Fragment, {
            children: [(0, pg.jsx)(La.c, {
              text: FU[nU]
            }), " \xb7 ", (0, pg.jsx)(La.c, {
              text: FU[EU(nU)]
            })]
          }), null === nU && aU(`${bA}coreRecipeTap`)]
        })]
      })
    }

    function sA(UU) {
      var uU, FU;
      let {
        def: tU,
        tier: aU,
        itemNames: gU
      } = UU;
      const {
        t: pU
      } = (0, Wa.C)(), nU = aU > 1 ? bU(aU - 1) : void 0, NU = Math.round(2 * tU.islandRadius), dU = nU ? Math.round(2 * nU.islandRadius) : NU, AU = aU >= 3 ? Wt(aU) : null;
      return (0, pg.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, pg.jsxs)("ul", {
          className: Na()("Baf2CoreStats", {
            Four: null !== AU
          }),
          children: [(0, pg.jsx)(vA, {
            value: `${NU}\xd7${NU}`,
            label: pU(`${bA}coreStatIsland`),
            more: NU - dU
          }), (0, pg.jsx)(vA, {
            value: String(tU.machineAllowance),
            label: pU(`${bA}coreStatMachines`),
            more: tU.machineAllowance - (null !== (uU = null === nU || void 0 === nU ? void 0 : nU.machineAllowance) && void 0 !== uU ? uU : tU.machineAllowance)
          }), (0, pg.jsx)(vA, {
            value: String(tU.beltAllowance),
            label: pU(`${bA}coreStatBelts`),
            more: tU.beltAllowance - (null !== (FU = null === nU || void 0 === nU ? void 0 : nU.beltAllowance) && void 0 !== FU ? FU : tU.beltAllowance)
          }), null !== AU && (0, pg.jsx)(vA, {
            value: String(AU),
            label: pU(`${bA}coreStatStorage`),
            more: AU - (nU ? Wt(aU - 1) : AU)
          })]
        }), tU.reward && (0, pg.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, pg.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: pU(`${bA}coreRewardItem`)
          }), (0, pg.jsx)(qA, {
            item: tU.reward,
            itemNames: gU
          })]
        }), tU.newDeposits.length > 0 && (0, pg.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, pg.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: pU(tU.newDeposits.length > 1 ? `${bA}coreRewardDeposits` : `${bA}coreRewardDeposit`)
          }), CA(tU).map((UU => {
            let [uU, FU] = UU;
            return (0, pg.jsx)(qA, {
              item: uU,
              itemNames: gU,
              children: FU > 1 && ` \xd7${FU}`
            }, uU)
          }))]
        }), tU.unlocks.length > 0 && (0, pg.jsx)(iA, {
          items: tU.unlocks,
          itemNames: gU
        }), (0, pg.jsx)(GA, {
          tier: aU
        })]
      })
    }

    function GA(UU) {
      let {
        tier: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)(), tU = ua[uU];
      if (!tU) return null;
      const aU = Ua(uU, 0, 0).barrierMax !== Ua(uU - 1, 0, 0).barrierMax;
      return (0, pg.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, pg.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, pg.jsx)(xa.e, {
            itemName: aU ? Ht.Chestplate : Tt,
            amount: 0
          })
        }), FU(`${bA}gearPerkLine`, {
          perk: FU(`${bA}${tU}`)
        })]
      })
    }

    function PA(UU, uU) {
      return null === UU ? uU : UU.value
    }

    function hA(UU, uU, FU, tU) {
      return null === UU || FU - UU.atMs >= tU ? null : Object.is(UU.value, uU) ? UU.armed ? null : UU : UU.armed ? UU : {
        ...UU,
        armed: !0
      }
    }

    function EA(UU, uU) {
      const FU = uU.filter((uU => {
        var FU;
        return !1 !== (null === (FU = UU.get(uU)) || void 0 === FU ? void 0 : FU.value)
      }));
      for (const [tU, aU] of UU) aU.value && !uU.includes(tU) && FU.push(tU);
      return FU
    }

    function yA(UU, uU) {
      const [FU, aU] = (0, tU.useState)((() => new Map)), gU = () => {
        aU((uU => function(UU, uU, FU, tU) {
          var aU;
          let gU = null;
          for (const [pU, nU] of UU) {
            const aU = hA(nU, uU(pU), FU, tU);
            aU !== nU && (gU ??= new Map(UU), null === aU ? gU.delete(pU) : gU.set(pU, aU))
          }
          return null !== (aU = gU) && void 0 !== aU ? aU : UU
        }(uU, UU, Date.now(), va.d)))
      };
      (0, tU.useEffect)((() => {
        gU()
      }), [uU]), (0, tU.useEffect)((() => {
        if (0 === FU.size) return;
        const UU = Math.min(...[...FU.values()].map((UU => UU.atMs))),
          uU = setTimeout(gU, Math.max(0, UU + va.d - Date.now()) + 1);
        return () => {
          clearTimeout(uU)
        }
      }), [FU, uU]);
      return [FU, (uU, FU) => {
        aU((tU => {
          const aU = new Map(tU);
          return aU.set(uU, function(UU, uU, FU) {
            return {
              value: UU,
              atMs: FU,
              armed: !Object.is(UU, uU)
            }
          }(FU, UU(uU), Date.now())), aU
        }))
      }]
    }
    const cA = "buildAFactory2Game:";

    function zA(UU) {
      let {
        message: uU,
        itemNames: FU
      } = UU;
      const aU = ep(),
        {
          t: gU
        } = (0, Wa.C)(),
        [pU, nU] = (0, tU.useState)(!1),
        [NU, dU] = function(UU) {
          const [uU, FU] = yA((uU => UU.includes(uU)), UU);
          return [EA(uU, UU), FU]
        }(uU.baf2CoreBankPaused),
        AU = new Set(NU),
        oU = [...uU.baf2CoreBanked];
      for (const tU of AU) oU.some((UU => {
        let [uU] = UU;
        return uU === tU
      })) || oU.push([tU, 0]);
      return 0 === oU.length ? null : (0, pg.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, pg.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": pU,
          onClick: () => {
            nU(!pU)
          },
          children: [(0, pg.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: gU(`${cA}coreBankedLater`)
          }), (0, pg.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: oU.map((UU => {
              let [uU, FU] = UU;
              const tU = AU.has(uU);
              return (0, pg.jsxs)("span", {
                className: Na()({
                  Paused: tU
                }),
                title: tU ? gU(`${cA}coreBankPausedTag`) : void 0,
                children: [(0, pg.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, pg.jsx)(xa.e, {
                    itemName: uU,
                    amount: 0
                  })
                }), FU, tU && (0, pg.jsx)(Ka.c, {
                  name: "pause"
                })]
              }, uU)
            }))
          }), (0, pg.jsx)(Ka.c, {
            name: pU ? "angle-up" : "angle-down"
          })]
        }), pU && (0, pg.jsxs)(pg.Fragment, {
          children: [(0, pg.jsx)("ul", {
            children: oU.map((UU => {
              let [uU, tU] = UU;
              const pU = AU.has(uU);
              return (0, pg.jsxs)("li", {
                children: [(0, pg.jsxs)(qA, {
                  item: uU,
                  itemNames: FU,
                  children: [(0, pg.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: tU
                  }), pU && (0, pg.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: gU(`${cA}coreBankPausedTag`)
                  })]
                }), (0, pg.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, pg.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === tU,
                    onClick: () => {
                      aU.send(CU, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: uU,
                        baf2CoreAmount: tU
                      })
                    },
                    children: gU(`${cA}coreTake`)
                  }), (0, pg.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      aU.send(CU, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: uU
                      }), dU(uU, !pU)
                    },
                    children: gU(pU ? `${cA}coreBankResume` : `${cA}coreBankStop`)
                  })]
                })]
              }, uU)
            }))
          }), (0, pg.jsx)("p", {
            className: "Baf2CoreHint",
            children: gU(`${cA}coreBankNote`)
          })]
        })]
      })
    }
    const JA = "buildAFactory2Game:";

    function SA(UU) {
      const uU = Math.max(0, Math.floor(UU));
      return `${Math.floor(uU/60)}:${String(uU%60).padStart(2,"0")}`
    }

    function ZA(UU) {
      let {
        item: uU
      } = UU;
      return (0, pg.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, pg.jsx)(xa.e, {
          itemName: uU,
          amount: 0
        })
      })
    }

    function jA() {
      return (0, pg.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, pg.jsx)(Ka.c, {
          name: "bolt"
        })
      })
    }

    function QA(UU) {
      let {
        charge: uU,
        hint: FU,
        itemNames: tU
      } = UU;
      const aU = ep(),
        {
          t: gU
        } = (0, Wa.C)(),
        [pU, nU, NU, dU, AU, oU, WU] = uU,
        [KU, xU] = function(UU) {
          var uU;
          const [FU, tU] = yA((() => UU), UU);
          return [PA(null !== (uU = FU.get("")) && void 0 !== uU ? uU : null, UU), UU => {
            tU("", UU)
          }]
        }(WU),
        LU = KU === WU ? oU : !KU,
        eU = dU >= AU,
        bU = pU.find((UU => {
          let [, uU, FU] = UU;
          return FU < .9 * uU
        }));
      let qU = `${JA}coreChargeWaiting`,
        vU = {};
      return eU ? qU = `${JA}coreChargeDone` : KU ? qU = `${JA}coreChargeStopped` : LU && FU ? (qU = `${JA}${FU[0]}`, vU = {
        item: (0, Ma.g)(gU, FU[1])
      }) : LU && bU ? (qU = `${JA}coreChargeShort`, vU = {
        item: (0, Ma.g)(gU, bU[0])
      }) : LU && nU > 0 && !NU ? qU = `${JA}coreChargePower` : LU && (qU = `${JA}coreChargeRunning`), (0, pg.jsxs)("div", {
        className: Na()("Baf2CoreCharge", {
          Waiting: !LU && !eU,
          Done: eU
        }),
        children: [(0, pg.jsxs)("h4", {
          children: [gU(`${JA}coreChargeTitle`), (0, pg.jsx)("span", {
            children: gU(`${JA}coreChargeProgress`, {
              done: SA(dU),
              need: SA(AU)
            })
          })]
        }), (0, pg.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, pg.jsx)("div", {
            style: {
              width: 100 * Math.min(dU, AU) / AU + "%"
            }
          })
        }), (0, pg.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [pU.map((UU => {
            var uU;
            let [FU, aU, pU] = UU;
            const nU = pU >= .9 * aU;
            return (0, pg.jsxs)("li", {
              className: Na()({
                Done: nU,
                Short: LU && !nU
              }),
              children: [(0, pg.jsx)(ZA, {
                item: FU
              }), (0, pg.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, pg.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, pg.jsx)(La.c, {
                    text: null !== (uU = tU[FU]) && void 0 !== uU ? uU : FU
                  }), (0, pg.jsx)("span", {
                    children: gU(`${JA}coreChargeItem`, {
                      now: String(pU),
                      need: String(aU)
                    })
                  })]
                }), (0, pg.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, pg.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*pU/aU)}%`
                    }
                  })
                })]
              })]
            }, FU)
          })), nU > 0 && (0, pg.jsxs)("li", {
            className: Na()("Baf2CoreChargePower", {
              Short: LU && !NU
            }),
            children: [(0, pg.jsx)(jA, {}), (0, pg.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, pg.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, pg.jsx)("span", {
                  children: gU(`${JA}coreChargePowerRow`, {
                    power: au(nU)
                  })
                })
              })
            })]
          })]
        }), (0, pg.jsx)("p", {
          className: "Baf2CoreHint",
          children: gU(qU, vU)
        }), !eU && (LU || KU) && (0, pg.jsx)("button", {
          type: "button",
          className: Na()("Baf2CoreChargeToggle", {
            Stopped: KU
          }),
          onClick: () => {
            aU.send(CU, {
              baf2CoreAction: "chargePause"
            }), xU(!KU)
          },
          children: gU(KU ? `${JA}coreChargeRestart` : `${JA}coreChargeStop`)
        })]
      })
    }

    function rA(UU) {
      let {
        charge: uU,
        reached: FU,
        itemNames: tU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)();
      return (0, pg.jsxs)("div", {
        className: Na()("Baf2CoreCharge", {
          Done: FU
        }),
        children: [(0, pg.jsxs)("h4", {
          children: [aU(`${JA}coreChargeTitle`), (0, pg.jsx)("span", {
            children: aU(`${JA}coreChargeSpecTime`, {
              time: SA(uU.seconds)
            })
          })]
        }), (0, pg.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [uU.items.map((UU => {
            var uU;
            let {
              item: gU,
              amount: pU
            } = UU;
            return (0, pg.jsxs)("li", {
              className: Na()({
                Done: FU
              }),
              children: [(0, pg.jsx)(ZA, {
                item: gU
              }), (0, pg.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, pg.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, pg.jsx)(La.c, {
                    text: null !== (uU = tU[gU]) && void 0 !== uU ? uU : gU
                  }), (0, pg.jsx)("span", {
                    children: aU(`${JA}coreChargeSpecItem`, {
                      need: String(pU)
                    })
                  })]
                })
              })]
            }, gU)
          })), uU.powerPerS > 0 && (0, pg.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, pg.jsx)(jA, {}), (0, pg.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, pg.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, pg.jsx)("span", {
                  children: aU(`${JA}coreChargePowerRow`, {
                    power: au(uU.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const IA = "buildAFactory2Game:";

    function kA(UU) {
      let {
        def: uU,
        reached: FU,
        banked: tU,
        itemNames: aU
      } = UU;
      const {
        t: gU
      } = (0, Wa.C)();
      return (0, pg.jsx)("ul", {
        className: "Baf2CoreCost",
        children: uU.cost.map((UU => {
          let {
            item: uU,
            amount: pU
          } = UU;
          const nU = FU ? 0 : tU(uU);
          return (0, pg.jsx)("li", {
            children: (0, pg.jsx)(qA, {
              item: uU,
              itemNames: aU,
              children: (0, pg.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: nU > 0 ? gU(`${IA}coreBankedFor`, {
                  amount: String(nU),
                  total: String(pU)
                }) : `\xd7${pU}`
              })
            })
          }, uU)
        }))
      })
    }

    function BA(UU, uU) {
      if (uU >= AU()) return UU(`${IA}coreMaxTier`);
      const FU = dU[uU + 1];
      return FU && !FU.startsWith("upgradeCore") ? UU(`${IA}coreGateQuest`, {
        quest: UU(`${IA}quest_${FU}`)
      }) : UU(`${IA}coreGateClosed`)
    }

    function MA() {
      const {
        t: UU
      } = (0, Wa.C)(), uU = ep(), FU = (0, tU.useRef)(null), aU = (0, tU.useRef)(Date.now());
      return hd(!0, FU), (0, pg.jsx)("div", {
        ref: FU,
        className: "Baf2CoreGrow",
        children: (0, pg.jsx)(ap.r, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - aU.current >= 600 && uU.send(CU, {
              baf2CoreAction: "submit"
            })
          },
          children: UU(`${IA}coreGrow`)
        })
      })
    }

    function XA(UU) {
      let {
        message: uU,
        itemNames: FU,
        next: tU
      } = UU;
      const aU = ep(),
        {
          t: gU
        } = (0, Wa.C)(),
        pU = uU.baf2CoreTier,
        nU = uU.baf2CoreReady,
        NU = uU.baf2CoreNeeds.filter((UU => {
          let [, uU, FU, tU] = UU;
          return tU > 0 && uU < FU
        })),
        dU = uU.baf2CoreNeeds.every((UU => {
          let [, uU, FU] = UU;
          return uU >= FU
        })),
        AU = uU.baf2CoreKeep;
      return (0, pg.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, pg.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [nU && (0, pg.jsx)(MA, {}), (0, pg.jsx)("h3", {
            children: gU(`${IA}coreBring`)
          }), (0, pg.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: uU.baf2CoreNeeds.map((UU => {
              let [uU, tU, pU, nU] = UU;
              return (0, pg.jsxs)("li", {
                className: Na()({
                  Done: tU >= pU
                }),
                children: [(0, pg.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, pg.jsx)(xa.e, {
                    itemName: uU,
                    amount: 0
                  })
                }), (0, pg.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, pg.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, pg.jsx)(La.c, {
                      text: FU[uU]
                    }), (0, pg.jsxs)("span", {
                      children: [tU, "/", pU]
                    })]
                  }), (0, pg.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, pg.jsx)("div", {
                      style: {
                        width: 100 * tU / pU + "%"
                      }
                    }), nU > 0 && (0, pg.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * nU / pU + "%"
                      }
                    })]
                  })]
                }), nU > 0 && tU < pU && (0, pg.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    aU.send(CU, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: uU
                    })
                  },
                  children: gU(`${IA}coreDeposit`, {
                    amount: String(nU)
                  })
                })]
              }, uU)
            }))
          }), uU.baf2CoreCharge && (0, pg.jsx)(QA, {
            charge: uU.baf2CoreCharge,
            hint: uU.baf2CoreChargeHint,
            itemNames: FU
          }), !nU && NU.length > 1 && (0, pg.jsx)(ap.r, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              aU.send(CU, {
                baf2CoreAction: "submit"
              })
            },
            children: gU(`${IA}coreHandOver`)
          }), !nU && void 0 !== AU && (0, pg.jsx)("p", {
            className: "Baf2CoreHint",
            children: gU(`${IA}coreKeepRest`, {
              item: (0, Ma.g)(gU, AU)
            })
          }), !nU && !dU && 0 === NU.length && void 0 === AU && (0, pg.jsx)("p", {
            className: "Baf2CoreHint",
            children: gU(`${IA}coreNothingHeld`)
          }), (0, pg.jsx)(zA, {
            message: uU,
            itemNames: FU
          })]
        }), (0, pg.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, pg.jsx)("h3", {
            children: gU(`${IA}coreRewards`)
          }), (0, pg.jsx)(sA, {
            def: tU,
            tier: pU + 1,
            itemNames: FU
          })]
        })]
      })
    }

    function RA(UU) {
      let {
        message: uU,
        itemNames: FU,
        shown: tU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)(), gU = uU.baf2CoreTier, pU = bU(tU), nU = tU <= gU, NU = new Map(uU.baf2CoreBanked), dU = !qU(gU, vU(uU)) && tU === gU;
      return (0, pg.jsxs)("div", {
        className: Na()("Baf2CoreBody", {
          Locked: !nU
        }),
        children: [(0, pg.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, pg.jsx)("h3", {
            children: aU(nU ? `${IA}coreItTook` : `${IA}coreItNeeds`)
          }), 0 === pU.cost.length && (0, pg.jsx)("p", {
            className: "Baf2CoreHint",
            children: aU(`${IA}coreTierStart`)
          }), pU.cost.length > 0 && (0, pg.jsx)(kA, {
            def: pU,
            reached: nU,
            banked: UU => {
              var uU;
              return function(UU, uU, FU, tU) {
                let aU = UU;
                for (let pU = uU + 2; pU <= FU; pU++) {
                  var gU;
                  const UU = bU(pU).cost.find((UU => UU.item === tU)),
                    uU = Math.min(aU, null !== (gU = null === UU || void 0 === UU ? void 0 : UU.amount) && void 0 !== gU ? gU : 0);
                  if (pU === FU) return uU;
                  aU -= uU
                }
                return 0
              }(null !== (uU = NU.get(UU)) && void 0 !== uU ? uU : 0, gU, tU, UU)
            },
            itemNames: FU
          }), pU.charge && (0, pg.jsx)(rA, {
            charge: pU.charge,
            reached: nU,
            itemNames: FU
          }), dU && (0, pg.jsxs)(pg.Fragment, {
            children: [(0, pg.jsx)("p", {
              className: "Baf2CoreHint",
              children: BA(aU, gU)
            }), (0, pg.jsx)(zA, {
              message: uU,
              itemNames: FU
            })]
          })]
        }), (0, pg.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, pg.jsx)("h3", {
            children: aU(nU ? `${IA}coreGave` : `${IA}coreLockedRewards`)
          }), (0, pg.jsx)(sA, {
            def: pU,
            tier: tU,
            itemNames: FU
          })]
        })]
      })
    }

    function fA(UU, uU) {
      const {
        key: FU,
        params: tU
      } = KU(uU - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return UU(`${IA}${FU}`, tU)
    }
    const lA = "buildAFactory2Game:",
      OA = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      TA = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function HA(UU) {
      let {
        view: uU,
        close: FU,
        askIslands: aU
      } = UU;
      const {
        t: gU
      } = (0, Wa.C)(), [pU, nU] = (0, tU.useState)(!1);
      (0, tU.useEffect)((() => {
        if (!pU) return;
        const UU = window.setTimeout((() => {
          nU(!1)
        }), va.d);
        return () => {
          window.clearTimeout(UU)
        }
      }), [pU]);
      const {
        message: NU,
        itemNames: dU
      } = uU, AU = NU.baf2CoreTier, oU = bU(AU), WU = qU(AU, vU(NU)), [LU, eU] = NU.baf2CoreMachines, [CU, iU] = NU.baf2CoreBelts, sU = NU.baf2CoreStorage, GU = NU.baf2CoreReady, [PU, hU] = (0, tU.useState)(null), EU = (null === PU || void 0 === PU ? void 0 : PU.at) === AU && PU.ready === GU ? PU.tier : WU ? AU + 1 : AU;
      let yU = "coreTierLocked";
      EU <= AU ? yU = "coreTierReached" : EU === AU + 1 && (yU = "coreTierNext");
      const cU = gU(`${lA}${bU(EU).nameKey}`),
        zU = EU === AU + 1 ? WU : null,
        JU = KU(EU, {
          tier: yU,
          stage: OA[yU],
          atomic: TA[yU]
        }),
        SU = gU(`${lA}${JU.key}`, {
          ...JU.params,
          name: cU
        }),
        ZU = KU(AU, xU),
        jU = gU(`${lA}${ZU.key}`, {
          ...ZU.params,
          name: gU(`${lA}${oU.nameKey}`)
        });
      return (0, pg.jsx)(tp.c, {
        close: FU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, pg.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              children: [(0, pg.jsx)("h2", {
                id: "baf2CoreTitle",
                children: gU(`${lA}coreTitle`)
              }), void 0 !== NU.baf2CoreIslandName && (0, pg.jsx)("p", {
                className: "Baf2CoreIsland",
                children: NU.baf2CoreIslandName
              }), (0, pg.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, pg.jsx)("span", {
                  children: jU
                }), (0, pg.jsx)("span", {
                  className: Na()({
                    Full: LU >= eU
                  }),
                  children: gU(`${lA}coreMachineCount`, {
                    amount: String(LU),
                    total: String(eU)
                  })
                }), (0, pg.jsx)("span", {
                  className: Na()({
                    Full: CU >= iU
                  }),
                  children: gU(`${lA}coreBeltCount`, {
                    amount: String(CU),
                    total: String(iU)
                  })
                }), void 0 !== sU && (0, pg.jsx)("span", {
                  className: Na()({
                    Full: sU[0] >= sU[1]
                  }),
                  children: gU(`${lA}coreStorageCount`, {
                    amount: String(sU[0]),
                    total: String(sU[1])
                  })
                })]
              })]
            }), (0, pg.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [NU.baf2CoreIslands && (0, pg.jsx)(ap.f, {
                className: "Baf2CoreIslandsButton",
                disabled: pU,
                onClick: () => {
                  nU(!0), aU()
                },
                children: gU(`${lA}islandsOpenButton`)
              }), (0, pg.jsx)(ap.n, {
                onClick: FU
              })]
            })]
          }), (0, pg.jsx)(eA, {
            tier: AU,
            shown: EU,
            hK: UU => {
              hU({
                tier: UU,
                at: AU,
                ready: GU
              })
            }
          }), (0, pg.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [SU, EU > AU + 1 && (0, pg.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: fA(gU, EU)
            })]
          }), 6 === EU && EU > AU && (0, pg.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: gU(`${lA}coreStagesNote`)
          }), 11 === EU && EU > AU && (0, pg.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: gU(`${lA}coreAtomicNote`)
          }), zU && (0, pg.jsx)(XA, {
            message: NU,
            itemNames: dU,
            next: zU
          }), !zU && (0, pg.jsx)(RA, {
            message: NU,
            itemNames: dU,
            shown: EU
          })]
        })
      })
    }
    const mA = {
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
    const wA = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: la,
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

    function YA(UU) {
      return UU.baf2DropCometOreOnly ? "dropCometOre" : UU.baf2DropCometIsotope ? "seed" === UU.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function VA(UU) {
      let {
        message: uU,
        quests: FU,
        close: aU,
        leave: gU
      } = UU;
      const pU = ep(),
        {
          t: nU
        } = (0, Wa.C)(),
        NU = (0, Qd.h)(ia, FU.get()),
        dU = function(UU) {
          var uU;
          if (!zU(UU.tutorial)) return null;
          const FU = UU.rows.find((UU => UU.current)),
            tU = FU ? mA[FU.key] : void 0;
          return null !== (uU = null !== tU && void 0 !== tU ? tU : UU.side ? mA[UU.side.row.key] : void 0) && void 0 !== uU ? uU : null
        }(NU),
        AU = null === NU.tier || Ha(NU.tier),
        oU = AU ? wA : wA.filter((UU => {
          let {
            item: uU
          } = UU;
          return uU !== la
        })),
        [WU, KU] = (0, tU.useState)(null),
        xU = null !== WU && void 0 !== WU ? WU : !uU.baf2DropFoundSalvage && AU,
        LU = uU.baf2DropRuinDistance,
        eU = uU.baf2DropComet,
        bU = uU.baf2DropOldWorks,
        qU = uU.baf2DropGrove,
        CU = function(UU) {
          return 2 + Number(void 0 !== UU.baf2DropComet) + Number(!!UU.baf2DropOwedComet || void 0 !== UU.baf2DropOwedWaitMinutes) + Number(void 0 !== UU.baf2DropDigDistance) + Number(void 0 !== UU.baf2DropOldWorks) + Number(void 0 !== UU.baf2DropGrove)
        }(uU),
        vU = UU => {
          pU.send("baf2Drop", {
            baf2DropTo: UU
          }), gU()
        };
      let iU = nU("buildAFactory2Game:dropRuinNone");
      if (null !== LU) {
        let UU = uU.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        uU.baf2DropRuinOldWorks && (UU = "dropRuinOldWorks");
        const FU = void 0 === uU.baf2DropRuinCluster ? nU("buildAFactory2Game:dropRuinOpen") : nU("buildAFactory2Game:dropRuinCluster", {
          count: String(uU.baf2DropRuinCluster)
        });
        iU = `${nU(`buildAFactory2Game:${UU}`,{distance:String(LU)})} ${FU}`
      }
      let sU = nU("buildAFactory2Game:dropBelowDescription");
      void 0 !== uU.baf2DropBelowLook && (sU = nU("buildAFactory2Game:dropBelowLook", {
        look: nU(uU.baf2DropBelowLook)
      }));
      const GU = "buildAFactory2Game:wildsRegion_survivorGrove" === uU.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        PU = ag(nU, 60 * function(UU) {
          const [uU, FU] = (0, tU.useState)((() => Date.now())), [aU, gU] = (0, tU.useState)(uU);
          return (0, tU.useEffect)((() => {
            const UU = Date.now();
            FU(UU), gU(UU)
          }), [UU]), (0, tU.useEffect)((() => {
            const UU = window.setInterval((() => {
              gU(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(UU)
            }
          }), []), Math.max(1, UU.baf2DropRenewMinutes - Math.floor((aU - uU) / 6e4))
        }(uU)),
        hU = function(UU, uU, FU) {
          return "ruin" === UU && !FU || "owed" === UU && !uU.baf2DropOwedComet ? null : UU
        }(dU, uU, null !== LU),
        EU = function(UU) {
          for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
          return Na()("Baf2DropTile", ...FU, {
            Wanted: hU === UU
          })
        };
      return (0, pg.jsx)(tp.c, {
        close: aU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, pg.jsxs)("section", {
          className: Na()("Baf2Panel Baf2DropMap", {
            Many: CU >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              children: [(0, pg.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: nU("buildAFactory2Game:dropMapTitle")
              }), (0, pg.jsx)("p", {
                children: nU("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, pg.jsx)(ap.n, {
              onClick: aU
            })]
          }), (0, pg.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== eU && (0, pg.jsxs)(ap.I, {
              className: EU("comet", "Baf2DropComet"),
              onClick: () => {
                vU("comet")
              },
              children: [(0, pg.jsx)("strong", {
                children: nU("buildAFactory2Game:dropComet")
              }), (0, pg.jsx)("span", {
                children: nU(`buildAFactory2Game:${YA(uU)}`, {
                  distance: String(eU)
                })
              })]
            }), uU.baf2DropOwedComet && (0, pg.jsxs)(ap.I, {
              className: EU("owed", "Baf2DropComet"),
              onClick: () => {
                vU("owed")
              },
              children: [(0, pg.jsx)("strong", {
                children: nU("buildAFactory2Game:dropOwedComet")
              }), (0, pg.jsx)("span", {
                children: uU.baf2DropOwedIsotope ? nU("buildAFactory2Game:dropOwedIsotopeDescription") : nU("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== uU.baf2DropOwedWaitMinutes && (0, pg.jsxs)(ap.I, {
              className: EU("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, pg.jsx)("strong", {
                children: nU("buildAFactory2Game:dropOwedComet")
              }), (0, pg.jsx)("span", {
                children: nU("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(uU.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, pg.jsxs)(ap.f, {
              className: EU("below"),
              onClick: () => {
                vU("below")
              },
              children: [(0, pg.jsx)("strong", {
                children: nU("buildAFactory2Game:dropBelow")
              }), (0, pg.jsx)("span", {
                children: sU
              })]
            }), void 0 !== uU.baf2DropDigDistance && (0, pg.jsxs)(ap.w, {
              className: EU("dig"),
              onClick: () => {
                vU("dig")
              },
              children: [(0, pg.jsx)("strong", {
                children: nU("buildAFactory2Game:dropDig")
              }), (0, pg.jsx)("span", {
                children: nU("buildAFactory2Game:dropDigDescription", {
                  distance: String(uU.baf2DropDigDistance),
                  y: tg(uU.baf2DropDigY)
                })
              })]
            }), void 0 !== qU && (0, pg.jsxs)(ap.w, {
              className: EU("grove", "Baf2DropGrove"),
              onClick: () => {
                vU("grove")
              },
              children: [(0, pg.jsx)("strong", {
                children: nU("buildAFactory2Game:dropGrove")
              }), (0, pg.jsx)("span", {
                children: nU(`buildAFactory2Game:${GU}`, {
                  distance: String(qU)
                })
              })]
            }), (0, pg.jsxs)(ap.r, {
              className: EU("ruin"),
              disabled: null === LU,
              onClick: () => {
                vU("ruin")
              },
              children: [(0, pg.jsx)("strong", {
                children: nU("buildAFactory2Game:dropRuin")
              }), (0, pg.jsx)("span", {
                children: iU
              })]
            }), void 0 !== bU && (0, pg.jsxs)(ap.W, {
              className: EU("works"),
              onClick: () => {
                vU("works")
              },
              children: [(0, pg.jsx)("strong", {
                children: nU("buildAFactory2Game:dropOldWorks")
              }), (0, pg.jsx)("span", {
                children: nU("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(bU)
                })
              })]
            })]
          }), (0, pg.jsx)("p", {
            className: "Baf2DropRenew",
            children: nU("buildAFactory2Game:dropRenew", {
              time: PU
            })
          }), (0, pg.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: xU,
            onToggle: UU => {
              UU.currentTarget.open !== xU && KU(UU.currentTarget.open)
            },
            children: [(0, pg.jsx)("summary", {
              children: nU("buildAFactory2Game:dropSalvageWhat")
            }), (0, pg.jsx)("p", {
              children: nU("buildAFactory2Game:dropSalvageIntro")
            }), (0, pg.jsx)("ul", {
              children: oU.map((UU => {
                let {
                  item: uU,
                  nameKey: FU,
                  useKey: tU,
                  params: aU
                } = UU;
                return (0, pg.jsxs)("li", {
                  children: [(0, pg.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, pg.jsx)(xa.e, {
                      itemName: uU,
                      amount: 0
                    })
                  }), (0, pg.jsxs)("span", {
                    children: [(0, pg.jsx)("strong", {
                      children: nU(FU)
                    }), ": ", nU(tU, aU)]
                  })]
                }, uU)
              }))
            })]
          })]
        })
      })
    }
    const DA = "buildAFactory2Game:";

    function Uo(UU, uU) {
      return UU.sendIslandEdit(Fu, {
        baf2CoopAction: "leave",
        baf2IslandId: uU.baf2IslandId
      })
    }

    function uo(UU) {
      let {
        card: uU,
        canRename: FU,
        done: aU,
        t: gU
      } = UU;
      const pU = ep(),
        [nU, NU] = (0, tU.useState)(uU.baf2IslandName),
        dU = DN(nU),
        AU = "" === dU || Ud(dU),
        oU = () => {
          !AU && FU && (dU !== uU.baf2IslandName ? aU(pU.sendIslandEdit(uu, {
            baf2IslandsAction: "rename",
            baf2IslandId: uU.baf2IslandId,
            baf2IslandName: dU
          })) : aU(null))
        },
        WU = () => {
          aU(null)
        };
      return (0, pg.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Gd(WU),
        children: [(0, pg.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [gU(`${DA}islandsRenameLabel`), (0, pg.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: nU,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Pd,
            onChange: UU => {
              NU(UU.target.value)
            },
            ...sd(oU, WU)
          })]
        }), "" === dU && (0, pg.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: gU(`${DA}islandsRenameEmpty`)
        }), Ud(dU) && (0, pg.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: gU(`${DA}islandsNameReserved`)
        }), (0, pg.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, pg.jsx)(ap.w, {
            disabled: AU || !FU,
            onClick: oU,
            children: gU(`${DA}islandsRenameSave`)
          }), (0, pg.jsx)(ap.f, {
            onClick: WU,
            children: gU(`${DA}islandsCancel`)
          })]
        })]
      })
    }

    function Fo(UU) {
      let {
        card: uU,
        canDelete: FU,
        done: aU,
        t: gU
      } = UU;
      const pU = ep(),
        [nU, NU] = (0, tU.useState)(""),
        dU = function(UU, uU) {
          return DN(UU).toLowerCase() === DN(uU).toLowerCase()
        }(nU, uU.baf2IslandName),
        AU = () => {
          dU && FU && aU(pU.sendIslandEdit(uu, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: uU.baf2IslandId
          }))
        },
        oU = () => {
          aU(null)
        },
        WU = od("name"),
        [KU, xU = ""] = gU(`${DA}islandsDeleteConfirm`, {
          name: WU
        }).split(WU);
      return (0, pg.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Gd(oU),
        children: [(0, pg.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, pg.jsxs)("span", {
            children: [KU, (0, pg.jsx)("strong", {
              children: uU.baf2IslandName
            }), xU]
          }), (0, pg.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: nU,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Pd,
            onChange: UU => {
              NU(UU.target.value)
            },
            ...sd(AU, oU)
          })]
        }), bd(uU) && (0, pg.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: gU(`${DA}islandsDeleteLeftBack`)
        }), (0, pg.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, pg.jsx)(ap.W, {
            disabled: !dU || !FU,
            onClick: AU,
            children: gU(`${DA}islandsDeleteForGood`)
          }), (0, pg.jsx)(ap.f, {
            onClick: oU,
            children: gU(`${DA}islandsCancel`)
          })]
        })]
      })
    }

    function to(UU) {
      let {
        members: uU,
        t: FU
      } = UU;
      const tU = uU.length;
      return (0, pg.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, pg.jsxs)("span", {
          children: [1 === tU ? FU(`${DA}islandsPlayersOne`) : FU(`${DA}islandsPlayers`, {
            count: String(tU)
          }), " "]
        }), uU.map(((UU, uU) => (0, pg.jsxs)("span", {
          className: Na()("Baf2IslandMember", {
            Here: UU.baf2MemberHere
          }),
          title: UU.baf2MemberHere ? FU(`${DA}islandsPlayerHere`) : void 0,
          children: [UU.baf2MemberName, uU < tU - 1 ? ", " : ""]
        }, UU.baf2MemberKey)))]
      })
    }

    function ao(UU) {
      let {
        card: uU,
        answered: FU,
        nowMs: aU,
        t: gU
      } = UU;
      const pU = ep(),
        [nU, NU] = (0, tU.useState)(new Map),
        dU = bd(uU);
      if (!dU) return null;
      return (0, pg.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, pg.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: gU(`${DA}islandsLeftTitle`)
        }), (0, pg.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: dU.left.map((UU => {
            const tU = UU.baf2LeftKey,
              AU = Cd(nU.get(tU), FU, aU),
              oU = function(UU) {
                return 1 === UU ? [`${mN}islandsLeftItemsOne`] : [`${mN}islandsLeftItems`, {
                  count: String(UU)
                }]
              }(UU.baf2LeftItems);
            return (0, pg.jsx)("li", {
              className: Na()("Baf2IslandPerson", {
                Pending: AU
              }),
              children: (0, pg.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, pg.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: UU.baf2LeftName
                }), (0, pg.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: gU(oU[0], oU[1])
                }), dU.claim && (0, pg.jsx)(ap.w, {
                  className: "Baf2IslandPersonButton",
                  disabled: AU,
                  onClick: () => {
                    (UU => {
                      const FU = pU.sendIslandEdit(Fu, {
                        baf2CoopAction: "claim",
                        baf2IslandId: uU.baf2IslandId,
                        baf2LeftKey: UU
                      });
                      NU((uU => new Map(uU).set(UU, {
                        atMs: Date.now(),
                        answer: FU
                      })))
                    })(tU)
                  },
                  children: gU(`${DA}islandsClaim`)
                })]
              })
            }, tU)
          }))
        }), dU.goThere && (0, pg.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: gU(`${DA}islandsClaimGoThere`)
        })]
      })
    }

    function go(UU) {
      let {
        card: uU,
        view: FU,
        blocked: aU,
        maxIslands: gU,
        answered: pU,
        nowMs: nU,
        done: NU,
        openSocial: dU,
        t: AU
      } = UU;
      const oU = ep(),
        [WU, KU] = (0, tU.useState)(new Map),
        [xU, LU] = (0, tU.useState)(new Map),
        [eU, bU] = (0, tU.useState)(null),
        qU = (0, tU.useRef)(null);
      cd(qU);
      const CU = uU.baf2IslandId,
        vU = uU.baf2IslandCoop,
        iU = null !== vU && void 0 !== vU && vU.baf2CoopMembers.some((UU => UU.baf2MemberKey === eU)) ? eU : null,
        sU = function(UU, uU) {
          const FU = UU.baf2IslandCoop;
          return FU && qd(FU) || null !== uU ? void 0 : UU.baf2IslandInvitable
        }(uU, aU),
        GU = function(UU, uU) {
          const FU = UU.baf2IslandCoop;
          return FU && qd(FU) ? {
            key: `${mN}islandsCoopFull`,
            params: {
              max: String(FU.baf2CoopMax)
            }
          } : void 0 !== UU.baf2IslandInvitable && null === uU || FU && !FU.baf2CoopManageHere ? null : "degraded" === uU || "stuck" === uU ? {
            key: `${mN}islandsInviteNotLoaded`
          } : null === uU || function(UU) {
            return "notHome" === UU || "wilds" === UU || "visiting" === UU
          }(uU) || gd(uU) ? {
            key: `${mN}islandsInviteGoThere`
          } : {
            key: `${mN}islandsInviteBusy`
          }
        }(uU, aU),
        PU = () => {
          var UU;
          bU(null), null === (UU = qU.current) || void 0 === UU || UU.focus()
        };
      return (0, pg.jsxs)("div", {
        ref: qU,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Gd(null === iU ? NU : PU),
        children: [vU && (0, pg.jsxs)(pg.Fragment, {
          children: [(0, pg.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: AU(`${DA}islandsPlayersTitle`, {
              count: String(vU.baf2CoopMembers.length),
              max: String(vU.baf2CoopMax)
            })
          }), (0, pg.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: vU.baf2CoopMembers.map(((UU, uU) => {
              const tU = UU.baf2MemberKey,
                aU = Cd(WU.get(tU), pU, nU);
              return (0, pg.jsxs)("li", {
                className: Na()("Baf2IslandPerson", {
                  Pending: aU
                }),
                children: [(0, pg.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, pg.jsx)("span", {
                    className: Na()("Baf2IslandPersonName", {
                      Here: UU.baf2MemberHere
                    }),
                    children: UU.baf2MemberName
                  }), UU.baf2MemberHere && (0, pg.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: AU(`${DA}islandsPlayerHere`)
                  }), 0 === uU && (0, pg.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: AU(`${DA}islandsPlayerOwner`)
                  }), FU.remove && uU > 0 && !aU && iU !== tU && (0, pg.jsx)(ap.Y, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var UU;
                      bU(tU), null === (UU = qU.current) || void 0 === UU || UU.focus()
                    },
                    children: AU(`${DA}islandsRemove`)
                  })]
                }), iU === tU && (0, pg.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, pg.jsx)("p", {
                    children: Wd(AU, `${DA}islandsRemoveConfirm`, {
                      player: UU.baf2MemberName
                    })
                  }), (0, pg.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, pg.jsx)(ap.W, {
                      onClick: () => {
                        (UU => {
                          const uU = oU.sendIslandEdit(Fu, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: CU,
                            baf2MemberKey: UU.baf2MemberKey
                          });
                          KU((FU => new Map(FU).set(UU.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: uU
                          }))), PU()
                        })(UU)
                      },
                      children: AU(`${DA}islandsRemoveYes`)
                    }), (0, pg.jsx)(ap.f, {
                      onClick: PU,
                      children: AU(`${DA}islandsCancel`)
                    })]
                  })]
                })]
              }, tU)
            }))
          })]
        }), (void 0 !== sU || null !== GU) && (0, pg.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: AU(`${DA}islandsInviteTitle`)
        }), !vU && (void 0 !== sU || null !== GU) && (0, pg.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: AU(`${DA}islandsInviteShareNote`)
        }), 0 === (null === sU || void 0 === sU ? void 0 : sU.length) && (0, pg.jsx)(po, {
          openSocial: dU,
          t: AU
        }), void 0 !== sU && sU.length > 0 && (0, pg.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: sU.map((UU => {
            const uU = !0 === UU.baf2InvitableSent || Cd(xU.get(UU.baf2InvitableId), pU, nU);
            return (0, pg.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, pg.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, pg.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: UU.baf2InvitableName
                }), UU.baf2InvitableFull && !uU && (0, pg.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: AU(`${DA}islandsInviteTheirFull`, {
                    max: String(gU)
                  })
                }), (uU || !UU.baf2InvitableFull) && (0, pg.jsx)(ap.w, {
                  className: "Baf2IslandPersonButton",
                  disabled: uU,
                  onClick: () => {
                    (UU => {
                      const uU = oU.sendIslandEdit(Fu, {
                        baf2CoopAction: "invite",
                        baf2IslandId: CU,
                        baf2InvitableId: UU
                      });
                      LU((FU => new Map(FU).set(UU, {
                        atMs: Date.now(),
                        answer: uU
                      })))
                    })(UU.baf2InvitableId)
                  },
                  children: AU(uU ? `${DA}islandsInvited` : `${DA}islandsInvite`)
                })]
              })
            }, UU.baf2InvitableId)
          }))
        }), GU && (0, pg.jsx)(Sd, {
          note: GU,
          t: AU
        }), (0, pg.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, pg.jsx)(ap.f, {
            onClick: NU,
            children: AU(`${DA}islandsDone`)
          })
        })]
      })
    }

    function po(UU) {
      let {
        openSocial: uU,
        t: FU
      } = UU;
      return (0, pg.jsxs)(pg.Fragment, {
        children: [(0, pg.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: FU(uU ? `${DA}islandsInviteNobody` : `${DA}islandsInviteNobodyGuest`)
        }), uU && (0, pg.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, pg.jsx)(ap.f, {
            onClick: uU,
            children: FU("socialBar:social")
          })
        })]
      })
    }

    function no(UU) {
      let {
        className: uU,
        text: FU,
        ConfirmButton: aU,
        confirmLabel: gU,
        canConfirm: pU,
        send: nU,
        done: NU,
        t: dU
      } = UU;
      const AU = (0, tU.useRef)(null);
      cd(AU);
      const oU = () => {
        NU(null)
      };
      return (0, pg.jsxs)("div", {
        ref: AU,
        tabIndex: -1,
        className: Na()("Baf2IslandForm", uU),
        ...Gd(oU),
        children: [(0, pg.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: FU
        }), (0, pg.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, pg.jsx)(aU, {
            disabled: !pU,
            onClick: () => {
              pU && NU(nU())
            },
            children: gU
          }), (0, pg.jsx)(ap.f, {
            onClick: oU,
            children: dU(`${DA}islandsCancel`)
          })]
        })]
      })
    }

    function No(UU) {
      return "hidden" !== UU
    }

    function Ao(UU) {
      var uU, FU;
      let {
        card: aU,
        keepOwn: gU,
        blocked: pU,
        maxIslands: nU,
        serverNowMs: NU,
        nowMs: dU,
        actions: AU,
        full: oU,
        waits: WU,
        answered: KU,
        mode: xU,
        setMode: LU,
        pending: eU,
        onSent: bU,
        switchTo: qU,
        leave: CU,
        coopOn: vU,
        openSocial: iU,
        t: sU
      } = UU;
      const GU = ep(),
        PU = aU.baf2IslandActive,
        hU = PU ? null : function(UU, uU) {
          if (UU <= 0) return null;
          const FU = uU - UU;
          if (FU < Da) return [`${mN}islandsPlayedJustNow`];
          if (FU < wN) return [`${mN}islandsPlayedMinutes`, {
            minutes: String(Math.floor(FU / Da))
          }];
          if (FU < YN) return [`${mN}islandsPlayedHours`, {
            hours: String(Math.floor(FU / wN))
          }];
          const tU = Math.floor(FU / YN);
          return 1 === tU ? [`${mN}islandsPlayedDay`] : [`${mN}islandsPlayedDays`, {
            days: String(tU)
          }]
        }(aU.baf2IslandLastPlayedMs, NU),
        EU = void 0 === (yU = aU.baf2IslandItems) ? null : 0 === yU ? [`${mN}islandsItemsNone`] : 1 === yU ? [`${mN}islandsItemsOne`] : [`${mN}islandsItems`, {
          count: String(yU)
        }];
      var yU;
      const cU = function(UU) {
          return UU ? 1 === UU ? [`${mN}islandsWaitingOne`] : [`${mN}islandsWaiting`, {
            count: String(UU)
          }] : null
        }(aU.baf2IslandWaiting),
        zU = aU.baf2IslandUnreadable,
        JU = aU.baf2IslandCoop,
        SU = ed(aU, AU, gU, oU, vU, pU),
        ZU = (0, tU.useRef)(null);
      hd(null !== xU, ZU);
      const jU = () => {
          var UU;
          LU(null), null === (UU = ZU.current) || void 0 === UU || UU.focus()
        },
        QU = (UU, uU) => {
          jU(), null !== UU && bU(UU, uU)
        },
        rU = (UU, uU) => sU(`${DA}${UU}`, {
          time: ag(sU, uU)
        });
      return (0, pg.jsxs)("li", {
        ref: ZU,
        tabIndex: -1,
        className: Na()("Baf2IslandCard", {
          Active: PU,
          Pending: eU,
          Shared: void 0 !== JU
        }),
        children: [(0, pg.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, pg.jsx)("strong", {
            className: "Baf2IslandName",
            children: aU.baf2IslandName
          }), PU && (0, pg.jsx)("span", {
            className: "Baf2IslandBadge",
            children: sU(`${DA}islandsOnThis`)
          }), JU && (0, pg.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: sU(`${DA}islandsShared`)
          })]
        }), "member" === (null === JU || void 0 === JU ? void 0 : JU.baf2CoopRole) && (0, pg.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Wd(sU, `${DA}islandsSharedBy`, {
            owner: JU.baf2CoopOwner
          })
        }), void 0 !== zU && (0, pg.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: sU("newer" === zU ? `${DA}islandsUnreadable` : `${DA}islandsDamaged`)
        }), "corrupt" === zU && oU && (0, pg.jsx)("p", {
          className: "Baf2IslandStats",
          children: sU(`${DA}islandsDamagedFull`)
        }), void 0 === zU && (0, pg.jsxs)(pg.Fragment, {
          children: [(0, pg.jsx)(Jd, {
            tier: aU.baf2IslandTier,
            t: sU
          }), (0, pg.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, pg.jsx)("span", {
              children: 1 === aU.baf2IslandQuestsDone ? sU(`${DA}islandsQuestsDoneOne`) : sU(`${DA}islandsQuestsDone`, {
                count: String(aU.baf2IslandQuestsDone)
              })
            }), (0, pg.jsx)("span", {
              children: 1 === aU.baf2IslandMachines ? sU(`${DA}islandsMachinesOne`) : sU(`${DA}islandsMachines`, {
                count: String(aU.baf2IslandMachines)
              })
            }), EU && (0, pg.jsx)("span", {
              children: sU(EU[0], EU[1])
            }), cU && (0, pg.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: sU(cU[0], cU[1])
            }), hU && (0, pg.jsx)("span", {
              children: sU(hU[0], hU[1])
            })]
          })]
        }), JU && void 0 === JU.baf2CoopState && "people" !== xU && (0, pg.jsx)(to, {
          members: JU.baf2CoopMembers,
          t: sU
        }), null === xU && (0, pg.jsx)(ao, {
          card: aU,
          answered: KU,
          nowMs: dU,
          t: sU
        }), SU.note && (0, pg.jsx)(Sd, {
          note: SU.note,
          className: Na()({
            Unreachable: void 0 !== (null === JU || void 0 === JU ? void 0 : JU.baf2CoopState)
          }),
          t: sU
        }), "rename" === xU && (0, pg.jsx)(uo, {
          card: aU,
          canRename: "enabled" === SU.rename,
          done: QU,
          t: sU
        }), "delete" === xU && (0, pg.jsx)(Fo, {
          card: aU,
          canDelete: "enabled" === SU.delete,
          done: UU => {
            QU(UU, JU ? "delete" : void 0)
          },
          t: sU
        }), "people" === xU && (0, pg.jsx)(go, {
          card: aU,
          view: SU,
          blocked: pU,
          maxIslands: nU,
          answered: KU,
          nowMs: dU,
          done: jU,
          openSocial: iU,
          t: sU
        }), "leave" === xU && (0, pg.jsx)(no, {
          className: "Leave",
          text: Wd(sU, `${DA}islandsLeaveConfirm`, {
            island: aU.baf2IslandName,
            owner: null !== (uU = null === (FU = aU.baf2IslandCoop) || void 0 === FU ? void 0 : FU.baf2CoopOwner) && void 0 !== uU ? uU : ""
          }),
          ConfirmButton: ap.W,
          confirmLabel: sU(`${DA}islandsLeaveYes`),
          canConfirm: "enabled" === SU.leave,
          send: () => Uo(GU, aU),
          done: UU => {
            QU(UU, "leave"), null !== UU && PU && CU()
          },
          t: sU
        }), "unshare" === xU && (0, pg.jsx)(no, {
          className: "Unshare",
          text: Wd(sU, `${DA}islandsStopSharingConfirm`, {
            island: aU.baf2IslandName
          }),
          ConfirmButton: ap.w,
          confirmLabel: sU(`${DA}islandsStopSharing`),
          canConfirm: "enabled" === SU.unshare,
          send: () => GU.sendIslandEdit(Fu, {
            baf2CoopAction: "unshare",
            baf2IslandId: aU.baf2IslandId
          }),
          done: UU => {
            QU(UU), null !== UU && CU()
          },
          t: sU
        }), null === xU && !eU && (0, pg.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": aU.baf2IslandName,
          children: [No(SU.switch) && (0, pg.jsx)(ap.w, {
            disabled: "enabled" !== SU.switch,
            onClick: qU,
            children: "tryAgain" === SU.switchLabel ? sU(`${DA}islandsTryAgain`) : WU.switch > 0 ? rU("islandsSwitchIn", WU.switch) : sU(`${DA}islandsSwitch`)
          }), No(SU.rename) && (0, pg.jsx)(ap.f, {
            disabled: "enabled" !== SU.rename,
            onClick: () => {
              LU("rename")
            },
            children: sU(`${DA}islandsRename`)
          }), No(SU.people) && (0, pg.jsx)(ap.f, {
            disabled: "enabled" !== SU.people,
            onClick: () => {
              LU("people")
            },
            children: sU("players" === SU.peopleLabel ? `${DA}islandsPlayersButton` : `${DA}islandsInviteButton`)
          }), No(SU.unshare) && (0, pg.jsx)(ap.f, {
            disabled: "enabled" !== SU.unshare,
            onClick: () => {
              LU("unshare")
            },
            children: sU(`${DA}islandsStopSharing`)
          }), No(SU.dismiss) && (0, pg.jsx)(ap.f, {
            disabled: "enabled" !== SU.dismiss,
            onClick: () => {
              bU(Uo(GU, aU), "dismiss"), PU && CU()
            },
            children: sU(`${DA}islandsDismiss`)
          }), No(SU.leave) && (0, pg.jsx)(ap.Y, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== SU.leave,
            onClick: () => {
              LU("leave")
            },
            children: PU && WU.switch > 0 ? rU("islandsLeaveIn", WU.switch) : sU(`${DA}islandsLeave`)
          }), No(SU.delete) && (0, pg.jsx)(ap.Y, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== SU.delete,
            onClick: () => {
              LU("delete")
            },
            children: WU.change > 0 && SU.deleteWaits ? rU("islandsDeleteIn", WU.change) : sU(`${DA}islandsDelete`)
          })]
        })]
      })
    }
    const oo = "buildAFactory2Game:";

    function Wo(UU) {
      let {
        invite: uU,
        actions: FU,
        full: aU,
        maxIslands: gU,
        waitSeconds: pU,
        focus: nU,
        focused: NU,
        join: dU,
        decline: AU,
        t: oU
      } = UU;
      const [WU, KU] = (0, tU.useState)(!1), xU = (0, tU.useRef)(null);
      hd(WU, xU), (0, tU.useEffect)((() => {
        var UU;
        nU && (KU(!0), null === (UU = xU.current) || void 0 === UU || UU.focus(), NU())
      }), [nU, NU]);
      const LU = function(UU, uU, FU, tU, aU) {
          return FU ? {
            join: !1,
            note: {
              key: `${mN}islandsJoinTooMany`,
              params: {
                max: String(tU)
              }
            }
          } : UU.baf2InvitePlayers >= aU ? {
            join: !1,
            note: {
              key: `${mN}islandsJoinFull`
            }
          } : {
            join: uU.switch,
            note: null
          }
        }(uU, FU, aU, gU, 10),
        eU = uU.baf2InviteIsland,
        bU = uU.baf2InvitePlayers,
        qU = () => {
          var UU;
          KU(!1), null === (UU = xU.current) || void 0 === UU || UU.focus()
        },
        CU = pU > 0 && null === LU.note ? oU(`${oo}islandsJoinIn`, {
          time: ag(oU, pU)
        }) : oU(`${oo}islandsJoin`);
      return (0, pg.jsxs)("li", {
        ref: xU,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...WU ? Gd(qU) : {},
        children: [(0, pg.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, pg.jsx)("strong", {
            className: "Baf2IslandName",
            children: eU
          })
        }), (0, pg.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Wd(oU, `${oo}islandsInvitedBy`, {
            owner: uU.baf2InviteOwner
          })
        }), (0, pg.jsx)(Jd, {
          tier: uU.baf2InviteTier,
          t: oU
        }), (0, pg.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, pg.jsx)("span", {
            children: 1 === bU ? oU(`${oo}islandsPlayersCountOne`) : oU(`${oo}islandsPlayersCount`, {
              count: String(bU)
            })
          })
        }), LU.note && (0, pg.jsx)(Sd, {
          note: LU.note,
          t: oU
        }), WU && (0, pg.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Wd(oU, `${oo}islandsJoinConfirm`, {
            island: eU
          })
        }), !WU && (0, pg.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": eU,
          children: [(0, pg.jsx)(ap.w, {
            disabled: !LU.join,
            onClick: () => {
              var UU;
              KU(!0), null === (UU = xU.current) || void 0 === UU || UU.focus()
            },
            children: CU
          }), (0, pg.jsx)(ap.f, {
            onClick: AU,
            children: oU(`${oo}islandsDecline`)
          })]
        }), WU && (0, pg.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, pg.jsx)(ap.w, {
            disabled: !LU.join,
            onClick: dU,
            children: oU(`${oo}islandsJoinYes`)
          }), (0, pg.jsx)(ap.f, {
            onClick: qU,
            children: oU(`${oo}islandsCancel`)
          })]
        })]
      })
    }

    function Ko(UU) {
      let {
        invites: uU,
        actions: FU,
        full: tU,
        maxIslands: aU,
        waitSeconds: gU,
        focus: pU,
        focused: nU,
        leave: NU,
        declined: dU,
        t: AU
      } = UU;
      const oU = ep();
      return (0, pg.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, pg.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: AU(`${oo}islandsInvitesTitle`)
        }), (0, pg.jsx)("ul", {
          className: "Baf2IslandCards",
          children: uU.map((UU => {
            const uU = UU.baf2InviteId;
            return (0, pg.jsx)(Wo, {
              invite: UU,
              actions: FU,
              full: tU,
              maxIslands: aU,
              waitSeconds: gU,
              focus: pU === uU,
              focused: nU,
              join: () => {
                oU.send(Fu, {
                  baf2CoopAction: "accept",
                  baf2InviteId: uU
                }), NU()
              },
              decline: () => {
                oU.send(Fu, {
                  baf2CoopAction: "decline",
                  baf2InviteId: uU
                }), dU(uU)
              },
              t: AU
            }, uU)
          }))
        })]
      })
    }
    const xo = "buildAFactory2Game:";

    function Lo(UU) {
      let {
        cards: uU,
        activeName: FU,
        canStart: aU,
        waitSeconds: gU,
        leave: pU,
        t: nU
      } = UU;
      const NU = ep(),
        [dU, AU] = (0, tU.useState)(!1),
        [oU, WU] = (0, tU.useState)(""),
        KU = (0, tU.useRef)(null);
      hd(dU, KU), (0, tU.useEffect)((() => {
        var UU;
        dU && (null === (UU = KU.current) || void 0 === UU || UU.focus())
      }), [dU]);
      const xU = ud(uU),
        LU = DN(oU),
        eU = Ud(LU),
        bU = () => {
          aU && !eU && (NU.send(uu, {
            baf2IslandsAction: "new",
            baf2IslandName: LU === xU ? "" : LU
          }), pU())
        },
        qU = () => {
          var UU;
          AU(!1), null === (UU = KU.current) || void 0 === UU || UU.focus()
        };
      return (0, pg.jsxs)("li", {
        ref: KU,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...dU ? Gd(qU) : {},
        children: [(0, pg.jsx)("strong", {
          className: "Baf2IslandName",
          children: nU(`${xo}islandsNewTitle`)
        }), !dU && (0, pg.jsx)("p", {
          className: "Baf2IslandStats",
          children: nU(`${xo}islandsNewNote`)
        }), dU && (0, pg.jsxs)(pg.Fragment, {
          children: [(0, pg.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Wd(nU, `${xo}islandsNewConfirm`, {
              name: FU
            })
          }), (0, pg.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [nU(`${xo}islandsNewNameLabel`), (0, pg.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: oU,
              placeholder: xU,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Pd,
              onChange: UU => {
                WU(UU.target.value)
              },
              ...sd(bU, qU)
            })]
          }), eU && (0, pg.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: nU(`${xo}islandsNameReserved`)
          })]
        }), (0, pg.jsxs)("div", {
          className: Na()("Baf2IslandButtons", {
            Stacked: dU
          }),
          children: [(0, pg.jsx)(ap.w, {
            disabled: !aU || dU && eU,
            onClick: () => {
              if (!dU) return WU(xU), void AU(!0);
              bU()
            },
            children: gU > 0 ? nU(`${xo}islandsNewIn`, {
              time: ag(nU, gU)
            }) : nU(dU ? `${xo}islandsNewConfirmButton` : `${xo}islandsNew`)
          }), dU && (0, pg.jsx)(ap.f, {
            onClick: qU,
            children: nU(`${xo}islandsCancel`)
          })]
        })]
      })
    }

    function eo(UU) {
      var uU, FU;
      let {
        message: aU,
        arrivedAtMs: gU,
        close: pU,
        leave: nU,
        openSocial: NU
      } = UU;
      const dU = ep(),
        {
          t: AU
        } = (0, Wa.C)(),
        oU = zd(1e3),
        [WU, KU] = (0, tU.useState)(null),
        [xU, LU] = (0, tU.useState)(new Map),
        [eU, bU] = (0, tU.useState)(new Set),
        qU = aU.baf2IslandCards,
        CU = function(UU, uU, FU, tU) {
          return (null !== UU && void 0 !== UU ? UU : []).filter((UU => uU + UU.baf2InviteLeftMs > FU && !tU.has(UU.baf2InviteId)))
        }(aU.baf2IslandsInvites, gU, oU, eU),
        vU = CU.map((UU => UU.baf2InviteId)).join(" "),
        iU = (0, tU.useRef)(null),
        sU = Ed(iU);
      yd(), (0, tU.useEffect)((() => {
        var UU, uU;
        null !== (UU = iU.current) && void 0 !== UU && UU.contains(document.activeElement) || (null === (uU = iU.current) || void 0 === uU || uU.focus())
      }), [aU, vU]), (0, tU.useEffect)((() => {
        LU((UU => function(UU, uU, FU, tU) {
          const aU = new Map;
          for (const gU of uU) {
            const uU = UU.get(gU.baf2IslandId);
            uU && (void 0 !== uU.untilGone || tU < uU.answer) && dd(uU, gU, FU) && aU.set(gU.baf2IslandId, uU)
          }
          return aU.size === UU.size ? UU : aU
        }(UU, aU.baf2IslandCards, Date.now(), aU.baf2IslandsAnswered)))
      }), [aU]);
      const GU = VN(gU, aU.baf2IslandsWaitMs, oU),
        PU = aU.baf2IslandsBlocked,
        hU = pd(PU, GU),
        EU = function(UU, uU) {
          const FU = pd(UU, 0);
          return {
            switch: FU.switch ? uU : 0,
            change: FU.change ? uU : 0
          }
        }(PU, GU),
        yU = qU.length >= aU.baf2IslandsMax,
        cU = qU.length > 0,
        zU = function(UU, uU, FU) {
          return UU + Math.max(0, FU - uU)
        }(aU.baf2IslandsNowMs, gU, oU),
        JU = null !== (uU = null === (FU = qU.find((UU => UU.baf2IslandActive))) || void 0 === FU ? void 0 : FU.baf2IslandName) && void 0 !== uU ? uU : "",
        SU = function(UU) {
          const uU = UU.filter(Ld).length;
          return uU <= 1 && uU < UU.length
        }(qU),
        ZU = !0 === aU.baf2IslandsCoop,
        jU = function(UU, uU) {
          const FU = UU.find((UU => UU.baf2IslandActive)),
            tU = null === FU || void 0 === FU ? void 0 : FU.baf2IslandCoop;
          return FU && "member" === (null === tU || void 0 === tU ? void 0 : tU.baf2CoopRole) ? {
            key: `${mN}islandsKeepOwnMember`,
            names: {
              owner: tU.baf2CoopOwner,
              island: FU.baf2IslandName
            }
          } : {
            key: uU ? `${mN}islandsKeepOwn` : `${mN}islandsKeepOwnSolo`
          }
        }(qU, ZU),
        [QU, rU] = (0, tU.useState)(null);
      (0, tU.useEffect)((() => {
        void 0 !== aU.baf2IslandsFocusInvite && rU(aU.baf2IslandsFocusInvite)
      }), [aU]);
      const IU = (0, tU.useCallback)((() => {
          rU(null)
        }), []),
        kU = WU ? qU.find((UU => UU.baf2IslandId === WU.id)) : void 0,
        BU = WU && kU && "hidden" !== ed(kU, hU, SU, yU, ZU, PU)[WU.mode] ? WU : null;
      return (0, pg.jsx)(tp.c, {
        close: pU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, pg.jsxs)("section", {
          ref: iU,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: sU ? {
            marginTop: `${sU.marginTop}px`,
            maxHeight: `${sU.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              children: [(0, pg.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: AU(`${xo}islandsTitle`)
              }), cU && (0, pg.jsx)("p", {
                children: AU(`${xo}islandsSubtitle`, {
                  count: String(qU.length),
                  max: String(aU.baf2IslandsMax)
                })
              })]
            }), (0, pg.jsx)(ap.n, {
              ariaLabel: AU(`${xo}islandsClose`),
              onClick: pU
            })]
          }), (0, pg.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== PU && (0, pg.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Wd(AU, Fd(PU, td(qU)), {
                island: JU
              })
            }), cU && CU.length > 0 && (0, pg.jsx)(Ko, {
              invites: CU,
              actions: hU,
              full: yU,
              maxIslands: aU.baf2IslandsMax,
              waitSeconds: EU.switch,
              focus: QU,
              focused: IU,
              leave: nU,
              declined: UU => {
                bU((uU => new Set(uU).add(UU)))
              },
              t: AU
            }), cU && (0, pg.jsxs)(pg.Fragment, {
              children: [yU && (0, pg.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: AU(`${xo}islandsFull`, {
                  max: String(aU.baf2IslandsMax)
                })
              }), (0, pg.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Wd(AU, jU.key, jU.names)
              }), (0, pg.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [qU.map((UU => {
                  const uU = UU.baf2IslandId;
                  return (0, pg.jsx)(Ao, {
                    card: UU,
                    keepOwn: SU,
                    coopOn: ZU,
                    openSocial: NU,
                    blocked: PU,
                    maxIslands: aU.baf2IslandsMax,
                    serverNowMs: zU,
                    nowMs: oU,
                    actions: hU,
                    full: yU,
                    waits: EU,
                    answered: aU.baf2IslandsAnswered,
                    mode: (null === BU || void 0 === BU ? void 0 : BU.id) === uU ? BU.mode : null,
                    setMode: UU => {
                      KU(null === UU ? null : {
                        id: uU,
                        mode: UU
                      })
                    },
                    pending: dd(xU.get(uU), UU, oU),
                    onSent: (FU, tU) => {
                      LU((aU => {
                        const gU = {
                          atMs: Date.now(),
                          from: UU.baf2IslandName,
                          answer: FU
                        };
                        return new Map(aU).set(uU, tU ? {
                          ...gU,
                          untilGone: tU
                        } : gU)
                      }))
                    },
                    leave: nU,
                    switchTo: () => {
                      dU.send(uu, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: uU
                      }), nU()
                    },
                    t: AU
                  }, uU)
                })), !yU && (0, pg.jsx)(Lo, {
                  cards: qU,
                  activeName: JU,
                  canStart: hU.change,
                  waitSeconds: EU.change,
                  leave: nU,
                  t: AU
                })]
              })]
            })]
          })]
        })
      })
    }
    var bo = FU(4961);
    const qo = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        SF: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Co = Object.keys(qo),
      vo = new Set([...Object.keys(ku), ...[...Gu.Press.recipes, ...Gu["Wire Mill"].recipes].map((UU => UU.output))]),
      io = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      so = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Go = / Bar$|Alloy$/,
      Po = /Porkchop|Beef|Mutton|Venison|Steak/,
      ho = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Eo = (0, tU.memo)((function(UU) {
      let {
        item: uU,
        name: FU,
        amount: tU,
        selected: aU,
        small: gU,
        onPick: pU
      } = UU;
      return (0, pg.jsxs)("button", {
        type: "button",
        className: Na()("Baf2TermTile", {
          On: aU,
          Small: gU
        }),
        "aria-label": `${FU}: ${tU}`,
        "aria-pressed": aU,
        onClick: () => {
          pU(uU)
        },
        children: [(0, pg.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, pg.jsx)(xa.e, {
            itemName: uU,
            amount: 0
          })
        }), (0, pg.jsx)("span", {
          className: "Baf2TermCount",
          children: Fg(tU, 1e4)
        }), !gU && (0, pg.jsx)("span", {
          className: "Baf2TermName",
          children: FU
        })]
      })
    }));

    function yo(UU) {
      let {
        store: uU,
        close: FU,
        send: aU
      } = UU;
      const {
        t: gU
      } = (0, Wa.C)(), {
        isTouchScreen: pU
      } = (0, ga.m)(["isTouchScreen"]);
      ! function(UU) {
        const [uU, FU] = (0, tU.useState)(UU.version);
        (0, tU.useEffect)((() => (FU(UU.version), UU.subscribe((() => {
          FU(UU.version)
        })))), [UU])
      }(uU);
      const [nU, NU] = (0, tU.useState)("all"), [dU, AU] = (0, tU.useState)(!1), [oU, WU] = (0, tU.useState)(""), [KU, xU] = (0, tU.useState)(""), [LU, eU] = (0, tU.useState)(null), [bU, qU] = (0, tU.useState)(!1), [CU, vU, iU] = function() {
        const UU = (0, tU.useRef)(null),
          [uU, FU] = (0, tU.useState)(!1),
          aU = () => {
            const uU = UU.current;
            FU(null !== uU && uU.scrollLeft + uU.clientWidth < uU.scrollWidth - 1)
          };
        return (0, tU.useEffect)(aU), (0, tU.useEffect)((() => {
          const uU = UU.current;
          if (!uU) return;
          const FU = new ResizeObserver(aU);
          return FU.observe(uU), () => {
            FU.disconnect()
          }
        }), []), [UU, uU, aU]
      }(), sU = (0, tU.useMemo)((() => new Map), [gU]), GU = UU => {
        let uU = sU.get(UU);
        return void 0 === uU && (uU = function(UU, uU) {
          const FU = /^(.+) \((.+)\)$/.exec(UU);
          return FU ? uU(FU[2], FU[1]) : UU
        }((0, Ma.g)(gU, UU), ((UU, uU) => gU("buildAFactory2Game:terminalTileKind", {
          kind: UU,
          base: uU
        }))), sU.set(UU, uU)), uU
      }, PU = uU.isReadOnly(), hU = bU && !PU, EU = uU.recent(), yU = uU.items(), cU = KU.trim().toLowerCase(), zU = hU ? uU.heldItems(LU) : ("recent" === nU ? EU : yU).filter((UU => {
        const uU = GU(UU);
        return ("all" === nU || "recent" === nU || function(UU) {
          return ma(UU) ? "farm" : io.test(UU) ? "nuclear" : Go.test(UU) ? "bars" : Po.test(UU) ? "farm" : so.test(UU) ? "SF" : vo.has(UU) ? "parts" : ho.test(UU) ? "farm" : "other"
        }(UU) === nU) && ("" === cU || uU.toLowerCase().includes(cU)) && ("" === oU || uU.toUpperCase().startsWith(oU))
      })), JU = new Set(yU.map((UU => GU(UU).charAt(0).toUpperCase()))), SU = UU => hU ? uU.heldAmount(UU) : uU.amount(UU), ZU = !hU && "recent" !== nU && EU.length > 0, jU = function(UU, uU) {
        return null !== UU && uU.includes(UU) ? UU : null
      }(LU, ZU ? [...zU, ...EU] : zU), QU = null === jU ? 0 : uU.amount(jU), rU = null === jU ? 0 : SU(jU), IU = (0, tU.useCallback)((UU => {
        eU((uU => uU === UU ? null : UU))
      }), []), kU = UU => rU > 0 || hU && null === jU && "fill" === UU && zU.length > 0, BU = hU ? [
        ["one", gU("buildAFactory2Game:terminalStoreOne")],
        ["stack", gU("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", gU(null === jU ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", gU("buildAFactory2Game:terminalTakeOne")],
        ["stack", gU("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", gU("buildAFactory2Game:terminalFill")]
      ], MU = hU ? gU("buildAFactory2Game:terminalStoreEmpty") : "" !== oU ? gU("buildAFactory2Game:terminalEmptyLetter", {
        letter: oU
      }) : "" !== cU ? gU("buildAFactory2Game:terminalEmptySearch", {
        query: KU
      }) : gU("buildAFactory2Game:terminalEmpty");
      return (0, pg.jsx)(tp.c, {
        close: FU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, pg.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              children: [(0, pg.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: gU(uU.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, pg.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, pg.jsx)("span", {
                  className: Na()({
                    Off: hU
                  }),
                  children: gU("buildAFactory2Game:terminalSubtitle", {
                    count: String(uU.siloCount())
                  })
                }), !PU && (0, pg.jsx)("span", {
                  className: Na()({
                    Off: !hU
                  }),
                  children: gU("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !PU && (0, pg.jsx)(bo.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: gU("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: gU("buildAFactory2Game:terminalModeStore")
              }],
              value: hU ? "store" : "take",
              onChange: UU => {
                qU("store" === UU), eU(null)
              },
              ariaLabel: gU("buildAFactory2Game:terminalModes")
            }), (0, pg.jsx)(ap.n, {
              onClick: FU
            })]
          }), (0, pg.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, pg.jsxs)("div", {
              className: Na()("Baf2TermTools", {
                Hidden: hU
              }),
              children: [(0, pg.jsx)("div", {
                ref: CU,
                className: Na()("Baf2TermChips", {
                  MoreRight: vU
                }),
                onScroll: iU,
                children: dU ? (0, pg.jsxs)(pg.Fragment, {
                  children: [(0, pg.jsx)("button", {
                    type: "button",
                    "aria-label": gU("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      AU(!1), WU("")
                    },
                    children: "\u2190"
                  }), [...JU].sort().map((UU => (0, pg.jsx)("button", {
                    type: "button",
                    className: Na()({
                      On: oU === UU
                    }),
                    onClick: () => {
                      WU(oU === UU ? "" : UU)
                    },
                    children: UU
                  }, UU)))]
                }) : (0, pg.jsxs)(pg.Fragment, {
                  children: [(0, pg.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      AU(!0)
                    },
                    children: gU("buildAFactory2Game:terminalLetters")
                  }), Co.map((UU => (0, pg.jsx)("button", {
                    type: "button",
                    className: Na()({
                      On: nU === UU
                    }),
                    onClick: () => {
                      NU(UU)
                    },
                    children: gU(qo[UU])
                  }, UU)))]
                })
              }), !pU && (0, pg.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: KU,
                placeholder: gU("buildAFactory2Game:terminalSearch"),
                "aria-label": gU("buildAFactory2Game:terminalSearch"),
                onChange: UU => {
                  xU(UU.target.value)
                },
                onKeyDown: UU => {
                  UU.stopPropagation()
                }
              }), (0, pg.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": gU("buildAFactory2Game:terminalResort"),
                title: gU("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  uU.resort()
                },
                children: "\u21c5"
              })]
            }), ZU && (0, pg.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, pg.jsx)("span", {
                children: gU(qo.recent)
              }), EU.map((UU => (0, pg.jsx)(Eo, {
                item: UU,
                name: GU(UU),
                amount: uU.amount(UU),
                selected: jU === UU,
                small: !0,
                onPick: IU
              }, UU)))]
            }), (0, pg.jsx)("div", {
              className: "Baf2TermTiles",
              children: zU.length > 0 ? zU.map((UU => (0, pg.jsx)(Eo, {
                item: UU,
                name: GU(UU),
                amount: SU(UU),
                selected: jU === UU,
                onPick: IU
              }, UU))) : (0, pg.jsx)("p", {
                className: "Baf2TermEmpty",
                children: MU
              })
            }), (0, pg.jsxs)("div", {
              className: Na()("Baf2TermActions", {
                Hidden: hU && 0 === zU.length
              }),
              children: [(0, pg.jsx)("span", {
                className: "Baf2TermPicked",
                children: PU ? (0, pg.jsxs)(pg.Fragment, {
                  children: [null !== jU && QU > 0 ? GU(jU) : gU("buildAFactory2Game:terminalVisiting"), (0, pg.jsx)("small", {
                    children: gU("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== jU ? (0, pg.jsxs)(pg.Fragment, {
                  children: [GU(jU), (0, pg.jsx)("small", {
                    children: gU("buildAFactory2Game:terminalStored", {
                      amount: QU.toLocaleString()
                    })
                  })]
                }) : gU(hU ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !PU && BU.map((UU => {
                let [FU, tU] = UU;
                const gU = "fill" === FU ? ap.r : ap.f;
                return (0, pg.jsx)(gU, {
                  className: "Baf2TermTake",
                  disabled: !kU(FU),
                  onClick: () => {
                    (UU => {
                      kU(UU) && aU(null === jU ? uU.putAll() : hU ? uU.put(UU, jU) : uU.take(UU, jU))
                    })(FU)
                  },
                  children: tU
                }, FU)
              }))]
            })]
          })]
        })
      })
    }

    function co(UU) {
      let {
        kind: uU,
        icon: FU,
        label: tU,
        number: aU,
        preview: gU,
        note: pU,
        tone: nU = null,
        share: NU,
        onExplain: dU
      } = UU;
      return (0, pg.jsxs)("button", {
        type: "button",
        className: Na()("NxLane", uU, {
          Warn: "warn" === nU,
          Danger: "danger" === nU
        }),
        onClick: dU,
        children: [(0, pg.jsxs)("span", {
          className: "NxLaneHead",
          children: [FU, (0, pg.jsx)("span", {
            className: "NxLaneLabel",
            children: tU
          })]
        }), (0, pg.jsxs)("span", {
          className: "NxLaneNum",
          children: [aU, gU && (0, pg.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", gU]
          })]
        }), (0, pg.jsx)("span", {
          className: "NxLaneNote",
          children: pU
        }), void 0 !== NU && (0, pg.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, NU)) + "%"
          }
        })]
      })
    }

    function zo(UU) {
      let {
        kind: uU,
        step: FU,
        short: tU,
        planned: aU
      } = UU;
      return (0, pg.jsx)("i", {
        className: Na()("NxPipe", uU, `Step${FU}`, {
          Short: tU,
          Planned: aU
        }),
        "aria-hidden": "true"
      })
    }

    function Jo(UU) {
      let {
        max: uU,
        bands: FU,
        ticks: tU,
        now: aU,
        settle: gU,
        settleTone: pU,
        onExplain: nU
      } = UU;
      const NU = UU => Math.max(0, Math.min(uU, UU)) / uU * 100 + "%";
      let dU = 0;
      return (0, pg.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: nU,
        children: [(0, pg.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [FU.map((UU => {
            const uU = {
              bottom: NU(dU),
              height: `calc(${NU(UU.upTo)} - ${NU(dU)})`
            };
            return dU = UU.upTo, (0, pg.jsx)("i", {
              className: Na()("NxGaugeBand", UU.kind),
              style: uU
            }, UU.kind)
          })), null !== aU && (0, pg.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: NU(aU)
            }
          }), void 0 !== gU && null !== gU && (0, pg.jsx)("i", {
            className: Na()("NxGaugeSettle", {
              Bad: "bad" === pU
            }),
            style: {
              bottom: NU(gU)
            }
          })]
        }), (0, pg.jsx)("span", {
          className: "NxGaugeTicks",
          children: tU.map((UU => (0, pg.jsx)("small", {
            style: {
              bottom: NU(UU)
            },
            children: UU
          }, UU)))
        })]
      })
    }

    function So(UU) {
      const [uU, FU] = (0, tU.useState)(null), [aU, gU] = (0, tU.useState)((() => {
        try {
          return null === window.localStorage.getItem(UU)
        } catch {
          return !1
        }
      })), pU = (0, tU.useRef)(null);
      (0, tU.useEffect)((() => () => {
        null !== pU.current && clearTimeout(pU.current)
      }), []);
      const nU = (0, tU.useCallback)((uU => {
          FU(uU), gU(!1);
          try {
            window.localStorage.setItem(UU, "1")
          } catch {}
          null !== pU.current && clearTimeout(pU.current), pU.current = setTimeout((() => {
            pU.current = null, FU(null)
          }), 5e3)
        }), [UU]),
        NU = (0, tU.useCallback)(((uU, FU) => {
          const tU = `${UU}:${uU}`;
          try {
            if (null !== window.localStorage.getItem(tU)) return;
            window.localStorage.setItem(tU, "1")
          } catch {
            return
          }
          nU(FU)
        }), [nU, UU]);
      return {
        explained: uU,
        hinting: aU,
        explain: nU,
        explainOnce: NU
      }
    }

    function Zo(UU) {
      let {
        text: uU,
        tone: FU,
        explained: tU
      } = UU;
      return (0, pg.jsxs)("p", {
        className: Na()("NxStatus", null === tU ? FU : "Explain"),
        "aria-live": "polite",
        children: [null !== tU && (0, pg.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== tU && void 0 !== tU ? tU : uU]
      })
    }
    const jo = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Qo(UU, uU) {
      const FU = Number(UU[uU]);
      return 1 === FU || 2 === FU || 3 === FU ? FU : 0
    }

    function ro(UU) {
      return !!FN("reactor", UU.baf2RxNeed) || void 0 !== UU.baf2RxLayout && UU.baf2RxNeed.some((UU => {
        let [uU, FU] = UU;
        return FU > 0 && jo.includes(uU)
      }))
    }
    const Io = "buildAFactory2Game:";

    function ko(UU) {
      let {
        status: uU,
        store: FU,
        busy: tU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)();
      return function(UU) {
        return 0 !== (UU.baf2RxFlags & rU) && (!UU.baf2RxFormed || void 0 !== UU.baf2RxLayout)
      }(uU) ? (0, pg.jsx)(ap.r, {
        disabled: !ro(uU) || tU,
        onClick: () => {
          FU.tap("fill", (() => {
            FU.send("fill")
          }))
        },
        children: aU(void 0 !== uU.baf2RxLayout ? `${Io}rxFillLayout` : `${Io}rxFill`)
      }) : null
    }

    function Bo(UU) {
      let {
        status: uU,
        store: FU,
        readOnly: aU,
        bare: gU = !1
      } = UU;
      const {
        t: pU
      } = (0, Wa.C)(), nU = uU.baf2RxLayout, [NU, dU, AU] = uU.baf2RxDims, oU = (0, tU.useMemo)((() => {
        if (void 0 === nU) return 0;
        const UU = Uint8Array.from(nU, ((UU, uU) => Qo(nU, uU)));
        return Sn([NU - 2, dU - 2, AU - 2], UU).max
      }), [nU, NU, dU, AU]);
      return void 0 === nU ? null : (0, pg.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!gU && (0, pg.jsx)("span", {
          className: "Baf2RxHint",
          children: pU(`${Io}rxLayoutLine`, {
            amount: dN(oU)
          })
        }), !aU && (0, pg.jsx)(ap.f, {
          onClick: () => {
            FU.send("layout", 0)
          },
          children: pU(`${Io}rxLayoutHide`)
        })]
      })
    }
    const Mo = "buildAFactory2Game:",
      Xo = {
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

    function Ro(UU) {
      let {
        id: uU,
        title: FU,
        body: tU,
        bodyParams: aU,
        yes: gU,
        cancel: pU,
        confirm: nU
      } = UU;
      const {
        t: NU
      } = (0, Wa.C)();
      return (0, pg.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": uU,
        children: [(0, pg.jsx)("h3", {
          id: uU,
          children: NU(FU)
        }), (0, pg.jsx)("p", {
          children: NU(tU, aU)
        }), (0, pg.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, pg.jsx)(ap.j, {
            onClick: pU,
            children: NU(`${Mo}rxCancel`)
          }), (0, pg.jsx)(ap.W, {
            onClick: nU,
            children: NU(gU)
          })]
        })]
      })
    }

    function fo(UU) {
      const [uU, FU] = (0, tU.useState)((() => UU.get()));
      return (0, tU.useEffect)((() => (FU(UU.get()), UU.subscribe((() => {
        FU(UU.get())
      })))), [UU]), uU
    }

    function Oo(UU) {
      let {
        kind: uU,
        cap: FU,
        busy: aU = !1,
        whyNot: gU = null,
        apart: pU
      } = UU;
      const {
        t: nU
      } = (0, Wa.C)(), [NU, dU] = (0, tU.useState)(!1), AU = null !== gU, oU = (0, tU.useRef)(null);
      if ((0, tU.useEffect)((() => {
          AU && dU(!1)
        }), [AU]), (0, tU.useLayoutEffect)((() => {
          var UU;
          const uU = null === (UU = oU.current) || void 0 === UU ? void 0 : UU.firstElementChild;
          AU ? null === uU || void 0 === uU || uU.setAttribute("aria-disabled", "true") : aU || null === uU || void 0 === uU || uU.removeAttribute("aria-disabled")
        })), !NU || AU) return (0, pg.jsx)("span", {
        ref: oU,
        className: "Baf2RxApartWrap",
        children: (0, pg.jsx)(ap.j, {
          disabled: aU,
          className: Na()({
            Baf2RxNotYet: AU
          }),
          onClick: () => {
            gU ? gU() : dU(!0)
          },
          children: nU(`${Mo}rxApart`)
        })
      });
      const WU = "battery" === uU,
        KU = void 0 === FU ? `${Mo}batApartConfirmBodyPlan` : `${Mo}batApartConfirmBody`;
      return (0, pg.jsx)(Ro, {
        id: `baf2ApartTitle_${uU}`,
        title: WU ? `${Mo}batApartConfirmTitle` : `${Mo}rxApartConfirmTitle`,
        body: WU ? KU : `${Mo}rxApartConfirmBody`,
        bodyParams: void 0 === FU ? void 0 : {
          cap: FU
        },
        yes: `${Mo}rxApart`,
        cancel: () => {
          dU(!1)
        },
        confirm: () => {
          dU(!1), pU()
        }
      })
    }

    function To(UU) {
      let {
        mood: uU,
        big: FU
      } = UU;
      const tU = Xo[uU],
        aU = [];
      return tU.rows.forEach(((UU, uU) => {
        for (let FU = 0; FU < UU.length; FU++) "." !== UU[FU] && aU.push((0, pg.jsx)("rect", {
          x: FU + 1,
          y: uU + 1,
          width: 1,
          height: 1,
          fill: "w" === UU[FU] ? "#8fd3ff" : tU.colour
        }, `${FU},${uU}`))
      })), (0, pg.jsxs)("svg", {
        className: Na()("Baf2RxFace", {
          Big: FU,
          Alarm: "alarm" === uU
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, pg.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, pg.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), aU]
      })
    }

    function Ho(UU) {
      return ug(UU, "+").replace("+", "")
    }

    function mo(UU) {
      let {
        kind: uU,
        dims: FU,
        cap: tU,
        disabled: aU,
        compact: gU,
        resize: pU
      } = UU;
      const {
        t: nU
      } = (0, Wa.C)(), {
        min: NU,
        max: dU
      } = cF(uU), AU = Math.min(tU, dU), oU = [`${Mo}rxWide`, `${Mo}rxTall`, `${Mo}rxDeep`], WU = {
        w: String(FU[0]),
        h: String(FU[1]),
        d: String(FU[2]),
        blocks: String(NN(uU, FU))
      };
      return (0, pg.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, pg.jsx)("div", {
          className: "Baf2RxSteppers",
          children: FU.map(((UU, uU) => {
            const gU = tU => {
                const aU = [FU[0], FU[1], FU[2]];
                aU[uU] = UU + tU, pU(aU)
              },
              WU = UU >= AU;
            return (0, pg.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, pg.jsx)("button", {
                type: "button",
                "aria-label": nU(`${Mo}rxSmaller`),
                disabled: aU || UU <= NU,
                onClick: () => {
                  gU(-1)
                },
                children: "\u2212"
              }), (0, pg.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [UU, (0, pg.jsx)("small", {
                  children: nU(oU[uU])
                })]
              }), (0, pg.jsx)("button", {
                type: "button",
                "aria-label": nU(`${Mo}rxBigger`),
                disabled: aU || WU,
                onClick: () => {
                  gU(1)
                },
                children: WU && tU < dU ? "\ud83d\udd12" : "+"
              })]
            }, oU[uU])
          }))
        }), !gU && (0, pg.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === uU ? nU(`${Mo}rxSizeLine`, {
            ...WU,
            water: String(nN(FU))
          }) : nU(`${Mo}batSizeLine`, WU)
        })]
      })
    }

    function wo(UU) {
      let {
        on: uU,
        label: FU,
        disabled: tU,
        locked: aU,
        pending: gU,
        toggle: pU
      } = UU;
      return (0, pg.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": uU,
        disabled: tU,
        "aria-disabled": aU || void 0,
        className: Na()("Baf2RxSwitch", {
          On: uU,
          Locked: aU,
          Pending: gU
        }),
        onClick: pU,
        children: [(0, pg.jsx)("span", {
          className: "Baf2RxKnob"
        }), FU]
      })
    }
    const Yo = "buildAFactory2Game:",
      Vo = .95;

    function Do(UU, uU) {
      return 0 !== (UU.baf2RxFlags & uU)
    }

    function UW(UU) {
      return "cryo" === UU ? gu.l : gu.m
    }

    function uW(UU) {
      var uU, FU, tU, aU, gU, pU, nU, NU, dU;
      return UU.baf2RxCryo ? {
        ZK: "cryo",
        usePerS: null !== (aU = UU.baf2RxCryoUse) && void 0 !== aU ? aU : 0,
        needPerS: null !== (gU = UU.baf2RxCryoNeed) && void 0 !== gU ? gU : 0,
        inPerS: null !== (pU = UU.baf2RxCryoIn) && void 0 !== pU ? pU : 0,
        stored: null !== (nU = UU.baf2RxCryoStored) && void 0 !== nU ? nU : 0,
        makersShort: null !== (NU = UU.baf2RxMixersShort) && void 0 !== NU ? NU : 0,
        waterBeside: null !== (dU = UU.baf2RxWaterUse) && void 0 !== dU ? dU : 0,
        pct: UU.baf2RxWater
      } : {
        ZK: "water",
        usePerS: null !== (uU = UU.baf2RxWaterUse) && void 0 !== uU ? uU : 0,
        needPerS: null !== (FU = UU.baf2RxWaterNeed) && void 0 !== FU ? FU : 0,
        inPerS: UU.baf2RxWaterIn,
        stored: UU.baf2RxWaterStored,
        makersShort: null !== (tU = UU.baf2RxCondensersShort) && void 0 !== tU ? tU : 0,
        waterBeside: 0,
        pct: UU.baf2RxWater
      }
    }

    function FW(UU) {
      const uU = "running" === UU.baf2RxState || "idle" === UU.baf2RxState;
      return UU.baf2RxFormed && UU.baf2RxTarget !== UU.baf2RxThrottle && uU ? tW(UU, UU.baf2RxTarget) : null
    }

    function tW(UU, uU) {
      const [FU, tU, aU, , , , gU, , pU] = UU.baf2RxStats, nU = Do(UU, jU), NU = uW(UU), dU = NU.pct / 100, {
        gen: AU,
        out: oU,
        load: WU
      } = function(UU, uU, FU, tU) {
        const aU = FU ? Pn : 1,
          gU = Math.min(UU.fuelHeat * aU * Math.max(0, Math.min(1, uU)), UU.size * aU);
        return {
          gen: gU,
          out: gU,
          load: fn(gU, UU.cooling, tU)
        }
      }({
        fuelHeat: FU,
        cooling: tU,
        size: aU
      }, uU / 100, nU, dU), KU = Tn(gU || Jn(...UU.baf2RxDims)), xU = UU.baf2RxHeat, LU = Math.abs(WU - xU), eU = function(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : gu.m;
        const gU = FU ? Pn : 1,
          pU = Math.min(UU.fuelHeat * gU * uU / 100, UU.size * gU),
          nU = pU,
          NU = UU.fuelHeat * gU,
          dU = UU.cooling * Rn(tU.pct / 100),
          AU = NU > 0 && dU < UU.size * gU ? Math.floor(100 * dU / NU) : 100,
          oU = pU * aU - tU.inPerS;
        return {
          out: nU,
          hotAbove: AU >= 100 ? null : Math.max(0, AU),
          waterSecs: tU.pct >= 100 && oU > 1e-6 ? Math.max(0, tU.stored) / oU : null
        }
      }({
        fuelHeat: FU,
        cooling: tU,
        size: aU
      }, uU, nU, {
        pct: NU.pct,
        inPerS: NU.inPerS,
        stored: NU.stored
      }, UW(NU.ZK));
      return {
        pct: uU,
        out: oU,
        coolPerS: AU * UW(NU.ZK),
        pelletsPerMin: pU > 0 ? oU / pU * 60 : 0,
        settle: WU,
        settleS: LU > 2 ? KU * Math.log(LU / 2) : 0,
        overheatS: WU > 100 && xU < 100 ? KU * Math.log((WU - xU) / (WU - 100)) : null,
        hotAbove: eU.hotAbove,
        coolantSecs: eU.waterSecs
      }
    }

    function aW(UU) {
      return UU.baf2RxThrottle <= 0 && "running" !== UU.baf2RxState ? 0 : tW(UU, UU.baf2RxTarget).pelletsPerMin / 60
    }

    function gW(UU, uU) {
      if (UU <= 0 || uU <= 0) return 0;
      const FU = UU / uU;
      return FU < .25 ? 1 : FU < .5 ? 2 : FU < .8 ? 3 : 4
    }

    function pW(UU, uU) {
      const FU = {};
      for (const [tU, aU] of Object.entries(uU.params)) FU[tU] = "time" === tU ? ag(UU, aU) : "amount" === tU ? dN(aU) : String(Math.round(aU));
      return UU(uU.key, FU)
    }

    function nW(UU, uU) {
      return {
        key: `${Yo}${UU}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: uU
      }
    }

    function NW(UU) {
      var uU;
      const FU = Do(UU, jU),
        tU = "running" === UU.baf2RxState,
        aU = Yn(UU),
        gU = UU.baf2RxHeat;
      var pU;
      if (tU && gU > sn) return {
        key: null !== (pU = aU.fix) && void 0 !== pU ? pU : `${Yo}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const nU = tU ? tW(UU, UU.baf2RxTarget).coolantSecs : null,
        NU = "cryo" === uW(UU).ZK;
      if (null !== nU && nU >= 1 && nU <= 30) return nW(NU ? "rxWarnCryo" : "rxWarnWater", "bad");
      const dU = cn(Jn(...UU.baf2RxDims)).waste,
        AU = tU ? tN(UU, dU, aW(UU)).fullInS : null;
      if (null !== AU && AU <= 120 && UU.baf2RxWaste >= .5 * dU) return nW("rxWarnWaste", "warn");
      if (null !== nU && nU >= 1) return nW(NU ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: nU
      });
      const oU = "noWater" === UU.baf2RxState && gU > sn;
      if (UU.baf2RxDamage >= 1 && !oU) return nW("rxDamagedHeals", "warn", {
        pct: UU.baf2RxDamage
      });
      if (UU.baf2RxCryoCut) return nW("rxFix_cryoCut", "warn");
      const WU = uW(UU);
      if ("noWater" === UU.baf2RxState && "cryo" === WU.ZK) return nW("noWater" === UU.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const KU = aU.fix === `${Yo}rxFix_scramCool` || "idle" === UU.baf2RxState && UU.baf2RxTarget <= 0;
      if (KU && UU.baf2RxFuel <= 0) return nW("rxFix_noFuel", "warn");
      if (KU && UU.baf2RxWaterIn <= 0 && (null !== (uU = UU.baf2RxCryoIn) && void 0 !== uU ? uU : 0) <= 0) return nW("rxFix_noWater", "warn");
      const xU = aU.fix === `${Yo}rxFix_scramCool` ? Dn(UU) : null;
      if (null !== xU) return {
        key: xU.key,
        params: {
          amount: xU.amount
        },
        tone: "info"
      };
      if ("running" !== UU.baf2RxState && "idle" !== UU.baf2RxState && null !== aU.fix) return {
        key: aU.fix,
        params: {},
        tone: "scram" === UU.baf2RxState ? "info" : oU ? "bad" : "warn"
      };
      var LU;
      if ("idle" === UU.baf2RxState && UU.baf2RxTarget <= 0) return {
        key: null !== (LU = aU.fix) && void 0 !== LU ? LU : `${Yo}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const eU = UU.baf2RxCryoStarved;
      if ("cryo" === WU.ZK && eU && WU.needPerS > 0 && WU.usePerS < Vo * WU.needPerS) return nW("noWater" === eU ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const bU = "cryo" === WU.ZK,
        qU = WU.needPerS > 0 && WU.usePerS < Vo * WU.needPerS;
      if (bU ? qU || WU.makersShort > 0 && WU.pct < 100 : WU.pct < 100) {
        const uU = bU && qU ? Math.floor(100 * WU.usePerS / WU.needPerS) : Math.min(100, WU.pct);
        if (WU.makersShort > 0) {
          return nW(`${bU?"rxCryoShortLine":"rxWaterShortLine"}${1===WU.makersShort?"One":""}${!bU&&UU.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: uU,
            count: WU.makersShort
          })
        }
        return nW(bU ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: uU
        })
      }
      const CU = function(UU) {
        const [uU, FU, tU] = UU.baf2RxStats, aU = uW(UU), gU = On({
          fuelHeat: uU,
          cooling: FU,
          size: tU
        }, "cryo" === aU.ZK ? gu.d : 1, !0);
        return Math.max(0, gU * UW(aU.ZK) - aU.inPerS)
      }(UU);
      if (FU && CU > 0) return nW("cryo" === WU.ZK ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(CU)
      });
      if (gU >= Mn) return nW("rxHotLine", "warn");
      const vU = tW(UU, UU.baf2RxTarget);
      var iU;
      if (null !== vU.overheatS) return nW("rxWillOverheat", "bad", {
        pct: UU.baf2RxTarget,
        time: vU.overheatS,
        safe: null !== (iU = vU.hotAbove) && void 0 !== iU ? iU : 100
      });
      if (Math.abs(vU.settle - gU) >= 3) return nW("rxSettling", "info", {
        pct: UU.baf2RxTarget,
        heat: Math.round(vU.settle),
        time: vU.settleS
      });
      const sU = Dn(UU);
      if (null !== sU) return {
        key: sU.key,
        params: {
          amount: sU.amount
        },
        tone: "info"
      };
      const GU = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== uU && ("running" !== uU || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === UU.rods ? `${Hn}rxLimitNoRods` : `${Hn}rxLimit_${Bn(UU)}`
      }({
        rods: UU.baf2RxStats[3],
        ...Vn(UU)
      }, UU.baf2RxState, UU.baf2RxOut >= Vo * UU.baf2RxMaxNow, !1);
      if (GU === `${Yo}rxLimit_size`) {
        const [uU, , FU, tU] = UU.baf2RxStats, aU = tU > 0 && uU > 0 ? Math.ceil(FU / (uU / tU) - 1e-9) : tU, gU = UU.baf2RxDims.every((UU => UU >= cF("reactor").max));
        if (aU < tU) return nW(gU ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: aU,
          have: tU
        });
        if (gU) return nW("rxLimit_sizeMax", "info")
      }
      return null !== GU ? {
        key: GU,
        params: {},
        tone: "info"
      } : nW("rxSteady", "ok", {
        pct: UU.baf2RxTarget
      })
    }

    function dW(UU) {
      var uU;
      if (UU.melted) return nW("rxMeltedBody", "bad");
      if (-1 === UU.bad) return nW("rxFix_noRoom", "warn");
      if (UU.bad > 0) return nW(1 === UU.bad ? "rxBadOne" : "rxBad", "warn", {
        count: UU.bad
      });
      if (UU.left > 0) {
        const uU = 1 === UU.left ? "One" : "";
        return nW(UU.canFill ? `rxPlanLeft${uU}` : `rxPlanLeftNoFill${uU}`, "info", {
          count: UU.left
        })
      }
      if (0 === UU.rods) return nW("rxLimitNoRods", "warn");
      const FU = null !== (uU = UU.idle) && void 0 !== uU ? uU : 0;
      return FU > 0 ? nW(1 === FU ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: FU
      }) : nW("rxPlanReady", "ok")
    }

    function AW(UU) {
      return Math.floor(Math.max(0, UU[1] - 1) / 2)
    }

    function oW(UU) {
      if (UU >= jn && UU < Qn) {
        const uU = UU - jn;
        return {
          key: 0 === uU ? `${Yo}rxWhy_rodAlone` : 1 === uU ? `${Yo}rxWhy_rodOne` : `${Yo}rxWhy_rod`,
          params: {
            count: String(uU),
            heat: String(Kn * (1 + xn * uU))
          }
        }
      }
      return UU === Qn ? {
        key: `${Yo}rxWhy_channel`,
        params: {
          amount: String(en)
        }
      } : UU === rn ? {
        key: `${Yo}rxWhy_deadChannel`,
        params: {}
      } : UU === In ? {
        key: `${Yo}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Yo}rxWhy_core`,
        params: {}
      }
    }
    const WW = "buildAFactory2Game:";

    function KW(UU, uU) {
      return 0 !== (UU.baf2RxFlags & uU)
    }

    function xW(UU) {
      let {
        status: uU,
        pending: FU,
        store: tU,
        explain: aU
      } = UU;
      const {
        t: gU
      } = (0, Wa.C)(), pU = KW(uU, ZU), nU = uU.baf2RxTarget, NU = uU.baf2RxThrottle, dU = function(UU) {
        return {
          press: () => {
            UU.throttlePress()
          },
          drag: uU => {
            UU.throttleDrag(uU)
          },
          release: () => {
            UU.throttleRelease()
          }
        }
      }(tU), AU = null === (oU = tW(uU, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, oU - 10),
        red: oU
      };
      var oU;
      return (0, pg.jsxs)("div", {
        className: Na()("Baf2RxThrottle", {
          Off: pU
        }),
        onClick: () => {
          pU && aU(`${WW}rxWhy_startFirst`)
        },
        children: [(0, pg.jsx)("span", {
          className: "HideNarrow",
          children: gU(`${WW}rxThrottle`)
        }), (0, pg.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, pg.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: nU,
            disabled: pU,
            style: pU ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": gU(`${WW}rxThrottle`),
            onPointerDown: () => {
              dU.press();
              const UU = () => {
                window.removeEventListener("pointerup", UU), window.removeEventListener("pointercancel", UU), dU.release()
              };
              window.addEventListener("pointerup", UU), window.addEventListener("pointercancel", UU)
            },
            onKeyUp: dU.release,
            onChange: UU => {
              dU.drag(Number(UU.target.value))
            }
          }), (0, pg.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${AU.amber}%, #ffb020 ${AU.amber}% ${AU.red}%, #ff3b30 ${AU.red}%)`
            },
            "aria-hidden": "true"
          }), (0, pg.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${NU}% + ${8*(1-NU/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, pg.jsxs)("b", {
          children: [`${nU}%`, (0, pg.jsx)("i", {
            className: Na()("Baf2RxPendingDot", {
              On: FU
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function LW(UU) {
      let {
        status: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)(), tU = tW(uU, uU.baf2RxTarget), aU = uW(uU).ZK, gU = FU("cryo" === aU ? `${WW}rxRateCryo` : `${WW}rxRateWater`, {
        rate: Ho(tU.coolPerS)
      }), pU = FU(`${WW}rxChain`, {
        pct: String(uU.baf2RxTarget),
        out: dN(tU.out),
        heat: String(Math.round(tU.settle)),
        coolant: gU
      }), nU = null !== tU.coolantSecs ? tU.coolantSecs >= 1 ? FU("cryo" === aU ? `${WW}rxThrottleCryoOut` : `${WW}rxThrottleWaterOut`, {
        time: ag(FU, tU.coolantSecs)
      }) : FU("cryo" === aU ? `${WW}rxThrottleCryoDry` : `${WW}rxThrottleWaterDry`) : null;
      return (0, pg.jsxs)("p", {
        className: "Baf2RxChain",
        children: [pU, null !== nU ? (0, pg.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", nU]
        }) : (0, pg.jsxs)("span", {
          children: [" \xb7 ", FU(`${WW}rxChainPellets`, {
            amount: AN(tU.pelletsPerMin)
          })]
        })]
      })
    }

    function eW(UU) {
      let {
        view: uU,
        store: FU,
        explain: aU,
        explainOnce: gU
      } = UU;
      const {
        t: pU
      } = (0, Wa.C)(), {
        status: nU
      } = uU, [NU, dU] = (0, tU.useState)(!1), AU = KW(nU, ZU), WU = KW(nU, jU), KU = !KW(nU, IU), xU = nU.baf2RxHeat > 100;
      return (0, pg.jsxs)(pg.Fragment, {
        children: [(0, pg.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, pg.jsx)(xW, {
            status: nU,
            pending: uU.throttlePending,
            store: FU,
            explain: aU
          }), (0, pg.jsx)(wo, {
            on: WU,
            label: WU ? pU(`${WW}rxOdLeft`, {
              time: ag(pU, nU.baf2RxOdLeft)
            }) : pU(`${WW}rxOverdrive`),
            locked: KU,
            pending: 0 !== (uU.pendingFlags & jU),
            toggle: () => {
              KU ? aU(`${WW}rxOverdriveTier`, {
                amount: String(oU(13))
              }) : WU ? FU.setFlag(jU, !1) : uU.odConfirmed ? FU.setFlag(jU, !0) : dU(!0)
            }
          }), AU || uU.startGuard ? (0, pg.jsx)(ap.w, {
            disabled: uU.busy.has("start") || uU.startGuard,
            onClick: () => {
              FU.tap("start", (() => {
                FU.setFlag(ZU, !1)
              }))
            },
            children: pU(uU.startGuard ? `${WW}rxStarting` : `${WW}rxStart`)
          }) : (0, pg.jsx)("span", {
            className: Na()("Baf2RxScram", {
              Pulse: xU
            }),
            children: (0, pg.jsx)(ap.W, {
              onClick: () => {
                FU.shutDown()
              },
              children: pU(`${WW}rxScram`)
            })
          })]
        }), (0, pg.jsx)(LW, {
          status: nU
        }), NU && (0, pg.jsx)(Ro, {
          id: "baf2RxOdTitle",
          title: `${WW}rxOdConfirmTitle`,
          body: `${WW}rxOdConfirmBody`,
          yes: `${WW}rxOdConfirm`,
          cancel: () => {
            dU(!1)
          },
          confirm: () => {
            dU(!1), FU.tap("odConfirm", (() => {
              FU.confirmOverdrive(), FU.setFlag(jU, !0)
            })), gU(`${WW}rxWhy_overdrive`)
          }
        })]
      })
    }

    function bW(UU) {
      let {
        view: uU,
        store: FU,
        keepSize: tU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)(), {
        status: gU
      } = uU;
      return (0, pg.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, pg.jsx)(mo, {
          kind: "reactor",
          dims: uU.dims,
          cap: gU.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: UU => {
            FU.resize(UU)
          }
        }), tU ? (0, pg.jsx)(ap.j, {
          onClick: tU,
          children: aU(`${WW}rxKeepSize`)
        }) : (0, pg.jsxs)(pg.Fragment, {
          children: [(0, pg.jsx)(wo, {
            on: uU.guide,
            label: aU(`${WW}rxGuide`),
            toggle: () => {
              FU.toggleGuide()
            }
          }), KW(gU, BU) && (0, pg.jsx)(wo, {
            on: uU.starter,
            label: aU(`${WW}rxStarter`),
            toggle: () => {
              FU.toggleStarter()
            }
          }), (0, pg.jsx)(ko, {
            status: gU,
            store: FU,
            busy: uU.busy.has("fill")
          })]
        })]
      })
    }

    function qW(UU) {
      let {
        need: uU,
        kind: FU = "reactor",
        explain: tU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)(), gU = uU.length <= 3, pU = uU.reduce(((UU, uU) => {
        let [, FU] = uU;
        return UU + FU
      }), 0);
      return (0, pg.jsxs)("div", {
        className: Na()("Baf2RxParts", {
          Compact: !gU
        }),
        onClick: () => {
          tU("battery" === FU ? `${WW}batWhy_store` : `${WW}rxShellHint`)
        },
        children: [pU > 0 && (0, pg.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === pU ? aU(`${WW}rxBlocksOne`) : aU(`${WW}rxBlocks`, {
            blocks: String(pU)
          })
        }), 0 === uU.length ? (0, pg.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: aU("battery" === FU ? `${WW}batPartsDone` : `${WW}rxShellDone`)
        }) : uN(uU).map((UU => {
          let [uU, FU, tU] = UU;
          const pU = function(UU) {
            const uU = pN[UU];
            if (void 0 === uU) return null;
            const [FU, tU, aU] = aN[uU].colour.map((UU => Math.round(255 * UU)));
            return `rgb(${FU}, ${tU}, ${aU})`
          }(uU);
          return (0, pg.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Ma.g)(aU, uU),
            children: [(0, pg.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === pU ? {
                visibility: "hidden"
              } : {
                background: pU
              },
              title: aU(`${WW}rxShopGhost`)
            }), (0, pg.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, pg.jsx)(xa.e, {
                itemName: uU,
                amount: 0
              })
            }), (0, pg.jsx)("span", {
              className: "Baf2RxChipName",
              children: gU ? `${FU} ${nU=(0,Ma.g)(aU,uU),nU.replace(/^(Reactor|Battery) (?=\S)/,"")}` : FU
            }), tU >= FU ? (0, pg.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, pg.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: gU ? aU(`${WW}rxShopShort`, {
                count: String(FU - tU)
              }) : "\u2212" + (FU - tU)
            })]
          }, uU);
          var nU
        }))]
      })
    }
    const CW = "buildAFactory2Game:";

    function vW(UU) {
      var uU, FU, aU, gU, pU, nU, NU;
      let {
        store: dU,
        close: AU
      } = UU;
      const {
        t: oU
      } = (0, Wa.C)(), WU = ep(), KU = fo(dU), {
        explained: xU,
        explain: LU
      } = So("baf2RxExplained"), eU = (0, tU.useCallback)(((UU, uU) => {
        LU(oU(UU, uU))
      }), [LU, oU]), bU = null === KU || void 0 === KU ? void 0 : KU.status, qU = !0 === (null === bU || void 0 === bU ? void 0 : bU.baf2BatReadOnly), CU = UU => {
        bU && WU.send(JU, SU(bU.baf2BatAt, UU))
      }, [vU, iU, sU] = null !== (uU = null === KU || void 0 === KU ? void 0 : KU.dims) && void 0 !== uU ? uU : [0, 0, 0], GU = dN(null !== (FU = null === KU || void 0 === KU ? void 0 : KU.capacity) && void 0 !== FU ? FU : 0), PU = !0 === (null === bU || void 0 === bU ? void 0 : bU.baf2BatFormed), hU = null !== (aU = null === bU || void 0 === bU ? void 0 : bU.baf2BatStored) && void 0 !== aU ? aU : 0, EU = Math.max(1, null !== (gU = null === bU || void 0 === bU ? void 0 : bU.baf2BatIslandCap) && void 0 !== gU ? gU : 1), yU = Math.min(100, 100 * hU / EU), cU = null === bU || void 0 === bU ? void 0 : bU.baf2BatNetPerS, zU = function(UU, uU, FU) {
        return FU > 0 && uU >= FU ? "full" : void 0 !== UU && UU >= .05 ? "charging" : void 0 !== UU && UU <= -.05 && uU > 0 ? "draining" : "steady"
      }(cU, hU, null !== (pU = null === bU || void 0 === bU ? void 0 : bU.baf2BatIslandCap) && void 0 !== pU ? pU : 0), ZU = null !== (nU = null === bU || void 0 === bU ? void 0 : bU.baf2BatMadePerS) && void 0 !== nU ? nU : 0, jU = null !== (NU = null === bU || void 0 === bU ? void 0 : bU.baf2BatUsedPerS) && void 0 !== NU ? NU : 0;
      let QU, rU = {},
        IU = "info";
      if (bU)
        if (PU) "charging" === zU ? (QU = `${CW}batLine_charging`, rU = {
          time: ag(oU, (EU - hU) / Math.max(.05, null !== cU && void 0 !== cU ? cU : 0))
        }, IU = "ok") : "draining" === zU ? (QU = `${CW}batLine_draining`, rU = {
          time: ag(oU, hU / Math.max(.05, -(null !== cU && void 0 !== cU ? cU : 0)))
        }, IU = "warn") : QU = "full" === zU ? `${CW}batLine_full` : hU <= 0 && jU > 0 ? `${CW}batLine_empty` : `${CW}batLine_steady`;
        else {
          var kU;
          const UU = dW({
            left: bU.baf2BatNeed.reduce(((UU, uU) => {
              let [, FU] = uU;
              return UU + FU
            }), 0),
            bad: bU.baf2BatBad,
            rods: 1,
            canFill: !0 === bU.baf2BatCanFill,
            melted: !1
          });
          QU = UU.key, rU = {
            count: String(null !== (kU = UU.params.count) && void 0 !== kU ? kU : 0)
          }, IU = UU.tone
        }
      else QU = `${CW}batLine_steady`;
      const BU = Math.max(ZU, jU, 1);
      return (0, pg.jsx)(tp.c, {
        close: AU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, pg.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, pg.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, pg.jsx)(xa.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, pg.jsxs)("div", {
                children: [(0, pg.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: oU(`${CW}batTitle`)
                }), bU && (0, pg.jsxs)("p", {
                  className: Na()("Baf2RxSubtitle", {
                    good: PU && "charging" === zU,
                    warn: PU && "draining" === zU
                  }),
                  children: [vU, "\xd7", iU, "\xd7", sU, " \xb7 ", oU(PU ? `${CW}batState_${zU}` : `${CW}rxSubPlanShort`)]
                })]
              })]
            }), (0, pg.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [bU && !qU && (0, pg.jsx)(Oo, {
                kind: "battery",
                cap: PU ? GU : void 0,
                busy: null === KU || void 0 === KU ? void 0 : KU.busy.has("apart"),
                apart: () => {
                  dU.tap("apart", (() => {
                    CU("apart")
                  }))
                }
              }), (0, pg.jsx)(ap.n, {
                onClick: AU
              })]
            })]
          }), KU && bU && (0, pg.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, pg.jsxs)("div", {
              className: Na()("Baf2RxFlow Baf2BatFlow", {
                Plan: !PU
              }),
              children: [(0, pg.jsx)(co, {
                kind: "Power",
                label: oU(`${CW}batMade`),
                number: PU ? `\u26a1 ${dN(ZU)}/s` : "\u2014",
                note: oU(`${CW}batMadeNote`),
                share: PU ? ZU / BU : void 0,
                onExplain: () => {
                  eU(`${CW}batWhy_made`)
                }
              }), (0, pg.jsx)(zo, {
                kind: "Power",
                step: PU ? gW(ZU, BU) : 0,
                planned: !PU
              }), (0, pg.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  eU(`${CW}batWhy_store`)
                },
                children: [(0, pg.jsx)(Jo, {
                  max: 100,
                  bands: [{
                    upTo: PU ? yU : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, pg.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, pg.jsx)("b", {
                    className: "Baf2BatStored",
                    children: PU ? oU(`${CW}batStoredOf`, {
                      amount: dN(hU),
                      cap: dN(bU.baf2BatIslandCap)
                    }) : oU(`${CW}batWillHold`, {
                      cap: GU
                    })
                  }), (0, pg.jsx)("span", {
                    children: oU(`${CW}batAdds`, {
                      cap: GU
                    })
                  }), PU && (0, pg.jsx)("small", {
                    children: oU(`${CW}batBreakNote`, {
                      cap: GU
                    })
                  })]
                })]
              }), (0, pg.jsx)(zo, {
                kind: "Power",
                step: PU ? gW(jU, BU) : 0,
                planned: !PU
              }), (0, pg.jsx)(co, {
                kind: "Power",
                label: oU(`${CW}batUsed`),
                number: PU ? `\u26a1 ${dN(jU)}/s` : "\u2014",
                note: oU(`${CW}batUsedNote`),
                share: PU ? jU / BU : void 0,
                onExplain: () => {
                  eU(`${CW}batWhy_used`)
                }
              })]
            }), (0, pg.jsx)(Zo, {
              text: oU(QU, rU),
              tone: IU,
              explained: xU
            }), qU ? (0, pg.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: oU(`${CW}rxNotYours`)
            }) : !PU && (0, pg.jsxs)(pg.Fragment, {
              children: [(0, pg.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, pg.jsx)(mo, {
                  kind: "battery",
                  dims: KU.dims,
                  cap: bU.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: UU => {
                    dU.resize(UU)
                  }
                }), (0, pg.jsx)(wo, {
                  on: KU.guide,
                  label: oU(`${CW}rxGuide`),
                  toggle: () => {
                    dU.toggleGuide()
                  }
                }), bU.baf2BatCanFill && (0, pg.jsx)(ap.r, {
                  disabled: !FN("battery", bU.baf2BatNeed) || KU.busy.has("fill"),
                  onClick: () => {
                    dU.tap("fill", (() => {
                      CU("fill")
                    }))
                  },
                  children: oU(`${CW}rxFill`)
                })]
              }), (0, pg.jsx)(qW, {
                need: bU.baf2BatNeed,
                kind: "battery",
                explain: eU
              })]
            })]
          })]
        })
      })
    }
    const iW = "buildAFactory2Game:",
      sW = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function GW(UU, uU) {
      return UU === Zn ? null : uU ? "#4a4440" : UU < Qn ? sW[UU - jn] : UU === Qn ? "#3fd0f0" : UU === rn ? "#2c3e4c" : "#55585e"
    }

    function PW(UU) {
      let {
        inner: uU,
        looks: FU,
        layer: tU,
        setLayer: aU,
        glow: gU,
        melted: pU,
        explain: nU
      } = UU;
      const {
        t: NU
      } = (0, Wa.C)(), [dU, AU, oU] = uU, WU = Math.max(0, Math.min(AU - 1, tU)), KU = [];
      for (let LU = 0; LU < oU; LU++)
        for (let UU = 0; UU < dU; UU++) {
          var xU;
          const uU = null !== (xU = FU[(WU * oU + LU) * dU + UU]) && void 0 !== xU ? xU : Zn,
            tU = GW(uU, pU),
            aU = uU >= jn && uU < Qn;
          KU.push(null === tU ? (0, pg.jsx)("circle", {
            cx: UU + .5,
            cy: LU + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${UU},${LU}`) : (0, pg.jsx)("rect", {
            x: UU + .06,
            y: LU + .06,
            width: .88,
            height: .88,
            fill: tU,
            opacity: aU && !pU ? .5 + .5 * gU : 1,
            onClick: UU => {
              UU.stopPropagation();
              const FU = oW(uU);
              nU(FU.key, FU.params)
            }
          }, `${UU},${LU}`))
        }
      return (0, pg.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, pg.jsx)("svg", {
          className: Na()("Baf2RxMapGrid", {
            Melted: pU
          }),
          viewBox: `0 0 ${Math.max(1,dU)} ${Math.max(1,oU)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": NU(`${iW}rxWhy_core`),
          onClick: () => {
            nU(`${iW}rxWhy_core`, {})
          },
          children: KU
        }), AU > 1 && (0, pg.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, pg.jsx)("button", {
            type: "button",
            "aria-label": NU(`${iW}rxLayerDown`),
            disabled: WU <= 0,
            onClick: () => {
              aU(WU - 1)
            },
            children: "\u25bc"
          }), (0, pg.jsxs)("span", {
            children: [(0, pg.jsx)("span", {
              className: "HideNarrow",
              children: NU(`${iW}rxLayer`, {
                n: String(WU + 1),
                of: String(AU)
              })
            }), (0, pg.jsx)("span", {
              className: "ShowNarrow",
              children: NU(`${iW}rxLayerShort`, {
                n: String(WU + 1),
                of: String(AU)
              })
            })]
          }), (0, pg.jsx)("button", {
            type: "button",
            "aria-label": NU(`${iW}rxLayerUp`),
            disabled: WU >= AU - 1,
            onClick: () => {
              aU(WU + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const hW = "buildAFactory2Game:",
      EW = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Gn,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: wn,
        kind: "red"
      }],
      yW = [50, Gn, 100];

    function cW(UU) {
      let {
        stats: uU,
        t: FU,
        explain: tU
      } = UU;
      const aU = Bn(uU),
        gU = Math.max(1, uU.fuelHeat, uU.cooling, uU.size),
        pU = [
          ["fuel", `${hW}rxBarRods`, uU.fuelHeat],
          ["cooling", `${hW}rxBarCooling`, uU.cooling],
          ["size", `${hW}rxBarSize`, uU.size]
        ];
      return (0, pg.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          tU(`${hW}rxWhy_bars`)
        },
        children: [(0, pg.jsx)("span", {
          className: "Baf2RxMostLine",
          children: FU(`${hW}rxMost`, {
            amount: dN(Math.min(uU.fuelHeat, uU.cooling, uU.size))
          })
        }), (0, pg.jsx)("span", {
          className: "Baf2RxMostBars",
          children: pU.map((UU => {
            let [uU, tU, pU] = UU;
            return (0, pg.jsxs)("span", {
              className: Na()("Baf2RxMostBar", uU, {
                Low: uU === aU
              }),
              children: [(0, pg.jsx)("small", {
                children: FU(tU)
              }), (0, pg.jsx)("i", {
                children: (0, pg.jsx)("b", {
                  style: {
                    width: 100 * pU / gU + "%"
                  }
                })
              })]
            }, uU)
          }))
        })]
      })
    }

    function zW(UU) {
      var uU;
      let {
        view: FU,
        heat: aU,
        settle: gU,
        settleLine: pU,
        settleBad: nU,
        explain: NU
      } = UU;
      const {
        t: dU
      } = (0, Wa.C)(), {
        status: AU
      } = FU, oU = AU.baf2RxAt.join(","), [WU, KU] = (0, tU.useState)((() => AW(FU.inner)));
      (0, tU.useEffect)((() => {
        KU(AW(FU.inner))
      }), [oU, FU.inner[1]]);
      const xU = null !== (uU = FU.plan) && void 0 !== uU ? uU : Vn(AU),
        LU = FU.plan ? FU.plan.powerPerUnit : AU.baf2RxStats[8],
        eU = null === aU ? null : "alarm" === (bU = mn(AU)) ? "red" : "hot" === bU ? "hot" : "warm" === bU ? "warm" : "cold";
      var bU;
      const qU = !AU.baf2RxFormed && function(UU, uU) {
          return 0 !== (UU.baf2RxFlags & uU)
        }(AU, QU),
        CU = AU.baf2RxDamage,
        vU = AU.baf2RxDamageTrend;
      return (0, pg.jsxs)("div", {
        className: Na()("Baf2RxCore", null !== eU && void 0 !== eU ? eU : "plan"),
        children: [(0, pg.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, pg.jsx)(PW, {
            inner: FU.inner,
            looks: FU.looks,
            layer: WU,
            setLayer: KU,
            glow: AU.baf2RxFormed ? AU.baf2RxThrottle / 100 : 1,
            melted: qU,
            explain: NU
          }), (0, pg.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              NU(`${hW}rxWhy_heat`)
            },
            children: [null !== aU ? (0, pg.jsxs)(pg.Fragment, {
              children: [(0, pg.jsx)("b", {
                children: dU(`${hW}rxHeatPct`, {
                  pct: String(aU)
                })
              }), (0, pg.jsx)("span", {
                className: Na()("Baf2RxBand", eU),
                children: dU(`${hW}rxBand_${eU}`)
              })]
            }) : (0, pg.jsx)("b", {
              children: dU(`${hW}rxHeat`)
            }), null !== pU && (0, pg.jsx)("span", {
              className: Na()("Baf2RxSettle", {
                Bad: nU
              }),
              children: pU
            }), CU >= 1 && (0, pg.jsxs)("span", {
              className: Na()("Baf2RxDamage", vU),
              children: [dU(`${hW}rxDamageLine`, {
                pct: String(CU)
              }), " \xb7 ", dU(`${hW}rxDamage_${vU}`), (0, pg.jsx)("i", {
                children: (0, pg.jsx)("b", {
                  style: {
                    width: `${Math.min(100,CU)}%`
                  }
                })
              })]
            })]
          }), (0, pg.jsx)(Jo, {
            max: wn,
            bands: EW,
            ticks: yW,
            now: aU,
            settle: gU,
            settleTone: nU ? "bad" : null,
            onExplain: () => {
              NU(`${hW}rxWhy_heat`)
            }
          })]
        }), (0, pg.jsx)(cW, {
          stats: xU,
          t: dU,
          explain: NU
        }), LU > 0 && (0, pg.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            NU(`${hW}rxWhy_perPellet`)
          },
          children: dU(`${hW}rxPerPellet`, {
            amount: dN(LU)
          })
        })]
      })
    }

    function JW(UU, uU) {
      var FU;
      if (!UU.baf2RxStore) return {
        note: uU(`${hW}rxUpTo`, {
          amount: dN(UU.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [tU, aU] = UU.baf2RxStore, gU = aU > 0 ? tU / aU : 0, pU = String(Math.floor(100 * gU)), nU = null !== (FU = UU.baf2RxStoreNetPerS) && void 0 !== FU ? FU : 0, NU = function(UU) {
        var uU, FU;
        const [tU, aU] = null !== (uU = UU.baf2RxStore) && void 0 !== uU ? uU : [0, 0], gU = null !== (FU = UU.baf2RxStoreNetPerS) && void 0 !== FU ? FU : 0;
        return aU > 0 && tU >= aU - 1 ? "running" === UU.baf2RxState ? `${Yo}rxStoreFull` : `${Yo}rxStoreFullOnly` : gU > .05 ? `${Yo}rxStoreLine` : gU < -.05 ? "running" === UU.baf2RxState ? `${Yo}rxStoreUsesMore` : `${Yo}rxStoreDraining` : `${Yo}rxStorePct`
      }(UU);
      return {
        note: uU(NU, NU === `${hW}rxStoreLine` ? {
          pct: pU,
          time: ag(uU, (aU - tU) / nU)
        } : {
          pct: pU
        }),
        share: gU
      }
    }

    function SW(UU) {
      let {
        view: uU,
        explain: FU,
        preview: tU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)(), {
        status: gU
      } = uU, pU = cn(Jn(...uU.dims)), nU = aW(gU), NU = Math.min(Math.round(gU.baf2RxFuel), pU.fuel), dU = "running" === gU.baf2RxState, AU = dU ? gW(gU.baf2RxOut, gU.baf2RxMaxNow) : 0, oU = function(UU, uU, FU) {
        const tU = uW(UU),
          aU = "cryo" === tU.ZK,
          gU = FU ? FU.coolantSecs : tU.pct >= 100 && UU.baf2RxOut >= 1 ? tW(UU, UU.baf2RxThrottle).coolantSecs : null;
        let pU, nU = !1;
        if (tU.pct < 100) {
          const FU = 1 === tU.makersShort,
            gU = !aU && UU.baf2RxCryoOpen ? "OrCryo" : "";
          pU = tU.makersShort > 0 ? uU(aU ? `${hW}rxCryoAddMixer${FU?"":"s"}` : `${hW}rxWaterAddCondenser${FU?"":"s"}${gU}`, {
            count: String(tU.makersShort)
          }) : uU(`${hW}rxWaterNeeds`, {
            rate: Ho(tU.needPerS)
          })
        } else if (null !== gU) pU = uU(`${hW}rxWaterRunsOut`, {
          time: ag(uU, gU)
        });
        else if (tU.waterBeside > 0) pU = uU(`${hW}rxCryoPlusWater`, {
          rate: Ho(tU.waterBeside)
        });
        else {
          const UU = function(UU) {
            return UU.inPerS <= 0 ? "rxWaterNoSupply" : UU.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(tU);
          nU = "rxWaterNoSupply" === UU, pU = uU(`${hW}${UU}`, {
            amount: dN(tU.stored)
          })
        }
        return {
          kind: aU ? "Cryo" : "Water",
          label: uU(aU ? `${hW}rxCryo` : `${hW}rxWater`),
          number: `${Ho(tU.usePerS)}/s`,
          preview: FU ? `${Ho(FU.coolPerS)}/s` : null,
          note: pU,
          tone: "noWater" === UU.baf2RxState ? "danger" : nU ? "warn" : (NU = tU.pct, dU = gU, NU < 100 ? "danger" : null === dU ? null : dU < 300 ? "danger" : "warn"),
          share: tU.pct / 100,
          why: aU ? `${hW}rxWhy_cryo` : `${hW}rxWhy_water`,
          short: tU.pct < 100
        };
        var NU, dU
      }(gU, aU, tU), WU = tN(gU, pU.waste, nU), KU = JW(gU, aU), xU = tW(gU, gU.baf2RxTarget), LU = dU && Math.abs(xU.settle - gU.baf2RxHeat) >= 3, eU = tU ? tU.pelletsPerMin / 60 : null;
      return (0, pg.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, pg.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, pg.jsx)(co, {
            kind: "Fuel",
            label: aU(`${hW}rxFuel`),
            number: String(NU),
            preview: null !== eU && eU > 0 && gU.baf2RxFuel > 0 ? ag(aU, gU.baf2RxFuel / eU) : null,
            note: gU.baf2RxFuel <= 0 ? aU(`${hW}rxFuelEmpty`) : nU > 0 ? aU(`${hW}rxFuelLeft`, {
              time: ag(aU, gU.baf2RxFuel / nU)
            }) : aU(1 === NU ? `${hW}rxFuelPellet` : `${hW}rxFuelPellets`),
            tone: "noFuel" === gU.baf2RxState ? "danger" : gU.baf2RxFuel < 2 ? "warn" : null,
            share: gU.baf2RxFuel / pU.fuel,
            onExplain: () => {
              FU(`${hW}rxWhy_fuel`)
            }
          }), (0, pg.jsx)(co, {
            kind: oU.kind,
            label: oU.label,
            number: oU.number,
            preview: oU.preview,
            note: oU.note,
            tone: oU.tone,
            share: oU.share,
            onExplain: () => {
              FU(oU.why)
            }
          })]
        }), (0, pg.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, pg.jsx)(zo, {
            kind: "Fuel",
            step: AU,
            short: "noFuel" === gU.baf2RxState
          }), (0, pg.jsx)(zo, {
            kind: oU.kind,
            step: AU,
            short: oU.short || "noWater" === gU.baf2RxState
          })]
        }), (0, pg.jsx)(zW, {
          view: uU,
          heat: gU.baf2RxHeat,
          settle: Math.min(wn, xU.settle),
          settleLine: LU ? aU(`${hW}rxHeatSettles`, {
            pct: String(Math.round(xU.settle)),
            time: ag(aU, xU.settleS)
          }) : null,
          settleBad: xU.settle > 100,
          explain: FU
        }), (0, pg.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, pg.jsx)(zo, {
            kind: "Power",
            step: AU
          }), (0, pg.jsx)(zo, {
            kind: "Waste",
            step: dU && gU.baf2RxFuel - gU.baf2RxPu > 0 ? AU : 0,
            short: WU.full
          })]
        }), (0, pg.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, pg.jsx)(co, {
            kind: "Power",
            label: aU(`${hW}rxPowerOut`),
            number: `\u26a1 ${dN(gU.baf2RxOut)}/s`,
            preview: tU ? dN(tU.out) : null,
            note: KU.note,
            share: KU.share,
            onExplain: () => {
              FU(`${hW}rxWhy_power`)
            }
          }), (0, pg.jsx)(co, {
            kind: "Waste",
            label: aU(`${hW}rxWaste`),
            number: `${Math.floor(gU.baf2RxWaste)}/${pU.waste}`,
            note: WU.full ? aU(`${hW}rxWasteFull`) : null !== WU.fullInS ? aU(`${hW}rxWasteFullIn`, {
              time: ag(aU, WU.fullInS)
            }) : aU(`${hW}rxWasteSpent`),
            tone: "wasteFull" === gU.baf2RxState ? "danger" : WU.full ? "warn" : null,
            share: gU.baf2RxWaste / pU.waste,
            onExplain: () => {
              FU(`${hW}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function ZW(UU) {
      let {
        view: uU,
        explain: FU
      } = UU;
      const {
        t: tU
      } = (0, Wa.C)(), aU = uU.plan;
      if (!aU) return null;
      const gU = aU.fuelHeat <= 0 ? null : aU.cooling > 0 ? Math.min(wn, 100 * aU.fuelHeat / aU.cooling) : wn,
        pU = tU(`${hW}rxPlanAtFull`);
      return (0, pg.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, pg.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, pg.jsx)(co, {
            kind: "Fuel",
            label: tU(`${hW}rxFuel`),
            number: tU(`${hW}rxPlanPerMin`, {
              amount: AN(aU.pelletsPerMin)
            }),
            note: tU(`${hW}rxPlanPellets`),
            onExplain: () => {
              FU(`${hW}rxWhy_fuel`)
            }
          }), (0, pg.jsx)(co, {
            kind: "Water",
            label: tU(`${hW}rxWater`),
            number: `${Ho(aU.waterPerS)}/s`,
            note: uU.status.baf2RxCryoOpen && aU.waterPerS > 0 ? tU(`${hW}rxPlanOrCryo`, {
              rate: Ho(On(aU, gu.d) * gu.l)
            }) : pU,
            onExplain: () => {
              FU(`${hW}rxWhy_water`)
            }
          })]
        }), (0, pg.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, pg.jsx)(zo, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, pg.jsx)(zo, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, pg.jsx)(zW, {
          view: uU,
          heat: null,
          settle: gU,
          settleLine: null === gU ? null : tU(`${hW}rxPlanHeat`, {
            pct: String(Math.round(gU))
          }),
          settleBad: null !== gU && gU > 100,
          explain: FU
        }), (0, pg.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, pg.jsx)(zo, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, pg.jsx)(zo, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, pg.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, pg.jsx)(co, {
            kind: "Power",
            label: tU(`${hW}rxPowerOut`),
            number: `\u26a1 ${dN(aU.max)}/s`,
            note: pU,
            onExplain: () => {
              FU(`${hW}rxWhy_power`)
            }
          }), (0, pg.jsx)(co, {
            kind: "Waste",
            label: tU(`${hW}rxWaste`),
            number: tU(`${hW}rxPlanPerMin`, {
              amount: AN(aU.pelletsPerMin)
            }),
            note: tU(`${hW}rxWasteSpent`),
            onExplain: () => {
              FU(`${hW}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const jW = "buildAFactory2Game:";

    function QW(UU, uU) {
      return 0 !== (UU.baf2RxFlags & uU)
    }

    function rW(UU) {
      var uU, FU;
      let {
        store: aU,
        close: gU
      } = UU;
      const {
        t: pU
      } = (0, Wa.C)(), nU = fo(aU), {
        explained: NU,
        hinting: dU,
        explain: AU,
        explainOnce: oU
      } = So("baf2RxExplained"), WU = (0, tU.useCallback)(((UU, uU) => {
        AU(pU(UU, uU))
      }), [AU, pU]), KU = (0, tU.useCallback)(((UU, uU) => {
        oU(UU, pU(UU, uU))
      }), [oU, pU]), [xU, LU] = (0, tU.useState)(!1), [eU, bU] = (0, tU.useState)(!1), qU = null === nU || void 0 === nU ? void 0 : nU.status, CU = null === qU || void 0 === qU ? void 0 : qU.baf2RxAt.join(","), vU = !0 === (null === qU || void 0 === qU ? void 0 : qU.baf2RxFormed);
      (0, tU.useEffect)((() => {
        bU(!1), LU(!1)
      }), [CU, vU]), (0, tU.useEffect)((() => () => {
        aU.closed()
      }), [aU]);
      const iU = void 0 !== qU && QW(qU, kU),
        sU = qU ? vU ? mn(qU) : null !== nU && void 0 !== nU && nU.plan ? function(UU, uU) {
          if (UU <= 0) return "off";
          if (uU <= 0) return "alarm";
          const FU = 100 * UU / uU;
          return FU < 50 ? "calm" : FU < Mn ? "warm" : FU <= 100 ? "hot" : "alarm"
        }(nU.plan.fuelHeat, nU.plan.cooling) : "off" : "off",
        GU = qU ? Yn(qU) : null,
        PU = nU ? vU ? NW(nU.status) : function(UU) {
          var uU, FU;
          const {
            status: tU
          } = UU;
          return dW({
            left: tU.baf2RxNeed.reduce(((UU, uU) => {
              let [, FU] = uU;
              return UU + FU
            }), 0),
            bad: tU.baf2RxBad,
            rods: null !== (uU = null === (FU = UU.plan) || void 0 === FU ? void 0 : FU.rods) && void 0 !== uU ? uU : 0,
            canFill: QW(tU, rU),
            melted: QW(tU, QU),
            idle: UU.looks.reduce(((UU, uU) => UU + (uU === rn ? 1 : 0)), 0)
          })
        }(nU) : null,
        hU = dU && null !== PU && ("ok" === PU.tone || "info" === PU.tone),
        EU = qU ? function(UU) {
          const uU = 0 !== (UU.baf2RxFlags & ZU),
            FU = UU.baf2RxHeat < hn;
          return 0 !== (UU.baf2RxFlags & QU) || FU && (uU || !UU.baf2RxFormed) ? null : UU.baf2RxFormed && !uU ? {
            key: `${Hn}rxApartScram`,
            params: {}
          } : {
            key: `${Hn}rxApartCooling`,
            params: {
              pct: String(hn)
            }
          }
        }(qU) : null,
        [yU, cU, zU] = null !== (uU = null === nU || void 0 === nU ? void 0 : nU.dims) && void 0 !== uU ? uU : [0, 0, 0],
        JU = `${yU}\xd7${cU}\xd7${zU}`;
      return (0, pg.jsx)(tp.c, {
        close: gU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, pg.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, pg.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, pg.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, pg.jsx)(To, {
                mood: sU
              }), (0, pg.jsxs)("div", {
                children: [(0, pg.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: pU(`${jW}rxTitle`)
                }), nU && (0, pg.jsxs)("p", {
                  className: Na()("Baf2RxSubtitle", vU && (null === GU || void 0 === GU ? void 0 : GU.tone)),
                  children: [vU && !iU ? (0, pg.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": pU(`${jW}rxChangeSize`),
                    onClick: () => {
                      if (!qU) return;
                      const UU = QW(qU, ZU);
                      var uU;
                      (uU = {
                        scram: UU,
                        heat: qU.baf2RxHeat
                      }).scram && uU.heat < hn ? LU(!0) : WU(UU ? `${jW}rxResizeCooling` : `${jW}rxResizeHot`, {
                        pct: String(hn)
                      })
                    },
                    children: [JU, " \u270e"]
                  }) : JU, " \xb7 ", pU(vU ? null !== (FU = null === GU || void 0 === GU ? void 0 : GU.label) && void 0 !== FU ? FU : `${jW}rxState_running` : `${jW}rxSubPlanShort`)]
                })]
              })]
            }), (0, pg.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [nU && !iU && (0, pg.jsx)(Oo, {
                kind: "reactor",
                busy: nU.busy.has("apart"),
                whyNot: EU ? () => {
                  WU(EU.key, EU.params)
                } : null,
                apart: () => {
                  aU.tap("apart", (() => {
                    aU.send("apart")
                  }))
                }
              }), (0, pg.jsx)(ap.n, {
                onClick: gU
              })]
            })]
          }), nU && PU && (0, pg.jsxs)("div", {
            className: "Baf2RxBody",
            children: [vU ? (0, pg.jsx)(SW, {
              view: nU,
              explain: WU,
              preview: FW(nU.status)
            }) : (0, pg.jsx)(ZW, {
              view: nU,
              explain: WU
            }), (0, pg.jsx)(Zo, {
              text: hU ? `${pW(pU,PU)} ${pU(`${jW}rxTapHint`)}` : pW(pU, PU),
              tone: PU.tone,
              explained: NU
            }), iU ? (0, pg.jsxs)(pg.Fragment, {
              children: [(0, pg.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: pU(`${jW}rxNotYours`)
              }), (0, pg.jsx)(Bo, {
                status: nU.status,
                store: aU,
                readOnly: !0
              })]
            }) : vU && !eU ? (0, pg.jsxs)(pg.Fragment, {
              children: [(0, pg.jsx)(eW, {
                view: nU,
                store: aU,
                explain: WU,
                explainOnce: KU
              }), void 0 !== nU.status.baf2RxLayout && ro(nU.status) && (0, pg.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, pg.jsx)(Bo, {
                  status: nU.status,
                  store: aU,
                  readOnly: !1,
                  bare: !0
                }), (0, pg.jsx)(ko, {
                  status: nU.status,
                  store: aU,
                  busy: nU.busy.has("fill")
                })]
              })]
            }) : (0, pg.jsxs)(pg.Fragment, {
              children: [(0, pg.jsx)(bW, {
                view: nU,
                store: aU,
                keepSize: vU ? () => {
                  bU(!1)
                } : void 0
              }), UN(nU.dims, nU.status.baf2RxDims) && (0, pg.jsx)(qW, {
                need: nU.status.baf2RxNeed,
                explain: WU
              }), (0, pg.jsx)(Bo, {
                status: nU.status,
                store: aU,
                readOnly: !1
              })]
            }), xU && (0, pg.jsx)(Ro, {
              id: "baf2ResizeTitle",
              title: `${jW}rxResizeConfirmTitle`,
              body: `${jW}rxResizeConfirmBody`,
              yes: `${jW}rxChangeSize`,
              cancel: () => {
                LU(!1)
              },
              confirm: () => {
                LU(!1), bU(!0)
              }
            })]
          })]
        })
      })
    }
    class IW {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(UU) {
        this.view = UU;
        for (const uU of this.listeners) uU()
      }
      get() {
        return this.view
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    }

    function kW(UU) {
      let {
        requests: uU,
        store: FU,
        power: aU,
        water: gU,
        reactor: pU,
        battery: nU,
        collider: NU,
        terminal: dU,
        quests: AU,
        tutorial: oU,
        close: WU,
        leave: KU,
        askIslands: xU,
        showCore: LU,
        openSocial: eU
      } = UU;
      const {
        userContext: bU
      } = (0, An.b)(), qU = dn.featureFlags.useSocialFeatures && bU.isLoggedIn(), [CU, vU] = (0, tU.useState)((() => FU.get()));
      (0, tU.useEffect)((() => FU.subscribe((() => {
        vU(FU.get())
      }))), [FU]);
      const iU = "islands" === (null === CU || void 0 === CU ? void 0 : CU.kind) ? CU.backToCore : void 0;
      return (0, pg.jsxs)(Op, {
        requests: uU,
        children: ["core" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(HA, {
          view: CU.core,
          close: WU,
          askIslands: xU
        }), "dropMap" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(VA, {
          message: CU.dropMap,
          quests: AU,
          close: WU,
          leave: KU
        }), "islands" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(eo, {
          message: CU.islands,
          arrivedAtMs: CU.arrivedAtMs,
          close: iU ? () => {
            LU(iU)
          } : WU,
          leave: KU,
          openSocial: qU ? eU : null
        }), "quests" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(WA, {
          store: AU,
          tutorial: oU,
          close: WU
        }), "transfer" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(jd, {
          message: CU.transfer,
          arrivedAtMs: CU.arrivedAtMs,
          close: WU,
          leave: KU
        }), "power" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(Wp, {
          store: aU,
          close: WU
        }), "water" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(lp, {
          store: gU,
          close: WU
        }), "reactor" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(rW, {
          store: pU,
          close: WU
        }), "battery" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(vW, {
          store: nU,
          close: WU
        }), "collider" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(HN, {
          store: NU,
          close: WU
        }), "terminal" === (null === CU || void 0 === CU ? void 0 : CU.kind) && (0, pg.jsx)(yo, {
          store: dU,
          close: WU,
          send: UU => {
            uU.send(pu, UU)
          }
        })]
      })
    }
    var BW = FU(41820);

    function MW(UU, uU) {
      return UU.distSq - uU.distSq
    }
    class XW {
      constructor() {
        this.list = [], this.pool = []
      }
      add(UU, uU, FU, tU) {
        let aU = this.pool[this.list.length];
        aU || (aU = {
          x: 0,
          y: 0,
          distSq: 0,
          element: uU,
          liftRem: FU,
          dot: tU
        }, this.pool.push(aU)), aU.x = UU.x, aU.y = UU.y, aU.distSq = UU.distSq, aU.element = uU, aU.liftRem = FU, aU.dot = tU, this.list.push(aU)
      }
    }
    class RW {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = UU, this.sizes = new WeakMap, this.observer = new ResizeObserver((UU => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const uU of UU) {
            const UU = uU.borderBoxSize[0];
            "dot" !== uU.target.dataset.crowded && 0 !== UU.inlineSize && 0 !== UU.blockSize && this.sizes.set(uU.target, {
              width: UU.inlineSize,
              height: UU.blockSize
            })
          }
        })), this.remPx = 16, this.oo = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.eC = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.eC)
      }
      observe(UU) {
        this.observer.observe(UU)
      }
      unobserve(UU) {
        this.observer.unobserve(UU)
      }
      run(UU) {
        const uU = UU.list;
        uU.sort(MW);
        const FU = this.pxPerVw,
          tU = this.pxPerVh;
        this.oo.length = 0, this.hud && this.oo.push(...this.hud.boxes(performance.now()));
        for (const gU of uU) {
          var aU;
          const UU = this.sizes.get(gU.element);
          let uU = "no";
          if (UU && UU.width > 0) {
            const aU = gU.x * FU,
              pU = gU.y * tU - gU.liftRem * this.remPx;
            this.fit(aU, pU, UU.width, UU.height) || (uU = gU.dot && this.fit(aU, pU, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (aU = gU.element.dataset.crowded) && void 0 !== aU ? aU : "no") !== uU && ("no" === uU ? delete gU.element.dataset.crowded : gU.element.dataset.crowded = uU), "hidden" !== uU && (0, BW.e)(gU.element, gU.x, gU.y)
        }
        uU.length = 0
      }
      fit(UU, uU, FU, tU) {
        const aU = UU - FU / 2,
          gU = UU + FU / 2,
          pU = uU - tU,
          nU = this.oo;
        for (let NU = 0; NU < nU.length; NU += 4)
          if (aU < nU[NU + 1] - 2 && gU > nU[NU] + 2 && pU < nU[NU + 3] - 2 && uU > nU[NU + 2] + 2) return !1;
        return nU.push(aU, gU, pU, uU), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.eC)
      }
    }
    const fW = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class lW {
      constructor() {
        this.cards = fW.map((UU => document.getElementsByClassName(UU))), this.watched = fW.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(UU) {
        UU - this.refreshedAt > 1e3 && (this.refreshedAt = UU, this.stale = !0);
        for (let FU = 0; FU < this.cards.length; FU++) {
          var uU;
          const UU = null !== (uU = this.cards[FU][0]) && void 0 !== uU ? uU : null;
          UU !== this.watched[FU] && this.watch(FU, UU)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let UU = 0; UU < this.watched.length; UU++) this.watch(UU, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const UU = this.list;
        UU.length = 0;
        for (const uU of this.watched) {
          if (!uU || uU.closest(".NoRoom")) continue;
          const FU = uU.getBoundingClientRect();
          let tU = FU.top,
            aU = FU.bottom;
          if (uU === this.watched[0] && this.hud) {
            const UU = this.hud.getBoundingClientRect();
            tU = Math.max(tU, UU.top), aU = Math.min(aU, UU.bottom)
          }
          FU.width > 0 && aU > tU && UU.push(FU.left, FU.right, tU, aU)
        }
      }
      watch(UU, uU) {
        const FU = this.watched[UU];
        var tU, aU;
        (FU && this.sizes.unobserve(FU), this.watched[UU] = uU, this.stale = !0, uU && this.sizes.observe(uU), 0 === UU) && (null === (tU = this.hud) || void 0 === tU || tU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (aU = null === uU || void 0 === uU ? void 0 : uU.closest(".Baf2QuestHud")) && void 0 !== aU ? aU : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var OW = FU(41829);
    class TW {
      constructor(UU) {
        this.onElement = UU, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(UU) {
        const uU = [];
        for (let FU = 0; FU + 4 < UU.length; FU += 5) {
          const tU = [UU[FU], UU[FU + 1], UU[FU + 2]];
          uU.push({
            key: tU.join(","),
            pos: tU,
            status: Ot[UU[FU + 3]],
            kind: bu[UU[FU + 4]]
          })
        }
        this.markers = uU, this.keys = new Set(uU.map((UU => {
          let {
            key: uU
          } = UU;
          return uU
        }))), this.notify()
      }
      covers(UU) {
        return this.keys.has(UU)
      }
      get() {
        return this.markers
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      bind(UU) {
        let uU = this.refs.get(UU);
        return uU || (uU = uU => {
          const FU = this.elements.get(UU);
          var tU, aU;
          FU && (null === (tU = this.onElement) || void 0 === tU || tU.call(this, FU, !1));
          uU ? (this.elements.set(UU, uU), null === (aU = this.onElement) || void 0 === aU || aU.call(this, uU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
        }, this.refs.set(UU, uU)), uU
      }
      onAfterRender(UU, uU, FU) {
        for (const tU of this.markers) {
          const aU = this.elements.get(tU.key);
          if (!aU) continue;
          const gU = (0, OW.e)(aU, UU, uU, tU.pos, 1.05, 24);
          gU && FU.add(gU, aU, .45, !0)
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }
    const HW = {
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
    const mW = (0, tU.memo)((function(UU) {
        let {
          status: uU,
          kind: FU,
          bindRef: tU
        } = UU;
        const {
          t: aU
        } = (0, Wa.C)(), gU = function(UU, uU) {
          var FU;
          if ("noFuel" === UU) {
            var tU, aU;
            const UU = null === (tU = Gu[uU]) || void 0 === tU || null === (aU = tU.fuels) || void 0 === aU ? void 0 : aU.find((UU => Tu.includes(UU)));
            return null !== UU && void 0 !== UU ? UU : HW.noFuel
          }
          return void 0 !== (null === (FU = Gu[uU]) || void 0 === FU ? void 0 : FU.cryoMade) ? "noOutlet" === UU ? "Fluid Pipe" : "noInput" === UU ? "Biomass" : HW[UU] : HW[UU]
        }(uU, FU);
        return (0, pg.jsxs)("div", {
          className: Na()("Baf2StallMarker", uU),
          ref: tU,
          hidden: !0,
          children: [gU && (0, pg.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, pg.jsx)(xa.e, {
              itemName: gU,
              amount: 0
            })
          }), (0, pg.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === uU ? "?" : "!"
          }), (0, pg.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: aU(`buildAFactory2Game:stallTag_${uU}`)
          })]
        })
      })),
      wW = (0, tU.memo)((function(UU) {
        let {
          controller: uU
        } = UU;
        const [FU, aU] = (0, tU.useState)((() => uU.get()));
        return (0, tU.useEffect)((() => (aU(uU.get()), uU.subscribe((() => {
          aU(uU.get())
        })))), [uU]), (0, pg.jsx)("div", {
          className: "Baf2StallMarkers",
          children: FU.map((UU => (0, pg.jsx)(mW, {
            status: UU.status,
            kind: UU.kind,
            bindRef: uU.bind(UU.key)
          }, UU.key)))
        })
      })),
      YW = gF.h + 150;
    class VW {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(UU, uU) {
        const FU = uU - UU;
        null === this.offset || FU < this.offset ? this.offset = FU : this.offset = Math.min(FU, this.offset + .02 * (uU - this.sampledAt)), this.sampledAt = uU
      }
      toLocal(UU) {
        var uU;
        return UU + (null !== (uU = this.offset) && void 0 !== uU ? uU : 0) + YW
      }
    }
    var DW = FU(41837);
    const UK = 15 * Math.PI / 180,
      uK = Math.SQRT2,
      FK = [4, 2];

    function tK(UU, uU) {
      const FU = [1 / 0, 1 / 0, 1 / 0],
        tU = [-1 / 0, -1 / 0, -1 / 0];
      for (const NU of UU)
        for (let UU = 0; UU < 3; UU++) FU[UU] = Math.min(FU[UU], NU[UU]), tU[UU] = Math.max(tU[UU], NU[UU]);
      const aU = (FU[0] + tU[0]) / 2,
        gU = (FU[1] + tU[1]) / 2,
        pU = (FU[2] + tU[2]) / 2;
      let nU = 0;
      for (const NU of UU) nU = Math.max(nU, Math.hypot(NU[0] - aU, NU[1] - gU, NU[2] - pU));
      return {
        x: aU,
        y: gU,
        z: pU,
        r: nU + uU
      }
    }

    function aK(UU, uU, FU) {
      const tU = uU.x - UU.x,
        aU = uU.y - UU.y,
        gU = uU.z - UU.z,
        pU = Math.sqrt(tU * tU + aU * aU + gU * gU);
      if (pU <= uU.r + 8) return 1;
      const nU = uU.r / pU,
        NU = Math.sqrt(1 - nU * nU),
        dU = NU < -UU.cosHalf,
        AU = (tU * UU.dx + aU * UU.dy + gU * UU.dz) / pU;
      if (!dU && AU < UU.cosHalf * NU - UU.sinHalf * nU) return 0;
      const oU = FU * uK * UU.frameMs * UU.pxPerBlock / (pU - uU.r);
      for (let WU = 0; WU < FK.length; WU++)
        if (oU * FK[WU] <= 1) return FK[WU];
      return 1
    }

    function gK(UU, uU) {
      return {
        name: UU,
        at: uU,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const pK = [0, 0, 0];

    function nK(UU, uU, FU) {
      let [, tU, aU, gU, pU, nU] = uU;
      const NU = gF.f * (null !== pU && void 0 !== pU ? pU : 1),
        dU = [];
      for (let KU = 0; KU < tU.length; KU += 3) dU.push([tU[KU] + .5, tU[KU + 1] + .65, tU[KU + 2] + .5]);
      const AU = [];
      for (let KU = 0; KU < dU.length - 1; KU++) {
        const [UU, uU] = [dU[KU], dU[KU + 1]];
        AU.push([(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2])
      }
      const oU = dU.slice(1, -1),
        WU = new Uint8Array(oU.length);
      for (const KU of null !== nU && void 0 !== nU ? nU : []) WU[KU >> 1] |= 1 & KU ? 2 : 1;
      return {
        island: UU,
        length: oU.length,
        loop: gU,
        cellsPerMs: NU,
        edges: AU,
        ze: oU,
        bounds: tK([...AU, ...oU], .3),
        changed: !0,
        culled: !1,
        hide: WU,
        items: aU.map((UU => {
          let [uU, tU] = UU;
          return gK(uU, (0, gF.y)(uU, tU, FU, NU).at)
        }))
      }
    }

    function NK(UU, uU) {
      const {
        items: FU
      } = UU;
      if (0 === FU.length) return;
      const tU = UU.length / UU.cellsPerMs,
        aU = Math.floor((uU - FU[0].at) / tU) - 1;
      if (aU > 0)
        for (const gU of FU) gU.at += aU * tU
    }

    function dK(UU, uU) {
      const FU = Math.min(Math.floor(uU), UU.length - 1),
        tU = UU.hide[FU];
      return 0 !== tU && 0 !== (tU & (uU - FU < .5 ? 1 : 2))
    }

    function AK(UU, uU) {
      const FU = Math.min(Math.floor(uU), UU.length - 1),
        tU = uU - FU,
        aU = tU < .5,
        gU = aU ? UU.edges[FU] : UU.ze[FU],
        pU = aU ? UU.ze[FU] : UU.edges[FU + 1],
        nU = aU ? 2 * tU : 2 * tU - 1;
      pK[0] = gU[0] + (pU[0] - gU[0]) * nU, pK[1] = gU[1] + (pU[1] - gU[1]) * nU, pK[2] = gU[2] + (pU[2] - gU[2]) * nU
    }
    const oK = Math.PI / 4;
    class WK {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new VW, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.eC = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(UU) {
        const uU = performance.now();
        this.clock.sample(UU.baf2BeltLinesAt, uU), this.queue(UU.baf2BeltLinesAt, UU, 0, null, null, 0), this.applyDue(uU)
      }
      onMoves(UU) {
        const uU = performance.now(),
          FU = UU.baf2BeltMovesAt;
        this.clock.sample(FU, uU);
        for (const [tU, aU, gU, pU] of UU.baf2BeltMoveList) null === aU ? this.queue(FU - gU, null, tU, null, null, null !== pU && void 0 !== pU ? pU : 0) : this.queue(FU - gU, null, tU, aU, null !== pU && void 0 !== pU ? pU : null, 0);
        this.applyDue(uU)
      }
      start(UU) {
        this.pool = new DW.c(UU, {
          scale: .3,
          yaw: oK
        }, 64), this.eC(), window.addEventListener("resize", this.eC)
      }
      onAfterRender(UU) {
        const {
          pool: uU
        } = this;
        if (!uU) return;
        const FU = performance.now(),
          tU = FU - this.lastRenderAt;
        this.lastRenderAt = FU, tU < 100 && (this.frameMs += .1 * (tU - this.frameMs));
        const aU = FU + this.frameMs;
        this.applyDue(aU);
        const gU = UU.cameraPosition,
          pU = uU.follow(gU);
        this.setView(UU, gU);
        const nU = this.frame++;
        for (let NU = 0; NU < this.shown.length; NU++) {
          const UU = this.shown[NU],
            FU = aK(this.view, UU.bounds, UU.cellsPerMs),
            tU = UU.culled && 0 !== FU;
          if (UU.culled = 0 === FU, !pU && !UU.changed && !tU && (0 === FU || (nU + NU) % FU !== 0)) continue;
          UU.changed = !1, UU.loop && (NK(UU, aU), (0, gF.s)(UU.items, UU.length, aU, UU.cellsPerMs));
          let gU = UU.length;
          for (let nU = 0; nU < UU.items.length; nU++) {
            const FU = UU.items[nU],
              tU = (0, gF.z)(FU.at, gU, aU, UU.cellsPerMs);
            if (gU = tU - gF.n, dK(UU, tU)) {
              null === FU.kind || FU.hidden || (FU.kind.hide(FU.slot), FU.hidden = !0);
              continue
            }
            let NU = FU.kind;
            if (null === NU) {
              if (NU = uU.kindOf(FU.name), null === NU) continue;
              FU.kind = NU, FU.slot = NU.take(), FU.hidden = !0, FU.drawn = NaN
            } else if (tU === FU.drawn && !FU.hidden && !pU) continue;
            AK(UU, tU), NU.write(FU.slot, pK[0], pK[1], pK[2]), FU.hidden = !1, FU.drawn = tU
          }
        }
        uU.commit()
      }
      dispose() {
        var UU;
        window.removeEventListener("resize", this.eC), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (UU = this.pool) || void 0 === UU || UU.dispose(), this.pool = null
      }
      setView(UU, uU) {
        const {
          cameraDir: FU,
          lastDir: tU
        } = this, aU = UU.cameraDirection;
        for (let AU = 0; AU < 3; AU++) tU[AU] = FU[AU], FU[AU] = aU[AU];
        const gU = FU[0] * tU[0] + FU[1] * tU[1] + FU[2] * tU[2],
          pU = Number.isNaN(gU) ? 0 : Math.acos(Math.min(1, Math.max(-1, gU))),
          {
            width: nU,
            height: NU
          } = this,
          dU = UU.tanHalfFovX;
        ! function(UU, uU, FU, tU, aU, gU, pU) {
          let nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          UU.x = uU[0], UU.y = uU[1], UU.z = uU[2], UU.dx = FU[0], UU.dy = FU[1], UU.dz = FU[2];
          const NU = Math.min(Math.PI, Math.atan(Math.sqrt(tU * tU + aU * aU)) + UK + nU);
          UU.cosHalf = Math.cos(NU), UU.sinHalf = Math.sin(NU), UU.pxPerBlock = gU / (2 * aU), UU.frameMs = pU
        }(this.view, uU, FU, dU, dU * NU / nU, NU * window.devicePixelRatio, this.frameMs, pU)
      }
      queue(UU, uU, FU, tU, aU, gU) {
        const pU = Math.max(this.clock.toLocal(UU), this.lastPendingAt);
        this.lastPendingAt = pU, this.pending.push({
          at: pU,
          lines: uU,
          line: FU,
          name: tU,
          pos: aU,
          idx: gU
        })
      }
      applyDue(UU) {
        const {
          pending: uU
        } = this;
        for (; this.pendingHead < uU.length && uU[this.pendingHead].at <= UU;) {
          const UU = uU[this.pendingHead++];
          if (UU.lines) this.applyLines(UU.lines, UU.at), UU.lines = null;
          else {
            const uU = this.lines.get(UU.line);
            uU && this.applyMove(uU, UU, UU.at)
          }
        }
        this.pendingHead === uU.length ? (uU.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > uU.length && (uU.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(UU, uU) {
        this.clearIsland(UU.baf2BeltIsland);
        for (const FU of UU.baf2BeltLineList) this.lines.set(FU[0], nK(UU.baf2BeltIsland, FU, uU));
        this.shown = [...this.lines.values()]
      }
      applyMove(UU, uU, FU) {
        let {
          name: tU,
          pos: aU,
          idx: gU
        } = uU;
        UU.changed = !0, UU.loop && (NK(UU, FU), (0, gF.s)(UU.items, UU.length, FU, UU.cellsPerMs)), null !== tU && null !== aU ? (0, gF.w)(UU.items, UU.length, gK(tU, FU), aU, FU, UU.cellsPerMs) : null !== tU ? UU.items.push(gK(tU, FU)) : UU.items.length > gU && this.release((0, gF.D)(UU.items, UU.length, FU, UU.cellsPerMs, gU))
      }
      clearIsland(UU) {
        for (const [uU, FU] of this.lines)
          if (FU.island === UU) {
            for (const UU of FU.items) this.release(UU);
            this.lines.delete(uU)
          }
      }
      release(UU) {
        null !== UU.kind && (UU.kind.release(UU.slot), UU.kind = null, UU.slot = -1, UU.hidden = !0, UU.drawn = NaN)
      }
    }
    var KK = FU(39947),
      xK = FU(41854);

    function LK(UU) {
      let {
        depth: uU,
        store: FU,
        t: aU
      } = UU;
      const gU = function(UU) {
        const [uU, FU] = (0, tU.useState)(UU.lastPlayerY());
        return (0, Qd.d)(sa, FU), (0, tU.useEffect)((() => {
          FU(UU.lastPlayerY())
        }), [UU]), uU
      }(FU);
      if (null === gU) return null;
      const [pU, nU] = uU, NU = gU > pU ? pU : null !== nU && gU < nU ? nU : null, dU = {
        y: tg(gU),
        target: null === NU ? "" : tg(NU)
      };
      return (0, pg.jsx)("span", {
        className: Na()("Baf2QuestDepth", {
          Reached: null === NU
        }),
        children: aU(`${Bd}${null===NU?"questDepthReached":"questDepth"}`, dU)
      })
    }

    function eK(UU) {
      let {
        also: uU,
        view: FU,
        t: tU
      } = UU;
      return (0, pg.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, pg.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, pg.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, pg.jsx)("strong", {
            children: tU(`${Bd}questAlsoDownHere`)
          }), (0, pg.jsx)("span", {
            className: "Baf2QuestChips",
            children: uU.map((UU => {
              let [uU, aU, gU, pU] = UU;
              return (0, pg.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": tU(`${Bd}questAlsoItem`, {
                  item: Xd(tU, FU.itemNames[uU], uU),
                  have: String(aU),
                  need: String(gU)
                }),
                children: [(0, pg.jsx)(ld, {
                  item: uU
                }), (0, pg.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${aU}/${gU}`
                }), null !== pU && (0, pg.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: tU(`${Bd}questAlsoDepth`, {
                    y: tg(pU)
                  })
                })]
              }, uU)
            }))
          })]
        })]
      })
    }
    var bK = FU(5406);

    function qK(UU) {
      let {
        expanded: uU,
        inventoryOpen: FU,
        children: aU
      } = UU;
      const gU = (0, tU.useRef)(null);
      return (0, tU.useEffect)((() => {
        const UU = gU.current,
          uU = null === UU || void 0 === UU ? void 0 : UU.closest(".RightElements"),
          tU = null === UU || void 0 === UU ? void 0 : UU.firstElementChild;
        if (!UU || !uU || !tU) return;
        return (0, xK.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [uU, tU], (() => {
          const aU = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === aU.length) return;
          const gU = Math.max(...aU.map((UU => UU.getBoundingClientRect().bottom))),
            pU = uU.getBoundingClientRect(),
            nU = FU ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (nU) {
            const uU = parseFloat(getComputedStyle(tU).marginLeft) + parseFloat(getComputedStyle(tU).marginRight),
              FU = pU.right - nU.getBoundingClientRect().right - 8 - uU;
            UU.style.setProperty("--baf2-quest-room", `${FU}px`), UU.classList.toggle("NoRoom", FU < 150)
          } else UU.style.removeProperty("--baf2-quest-room"), UU.classList.remove("NoRoom");
          const NU = gU - pU.top + 8,
            dU = function(UU, uU, FU) {
              const tU = uU.getBoundingClientRect(),
                aU = UU.getBoundingClientRect(),
                gU = (0, bK.g)(aU.left, aU.right, tU.top + FU);
              if (null !== gU && gU < tU.bottom) return gU - tU.top;
              return tU.height - (parseFloat(getComputedStyle(uU).paddingBottom) || 0)
            }(UU, uU, NU) - 8,
            AU = window.innerHeight / 2 - pU.top,
            {
              top: oU,
              maxHeight: WU
            } = function(UU, uU, FU, tU, aU) {
              const gU = Math.min(FU, Math.max(0, uU - UU)),
                pU = aU ? UU : Math.max(UU, Math.min(tU - gU / 2, uU - gU));
              return {
                top: pU,
                maxHeight: Math.max(0, uU - pU)
              }
            }(NU, dU, function(UU) {
              const uU = UU.firstElementChild,
                FU = uU ? uU.scrollHeight - uU.clientHeight : 0;
              return UU.getBoundingClientRect().height + Math.max(0, FU)
            }(tU), AU, (0, gg.d)());
          UU.style.top = `${oU}px`, UU.style.maxHeight = `${WU}px`
        }))
      }), [FU]), (0, pg.jsx)("div", {
        ref: gU,
        className: Na()("Baf2QuestHud", {
          Expanded: uU
        }),
        children: aU
      })
    }

    function CK(UU) {
      let {
        amount: uU,
        t: FU
      } = UU;
      return (0, pg.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, pg.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, pg.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: FU(`${Bd}questStepsDone`, {
            amount: String(uU)
          })
        })]
      })
    }

    function vK(UU) {
      let {
        pulse: uU
      } = UU;
      return 0 === uU ? null : (0, pg.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, uU)
    }

    function iK(UU) {
      var uU;
      let {
        store: FU
      } = UU;
      const aU = (0, Qd.h)(ia, FU.get()),
        [gU, pU] = (0, tU.useState)(!1),
        {
          t: nU
        } = (0, Wa.C)(),
        NU = (0, gg.g)(),
        {
          openInGameMenuName: dU,
          openEverythingMenuName: AU
        } = (0, ga.m)(["openInGameMenuName", "openEverythingMenuName"]),
        oU = "inventory" === dU && null === AU,
        WU = null !== dU && !oU || null !== AU;
      if (! function(UU) {
          return null !== UU.name || null !== UU.side
        }(aU) || WU || "off" === aU.tutorial) return null;
      const KU = ca(aU.rows),
        xU = KU.filter((UU => UU.done)).length,
        LU = function(UU, uU) {
          const FU = Sa(UU);
          let tU = 0;
          return UU.filter(((UU, aU) => !!UU.justFinished || !(UU.done || aU < FU || tU > uU) && (tU++, !0)))
        }(aU.rows, NU ? 0 : 2),
        eU = NU ? LU : function(UU, uU) {
          const FU = uU.filter((UU => !UU.justFinished));
          if (FU.length < 2) return [...uU];
          const tU = UU.indexOf(FU[0]),
            aU = UU.indexOf(FU[FU.length - 1]),
            gU = new Set(ca(UU));
          return UU.filter(((UU, FU) => uU.includes(UU) || UU.done && gU.has(UU) && FU > tU && FU < aU))
        }(aU.rows, LU),
        bU = gU ? aU.rows : eU,
        qU = gU || NU ? [] : function(UU, uU) {
          const FU = new Array(uU.length + 1).fill(0),
            tU = new Set(ca(UU));
          let aU = 0;
          for (const gU of UU) aU < uU.length && gU === uU[aU] ? aU++ : gU.done && tU.has(gU) && FU[aU]++;
          return FU
        }(aU.rows, eU),
        CU = gU || eU.length < aU.rows.length || null !== aU.reward,
        vU = ya(aU),
        iU = vU ? nU(`${Bd}questLineComplete`) : aU.tier ? Hd(nU, aU.tier) : nU(`${Bd}currentQuest`),
        sU = function(UU) {
          var uU, FU;
          if (ya(UU)) return null;
          const tU = null === (uU = UU.chapters) || void 0 === uU ? void 0 : uU.find((uU => {
            let [FU] = uU;
            return FU === UU.tier
          }));
          if (!tU) return null;
          const aU = tU[1].filter((UU => !UU[4]));
          if (0 === aU.length) return null;
          const gU = null === (FU = UU.name) || void 0 === FU ? void 0 : FU[0],
            pU = UU => aU.findIndex((uU => uU[0] === gU && (!UU || !uU[3]))),
            nU = pU(!0),
            NU = nU >= 0 ? nU : pU(!1);
          if (NU >= 0) return [NU + 1, aU.length];
          const dU = aU.filter((UU => UU[3])).length;
          return [Math.min(dU + 1, aU.length), aU.length]
        }(aU);
      return (0, pg.jsx)(KK.g, {
        placement: "topRight",
        children: (0, pg.jsx)(qK, {
          expanded: gU,
          inventoryOpen: oU,
          children: (0, pg.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Md,
            children: [null !== aU.name && (0, pg.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, pg.jsx)(vK, {
                pulse: aU.pulse
              }), (0, pg.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, pg.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [iU, sU && (0, pg.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": nU(`${Bd}questPlaceLabel`, {
                      n: String(sU[0]),
                      total: String(sU[1])
                    }),
                    children: nU(`${Bd}questPlace`, {
                      n: String(sU[0]),
                      total: String(sU[1])
                    })
                  }), aU.tier && aU.core && !vU && (0, pg.jsx)(md, {
                    core: aU.core,
                    t: nU
                  })]
                })
              }), (0, pg.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: nU(`${Bd}${aU.name[0]}`, Rd(aU.name[1]))
              }), (KU.length > 1 || CU) && (0, pg.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [KU.length > 1 && (0, pg.jsx)(wd, {
                  rows: KU,
                  t: nU
                }), CU && (0, pg.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": gU,
                  onClick: () => {
                    pU(!gU)
                  },
                  children: [(0, pg.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: nU(`${Bd}questStepsToggle`, {
                      done: String(xU),
                      total: String(KU.length)
                    })
                  }), (0, pg.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: gU ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, pg.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [bU.map(((UU, uU) => {
                  var gU;
                  const pU = UU.current && aU.depth;
                  return (0, pg.jsxs)(tU.Fragment, {
                    children: [(null !== (gU = qU[uU]) && void 0 !== gU ? gU : 0) > 0 && (0, pg.jsx)(CK, {
                      amount: qU[uU],
                      t: nU
                    }), (0, pg.jsx)(Yd, {
                      row: UU,
                      view: aU,
                      t: nU,
                      extra: pU && (0, pg.jsx)(LK, {
                        depth: pU,
                        store: FU,
                        t: nU
                      })
                    })]
                  }, UU.id)
                })), (null !== (uU = qU[bU.length]) && void 0 !== uU ? uU : 0) > 0 && (0, pg.jsx)(CK, {
                  amount: qU[bU.length],
                  t: nU
                }), aU.also.length > 0 && (0, pg.jsx)(eK, {
                  also: aU.also,
                  view: aU,
                  t: nU
                })]
              }), gU && aU.reward && (0, pg.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [nU(`${Bd}questReward`), (0, pg.jsx)(ld, {
                  item: aU.reward
                }), Xd(nU, aU.itemNames[aU.reward], aU.reward)]
              })]
            }), aU.side && (0, pg.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [ha(aU, Date.now()) && (0, pg.jsx)(vK, {
                pulse: aU.sideCameUpAt
              }), (0, pg.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: nU(`${Bd}questSide`)
              }), (0, pg.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: nU(`${Bd}${aU.side.name[0]}`, Rd(aU.side.name[1]))
              }), (0, pg.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, pg.jsx)(Yd, {
                  row: aU.side.row,
                  view: aU,
                  t: nU
                })
              })]
            })]
          })
        })
      })
    }
    const sK = "baf2ToastView";
    class GK {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = UU, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: UU,
          holdMs: uU
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const UU = this.dropCovered();
          UU && this.show(UU.message, UU.holdMs)
        }), 250));
        const FU = this.dropCovered();
        null !== FU && (FU.holdMs > 0 || "baf2ToastCelebrate" === FU.message.baf2ToastStyle) && "baf2ToastCelebrate" !== UU.baf2ToastStyle && this.show(FU.message, FU.holdMs);
        const tU = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== UU.baf2ToastStyle && tU > 0) return this.pending = {
          message: UU,
          holdMs: uU
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const UU = this.pending;
          this.pending = null, UU && this.present(UU.message, UU.holdMs)
        }), tU));
        this.present(UU, uU)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(UU, uU) {
        this.clearTimers(), this.pending = null;
        const FU = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: UU.baf2ToastText,
          style: UU.baf2ToastStyle,
          swapped: FU,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === UU.baf2ToastStyle ? 1500 : uU), this.ao();
        const tU = Math.min(8e3, Math.max(1e3, UU.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), tU)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.ao(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ao()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const UU = this.covering;
        return this.covering = null, UU
      }
      ao() {
        qa.h.ao(sK, this.view, !0)
      }
    }
    var PK = FU(76);
    const hK = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function EK(UU) {
      let {
        store: uU
      } = UU;
      const FU = (0, Qd.h)(sK, uU.get()),
        {
          openInGameMenuName: tU,
          openEverythingMenuName: aU
        } = (0, ga.m)(["openInGameMenuName", "openEverythingMenuName"]),
        gU = FU && (0, pg.jsxs)("div", {
          className: Na()("Baf2Toast", hK[FU.style], {
            Swapped: FU.swapped,
            Leaving: FU.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === FU.style && (0, pg.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, pg.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, pg.jsx)(La.c, {
              text: FU.text
            })
          })]
        }, FU.id);
      return null !== tU && null === aU ? (0, PK.createPortal)((0, pg.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: gU
      }), document.body) : (0, pg.jsx)(KK.g, {
        children: gU
      })
    }
    const yK = "baf2AreaView";
    class cK {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.ld = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.ld = null
      }
      arrive(UU, uU) {
        uU && function(UU) {
          return "home" === UU.baf2AreaPlace && void 0 !== UU.baf2AreaNameText
        }(UU) ? this.ld = UU : this.show(UU)
      }
      release() {
        const UU = this.ld;
        null !== UU && this.show(UU)
      }
      show(UU) {
        this.clearTimer(), this.ld = null;
        const uU = void 0 === UU.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: UU,
          ms: uU
        }, this.ao(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ao()
        }), uU)
      }
      dispose() {
        this.clearTimer(), this.ld = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      ao() {
        qa.h.ao(yK, this.view, !0)
      }
    }

    function zK(UU) {
      var uU;
      let {
        store: FU
      } = UU;
      const {
        t: tU
      } = (0, Wa.C)(), aU = (0, Qd.h)(yK, FU.get());
      if (!aU) return null;
      const {
        area: gU
      } = aU, pU = gU.baf2AreaResetMinutes;
      return (0, pg.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": gU.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${aU.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, pg.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), gU.baf2AreaHeading && (0, pg.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: tU(gU.baf2AreaHeading)
        }), (0, pg.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (uU = gU.baf2AreaNameText) && void 0 !== uU ? uU : tU(gU.baf2AreaName)
        }), gU.baf2AreaNote && (0, pg.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: tU(gU.baf2AreaNote)
        }), void 0 !== pU && (0, pg.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: tU("buildAFactory2Game:areaWildsReset", {
            time: ag(tU, 60 * pU)
          })
        })]
      }, aU.id)
    }
    const JK = "baf2GearGauge";
    class SK {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      ub(UU) {
        var uU;
        if (this.clearLinger(), null === UU.gearPowerKind) return void this.set(null);
        const FU = "jetpack" === UU.gearPowerKind && (tU = UU.gearChargeState, aU = UU.gearCharge, "flying" === tU || "charging" === tU || "outOfCharge" === tU || "ceiling" === tU || "offPlot" === tU || "noPower" === tU && aU <= 0);
        var tU, aU;
        const gU = !0 === (null === (uU = this.view) || void 0 === uU ? void 0 : uU.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          pU = FU || "jetpack" === UU.gearPowerKind && gU;
        this.set({
          gauge: UU,
          jetShown: pU
        }), pU && !FU && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(UU) {
        this.view = UU, qa.h.ao(JK, UU, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const ZK = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function jK(UU) {
      let {
        store: uU
      } = UU;
      const FU = (0, Qd.h)(JK, uU.get());
      return FU ? "jetpack" === FU.gauge.gearPowerKind ? (0, pg.jsx)(QK, {
        view: FU
      }) : (0, pg.jsx)(rK, {
        gauge: FU.gauge
      }) : null
    }

    function QK(UU) {
      let {
        view: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)(), {
        gauge: tU
      } = uU, aU = tU.gearChargeMax > 0 ? Math.max(0, Math.min(1, tU.gearCharge / tU.gearChargeMax)) : 0, gU = ZK[tU.gearChargeState], pU = gU ? FU(gU) : null;
      return (0, pg.jsxs)("div", {
        className: Na()("Baf2JetArc", {
          Shown: uU.jetShown,
          Low: aU < .2,
          Warm: aU >= .2 && aU < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - aU)
        },
        "aria-hidden": !uU.jetShown,
        children: [(0, pg.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, pg.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: IK,
            pathLength: 100
          }), (0, pg.jsx)("path", {
            className: "Baf2JetArcFill",
            d: IK,
            pathLength: 100
          })]
        }), (0, pg.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * aU), "%"]
        }), pU && (0, pg.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: pU
        })]
      })
    }

    function rK(UU) {
      let {
        gauge: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)(), tU = function(UU, uU) {
        switch (uU.gearPowerKind) {
          case "skyPack":
            return UU("buildAFactory2Game:gearSkyPack", {
              charge: uU.gearCharge,
              max: uU.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return UU("buildAFactory2Game:gearIslandDraw", {
              power: au(uU.gearIslandPower),
              cost: au(uU.gearCostPerUse)
            });
          case "barrier":
            return UU("buildAFactory2Game:gearBarrier", {
              shield: Math.round(uU.gearCharge),
              max: uU.gearChargeMax,
              power: au(uU.gearIslandPower)
            });
          default:
            return null
        }
      }(FU, uU);
      return null === tU ? null : (0, pg.jsx)(KK.g, {
        children: (0, pg.jsx)("div", {
          className: Na()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === uU.gearChargeState || "outOfCharge" === uU.gearChargeState
          }),
          role: "status",
          children: tU
        })
      })
    }
    const IK = (() => {
      const UU = UU => {
        const uU = UU * Math.PI / 180;
        return `${(40*Math.cos(uU)).toFixed(2)} ${(40*Math.sin(uU)).toFixed(2)}`
      };
      return `M ${UU(160)} A 40 40 0 1 1 ${UU(380)}`
    })();
    class kK {
      constructor(UU) {
        this.onElement = UU, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      ub(UU) {
        let uU = UU.baf2LabelsReset || UU.baf2LabelsIsland !== this.island;
        uU && (this.labels.clear(), this.island = UU.baf2LabelsIsland);
        for (const [FU, tU, aU, gU, pU] of UU.baf2LabelsList) {
          const UU = `${FU},${tU},${aU}`,
            nU = this.labels.get(UU);
          null === gU ? uU = this.labels.delete(UU) || uU : nU && nU.item === gU && (nU.count === pU || nU.count >= 0 && pU >= 0) ? nU.count !== pU && (nU.count = pU, this.writeCount(UU, pU)) : (this.labels.set(UU, {
            key: UU,
            pos: [FU, tU, aU],
            item: gU,
            count: pU
          }), this.writeCount(UU, pU), uU = !0)
        }
        if (this.changes++, uU) {
          this.snapshot = [...this.labels.values()];
          for (const UU of this.listeners) UU()
        }
      }
      bindCount(UU) {
        const uU = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${UU}`;
        let FU = this.countRefs.get(uU);
        return FU || (FU = FU => {
          var tU, aU;
          FU ? (this.countElements.set(uU, FU), this.writeCount(UU, null !== (tU = null === (aU = this.labels.get(UU)) || void 0 === aU ? void 0 : aU.count) && void 0 !== tU ? tU : -1)) : (this.countElements.delete(uU), this.countRefs.delete(uU))
        }, this.countRefs.set(uU, FU)), FU
      }
      setCountWords(UU) {
        this.countWords = UU;
        for (const [uU, FU] of this.labels) this.writePart(`words|${uU}`, UU(FU.count), FU.count)
      }
      writeCount(UU, uU) {
        this.writePart(`bare|${UU}`, Fg(uU), uU), this.countElements.has(`words|${UU}`) && this.writePart(`words|${UU}`, this.countWords(uU), uU)
      }
      writePart(UU, uU, FU) {
        const tU = this.countElements.get(UU);
        if (!tU || FU < 0) return;
        const aU = tU.firstChild;
        aU && 3 === aU.nodeType && !aU.nextSibling ? aU.nodeValue !== uU && (aU.nodeValue = uU) : tU.textContent !== uU && (tU.textContent = uU)
      }
      list() {
        return this.snapshot
      }
      at(UU) {
        return this.labels.get(`${UU[0]},${UU[1]},${UU[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      bind(UU) {
        let uU = this.refs.get(UU);
        return uU || (uU = uU => {
          const FU = this.elements.get(UU);
          var tU, aU;
          FU && (null === (tU = this.onElement) || void 0 === tU || tU.call(this, FU, !1));
          uU ? (this.elements.set(UU, uU), null === (aU = this.onElement) || void 0 === aU || aU.call(this, uU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
        }, this.refs.set(UU, uU)), uU
      }
      onAfterRender(UU, uU, FU, tU) {
        for (const aU of this.snapshot) {
          const gU = this.elements.get(aU.key);
          if (!gU) continue;
          if (tU(aU.key)) {
            (0, BW.i)(gU, !0);
            continue
          }
          const pU = (0, OW.e)(gU, UU, uU, aU.pos, 1.1, 24);
          pU && FU.add(pU, gU, 0, !1)
        }
      }
    }
    const BK = (0, tU.memo)((function(UU) {
        let {
          item: uU
        } = UU;
        return (0, pg.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, pg.jsx)(xa.e, {
            itemName: uU,
            amount: 0
          })
        })
      })),
      MK = (0, tU.memo)((function(UU) {
        let {
          label: uU,
          bindRef: FU,
          countRef: tU,
          wordsRef: aU
        } = UU;
        return (0, pg.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: FU,
          hidden: !0,
          children: [(0, pg.jsx)(BK, {
            item: uU.item
          }), uU.count >= 0 && (0, pg.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, pg.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: aU
            }), (0, pg.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: tU
            })]
          })]
        })
      })),
      XK = (0, tU.memo)((function(UU) {
        let {
          store: uU
        } = UU;
        const {
          t: FU
        } = (0, Wa.C)(), [aU, gU] = (0, tU.useState)((() => uU.list()));
        return (0, tU.useEffect)((() => (gU(uU.list()), uU.subscribe((() => {
          gU(uU.list())
        })))), [uU]), (0, tU.useEffect)((() => {
          uU.setCountWords((UU => FU("buildAFactory2Game:labelSiloCount", {
            count: Fg(UU)
          })))
        }), [uU, FU]), (0, pg.jsx)("div", {
          className: "Baf2IslandLabels",
          children: aU.map((UU => -2 === UU.count ? null : (0, pg.jsx)(MK, {
            label: UU,
            bindRef: uU.bind(UU.key),
            countRef: uU.bindCount(UU.key),
            wordsRef: uU.bindCount(UU.key, "words")
          }, UU.key)))
        })
      })),
      RK = {
        read: () => !0,
        write: () => {}
      };

    function fK(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }

    function lK(UU) {
      let [uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU] = UU;
      const KU = void 0 === oU || void 0 === WU ? function(UU) {
        return [Math.floor((UU - 1) / 2), 0]
      }(gU) : [oU, WU];
      return {
        kind: 0 === NU ? "reactor" : "battery",
        box: SF([uU, FU, tU], aU, gU, pU, nU, KU),
        formed: 1 === dU,
        level: AU
      }
    }
    class OK {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RK;
        this.guideSetting = UU, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = UU.read()
      }
      ub(UU) {
        var uU;
        const FU = new Map;
        for (const tU of UU.baf2RxPlanList) {
          const UU = lK(tU);
          FU.set(fK(UU.box.ctrl), UU)
        }
        this.plans = FU, this.layouts = new Map((null !== (uU = UU.baf2RxLayouts) && void 0 !== uU ? uU : []).map((UU => {
          let [uU, FU, tU, aU] = UU;
          return [fK([uU, FU, tU]), aU]
        }))), this.predicted.clear(), UU.baf2RxFormedAt && (this.formed = {
          ctrl: UU.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const tU of [...this.startersOff]) {
          const UU = FU.get(tU);
          UU && !UU.formed || this.startersOff.delete(tU)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((UU => this.planByKey(UU)))
      }
      planAt(UU) {
        return this.planByKey(fK(UU))
      }
      predictSize(UU, uU) {
        this.predicted.set(fK(UU), uU), this.changed()
      }
      unpredict(UU) {
        this.predicted.delete(fK(UU)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(UU) {
        var uU;
        const FU = fK(UU);
        return this.predicted.has(FU) ? null : null !== (uU = this.layouts.get(FU)) && void 0 !== uU ? uU : null
      }
      showsStarter(UU) {
        return !this.startersOff.has(fK(UU))
      }
      setStarter(UU, uU) {
        const FU = fK(UU);
        uU ? this.startersOff.delete(FU) : this.startersOff.add(FU), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(UU) {
        this.guide = UU, this.guideSetting.write(UU), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(UU) {
        const uU = this.plans.get(UU);
        if (!uU) return null;
        const FU = this.predicted.get(UU);
        return FU ? {
          ...uU,
          box: jF(uU.box, uU.kind, FU[0], FU[1], FU[2])
        } : uU
      }
      changed() {
        this.version++;
        for (const UU of this.listeners) UU()
      }
    }
    var TK = FU(221),
      HK = FU(41856);

    function mK(UU, uU) {
      const FU = UU.w - 2,
        tU = UU.d - 2;
      return 1 === function(UU, uU, FU, tU) {
        const [aU, gU, pU] = UU;
        if (Number(aU <= 2) + Number(gU <= 2) + Number(pU <= 2) >= 2) return function(UU, uU, FU) {
          return (UU + uU + FU) % 2 === 0 ? 1 : 3
        }(uU, FU, tU);
        const [nU, NU] = aU >= gU && aU >= pU ? [FU, tU] : gU >= pU ? [uU, tU] : [uU, FU];
        return nU % 2 === 0 && NU % 2 === 0 ? 1 : 3
      }([FU, UU.h - 2, tU], uU % FU, Math.floor(uU / (FU * tU)), Math.floor(uU / FU) % tU) ? "rod" : "channel"
    }

    function wK(UU, uU, FU) {
      if ("reactor" !== UU.kind || UU.formed || !uU) return !1;
      const tU = IF(UU.box);
      for (let aU = 0; aU < tU; aU++) {
        const UU = FU(aU);
        if (null !== UU && CF(UU)) return !1
      }
      return !0
    }

    function YK(UU, uU, FU, tU, aU) {
      var gU;
      let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const nU = fF(UU.box, uU),
        NU = HF(UU.kind, nU, FU);
      if ("wrong" === NU || "blocked" === NU) return "wrong";
      if (!aU) return null;
      if ("inside" === nU && "reactor" === UU.kind && "Air" === vF(FU)) {
        if (null !== pU) {
          var dU;
          const FU = jo[Qo(pU, lF(UU.box, uU))];
          return FU && null !== (dU = gN(FU)) && void 0 !== dU ? dU : null
        }
        if (tU) return mK(UU.box, lF(UU.box, uU))
      }
      if ("missing" !== NU) return null;
      const AU = mF(UU.kind, nU);
      return null === AU ? null : null !== (gU = gN(AU)) && void 0 !== gU ? gU : null
    }
    const VK = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function DK(UU, uU, FU) {
      const tU = FU => {
        const tU = uU(XF(UU.box, FU));
        return null !== tU && function(UU, uU) {
          return "reactor" !== UU.kind || uU !== BF(UU.box) && "inside" !== fF(UU.box, uU)
        }(UU, FU) && "ok" !== HF(UU.kind, fF(UU.box, FU), tU)
      };
      if (FU) {
        const gU = RF(UU.box, [Math.floor(FU[0]), Math.floor(FU[1]), Math.floor(FU[2])]);
        if (gU >= 0 && (tU(gU) || (aU = gU, "reactor" === UU.kind && "inside" === fF(UU.box, aU) && "Air" === uU(XF(UU.box, aU))))) return gU
      }
      var aU;
      const gU = IF(UU.box);
      for (let pU = 0; pU < gU; pU++)
        if (tU(pU)) return pU;
      return -1
    }

    function Ux(UU, uU) {
      return Math.floor(uU / (UU.w * UU.d))
    }

    function ux(UU, uU, FU) {
      return FU >= 0 && Ux(UU, uU) > Ux(UU, FU)
    }

    function Fx(UU, uU) {
      return uU >= 0 && UU.h >= 3 && Ux(UU, uU) === UU.h - 1
    }

    function tx(UU) {
      const uU = vF(UU);
      return uU === NF || "Collider" === uU || "Laser" === uU || uU.startsWith("_Collider ")
    }

    function ax(UU, uU, FU, tU) {
      if (tU(UU)) return null;
      if (!VK.every((uU => {
          let [tU, aU, gU] = uU;
          const pU = FU([UU[0] + tU, UU[1] + aU, UU[2] + gU]);
          return null !== pU && !yF("reactor", pU) && "reactor" !== iF(pU)
        }))) return null;
      const aU = cF("reactor").min,
        gU = SF([UU[0], UU[1], UU[2]], function(UU, uU) {
          const FU = uU[0] - (UU[0] + .5),
            tU = uU[2] - (UU[2] + .5);
          return Math.abs(FU) >= Math.abs(tU) ? FU >= 0 ? 2 : 4 : tU >= 0 ? 1 : 3
        }(UU, uU), aU, aU, aU, ZF("reactor", aU)),
        pU = BF(gU);
      let nU = !0;
      for (let NU = 0; NU < IF(gU) && nU; NU++) {
        if (NU === pU) continue;
        const UU = XF(gU, NU),
          uU = FU(UU);
        nU = !tU(UU) && (null === uU || !tx(uU))
      }
      return {
        box: gU,
        fits: nU
      }
    }
    const gx = aN,
      px = "baf2Goal",
      nx = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Nx = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      dx = .4;

    function Ax(UU, uU) {
      let [FU, tU, aU] = UU;
      const gU = (0, HK.t)([FU - .02, tU - .02, aU - .02], [FU + 1.02, tU + 1.02, aU + 1.02], .07);
      return uU && (gU.push([
        [FU + .5, tU + 1 + .7, aU + .5],
        [.08, 1.4, .08]
      ]), gU.push([
        [FU + .5, tU + 1 + 1.4 + .2, aU + .5],
        [dx, dx, dx]
      ])), gU
    }

    function ox(UU, uU) {
      let [FU, tU, aU] = uU;
      return UU.isBlockInLoadedChunk(FU, tU, aU) ? UU.blockIdToBlockName(UU.getBlockId(FU, tU, aU)) : null
    }
    let Wx = null;
    const Kx = new Set;
    let xx = null;

    function Lx(UU) {
      Wx = UU;
      for (const uU of Kx) uU(UU)
    }
    class ex {
      constructor(UU) {
        var uU;
        this.plans = UU, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (uU = UU => {
          var uU, FU;
          this.setGoal(null !== (uU = null === UU || void 0 === UU ? void 0 : UU.goal) && void 0 !== uU ? uU : null, null !== (FU = null === UU || void 0 === UU ? void 0 : UU.startsBattery) && void 0 !== FU && FU)
        }, xx ??= [qa.h.subscribe("setDirectionArrow", (UU => {
          let {
            id: uU,
            position: FU,
            text: tU
          } = UU;
          uU === px && Lx({
            goal: [Math.floor(FU[0]), Math.floor(FU[1]), Math.floor(FU[2])],
            startsBattery: JSON.stringify(null !== tU && void 0 !== tU ? tU : null).includes("arrowStartBattery")
          })
        })), qa.h.subscribe("clearDirectionArrow", (UU => {
          let {
            id: uU
          } = UU;
          null !== uU && uU !== px || Lx(null)
        }))], Kx.add(uU), uU(Wx), () => {
          Kx.delete(uU)
        })
      }
      onAfterRender(UU, uU) {
        const FU = performance.now();
        if (this.cues.length > 0) {
          const uU = .55 + .45 * Math.sin(FU / 1100 * Math.PI * 2);
          for (const FU of this.cues) UU.setGameMesh(FU, {
            visibility: uU
          })
        }
        if (FU - this.lastCheckMs < 150) return;
        this.lastCheckMs = FU;
        const tU = this.plans.all().filter((UU => {
            const [FU, tU, aU] = UU.box.ctrl;
            return (!UU.formed || null !== this.plans.layoutOf(UU.box.ctrl)) && (FU - uU[0]) ** 2 + (tU - uU[1]) ** 2 + (aU - uU[2]) ** 2 <= 2304
          })),
          aU = function(UU, uU) {
            const FU = TK.e.Eo,
              tU = new Map;
            for (const gU of uU) {
              const uU = XF(gU.box, 0),
                pU = XF(gU.box, IF(gU.box) - 1),
                nU = [Math.min(uU[0], pU[0]), Math.min(uU[1], pU[1]), Math.min(uU[2], pU[2])].map((UU => Math.floor(UU / FU))),
                NU = [Math.max(uU[0], pU[0]), Math.max(uU[1], pU[1]), Math.max(uU[2], pU[2])].map((UU => Math.floor(UU / FU)));
              for (let FU = nU[0]; FU <= NU[0]; FU++)
                for (let uU = nU[1]; uU <= NU[1]; uU++)
                  for (let gU = nU[2]; gU <= NU[2]; gU++) {
                    var aU;
                    tU.set(`${FU},${uU},${gU}`, null !== (aU = UU.getChunkVersion(FU, uU, gU)) && void 0 !== aU ? aU : -1)
                  }
            }
            return tU
          }(UU, tU);
        this.plans.getVersion() === this.storeVersion && (function(UU, uU) {
          if (UU.size !== uU.size) return !1;
          for (const [FU, tU] of UU)
            if (uU.get(FU) !== tU) return !1;
          return !0
        }(aU, this.chunkVersions) || FU - this.lastRescanMs < 600) || (this.lastRescanMs = FU, this.storeVersion = this.plans.getVersion(), this.chunkVersions = aU, this.redraw(UU, tU))
      }
      dispose(UU) {
        this.unwatch(), Wx = null, this.clearMeshes(UU), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(UU, uU) {
        var FU;
        (null === UU || void 0 === UU ? void 0 : UU.join()) === (null === (FU = this.goal) || void 0 === FU ? void 0 : FU.join()) && uU === this.startsBattery || (this.goal = UU, this.startsBattery = uU, this.storeVersion = -1)
      }
      redraw(UU, uU) {
        const FU = uU => ox(UU, uU),
          tU = new Map,
          aU = [],
          gU = this.plans.guideOn();
        for (const dU of uU) {
          const UU = gU && wK(dU, this.plans.showsStarter(dU.box.ctrl), (UU => FU(XF(dU.box, UU)))),
            uU = "reactor" === dU.kind ? this.plans.layoutOf(dU.box.ctrl) : null,
            pU = gU && !dU.formed ? DK(dU, FU, this.goal) : -1;
          pU >= 0 && aU.push([XF(dU.box, pU), Fx(dU.box, pU)]);
          const nU = IF(dU.box);
          for (let aU = 0; aU < nU; aU++) {
            const nU = XF(dU.box, aU),
              NU = FU(nU),
              AU = null === NU ? null : YK(dU, aU, NU, UU, gU, uU);
            if (null !== AU) {
              const UU = "wrong" !== AU && ux(dU.box, aU, pU),
                uU = UU ? `${AU}Dim` : AU;
              let FU = tU.get(uU);
              FU || (FU = {
                draw: {
                  ghost: AU,
                  dim: UU
                },
                list: []
              }, tU.set(uU, FU)), FU.list.push(nU)
            }
          }
        }
        if (gU && this.startsBattery && this.goal) {
          const [UU, uU, aU] = this.goal, gU = [];
          for (const [tU, pU, nU] of nx) {
            const NU = [UU + tU, uU + pU, aU + nU];
            "Air" === FU(NU) && gU.push(NU)
          }
          if (gU.length > 0) {
            var pU;
            const UU = null !== (pU = tU.get("cell")) && void 0 !== pU ? pU : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            UU.list.push(...gU), tU.set("cell", UU)
          }
        }
        const nU = [...tU.keys()].sort(),
          NU = [...nU.map((UU => `${UU}:${tU.get(UU).list.join(";")}`)), `cue:${aU.join(";")}`].join("|");
        if (NU !== this.shownKey) {
          this.shownKey = NU, this.clearMeshes(UU);
          for (const uU of nU) {
            const {
              draw: FU,
              list: aU
            } = tU.get(uU);
            this.meshes.push(this.build(UU, FU, aU))
          }
          for (const [uU, FU] of aU) this.cues.push((0, HK.m)(UU, Ax(uU, FU), Nx))
        }
      }
      build(UU, uU, FU) {
        let {
          ghost: tU,
          dim: aU
        } = uU;
        const {
          size: gU,
          colour: pU,
          alpha: nU
        } = gx[tU], NU = FU[0], dU = [], AU = [];
        for (const [oU, WU, KU] of FU)(0, HK.g)(dU, AU, [oU - NU[0] + .5, WU - NU[1] + .5, KU - NU[2] + .5], [gU, gU, gU]);
        return UU.createGameMesh({
          positions: dU,
          indices: AU
        }, {
          rgb: pU,
          alpha: nU * (aU ? .3 : 1)
        }, NU)
      }
      clearMeshes(UU) {
        for (const uU of [...this.meshes, ...this.cues]) UU.disposeGameMesh(uU);
        this.meshes = [], this.cues = []
      }
    }
    const bx = [.56, .83, 1],
      qx = [1, .3, .25];
    class Cx {
      constructor(UU) {
        this.plans = UU, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(UU, uU, FU) {
        var tU;
        const aU = performance.now();
        if (aU - this.lastCheckMs < 150) return;
        this.lastCheckMs = aU;
        const gU = uU => ox(UU, uU),
          pU = null === (tU = UU.kaU(uU)) || void 0 === tU ? void 0 : tU.name,
          nU = pU && "Reactor Frame" === vF(pU) ? UU.getTargetedBlock() : null,
          NU = nU ? [nU.Qe[0], nU.Qe[1], nU.Qe[2]] : null,
          dU = null !== NU && "Air" === gU(NU) && NU.every(((UU, uU) => Math.abs(UU + .5 - FU[uU]) <= 8)) ? ax(NU, FU, gU, (UU => this.inPlan(UU))) : null,
          AU = dU ? `${dU.box.ctrl.join()}|${dU.box.rot}|${dU.fits}` : "";
        AU !== this.shownKey && this.show(UU, AU, dU)
      }
      dispose(UU) {
        this.clear(UU), this.shownKey = ""
      }
      inPlan(UU) {
        return this.plans.all().some((uU => RF(uU.box, UU) >= 0))
      }
      show(UU, uU, FU) {
        if (this.clear(UU), this.shownKey = uU, !FU) return;
        const {
          box: tU,
          fits: aU
        } = FU, gU = aU ? bx : qx, {
          lo: pU,
          hi: nU
        } = oN(tU);
        this.meshes.push((0, HK.m)(UU, (0, HK.t)(pU, nU, .05), {
          rgb: gU,
          alpha: 1
        }));
        const NU = [],
          dU = XF(tU, 0)[1];
        for (let AU = 0; AU < tU.w * tU.d; AU++) {
          const [UU, , uU] = XF(tU, AU);
          NU.push([
            [UU + .5, dU + .02 + .01, uU + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, HK.m)(UU, NU, {
          rgb: gU,
          alpha: .25
        }))
      }
      clear(UU) {
        for (const uU of this.meshes) UU.disposeGameMesh(uU);
        this.meshes = []
      }
    }
    const vx = "buildAFactory2Game:";

    function ix(UU, uU, FU) {
      const tU = UU => {
          const [FU, tU, aU] = UU.box.ctrl;
          return FU === uU[0] && tU === uU[1] && aU === uU[2]
        },
        aU = UU.find((UU => tU(UU) || RF(UU.box, uU) >= 0));
      if (!aU) return null;
      const gU = function(UU, uU, FU) {
        const {
          w: tU,
          h: aU,
          d: gU
        } = UU.box, pU = "reactor" === UU.kind ? `${vx}rxTitle` : `${vx}batTitle`;
        if (UU.formed) return {
          key: `${vx}lookPlanFormed`,
          kindKey: pU,
          w: tU,
          h: aU,
          d: gU,
          count: 0
        };
        let nU = 0,
          NU = 0;
        for (let AU = 0; AU < IF(UU.box); AU++) {
          const uU = FU(XF(UU.box, AU)),
            tU = null === uU ? "ok" : HF(UU.kind, fF(UU.box, AU), uU);
          nU += "missing" === tU ? 1 : 0, NU += "wrong" === tU || "blocked" === tU ? 1 : 0
        }
        const dU = function(UU, uU, FU) {
          if (uU < 0 || null === FU) return;
          const tU = fF(UU.box, uU),
            aU = HF(UU.kind, tU, FU);
          return "blocked" === aU ? `${vx}lookWhy_blocked` : "wrong" === aU ? "ctrl" === tU ? `${vx}lookWhy_ctrl` : `${vx}lookWhy_reactor_${tU}` : void 0
        }(UU, RF(UU.box, uU), FU([uU[0], uU[1], uU[2]]));
        if (nU > 0) return {
          key: `${vx}lookPlanToBuild`,
          kindKey: pU,
          w: tU,
          h: aU,
          d: gU,
          count: nU,
          why: dU
        };
        if (NU > 0) return {
          key: `${vx}lookPlanTakeOut`,
          kindKey: pU,
          w: tU,
          h: aU,
          d: gU,
          count: NU,
          why: dU
        };
        return {
          key: "reactor" === UU.kind ? `${vx}lookPlanNoRods` : `${vx}lookPlanDone`,
          kindKey: pU,
          w: tU,
          h: aU,
          d: gU,
          count: 0
        }
      }(aU, uU, FU);
      return "reactor" === aU.kind && tU(aU) ? {
        ...gU,
        ctrl: !0
      } : gU
    }

    function sx(UU, uU) {
      return UU === uU || null !== UU && null !== uU && UU.key === uU.key && UU.kindKey === uU.kindKey && UU.w === uU.w && UU.h === uU.h && UU.d === uU.d && UU.count === uU.count && UU.why === uU.why && UU.ctrl === uU.ctrl
    }

    function Gx() {
      return performance.now()
    }
    class Px {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx;
        this.now = UU, this.sentAt = void 0, this.sentAt = UU()
      }
      answered() {
        return this.age() > va.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class hx {
      constructor() {
        this.echoes = []
      }
      add(UU) {
        this.echoes = this.echoes.filter((UU => !UU.answered())), this.echoes.push(UU)
      }
      answered() {
        var UU, uU;
        return null === (UU = null === (uU = this.echoes.at(-1)) || void 0 === uU ? void 0 : uU.answered()) || void 0 === UU || UU
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((UU => UU.answered()))
      }
      age() {
        var UU, uU;
        return null !== (UU = null === (uU = this.echoes.at(-1)) || void 0 === uU ? void 0 : uU.age()) && void 0 !== UU ? UU : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Ex {
      constructor(UU) {
        this.send = UU, this.value = null, this.sent = null, this.echoes = new hx, this.down = !1, this.timer = null
      }
      shown(UU) {
        return null === this.value ? UU : this.down || this.value !== this.sent ? this.value : UU === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), UU) : this.value
      }
      pendingFor(UU) {
        return null !== this.value && this.value === this.sent && UU !== this.value ? this.echoes.age() : null
      }
      assume(UU, uU) {
        this.disarm(), this.down = !1, this.value = UU, this.sent = UU, this.echoes.clear(), this.echoes.add(uU)
      }
      press() {
        this.down = !0
      }
      drag(UU) {
        this.value = UU, this.arm(this.down ? 1e3 : 400)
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
      arm(UU) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), UU)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class yx {
      constructor() {
        this.pending = new Map
      }
      set(UU, uU, FU) {
        var tU;
        const aU = null !== (tU = this.pending.get(UU)) && void 0 !== tU ? tU : {
          on: uU,
          echoes: new hx
        };
        aU.on = uU, aU.echoes.add(FU), this.pending.set(UU, aU)
      }
      shown(UU) {
        let uU = UU;
        for (const [FU, {
            on: tU,
            echoes: aU
          }] of this.pending) 0 !== (UU & FU) === tU && aU.agreeCounts() || aU.answered() ? this.pending.delete(FU) : uU = tU ? uU | FU : uU & ~FU;
        return uU
      }
      pendingMask() {
        let UU = 0;
        for (const uU of this.pending.keys()) UU |= uU;
        return UU
      }
      pendingFor(UU) {
        let uU = null;
        for (const [tU, {
            on: aU,
            echoes: gU
          }] of this.pending) {
          if (void 0 !== UU && 0 !== (UU & tU) === aU) continue;
          const pU = gU.age();
          var FU;
          if (null !== pU) uU = Math.max(null !== (FU = uU) && void 0 !== FU ? FU : 0, pU)
        }
        return uU
      }
      clear() {
        this.pending.clear()
      }
    }
    class cx {
      constructor() {
        this.dims = null, this.echoes = new hx, this.unmet = null
      }
      shown(UU) {
        var uU;
        return this.dims && (zx(this.dims, UU) && this.echoes.agreeCounts() || this.echoes.answered()) && (zx(this.dims, UU) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (uU = this.dims) && void 0 !== uU ? uU : UU
      }
      takeUnmet() {
        const UU = this.unmet;
        return this.unmet = null, UU
      }
      set(UU, uU) {
        this.dims = UU, this.echoes.add(uU)
      }
      pendingFor(UU) {
        return null === this.dims || UU && zx(this.dims, UU) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function zx(UU, uU) {
      return UU[0] === uU[0] && UU[1] === uU[1] && UU[2] === uU[2]
    }
    class Jx {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx;
        this.now = UU, this.taps = new Map
      }
      tap(UU, uU, FU) {
        return !this.busy(UU) && (this.taps.set(UU, {
          at: this.now(),
          done: uU
        }), FU(), !0)
      }
      settle(UU) {
        for (const [uU, FU] of [...this.taps]) FU.done(UU) && this.taps.delete(uU)
      }
      busy(UU) {
        const uU = this.taps.get(UU);
        return !!uU && (!(this.now() - uU.at >= va.d) || (this.taps.delete(UU), !1))
      }
      busyIds() {
        const UU = new Set;
        for (const uU of [...this.taps.keys()]) this.busy(uU) && UU.add(uU);
        return UU
      }
      clear() {
        this.taps.clear()
      }
    }

    function Sx() {
      return performance.now()
    }

    function Zx(UU) {
      const uU = UU.baf2RxNeed.map((UU => {
        let [uU, FU] = UU;
        return [uU, FU]
      }));
      return JSON.stringify([UU.baf2RxFormed, uU, UU.baf2RxBad, UU.baf2RxCells])
    }

    function jx(UU, uU) {
      const FU = 0 !== (uU & ZU),
        tU = 0 !== (UU.baf2RxFlags & ZU);
      return !FU || tU || "running" !== UU.baf2RxState && "idle" !== UU.baf2RxState ? !FU && tU && "scram" === UU.baf2RxState && UU.baf2RxFuel > 0 ? "idle" : UU.baf2RxState : "scram"
    }

    function Qx(UU) {
      return JSON.stringify([UU.baf2BatFormed, UU.baf2BatNeed, UU.baf2BatBad])
    }

    function rx(UU) {
      return UU.join(",")
    }
    class Ix {
      constructor() {
        this.listeners = new Set
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class kx {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(UU, uU) {
        this.lastAt = UU, this.lastUntil = UU + uU
      }
      answered(UU) {
        return this.lastAt >= UU || UU < this.lastUntil
      }
    }
    class Bx {
      constructor(UU, uU) {
        this.send = UU, this.now = uU, this.hold = new cx, this.picked = null, this.notTaken = null
      }
      shown(UU) {
        const uU = this.hold.shown(UU);
        if (this.hold.takeUnmet() && this.picked) {
          var FU;
          const {
            plans: uU,
            ctrl: tU,
            at: aU
          } = this.picked;
          this.picked = null, uU.unpredict(tU), null === (FU = this.notTaken) || void 0 === FU || FU.call(this, UU, aU)
        }
        return uU
      }
      pendingFor(UU) {
        return this.hold.pendingFor(UU)
      }
      hK(UU, uU, FU) {
        UU.predictSize(uU, FU), this.picked = {
          plans: UU,
          ctrl: uU,
          at: this.now()
        }, this.send(SU(uU, "plan", ...FU)), this.hold.set(FU, new Px(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Mx {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sx;
        this.plans = UU, this.readInterior = uU, this.sendRequest = FU, this.now = tU, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new yx, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Ix, this.redraw = null, this.size = new Bx(FU, tU), this.oneShots = new Jx(tU), this.throttle = new Ex((UU => this.sendEchoed("throttle", UU)))
      }
      set(UU) {
        !UU.baf2RxOpen && this.raw && rx(this.raw.baf2RxAt) === rx(UU.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(UU), this.ao(UU)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(UU) {
        this.size.notTaken = UU
      }
      resize(UU) {
        this.raw && (this.size.hK(this.plans, this.raw.baf2RxAt, UU), this.ao(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const UU = this.raw.baf2RxAt;
        this.plans.setStarter(UU, !this.plans.showsStarter(UU)), this.ao(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.ao(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.ao(this.raw)
      }
      send(UU) {
        if (this.raw) {
          for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
          this.sendRequest(SU(this.raw.baf2RxAt, UU, ...FU))
        }
      }
      tap(UU, uU) {
        this.raw && this.oneShots.tap(UU, function(UU, uU) {
          if ("start" === UU) return UU => 0 === (UU.baf2RxFlags & ZU);
          if ("odConfirm" === UU) return UU => 0 !== (UU.baf2RxFlags & jU);
          const FU = Zx(uU);
          return UU => Zx(UU) !== FU
        }(UU, this.raw), uU) && ("start" === UU && (this.startedAt = this.now()), this.ao(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(ZU, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(UU, uU) {
        if (!this.raw) return;
        const FU = UU === ZU ? this.sendEchoed(uU ? "scram" : "start") : this.sendEchoed("od", uU ? 1 : 0);
        this.flags.set(UU, uU, FU), uU && UU === ZU && this.throttle.assume(0, FU), this.ao(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(UU) {
        this.throttle.drag(UU), this.raw && this.ao(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.ao(this.raw)
      }
      subscribe(UU) {
        return this.listeners.subscribe(UU)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(UU) {
        for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
        return this.sendRequest(SU(this.raw.baf2RxAt, UU, ...FU)), new Px(this.now)
      }
      ao(UU) {
        var uU;
        this.raw = UU;
        const FU = this.flags.shown(UU.baf2RxFlags),
          tU = {
            ...UU,
            baf2RxFlags: FU,
            baf2RxTarget: this.throttle.shown(UU.baf2RxTarget),
            baf2RxState: jx(UU, FU)
          },
          aU = this.size.shown(tU.baf2RxDims),
          gU = this.throttle.pendingFor(),
          pU = [this.throttle.pendingFor(UU.baf2RxTarget), this.flags.pendingFor(UU.baf2RxFlags), this.size.pendingFor(UU.baf2RxDims)].some((UU => null !== UU)),
          nU = this.oneShots.busyIds(),
          NU = tU.baf2RxAt;
        let dU, AU, oU = null,
          WU = [Math.max(0, aU[0] - 2), Math.max(0, aU[1] - 2), Math.max(0, aU[2] - 2)];
        if (tU.baf2RxFormed) {
          const [UU, uU, FU] = tU.baf2RxDims;
          WU = [Math.max(0, UU - 2), Math.max(0, uU - 2), Math.max(0, FU - 2)], dU = Array.from(tU.baf2RxCells, Number), AU = `${WU.join(",")}:${tU.baf2RxCells}`
        } else {
          var KU;
          const UU = null === (KU = this.plans.planAt(NU)) || void 0 === KU ? void 0 : KU.box,
            uU = UU ? jF(UU, "reactor", ...aU) : SF(NU, 1, ...aU, ZF("reactor", aU[0])),
            FU = this.readInterior(uU);
          oU = Sn(WU, FU), dU = FU, AU = `${WU.join(",")}:${FU.join("")}`
        }(null === (uU = this.looksOf) || void 0 === uU ? void 0 : uU.key) !== AU && (this.looksOf = {
          key: AU,
          looks: kn(WU, dU)
        }), this.view = {
          status: tU,
          dims: aU,
          plan: oU,
          inner: WU,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(NU),
          odConfirmed: this.odConfirmed || 0 !== (tU.baf2RxFlags & MU),
          guide: this.plans.guideOn(),
          throttlePending: null !== gU,
          pendingFlags: this.flags.pendingMask(),
          busy: nU,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (pU || nU.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.ao(this.raw)
        }), 250))
      }
    }
    class Xx {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sx;
        this.plans = UU, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Ix, this.redraw = null, this.size = new Bx(uU, FU), this.oneShots = new Jx(FU)
      }
      set(UU) {
        !UU.baf2BatOpen && this.view && rx(this.view.status.baf2BatAt) === rx(UU.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(UU), this.ao(UU)
      }
      tap(UU, uU) {
        if (!this.view) return;
        const FU = Qx(this.view.status);
        this.oneShots.tap(UU, (UU => Qx(UU) !== FU), uU) && this.ao(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(UU) {
        this.size.notTaken = UU
      }
      resize(UU) {
        this.view && (this.size.hK(this.plans, this.view.status.baf2BatAt, UU), this.ao(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.ao(this.view.status)
      }
      subscribe(UU) {
        return this.listeners.subscribe(UU)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      ao(UU) {
        const uU = this.size.shown(UU.baf2BatDims),
          FU = this.oneShots.busyIds();
        this.view = {
          status: UU,
          dims: uU,
          capacity: UN(uU, UU.baf2BatDims) ? UU.baf2BatCapacity : Xn(...uU),
          guide: this.plans.guideOn(),
          busy: FU
        }, this.listeners.notify(), FU.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.ao(this.view.status)
        }), 250))
      }
    }
    const Rx = "buildAFactory2Game:";

    function fx() {
      var UU;
      const uU = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!uU) return null;
      const FU = uU.querySelector(".ExitButton");
      return function(UU, uU) {
        const FU = uU ? uU.left - 8 : UU.right;
        return {
          left: UU.left,
          top: UU.top,
          width: Math.max(0, FU - UU.left),
          height: UU.height
        }
      }(uU.getBoundingClientRect(), null !== (UU = null === FU || void 0 === FU ? void 0 : FU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
    }
    const lx = (0, tU.memo)((function(UU) {
      let {
        store: uU
      } = UU;
      const {
        t: FU
      } = (0, Wa.C)(), [aU, gU] = (0, tU.useState)((() => uU.get())), [pU, nU] = (0, tU.useState)((() => performance.now()));
      (0, tU.useEffect)((() => (gU(uU.get()), uU.subscribe((() => {
        gU(uU.get()), nU(performance.now())
      })))), [uU]);
      const {
        alarm: NU,
        boomAt: dU
      } = aU, AU = null !== NU && null !== NU.secs, [oU, WU] = (0, tU.useState)(null);
      (0, tU.useEffect)((() => {
        if (!AU) return;
        WU(fx());
        const UU = setInterval((() => {
          nU(performance.now()), WU(fx())
        }), 250);
        return () => {
          clearInterval(UU)
        }
      }), [AU]);
      const [KU, xU] = (0, tU.useState)(!1);
      return (0, tU.useEffect)((() => {
        if (dU === -1 / 0) return;
        xU(!0);
        const UU = setTimeout((() => {
          xU(!1)
        }), 1300);
        return () => {
          clearTimeout(UU)
        }
      }), [dU]), (0, pg.jsxs)(pg.Fragment, {
        children: [null !== NU && (0, pg.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: FU(NU.hot ? `${Rx}rxAlarmSiren` : `${Rx}rxAlarmDamaged`, {
            amount: String(NU.damage)
          })
        }), null !== NU && null !== NU.secs && (0, pg.jsx)("div", {
          className: oU ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== oU && void 0 !== oU ? oU : void 0,
          "aria-live": "assertive",
          children: FU(`${Rx}rxAlarmCountdown`, {
            amount: String((LU = NU.secs, eU = pU - NU.receivedAt, Math.max(1, Math.ceil(LU - eU / 1e3))))
          })
        }), KU && (0, pg.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var LU, eU
    }));
    class Ox {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      ub(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const FU = UU.baf2RxAlarmAt.join(",");
        let tU = this.snapshot.boomAt;
        if (UU.baf2RxAlarmBoom) this.byReactor.delete(FU), tU = uU;
        else if (UU.baf2RxAlarmDamage <= 0) this.byReactor.delete(FU);
        else {
          var aU;
          this.byReactor.set(FU, {
            damage: UU.baf2RxAlarmDamage,
            secs: null !== (aU = UU.baf2RxAlarmSecs) && void 0 !== aU ? aU : null,
            hot: !0 === UU.baf2RxAlarmHot,
            receivedAt: uU
          })
        }
        this.ao(tU)
      }
      retain(UU) {
        let uU = !1;
        for (const FU of [...this.byReactor.keys()]) UU.has(FU) || (this.byReactor.delete(FU), uU = !0);
        uU && this.ao(this.snapshot.boomAt)
      }
      has(UU) {
        return this.byReactor.has(UU)
      }
      get() {
        return this.snapshot
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      ao(UU) {
        let uU = null;
        for (const FU of this.byReactor.values())(!uU || FU.damage > uU.damage) && (uU = FU);
        this.snapshot = {
          alarm: uU,
          boomAt: UU
        };
        for (const FU of this.listeners) FU()
      }
    }
    const Tx = {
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

    function Hx(UU) {
      return [UU[0], UU[1], UU[2]]
    }

    function mx(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }
    class wx {
      constructor(UU) {
        if (this.plans = UU, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var UU;
            return {
              active: this.glows.flatMap((UU => {
                let {
                  record: uU
                } = UU;
                return uU ? [uU] : []
              })),
              log: [...null !== (UU = this.devLog) && void 0 !== UU ? UU : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var UU;
        return null !== (UU = this.devLog) && void 0 !== UU ? UU : []
      }
      check(UU, uU, FU) {
        const tU = new Set(uU.map((UU => mx(UU.box.ctrl))));
        for (const pU of function(UU, uU) {
            const FU = [],
              tU = new Map(UU);
            UU.clear();
            for (const aU of uU) {
              const uU = fK(aU.box.ctrl),
                gU = aU.formed ? aU.level : 0;
              UU.set(uU, gU), gU > 0 && 0 === tU.get(uU) && FU.push(aU)
            }
            return FU
          }(this.levels, this.plans.all())) tU.has(mx(pU.box.ctrl)) && this.show(UU, pU, "on", FU);
        const aU = this.plans.lastFormed();
        if (null === aU || aU.receivedAt <= this.flashedAt) return null;
        this.flashedAt = aU.receivedAt;
        const gU = function(UU, uU) {
          var FU;
          const tU = fK(UU);
          return null !== (FU = uU.find((UU => fK(UU.box.ctrl) === tU))) && void 0 !== FU ? FU : null
        }(aU.ctrl, uU);
        return gU && this.show(UU, gU, "formed", FU), gU
      }
      fade(UU, uU) {
        0 !== this.glows.length && (this.glows = this.glows.filter((FU => {
          let {
            mesh: tU,
            glow: aU,
            startMs: gU,
            record: pU
          } = FU;
          const nU = (uU - gU) / Tx[aU].ms;
          return nU >= 1 ? (UU.disposeGameMesh(tU), pU && (pU.endMs = uU), !1) : (UU.setGameMesh(tU, {
            visibility: "formed" === aU ? 1 - nU : Math.sin(Math.PI * nU)
          }), !0)
        })))
      }
      dispose(UU) {
        for (const {
            mesh: FU
          }
          of this.glows) UU.disposeGameMesh(FU);
        this.glows = [], this.levels.clear();
        const uU = "undefined" !== typeof window ? window : null;
        (null === uU || void 0 === uU ? void 0 : uU.baf2Glows) === this.devAccessor && delete uU.baf2Glows
      }
      show(UU, uU, FU, tU) {
        const {
          lo: aU,
          hi: gU
        } = oN(uU.box);
        let pU = null;
        this.devLog && (pU = {
          glow: FU,
          ctrl: Hx(uU.box.ctrl),
          lo: Hx(aU),
          hi: Hx(gU),
          startMs: tU,
          endMs: null
        }, this.devLog.push(pU), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(UU, FU, (0, HK.t)(aU, gU, Tx[FU].thick)),
          glow: FU,
          startMs: tU,
          record: pU
        })
      }
      build(UU, uU, FU) {
        const tU = (0, HK.m)(UU, FU, {
          rgb: Tx[uU].colour,
          alpha: 1
        });
        return UU.setGameMesh(tU, {
          visibility: 0
        }), tU
      }
    }
    const Yx = 1 / .6,
      Vx = {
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
        blendMode: Wn.g.Standard,
        soft: !0
      },
      Dx = {
        ...Vx,
        size: [.25, .4],
        count: 2
      };

    function UL(UU) {
      return {
        colours: [UU, UU],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Wn.g.Add,
        soft: !1
      }
    }
    const uL = UL([150, 225, 255]),
      FL = UL([185, 145, 255]),
      tL = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function aL(UU) {
      const uU = Gu[UU];
      return null === uU.fuelSlot || Hu(uU) ? tL.includes(UU) ? FL : uL : Vx
    }
    const gL = {
        kind: "smokePuff"
      },
      pL = [.2, .025, .2];

    function nL(UU, uU) {
      const [
        [FU, tU, aU],
        [gU, pU, nU]
      ] = UU.colours;
      return {
        texture: UU.soft ? gL : "square_particle",
        capacity: uU,
        minLifeTime: UU.life[0] / Yx,
        maxLifeTime: UU.life[1] / Yx,
        minEmitPower: UU.power[0] * Yx,
        maxEmitPower: UU.power[1] * Yx,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        emitRate: 0,
        gravity: [0, UU.lift * Yx * Yx, 0],
        dir1: [-UU.spread, 1, -UU.spread],
        dir2: [UU.spread, 1, UU.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [FU, tU, aU, UU.alpha],
          maxColor: [gU, pU, nU, UU.alpha]
        }, {
          timeFraction: 1,
          minColor: [FU, tU, aU, 0],
          maxColor: [gU, pU, nU, 0]
        }],
        blendMode: UU.blendMode
      }
    }
    class NL {
      constructor(UU) {
        this.fixed = UU, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(UU, uU, FU) {
        var tU;
        if (FU === this.lastFrame) return !1;
        this.lastFrame = FU;
        const aU = this.at;
        aU[0] = uU[0] + .5, aU[1] = uU[1] + 1.025, aU[2] = uU[2] + .5;
        const gU = null !== (tU = this.fixed) && void 0 !== tU ? tU : nU() ? Dx : Vx;
        let pU = this.particles.get(gU);
        return pU || (pU = UU.createParticles(function(UU) {
          return nL(UU, Math.ceil(12 * UU.count * UU.life[1]) + UU.count)
        }(gU), {
          pos: aU,
          half: pL
        }), this.particles.set(gU, pU)), pU.moveTo(aU), pU.emit(gU.count), !0
      }
      dispose() {
        for (const UU of this.particles.values()) UU.stop();
        this.particles.clear()
      }
    }
    class dL {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(UU) {
        this.indexed = !0;
        for (const uU of bu) {
          const FU = aL(uU);
          for (let tU = 1; tU <= 4; tU++) {
            const aU = UU.blockNameToBlockId(`${uU}|meta|rot${tU}|Running`, !0);
            if (null === aU) continue;
            let gU = this.pufferIndexByStyle.get(FU);
            void 0 === gU && (gU = this.pufferList.push(new NL(FU === Vx ? null : FU)) - 1, this.pufferIndexByStyle.set(FU, gU)), this.pufferIndexById[aU] = gU + 1
          }
        }
      }
      onAfterRender(UU, uU) {
        this.indexed || this.index(UU);
        const FU = performance.now(),
          tU = 0 === this.lastMs ? 0 : Math.min(FU - this.lastMs, 250) / 1e3;
        this.lastMs = FU, this.frame++, UU.particlesEnabled() ? (this.scan(UU, uU), this.puff(UU, tU)) : this.sources = []
      }
      dispose() {
        for (const UU of this.pufferList) UU.dispose();
        this.sources = [], this.found = []
      }
      scan(UU, uU) {
        0 === this.scanRow && (this.origin = [Math.floor(uU[0]) - 12, Math.floor(uU[1]) - 6, Math.floor(uU[2]) - 12]);
        const FU = Math.min(this.scanRow + 16, 325),
          [tU, aU, gU] = this.origin,
          pU = this.hits;
        pU.length = 0;
        for (let nU = this.scanRow; nU < FU; nU++) {
          const uU = tU + nU % 25,
            FU = aU + Math.floor(nU / 25);
          UU.scanBlocks(uU, FU, gU, uU + 1, FU + 1, gU + 25, this.pufferIndexById, pU)
        }
        for (let nU = 0; nU < pU.length; nU += 4) {
          const UU = pU[nU + 3];
          this.found.push({
            pos: [pU[nU], pU[nU + 1], pU[nU + 2]],
            iA: UU,
            puffer: this.pufferList[this.pufferIndexById[UU] - 1]
          })
        }
        this.scanRow = FU, 325 === FU && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(UU, uU) {
        const FU = this.sources.length;
        if (0 !== FU) {
          this.budget = Math.min(this.budget + Math.min(FU / 1.2, 12) * uU, 2);
          for (let uU = 0; uU < FU && this.budget >= 1; uU++) {
            const uU = this.sources[this.cursor % FU];
            this.cursor = (this.cursor + 1) % FU, UU.getBlockId(uU.pos[0], uU.pos[1], uU.pos[2]) === uU.iA && (uU.puffer.puff(UU, uU.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const AL = {
        ...UL([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      oL = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function WL(UU) {
      return 0 === UU.spots.length ? 0 : Math.min(1 * UU.level, 4)
    }

    function KL(UU) {
      return 0 === UU.glass.length ? 0 : Math.min(.75 * UU.level, 3)
    }

    function xL(UU) {
      return `${UU.ctrl.join(",")}:${UU.rot}:${UU.cu},${UU.cv}:${UU.w},${UU.h},${UU.d}`
    }

    function LL(UU, uU) {
      const FU = uU.w - 2,
        tU = uU.h - 2,
        aU = uU.d - 2,
        gU = [];
      for (let pU = 0; pU < FU * tU * aU; pU++) {
        const nU = pU % FU,
          NU = Math.floor(pU / FU) % aU,
          dU = Math.floor(pU / (FU * aU));
        if (nU > 0 && nU < FU - 1 && NU > 0 && NU < aU - 1 && dU > 0 && dU < tU - 1) continue;
        const AU = XF(uU, OF(uU, pU)),
          oU = ox(UU, AU);
        if (null !== oU && "Fuel Rod" === vF(oU))
          for (const uU of oL) {
            const FU = [AU[0] + uU[0], AU[1] + uU[1], AU[2] + uU[2]];
            bL(UU, FU) && gU.push(qL(FU, uU))
          }
      }
      return gU
    }

    function eL(UU, uU) {
      const {
        lo: FU,
        hi: tU
      } = oN(uU), aU = [];
      for (let gU = FU[0]; gU < tU[0]; gU++)
        for (let uU = FU[1]; uU < tU[1]; uU++) {
          const pU = gU === FU[0] || gU === tU[0] - 1 || uU === FU[1] || uU === tU[1] - 1 ? 1 : Math.max(1, tU[2] - 1 - FU[2]);
          for (let nU = FU[2]; nU < tU[2]; nU += pU) {
            const pU = [gU, uU, nU];
            if (!bL(UU, pU)) continue;
            const NU = gU === FU[0] ? oL[1] : gU === tU[0] - 1 ? oL[0] : nU === FU[2] ? oL[5] : nU === tU[2] - 1 ? oL[4] : uU === FU[1] ? oL[3] : oL[2];
            aU.push(qL(pU, NU))
          }
        }
      return aU
    }

    function bL(UU, uU) {
      const FU = ox(UU, uU);
      return null !== FU && "Reactor Glass" === vF(FU)
    }

    function qL(UU, uU) {
      return [
        [UU[0] + .5 + .55 * uU[0], UU[1] + .5 + .55 * uU[1], UU[2] + .5 + .55 * uU[2]],
        [0 === uU[0] ? .4 : .02, 0 === uU[1] ? .4 : .02, 0 === uU[2] ? .4 : .02]
      ]
    }
    class CL {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(UU, uU, FU, tU) {
        const aU = [],
          gU = new Set;
        for (const dU of uU) {
          var pU, nU, NU;
          const {
            box: uU
          } = dU;
          if ("reactor" !== dU.kind || dU.level <= 0 || (uU.ctrl[0] - FU[0]) ** 2 + (uU.ctrl[1] - FU[1]) ** 2 + (uU.ctrl[2] - FU[2]) ** 2 > 576) continue;
          const AU = xL(uU);
          gU.add(AU);
          let oU = this.spots.get(AU);
          if ((!oU || tU - oU.at > 3e3) && (oU = {
              at: tU,
              spots: LL(UU, uU),
              glass: eL(UU, uU)
            }, this.spots.set(AU, oU)), 0 === oU.spots.length && 0 === oU.glass.length) continue;
          const WU = this.sparking.find((UU => UU.key === AU));
          aU.push({
            key: AU,
            level: dU.level,
            spots: oU.spots,
            glass: oU.glass,
            budget: null !== (pU = null === WU || void 0 === WU ? void 0 : WU.budget) && void 0 !== pU ? pU : 0,
            cursor: null !== (nU = null === WU || void 0 === WU ? void 0 : WU.cursor) && void 0 !== nU ? nU : 0,
            glassBudget: null !== (NU = null === WU || void 0 === WU ? void 0 : WU.glassBudget) && void 0 !== NU ? NU : 0
          })
        }
        for (const dU of this.spots.keys()) gU.has(dU) || this.spots.delete(dU);
        this.sparking = aU
      }
      emit(UU, uU, FU) {
        var tU;
        if (0 === this.sparking.length || !UU.particlesEnabled() || FU === this.lastFrame) return;
        this.lastFrame = FU;
        let aU = 0,
          gU = 0;
        for (const xU of this.sparking) aU += WL(xU), gU += KL(xU);
        const pU = aU > 8 ? 8 / aU : 1,
          nU = gU > 6 ? 6 / gU : 1;
        let NU, dU = null,
          AU = null;
        for (const xU of this.sparking) xU.budget = Math.min(xU.budget + WL(xU) * pU * uU, 2), xU.budget >= 1 && (!dU || xU.budget > dU.budget) && (dU = xU), xU.glassBudget = Math.min(xU.glassBudget + KL(xU) * nU * uU, 2), xU.glassBudget >= 1 && (!AU || xU.glassBudget > AU.glassBudget) && (AU = xU);
        if (dU) dU.budget--, NU = dU.spots[dU.cursor++ % dU.spots.length];
        else {
          if (!AU) return;
          AU.glassBudget--, NU = AU.glass[Math.floor(Math.random() * AU.glass.length)]
        }
        const [oU, WU] = NU, KU = null !== (tU = this.emitter) && void 0 !== tU ? tU : this.create(UU, oU, WU);
        KU.moveTo(oU, WU), KU.emit(AL.count)
      }
      dispose() {
        var UU;
        null === (UU = this.emitter) || void 0 === UU || UU.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(UU, uU, FU) {
        const tU = Math.ceil(14 * AL.count * AL.life[1]) + AL.count;
        return this.emitter = UU.createParticles(nL(AL, tU), {
          pos: uU,
          half: FU
        }), this.emitter
      }
    }
    const vL = [2, 3.2],
      iL = 1 / 3,
      sL = 1 / .6,
      GL = {
        texture: gL,
        capacity: Math.ceil(18 * vL[1]) + 4,
        minLifeTime: vL[0] / sL,
        maxLifeTime: vL[1] / sL,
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
        blendMode: Wn.g.Standard
      };
    class PL {
      constructor(UU) {
        this.plans = UU, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new CL, this.frame = 0, this.outline = new wx(UU)
      }
      onAfterRender(UU, uU, FU) {
        const tU = performance.now(),
          aU = 0 === this.lastMs ? 0 : Math.min(tU - this.lastMs, 250) / 1e3;
        if (this.lastMs = tU, this.outline.fade(UU, tU), this.puff(UU, aU, FU), this.sparks.emit(UU, aU, this.frame++), tU - this.lastCheckMs < 150) return;
        this.lastCheckMs = tU;
        const gU = this.plans.all().filter((UU => UU.formed && hL(UU.box.ctrl, FU) <= 4096));
        this.plumes = gU.filter((UU => "reactor" === UU.kind && UU.level > 0)).map((UU => ({
          box: UU.box,
          level: UU.level
        }))), this.updateHums(UU, uU, gU, FU), this.sparks.update(UU, gU, FU, tU), this.chimeFormed(UU, uU, gU, tU)
      }
      dispose(UU) {
        var uU;
        this.outline.dispose(UU), null === (uU = this.steam) || void 0 === uU || uU.dispose(), this.steam = null, this.sparks.dispose();
        for (const FU of this.hums.values()) FU.stop();
        this.hums.clear()
      }
      chimeFormed(UU, uU, FU, tU) {
        const aU = this.outline.check(UU, FU, tU);
        aU && UU.playSound(uU, "exp_levelup", .6, 1, {
          lg: [aU.box.ctrl[0] + .5, aU.box.ctrl[1], aU.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(UU, uU, FU) {
        const tU = this.plumes;
        if (0 === tU.length || !UU.particlesEnabled()) return void(this.plumeBudget = 0);
        const aU = tU.reduce(((UU, uU) => UU + 3 * uU.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + aU * uU, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let gU = this.plumeCursor % (aU / 3);
        this.plumeCursor++;
        let pU = tU[0];
        for (const oU of tU) {
          if (gU < oU.level) {
            pU = oU;
            break
          }
          gU -= oU.level
        }
        const {
          lo: nU,
          hi: NU
        } = oN(pU.box);
        if (function(UU, uU, FU) {
            const tU = Math.max(UU[0] - FU[0], 0, FU[0] - uU[0]),
              aU = Math.max(UU[2] - FU[2], 0, FU[2] - uU[2]);
            return Math.hypot(tU, FU[1] - uU[1], aU)
          }(nU, NU, FU) < 6 && Math.random() > iL) return;
        const dU = [(nU[0] + NU[0]) / 2, NU[1] + .05, (nU[2] + NU[2]) / 2],
          AU = [(NU[0] - nU[0]) / 2 - .5, .05, (NU[2] - nU[2]) / 2 - .5];
        this.steam ??= UU.createParticles(GL, {
          pos: dU,
          half: AU
        }), this.steam.moveTo(dU, AU), this.steam.emit(1)
      }
      updateHums(UU, uU, FU, tU) {
        const aU = new Map;
        for (const pU of FU) "reactor" === pU.kind && pU.level > 0 && hL(pU.box.ctrl, tU) <= 576 && aU.set(`${gU=pU.box.ctrl,`${gU[0]},${gU[1]},${gU[2]}`}:${pU.level}`, pU);
        var gU;
        for (const [pU, nU] of this.hums) aU.has(pU) || (nU.stop(), this.hums.delete(pU));
        for (const [pU, nU] of aU) {
          if (this.hums.has(pU)) continue;
          const {
            lo: FU,
            hi: tU
          } = oN(nU.box), aU = [(FU[0] + tU[0]) / 2, FU[1], (FU[2] + tU[2]) / 2], gU = UU.playSound(uU, "rocketEngineLoop", .08 + .06 * nU.level, .55, {
            lg: aU,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          gU && this.hums.set(pU, gU)
        }
      }
    }

    function hL(UU, uU) {
      return (UU[0] - uU[0]) ** 2 + (UU[1] - uU[1]) ** 2 + (UU[2] - uU[2]) ** 2
    }
    class EL {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      ub(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const tU = [UU.baf2BombAt[0], UU.baf2BombAt[1], UU.baf2BombAt[2]],
          aU = UU.baf2BombR;
        if (UU.baf2BombBoom) {
          const UU = Math.hypot(uU[0] - tU[0], uU[1] - tU[1], uU[2] - tU[2]);
          this.ao({
            fuse: null,
            blast: {
              at: tU,
              r: aU,
              receivedAt: FU,
              distance: UU,
              flash: UU <= 3 * aU
            }
          })
        } else this.ao({
          ...this.snapshot,
          fuse: UU.baf2BombMs > 0 ? {
            at: tU,
            r: aU,
            endsAt: FU + UU.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      ao(UU) {
        this.snapshot = UU;
        for (const uU of this.listeners) uU()
      }
    }
    const yL = (0, tU.memo)((function(UU) {
      var uU;
      let {
        store: FU
      } = UU;
      const {
        t: aU
      } = (0, Wa.C)(), [gU, pU] = (0, tU.useState)((() => FU.get())), [nU, NU] = (0, tU.useState)((() => performance.now()));
      (0, tU.useEffect)((() => (pU(FU.get()), FU.subscribe((() => {
        pU(FU.get()), NU(performance.now())
      })))), [FU]);
      const {
        fuse: dU,
        blast: AU
      } = gU;
      (0, tU.useEffect)((() => {
        if (!dU) return;
        const UU = setInterval((() => {
          NU(performance.now())
        }), 250);
        return () => {
          clearInterval(UU)
        }
      }), [dU]);
      const [oU, WU] = (0, tU.useState)(!1);
      (0, tU.useEffect)((() => {
        if (null === AU || void 0 === AU || !AU.flash) return;
        WU(!0);
        const UU = setTimeout((() => {
          WU(!1)
        }), 2500);
        return () => {
          clearTimeout(UU)
        }
      }), [AU]);
      const KU = dU ? function(UU, uU) {
        return UU.endsAt <= uU ? 0 : Math.ceil((UU.endsAt - uU) / 1e3)
      }(dU, nU) : 0;
      return (0, pg.jsxs)(pg.Fragment, {
        children: [KU > 0 && (0, pg.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: aU("buildAFactory2Game:bombCountdown", {
            amount: String(KU),
            radius: String(null !== (uU = null === dU || void 0 === dU ? void 0 : dU.r) && void 0 !== uU ? uU : 0)
          })
        }), oU && (0, pg.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function cL(UU) {
      const uU = Math.min(4, Math.max(1, UU / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * UU / 4)),
        capSpread: Math.min(5 * UU / 8, 24 * uU),
        capThick: 6 * uU,
        stemHalfWidth: 3 * uU,
        puffScale: uU
      }
    }
    class zL {
      constructor() {
        this.ld = !1
      }
      hold(UU) {
        UU.getCameraFar() < 1e3 && (UU.setCameraFar(1e3), this.ld = !0)
      }
      release(UU) {
        this.ld && (this.ld = !1, UU.setCameraFar(null))
      }
    }
    const JL = 1 / .6,
      SL = [.2, .1, .2],
      ZL = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      jL = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Wn.g.Standard,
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
      QL = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Wn.g.Standard,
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
      rL = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Wn.g.Standard,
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
      IL = {
        texture: gL,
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
        blendMode: Wn.g.Add
      };
    class kL {
      constructor(UU) {
        this.store = UU, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new zL, this.timers = []
      }
      onAfterRender(UU, uU) {
        const FU = performance.now(),
          tU = 0 === this.lastMs ? 0 : Math.min(FU - this.lastMs, 250) / 1e3;
        this.lastMs = FU;
        const {
          fuse: aU,
          blast: gU
        } = this.store.get();
        null !== gU && gU !== this.shownBlast && (this.shownBlast = gU, this.startBlast(UU, uU, gU, FU));
        const pU = UU.particlesEnabled();
        null !== aU && aU.endsAt > FU && pU ? this.emitBeacon(UU, aU, tU, FU) : this.beaconBudget = 0, null !== this.cloud && (FU - this.cloud.startMs > 33e3 ? this.disposeCloud(UU) : (this.far.hold(UU), pU && this.emitCloud(UU, tU, FU)))
      }
      dispose(UU) {
        var uU;
        null === (uU = this.beacon) || void 0 === uU || uU.dispose(), this.beacon = null, this.disposeCloud(UU);
        for (const FU of this.timers) clearTimeout(FU);
        this.timers.length = 0
      }
      emitBeacon(UU, uU, FU, tU) {
        const aU = uU.endsAt - tU < 5e3 ? 350 : 1e3,
          gU = .5 + .5 * Math.sin(2 * Math.PI * tU / aU);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * gU * FU, 4), this.beaconBudget < 1) return;
        const pU = Math.floor(this.beaconBudget);
        this.beaconBudget -= pU;
        const [nU, NU, dU] = uU.at, AU = [nU + .5, NU + 1.1, dU + .5];
        this.beacon ??= UU.createParticles(IL, {
          pos: AU,
          half: SL
        }), this.beacon.moveTo(AU), this.beacon.emit(pU)
      }
      startBlast(UU, uU, FU, tU) {
        var aU;
        null === (aU = this.beacon) || void 0 === aU || aU.dispose(), this.beacon = null, this.disposeCloud(UU);
        const gU = (0, dn.isMobile)() ? .5 : 1;
        this.streams = [jL, QL, rL].map((UU => {
          const uU = Math.round(UU.count * gU);
          return {
            spec: UU,
            particles: null,
            rate: uU / ((UU.toMs - UU.fromMs) / 1e3),
            budget: 0,
            left: uU
          }
        })), this.cloud = {
          blast: FU,
          startMs: tU
        };
        const pU = Math.max(.25, 1 - FU.distance / (6 * FU.r)),
          nU = FU.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [FU, tU, aU] of ZL) ML(UU, uU, FU, pU * tU, aU)
        }), nU))
      }
      emitCloud(UU, uU, FU) {
        const {
          blast: tU,
          startMs: aU
        } = this.cloud, gU = FU - aU, [pU, nU, NU] = tU.at, dU = cL(tU.r);
        for (const AU of this.streams) {
          const {
            spec: FU
          } = AU;
          if (AU.left <= 0 || gU < FU.fromMs) continue;
          AU.budget += AU.rate * uU;
          const aU = Math.min(Math.floor(AU.budget), AU.left);
          if (aU < 1) continue;
          AU.budget -= aU, AU.left -= aU;
          const oU = AU.particles ??= this.createStream(UU, FU, tU);
          if (FU === jL) {
            const UU = dU.stemHalfWidth;
            oU.moveTo([pU, nU + 1, NU], [UU, 1, UU])
          } else if (FU === QL) {
            const UU = dU.capSpread * Math.min(1, (gU - FU.fromMs) / 3e3),
              uU = Math.sqrt(Math.random()),
              tU = 2 * Math.random() * Math.PI,
              aU = Math.cos(tU) * uU,
              AU = Math.sin(tU) * uU,
              WU = pU + aU * UU,
              KU = NU + AU * UU,
              xU = dU.capThick,
              LU = nU + dU.capHeight + xU * (1 - uU * uU) * 2;
            oU.setDirections([.7 * aU, .05, .7 * AU], [aU, .2, AU]), oU.moveTo([WU, LU, KU], [xU, xU, xU])
          } else {
            this.ringAngle += 2.39996;
            const UU = Math.cos(this.ringAngle),
              uU = Math.sin(this.ringAngle);
            oU.setDirections([UU, .05, uU], [UU, .1, uU]), oU.moveTo([pU + 2 * UU, nU + .5, NU + 2 * uU], [0, .5, 0])
          }
          oU.emit(aU)
        }
      }
      createStream(UU, uU, FU) {
        const {
          r: tU
        } = FU, aU = Math.max(uU.life[0], tU / 25), gU = uU === rL ? [.9 * aU, aU] : uU.life, pU = cL(tU), nU = uU === rL ? 1 : pU.puffScale, NU = {
          texture: gL,
          capacity: uU.count + 4,
          minLifeTime: gU[0] / JL,
          maxLifeTime: gU[1] / JL,
          minSize: uU.size[0] * nU,
          maxSize: uU.size[1] * nU,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, uU.gravity * JL * JL, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: uU.from[0],
            maxColor: uU.from[1]
          }, {
            timeFraction: .6,
            minColor: BL(uU.from[0], uU.to[0]),
            maxColor: BL(uU.from[1], uU.to[1])
          }, {
            timeFraction: 1,
            minColor: uU.to[0],
            maxColor: uU.to[1]
          }],
          blendMode: uU.blend
        };
        if (uU === jL) {
          const UU = pU.capHeight / ((gU[0] + gU[1]) / 2);
          NU.minEmitPower = .9 * UU * JL, NU.maxEmitPower = 1.05 * UU * JL, NU.dir1 = [-.1, 1, -.1], NU.dir2 = [.1, 1, .1]
        } else uU === QL ? (NU.minEmitPower = 1.2, NU.maxEmitPower = 2, NU.dir1 = [-1, .05, -1], NU.dir2 = [1, .2, 1]) : (NU.minEmitPower = 39.583333333333336, NU.maxEmitPower = 41.66666666666667, NU.dir1 = [1, 0, 0], NU.dir2 = [1, 0, 0]);
        return UU.createParticles(NU, {
          pos: FU.at
        })
      }
      disposeCloud(UU) {
        for (const FU of this.streams) {
          var uU;
          null === (uU = FU.particles) || void 0 === uU || uU.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(UU)
      }
    }

    function BL(UU, uU) {
      return [(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2, .75 * UU[3]]
    }

    function ML(UU, uU, FU, tU, aU) {
      try {
        UU.playSound(uU, FU, tU, aU)
      } catch (gU) {
        console.error(gU)
      }
    }
    const XL = {
        capacity: 720,
        perS: 100
      },
      RL = {
        capacity: 320,
        perS: 44
      };
    class fL {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(UU, uU) {
        this.zone = {
          centre: [...UU.centre],
          r: UU.r,
          band: UU.band ? [UU.band[0], UU.band[1]] : void 0
        }, this.endsAt = uU
      }
      stop() {
        this.zone = null
      }
      ub(UU, uU) {
        const {
          baf2FalloutMs: FU,
          baf2FalloutAt: tU,
          baf2FalloutR: aU,
          baf2FalloutY: gU
        } = UU;
        FU > 0 && tU && void 0 !== aU ? this.start({
          centre: tU,
          r: aU,
          band: gU
        }, uU + FU) : this.stop()
      }
      perS(UU, uU, FU) {
        const tU = this.zone;
        if (!tU) return 0;
        const aU = this.endsAt - UU;
        return aU <= 0 ? (this.zone = null, 0) : tU.band && (uU[1] < tU.band[0] || uU[1] > tU.band[1]) || Math.hypot(uU[0] - tU.centre[0], uU[2] - tU.centre[2]) > tU.r ? 0 : FU.perS * Math.min(1, aU / 5e3)
      }
    }
    const lL = [5, 7],
      OL = [24, 8, 24],
      TL = .5,
      HL = 1 / .6,
      mL = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class wL {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dn.isMobile)();
        this.state = new fL, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(UU) {
          return UU ? RL : XL
        }(UU)
      }
      startFallout(UU, uU) {
        this.state.start(UU, uU)
      }
      stopFallout() {
        this.state.stop()
      }
      ub(UU) {
        this.state.ub(UU, performance.now())
      }
      onAfterRender(UU, uU) {
        var FU;
        const tU = performance.now(),
          aU = 0 === this.lastMs ? 0 : Math.min(tU - this.lastMs, 250) / 1e3;
        this.lastMs = tU;
        const gU = this.state.perS(tU, uU, this.tier);
        if (gU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + gU * aU, gU / 4);
        const pU = Math.floor(this.budget);
        if (pU < 1) return;
        this.budget -= pU;
        const nU = this.at;
        nU[0] = uU[0], nU[1] = uU[1] + 12, nU[2] = uU[2];
        const NU = null !== (FU = this.systems) && void 0 !== FU ? FU : this.create(UU, nU),
          dU = this.amounts;
        dU[0] = 0, dU[1] = 0;
        for (let AU = 0; AU < pU; AU++) dU[Math.random() < .3 ? 1 : 0]++;
        for (let AU = 0; AU < NU.length; AU++) dU[AU] > 0 && (NU[AU].moveTo(nU, OL), NU[AU].emit(dU[AU]))
      }
      dispose() {
        for (const uU of null !== (UU = this.systems) && void 0 !== UU ? UU : []) {
          var UU;
          uU.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(UU, uU) {
        return this.systems = mL.map((FU => {
          let {
            rgba: [tU, aU, gU, pU],
            share: nU
          } = FU;
          const NU = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * nU),
            minLifeTime: lL[0] / HL,
            maxLifeTime: lL[1] / HL,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [TL, -1, TL],
            colorGradients: [{
              timeFraction: 0,
              minColor: [tU, aU, gU, 0]
            }, {
              timeFraction: .15,
              minColor: [tU, aU, gU, pU]
            }, {
              timeFraction: .8,
              minColor: [tU, aU, gU, pU]
            }, {
              timeFraction: 1,
              minColor: [tU, aU, gU, 0]
            }],
            blendMode: Wn.g.Standard
          };
          return UU.createParticles(NU, {
            pos: uU,
            half: OL
          })
        })), this.systems
      }
    }
    const YL = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function VL(UU) {
      const uU = /\|rot(\d)/.exec(UU);
      return YL[uU ? Number(uU[1]) : 1]
    }
    var DL = FU(717),
      Ue = FU(41784);
    const ue = new Set(DL.q);

    function Fe(UU) {
      if (-2 !== UU.count) return null;
      const uU = YU(UU.item);
      return null !== uU && ue.has(uU) ? uU : null
    }

    function te(UU) {
      const {
        width: uU,
        height: FU
      } = (0, Ue.d)(UU).hitBoxDimensions;
      return .55 / Math.max(uU, FU)
    }

    function ae(UU, uU, FU) {
      if (!FU) return !1;
      const tU = UU[0] + .5 - uU[0],
        aU = UU[1] + .5 - uU[1],
        gU = UU[2] + .5 - uU[2];
      return tU * tU + aU * aU + gU * gU <= 576
    }

    function ge(UU, uU) {
      return Math.atan2(UU[0], UU[2]) + Math.PI + uU
    }

    function pe(UU, uU) {
      const FU = 2 * Math.PI;
      return (UU + FU * uU / 1e4) % FU
    }
    class ne {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = UU, this.now = uU, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = UU.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(UU, uU) {
        if (0 === this.farms.size) return;
        const FU = this.now(),
          tU = Number.isNaN(this.frameMs) ? 0 : Math.min(FU - this.frameMs, 100);
        this.frameMs = FU, FU - this.checkedMs >= 1e3 && (this.checkedMs = FU, this.check(UU, uU));
        for (const aU of this.farms.values()) aU.shown && aU.running && null !== aU.model && tU > 0 && (aU.spin = pe(aU.spin, tU), aU.model.setPose(aU.feet, ge(aU.front, aU.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const UU of this.farms.values()) this.drop(UU);
        this.farms.clear()
      }
      sync() {
        const UU = new Set;
        for (const uU of this.labels.list()) {
          const FU = Fe(uU);
          if (null === FU) continue;
          UU.add(uU.key);
          const tU = this.farms.get(uU.key);
          if ((null === tU || void 0 === tU ? void 0 : tU.mob) === FU) continue;
          tU && this.drop(tU);
          const [aU, gU, pU] = uU.pos;
          this.farms.set(uU.key, {
            pos: uU.pos,
            feet: [aU + .5, gU + 1, pU + .5],
            mob: FU,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [uU, FU] of this.farms) UU.has(uU) || (this.drop(FU), this.farms.delete(uU));
        this.checkedMs = -1 / 0
      }
      check(UU, uU) {
        for (const FU of this.farms.values()) {
          const [tU, aU, gU] = FU.pos, pU = ox(UU, FU.pos);
          null !== pU && vF(pU) === fU && ae(FU.pos, uU, "Air" === ox(UU, [tU, aU + 1, gU])) ? (FU.running = pU.endsWith("|Running"), FU.front = VL(pU), null === FU.model && (FU.model = UU.createMobModel(FU.mob, te(FU.mob)), null === FU.model) || (FU.model.setPose(FU.feet, ge(FU.front, FU.spin)), FU.shown || (FU.model.setVisible(!0), FU.shown = !0))) : (FU.shown && null !== FU.model && FU.model.setVisible(!1), FU.shown = !1)
        }
      }
      drop(UU) {
        var uU;
        null === (uU = UU.model) || void 0 === uU || uU.dispose(), UU.model = null, UU.shown = !1
      }
    }
    class Ne {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(UU) {
        var uU;
        this.island = UU.baf2ColIsland, this.islandSite = (uU = UU.baf2ColSite) && 8 === uU.length ? {
          spawnXZ: [uU[0], uU[1]],
          coreXZ: [uU[2], uU[3]],
          minXZ: [uU[4], uU[5]],
          maxXZ: [uU[6], uU[7]]
        } : null, this.views = UU.baf2ColList.map((UU => ({
          entry: Au(UU)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(UU) {
        this.status = UU, this.emit()
      }
      onOpen(UU) {
        this.openHeld = UU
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
        return this.views.map((UU => UU.entry))
      }
      entryAtRoot(UU) {
        var uU;
        return null === (uU = this.views.find((uU => {
          let {
            entry: FU
          } = uU;
          return FU.focus[0] === UU[0] && FU.focus[1] === UU[1] + 1 && FU.focus[2] === UU[2]
        }))) || void 0 === uU ? void 0 : uU.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(UU, uU) {
        return eN(this.entries(), UU, uU)
      }
      lookSource() {
        return {
          handles: UU => Ft(UU) >= 0 || tt(UU),
          line: (UU, uU) => this.lookLine(UU, uU),
          version: () => this.beamsVersion
        }
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const UU of this.listeners) UU()
      }
    }
    const de = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((UU => UU / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((UU => [UU, UU + 1, UU + 2, UU, UU + 2, UU + 3]))
    };

    function Ae(UU, uU, FU, tU, aU, gU, pU) {
      let nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const NU = Math.cos(nU),
        dU = Math.sin(nU),
        AU = UU.positions.length / 3,
        {
          positions: oU,
          indices: WU
        } = de;
      for (let KU = 0; KU < oU.length; KU += 3) {
        const nU = oU[KU] * aU,
          AU = oU[KU + 2] * pU;
        UU.positions.push(uU + nU * NU + AU * dU, FU + oU[KU + 1] * gU, tU - nU * dU + AU * NU)
      }
      for (const KU of WU) UU.indices.push(AU + KU)
    }

    function oe(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return uU < 1 ? {
        rgb: UU,
        alpha: uU
      } : {
        rgb: UU,
        alpha: 1,
        opaque: !0
      }
    }
    class We {
      constructor(UU, uU) {
        this.style = UU, this.perSource = uU, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(UU) {
        this.sources = UU, 0 === UU.length && (this.budget = 0)
      }
      Bo(UU, uU, FU) {
        const tU = this.sources.length;
        if (0 !== tU) {
          var aU, gU;
          this.budget = Math.min(this.budget + (aU = tU, gU = this.perSource, Math.min(aU * gU, JN) * uU), 2);
          for (let uU = 0; uU < tU && this.budget >= 1; uU++) {
            const uU = this.sources[this.cursor % tU];
            this.cursor = (this.cursor + 1) % tU;
            if (!(Math.max(Math.abs(uU.x - FU[0]), Math.abs(uU.y - FU[1]), Math.abs(uU.z - FU[2])) > 32)) return this.puff(UU, uU), void this.budget--
          }
        }
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.dispose(), this.particles = null, this.sources = []
      }
      puff(UU, uU) {
        let {
          x: FU,
          y: tU,
          z: aU,
          h: gU,
          faces: pU
        } = uU;
        const nU = function(UU, uU, FU, tU, aU) {
            const [gU, pU, nU] = aU[Math.floor(Math.random() * aU.length)], NU = .04, dU = (UU, uU, FU) => UU > 0 ? uU + FU + NU : UU < 0 ? uU - NU : uU + .1, AU = (UU, uU, FU) => UU > 0 ? uU + FU + NU : UU < 0 ? uU - NU : uU + FU - .1, oU = [dU(gU, UU, 1), dU(pU, uU, tU), dU(nU, FU, 1)], WU = [AU(gU, UU, 1), AU(pU, uU, tU), AU(nU, FU, 1)];
            return {
              pos: [(oU[0] + WU[0]) / 2, (oU[1] + WU[1]) / 2, (oU[2] + WU[2]) / 2],
              half: [(WU[0] - oU[0]) / 2, (WU[1] - oU[1]) / 2, (WU[2] - oU[2]) / 2],
              out: [gU, pU, nU]
            }
          }(FU, tU, aU, gU, pU),
          {
            style: NU
          } = this,
          dU = this.particles ??= UU.createParticles(nL(NU, Math.ceil(NU.count * JN * NU.life[1]) + 4), nU);
        dU.moveTo(nU.pos, nU.half);
        const [AU, oU, WU] = nU.out, KU = NU.spread;
        dU.setDirections([AU - KU, .6 + oU, WU - KU], [AU + KU, 1 + oU, WU + KU]), dU.emit(NU.count)
      }
    }
    const Ke = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class xe {
      constructor() {
        this.green = new We(ZN.green, cN), this.pink = new We(ZN.pink, zN), this.colliders = [], this.lastMs = 0
      }
      setSources(UU) {
        this.colliders = UU;
        const uU = [],
          FU = [];
        for (const tU of UU) {
          const [UU, aU, gU] = tU.focus;
          uU.push({
            x: UU,
            y: aU - 1,
            z: gU,
            h: 2,
            faces: Ke
          });
          for (let uU = 0; uU < 4; uU++) {
            if (!tU.live[uU]) continue;
            const [UU, aU, gU] = nt(tU.focus, uU, wF.LASER_D), [pU, , nU] = pt[uU], NU = Ke.filter((UU => UU[0] !== pU || UU[2] !== nU || 0 !== UU[1]));
            FU.push({
              x: UU,
              y: aU,
              z: gU,
              h: 1,
              faces: NU
            })
          }
        }
        this.green.setSources(uU), this.pink.setSources(FU)
      }
      onAfterRender(UU) {
        const uU = performance.now(),
          FU = 0 === this.lastMs ? 0 : Math.min(uU - this.lastMs, 250) / 1e3;
        if (this.lastMs = uU, 0 === this.colliders.length || !UU.particlesEnabled()) return;
        const tU = UU.getCameraPosition();
        this.green.Bo(UU, FU, tU), this.pink.Bo(UU, FU, tU)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Le = 1.04,
      ee = oe([1, 120 / 255, 220 / 255]),
      be = oe([1, .25, .25], .35);
    class qe {
      constructor(UU) {
        this.store = UU, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new xe
      }
      onAfterRender(UU) {
        this.store.version() !== this.builtVersion && this.rebuild(UU);
        const uU = performance.now();
        for (const FU of this.beams) {
          const tU = 1 + .35 * Math.sin(uU / 700 * Math.PI * 2 + FU.phase);
          UU.setGameMesh(FU.mesh, {
            scale: [FU.alongX ? 1 : tU, tU, FU.alongX ? tU : 1]
          })
        }
        this.glow.onAfterRender(UU)
      }
      dispose(UU) {
        this.clear(UU), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(UU) {
        this.clear(UU), this.builtVersion = this.store.version();
        const uU = [];
        for (const {
            entry: FU
          }
          of this.store.colliders()) FU.on && FU.live.some(Boolean) && (this.addBeams(UU, FU), uU.push(FU)), FU.blockers.length > 0 && this.addMarkers(UU, FU);
        this.glow.setSources(uU)
      }
      addBeams(UU, uU) {
        const [FU, tU, aU] = uU.focus, gU = yN - .25, pU = (.25 + yN) / 2;
        for (let nU = 0; nU < 4; nU++) {
          if (!uU.live[nU]) continue;
          const [NU, , dU] = pt[nU], AU = 0 !== NU, oU = {
            positions: [],
            indices: []
          };
          Ae(oU, 0, 0, 0, AU ? gU : .2, .2, AU ? .2 : gU);
          const WU = [FU + .5 + NU * pU, tU + .5, aU + .5 + dU * pU],
            KU = UU.createGameMesh(oU, ee, WU);
          this.meshes.push(KU), this.beams.push({
            mesh: KU,
            alongX: AU,
            phase: nU * Math.PI / 2
          })
        }
      }
      addMarkers(UU, uU) {
        const FU = uU.blockers[0],
          tU = {
            positions: [],
            indices: []
          };
        for (const [aU, gU, pU] of uU.blockers) Ae(tU, aU - FU[0] + .5, gU - FU[1] + .5, pU - FU[2] + .5, Le, Le, Le);
        this.meshes.push(UU.createGameMesh(tU, be, FU))
      }
      clear(UU) {
        for (const uU of this.meshes) UU.disposeGameMesh(uU);
        this.meshes = [], this.beams = []
      }
    }
    const Ce = [.56, .83, 1],
      ve = [1, .73, .08],
      ie = [1, .25, .25],
      se = [.85, .85, .85],
      Ge = [.3, .45, .6];

    function Pe(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const pU = aU / 2,
        nU = aU + gU;
      for (const NU of [-pU, pU])
        for (const aU of [-pU, pU]) Ae(UU, uU, FU + NU, tU + aU, nU, gU, gU), Ae(UU, uU + NU, FU, tU + aU, gU, nU, gU), Ae(UU, uU + NU, FU + aU, tU, gU, gU, nU)
    }

    function he(UU) {
      return uU => UU.isBlockInLoadedChunk(uU[0], uU[1], uU[2]) && 0 === UU.getBlockId(uU[0], uU[1], uU[2])
    }

    function Ee(UU) {
      return UU.map((UU => {
        let {
          free: uU,
          blocked: FU,
          gaps: tU,
          supports: aU
        } = UU;
        return `${uU.join(";")}|${FU.join(";")}|${tU.join(";")}|${aU.join(";")}`
      })).join("/")
    }

    function ye(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const gU = uU[0],
        pU = {
          positions: [],
          indices: []
        };
      for (const [nU, NU, dU] of uU) Pe(pU, nU - gU[0] + .5, NU - gU[1] + .5, dU - gU[2] + .5, tU, aU);
      return UU.createGameMesh(pU, FU, gU)
    }
    class ce {
      constructor(UU) {
        this.store = UU, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(UU, uU, FU) {
        var tU;
        const aU = null === (tU = UU.kaU(uU)) || void 0 === tU ? void 0 : tU.name;
        if (aU !== VF && aU !== YF) return void("" !== this.shownKey && this.show(UU, "", []));
        const gU = performance.now();
        if (gU - this.lastCheckMs >= 200 && (this.lastCheckMs = gU, aU === VF ? this.check(UU, FU) : this.preview(UU, FU)), this.pulses.length > 0) {
          const uU = 1 + .12 * Math.sin(gU / 1e3 * 1.25 * Math.PI * 2),
            FU = [uU, uU, uU];
          for (const tU of this.pulses) UU.setGameMesh(tU, {
            scale: FU
          })
        }
      }
      dispose(UU) {
        this.clear(UU), this.shownKey = ""
      }
      check(UU, uU) {
        const FU = he(UU),
          tU = [];
        for (const {
            entry: gU
          }
          of this.store.colliders()) {
          gU.focus.every(((UU, FU) => Math.abs(UU + .5 - uU[FU]) <= wF.GHOST_REACH)) && tU.push(EN(gU, FU))
        }
        const aU = Ee(tU);
        aU !== this.shownKey && this.show(UU, aU, tU)
      }
      preview(UU, uU) {
        const FU = UU.getTargetedBlock(),
          tU = FU ? [FU.Qe[0], FU.Qe[1], FU.Qe[2]] : null,
          aU = null !== tU && tU.every(((UU, FU) => Math.abs(UU + .5 - uU[FU]) <= 8)),
          gU = this.store.site(),
          pU = aU && gU ? function(UU, uU, FU) {
            const tU = gt(UU);
            if (!tU.every(uU)) return null;
            const aU = At(UU, FU);
            return {
              column: tU,
              spots: EN({
                focus: tU[1],
                lasers: [!1, !1, !1, !1],
                open: aU,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, uU),
              fits: aU.filter(Boolean).length >= wF.MIN_SPOTS
            }
          }(tU, he(UU), gU) : null,
          nU = pU ? [pU.spots] : [],
          NU = pU ? `preview ${tU.join(",")}|${pU.fits}|${Ee(nU)}` : "";
        var dU, AU;
        NU !== this.shownKey && this.show(UU, NU, nU, null !== (dU = null === pU || void 0 === pU ? void 0 : pU.column) && void 0 !== dU ? dU : [], null === (AU = null === pU || void 0 === pU ? void 0 : pU.fits) || void 0 === AU || AU)
      }
      show(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(UU), this.shownKey = uU, tU.length > 0 && this.meshes.push(ye(UU, tU, oe(aU ? se : ie)));
        for (const {
            free: gU,
            blocked: pU,
            gaps: nU,
            supports: NU
          }
          of FU) {
          for (const [uU, FU, tU] of gU) {
            const aU = {
              positions: [],
              indices: []
            };
            Pe(aU, 0, 0, 0);
            const gU = UU.createGameMesh(aU, oe(Ce), [uU + .5, FU + .5, tU + .5]);
            this.meshes.push(gU), this.pulses.push(gU)
          }
          pU.length > 0 && this.meshes.push(ye(UU, pU, oe(ve))), nU.length > 0 && this.meshes.push(ye(UU, nU, oe(ie), 1.06, .07)), NU.length > 0 && this.meshes.push(ye(UU, NU, oe(Ge)))
        }
      }
      clear(UU) {
        for (const uU of this.meshes) UU.disposeGameMesh(uU);
        this.meshes = [], this.pulses = []
      }
    }
    class ze {
      constructor() {
        this.stored = new Map, this.ld = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(UU) {
        if (!UU.baf2TermOpen) return !1;
        UU.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [uU, FU] of UU.baf2TermItems) FU > 0 ? this.stored.set(uU, FU) : this.stored.delete(uU);
        if (UU.baf2TermHeld && (this.ld = new Map(UU.baf2TermHeld)), this.pending = this.pending.filter((uU => uU.seq > UU.baf2TermAcked)), this.silos = UU.baf2TermSilos, this.readOnly = UU.baf2TermReadOnly, this.pocket = !0 === UU.baf2TermPocket, UU.baf2TermReset) this.resort();
        else {
          const UU = new Set(this.order);
          for (const uU of this.stored.keys()) UU.has(uU) || this.order.push(uU)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((UU, uU) => this.amount(uU) - this.amount(UU) || UU.localeCompare(uU))), this.changed()
      }
      take(UU, uU) {
        const FU = nu(UU, this.amount(uU));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: uU,
          amount: FU,
          put: !1
        }), this.recents = [uU, ...this.recents.filter((UU => UU !== uU))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: UU,
          baf2TerminalItem: uU
        }
      }
      put(UU, uU) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: uU,
          amount: nu(UU, this.heldAmount(uU)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: UU,
          baf2TerminalItem: uU
        }
      }
      putAll() {
        this.seq++;
        for (const UU of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: UU,
          amount: this.heldAmount(UU),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(UU) {
        var uU;
        let FU = null !== (uU = this.stored.get(UU)) && void 0 !== uU ? uU : 0;
        for (const tU of this.pending) tU.item === UU && (FU += tU.put ? tU.amount : -tU.amount);
        return Math.max(0, FU)
      }
      heldAmount(UU) {
        var uU;
        let FU = null !== (uU = this.ld.get(UU)) && void 0 !== uU ? uU : 0;
        for (const tU of this.pending) tU.put && tU.item === UU && (FU -= tU.amount);
        return Math.max(0, FU)
      }
      heldItems() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((uU => uU === UU || this.heldAmount(uU) > 0))
      }
      items() {
        return this.order.filter((UU => this.amount(UU) > 0))
      }
      recent() {
        return this.recents.filter((UU => this.amount(UU) > 0))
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
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      changed() {
        this.version++;
        for (const UU of this.listeners) UU()
      }
    }
    var Je = FU(41736);
    const Se = {
      isBlock: UU => void 0 !== yU.j[UU],
      harvestType: UU => {
        var uU;
        return null === (uU = yU.j[UU]) || void 0 === uU ? void 0 : uU.harvestType
      },
      harvestLevel: UU => {
        var uU;
        return null === (uU = yU.j[UU]) || void 0 === uU ? void 0 : uU.harvestLevel
      },
      dropsNothing: UU => {
        var uU;
        return null === (null === (uU = yU.j[UU]) || void 0 === uU ? void 0 : uU.drops)
      },
      displayName: UU => {
        var uU;
        return null === (uU = yp.o[UU]) || void 0 === uU ? void 0 : uU.displayName
      },
      description: UU => {
        var uU;
        return null === (uU = yp.o[UU]) || void 0 === uU ? void 0 : uU.description
      },
      harvests: UU => {
        var uU;
        return null === (uU = yp.o[UU]) || void 0 === uU ? void 0 : uU.harvests
      },
      level: UU => {
        var uU;
        return null === (uU = yp.o[UU]) || void 0 === uU ? void 0 : uU.level
      }
    };

    function Ze(UU, uU, FU) {
      return function(UU, uU, FU, tU) {
        var aU, gU;
        const pU = uU.split("|")[0],
          nU = UU.isBlock(uU) ? uU : UU.isBlock(pU) ? pU : null;
        if (null === nU || "rock" !== UU.harvestType(nU) || UU.dropsNothing(nU) && !Et.has(pU)) return null;
        const NU = FU && "rock" === UU.harvests(FU) ? null !== (aU = UU.level(FU)) && void 0 !== aU ? aU : 0 : null,
          dU = null !== (gU = null !== tU && void 0 !== tU ? tU : UU.harvestLevel(nU)) && void 0 !== gU ? gU : 0;
        return (null !== NU ? dU <= NU : 0 === UU.harvestLevel(nU)) ? null : bt(UU, dU)
      }(Se, UU, uU, FU)
    }

    function je(UU, uU) {
      return function(UU, uU, FU) {
        if (uU === et[0]) return [(0, RU.je)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, RU.I.whiteUiText)];
        const tU = FU.split("|")[0],
          aU = UU.isBlock(tU) ? UU.displayName(tU) : void 0,
          gU = "string" === typeof aU ? aU : aU && "translationKey" in aU ? `$t(${aU.translationKey})` : tU;
        return [(0, RU.je)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: gU
          }
        }, RU.I.whiteUiText), (0, RU.je)({
          translationKey: `item:${(0,RU.Ee)(uU)}`
        }, RU.I.yellowUiText)]
      }(Se, UU, uU)
    }
    const Qe = "buildAFactory2Game:";
    const re = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ie(UU) {
      return UU.endsWith(" Ore")
    }
    const ke = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Be = [],
      Me = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: ke,
        plan: null,
        atomic: Be
      },
      Xe = "buildAFactory2Game:",
      Re = new Set(["Splitter", "Sorting Gate"]),
      fe = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class le {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = UU, this.planAt = uU, this.tierOf = FU, this.iA = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.ld = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Me, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(UU, uU, FU) {
        var tU, aU, gU;
        let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const nU = null !== (tU = null === (aU = UU.kaU(uU)) || void 0 === aU ? void 0 : aU.name) && void 0 !== tU ? tU : null,
          NU = UU.isPlayerCrouching(uU),
          dU = 0 === FU ? null : this.resolve(UU, FU),
          AU = null !== dU && null !== pU && Re.has(dU.rootName) && function(UU, uU) {
            return fe.some((FU => {
              let [tU, aU] = FU;
              const gU = UU.getBlockId(uU[0] + tU, uU[1], uU[2] + aU);
              return 0 !== gU && "Express Belt" === UU.getMetaInfo(gU).rootName
            }))
          }(UU, pU),
          oU = this.updatePlan(0 === FU ? null : pU),
          WU = this.tierOf(),
          KU = null === pU ? null : (0, Je.d)(FU),
          xU = null !== KU && null !== pU && (0, Je.h)(function(UU) {
            return (uU, FU, tU) => UU.getBlockId(uU, FU, tU)
          }(UU), pU[0], pU[1], pU[2], KU),
          LU = this.readAfloat(UU, FU, pU);
        if (FU === this.iA && xU === this.missesMaker && LU === this.afloat && nU === this.ld && NU === this.crouching && AU === this.express && WU === this.tier && !oU && (!this.targetsLive || !this.liveMoved(pU))) return;
        this.iA = FU, this.missesMaker = xU, this.afloat = LU, this.ld = nU, this.crouching = NU, this.express = AU;
        const eU = AU && dU ? function(UU) {
          if (null === UU.info) return null;
          return UU.express ??= {
            ...UU.info,
            detail: `${Xe}lookKeepsUpExpress`,
            detailItem: null
          }, UU.express
        }(dU) : null !== dU && xU && null !== KU ? this.besideMaker(dU, FU, KU) : null !== dU && LU ? this.hanging(dU) : null !== (gU = null === dU || void 0 === dU ? void 0 : dU.info) && void 0 !== gU ? gU : null;
        this.tier = WU;
        const bU = dU && eU ? function(UU, uU) {
          var FU, tU;
          const aU = yU.j[UU];
          if (!UU.endsWith(" Ore") || "rock" !== (null === aU || void 0 === aU ? void 0 : aU.harvestType) || 0 === aU.harvestLevel) return null;
          const gU = null !== (FU = aU.harvestLevel) && void 0 !== FU ? FU : 0,
            pU = uU ? yp.o[uU] : void 0;
          if ("rock" === (null === pU || void 0 === pU ? void 0 : pU.harvests) && (null !== (tU = pU.level) && void 0 !== tU ? tU : 0) >= gU) return null;
          const nU = (NU = gU, bt(Se, NU));
          var NU;
          if (null === nU) return null;
          const dU = (0, Ma.d)(nU),
            AU = /^[AEIOU]/.test(nU) ? "An" : "";
          if ("rock" === (null === pU || void 0 === pU ? void 0 : pU.harvests) && uU) return {
            key: `${Xe}lookToolTooWeak${AU}`,
            ld: (0, Ma.d)(uU),
            needed: dU
          };
          return {
            key: nU === et[0] ? `${Xe}lookNeedAnyPickaxe` : `${Xe}lookNeedPickaxe${AU}`,
            ld: null,
            needed: dU
          }
        }(dU.rootName, nU) : null;
        this.targetsLive = !0 === (null === dU || void 0 === dU ? void 0 : dU.live) && null !== pU;
        let qU = null;
        this.targetsLive && dU && pU && this.live && (this.livePos[0] = pU[0], this.livePos[1] = pU[1], this.livePos[2] = pU[2], this.liveVersion = this.live.version(), qU = this.live.line(dU.rootName, pU));
        const CU = null === eU ? ke : function(UU, uU, FU) {
            const tU = function(UU, uU, FU) {
              const tU = sF(UU);
              if (null === tU) return null;
              const aU = `${Qe}lookPortMode_${tU}`,
                gU = zt(uU);
              if (gU && FU) return {
                mode: null,
                detail: aU,
                next: `${Qe}lookWrenchPickUp`,
                nextState: null
              };
              const pU = GF(UU),
                nU = null === pU ? null : sF(pU);
              return null === nU ? {
                mode: null,
                detail: aU,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: aU,
                next: gU ? `${Qe}lookWrenchNext` : `${Qe}lookPortWrench`,
                nextState: `${Qe}lookPortState_${nU}`
              }
            }(UU, uU, FU);
            if (null !== tU) return tU;
            const aU = lt(UU, uU, FU);
            return null === aU.mode && null === aU.next ? ke : aU
          }(UU.blockIdToBlockName(FU), nU, NU),
          vU = this.plan,
          iU = dU && eU ? this.rowsOf(dU.rootName, WU) : Be,
          sU = this.snapshot;
        if (!(null === eU ? !sU.visible : sU.visible && eU === sU.info && (GU = bU, PU = sU.tool, GU === PU || null !== GU && null !== PU && GU.key === PU.key && GU.ld === PU.ld && GU.needed === PU.needed) && function(UU, uU) {
            return UU === uU || null !== UU && null !== uU && UU.key === uU.key && JSON.stringify([UU.params, UU.keys]) === JSON.stringify([uU.params, uU.keys])
          }(qU, sU.live) && function(UU, uU) {
            return UU.mode === uU.mode && UU.detail === uU.detail && UU.next === uU.next && UU.nextState === uU.nextState
          }(CU, sU.wrench) && sx(vU, sU.plan) && iU === sU.atomic)) {
          var GU, PU;
          this.snapshot = null === eU ? {
            ...sU,
            visible: !1
          } : {
            info: eU,
            visible: !0,
            tool: bU,
            live: qU,
            wrench: CU,
            plan: vU,
            atomic: iU
          };
          for (const UU of this.listeners) UU()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Me, this.iA = 0, this.ld = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(UU, uU, FU) {
        if (null === FU || 0 === uU || !nU() || !Ie(this.resolve(UU, uU).rootName)) return !1;
        const tU = `${FU[0]},${FU[1]},${FU[2]},${uU}`,
          aU = performance.now();
        return tU === this.afloatKey && aU - this.afloatAt < Oe ? this.afloat : (this.afloatKey = tU, this.afloatAt = aU, function(UU, uU) {
          for (const [FU, tU, aU] of re) {
            const gU = uU(UU[0] + FU, UU[1] + tU, UU[2] + aU);
            if (void 0 === gU || null !== gU && !Ie(gU)) return !1
          }
          return !0
        }(FU, ((uU, FU, tU) => function(UU, uU, FU, tU) {
          if (!UU.isBlockInLoadedChunk(uU, FU, tU)) return;
          const aU = UU.getBlockId(uU, FU, tU);
          return 0 === aU ? null : UU.getMetaInfo(aU).rootName
        }(UU, uU, FU, tU))))
      }
      liveMoved(UU) {
        var uU;
        const {
          livePos: FU
        } = this;
        return null === UU || UU[0] !== FU[0] || UU[1] !== FU[1] || UU[2] !== FU[2] || (null === (uU = this.live) || void 0 === uU ? void 0 : uU.version()) !== this.liveVersion
      }
      updatePlan(UU) {
        const uU = null === UU ? "" : UU.join(","),
          FU = performance.now();
        if (uU === this.planPos && FU - this.planMs < 250) return !1;
        this.planPos = uU, this.planMs = FU;
        const tU = null === UU ? null : this.planAt([UU[0], UU[1], UU[2]]),
          aU = !sx(tU, this.plan);
        return this.plan = tU, aU
      }
      besideMaker(UU, uU, FU) {
        let {
          info: tU
        } = UU;
        if (null === tU) return null;
        let aU = this.besideMakerById.get(uU);
        if (void 0 === aU) {
          const UU = "cryo" === FU ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          aU = {
            ...tU,
            detail: `${Xe}${UU}`,
            detailItem: null
          }, this.besideMakerById.set(uU, aU)
        }
        return aU
      }
      hanging(UU) {
        let {
          info: uU,
          rootName: FU
        } = UU;
        if (null === uU) return null;
        let tU = this.afloatByRoot.get(FU);
        return void 0 === tU && (tU = {
          ...uU,
          detail: `${Xe}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(FU, tU)), tU
      }
      rowsOf(UU, uU) {
        if (null === uU) return Be;
        const FU = `${UU}|${uU}`;
        let tU = this.rowsByKey.get(FU);
        if (void 0 === tU) {
          const aU = function(UU, uU) {
            var FU;
            if (!(UU in Gu)) return [];
            const tU = null !== (FU = Pu[UU]) && void 0 !== FU ? FU : [],
              aU = new Map;
            for (const pU of sg(UU, uU))
              if ((tU.includes(pU) || ig(pU.output) && Cg(pU.output) > tu(UU)) && Cg(pU.output) <= uU) {
                var gU;
                const UU = null !== (gU = aU.get(pU.output)) && void 0 !== gU ? gU : [];
                UU.push(pU.input), aU.set(pU.output, UU)
              } return Pg([...aU], (UU => {
              let [uU] = UU;
              return -Cg(uU)
            })).map((UU => {
              let [uU, FU] = UU;
              return {
                output: uU,
                inputs: FU
              }
            }))
          }(UU, uU);
          tU = aU.length > 0 ? aU : Be, this.rowsByKey.set(FU, tU)
        }
        return tU
      }
      resolve(UU, uU) {
        const {
          rootId: FU,
          rootName: tU
        } = UU.getMetaInfo(uU), aU = (0, aF.j)(tU) ? uU : FU;
        let gU = this.byRootId.get(aU);
        const pU = nU();
        if (void 0 === gU || gU.nuclear !== pU) {
          var NU;
          const FU = function(UU) {
            return Pt(Se, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU)
          }(tU, UU.blockIdToBlockName(uU));
          gU = {
            info: FU,
            rootName: tU,
            live: null !== FU && !0 === (null === (NU = this.live) || void 0 === NU ? void 0 : NU.handles(tU)),
            nuclear: pU
          }, this.byRootId.set(aU, gU)
        }
        return gU
      }
    }
    const Oe = 500;
    const Te = (0, tU.memo)((function(UU) {
        var uU, FU;
        let {
          store: aU
        } = UU;
        const {
          t: gU
        } = (0, Wa.C)(), [pU, nU] = (0, tU.useState)((() => aU.get()));
        (0, tU.useEffect)((() => (nU(aU.get()), aU.subscribe((() => {
          nU(aU.get())
        })))), [aU]);
        const {
          openInGameMenuName: NU,
          openEverythingMenuName: dU,
          isTouchScreen: AU
        } = (0, ga.m)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: oU,
          tool: WU,
          live: KU,
          wrench: xU,
          atomic: LU
        } = pU, eU = pU.visible && null === NU && null === dU;
        if (null === oU) return null;
        const bU = null !== xU.detail ? gU(xU.detail) : null !== (uU = pU.plan) && void 0 !== uU && uU.ctrl ? gU("buildAFactory2Game:lookPlanCtrl") : null !== oU.detail ? gU(oU.detail, null === oU.detailItem ? void 0 : {
          item: gU(oU.detailItem)
        }) : null;
        return (0, pg.jsxs)("div", {
          className: Na()("Baf2LookTarget", {
            Visible: eU
          }),
          "aria-hidden": !eU,
          children: [(0, pg.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: gU(oU.name)
          }), null !== pU.plan && (0, pg.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: gU(pU.plan.key, {
              kind: gU(pU.plan.kindKey),
              w: String(pU.plan.w),
              h: String(pU.plan.h),
              d: String(pU.plan.d),
              count: String(pU.plan.count)
            })
          }), void 0 !== (null === (FU = pU.plan) || void 0 === FU ? void 0 : FU.why) && (0, pg.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: gU(pU.plan.why)
          }), null !== xU.mode && (0, pg.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: gU(xU.mode)
          }), null !== WU ? (0, pg.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: gU(WU.key, {
              item: gU(WU.needed),
              ld: null === WU.ld ? "" : gU(WU.ld)
            })
          }) : null !== KU ? (0, pg.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: gU(KU.key, jN(gU, KU))
          }) : null !== bU && (0, pg.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: bU
          }), LU.length > 0 && (0, pg.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: gU("buildAFactory2Game:lookAtomicRecipes", {
              list: LU.map((UU => {
                let {
                  output: uU,
                  inputs: FU
                } = UU;
                const tU = FU.length > 1 ? ` ${gU("buildAFactory2Game:recipeMore",{count:String(FU.length-1)})}` : "";
                return `${gU((0,Ma.d)(FU[0]))}${tU} \u2192 ${gU((0,Ma.d)(uU))}`
              })).join(", ")
            })
          }), null !== xU.next && (0, pg.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: gU(xU.next, {
              state: null === xU.nextState ? "" : gU(xU.nextState),
              use: gU(AU ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      He = [],
      me = [
        [0, -1, 0]
      ];

    function we(UU) {
      const uU = [UU];
      for (let FU = 1; FU <= 4; FU++) FU > 1 && uU.push(`${UU}|meta|rot${FU}`), uU.push(`${UU}|meta|rot${FU}|Running`);
      return uU
    }

    function Ye(UU, uU) {
      return [Math.floor(UU[0] / uU), Math.floor(UU[1] / uU), Math.floor(UU[2] / uU)]
    }

    function Ve(UU, uU, FU) {
      return `${UU},${uU},${FU}`
    }

    function De(UU) {
      const uU = UU.split("|")[0];
      if (!Du(uU)) return He;
      const FU = Gu[uU];
      if (lu(FU)) return me;
      const tU = VL(UU);
      return Ou(FU) ? [
        [-tU[0], -tU[1], -tU[2]]
      ] : da(FU) ? function(UU, uU) {
        const FU = UU[0] - 2 * uU[0],
          tU = UU[2] - 2 * uU[2],
          aU = [];
        for (let gU = -1; gU <= 1; gU++)
          for (let uU = -1; uU <= 1; uU++) aU.push([FU + gU, UU[1], tU + uU]);
        return aU
      }([0, 0, 0], tU) : He
    }
    const Ub = [.5, .5, .5],
      ub = [.2, .8, .3],
      Fb = [.45, 1, .5];
    class tb {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(UU) {
        this.indexed = !0;
        for (const uU of bu)
          for (const FU of we(uU)) {
            const uU = UU.blockNameToBlockId(FU, !0),
              tU = De(FU);
            null !== uU && tU.length > 0 && (this.offsetsList.push(tU), this.offsetsIndexById[uU] = this.offsetsList.length)
          }
      }
      onAfterRender(UU, uU) {
        this.indexed || this.index(UU);
        const FU = performance.now();
        if (FU - this.lastCheckMs < 100) return;
        this.lastCheckMs = FU, this.checks++;
        const tU = TK.e.Eo,
          [aU, gU, pU] = Ye(uU, tU);
        let nU = !1;
        const NU = [];
        let dU = 0;
        for (let AU = aU - 2; AU <= aU + 2; AU++)
          for (let uU = gU - 1; uU <= gU + 1; uU++)
            for (let aU = pU - 2; aU <= pU + 2; aU++) {
              const gU = dU++,
                pU = Ve(AU, uU, aU),
                oU = UU.getChunkVersion(AU, uU, aU);
              let WU = this.chunks.get(pU);
              null !== oU ? (WU || (WU = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(pU, WU)), WU.seenAt = this.checks, WU.checkedVersion !== oU && (WU.checkedVersion = oU, nU = !0), WU.scannedVersion !== oU && FU - WU.scannedAt >= 500 && NU.push({
                slot: gU,
                entry: WU,
                origin: [AU * tU, uU * tU, aU * tU]
              })) : (nU ||= void 0 !== WU, this.chunks.delete(pU))
            }
        this.scanDue(UU, NU) && (nU = !0);
        for (const [AU, oU] of this.chunks) oU.seenAt !== this.checks && (nU ||= oU.machines.length > 0, this.chunks.delete(AU));
        for (const AU of this.chunks.values())
          for (const [uU, FU, tU] of AU.cellChunks)(Math.abs(uU - aU) > 2 || Math.abs(FU - gU) > 1 || Math.abs(tU - pU) > 2) && this.watchCellChunk(UU, uU, FU, tU) && (nU = !0);
        for (const [AU, oU] of this.cellChunks) oU.seenAt !== this.checks && this.cellChunks.delete(AU);
        nU && this.refresh(UU)
      }
      dispose(UU) {
        this.clearMeshes(UU), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(UU, uU) {
        const FU = Math.max(uU.findIndex((UU => {
          let {
            slot: uU
          } = UU;
          return uU >= this.scanFrom
        })), 0);
        let tU = 96;
        for (let aU = 0; aU < uU.length; aU++) {
          const {
            slot: gU,
            entry: pU,
            origin: nU
          } = uU[(FU + aU) % uU.length];
          if (tU -= this.scan(UU, pU, nU), tU <= 0) {
            this.scanFrom = gU + 1;
            break
          }
        }
        return uU.length > 0
      }
      scan(UU, uU, FU) {
        let [tU, aU, gU] = FU;
        const pU = TK.e.Eo,
          nU = this.hits;
        nU.length = 0;
        const NU = UU.scanBlocks(tU, aU, gU, tU + pU, aU + pU, gU + pU, this.offsetsIndexById, nU),
          dU = [];
        for (let AU = 0; AU < nU.length; AU += 4) dU.push({
          pos: [nU[AU], nU[AU + 1], nU[AU + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[nU[AU + 3]] - 1]
        });
        return uU.machines = dU, uU.cellChunks = function(UU, uU) {
          const FU = new Set,
            tU = [];
          for (const {
              pos: aU,
              offsets: gU
            }
            of UU)
            for (const [UU, pU, nU] of gU) {
              const gU = Ye([aU[0] + UU, aU[1] + pU, aU[2] + nU], uU),
                NU = Ve(...gU);
              FU.has(NU) || (FU.add(NU), tU.push(gU))
            }
          return tU
        }(dU, pU), uU.scannedVersion = uU.checkedVersion, uU.scannedAt = performance.now(), Math.max(NU, 1)
      }
      watchCellChunk(UU, uU, FU, tU) {
        const aU = Ve(uU, FU, tU),
          gU = UU.getChunkVersion(uU, FU, tU),
          pU = this.cellChunks.get(aU);
        return null === gU ? this.cellChunks.delete(aU) : (null === pU || void 0 === pU ? void 0 : pU.version) === gU ? (pU.seenAt = this.checks, !1) : (this.cellChunks.set(aU, {
          version: gU,
          seenAt: this.checks
        }), !0)
      }
      refresh(UU) {
        const uU = function(UU, uU) {
            const FU = new Set,
              tU = [];
            for (const {
                pos: aU,
                offsets: gU
              }
              of UU)
              for (const [UU, pU, nU] of gU) {
                const gU = aU[0] + UU,
                  NU = aU[1] + pU,
                  dU = aU[2] + nU,
                  AU = `${gU},${NU},${dU}`;
                FU.has(AU) || (FU.add(AU), uU(gU, NU, dU) && tU.push([gU, NU, dU]))
              }
            return tU
          }([...this.chunks.values()].flatMap((UU => UU.machines)), ((uU, FU, tU) => UU.isBlockInLoadedChunk(uU, FU, tU) && 0 === UU.getBlockId(uU, FU, tU))),
          FU = uU.join(";");
        FU !== this.shownKey && (this.shownKey = FU, this.clearMeshes(UU), uU.length > 0 && (this.meshes = [this.build(UU, uU, !1), this.build(UU, uU, !0)]))
      }
      build(UU, uU, FU) {
        const tU = uU[0],
          aU = [],
          gU = [];
        for (const [pU, nU, NU] of uU)(0, HK.e)(aU, gU, [pU - tU[0] + .5, nU - tU[1] + .5, NU - tU[2] + .5], Ub, FU);
        return UU.createGameMesh({
          positions: aU,
          indices: gU
        }, {
          rgb: FU ? Fb : ub,
          alpha: .4
        }, tU)
      }
      clearMeshes(UU) {
        for (const uU of this.meshes) UU.disposeGameMesh(uU);
        this.meshes = []
      }
    }
    const ab = 1 / .6,
      gb = 200,
      pb = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      nb = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Nb = 2 * Math.PI / 3;
    class db {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pb;
        this.style = UU, this.particles = null, this.points = new Float32Array(800), this.budget = gb, this.lastMs = 0
      }
      static blade() {
        return new db(nb)
      }
      ub(UU, uU) {
        const FU = Math.min(uU.arcStruck, uU.arcPoints.length);
        this.draw(UU, [uU.arcFrom, ...uU.arcPoints], uU.arcPoints.slice(0, FU))
      }
      onBlade(UU, uU) {
        const [FU, tU, aU] = uU.bladeCentre, [gU, pU] = uU.bladeFacing, nU = FU - 1.5 * gU, NU = aU - 1.5 * pU, dU = Math.atan2(pU, gU), AU = [];
        for (let oU = 0; oU <= 8; oU++) {
          const UU = dU - Nb / 2 + Nb * oU / 8;
          AU.push([nU + 2.5 * Math.cos(UU), tU, NU + 2.5 * Math.sin(UU)])
        }
        this.draw(UU, AU, uU.bladeStruck)
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
      }
      draw(UU, uU, FU) {
        if (!UU.particlesEnabled() || uU.length < 2) return;
        const tU = performance.now();
        this.budget = Math.min(gb, this.budget + (tU - this.lastMs) / 1e3 * gb), this.lastMs = tU;
        const aU = [];
        let gU = 0,
          pU = uU[0];
        for (const bU of uU.slice(1)) {
          const UU = Math.min(48, Math.round(Math.hypot(bU[0] - pU[0], bU[1] - pU[1], bU[2] - pU[2]) * this.style.perBlock));
          aU.push([pU, bU, UU]), gU += UU, pU = bU
        }
        const nU = FU.length;
        gU += 10 * nU;
        const NU = gU > this.budget ? this.budget / gU : 1;
        if (0 === gU || NU * gU < 1) return;
        const dU = uU[0],
          [AU, oU, WU] = dU,
          KU = this.points;
        let xU = 0;
        const LU = (UU, uU, FU, tU) => {
          const aU = 4 * xU;
          KU[aU] = UU - AU, KU[aU + 1] = uU - oU, KU[aU + 2] = FU - WU, KU[aU + 3] = tU, xU++
        };
        aU.forEach(((UU, uU) => {
          let [FU, tU, aU] = UU;
          const gU = Math.min(Math.floor(aU * NU), gb - xU),
            pU = Math.hypot(tU[0] - FU[0], tU[1] - FU[1], tU[2] - FU[2]),
            nU = 0 === uU && pU > 0 ? Math.min(.5, .1 * pU) / pU : 0;
          for (let NU = 0; NU < gU; NU++) {
            const UU = nU + (NU + .5) / gU * (1 - nU);
            LU(FU[0] + (tU[0] - FU[0]) * UU, FU[1] + (tU[1] - FU[1]) * UU, FU[2] + (tU[2] - FU[2]) * UU, .15)
          }
        }));
        const eU = Math.floor(10 * NU);
        for (let bU = 0; bU < nU; bU++) {
          const [UU, uU, tU] = FU[bU];
          for (let FU = 0; FU < eU && xU < gb; FU++) LU(UU, uU, tU, 2.5)
        }
        this.budget -= xU, this.particles ??= UU.createParticles(function(UU) {
          const [uU, FU] = UU.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: UU.life[0] / ab,
            maxLifeTime: UU.life[1] / ab,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [uU[0], uU[1], uU[2], 1],
              maxColor: [FU[0], FU[1], FU[2], 1]
            }, {
              timeFraction: 1,
              minColor: [uU[0], uU[1], uU[2], 0],
              maxColor: [FU[0], FU[1], FU[2], 0]
            }],
            blendMode: Wn.g.Add
          }
        }(this.style), {
          pos: dU
        }), this.particles.emitPoints(dU, KU, xU)
      }
    }
    const Ab = new Set(["Sky Spring"]);

    function ob(UU, uU, FU) {
      const tU = UU.split("|")[0];
      return "Air" !== uU || FU || ! function(UU) {
        const uU = UU.split("|")[0];
        return void 0 !== wu[uU] || Ab.has(uU)
      }(tU) ? null : UU
    }
    class Wb {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(UU) {
        const uU = UU - this.lastTapAt >= 300;
        return this.lastTapAt = UU, uU
      }
    }
    class Kb {
      constructor() {
        this.presses = new Wb, this.predicted = null
      }
      tap(UU, uU) {
        const FU = this.presses.isNewPress(uU);
        return FU && (this.predicted = {
          station: UU,
          at: uU
        }), FU
      }
      consumeServerOpen(UU, uU) {
        const FU = this.predicted;
        return !(null === FU || FU.station !== UU || uU - FU.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class xb {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(UU, uU) {
        return UU && (this.thrustAt = uU), uU - this.thrustAt < 200
      }
    }
    const Lb = [.1, .05, .1],
      eb = {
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
        blendMode: Wn.g.OneOne
      };
    class bb {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new xb, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      ub(UU, uU) {
        for (const [FU, tU] of uU.baf2JetFlames) UU.isLocalPlayer(FU) || (tU ? this.lit.add(FU) : this.lit.delete(FU))
      }
      onAfterRender(UU, uU) {
        const FU = performance.now(),
          tU = this.hold.lit(this.selfThrusting(UU, uU), FU);
        for (const [aU, gU] of this.flames)(aU === uU ? tU : this.lit.has(aU)) || this.setEmitting(gU, !1), aU === uU || UU.getPositionView(aU) ? !gU.emitting && FU - gU.offAt >= 1300 && (gU.particles.stop(), this.flames.delete(aU)) : (gU.particles.dispose(), this.flames.delete(aU), this.lit.delete(aU));
        tU && this.draw(UU, uU, uU);
        for (const aU of this.lit) this.draw(UU, uU, aU)
      }
      dispose() {
        for (const UU of this.flames.values()) UU.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(UU, uU) {
        var FU;
        const tU = UU.getLocalPlayerMovement();
        return !!tU && (null !== (aU = {
          option: null !== (FU = UU.getClientOption(uU, "jumpHoldThrust")) && void 0 !== FU ? FU : null,
          jumping: tU.jumpHeld,
          onGround: tU.onGround,
          alive: UU.isAlive(uU)
        }).option && aU.option.maxUpSpeed >= 0 && aU.jumping && !aU.onGround && aU.alive);
        var aU
      }
      draw(UU, uU, FU) {
        var tU, aU;
        const gU = this.pos;
        if (!UU.readDrawnPosition(FU, gU)) return;
        const pU = UU.readDrawnPosition(uU, this.camera) ? this.camera : gU;
        if (!((gU[0] - pU[0]) ** 2 + (gU[1] - pU[1]) ** 2 + (gU[2] - pU[2]) ** 2 < 1600) || !UU.particlesEnabled()) {
          const UU = this.flames.get(FU);
          return void(UU && this.setEmitting(UU, !1))
        }
        const nU = null !== (tU = this.flames.get(FU)) && void 0 !== tU ? tU : this.create(UU, FU, gU),
          NU = null !== (aU = UU.getDrawnHeading(FU)) && void 0 !== aU ? aU : 0,
          dU = this.at;
        dU[0] = gU[0] - .35 * Math.sin(NU), dU[1] = gU[1] + 1.05, dU[2] = gU[2] - .35 * Math.cos(NU), nU.particles.moveTo(dU), this.setEmitting(nU, !0)
      }
      setEmitting(UU, uU) {
        UU.emitting !== uU && (UU.emitting = uU, uU || (UU.offAt = performance.now()), UU.particles.setEmitRate(uU ? 60 : 0))
      }
      create(UU, uU, FU) {
        const tU = {
          particles: UU.createParticles(eb, {
            pos: FU,
            half: Lb
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(uU, tU), tU
      }
    }

    function qb(UU) {
      return "Reactor Frame" === TF("reactor", UU)
    }

    function Cb(UU) {
      return yF("reactor", UU) && !qb(UU) && (UU.startsWith("Reactor Glass") || UU.startsWith("Reactor Port"))
    }
    const vb = "baf2Goal";
    class ib {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [qa.h.subscribe("setDirectionArrow", (UU => {
          let {
            id: uU,
            position: FU
          } = UU;
          uU === vb && (this.goal = FU, this.checkedAt = -1 / 0)
        })), qa.h.subscribe("clearDirectionArrow", (UU => {
          let {
            id: uU
          } = UU;
          null !== uU && uU !== vb || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const UU of this.subs) qa.h.unsubscribe(UU)
      }
      sideOf(UU, uU, FU, tU) {
        const aU = this.goal;
        if (!aU) return 0;
        FU - this.checkedAt > 1e3 && (this.checkedAt = FU, this.open = function(UU, uU) {
          const [FU, tU, aU] = UU.map(Math.floor);
          if (!Cb(uU(FU, tU, aU))) return null;
          for (const [gU, pU] of [
              [1, 0],
              [0, 1]
            ]) {
            const UU = uU(FU + gU, tU, aU + pU),
              nU = uU(FU - gU, tU, aU - pU);
            if (qb(nU) && Cb(UU)) return [gU, 0, pU];
            if (qb(UU) && Cb(nU)) return [0 - gU, 0, 0 - pU]
          }
          return null
        }(aU, ((uU, FU, tU) => UU.blockIdToBlockName(UU.getBlockId(uU, FU, tU)))));
        const gU = this.open;
        if (!gU) return 0;
        const pU = tU(aU);
        if (Math.abs(pU.x - uU.x) > .05 || Math.abs(pU.y - uU.y) > .05) return 0;
        const nU = tU([aU[0] + gU[0], aU[1], aU[2] + gU[2]]).x - pU.x;
        return Math.abs(nU) < .3 ? 0 : nU > 0 ? 1 : -1
      }
    }
    class sb {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new ib, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Rx = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.eC = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((UU => {
          for (const uU of UU) uU.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(uU.target, uU.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Rx || this.clear()
        }, window.addEventListener("resize", this.eC)
      }
      onAfterRender(UU, uU) {
        var FU;
        this.api = UU, this.project = null !== (FU = null === uU || void 0 === uU ? void 0 : uU.projectWorldPosToScreenPos) && void 0 !== FU ? FU : null, this.queued || this.Rx || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Rx = !0;
        for (const UU of this.moved.keys()) UU.style.transform = "";
        this.moved.clear();
        for (const UU of this.sideLabels.keys()) UU.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.eC)
      }
      clear() {
        for (const gU of this.moved.keys()) gU.isConnected || this.moved.delete(gU);
        for (const gU of this.sideLabels.keys()) gU.isConnected || this.sideLabels.delete(gU);
        if (0 === this.arrows.length) return;
        const UU = performance.now(),
          uU = UU - this.refreshedAt > 1e3;
        uU && (this.refreshedAt = UU, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const FU = this.trackerBox(),
          tU = this.barsBox(),
          aU = this.toastBox(uU);
        (FU || tU || aU) && uU && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let gU = 0; gU < this.arrows.length; gU++) {
          const uU = this.arrows[gU];
          this.labelOffsets.set(uU, this.runLabelAside(uU, UU));
          const pU = (FU ? this.shiftLeftOf(uU, FU) : 0) || this.shiftOnScreen(uU),
            nU = Math.min(tU ? this.liftAbove(uU, tU, pU) : 0, aU ? this.liftAbove(uU, aU, pU) : 0),
            NU = this.moved.get(uU);
          if (0 !== pU || 0 !== nU) {
            const UU = 0 === nU ? `translateX(${pU}px)` : `translate(${pU}px, ${nU}px)`;
            NU !== UU && (uU.style.transform = UU, this.moved.set(uU, UU))
          } else void 0 !== NU && (uU.style.transform = "", this.moved.delete(uU))
        }
      }
      trackerBox() {
        var UU, uU;
        const FU = null !== (UU = this.tracker) && void 0 !== UU && UU.isConnected ? this.tracker : null !== (uU = this.trackers[0]) && void 0 !== uU ? uU : null;
        if (FU !== this.tracker && this.watch(FU), this.boxStale && FU) {
          var tU, aU, gU;
          this.boxStale = !1;
          const UU = FU.closest(".NoRoom") ? null : FU.getBoundingClientRect(),
            uU = UU && UU.width > 0 ? null === (tU = this.hud) || void 0 === tU ? void 0 : tU.getBoundingClientRect() : void 0,
            pU = UU && uU ? Math.max(UU.top, uU.top) : null !== (aU = null === UU || void 0 === UU ? void 0 : UU.top) && void 0 !== aU ? aU : 0,
            nU = UU && uU ? Math.min(UU.bottom, uU.bottom) : null !== (gU = null === UU || void 0 === UU ? void 0 : UU.bottom) && void 0 !== gU ? gU : 0;
          this.box = UU && UU.width > 0 && nU > pU ? {
            left: UU.left,
            top: pU,
            right: UU.right,
            bottom: nU
          } : null
        }
        return FU ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var UU;
          this.barsStale = !1;
          const uU = null === (UU = this.statBars[0]) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
          this.bars = uU && uU.width > 0 && uU.height > 0 ? {
            left: uU.left,
            top: uU.top,
            right: uU.right,
            bottom: uU.bottom
          } : null
        }
        return this.bars
      }
      toastBox(UU) {
        var uU;
        const FU = null !== (uU = this.toasts[0]) && void 0 !== uU ? uU : null;
        if (FU !== this.toastEl || UU && FU) {
          this.toastEl = FU;
          const UU = null === FU || void 0 === FU ? void 0 : FU.getBoundingClientRect();
          this.toast = UU && UU.width > 0 && UU.height > 0 ? {
            left: UU.left,
            top: UU.top,
            right: UU.right,
            bottom: UU.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(UU, uU, FU) {
        var tU;
        const aU = this.anchorOf(UU);
        if (!aU) return 0;
        const gU = aU.x + FU + (null !== (tU = this.labelOffsets.get(UU)) && void 0 !== tU ? tU : 0),
          {
            halfWidth: pU,
            labelled: nU
          } = this.extentOf(UU),
          NU = aU.y + this.em * (nU ? 6.2 : 3);
        return NU < uU.top - 6 || gU + pU < uU.left - 6 || gU - pU > uU.right + 6 ? 0 : uU.top - 6 - NU
      }
      watch(UU) {
        var uU, FU;
        this.tracker && this.sizes.unobserve(this.tracker), null === (uU = this.hud) || void 0 === uU || uU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = UU, this.hud = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.closest(".Baf2QuestHud")) && void 0 !== FU ? FU : null, this.box = null, this.boxStale = !0, UU && this.sizes.observe(UU), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(UU, uU) {
        var FU;
        const tU = this.anchorOf(UU);
        if (!tU) return 0;
        const {
          y: aU
        } = tU, gU = tU.x + (null !== (FU = this.labelOffsets.get(UU)) && void 0 !== FU ? FU : 0), pU = this.em, {
          halfWidth: nU,
          labelled: NU
        } = this.extentOf(UU), dU = aU - pU, AU = gU + nU;
        return aU + pU * (NU ? 6.2 : 3) < uU.top || dU > uU.bottom || AU < uU.left - 6 || gU - nU > uU.right ? 0 : Math.max(uU.left - 6 - AU, 6 - (gU - nU))
      }
      shiftOnScreen(UU) {
        var uU;
        const FU = this.anchorOf(UU);
        if (!FU) return 0;
        const {
          halfWidth: tU
        } = this.extentOf(UU), aU = FU.x + (null !== (uU = this.labelOffsets.get(UU)) && void 0 !== uU ? uU : 0), gU = aU + tU - (this.innerWidth - 6);
        return gU > 0 ? -gU : Math.max(0, 6 - (aU - tU))
      }
      runLabelAside(UU, uU) {
        var FU;
        let tU = null;
        for (let pU = 0; pU < UU.children.length; pU++) UU.children[pU].classList.contains("DirectionArrowLabel") && (tU = UU.children[pU]);
        if (!tU) return 0;
        const aU = UU.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(UU) : null,
          gU = (aU && this.api ? this.side.sideOf(this.api, {
            x: aU.x / this.innerWidth * 100,
            y: aU.y / this.innerHeight * 100
          }, uU, this.project) : 0) * this.halfWidthOf(tU);
        return gU !== (null !== (FU = this.sideLabels.get(tU)) && void 0 !== FU ? FU : 0) && (tU.style.transform = 0 === gU ? "" : `translateX(-50%) translateX(${gU}px)`, 0 === gU ? this.sideLabels.delete(tU) : this.sideLabels.set(tU, gU)), gU
      }
      extentOf(UU) {
        let uU = this.em,
          FU = !1;
        for (let tU = 0; tU < UU.children.length; tU++) {
          const aU = UU.children[tU],
            gU = aU.classList.contains("DirectionArrowLabel");
          FU ||= gU, (gU || aU.classList.contains("DirectionArrowDistance")) && (uU = Math.max(uU, this.halfWidthOf(aU)))
        }
        return {
          halfWidth: uU,
          labelled: FU
        }
      }
      halfWidthOf(UU) {
        let uU = this.halfWidths.get(UU);
        return void 0 === uU && (uU = UU.offsetWidth / 2, this.halfWidths.set(UU, uU), this.sizes.observe(UU), this.labels.add(UU)), uU
      }
      forgetGoneLabels() {
        for (const UU of this.labels) UU.isConnected || (this.sizes.unobserve(UU), this.halfWidths.delete(UU), this.labels.delete(UU))
      }
      anchorOf(UU) {
        const uU = UU.style.translate,
          FU = this.anchors.get(UU);
        if (FU && FU.translate === uU && FU.innerWidth === this.innerWidth && FU.innerHeight === this.innerHeight) return FU;
        const tU = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(uU);
        if (!tU) return null;
        const aU = {
          translate: uU,
          x: parseFloat(tU[1]) / 100 * this.innerWidth,
          y: parseFloat(tU[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(UU, aU), aU
      }
    }
    const Gb = "Baf2ArrowText";

    function Pb(UU, uU) {
      const FU = UU.rows.find((UU => UU.current));
      return zU(UU.tutorial) && null !== FU && void 0 !== FU && FU.item && za(FU) && hU(FU.item).includes(uU) ? FU.item : null
    }
    const hb = new class {
      constructor(UU) {
        this.select = UU, this.picks = new Map
      }
      open(UU, uU, FU) {
        const tU = Pb(uU, UU);
        null !== tU && this.hK(UU, tU, FU)
      }
      follow(UU, uU) {
        if (nU())
          for (const [FU, {
              item: tU,
              had: aU
            }] of this.picks) {
            const gU = Pb(UU, FU);
            gU !== tU && (null !== gU && uU(tU) > aU ? this.hK(FU, gU, uU) : this.picks.delete(FU))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      hK(UU, uU, FU) {
        this.picks.set(UU, {
          item: uU,
          had: FU(uU)
        }), this.select(UU, uU)
      }
    }(Ca.o);

    function Eb(UU) {
      return uU => {
        let FU = 0;
        for (const tU of UU.getInventoryItems())(null === tU || void 0 === tU ? void 0 : tU.name) === uU && (FU += null === tU.amount ? 1 : Math.max(tU.amount, 0));
        return FU
      }
    }

    function yb(UU, uU, FU, tU) {
      UU.getClientOption(uU, "canCraft") && "inventory" !== ga.d.get("openInGameMenuName") && (hb.open(FU, tU.get(), Eb(UU)), qa.h.ao("toggleMenu", `inventory|${FU}`))
    }
    let cb = null,
      zb = !1;

    function Jb(UU) {
      const uU = (0, gg.d)();
      UU === cb && uU === zb || (cb = UU, zb = uU, (0, Ca.p)(function(UU, uU) {
        const FU = new Map;
        for (let tU = UU + 1; tU <= aU.length; tU++) {
          const aU = hg(tU, UU, uU);
          if (aU)
            for (const uU of bU(tU).unlocks) FU.set(uU, {
              ...aU,
              stepsAway: tU - UU
            })
        }
        return FU
      }(UU, uU)))
    }

    function Sb() {
      return (0, Ca.w)(Pg(Object.keys(PU), Cg)), () => {
        (0, Ca.w)([])
      }
    }

    function Zb(UU, uU, FU) {
      var tU, aU;
      const gU = UU.getTargetedBlock();
      if (!gU || ! function(UU, uU, FU) {
          if ("Chest" !== uU) return !1;
          const tU = UU.split("|")[0];
          if (!Du(tU) || 0 === Gu[tU].outputSlots.length) return !1;
          const aU = VL(UU);
          return FU[0] === aU[0] && FU[1] === aU[1] && FU[2] === aU[2]
        }(FU, null === (tU = UU.kaU(uU)) || void 0 === tU ? void 0 : tU.name, gU.normal)) return !1;
      const [pU, nU, NU] = gU.Qe, dU = UU.getBlockId(pU, nU, NU);
      return 0 === dU || !0 === (null === (aU = yU.j[dU]) || void 0 === aU ? void 0 : aU.canBePlacedOver)
    }
    var jb = FU(39651);
    const Qb = new Set(gF.d);
    class rb {
      constructor(UU) {
        this.toasts = UU, this.lastAt = -1 / 0
      }
      onAltAction(UU, uU, FU) {
        const tU = UU.getTargetedBlock();
        if (!tU || function(UU) {
            const uU = UU.split("|")[0];
            return Du(uU) || null !== xt(uU) || sU(uU) || gF.d.includes(uU)
          }(FU) && !Qb.has(FU.split("|")[0])) return;
        const aU = UU.kaU(uU);
        if (!aU || !Qb.has(aU.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const gU = aU.typeObj.id,
          [pU, nU, NU] = tU.Qe,
          dU = UU.getBlockId(pU, nU, NU),
          AU = yU.j[dU];
        (0 === dU || null !== AU && void 0 !== AU && AU.ZK || null !== AU && void 0 !== AU && AU.canBePlacedOver) && UU.isSolidToPlayerBlockId(gU) && UU.canModifyBlockAt(pU, nU, NU) && UU.paU(pU, nU, NU, gU) && !UU.paU(pU, nU, NU, gU, uU) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, RU.je)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, RU.I.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Ib {
      constructor(UU) {
        this.show = UU, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(UU, uU, FU) {
        var tU;
        if (!uU) return this.started = null, void this.gatedThisHold.clear();
        if (!UU) return void(this.started = null);
        const aU = `${UU.x},${UU.y},${UU.z},${UU.ld}`;
        if (aU === this.started) return;
        this.started = aU;
        const gU = ht(UU.y) ? Ze(UU.block, UU.ld, UU.level) : null;
        if (null === gU || this.gatedThisHold.has(aU)) return;
        this.gatedThisHold.add(aU);
        const pU = UU.block.split("|")[0];
        FU - (null !== (tU = this.hintedAt.get(pU)) && void 0 !== tU ? tU : -1 / 0) < 5e3 || (this.hintedAt.set(pU, FU), this.show({
          baf2ToastText: je(gU, UU.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var kb = FU(34);

    function Bb(UU, uU) {
      const FU = [...UU.baf2CoreBankPaused];
      for (const [aU] of UU.baf2CoreBanked) FU.push(aU);
      for (const pU of aU) {
        for (const {
            item: UU
          }
          of pU.cost) FU.push(UU);
        for (const UU of pU.newDeposits) FU.push(UU.block);
        for (const UU of pU.unlocks) FU.push(UU, EU(UU));
        pU.reward && FU.push(pU.reward);
        for (const {
            item: UU
          }
          of null !== (tU = null === (gU = pU.charge) || void 0 === gU ? void 0 : gU.items) && void 0 !== tU ? tU : []) {
          var tU, gU;
          FU.push(UU)
        }
      }
      return {
        message: UU,
        itemNames: uU([...new Set(FU)])
      }
    }
    const Mb = "baf2MultiblockGuide";
    const Xb = new Map;
    const Rb = function(UU, uU, FU, aU) {
      let {
        localPlayerId: gU
      } = aU;
      const pU = new Tp,
        nU = new IW,
        dU = new lW,
        AU = new RW(dU),
        oU = (UU, uU) => {
          uU ? AU.observe(UU) : AU.unobserve(UU)
        },
        WU = new XW,
        KU = new TW(oU),
        xU = UU => KU.covers(UU),
        LU = new WK;
      let eU;
      const bU = new xp(((UU, uU) => {
          eU.sendMessageToServer(UU, uU)
        })),
        qU = () => {
          bU.send("baf2QuestBookRequest", null)
        },
        vU = UU => {
          bU.send(JU, UU)
        },
        iU = UU => function(UU, uU, FU) {
          const tU = {};
          for (const aU of FU) {
            let FU = Xb.get(aU);
            void 0 === FU && (FU = UU.getItemStat(uU, aU, "displayName"), Xb.set(aU, FU)), tU[aU] = FU
          }
          return tU
        }(eU, gU, UU),
        GU = new Pa(qU),
        PU = new GK((() => ga.d.get("loadingOverlayVisible"))),
        hU = new aA(bU, GU, PU),
        EU = new cK,
        cU = new rb(PU),
        zU = new Ib((UU => {
          PU.show(UU, UU.baf2ToastMs)
        })),
        ZU = new kK(oU),
        jU = new ne(ZU),
        QU = new pp,
        rU = new ze,
        IU = new Jp,
        kU = new OK({
          read: () => !1 !== kb.g.getItem(Mb),
          write: UU => {
            kb.g.setItem(Mb, UU)
          }
        }),
        BU = new ex(kU),
        MU = new Cx(kU),
        XU = new Mx(kU, (UU => function(UU, uU) {
          const FU = Jn(uU.w, uU.h, uU.d),
            tU = new Uint8Array(FU);
          for (let aU = 0; aU < FU; aU++) {
            const FU = ox(UU, XF(uU, OF(uU, aU)));
            tU[aU] = null === FU ? 0 : En(FU)
          }
          return tU
        }(eU, UU)), vU),
        lU = new Xx(kU, vU),
        OU = new kx,
        TU = (UU, uU) => {
          let [FU, tU, aU] = UU;
          OU.answered(uU) || PU.show({
            baf2ToastText: [(0, RU.je)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: FU,
                h: tU,
                d: aU
              }
            }, RU.I.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      XU.onSizeNotTaken(TU), lU.onSizeNotTaken(TU);
      const HU = new Ox,
        mU = new PL(kU),
        VU = new EL,
        DU = new kL(VU),
        Uu = new wL,
        Fu = new Ne,
        tu = new qe(Fu),
        au = new ce(Fu),
        nu = Fu.lookSource(),
        Nu = new le({
          handles: UU => nu.handles(UU) || UU === fU,
          line: (UU, uU) => UU === fU ? function(UU, uU, FU) {
            var tU;
            const aU = YU(null === (tU = uU.at(FU)) || void 0 === tU ? void 0 : tU.item);
            return null === aU ? {
              key: `${Xe}lookFarmEmpty`
            } : {
              key: UU.blockIdToBlockName(UU.getBlockId(FU[0], FU[1], FU[2])).endsWith("|Running") ? `${Xe}lookFarmRunning` : `${Xe}lookFarmWaiting`,
              keys: {
                mob: wU(aU)
              }
            }
          }(eU, ZU, uU) : nu.line(UU, uU),
          version: () => nu.version() + ZU.version()
        }, (UU => ix(kU.all(), UU, (UU => ox(eU, UU)))), (() => GU.get().tier)),
        du = new dL,
        Au = new tb,
        Wu = new db,
        Ku = db.blade(),
        xu = new bb,
        Lu = new SK,
        eu = new sb,
        qu = new Kb,
        Cu = new Wb;
      let vu = -1 / 0,
        iu = -1 / 0,
        su = -1 / 0;
      const Pu = () => {
          bU.send(uu, {
            baf2IslandsAction: "close"
          }), su = Date.now()
        },
        hu = [];

      function Eu(UU) {
        var uU, FU, tU, aU, gU, pU, NU;
        "core" === (null === (uU = nU.get()) || void 0 === uU ? void 0 : uU.kind) && "core" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && bU.send(CU, {
          baf2CoreAction: "close"
        }), "power" === (null === (FU = nU.get()) || void 0 === FU ? void 0 : FU.kind) && "power" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && bU.send("baf2PowerClose", null), "water" === (null === (tU = nU.get()) || void 0 === tU ? void 0 : tU.kind) && "water" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && bU.send(gu.B, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (aU = nU.get()) || void 0 === aU ? void 0 : aU.kind) && "terminal" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && bU.send(pu, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (gU = nU.get()) || void 0 === gU ? void 0 : gU.kind) && "islands" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && Pu();
        const dU = Fu.getStatus();
        "collider" === (null === (pU = nU.get()) || void 0 === pU ? void 0 : pU.kind) && "collider" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && dU && bU.send(ou, {
          baf2ColAt: dU.baf2ColAt,
          baf2ColAction: "close"
        });
        const AU = UU => "reactor" === UU || "battery" === UU;
        if (AU(null === (NU = nU.get()) || void 0 === NU ? void 0 : NU.kind) && !AU(null === UU || void 0 === UU ? void 0 : UU.kind)) {
          var oU, WU, KU;
          const UU = "reactor" === (null === (oU = nU.get()) || void 0 === oU ? void 0 : oU.kind) ? null === (WU = XU.get()) || void 0 === WU ? void 0 : WU.status.baf2RxAt : null === (KU = lU.get()) || void 0 === KU ? void 0 : KU.status.baf2BatAt;
          UU && vU(SU(UU, "close"))
        }
        "quests" === (null === UU || void 0 === UU ? void 0 : UU.kind) && qU(), nU.set(UU), null === UU && EU.release()
      }

      function yu() {
        (0, aa.l)(), Eu(null)
      }
      let cu = new Set,
        zu = !1;
      const Ju = {
        onCreate: UU => {
          eU = UU, eU.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const uU of bu) {
            const UU = Gu[uU].inputSlots ? Nn(pU) : gn(uU, pU, QU, bU);
            hu.push((0, Fa.f)(uU, UU))
          }
          hu.push((0, aa.O)((0, tU.createElement)(tU.Fragment, null, (0, tU.createElement)(wW, {
            controller: KU
          }), (0, tU.createElement)(XK, {
            store: ZU
          }), (0, tU.createElement)(Te, {
            store: Nu
          }), (0, tU.createElement)(iK, {
            store: GU
          }), (0, tU.createElement)(EK, {
            store: PU
          }), (0, tU.createElement)(zK, {
            store: EU
          }), (0, tU.createElement)(jK, {
            store: Lu
          }), (0, tU.createElement)(lx, {
            store: HU
          }), (0, tU.createElement)(yL, {
            store: VU
          })), {
            content: (0, tU.createElement)(kW, {
              requests: bU,
              store: nU,
              power: QU,
              water: IU,
              reactor: XU,
              battery: lU,
              collider: Fu,
              terminal: rU,
              quests: GU,
              tutorial: hU,
              close: aa.o,
              leave: () => {
                EU.dropHeld(), (0, aa.l)()
              },
              askIslands: () => {
                su = -1 / 0, vu = Date.now(), bU.send(uu, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, aa.l)(), ga.d.set({
                  openEverythingMenuName: uF.q.SOCIAL
                })
              },
              showCore: UU => {
                Eu({
                  kind: "core",
                  core: UU
                }), bU.send(CU, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Eu(null)
            }
          })), hu.push((0, ta.q)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Eu({
                kind: "quests"
              }), (0, aa.E)()
            }
          })), hu.push(function(UU, uU) {
            let FU = null,
              tU = () => {};
            const aU = uU => {
              var aU;
              let {
                tutorial: gU,
                tutorialKnown: pU
              } = uU;
              (null === (aU = FU) || void 0 === aU ? void 0 : aU.tutorial) === gU && FU.tutorialKnown === pU || (FU = {
                tutorial: gU,
                tutorialKnown: pU
              }, tU = (0, ta.q)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: FA[gU],
                icon: {
                  kind: "icon",
                  name: uA[gU]
                },
                iconOnly: !0,
                disabled: !pU,
                className: "Baf2TutorialButton",
                onClick: () => {
                  UU.next()
                }
              }))
            };
            aU(uU.get());
            const gU = qa.h.subscribe(ia, aU);
            return () => {
              qa.h.unsubscribe(gU), tU()
            }
          }(hU, GU)), zu = !1, hu.push((0, gg.i)((() => {
            null !== cb && Jb(cb)
          }))), hu.push(Sb()), hu.push(function() {
            const UU = qa.h.subscribe(ia, ka),
              uU = () => {
                if (Ia) {
                  const UU = Ia;
                  Ia = null, (0, Ca.s)(UU)
                }
              },
              FU = qa.h.subscribe("toggleMenu", (UU => {
                "inventory" === (null === UU || void 0 === UU ? void 0 : UU.split("|")[0]) && uU()
              })),
              tU = qa.h.subscribe("appManagerUpdated|openInGameMenuName", (UU => {
                "inventory" === UU && uU()
              }));
            return () => {
              qa.h.unsubscribe(UU), qa.h.unsubscribe(FU), qa.h.unsubscribe(tU)
            }
          }()), hu.push(function(UU) {
            const uU = Eb(UU),
              FU = qa.h.subscribe(ia, (UU => {
                hb.follow(UU, uU)
              }));
            return () => {
              qa.h.unsubscribe(FU), hb.clear()
            }
          }(eU)), hu.push(function() {
            const UU = document.documentElement,
              uU = (0, xK.e)(".InvenBodyRight", [], (() => {
                const uU = document.querySelector(".InvenBodyRight");
                uU && UU.style.setProperty("--baf2-backpack-width", `${uU.offsetWidth}px`)
              }));
            return () => {
              uU(), UU.style.removeProperty("--baf2-backpack-width")
            }
          }()), hu.push(function() {
            const UU = document.documentElement;
            return UU.classList.add(Gb), () => {
              UU.classList.remove(Gb)
            }
          }()), hu.push((() => {
            AU.dispose(), dU.dispose()
          })), LU.start(eU), hu.push((() => {
            LU.dispose(), xu.dispose(), jU.dispose()
          }))
        },
        onClose: () => {
          (0, Ca.s)([]), Ia = null, ra = new Set, cb = null, (0, Ca.p)(new Map), Xb.clear();
          for (const UU of hu) UU();
          GU.dispose(), Nu.dispose(), PU.dispose(), EU.dispose(), du.dispose(), Au.dispose(eU), BU.dispose(eU), MU.dispose(eU), mU.dispose(eU), DU.dispose(eU), VU.dispose(), Uu.dispose(), kU.dispose(), XU.dispose(), lU.dispose(), HU.dispose(), Wu.dispose(), Ku.dispose(), Lu.dispose(), tu.dispose(eU), au.dispose(eU), Fu.dispose(), eu.dispose()
        },
        onAfterRender: (UU, uU) => {
          var FU, tU, aU;
          try {
            LU.onAfterRender(uU)
          } catch (dU) {
            console.error("Error drawing BAF2 belt items", dU)
          }
          try {
            xu.onAfterRender(eU, gU)
          } catch (dU) {
            console.error("Error drawing BAF2 jet flames", dU)
          }
          zu || (zu = !0, bU.send("baf2ClientReady", null));
          const pU = eU.getPositionView(gU);
          KU.onAfterRender(uU, pU, WU), ZU.onAfterRender(uU, pU, WU, xU), AU.run(WU), du.onAfterRender(eU, pU), Au.onAfterRender(eU, pU), jU.onAfterRender(eU, pU), BU.onAfterRender(eU, pU), MU.onAfterRender(eU, gU, pU), mU.onAfterRender(eU, gU, pU), DU.onAfterRender(eU, gU), Uu.onAfterRender(eU, pU), GU.onPlayerY(pU[1]), tu.onAfterRender(eU), au.onAfterRender(eU, gU, pU);
          const NU = eU.getTargetedBlock();
          Nu.onAfterRender(eU, gU, null !== (FU = null === NU || void 0 === NU ? void 0 : NU.vuU) && void 0 !== FU ? FU : 0, null !== (tU = null === NU || void 0 === NU ? void 0 : NU.position) && void 0 !== tU ? tU : null), eu.onAfterRender(eU, uU), zU.onMining(function(UU, uU) {
            var FU, tU;
            const aU = UU.getMiningBlock();
            if (!aU) return null;
            const gU = (0, yU.h)(UU.getBlockId(aU[0], aU[1], aU[2])),
              pU = null !== (FU = null === (tU = UU.kaU(uU)) || void 0 === tU ? void 0 : tU.name) && void 0 !== FU ? FU : null,
              nU = UU.getItemStat(uU, gU.split("|")[0], "harvestLevel");
            return {
              block: gU,
              x: aU[0],
              y: aU[1],
              z: aU[2],
              ld: pU,
              level: nU
            }
          }(eU, gU), eU.isMining(), performance.now()), "dropMap" === (null === (aU = nU.get()) || void 0 === aU ? void 0 : aU.kind) && ht(pU[1]) && yu()
        },
        onPlayerChangeBlock: (UU, uU, FU, tU, aU, pU) => {
          UU === gU && function(UU, uU, FU, tU, aU, gU, pU) {
            const nU = ob(gU, pU, UU.isPlayerCrouching(uU));
            if (null === nU) return;
            if (UU.gb(FU, tU, aU, nU), !UU.getClientOption(uU, "canPickUpItems")) return;
            const NU = wu[nU.split("|")[0]];
            var dU, AU, oU;
            void 0 !== NU && (dU = UU.getInventoryItems(), AU = NU, oU = TK.e.maxItemStackSize, UU.getInventoryFreeSlotCount(uU) > 0 || dU.some((UU => null !== UU && UU.name === AU && null !== UU.amount && UU.amount < oU))) && UU.playSound(uU, (0, jb.f)("pickUp"), .5, 1)
          }(eU, UU, uU, FU, tU, aU, pU)
        },
        onPlayerAltAction: (UU, uU, FU, tU, aU) => {
          var pU, nU;
          if (!eU.getClientOption(gU, "canPickUpItems")) return;
          const NU = null !== (pU = null === (nU = eU.kaU(gU)) || void 0 === nU ? void 0 : nU.name) && void 0 !== pU ? pU : null,
            dU = function(UU, uU) {
              const FU = UU.split("|")[0];
              return sU(FU) && uU !== Tt && "Sky Pack" !== uU ? FU : null
            }(aU, NU);
          if (null !== dU) return void(qu.tap(dU, performance.now()) && yb(eU, gU, dU, GU));
          if (!zt(NU)) return;
          const AU = Cu.isNewPress(performance.now()),
            oU = function(UU, uU, FU) {
              return !zt(uU) || FU ? null : Bt(UU)
            }(aU, NU, eU.isPlayerCrouching(gU));
          null !== oU && AU && eU.gb(uU, FU, tU, oU)
        },
        onPlayerAttemptAltAction: (UU, uU, FU, tU, aU) => {
          if (function(UU, uU, FU, tU, aU) {
              "Workbench" === tU.split("|")[0] && UU.getClientOption(FU, "canCraft") && (hb.open("Workbench", aU.get(), Eb(UU)), uU.send("baf2WorkbenchOpened", null))
            }(eU, bU, gU, aU, GU), Zb(eU, gU, aU)) return "preventAction";
          cU.onAltAction(eU, gU, aU)
        },
        onReceivedMessageFromServer: (UU, uU) => {
          if ("baf2MachineStatus" === UU) {
            var FU, tU, aU, dU, AU, oU, WU, xU, qU, CU, vU, sU, hU, yU, cU, zU;
            const UU = uU,
              gU = UU.baf2MachineTaught;
            pU.set(UU.baf2MachinePos, {
              status: UU.baf2MachineStatus,
              power: null !== (FU = UU.baf2MachinePower) && void 0 !== FU ? FU : null,
              opLeftMs: null !== (tU = UU.baf2MachineOpLeftMs) && void 0 !== tU ? tU : null,
              dug: UU.baf2MachineYield ? {
                item: UU.baf2MachineYield,
                name: iU([UU.baf2MachineYield])[UU.baf2MachineYield]
              } : null,
              powerCap: null !== (aU = UU.baf2MachinePowerCap) && void 0 !== aU ? aU : null,
              powerRates: null !== (dU = UU.baf2MachinePowerRates) && void 0 !== dU ? dU : null,
              coupled: !0 === UU.baf2MachineCoupled,
              couplerLevel: null !== (AU = UU.baf2MachineCoupler) && void 0 !== AU ? AU : 1,
              taught: gU,
              taughtName: gU ? iU([gU])[gU] : null,
              tier: null !== (oU = UU.baf2MachineTier) && void 0 !== oU ? oU : null,
              input: null !== (WU = UU.baf2MachineInput) && void 0 !== WU ? WU : null,
              inertCoupler: null !== (xU = UU.baf2MachineInertCoupler) && void 0 !== xU ? xU : null,
              inputShort: null !== (qU = UU.baf2MachineInputShort) && void 0 !== qU ? qU : null,
              field: null !== (CU = UU.baf2MachineField) && void 0 !== CU ? CU : null,
              noSeeds: !0 === UU.baf2MachineNoSeeds,
              fuelFed: !0 === UU.baf2MachineFuelFed,
              fuelFeeds: !0 === UU.baf2MachineFuelFeeds,
              coreFull: !0 === UU.baf2MachineCoreFull,
              waterUnpowered: !0 === UU.baf2MachineWaterUnpowered,
              powerShort: !0 === UU.baf2MachinePowerShort,
              powerWait: !0 === UU.baf2MachinePowerWait,
              reactorPowered: !0 === UU.baf2MachineReactorPowered,
              fuelLeftMs: null !== (vU = UU.baf2MachineFuelLeftMs) && void 0 !== vU ? vU : null,
              burning: null !== (sU = UU.baf2MachineBurning) && void 0 !== sU ? sU : null,
              fuelKeep: null !== (hU = UU.baf2MachineFuelKeep) && void 0 !== hU ? hU : null,
              water: null !== (yU = UU.baf2MachineWater) && void 0 !== yU ? yU : null,
              farm: null !== (cU = UU.baf2MachineFarm) && void 0 !== cU ? cU : null,
              cryo: null !== (zU = UU.baf2MachineCryo) && void 0 !== zU ? zU : null
            })
          } else if ("baf2StationOpen" === UU) {
            const UU = uU.baf2Station;
            qu.consumeServerOpen(UU, performance.now()) || yb(eU, gU, UU, GU)
          } else if ("baf2Power" === UU) {
            const UU = uU;
            QU.set(UU), UU.baf2PowerOpen && (Eu({
              kind: "power"
            }), (0, aa.E)())
          } else if (UU === gu.x) {
            const UU = uU;
            IU.set(UU), UU.baf2WaterOpen && (Eu({
              kind: "water"
            }), (0, aa.E)())
          } else if ("baf2RxPlans" === UU) {
            var JU, SU, jU;
            const UU = uU;
            kU.ub(UU);
            const FU = new Set(UU.baf2RxPlanList.map((UU => {
              let [uU, FU, tU] = UU;
              return `${uU},${FU},${tU}`
            })));
            HU.retain(FU);
            const tU = null === (JU = nU.get()) || void 0 === JU ? void 0 : JU.kind,
              aU = "reactor" === tU ? null === (SU = XU.get()) || void 0 === SU ? void 0 : SU.status.baf2RxAt : "battery" === tU ? null === (jU = lU.get()) || void 0 === jU ? void 0 : jU.status.baf2BatAt : void 0;
            aU && cu.has(aU.join(",")) && !FU.has(aU.join(",")) && yu(), cu = FU
          } else if ("baf2RxStatus" === UU) {
            const UU = uU;
            XU.set(UU), UU.baf2RxOpen && (Eu({
              kind: "reactor"
            }), (0, aa.E)())
          } else if ("baf2BatStatus" === UU) {
            const UU = uU;
            lU.set(UU), UU.baf2BatOpen && (Eu({
              kind: "battery"
            }), (0, aa.E)())
          } else if ("baf2RxAlarm" === UU) HU.ub(uU);
          else if ("baf2Bomb" === UU) VU.ub(uU, eU.getPositionView(gU));
          else if ("baf2Fallout" === UU) Uu.ub(uU);
          else if ("baf2ColBeams" === UU) Fu.onBeams(uU);
          else if ("baf2ColStatus" === UU) {
            const UU = uU;
            var BU, MU;
            if (Fu.onStatus(UU), UU.baf2ColOpen) Fu.onOpen(null !== (BU = null === (MU = eU.kaU(gU)) || void 0 === MU ? void 0 : MU.name) && void 0 !== BU ? BU : null), Eu({
              kind: "collider"
            }), (0, aa.E)()
          } else if ("baf2Terminal" === UU) {
            const UU = uU;
            var RU;
            if (rU.apply(UU)) UU.baf2TermReset && (Eu({
              kind: "terminal"
            }), (0, aa.E)());
            else "terminal" === (null === (RU = nU.get()) || void 0 === RU ? void 0 : RU.kind) && (nU.set(null), (0, aa.l)())
          } else if ("baf2Core" === UU) {
            var fU;
            const UU = uU;
            if (NU(!0 === UU.baf2CoreNuclear), function(UU, uU) {
                return "core" === (null === UU || void 0 === UU ? void 0 : UU.kind) && uU.baf2CoreTier > UU.core.message.baf2CoreTier
              }(nU.get(), UU)) return void(0, aa.l)();
            if (UU.baf2CoreRefresh && "core" !== (null === (fU = nU.get()) || void 0 === fU ? void 0 : fU.kind)) return;
            Eu({
              kind: "core",
              core: Bb(UU, iU)
            }), UU.baf2CoreRefresh || (0, aa.E)()
          } else if ("baf2WrenchUndo" === UU) {
            const {
              baf2WrenchPos: UU,
              baf2WrenchBlock: FU
            } = uU;
            eU.gb(UU[0], UU[1], UU[2], FU)
          } else if ("baf2Toast" === UU) {
            const UU = uU;
            OU.heard(performance.now(), UU.baf2ToastMs), PU.show(UU)
          } else if ("baf2Area" === UU) EU.arrive(uU, null !== nU.get());
          else if ("baf2Quest" === UU) {
            const UU = uU;
            NU(!0 === UU.baf2QuestNuclear), GU.set(UU, function(UU, uU) {
              var FU, tU, aU, gU, pU;
              const nU = [];
              for (const [, , AU, , , , , , oU, WU] of UU.baf2QuestSteps) null !== AU && nU.push(AU), nU.push(...null !== oU && void 0 !== oU ? oU : [], ...null !== WU && void 0 !== WU ? WU : []);
              UU.baf2QuestReward && nU.push(UU.baf2QuestReward);
              const NU = null === (FU = UU.baf2QuestSide) || void 0 === FU ? void 0 : FU[2][2];
              NU && nU.push(NU), nU.push(...null !== (tU = null === (aU = UU.baf2QuestSide) || void 0 === aU ? void 0 : aU[2][8]) && void 0 !== tU ? tU : [], ...null !== (gU = null === (pU = UU.baf2QuestSide) || void 0 === pU ? void 0 : pU[2][9]) && void 0 !== gU ? gU : []);
              for (const [AU] of null !== (dU = UU.baf2QuestAlso) && void 0 !== dU ? dU : []) {
                var dU;
                nU.push(AU)
              }
              return uU(nU)
            }(UU, iU)), Jb(UU.baf2QuestTier)
          } else if ("baf2Route" === UU) ! function(UU, uU) {
            let {
              baf2RouteCells: FU,
              baf2RouteInto: tU
            } = uU;
            0 !== FU.length && tU ? UU.setRouteChevrons({
              cells: FU.map(((UU, uU) => {
                const [aU, , gU] = function(UU, uU, FU) {
                  const tU = FU + 1 < UU.length ? UU[FU + 1] : uU;
                  return [tU[0] - UU[FU][0], 0, tU[2] - UU[FU][2]]
                }(FU, tU, uU);
                return {
                  pos: UU,
                  way: [aU, gU]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : UU.setRouteChevrons(null)
          }(eU, uU);
          else if ("baf2QuestBook" === UU) GU.setBook(uU);
          else if ("baf2Stalls" === UU) KU.set(uU.baf2StallCells);
          else if (UU === gF.k) LU.onMoves(uU);
          else if (UU === gF.g) LU.onLines(uU);
          else if ("baf2Labels" === UU) ZU.ub(uU);
          else if ("baf2DropMap" === UU) Eu({
            kind: "dropMap",
            dropMap: uU
          }), (0, aa.E)();
          else if ("baf2Islands" === UU) {
            var TU, mU;
            const UU = uU;
            if (bU.syncIslandEdits(UU.baf2IslandsAnswered), !UU.baf2IslandsOpen && "islands" !== (null === (TU = nU.get()) || void 0 === TU ? void 0 : TU.kind)) return;
            if (UU.baf2IslandsOpen) {
              var wU, YU;
              const uU = ga.d.get("openEverythingMenuName"),
                FU = "other" !== (Nu = {
                  askedAtMs: vu,
                  reaskedAtMs: iu,
                  nowMs: Date.now(),
                  panel: null !== (wU = null === (YU = nU.get()) || void 0 === YU ? void 0 : YU.kind) && void 0 !== wU ? wU : null,
                  inGameMenu: ga.d.get("openInGameMenuName"),
                  everythingMenu: null === uU ? null : uU === uF.q.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== UU.baf2IslandsFocusInvite
                }).everythingMenu && (!!Nu.focusInvite || "islands" === Nu.panel && "clientGame" === Nu.inGameMenu || !(Nu.nowMs - Nu.reaskedAtMs < va.d) && (Nu.nowMs - Nu.askedAtMs < va.d ? "core" === Nu.panel && "clientGame" === Nu.inGameMenu && null === Nu.everythingMenu : "shop" === Nu.everythingMenu || null === Nu.inGameMenu));
              if (vu = -1 / 0, iu = -1 / 0, !FU) return void Pu()
            }
            const FU = (tu = UU.baf2IslandsOpen, au = "islands" === (null === (mU = nU.get()) || void 0 === mU ? void 0 : mU.kind), pu = su, nu = Date.now(), tu && !au && nu - pu < va.d);
            Eu({
              kind: "islands",
              islands: UU,
              arrivedAtMs: Date.now(),
              backToCore: Ad(nU.get())
            }), FU && (su = -1 / 0, iu = Date.now(), bU.send(uu, {
              baf2IslandsAction: "open"
            })), UU.baf2IslandsOpen && ("clientGame" !== ga.d.get("openInGameMenuName") && (0, pa.d)(), (0, aa.E)())
          } else if ("baf2CoopTransfer" === UU) {
            var DU;
            const UU = uU;
            UU.baf2TransferOn ? (Eu({
              kind: "transfer",
              transfer: UU,
              arrivedAtMs: Date.now()
            }), (0, aa.E)()) : "transfer" === (null === (DU = nU.get()) || void 0 === DU ? void 0 : DU.kind) && (0, aa.l)()
          } else "baf2IslandLeft" === UU ? (EU.dropHeld(), null !== nU.get() && yu(), "inventory" === ga.d.get("openInGameMenuName") && (0, pa.d)()) : "baf2Arc" === UU ? Wu.ub(eU, uU) : "baf2Blade" === UU ? Ku.onBlade(eU, uU) : "baf2JetFlame" === UU ? xu.ub(eU, uU) : "baf2GearPower" === UU && Lu.ub(uU);
          var tu, au, pu, nu, Nu
        }
      };
      return Ju
    }
  },
  41809: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      g: () => nU
    });
    var tU = FU(384),
      aU = FU(36762),
      gU = FU(5294);

    function pU(UU) {
      const uU = (0, gU.c)(UU);
      return (0, tU.ac)(UU, void 0 === uU ? void 0 : (0, aU.displayNameOf)(uU))
    }

    function nU(UU, uU) {
      return UU(pU(uU))
    }
  },
  41854: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      const tU = new Set,
        aU = new ResizeObserver(FU),
        gU = () => {
          const uU = new Set(document.querySelectorAll(UU));
          let gU = !1;
          for (const UU of tU) uU.has(UU) || (aU.unobserve(UU), tU.delete(UU), gU = !0);
          for (const UU of uU) tU.has(UU) || (aU.observe(UU), pU.observe(UU, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), tU.add(UU));
          gU && FU()
        },
        pU = new MutationObserver((uU => {
          uU.some((UU => "attributes" === UU.type)) && FU(), uU.some((uU => function(UU, uU, FU) {
            if ("childList" !== UU.type) return !1;
            for (const tU of UU.addedNodes)
              if (tU instanceof Element && (tU.matches(uU) || tU.querySelector(uU))) return !0;
            for (const tU of UU.removedNodes)
              if (tU instanceof Element)
                for (const UU of FU)
                  if (tU.contains(UU)) return !0;
            return !1
          }(uU, UU, tU))) && gU()
        }));
      pU.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const nU of uU) aU.observe(nU);
      return window.addEventListener("resize", FU), gU(), FU(), () => {
        aU.disconnect(), pU.disconnect(), window.removeEventListener("resize", FU)
      }
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  41829: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(41820);
    const aU = 5,
      gU = [0, 0, 0],
      pU = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function nU(UU, uU, FU, nU, NU, dU) {
      let [AU, oU, WU] = nU;
      const KU = (AU + .5 - FU[0]) ** 2 + (oU - FU[1]) ** 2 + (WU + .5 - FU[2]) ** 2;
      let xU = null;
      KU <= dU ** 2 && (gU[0] = AU + .5, gU[1] = oU + NU, gU[2] = WU + .5, xU = uU.projectWorldPosToViewport(gU));
      const LU = null !== xU && xU.x > -aU && xU.x < 100 + aU && xU.y > -aU && xU.y < 100 + aU;
      return (0, tU.i)(UU, !LU), LU ? (pU.x = xU.x, pU.y = xU.y, pU.distSq = KU, pU) : null
    }
  },
  41812: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      g: () => nU,
      i: () => pU
    });
    var tU = FU(913);
    const aU = "(max-height: 420px), (max-width: 650px)";

    function gU() {
      return (0, tU.d)(aU)
    }

    function pU(UU) {
      return (0, tU.i)(aU, UU)
    }

    function nU() {
      return (0, tU.h)(aU)
    }
  },
  41820: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      i: () => gU
    });
    const tU = new WeakMap;

    function aU(UU) {
      let uU = tU.get(UU);
      return uU || (uU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, tU.set(UU, uU)), uU
    }

    function gU(UU, uU) {
      const FU = aU(UU);
      FU.hidden !== uU && (FU.hidden = uU, UU.hidden = uU)
    }

    function pU(UU, uU, FU) {
      const tU = aU(UU);
      tU.x === uU && tU.y === FU || (tU.x = uU, tU.y = FU, UU.style.translate = `${uU}vw ${FU}vh`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);