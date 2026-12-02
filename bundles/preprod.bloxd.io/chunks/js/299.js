export const id = 299;
export const ids = [299];
export const modules = {
  41451: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      e: () => kU,
      f: () => MU,
      i: () => nU,
      j: () => TU,
      n: () => ZU
    });
    const qU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      RU = [0, 1, 2, 0, 2, 3],
      DU = [4, 5];

    function VU(UU, oU, yU, qU, RU) {
      for (let VU = 0; VU < 6; VU++) DU.includes(VU) === RU && hU(UU, oU, yU, qU, VU)
    }

    function kU(UU, oU, yU, qU) {
      for (let RU = 0; RU < 6; RU++) hU(UU, oU, yU, qU, RU)
    }

    function MU(UU, oU, yU, DU, VU) {
      for (let kU = 0; kU < 6; kU++)
        for (const MU of [0, 1]) {
          const [ZU, nU, TU] = [MU + 2, MU + 1, (MU + 3) % 4], hU = UU.length / 3;
          for (const [oU, RU] of [
              [MU, nU],
              [ZU, nU],
              [ZU, TU],
              [MU, TU]
            ])
            for (let MU = 0; MU < 3; MU++) {
              const ZU = qU[3 * (4 * kU + oU) + MU],
                nU = qU[3 * (4 * kU + RU) + MU];
              UU.push((ZU + (nU - ZU) * VU) * DU / 2 + yU[MU])
            }
          for (const UU of RU) oU.push(hU + UU)
        }
    }

    function ZU(UU, oU, yU) {
      const qU = [oU[0] - UU[0], oU[1] - UU[1], oU[2] - UU[2]],
        RU = [(UU[0] + oU[0]) / 2, (UU[1] + oU[1]) / 2, (UU[2] + oU[2]) / 2],
        DU = [];
      for (let VU = 0; VU < 3; VU++) {
        const kU = (VU + 1) % 3,
          MU = (VU + 2) % 3;
        for (const ZU of [UU[kU], oU[kU]])
          for (const nU of [UU[MU], oU[MU]]) {
            const UU = [0, 0, 0],
              oU = [yU, yU, yU];
            UU[VU] = RU[VU], oU[VU] = qU[VU] + yU, UU[kU] = ZU, UU[MU] = nU, DU.push([UU, oU])
          }
      }
      return DU
    }

    function nU(UU, oU, yU) {
      const qU = oU[0][0],
        RU = [],
        DU = [];
      for (const [VU, MU] of oU) kU(RU, DU, [VU[0] - qU[0], VU[1] - qU[1], VU[2] - qU[2]], MU);
      return UU.createGameMesh({
        positions: RU,
        indices: DU
      }, yU, qU)
    }

    function TU(UU, oU, yU, qU) {
      const RU = [],
        DU = [];
      for (const [VU, MU, ZU, nU, TU, hU] of oU) kU(RU, DU, [nU + .5, TU + .5, hU + .5], [VU, MU, ZU]);
      return UU.createGameMesh({
        positions: RU,
        indices: DU
      }, yU, qU)
    }

    function hU(UU, oU, yU, DU, VU) {
      let [kU, MU, ZU] = yU, [nU, TU, hU] = DU;
      const PU = UU.length / 3;
      for (let RU = 4 * VU; RU < 4 * VU + 4; RU++) UU.push(qU[3 * RU] * nU / 2 + kU, qU[3 * RU + 1] * TU / 2 + MU, qU[3 * RU + 2] * hU / 2 + ZU);
      for (const qU of RU) oU.push(PU + qU)
    }
  },
  41402: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => Iw
    });
    var qU = yU(68);
    const RU = [{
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
      DU = 10;
    let VU = !0;

    function kU() {
      return VU
    }

    function MU(UU) {
      VU = UU
    }
    const ZU = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function nU() {
      return VU ? RU.length : DU
    }

    function TU(UU) {
      var oU, yU;
      return null !== (oU = null === (yU = RU[UU - 1]) || void 0 === yU ? void 0 : yU.reactorTier) && void 0 !== oU ? oU : 0
    }

    function hU(UU, oU) {
      let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TU(UU) > 0;
      return yU && !VU ? "hidden" : UU <= oU ? "open" : yU ? oU < 5 ? "hidden" : oU < DU ? "teaser" : "locked" : "locked"
    }

    function PU(UU, oU) {
      let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: qU,
        n: RU
      } = CU(UU);
      return {
        key: oU[qU],
        params: {
          [qU]: yU ? String(RU) : RU
        }
      }
    }
    const pU = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function mU(UU, oU) {
      return TU(UU) > 0 && oU < DU
    }

    function CU(UU) {
      const oU = TU(UU);
      if (oU > 0) return {
        kind: "atomic",
        n: oU,
        short: `A${oU}`
      };
      const yU = function(UU) {
        return UU >= 6 && UU <= 10 ? UU - 6 + 1 : 0
      }(UU);
      return yU > 0 ? {
        kind: "stage",
        n: yU,
        short: `S${yU}`
      } : {
        kind: "tier",
        n: UU,
        short: String(UU)
      }
    }

    function wU(UU) {
      return RU[Math.max(1, Math.min(UU, RU.length)) - 1]
    }

    function KU(UU, oU) {
      return UU < oU ? function(UU) {
        var oU;
        return null !== (oU = RU[UU]) && void 0 !== oU ? oU : null
      }(UU) : null
    }
    const FU = "baf2CoreRequest";

    function eU(UU) {
      var oU;
      return null !== (oU = UU.baf2CoreOpen) && void 0 !== oU ? oU : DU
    }
    const lU = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function sU(UU) {
      return lU.includes(UU)
    }
    const rU = (UU, oU) => oU.map((oU => [oU, [UU]])),
      aU = Object.fromEntries([...rU("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...rU("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...rU("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...rU("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...rU("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...rU("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...rU("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...rU("Parts Bench", ["Focus Lens"]), ...rU("Machine Bench", ["Laser", "Collider"]), ...rU("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...rU("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...rU("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...rU("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...rU("Tool Bench", ["Mob Cage"]), ...rU("Tool Bench", ["Pocket Terminal"]), ...rU("Tool Bench", ["Comet Beacon"]), ...rU("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function OU(UU) {
      var oU;
      return null !== (oU = aU[UU]) && void 0 !== oU ? oU : ["Workbench"]
    }

    function JU(UU) {
      return OU(UU)[0]
    }
    RU.slice(1).map(((UU, oU) => `Core Tier ${oU+2}`));
    var GU = yU(11120);
    const YU = ["on", "hud", "off"];

    function QU(UU) {
      return "on" === UU
    }
    const AU = "baf2RxRequest";

    function HU(UU, oU) {
      for (var yU = arguments.length, qU = new Array(yU > 2 ? yU - 2 : 0), RU = 2; RU < yU; RU++) qU[RU - 2] = arguments[RU];
      return {
        baf2RxAt: [UU[0], UU[1], UU[2]],
        baf2RxVerb: oU,
        baf2RxArgs: qU
      }
    }
    const bU = 2,
      xU = 4,
      NU = 8,
      zU = 16,
      vU = 32,
      tU = 64,
      gU = 128,
      LU = 256,
      IU = 512;
    var BU = yU(411);
    const jU = "Mob Farm",
      SU = {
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
      dU = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      uU = {
        1: 20,
        2: 60,
        3: 120
      },
      XU = "Caged ",
      EU = " Spawner Block";

    function WU(UU) {
      return `lifeform:${(0,BU.Pe)(UU)}`
    }

    function cU(UU) {
      if (!UU) return null;
      if (UU.startsWith(XU)) {
        const oU = UU.slice(6);
        return dU.includes(oU) ? oU : null
      }
      if (UU.endsWith(EU)) {
        const oU = UU.slice(0, -14);
        return void 0 !== SU[oU] ? oU : null
      }
      return null
    }

    function iU(UU) {
      return !0 === UU.mobFarm
    }

    function fU(UU, oU) {
      return uU[SU[oU]] * UU.opMs / 1e3
    }
    const Uo = new Map;
    const oo = "baf2IslandsRequest",
      yo = "baf2CoopRequest";

    function qo(UU) {
      const oU = RU.findIndex((oU => oU.unlocks.includes(UU)));
      return oU < 0 ? 1 : oU + 1
    }

    function Ro(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    var Do = yU(41364);
    const Vo = "baf2TerminalRequest";

    function ko(UU, oU) {
      const yU = "number" === typeof UU ? UU : "one" === UU ? 1 : "stack" === UU ? 99 : oU;
      return Math.min(oU, yU)
    }
    const Mo = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Zo(UU) {
      return [0, 1, 2, 3].map((oU => 0 !== (UU & 1 << oU)))
    }

    function no(UU) {
      const oU = [];
      for (let yU = 8; yU + 2 < UU.length; yU += 3) oU.push([UU[yU], UU[yU + 1], UU[yU + 2]]);
      return {
        focus: [UU[0], UU[1], UU[2]],
        lasers: Zo(UU[3]),
        open: Zo(UU[4]),
        live: Zo(UU[5]),
        on: 1 === UU[6],
        state: Mo[UU[7]],
        blockers: oU
      }
    }
    const To = "baf2ColRequest",
      ho = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Po = [{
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
    const po = "Biomass",
      mo = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Co(UU) {
      return {
        input: po,
        inputAmount: 1,
        output: UU,
        outputAmount: 1
      }
    }
    const wo = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Ko = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Fo = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      eo = function(UU, oU) {
        return {
          input: UU,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: oU,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      so = function(UU, oU) {
        return {
          ...eo(UU, oU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      ro = Ko.map((UU => so(UU, "Biomass", 2))),
      ao = {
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
          recipes: [eo("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), eo("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), eo("Raw Gold", "Gold Grit", 2), eo("Messy Stone", "Sand"), eo("Gravel", "Sand"), eo("Raw Voltite", "Voltite Dust", 2), eo("Moonstone", "Moonstone Dust", 4), eo("Wheat Seeds", "Fertiliser"), eo("Raw Uranium", "Uranium Grit", 2), so("Mossy Messy Stone", "Sand"), ...ro],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [eo("Iron Grit", "Iron Bar"), eo("Copper Grit", "Copper Bar"), eo("Gold Grit", "Gold Bar"), eo("Raw Iron", "Iron Bar"), eo("Raw Copper", "Copper Bar"), eo("Raw Gold", "Gold Bar"), eo("Sand", "Glass"), eo("Messy Stone", "Stone"), ...BU.Ad.map((UU => eo(UU, "Charcoal", 1, 4))), eo("Wheat", "Bread", 1, 2), ...Ko.map(((UU, oU) => so(UU, Fo[oU])))],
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
          recipes: [eo("Iron Bar", "Iron Plate"), eo("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [eo("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [eo("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [eo("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), eo("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), eo("Raw Gold", "Gold Grit", 3), eo("Raw Voltite", "Voltite Dust", 3), eo("Messy Stone", "Sand", 2), eo("Gravel", "Sand", 2), eo("Moonstone", "Moonstone Dust", 6), eo("Raw Uranium", "Uranium Grit", 3), so("Mossy Messy Stone", "Sand", 2), ...ro],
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
          table: ho
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [eo("Coal", "Diamond", 1, 24), eo("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Do.j
      },
      Oo = {
        Crusher: [eo("Spent Pellet", "Glow Dust"), eo("Wheat Seeds", "Biomass"), eo("Wheat", "Biomass"), eo("Dead Bush", "Biomass"), eo("Dusk Moss", "Biomass"), eo("Rotten Flesh", "Biomass"), eo("Bone", "Biomass", 2)],
        "Shatter Mill": [eo("Spent Pellet", "Glow Dust"), eo("Wheat Seeds", "Biomass"), eo("Wheat", "Biomass"), eo("Dead Bush", "Biomass"), eo("Dusk Moss", "Biomass"), eo("Rotten Flesh", "Biomass"), eo("Bone", "Biomass", 2), ...BU.Ad.map((UU => eo(UU, "Biomass")))],
        Smelter: [eo("Biomass", "Fertiliser", 2)],
        Press: [eo("Coal", "Graphite", 1, 4)]
      },
      Jo = "Power Coupler",
      Go = "Advanced Coupler",
      Yo = "Nova Coupler",
      Qo = [{
        item: Jo,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Go,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Yo,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Ao = new Map;

    function Ho(UU) {
      var oU, yU;
      return null !== (oU = null !== (yU = UU.fuelSlot) && void 0 !== yU ? yU : UU.couplerSlot) && void 0 !== oU ? oU : null
    }

    function bo(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!UU.couplable) throw new Error(`${UU.kind} takes no Power Coupler`);
      let yU = Ao.get(UU);
      yU || (yU = [], Ao.set(UU, yU));
      let qU = yU[oU];
      if (!qU) {
        var RU;
        const {
          divisor: DU,
          powerPerS: VU
        } = Qo[oU - 1], kU = UU.opMs / DU, MU = void 0 !== UU.fluidMade || void 0 !== UU.cryoMade ? UU.powerPerOp : VU * kU / 1e3;
        qU = {
          ...UU,
          fuelSlot: null,
          couplerSlot: null !== (RU = Ho(UU)) && void 0 !== RU ? RU : void 0,
          opMs: kU,
          powerPerOp: MU,
          coupled: !0
        }, oU > 1 && (qU = {
          ...qU,
          couplerLevel: oU
        }), yU[oU] = qU
      }
      return qU
    }
    const xo = new Map;
    const No = new Map;

    function zo(UU, oU) {
      if (null === oU || (yU = oU, !mo.includes(yU))) return UU;
      var yU;
      let qU = No.get(oU);
      return qU || (qU = {
        ...UU,
        recipes: [Co(oU)]
      }, No.set(oU, qU)), qU
    }

    function vo(UU) {
      return !0 === UU.synth
    }
    const to = (UU, oU, yU, qU) => ({
        output: UU,
        outputAmount: oU,
        tier: yU,
        inputs: qU.map((UU => {
          let [oU, yU] = UU;
          return {
            item: oU,
            amount: yU
          }
        }))
      }),
      go = Object.fromEntries([to("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), to("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), to("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), to("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), to("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), to("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), to("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), to("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), to("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), to("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), to("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), to("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), to("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), to("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), to("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), to("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), to("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), to("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), to("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), to("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), to("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), to("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), to("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), to("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), to("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), to("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), to("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), to("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), to("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), to("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((UU => [UU.output, UU]))),
      Lo = new Map;

    function Io(UU, oU) {
      let yU = ao[UU];
      if (oU.atomic && (yU = function(UU) {
          const oU = Oo[UU.kind];
          if (!oU) return UU;
          let yU = xo.get(UU.kind);
          if (!yU) {
            const qU = new Set(oU.map((UU => UU.input))),
              RU = UU.recipes.filter((UU => !qU.has(UU.input)));
            yU = {
              ...UU,
              recipes: [...RU, ...oU]
            }, xo.set(UU.kind, yU)
          }
          return yU
        }(yU)), yU.synth) return zo(yU, oU.taught);
      if (oU.coupled && yU.couplable) return bo(yU, oU.level);
      const qU = yU.inputSlots && null !== oU.taught ? go[oU.taught] : void 0;
      if (!qU) return yU;
      const RU = `${UU}|${qU.output}`;
      let DU = Lo.get(RU);
      return DU || (DU = {
        ...yU,
        bench: qU
      }, Lo.set(RU, DU)), DU
    }
    const Bo = ["Diamond", "Moonstone"];

    function jo(UU) {
      return new Set(UU.flatMap((UU => UU.bonus ? [UU.output, UU.bonus.item] : [UU.output])).filter((UU => !Bo.includes(UU))))
    }
    const So = Object.values(ao).flatMap((UU => UU.recipes));
    jo(So.filter((UU => !0 !== UU.nuclear))), jo([...So.filter((UU => !0 === UU.nuclear)), ...Object.values(Oo).flat()]);

    function uo(UU) {
      return null === UU.inputSlot && void 0 === UU.inputSlots && void 0 === UU.powerMade && void 0 === UU.fluidMade && !UU.treeCutter && void 0 === UU.table
    }

    function Xo(UU) {
      return !0 === UU.treeCutter
    }
    const Eo = ["Voltite Cell"];

    function Wo(UU) {
      var oU, yU;
      return null !== (oU = null === (yU = UU.fuels) || void 0 === yU ? void 0 : yU.some((UU => Eo.includes(UU)))) && void 0 !== oU && oU
    }
    const co = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(BU.Ad.map((UU => [UU, 8e3]))),
        ...Object.fromEntries(BU.Yd.map((UU => [UU, 2e3]))),
        "Voltite Cell": 12e4
      },
      io = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      fo = {
        "Uranium Deposit": 4e3
      };

    function Uy(UU) {
      var oU;
      return null !== (oU = Object.keys(io).find((oU => io[oU] === UU))) && void 0 !== oU ? oU : null
    }

    function oy(UU) {
      return wo.includes(UU)
    }

    function yy(UU) {
      return !0 !== UU.nuclear || kU()
    }
    var qy = yU(390);
    var Ry = yU(11189),
      Dy = yU(11132),
      Vy = yU(11191),
      ky = yU(11187);
    const My = "Reactor Controller",
      Zy = "Reactor Port",
      ny = "Battery Cell",
      Ty = ["fuel", "water", "waste"],
      hy = {
        fuel: Zy,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Py = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      py = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      my = "Reactor Frame",
      Cy = "Reactor Glass",
      wy = {
        edge: [my],
        cap: [Cy, Zy],
        wall: [Cy, Zy],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [My]
      },
      Ky = {
        edge: [ny],
        cap: [ny],
        wall: [ny],
        inside: [ny],
        ctrl: [ny]
      },
      Fy = ["edge", "cap", "wall", "inside"],
      ey = ["Reactor Slag"];

    function ly(UU) {
      return ey.includes(sy(UU))
    }

    function sy(UU) {
      const oU = UU.indexOf("|");
      return oU < 0 ? UU : UU.slice(0, oU)
    }

    function ry(UU) {
      return sy(UU) === My ? "reactor" : null
    }

    function ay(UU) {
      return sy(UU) !== Zy ? null : UU.endsWith("|Water") ? "water" : UU.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Oy(UU) {
      const oU = ay(UU);
      return null === oU ? null : Yy(hy[Ty[(Ty.indexOf(oU) + 1) % Ty.length]], function(UU) {
        return UU.includes(Jy)
      }(UU))
    }
    const Jy = "|meta|rot1|Formed",
      Gy = new Set([my, Cy, Zy]);

    function Yy(UU, oU) {
      var yU;
      const qU = sy(UU);
      if (!Gy.has(qU)) return UU;
      if (qU !== Zy) return oU ? qU + Jy : qU;
      const RU = null !== (yU = ay(UU)) && void 0 !== yU ? yU : "fuel";
      return oU ? "fuel" === RU ? qU + Jy : `${qU}${Jy}|${"water"===RU?"Water":"Waste"}` : hy[RU]
    }

    function Qy(UU, oU) {
      const yU = Ey(UU, oU);
      if ("Air" === yU) return !1;
      const qU = "reactor" === UU ? wy : Ky;
      return Fy.some((UU => qU[UU].includes(yU))) || "reactor" === UU && ey.includes(yU)
    }

    function Ay(UU) {
      return py[UU]
    }

    function Hy(UU) {
      var oU;
      return null !== (oU = Py[UU]) && void 0 !== oU ? oU : Py[1]
    }

    function by(UU) {
      const [oU, , yU] = Hy(UU);
      return [yU, 0, -oU]
    }

    function xy(UU, oU, yU, qU, RU, DU) {
      return {
        ctrl: [UU[0], UU[1], UU[2]],
        rot: Py[oU] ? oU : 1,
        w: yU,
        h: qU,
        d: RU,
        cu: DU[0],
        cv: DU[1]
      }
    }

    function Ny(UU, oU) {
      return "reactor" === UU ? [Math.floor((oU - 1) / 2), 0] : [0, 0]
    }

    function zy(UU, oU, yU, qU, RU) {
      let DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.rot;
      if (yU === UU.w && qU === UU.h && RU === UU.d && DU === UU.rot) return UU;
      const [VU] = Ny(oU, UU.w);
      if (UU.cu === VU && UU.cv <= 1) return xy(UU.ctrl, DU, yU, qU, RU, Ny(oU, yU));
      const kU = (UU, oU) => Math.max(1, Math.min(oU, UU));
      return xy(UU.ctrl, DU, yU, qU, RU, [kU(UU.cu, yU - 2), 0 === UU.cv ? 0 : kU(UU.cv, qU - 2)])
    }
    const vy = 11,
      ty = 2 * vy + 1;
    new Uint8Array(ty * ty * ty);

    function gy(UU) {
      return UU.w * UU.h * UU.d
    }

    function Ly(UU) {
      const oU = by(UU.rot);
      return [UU.ctrl[0] - oU[0] * UU.cu, UU.ctrl[1] - UU.cv, UU.ctrl[2] - oU[2] * UU.cu]
    }

    function Iy(UU) {
      return UU.cv * UU.d * UU.w + UU.cu
    }

    function By(UU, oU) {
      const yU = oU % UU.w,
        qU = Math.floor(oU / UU.w) % UU.d;
      return [yU, Math.floor(oU / (UU.w * UU.d)), qU]
    }

    function jy(UU, oU) {
      const [yU, qU, RU] = By(UU, oU), DU = Ly(UU), VU = Hy(UU.rot), kU = by(UU.rot);
      return [DU[0] + kU[0] * yU - VU[0] * RU, DU[1] + qU, DU[2] + kU[2] * yU - VU[2] * RU]
    }

    function Sy(UU, oU) {
      const yU = Ly(UU),
        qU = Hy(UU.rot),
        RU = by(UU.rot),
        DU = oU[0] - yU[0],
        VU = oU[2] - yU[2],
        kU = DU * RU[0] + VU * RU[2],
        MU = -(DU * qU[0] + VU * qU[2]),
        ZU = oU[1] - yU[1];
      return kU < 0 || kU >= UU.w || ZU < 0 || ZU >= UU.h || MU < 0 || MU >= UU.d ? -1 : (ZU * UU.d + MU) * UU.w + kU
    }

    function dy(UU, oU) {
      if (oU === Iy(UU)) return "ctrl";
      const [yU, qU, RU] = By(UU, oU), DU = 0 === qU || qU === UU.h - 1, VU = Number(0 === yU || yU === UU.w - 1) + Number(DU) + Number(0 === RU || RU === UU.d - 1);
      return VU >= 2 ? "edge" : 1 === VU ? DU ? "cap" : "wall" : "inside"
    }

    function uy(UU, oU) {
      const [yU, qU, RU] = By(UU, oU);
      return 0 === yU || yU === UU.w - 1 || 0 === qU || qU === UU.h - 1 || 0 === RU || RU === UU.d - 1 ? -1 : ((qU - 1) * (UU.d - 2) + (RU - 1)) * (UU.w - 2) + (yU - 1)
    }

    function Xy(UU, oU) {
      const yU = UU.w - 2,
        qU = UU.d - 2,
        RU = oU % yU + 1,
        DU = Math.floor(oU / yU) % qU + 1;
      return ((Math.floor(oU / (yU * qU)) + 1) * UU.d + DU) * UU.w + RU
    }

    function Ey(UU, oU) {
      const yU = sy(oU);
      return "reactor" === UU && yU === My ? my : yU
    }

    function Wy(UU, oU, yU) {
      const qU = "ctrl" === oU ? sy(yU) : Ey(UU, yU);
      return ("reactor" === UU ? wy : Ky)[oU].includes(qU) ? "ok" : "Air" === qU ? "missing" : Qy(UU, yU) ? "wrong" : "blocked"
    }

    function cy(UU, oU) {
      return "battery" === UU ? ny : "inside" === oU ? null : function(UU, oU) {
        if ("inside" === oU || "ctrl" === oU || "battery" === UU) return null;
        return "edge" === oU ? my : Cy
      }(UU, oU)
    }
    const iy = {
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
      fy = "Collider",
      Uq = "Laser",
      oq = "Star Alloy",
      yq = "Glow Dust",
      qq = [fy, "_Collider Focus"];

    function Rq(UU) {
      return qq.indexOf(sy(UU))
    }

    function Dq(UU) {
      return sy(UU) === Uq
    }

    function Vq(UU) {
      return [
        [UU[0], UU[1], UU[2]],
        [UU[0], UU[1] + 1, UU[2]]
      ]
    }
    const kq = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Mq(UU, oU, yU) {
      const qU = kq[oU];
      return [UU[0] + qU[0] * yU, UU[1], UU[2] + qU[2] * yU]
    }

    function Zq(UU, oU) {
      if (oU[1] !== UU[1]) return null;
      const yU = oU[0] - UU[0],
        qU = oU[2] - UU[2];
      if (0 !== yU === (0 !== qU)) return null;
      const RU = Math.abs(yU + qU);
      if (RU > iy.LASER_D) return null;
      return {
        dir: qU < 0 ? 0 : yU > 0 ? 1 : qU > 0 ? 2 : 3,
        SV: RU
      }
    }

    function nq(UU, oU, yU) {
      const qU = oU => Math.abs(UU[0] - oU[0]) <= 1 && Math.abs(UU[1] - oU[1]) <= 1;
      return qU(oU) || qU(yU)
    }

    function Tq(UU, oU) {
      return function(UU, oU, yU, qU) {
        return [0, 1, 2, 3].map((RU => {
          for (let DU = 1; DU <= iy.LASER_D; DU++) {
            const VU = Mq(UU, RU, DU);
            if (nq([VU[0], VU[2]], oU, yU) || !qU(VU)) return !1
          }
          return !0
        }))
      }(Vq(UU)[1], oU.spawnXZ, oU.coreXZ, (UU => UU[1] >= Ry.t && UU[1] < Ry.t + Ry.v && UU[0] >= oU.minXZ[0] && UU[0] <= oU.maxXZ[0] && UU[2] >= oU.minXZ[1] && UU[2] <= oU.maxXZ[1]))
    }
    const hq = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Pq(UU) {
      return Math.max(48 + 16 * UU, wU(UU).machineAllowance)
    }
    const pq = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function mq(UU) {
      const oU = UU.split("|")[0];
      return pq.includes(oU) ? "Solar Panel" : oU === Vy.d ? "Fluid Pipe" : Rq(oU) >= 0 ? "Collider" : (yU = oU, hq.includes(yU) ? oU : null);
      var yU
    }
    const Cq = "buildAFactory2Game:solarPanelDescription";
    const wq = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Kq(UU, oU) {
      var yU;
      return null !== (yU = wq.find((yU => {
        var qU;
        return (null !== (qU = UU.level(yU)) && void 0 !== qU ? qU : 0) >= oU
      }))) && void 0 !== yU ? yU : null
    }
    const Fq = "buildAFactory2Game:";
    let eq = null;
    const lq = {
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
      sq = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      rq = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      aq = {
        "Loot Chest": `${Fq}lookRuinChestName`
      };

    function Oq(UU, oU) {
      var yU, qU, RU;
      let DU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oU;
      if ("Solar Panel" === mq(oU)) return {
        name: (0, BU.Xe)(UU.displayName("Solar Panel")),
        detail: Cq,
        detailItem: null
      };
      const VU = oU.endsWith(" Ore"),
        MU = (eq ??= new Set([...Object.keys((0, Dy.l)()), ...Object.keys((0, Vy.r)())].map((UU => UU.split("|")[0]))), eq).has(oU),
        ZU = VU || MU ? null : function(UU) {
          var oU;
          return UU.endsWith(" Log") && !UU.startsWith("Barkless ") ? "lookLog" : UU.endsWith(" Sapling") ? "lookSapling" : UU.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (oU = lq[UU]) && void 0 !== oU ? oU : null
        }(oU);
      if (!UU.isBlock(oU) || !VU && !MU && null === ZU) return null;
      const nU = null !== (yU = aq[oU]) && void 0 !== yU ? yU : (0, BU.yc)(oU, null !== (qU = UU.displayName(DU)) && void 0 !== qU ? qU : UU.displayName(oU));
      if (null !== ZU) return {
        name: nU,
        detail: `${Fq}${ZU}`,
        detailItem: null
      };
      const TU = null !== (RU = sq[oU]) && void 0 !== RU ? RU : kU() ? rq[oU] : void 0;
      if (MU && void 0 !== TU) return {
        name: nU,
        detail: `${Fq}${TU}`,
        detailItem: null
      };
      const hU = io[oU];
      if (void 0 !== hU) return {
        name: nU,
        detail: `${Fq}lookDeposit`,
        detailItem: (0, BU.yc)(hU, UU.displayName(hU))
      };
      const PU = UU.harvestLevel(oU);
      if (VU && "rock" === UU.harvestType(oU) && 0 !== PU) {
        const oU = Kq(UU, null !== PU && void 0 !== PU ? PU : 0);
        if (oU === wq[0]) return {
          name: nU,
          detail: `${Fq}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== oU) return {
          name: nU,
          detail: `${Fq}lookPickaxe`,
          detailItem: (0, BU.yc)(oU, UU.displayName(oU))
        }
      }
      return {
        name: nU,
        detail: (0, BU.Xe)(UU.description(oU)),
        detailItem: null
      }
    }

    function Jq(UU) {
      return UU < Ry.t - 24
    }
    const Gq = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Yq = "Wrench",
      Qq = "Nova Wrench";

    function Aq(UU) {
      return UU === Yq || UU === Qq
    }
    const Hq = [...Ry.J, "Belt Lift", "Belt Drop"];
    const bq = ["Belt Lift", "Belt Drop"],
      xq = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Nq(UU) {
      return UU.split("|")[0]
    }

    function zq(UU) {
      const oU = /\|rot(\d)/.exec(UU);
      return oU ? Number(oU[1]) : 1
    }

    function vq(UU) {
      return UU % 4 + 1
    }

    function tq(UU, oU) {
      let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === oU && "" === yU ? UU : `${UU}|meta|rot${oU}${yU}`
    }

    function gq(UU) {
      return Nq(UU) === Ry.A ? (0, Ry.U)(UU) ? "gateRight" : "gateLeft" : (0, Ry._)(UU)
    }

    function Lq(UU) {
      const oU = Nq(UU),
        yU = zq(UU);
      if (Ry.J.includes(oU)) return (0, Ry.N)(oU, vq(yU), null);
      if (oU === Ry.m) return (0, Ry.db)(vq(yU), (0, Ry.Y)(UU));
      if (oU === Ry.D) {
        const qU = xq[(0, Ry._)(UU)];
        return null === qU ? tq(oU, vq(yU)) : tq(oU, yU, Ry.G[qU])
      }
      return oU === Ry.A ? (0, Ry.U)(UU) ? tq(oU, vq(yU)) : tq(oU, yU, Ry.p) : ky.c.includes(oU) && !bq.includes(oU) || oy(oU) ? tq(oU, vq(yU)) : null
    }

    function Iq(UU) {
      return ky.c.includes(UU) || oy(UU) || null !== mq(UU)
    }

    function Bq(UU) {
      return "Solar Panel" === mq(UU)
    }
    const jq = "buildAFactory2Game:",
      Sq = {
        leftFront: `${jq}lookSplitDetail_leftFront`,
        frontRight: `${jq}lookSplitDetail_frontRight`,
        gateRight: `${jq}lookGateDetail_gateRight`
      };

    function dq(UU, oU) {
      var yU;
      let qU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const RU = gq(UU),
        DU = null === RU ? null : `${jq}${RU.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${RU}`,
        VU = null === RU ? null : null !== (yU = Sq[RU]) && void 0 !== yU ? yU : null;
      if (Aq(oU) && qU) {
        const yU = Nq(UU);
        return oU === Qq && kU() && function(UU) {
          return Hq.includes(Nq(UU))
        }(UU) ? {
          mode: DU,
          detail: VU,
          next: `${jq}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: DU,
          detail: VU,
          next: Iq(yU) && !Bq(yU) ? `${jq}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const MU = Aq(oU) ? Lq(UU) : null;
      if (null === MU) return {
        mode: DU,
        detail: VU,
        next: null,
        nextState: null
      };
      const ZU = gq(MU);
      return null === ZU || zq(MU) !== zq(UU) ? {
        mode: DU,
        detail: VU,
        next: `${jq}lookWrenchTurn`,
        nextState: null
      } : {
        mode: DU,
        detail: VU,
        next: `${jq}lookWrenchNext`,
        nextState: `${jq}lookWrenchState_${ZU}`
      }
    }
    const uq = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Xq = "Arc Caster",
      Eq = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Wq = (Object.values(Eq), "Jet Chestplate"),
      cq = "Nova Jet Chestplate",
      iq = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      fq = Object.values(iq);

    function UR(UU, oU, yU) {
      return Math.min(function(UU) {
        return kU() && TU(UU) >= 5 ? 20 : 10
      }(yU), Math.floor(function(UU, oU) {
        return Math.max(0, UU) + (kU() ? Math.max(0, oU) : 0)
      }(UU, oU) / 5))
    }

    function oR(UU, oU, yU) {
      const qU = UR(oU, yU, UU),
        RU = TU(UU),
        DU = (RU >= 3 ? 55 : RU >= 1 ? 50 : UU >= 8 ? 45 : 30) + qU,
        VU = Math.max(100 + qU, 2 * DU);
      return {
        arcDamage: DU,
        arcPierce: UU >= 7 ? 2 : 1,
        arcChain: UU >= 10,
        barrierMax: (RU >= 4 ? 100 : RU >= 2 ? 90 : UU >= 9 ? 80 : UU >= 6 ? 60 : 40) + 5 * qU,
        barrierRegenPerS: RU >= 5 ? 20 : UU >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * qU,
        novaShieldRegenPerS: 32,
        bladeDamage: VU,
        bladePunch: Math.round(.5 * VU),
        forgeRank: qU
      }
    }
    const yR = {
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
    var qR = yU(39691),
      RR = yU(3799),
      DR = yU(3796),
      VR = yU(21),
      kR = yU(1980),
      MR = yU(1350),
      ZR = yU.n(MR);

    function nR(UU) {
      return !0 === UU.field
    }
    const TR = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function hR(UU) {
      return TR.has(UU) ? `buildAFactory2Game:itemPlural_${(0,BU.Pe)(UU)}` : null
    }
    var PR = yU(1440),
      pR = yU(1721),
      mR = yU(2325),
      CR = yU(2306),
      wR = yU(1747),
      KR = yU(39684),
      FR = yU(28),
      eR = yU(39682),
      lR = yU(41408);
    const sR = "baf2QuestView",
      rR = "baf2PlayerY",
      aR = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class OR {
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
      set(UU, oU) {
        var yU, qU, RU, DU, VU, kU, MU, ZU;
        const nU = JSON.stringify(UU.baf2QuestName) === JSON.stringify(this.view.name),
          TU = new Set(this.view.rows.filter((UU => UU.done)).map((UU => UU.id))),
          hU = new Set(this.view.rows.filter((UU => UU.justFinished)).map((UU => UU.id))),
          PU = UU.baf2QuestSide,
          pU = null !== PU && !0 === UU.baf2QuestSideFocus;
        let mU = !1,
          CU = 0;
        const wU = UU.baf2QuestSteps.map((UU => {
            const oU = xR(UU, aR.has(UU[0]) ? UU[0] : "" + CU++),
              yU = nU && oU.done && !TU.has(oU.id);
            return oU.justFinished = yU || nU && oU.done && hU.has(oU.id), mU ||= yU, oU
          })),
          KU = bR(wU);
        KU >= 0 && !pU && (wU[KU].current = !0);
        const FU = !nU && null !== UU.baf2QuestName,
          eU = JSON.stringify(PU && [PU[0], PU[1]]),
          lU = eU === JSON.stringify(null !== (yU = null === (qU = this.view.side) || void 0 === qU ? void 0 : qU.name) && void 0 !== yU ? yU : null),
          sU = null !== PU && !this.sidesSeen.has(eU);
        sU && this.sidesSeen.add(eU), this.serverTutorial = null !== (RU = UU.baf2QuestTutorial) && void 0 !== RU ? RU : "on", (null !== (DU = UU.baf2QuestTutorialSeq) && void 0 !== DU ? DU : 0) >= this.pickSeq && this.endPick();
        const rU = !nU || !lU || UU.baf2QuestTier !== this.view.tier;
        this.view = {
          name: UU.baf2QuestName,
          rows: wU,
          reward: UU.baf2QuestReward,
          goal: UU.baf2QuestGoal,
          pulse: this.view.pulse + (mU || FU ? 1 : 0),
          itemNames: oU,
          side: PU && {
            name: [PU[0], PU[1]],
            row: {
              ...xR(PU[2], "side"),
              current: pU
            },
            goal: null !== (VU = PU[3]) && void 0 !== VU ? VU : null
          },
          sideCameUpAt: sU ? Date.now() : this.view.sideCameUpAt,
          tier: UU.baf2QuestTier,
          core: UU.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (kU = UU.baf2QuestAlso) && void 0 !== kU ? kU : [],
          depth: null !== (MU = UU.baf2QuestDepth) && void 0 !== MU ? MU : null,
          tutorial: null !== (ZU = this.pickedTutorial) && void 0 !== ZU ? ZU : this.serverTutorial,
          tutorialKnown: !0
        }, this.MT(), mU && this.scheduleClear(), rU && this.requestBook()
      }
      setTutorial(UU) {
        return this.endPick(), this.pickedTutorial = UU, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.MT()
        }), lR.b), this.view = {
          ...this.view,
          tutorial: UU
        }, this.MT(), this.pickSeq
      }
      onPlayerY(UU) {
        const oU = Math.floor(UU);
        oU !== this.playerY && (this.playerY = oU, this.view.depth && FR.m.MT(rR, oU))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(UU) {
        this.view = {
          ...this.view,
          chapters: UU.baf2BookChapters
        }, this.MT()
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
          }, this.MT()
        }), 2400)
      }
      MT() {
        FR.m.MT(sR, this.view, !0)
      }
    }

    function JR(UU, oU) {
      return UU.sideCameUpAt > 0 && oU - UU.sideCameUpAt < 2400
    }

    function GR(UU) {
      return (null === UU.name || YR(UU)) && null === UU.side && null !== UU.chapters
    }

    function YR(UU) {
      var oU;
      return "quest_forgeOngoing" === (null === (oU = UU.name) || void 0 === oU ? void 0 : oU[0])
    }

    function QR(UU) {
      return UU.filter((UU => !aR.has(UU.key)))
    }

    function AR(UU) {
      return UU.key.startsWith("stepCraft")
    }

    function HR(UU, oU) {
      const yU = new Set,
        qU = UU.side ? [...UU.rows, UU.side.row] : UU.rows;
      for (const DU of qU)
        if (!DU.done) {
          !DU.item || oU && !AR(DU) || yU.add(DU.item);
          for (const [UU, oU, qU] of null !== (RU = DU.chips) && void 0 !== RU ? RU : []) {
            var RU;
            oU < qU && yU.add(UU)
          }
        } return yU
    }

    function bR(UU) {
      const oU = UU.findIndex((UU => !UU.done && !UU.away));
      return oU >= 0 ? oU : UU.findIndex((UU => !UU.done))
    }

    function xR(UU, oU) {
      let [yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU] = UU;
      return {
        id: oU,
        key: yU,
        params: qU,
        item: RU,
        amount: DU,
        total: VU,
        done: kU,
        chips: null !== MU && void 0 !== MU ? MU : null,
        current: !1,
        away: !0 === ZU,
        madeFor: null !== nU && void 0 !== nU ? nU : [],
        also: null !== TU && void 0 !== TU ? TU : [],
        justFinished: !1
      }
    }
    const NR = "baf2QuestItems",
      zR = new Set;
    let vR = new Set,
      tR = null;

    function gR(UU) {
      const oU = QU(UU.tutorial),
        yU = oU ? HR(UU, !0) : zR;
      "inventory" === VR.e.get("openInGameMenuName") ? (tR = null, (0, eR.x)(yU)) : tR = yU;
      const qU = oU ? HR(UU, !1) : zR;
      (0, KR.d)(qU, vR) || (vR = qU, FR.m.MT(NR, vR))
    }

    function LR() {
      return (0, wR.d)(NR, (() => vR))
    }
    var IR = yU(41417);
    const BR = [{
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

    function jR(UU, oU) {
      return [`Deposit Seed (${UU})`, {
        item: io[`${UU} Deposit`],
        amount: oU
      }]
    }
    const SR = Object.fromEntries([jR("Coal", 8), jR("Iron", 8), jR("Copper", 8), jR("Gold", 6), jR("Voltite", 4), jR("Uranium", 4)]),
      dR = "Relay Coil",
      uR = new Map;

    function XR(UU) {
      let oU = uR.get(UU);
      if (!oU) {
        const yU = Math.max(1, UU);
        oU = BR.filter((UU => {
          var oU;
          return yU >= UU.fromTier && yU <= (null !== (oU = UU.untilTier) && void 0 !== oU ? oU : 1 / 0)
        })).map((UU => UU.later && yU >= UU.later.tier ? {
          ...UU,
          weight: UU.later.weight
        } : UU)), uR.set(UU, oU)
      }
      return oU
    }

    function ER(UU) {
      return XR(UU).some((UU => {
        let {
          item: oU
        } = UU;
        return oU === dR
      }))
    }

    function WR(UU) {
      return UU.startsWith("Deposit Seed (")
    }

    function cR(UU, oU) {
      const yU = XR(UU);
      return oU ? yU.filter((UU => oU(UU.item))) : yU
    }

    function iR(UU) {
      return UU.reduce(((UU, oU) => UU + oU.weight), 0)
    }

    function fR(UU, oU) {
      const yU = cR(UU, oU),
        qU = iR(yU);
      return yU.map((UU => ({
        find: UU,
        chance: UU.weight / qU
      })))
    }
    const UD = 6e4,
      oD = new Intl.NumberFormat("en-US");

    function yD(UU, oU) {
      const yU = UU >= 10 ? Math.round(UU) : Math.round(10 * UU) / 10;
      return 0 === yU ? "0" : `${oU}${oD.format(yU)}`
    }

    function qD(UU) {
      return UU < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? oD.format(UU) : UU < 1e6 ? `${UU<1e5?Math.floor(UU/100)/10:Math.floor(UU/1e3)}k` : Math.floor(UU / 1e5) / 10 + "M"
    }

    function RD(UU) {
      return UU < 0 ? "\u2212" + -UU : String(UU)
    }

    function DD(UU, oU) {
      const yU = Math.max(1, Math.round(oU));
      if (yU < 60) return UU("buildAFactory2Game:durationSeconds", {
        seconds: String(yU)
      });
      const qU = Math.round(yU / 60);
      if (qU < 60) return UU("buildAFactory2Game:durationMinutes", {
        minutes: String(qU)
      });
      const RU = String(Math.floor(qU / 60));
      return qU % 60 === 0 ? UU("buildAFactory2Game:durationWholeHours", {
        hours: RU
      }) : UU("buildAFactory2Game:durationHours", {
        hours: RU,
        minutes: String(qU % 60)
      })
    }
    var VD = yU(41421),
      kD = yU(1548);

    function MD(UU, oU) {
      return null !== UU && UU > oU + 1
    }

    function ZD(UU) {
      const oU = 100 * UU;
      return String(oU <= 0 || oU >= 1 ? Math.round(oU) : Math.max(.1, Math.round(10 * oU) / 10))
    }

    function nD(UU) {
      let {
        item: oU,
        amount: yU
      } = UU;
      return (0, kD.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, kD.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, kD.jsx)(mR.d, {
            itemName: oU,
            amount: 0
          })
        }), yU > 1 && (0, kD.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", yU]
        })]
      })
    }

    function TD(UU) {
      let {
        label: oU,
        names: yU
      } = UU;
      const [RU, DU] = (0, qU.useState)(!1), VU = yU.join(" / ");
      return (0, kD.jsxs)(kD.Fragment, {
        children: [(0, kD.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: VU,
          "aria-expanded": RU,
          onClick: () => {
            DU(!RU)
          },
          children: oU
        }), RU && (0, kD.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: VU
        })]
      })
    }

    function hD(UU) {
      let {
        tier: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)(), {
        key: qU,
        params: RU
      } = PU(oU, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), DU = yU(`buildAFactory2Game:${qU}`, RU);
      return (0, kD.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, kD.jsx)(pR.c, {
          name: "lock"
        }), DU]
      })
    }
    const PD = (0, qU.createContext)(null);

    function pD() {
      const {
        t: UU
      } = (0, PR.J)(), oU = (0, qU.useContext)(PD);
      return (0, qU.useEffect)((() => null === oU || void 0 === oU ? void 0 : oU()), [oU]), (0, kD.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: UU("buildAFactory2Game:recipeForQuest"),
        "aria-label": UU("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function mD(UU) {
      let {
        title: oU,
        count: yU,
        children: RU,
        startOpen: DU = !0
      } = UU;
      const {
        t: VU
      } = (0, PR.J)(), [kU, MU] = (0, qU.useState)((() => DU && !(0, VD.b)())), [ZU, nU] = (0, qU.useState)(0), TU = (0, qU.useCallback)((() => (nU((UU => UU + 1)), () => {
        nU((UU => UU - 1))
      })), []);
      return (0, kD.jsxs)("div", {
        className: ZR()("Baf2Recipes", {
          Open: kU
        }),
        children: [(0, kD.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            MU(!kU)
          },
          "aria-expanded": kU,
          children: [VU("buildAFactory2Game:recipesToggle", {
            title: oU,
            count: String(yU)
          }), (0, kD.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: kU ? "\u25be" : "\u25b8"
          })]
        }), kU && (0, kD.jsxs)(PD.Provider, {
          value: TU,
          children: [(0, kD.jsx)("ul", {
            className: "Baf2RecipeList",
            children: RU
          }), ZU > 0 && (0, kD.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, kD.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), VU("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const CD = "buildAFactory2Game:",
      wD = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const KD = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      FD = {
        "Uranium Grit": DU,
        "Raw Uranium": DU
      };

    function eD(UU) {
      var oU;
      return null !== (oU = FD[UU]) && void 0 !== oU ? oU : Math.max(qo(UU), KD[UU] ? qo(KD[UU]) : 1, function(UU) {
        const oU = RU.findIndex((oU => oU.cost.some((oU => oU.item === UU))));
        return oU > DU ? oU : 1
      }(UU))
    }

    function lD(UU, oU) {
      return sD(oU) ? eD(oU) : function(UU) {
        if (wD.has(UU)) return 1;
        const oU = RU.findIndex((oU => oU.newDeposits.some((oU => {
          let {
            block: yU
          } = oU;
          return yU === UU
        }))));
        return oU < 0 ? 1 : oU + 1
      }(UU)
    }

    function sD(UU) {
      return UU in FD || TU(eD(UU)) > 0
    }

    function rD(UU, oU) {
      return Io(UU, {
        coupled: !1,
        taught: null,
        atomic: kU() && oU >= 11
      }).recipes
    }

    function aD(UU, oU) {
      const yU = hU(UU, oU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TU(UU) > 0);
      return "open" === yU || "locked" === yU
    }

    function OD(UU, oU) {
      return UU.map(((UU, yU) => ({
        value: UU,
        idx: yU,
        tier: oU(UU)
      }))).sort(((UU, oU) => UU.tier - oU.tier || UU.idx - oU.idx)).map((UU => {
        let {
          value: oU
        } = UU;
        return oU
      }))
    }

    function JD(UU, oU, yU) {
      const qU = hU(UU, oU);
      if ("hidden" === qU || "open" === qU) return null;
      if ("teaser" === qU) return {
        tag: {
          translationKey: `${CD}${yU?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${CD}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const RU = PU(UU, {
          tier: yU ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        DU = PU(UU, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${CD}${RU.key}`,
          params: RU.params
        },
        reason: {
          translationKey: `${CD}${DU.key}`,
          params: DU.params
        }
      }
    }

    function GD(UU) {
      return !WR(UU)
    }

    function YD(UU) {
      let {
        seconds: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)();
      return (0, kD.jsx)(mD, {
        title: yU("buildAFactory2Game:recipesCuts", {
          seconds: oU
        }),
        count: 1,
        children: (0, kD.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, kD.jsx)(nD, {
            item: "Maple Sapling",
            amount: 1
          }), (0, kD.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, kD.jsx)(nD, {
            item: "Maple Log",
            amount: 1
          }), (0, kD.jsx)("span", {
            className: "Baf2RecipeName",
            children: yU("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function QD(UU) {
      let {
        fertilised: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)();
      return (0, kD.jsxs)(mD, {
        title: yU("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, kD.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, kD.jsx)(nD, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, kD.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, kD.jsx)(nD, {
            item: "Wheat",
            amount: 1
          }), (0, kD.jsx)(nD, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, kD.jsx)("span", {
            className: "Baf2RecipeName",
            children: yU("buildAFactory2Game:recipeField")
          })]
        }), (0, kD.jsxs)("li", {
          className: ZR()("Baf2Recipe", {
            InUse: oU
          }),
          children: [(0, kD.jsx)(nD, {
            item: "Fertiliser",
            amount: 1
          }), (0, kD.jsx)("span", {
            className: "Baf2RecipeName",
            children: yU("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function AD(UU) {
      let {
        tier: oU,
        seconds: yU
      } = UU;
      const {
        t: qU
      } = (0, PR.J)(), RU = function(UU) {
        return UU >= 5 ? Po : ho
      }(oU);
      return (0, kD.jsx)(mD, {
        title: qU("buildAFactory2Game:recipesBringsUp", {
          seconds: yU
        }),
        count: RU.length,
        children: RU.map((UU => {
          let {
            item: oU,
            chance: yU
          } = UU;
          return (0, kD.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, kD.jsx)(nD, {
              item: oU,
              amount: 1
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IR.f)(qU, oU)
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: qU("buildAFactory2Game:recipeChance", {
                percent: ZD(yU)
              })
            })]
          }, oU)
        }))
      })
    }

    function HD(UU) {
      let {
        tier: oU,
        seconds: yU,
        noSeeds: qU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)(), DU = LR(), VU = fR(oU, qU ? GD : void 0), kU = qU && fR(oU).length > VU.length, MU = ER(oU);
      return (0, kD.jsxs)(mD, {
        title: RU("buildAFactory2Game:recipesRecycles", {
          seconds: yU
        }),
        count: VU.length,
        children: [VU.map((UU => {
          let {
            find: oU,
            chance: yU
          } = UU;
          return (0, kD.jsxs)("li", {
            className: "Baf2Recipe",
            children: [DU.has(oU.item) && (0, kD.jsx)(pD, {}), (0, kD.jsx)(nD, {
              item: oU.item,
              amount: oU.amount
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IR.f)(RU, oU.item)
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: RU("buildAFactory2Game:recipeChance", {
                percent: ZD(yU)
              })
            })]
          }, oU.item)
        })), kU && (0, kD.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, kD.jsx)("span", {
            className: "Baf2RecipeName",
            children: RU("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), MU && (0, kD.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, kD.jsx)("span", {
            className: "Baf2RecipeName",
            children: RU("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function bD(UU) {
      let {
        tier: oU,
        seconds: yU
      } = UU;
      const {
        t: qU
      } = (0, PR.J)(), RU = Object.entries(SR).filter((UU => {
        let [, {
          item: yU
        }] = UU;
        return aD(eD(yU), oU, sD(yU))
      }));
      return (0, kD.jsx)(mD, {
        title: qU("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: yU
        }),
        count: RU.length,
        children: RU.map((UU => {
          let [oU, {
            item: yU,
            amount: RU
          }] = UU;
          return (0, kD.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, kD.jsx)(nD, {
              item: oU,
              amount: 1
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, kD.jsx)(nD, {
              item: yU,
              amount: RU
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IR.f)(qU, yU)
            })]
          }, oU)
        }))
      })
    }

    function xD(UU) {
      let {
        tier: oU,
        seconds: yU
      } = UU;
      const {
        t: qU
      } = (0, PR.J)(), RU = LR(), DU = OD(Object.entries(io).filter((UU => {
        let [yU, qU] = UU;
        return aD(lD(yU, qU), oU, sD(qU))
      })), (UU => {
        let [oU, yU] = UU;
        return lD(oU, yU)
      }));
      return (0, kD.jsx)(mD, {
        title: qU("buildAFactory2Game:recipesDigs", {
          seconds: yU
        }),
        count: DU.length,
        children: DU.map((UU => {
          let [yU, DU] = UU;
          const VU = lD(yU, DU),
            kU = VU > oU ? VU : null,
            MU = fo[yU],
            ZU = null === kU && RU.has(DU);
          return (0, kD.jsxs)("li", {
            className: ZR()("Baf2Recipe", {
              Locked: null !== kU,
              Far: MD(kU, oU)
            }),
            children: [ZU && (0, kD.jsx)(pD, {}), (0, kD.jsx)(nD, {
              item: yU,
              amount: 1
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, kD.jsx)(nD, {
              item: DU,
              amount: 1
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IR.f)(qU, DU)
            }), void 0 !== MU && (0, kD.jsx)("span", {
              className: "Baf2RecipeMore",
              children: qU("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / MU)
              })
            }), null !== kU && (0, kD.jsx)(hD, {
              tier: kU
            })]
          }, yU)
        }))
      })
    }

    function ND(UU) {
      var oU;
      let {
        def: yU,
        seconds: qU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)();
      return (0, kD.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, kD.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (oU = yU.fuels) && void 0 !== oU ? oU : []).map((UU => (0, kD.jsx)(nD, {
            item: UU,
            amount: 1
          }, UU))), (0, kD.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, kD.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, kD.jsx)(pR.c, {
              name: "bolt"
            }), RU("buildAFactory2Game:recipePower", {
              power: Ro(yU.powerMade),
              seconds: qU
            })]
          })]
        })
      })
    }

    function zD(UU) {
      let {
        def: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)();
      return (0, kD.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, kD.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, kD.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, kD.jsx)(pR.c, {
              name: "bolt"
            }), yU("buildAFactory2Game:recipeMixer", {
              cryo: yD((0, Do.F)(oU, oU.cryoMade), "")
            })]
          })
        })
      })
    }

    function vD(UU) {
      let {
        def: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)();
      return (0, kD.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, kD.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, kD.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, kD.jsx)(pR.c, {
              name: "bolt"
            }), yU("buildAFactory2Game:recipeCondenser", {
              power: yD((0, Do.F)(oU, oU.powerPerOp), ""),
              water: yD((0, Do.F)(oU, oU.fluidMade), "")
            })]
          })
        })
      })
    }

    function tD(UU) {
      let {
        kind: oU,
        def: yU,
        input: qU,
        tier: RU,
        noSeeds: DU = !1
      } = UU;
      const VU = String(yU.opMs / 1e3);
      return Xo(yU) ? (0, kD.jsx)(YD, {
        seconds: VU
      }) : yU.field ? (0, kD.jsx)(QD, {
        fertilised: null !== qU
      }) : yU.table ? (0, kD.jsx)(AD, {
        tier: RU,
        seconds: VU
      }) : yU.recycles ? (0, kD.jsxs)(kD.Fragment, {
        children: [(0, kD.jsx)(HD, {
          tier: RU,
          seconds: VU,
          noSeeds: DU
        }), (0, kD.jsx)(bD, {
          tier: RU,
          seconds: VU
        })]
      }) : uo(yU) ? (0, kD.jsx)(xD, {
        tier: RU,
        seconds: VU
      }) : void 0 !== yU.fluidMade ? (0, kD.jsx)(vD, {
        def: yU
      }) : void 0 !== yU.cryoMade ? (0, kD.jsx)(zD, {
        def: yU
      }) : void 0 !== yU.powerMade ? (0, kD.jsx)(ND, {
        def: yU,
        seconds: VU
      }) : (0, kD.jsx)(gD, {
        kind: oU,
        input: qU,
        tier: RU,
        seconds: VU
      })
    }

    function gD(UU) {
      let {
        kind: oU,
        input: yU,
        tier: qU,
        seconds: RU
      } = UU;
      const {
        t: DU
      } = (0, PR.J)(), VU = LR(), kU = OD(function(UU) {
        const oU = new Map;
        for (const RU of UU) {
          var yU, qU;
          const UU = [RU.output, RU.outputAmount, RU.inputAmount, null === (yU = RU.bonus) || void 0 === yU ? void 0 : yU.item, null === (qU = RU.bonus) || void 0 === qU ? void 0 : qU.chance].join("|"),
            DU = oU.get(UU);
          DU ? DU.inputs.push(RU.input) : oU.set(UU, {
            inputs: [RU.input],
            inputAmount: RU.inputAmount,
            output: RU.output,
            outputAmount: RU.outputAmount,
            bonus: RU.bonus
          })
        }
        return [...oU.values()]
      }(rD(oU, qU).filter(yy)), (UU => eD(UU.output))).filter((UU => aD(eD(UU.output), qU, sD(UU.output))));
      return (0, kD.jsx)(mD, {
        title: DU("buildAFactory2Game:recipesEach", {
          seconds: RU
        }),
        count: kU.length,
        children: kU.map((UU => {
          const oU = null !== yU && UU.inputs.includes(yU),
            RU = UU.inputs.length > 3 ? [oU ? yU : UU.inputs[0]] : UU.inputs,
            kU = eD(UU.output) > qU ? eD(UU.output) : null,
            MU = null === kU && VU.has(UU.output);
          return (0, kD.jsxs)("li", {
            className: ZR()("Baf2Recipe", {
              InUse: oU,
              Locked: null !== kU,
              Far: MD(kU, qU)
            }),
            children: [MU && (0, kD.jsx)(pD, {}), RU.map(((oU, yU) => (0, kD.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [yU > 0 && (0, kD.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, kD.jsx)(nD, {
                item: oU,
                amount: UU.inputAmount
              })]
            }, oU))), RU.length < UU.inputs.length && (0, kD.jsx)(TD, {
              label: DU("buildAFactory2Game:recipeMore", {
                count: String(UU.inputs.length - RU.length)
              }),
              names: UU.inputs.filter((UU => !RU.includes(UU))).map((UU => (0, IR.f)(DU, UU)))
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, kD.jsx)(nD, {
              item: UU.output,
              amount: UU.outputAmount
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IR.f)(DU, UU.output)
            }), UU.bonus && (0, kD.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [DU("buildAFactory2Game:recipeBonus", {
                percent: ZD(UU.bonus.chance)
              }), (0, kD.jsx)(nD, {
                item: UU.bonus.item,
                amount: 1
              })]
            }), null !== kU && (0, kD.jsx)(hD, {
              tier: kU
            })]
          }, `${UU.output}|${UU.inputs[0]}`)
        }))
      })
    }

    function LD(UU) {
      let {
        taught: oU,
        tier: yU
      } = UU;
      const {
        t: qU
      } = (0, PR.J)(), RU = LR(), DU = OD(Object.values(go), (UU => UU.tier)).filter((UU => aD(UU.tier, yU)));
      return (0, kD.jsx)(mD, {
        title: qU("buildAFactory2Game:benchCanMake"),
        count: DU.length,
        startOpen: !1,
        children: DU.map((UU => {
          const DU = UU.tier > yU,
            VU = !DU && RU.has(UU.output);
          return (0, kD.jsxs)("li", {
            className: ZR()("Baf2Recipe", {
              InUse: UU.output === oU,
              Locked: DU,
              Far: MD(DU ? UU.tier : null, yU)
            }),
            children: [VU && (0, kD.jsx)(pD, {}), (0, kD.jsx)(nD, {
              item: UU.output,
              amount: UU.outputAmount
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IR.f)(qU, UU.output)
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), UU.inputs.map((UU => (0, kD.jsx)(nD, {
              item: UU.item,
              amount: UU.amount
            }, UU.item))), DU && (0, kD.jsx)(hD, {
              tier: UU.tier
            })]
          }, UU.output)
        }))
      })
    }
    var ID, BD, jD, SD, dD;
    const uD = ao.Generator,
      XD = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      ED = 1e3 * (null !== (ID = uD.powerMade) && void 0 !== ID ? ID : 0) / uD.opMs,
      WD = Math.min(...(null !== (BD = uD.fuels) && void 0 !== BD ? BD : []).map((UU => co[UU]))) / 1e3,
      cD = ao["Volt Engine"],
      iD = 1e3 * (null !== (jD = cD.powerMade) && void 0 !== jD ? jD : 0) / cD.opMs,
      fD = co[null !== (SD = null === (dD = cD.fuels) || void 0 === dD ? void 0 : dD[0]) && void 0 !== SD ? SD : ""] / 1e3;

    function UV(UU) {
      let {
        item: oU,
        label: yU,
        value: qU,
        note: RU,
        dim: DU
      } = UU;
      return (0, kD.jsxs)("li", {
        className: ZR()("Baf2PowerRow", {
          Dim: DU
        }),
        children: [(0, kD.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, kD.jsx)(mR.d, {
            itemName: oU,
            amount: 0
          })
        }), (0, kD.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, kD.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: yU
          }), RU && (0, kD.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: RU
          })]
        }), (0, kD.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: qU
        })]
      })
    }

    function oV(UU, oU, yU, qU) {
      var RU;
      const DU = void 0 === qU ? ao[UU] : function(UU, oU) {
          if (null === oU) return UU;
          let yU = Uo.get(oU);
          return yU || (yU = {
            ...UU,
            powerPerOp: fU(UU, oU),
            farmMob: oU
          }, Uo.set(oU, yU)), yU
        }(ao[UU], qU),
        VU = oU && DU.couplable ? bo(DU, yU) : DU;
      return 1e3 * (null !== (RU = VU.powerPerOp) && void 0 !== RU ? RU : 0) / VU.opMs
    }

    function yV(UU) {
      var oU, yU, qU, RU, DU, VU, kU, MU;
      let {
        message: ZU
      } = UU;
      const {
        t: nU
      } = (0, PR.J)(), TU = (UU, oU) => nU("buildAFactory2Game:powerPerSecond", {
        rate: yD(UU, oU)
      }), [hU, PU] = ZU.baf2PowerGenerators, pU = ZU.baf2PowerGeneratorFuel, mU = ZU.baf2PowerSunPanels, CU = null !== (oU = ZU.baf2PowerSunShare) && void 0 !== oU ? oU : 1, wU = ZU.baf2PowerVaults, KU = ZU.baf2PowerUsers, [FU, eU] = null !== (yU = ZU.baf2PowerEngines) && void 0 !== yU ? yU : [0, 0], lU = null !== (qU = ZU.baf2PowerEngineCells) && void 0 !== qU ? qU : 0, sU = null !== (RU = ZU.baf2PowerPads) && void 0 !== RU ? RU : 0, rU = null !== (DU = ZU.baf2PowerCharge) && void 0 !== DU ? DU : 0, [aU, OU] = null !== (VU = ZU.baf2PowerReactors) && void 0 !== VU ? VU : [0, 0], [JU, GU] = null !== (kU = ZU.baf2PowerBatteries) && void 0 !== kU ? kU : [0, 0];
      let YU = nU("buildAFactory2Game:powerEngineCells", {
        amount: String(lU)
      });
      lU > 0 && eU > 0 && (YU = nU("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(lU),
        time: DD(nU, lU * fD / eU)
      }));
      let QU = nU("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(pU)
      });
      pU > 0 && PU > 0 && (QU = nU("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(pU),
        time: DD(nU, pU * WD / PU)
      }));
      const AU = hU + FU + mU + aU;
      return (0, kD.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, kD.jsxs)("section", {
          children: [(0, kD.jsxs)("h3", {
            children: [nU("buildAFactory2Game:powerMaking"), (0, kD.jsx)("span", {
              children: TU(ZU.baf2PowerMadePerS, "+")
            })]
          }), (0, kD.jsxs)("ul", {
            children: [0 === AU && (0, kD.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: nU("buildAFactory2Game:powerNoMakers")
            }), hU > 0 && (0, kD.jsx)(UV, {
              item: "Generator",
              label: `${(0,IR.f)(nU,"Generator")} \xd7${hU}`,
              note: `${nU("buildAFactory2Game:powerRunning",{amount:String(PU)})} \xb7 ${QU}`,
              value: TU(PU * ED, "+"),
              dim: 0 === PU
            }), FU > 0 && (0, kD.jsx)(UV, {
              item: "Volt Engine",
              label: `${(0,IR.f)(nU,"Volt Engine")} \xd7${FU}`,
              note: `${nU("buildAFactory2Game:powerRunning",{amount:String(eU)})} \xb7 ${YU}`,
              value: TU(eU * iD, "+"),
              dim: 0 === eU
            }), mU > 0 && (0, kD.jsx)(UV, {
              item: "Solar Panel",
              label: `${(0,IR.f)(nU,"Solar Panel")} \xd7${mU}`,
              note: nU(CU < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: TU(4 * mU * CU, "+")
            }), aU > 0 && (0, kD.jsx)(UV, {
              item: "Reactor Frame",
              label: `${nU("buildAFactory2Game:powerReactors")} \xd7${aU}`,
              note: nU("buildAFactory2Game:powerRunning", {
                amount: String(OU)
              }),
              value: TU(null !== (MU = ZU.baf2PowerReactorPerS) && void 0 !== MU ? MU : 0, "+"),
              dim: 0 === OU
            })]
          })]
        }), (0, kD.jsxs)("section", {
          children: [(0, kD.jsxs)("h3", {
            children: [nU("buildAFactory2Game:powerStorage"), (0, kD.jsx)("span", {
              children: Ro(ZU.baf2PowerCap)
            })]
          }), (wU > 0 || JU > 0) && (0, kD.jsxs)("ul", {
            children: [wU > 0 && (0, kD.jsx)(UV, {
              item: "Charge Vault",
              label: `${(0,IR.f)(nU,"Charge Vault")} \xd7${wU}`,
              value: `+${Ro(8e3*wU)}`
            }), JU > 0 && (0, kD.jsx)(UV, {
              item: "Battery Cell",
              label: `${nU("buildAFactory2Game:powerBatteries")} \xd7${JU}`,
              value: `+${Ro(GU)}`
            })]
          })]
        }), (0, kD.jsxs)("section", {
          children: [(0, kD.jsxs)("h3", {
            children: [nU("buildAFactory2Game:powerUsing"), (0, kD.jsx)("span", {
              children: TU(ZU.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, kD.jsxs)("ul", {
            children: [0 === KU.length && 0 === sU && 0 === rU && (0, kD.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: nU("buildAFactory2Game:powerNoUsers")
            }), KU.map((UU => {
              let [oU, yU, qU, RU, DU = 1, VU] = UU, kU = yU ? nU(XD[DU - 1], {
                name: (0, IR.f)(nU, oU)
              }) : (0, IR.f)(nU, oU);
              return void 0 !== VU && (kU = nU("buildAFactory2Game:powerFarmName", {
                name: kU,
                mob: nU(WU(VU))
              })), (0, kD.jsx)(UV, {
                item: oU,
                label: `${kU} \xd7${qU}`,
                note: nU("buildAFactory2Game:powerRunning", {
                  amount: String(RU)
                }),
                value: RU > 0 ? TU(RU * oV(oU, yU, DU, VU), "\u2212") : nU("buildAFactory2Game:powerIdle"),
                dim: 0 === RU
              }, `${oU}|${yU}|${DU}|${VU}`)
            })), sU > 0 && (0, kD.jsx)(UV, {
              item: "Charging Pad",
              label: `${(0,IR.f)(nU,"Charging Pad")} \xd7${sU}`,
              value: nU("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), rU > 0 && (0, kD.jsx)(UV, {
              item: "Homestead Core",
              label: nU("buildAFactory2Game:powerCharge"),
              value: TU(rU, "\u2212")
            }), ZU.baf2PowerStarved > 0 && (0, kD.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, kD.jsx)(pR.c, {
                name: "triangle-exclamation"
              }), nU("buildAFactory2Game:powerStarved", {
                amount: String(ZU.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var qV = yU(5897),
      RV = yU(1799);
    class DV {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(UU) {
        this.message = UU;
        for (const oU of this.listeners) oU()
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
    class VV extends DV {}

    function kV(UU, oU) {
      const yU = () => {
          const yU = UU.get();
          if (!yU || !oU) return yU;
          const [qU, RU, DU] = yU.baf2PowerAt;
          return qU === oU[0] && RU === oU[1] && DU === oU[2] ? yU : null
        },
        [RU, DU] = (0, qU.useState)(yU);
      return (0, qU.useEffect)((() => (DU(yU()), UU.subscribe((() => {
        DU(yU())
      })))), [UU, ...null !== oU && void 0 !== oU ? oU : []]), RU
    }

    function MV(UU) {
      return {
        stored: UU.baf2PowerStored,
        cap: UU.baf2PowerCap,
        madePerS: UU.baf2PowerMadePerS,
        usedPerS: UU.baf2PowerUsedPerS
      }
    }

    function ZV(UU) {
      let {
        stored: oU,
        cap: yU
      } = UU;
      return (0, kD.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, kD.jsx)("div", {
          style: {
            width: `${Math.min(100,100*oU/Math.max(1,yU))}%`
          }
        })
      })
    }

    function nV(UU) {
      let {
        figures: oU,
        labelled: yU = !1
      } = UU;
      const {
        t: qU
      } = (0, PR.J)(), RU = oU.madePerS - oU.usedPerS, {
        text: DU,
        draining: VU
      } = function(UU, oU) {
        let {
          stored: yU,
          cap: qU,
          madePerS: RU,
          usedPerS: DU
        } = oU;
        const VU = RU - DU;
        return yU >= qU ? {
          text: UU("buildAFactory2Game:powerFull"),
          draining: !1
        } : VU > .05 ? {
          text: UU("buildAFactory2Game:powerFullIn", {
            time: DD(UU, (qU - yU) / VU)
          }),
          draining: !1
        } : VU < -.05 ? {
          text: UU("buildAFactory2Game:powerEmptyIn", {
            time: DD(UU, yU / -VU)
          }),
          draining: !0
        } : {
          text: UU("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(qU, oU);
      return (0, kD.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, kD.jsx)(ZV, {
          stored: oU.stored,
          cap: oU.cap
        }), (0, kD.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, kD.jsx)("span", {
            children: qU(yU ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Ro(oU.stored),
              cap: Ro(oU.cap)
            })
          }), (0, kD.jsxs)("span", {
            className: ZR()("Baf2PowerNet", {
              Draining: VU
            }),
            children: [qU("buildAFactory2Game:powerPerSecond", {
              rate: yD(Math.abs(RU), RU < 0 ? "\u2212" : "+")
            }), " \xb7 ", DU]
          })]
        })]
      })
    }

    function TV(UU) {
      let {
        stored: oU,
        cap: yU,
        rates: qU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)();
      return qU ? (0, kD.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, kD.jsx)(nV, {
          figures: {
            stored: oU,
            cap: yU,
            madePerS: qU[0],
            usedPerS: qU[1]
          },
          labelled: !0
        })
      }) : (0, kD.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, kD.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, kD.jsx)(ZV, {
            stored: oU,
            cap: yU
          }), (0, kD.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, kD.jsx)("span", {
              children: RU("buildAFactory2Game:powerStoredLabelled", {
                stored: Ro(oU),
                cap: Ro(yU)
              })
            })
          })]
        })
      })
    }

    function hV(UU) {
      let {
        store: oU,
        close: yU
      } = UU;
      const {
        t: qU
      } = (0, PR.J)(), RU = kV(oU);
      return (0, kD.jsx)(qV.e, {
        close: yU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, kD.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              children: [(0, kD.jsx)("h2", {
                id: "baf2PowerTitle",
                children: qU("buildAFactory2Game:powerTitle")
              }), (0, kD.jsx)("p", {
                children: qU("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, kD.jsx)(RV.i, {
              onClick: yU
            })]
          }), RU && (0, kD.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, kD.jsx)(nV, {
              figures: MV(RU)
            }), (0, kD.jsx)(yV, {
              message: RU
            })]
          })]
        })
      })
    }

    function PV(UU) {
      var oU;
      let {
        kind: yU,
        def: RU,
        LD: DU,
        power: VU,
        stored: kU,
        cap: MU
      } = UU;
      const {
        t: ZU
      } = (0, PR.J)(), nU = kV(VU, DU), [TU, hU] = (0, qU.useState)(!1);
      return (0, kD.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, kD.jsx)(tD, {
          kind: yU,
          def: RU,
          input: null,
          tier: null !== (oU = null === nU || void 0 === nU ? void 0 : nU.baf2PowerTier) && void 0 !== oU ? oU : 1
        }), (0, kD.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: ZU("buildAFactory2Game:powerTitle")
        }), nU && (0, kD.jsx)(nV, {
          figures: MV(nU)
        }), !nU && (0, kD.jsx)(TV, {
          stored: kU,
          cap: MU,
          rates: null
        }), nU && (0, kD.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            hU(!TU)
          },
          "aria-expanded": TU,
          children: ZU(TU ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), nU && TU && (0, kD.jsx)(yV, {
          message: nU
        })]
      })
    }
    class pV {
      constructor(UU) {
        this.sendMessageToServer = UU, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(UU, oU) {
        this.sendMessageToServer(UU, oU)
      }
      sendIslandEdit(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = yU, this.send(UU, oU), this.islandEdits.count
      }
      syncIslandEdits(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: yU
        } = this, qU = oU - yU.lastAtMs < lR.b;
        yU.count = qU ? Math.max(yU.count, UU) : UU
      }
    }
    const mV = (0, qU.createContext)(null);

    function CV() {
      const UU = (0, qU.useContext)(mV);
      if (!UU) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return UU
    }

    function wV(UU, oU) {
      return null !== oU && void 0 !== oU ? oU : 1 === UU
    }

    function KV(UU, oU) {
      return UU.every((UU => {
        var yU;
        let [qU, , RU] = UU;
        return !wV(RU, null === (yU = oU.get(qU)) || void 0 === yU ? void 0 : yU.TT)
      }))
    }

    function FV(UU, oU, yU) {
      if (0 === UU.size) return UU;
      const qU = new Map(UU);
      for (const [RU, DU] of UU) {
        const UU = oU.find((UU => {
          let [oU] = UU;
          return oU === RU
        }));
        (!UU || DU.TT === (1 === UU[2]) || DU.atMs < yU) && qU.delete(RU)
      }
      return qU
    }

    function eV(UU) {
      var oU;
      let {
        LD: yU,
        input: RU,
        drops: DU,
        seconds: VU
      } = UU;
      const {
        t: kU
      } = (0, PR.J)(), MU = CV(), [ZU, nU] = (0, qU.useState)(new Map);
      (0, qU.useEffect)((() => {
        DU && nU((UU => FV(UU, DU, Date.now() - lR.b)))
      }), [DU]), (0, qU.useEffect)((() => {
        const UU = function(UU, oU) {
          let yU = null;
          for (const {
              atMs: qU
            }
            of UU.values()) yU = null === yU ? qU : Math.min(yU, qU);
          return null === yU ? null : yU + oU
        }(ZU, lR.b);
        if (null === UU || !DU) return;
        const oU = setTimeout((() => {
          nU((UU => FV(UU, DU, Date.now() - lR.b)))
        }), Math.max(0, UU - Date.now()) + 1);
        return () => {
          clearTimeout(oU)
        }
      }), [ZU, DU]);
      const TU = cU(RU),
        hU = null !== TU && null !== DU && KV(DU, ZU),
        PU = function(UU, oU, yU) {
          return null === UU || null === oU || KV(oU, yU) ? 0 : uU[SU[UU]]
        }(TU, DU, ZU);
      return (0, kD.jsxs)(mD, {
        title: kU("buildAFactory2Game:farmDropsTitle", {
          seconds: VU
        }),
        count: null !== (oU = null === DU || void 0 === DU ? void 0 : DU.length) && void 0 !== oU ? oU : 0,
        children: [PU > 0 && (0, kD.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: kU("buildAFactory2Game:farmDropsPower", {
            power: String(PU)
          })
        }), (null === TU || !DU) && (0, kD.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: kU("buildAFactory2Game:farmDropsEmpty")
        }), hU && (0, kD.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: kU("buildAFactory2Game:farmDropsAllVoided")
        }), null !== TU && (null === DU || void 0 === DU ? void 0 : DU.map((UU => {
          var oU;
          let [qU, RU, DU] = UU;
          const VU = RU < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            TU = wV(DU, null === (oU = ZU.get(qU)) || void 0 === oU ? void 0 : oU.TT);
          return (0, kD.jsxs)("li", {
            className: ZR()("Baf2Recipe Baf2FarmDrop", {
              Voided: !TU
            }),
            children: [(0, kD.jsx)(nD, {
              item: qU,
              amount: 1
            }), (0, kD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IR.f)(kU, qU)
            }), (0, kD.jsx)("span", {
              className: "Baf2FarmRate",
              children: kU(VU, {
                amount: String(RU)
              })
            }), (0, kD.jsx)("button", {
              type: "button",
              className: ZR()("Baf2FarmToggle SmallTextBold", {
                Kept: TU
              }),
              "aria-pressed": TU,
              onClick: () => {
                nU(new Map(ZU).set(qU, {
                  TT: !TU,
                  atMs: Date.now()
                })), MU.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [yU[0], yU[1], yU[2]],
                  baf2FarmVoidItem: qU
                })
              },
              children: kU(TU ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, qU)
        })))]
      })
    }
    var lV;
    const sV = String(null !== (lV = ao.Synthesizer.waterPerOp) && void 0 !== lV ? lV : 0);

    function rV(UU) {
      let {
        LD: oU,
        taught: yU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)(), DU = CV(), [VU, kU] = (0, qU.useState)(null);
      (0, qU.useEffect)((() => {
        null !== VU && yU === VU && kU(null)
      }), [VU, yU]);
      const MU = null !== VU && void 0 !== VU ? VU : yU;
      let ZU = RU("buildAFactory2Game:synthPick");
      return null !== MU && (ZU = RU("buildAFactory2Game:synthGrows", {
        name: (0, IR.f)(RU, MU),
        input: (0, IR.f)(RU, po),
        water: sV
      })), (0, kD.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, kD.jsx)("div", {
          className: ZR()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === MU
          }),
          children: ZU
        }), (0, kD.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: mo.map(((UU, yU) => {
            const qU = (0, IR.f)(RU, UU),
              VU = UU === MU;
            return (0, kD.jsx)("li", {
              children: (0, kD.jsx)("button", {
                type: "button",
                className: ZR()("Baf2SynthTile", {
                  Selected: VU
                }),
                title: qU,
                "aria-label": qU,
                "aria-pressed": VU,
                onClick: () => {
                  VU || (kU(UU), DU.send("baf2Synth", {
                    baf2SynthAt: [oU[0], oU[1], oU[2]],
                    baf2SynthChoice: yU
                  }))
                },
                children: (0, kD.jsx)(mR.d, {
                  itemName: UU,
                  amount: 0
                })
              })
            }, UU)
          }))
        })]
      })
    }
    const aV = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function OV(UU) {
      let {
        kind: oU,
        tier: yU,
        coupled: qU,
        level: RU,
        slot: DU
      } = UU;
      const {
        t: VU
      } = (0, PR.J)(), MU = qo(Jo);
      if (!qU && null !== yU && yU < MU) return (0, kD.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, kD.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, kD.jsx)(pR.c, {
            name: "lock"
          })
        }), (0, kD.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: VU("buildAFactory2Game:upgradeLocked")
        }), (0, kD.jsx)("span", {
          className: "Baf2TierTag",
          children: VU("buildAFactory2Game:tierTag", {
            tier: String(MU)
          })
        })]
      });
      const ZU = function(UU, oU) {
          if (kU() && "Crusher" !== UU && null !== oU) {
            if (JV(Yo, oU)) return {
              item: Yo,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (JV(Go, oU)) return {
              item: Go,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Jo,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(oU, yU),
        nU = VU(qU ? aV[RU - 1] : ZU.emptyKey),
        TU = null !== yU ? function(UU, oU, yU, qU) {
          if (!kU() || !yU || "Crusher" === UU || oU < 10) return null;
          const RU = qo(Yo);
          if (qU < 3 && RU > 1 && (2 === qU || oU >= RU)) return {
            tier: RU,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const DU = qo(Go);
          if (1 === qU && DU > 1) return {
            tier: DU,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(oU, yU, qU, RU) : null;
      return (0, kD.jsxs)("div", {
        className: ZR()("Baf2UpgradeSocket", {
          Fitted: qU
        }),
        children: [(0, kD.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [qU && DU, !qU && (0, kD.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, kD.jsx)(mR.d, {
              itemName: ZU.item,
              amount: 0
            })
          })]
        }), (0, kD.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, kD.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: VU("buildAFactory2Game:upgradeTitle")
          }), (0, kD.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: nU
          }), qU && RU >= 2 && "Crusher" === oU && (0, kD.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: VU("buildAFactory2Game:couplerCrusherHint")
          }), TU && null !== yU && yU < TU.tier && (0, kD.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, kD.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, kD.jsx)(pR.c, {
                name: "lock"
              })
            }), VU(TU.lockedKey), (0, kD.jsx)("span", {
              className: "Baf2TierTag",
              children: VU("buildAFactory2Game:tierTag", {
                tier: String(TU.tier)
              })
            })]
          }), TU && null !== yU && yU >= TU.tier && (0, kD.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: VU(TU.nextKey)
          })]
        })]
      })
    }

    function JV(UU, oU) {
      const yU = qo(UU);
      return yU > 1 && oU >= yU
    }
    var GV = yU(39906);
    const YV = (0, Do.F)(ao.Condenser, ao.Condenser.fluidMade),
      QV = .05;
    class AV extends DV {}

    function HV(UU) {
      return yD(UU, "")
    }

    function bV(UU, oU, yU) {
      return UU(oU ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: yU
      })
    }

    function xV(UU, oU, yU, qU) {
      return yU <= QV && qU <= QV ? null : qU <= QV || yU <= QV ? bV(UU, oU, qU <= QV ? yD(yU, "+") : yD(qU, "\u2212")) : UU(oU ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: HV(yU),
        used: HV(qU)
      })
    }

    function NV(UU, oU) {
      return Math.min(100, 100 * UU / Math.max(1, oU))
    }

    function zV(UU) {
      let {
        stored: oU,
        cap: yU,
        netPerS: qU,
        rates: RU,
        cryo: DU
      } = UU;
      const {
        t: VU
      } = (0, PR.J)(), kU = function(UU, oU, yU, qU) {
        return yU <= 0 ? UU("buildAFactory2Game:waterNoStorage") : oU >= yU ? UU("buildAFactory2Game:powerFull") : qU > QV ? UU("buildAFactory2Game:powerFullIn", {
          time: DD(UU, (yU - oU) / qU)
        }) : qU < -.05 ? oU <= 0 ? UU("buildAFactory2Game:waterEmpty") : UU("buildAFactory2Game:powerEmptyIn", {
          time: DD(UU, oU / -qU)
        }) : UU("buildAFactory2Game:powerSteady")
      }(VU, oU, yU, qU), MU = yU > 0 && oU < yU && Math.abs(qU) <= QV, ZU = VU(DU ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), nU = null !== RU ? `${RU} \xb7 ${kU}` : MU ? ZU : `${ZU} \xb7 ${kU}`;
      return (0, kD.jsxs)(kD.Fragment, {
        children: [(0, kD.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, kD.jsx)("div", {
            style: {
              width: `${NV(oU,yU)}%`
            }
          })
        }), (0, kD.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, kD.jsx)("span", {
            children: yU > 0 && VU("buildAFactory2Game:powerStored", {
              stored: (0, Do.N)(oU),
              cap: (0, Do.N)(yU)
            })
          }), (0, kD.jsx)("span", {
            className: ZR()("Baf2WaterNet", {
              Draining: qU < -.05
            }),
            children: nU
          })]
        })]
      })
    }

    function vV(UU) {
      let {
        water: oU,
        at: yU,
        side: qU = null
      } = UU;
      const {
        t: RU
      } = (0, PR.J)(), DU = CV(), [VU, kU, MU] = oU;
      return (0, kD.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, kD.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, kD.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: RU(null === qU ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${qU}`)
          }), (0, kD.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              DU.send(Do.C, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [yU[0], yU[1], yU[2]],
                baf2WaterOpenCryo: "cryoOut" === qU
              })
            },
            children: RU("buildAFactory2Game:waterDetails")
          })]
        }), (0, kD.jsx)(zV, {
          stored: VU,
          cap: kU,
          netPerS: MU,
          rates: bV(RU, "cryoOut" === qU, yD(Math.abs(MU), MU < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === qU
        })]
      })
    }

    function tV(UU, oU) {
      var yU, qU, RU;
      const DU = !0 === oU.baf2WaterCryo,
        VU = null !== (yU = null === (qU = oU.baf2WaterMakers.find((UU => UU[0] === (DU ? Do.c : "Condenser")))) || void 0 === qU ? void 0 : qU[1]) && void 0 !== yU ? yU : 0,
        kU = [],
        MU = (oU, yU, qU) => {
          oU > 0 && kU.push(UU(1 === oU ? yU : qU, {
            count: String(oU)
          }))
        };
      return DU ? MU(VU, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : MU(VU, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), MU(null !== (RU = oU.baf2WaterPipes) && void 0 !== RU ? RU : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), MU(oU.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), kU.join(" \xb7 ")
    }

    function gV(UU, oU) {
      if (!0 === oU.baf2WaterCryo) return function(UU, oU) {
        const yU = ao[Do.c];
        switch (oU.baf2WaterThis) {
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
            var qU;
            const [RU, DU] = null !== (qU = oU.baf2WaterThisRates) && void 0 !== qU ? qU : [(0, Do.F)(yU, yU.cryoMade), (0, Do.F)(yU, yU.powerPerOp)];
            return !0 === oU.baf2WaterDriven ? {
              text: UU("buildAFactory2Game:cryoThisMixerDriven", {
                rate: HV(RU)
              }),
              bad: !1
            } : {
              text: UU("buildAFactory2Game:cryoThisMixer", {
                rate: HV(RU),
                power: HV(DU)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: UU("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(UU, oU);
      const yU = !0 === oU.baf2WaterDriven,
        qU = ao.Condenser;
      switch (oU.baf2WaterThis) {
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
              tank: (0, Do.N)(Do.t),
              cap: (0, Do.N)(oU.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var RU;
          const [DU, VU] = null !== (RU = oU.baf2WaterThisRates) && void 0 !== RU ? RU : [YV, (0, Do.F)(qU, qU.powerPerOp)];
          return yU ? {
            text: UU("buildAFactory2Game:waterThisCondenserDriven", {
              rate: HV(DU)
            }),
            bad: !1
          } : {
            text: UU("buildAFactory2Game:waterThisCondenser", {
              rate: HV(DU),
              power: HV(VU)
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

    function LV(UU, oU) {
      const yU = oU.baf2WaterMakers.some((UU => !0 === UU[5]));
      if (!0 === oU.baf2WaterCryo) {
        const qU = oU.baf2WaterUsedPerS - oU.baf2WaterMadePerS,
          RU = yU || qU <= QV ? 0 : (0, Do.D)(qU);
        return 0 === RU ? null : RU > 1 ? UU("buildAFactory2Game:cryoNextMixers", {
          mixers: String(RU)
        }) : UU("buildAFactory2Game:cryoNextOne")
      }
      const qU = yU ? null : function(UU, oU) {
        const yU = oU - UU;
        return yU <= QV ? null : Math.ceil(yU / YV)
      }(oU.baf2WaterMadePerS, oU.baf2WaterUsedPerS);
      return null === qU ? null : qU > 1 ? UU("buildAFactory2Game:waterNextCondensers", {
        condensers: String(qU)
      }) : UU("buildAFactory2Game:waterNextOne")
    }

    function IV(UU) {
      let {
        item: oU,
        label: yU,
        note: qU,
        value: RU,
        dim: DU,
        bad: VU
      } = UU;
      return (0, kD.jsxs)("li", {
        className: ZR()("Baf2WaterRow", {
          Dim: DU,
          Bad: VU
        }),
        children: [(0, kD.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, kD.jsx)(mR.d, {
            itemName: oU,
            amount: 0
          })
        }), (0, kD.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, kD.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: yU
          }), qU && (0, kD.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: qU
          })]
        }), (0, kD.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: RU
        })]
      })
    }

    function BV(UU) {
      return GV.p[UU] ? UU : "Reactor Port"
    }

    function jV(UU) {
      let {
        message: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)(), qU = !0 === oU.baf2WaterCryo, RU = (UU, oU) => bV(yU, qU, yD(UU, oU));
      return (0, kD.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, kD.jsxs)("section", {
          children: [(0, kD.jsxs)("h3", {
            children: [yU("buildAFactory2Game:waterMakes"), (0, kD.jsx)("span", {
              children: RU(oU.baf2WaterMadePerS, "+")
            })]
          }), (0, kD.jsxs)("ul", {
            children: [0 === oU.baf2WaterMakers.length && (0, kD.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: yU(qU ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), oU.baf2WaterMakers.map((UU => {
              let [oU, qU, DU, VU, kU, MU] = UU;
              const ZU = yU("buildAFactory2Game:powerRunning", {
                amount: String(DU)
              });
              let nU = kU > 0 ? yU("buildAFactory2Game:waterMakerPower", {
                running: ZU,
                power: HV(kU)
              }) : ZU;
              return MU && (nU = yU(0 === DU && VU <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, kD.jsx)(IV, {
                item: oU,
                label: `${(0,IR.f)(yU,oU)} \xd7${qU}`,
                note: nU,
                value: DU > 0 || MU && VU > 0 ? RU(VU, "+") : yU("buildAFactory2Game:powerIdle"),
                dim: 0 === DU && !MU,
                bad: MU
              }, oU)
            }))]
          })]
        }), (0, kD.jsxs)("section", {
          children: [(0, kD.jsxs)("h3", {
            children: [yU("buildAFactory2Game:waterUses"), (0, kD.jsx)("span", {
              children: RU(oU.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, kD.jsxs)("ul", {
            children: [0 === oU.baf2WaterUsers.length && (0, kD.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: yU(qU ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), oU.baf2WaterUsers.map((UU => {
              let [oU, qU, DU, VU] = UU;
              const kU = GV.p[oU] ? (0, IR.f)(yU, oU) : oU;
              return (0, kD.jsx)(IV, {
                item: BV(oU),
                label: qU > 1 ? `${kU} \xd7${qU}` : kU,
                note: VU ? yU("buildAFactory2Game:waterPortFirst") : void 0,
                value: DU > 0 ? RU(DU, "\u2212") : yU("buildAFactory2Game:powerIdle"),
                dim: 0 === DU
              }, oU)
            }))]
          })]
        })]
      })
    }

    function SV(UU) {
      var oU, yU, RU, DU, VU;
      let {
        store: kU,
        close: MU
      } = UU;
      const {
        t: ZU
      } = (0, PR.J)(), nU = function(UU) {
        const [oU, yU] = (0, qU.useState)((() => UU.get()));
        return (0, qU.useEffect)((() => (yU(UU.get()), UU.subscribe((() => {
          yU(UU.get())
        })))), [UU]), oU
      }(kU), TU = null !== (oU = null === nU || void 0 === nU ? void 0 : nU.baf2WaterStored) && void 0 !== oU ? oU : 0, hU = null !== (yU = null === nU || void 0 === nU ? void 0 : nU.baf2WaterCap) && void 0 !== yU ? yU : 0, PU = null !== (RU = null === nU || void 0 === nU ? void 0 : nU.baf2WaterMadePerS) && void 0 !== RU ? RU : 0, pU = null !== (DU = null === nU || void 0 === nU ? void 0 : nU.baf2WaterUsedPerS) && void 0 !== DU ? DU : 0, mU = null !== (VU = null === nU || void 0 === nU ? void 0 : nU.baf2WaterNetPerS) && void 0 !== VU ? VU : PU - pU, CU = nU && gV(ZU, nU), wU = nU && LV(ZU, nU), KU = !0 === (null === nU || void 0 === nU ? void 0 : nU.baf2WaterCryo);
      return (0, kD.jsx)(qV.e, {
        close: MU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, kD.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== nU && hU <= 0 ? (0, kD.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, kD.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, kD.jsx)(mR.d, {
                  itemName: KU ? Vy.e : Do.k,
                  amount: 0
                })
              }), (0, kD.jsxs)("div", {
                children: [(0, kD.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: ZU(KU ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), nU && (0, kD.jsx)("p", {
                  children: tV(ZU, nU)
                })]
              })]
            }), (0, kD.jsx)(RV.i, {
              onClick: MU
            })]
          }), nU && CU && (0, kD.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, kD.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, kD.jsx)(zV, {
                stored: TU,
                cap: hU,
                netPerS: mU,
                cryo: KU,
                rates: xV(ZU, KU, PU, pU)
              })
            }), (0, kD.jsx)("div", {
              className: ZR()("Baf2WaterThis", {
                Bad: CU.bad
              }),
              children: CU.text
            }), nU.baf2WaterDriven && (0, kD.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, kD.jsx)(pR.c, {
                name: "bolt"
              }), ZU(KU ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), wU && (0, kD.jsx)("p", {
              className: "Baf2WaterNext",
              children: wU
            }), (0, kD.jsx)(jV, {
              message: nU
            })]
          })]
        })
      })
    }

    function dV(UU) {
      let {
        requests: oU,
        children: yU
      } = UU;
      return (0, kD.jsx)(mV.Provider, {
        value: oU,
        children: (0, kD.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: UU => {
            UU.repeat && "Enter" === UU.key && (UU.preventDefault(), UU.stopPropagation())
          },
          children: yU
        })
      })
    }
    class uV {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(UU, oU) {
        const yU = this.get(UU);
        yU && null === oU.opLeftMs && null === oU.fuelLeftMs && oU.status === yU.status ? oU = {
          ...oU,
          opLeftMs: yU.opLeftMs,
          fuelLeftMs: yU.fuelLeftMs,
          burning: yU.burning
        } : this.updates++, this.pos = UU, this.view = oU;
        for (const qU of this.listeners) qU()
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

    function XV(UU, oU, yU, qU) {
      return "noFuel" === oU && qU && !Wo(ao[UU]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === oU && !0 === (null === yU || void 0 === yU ? void 0 : yU.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === oU && !0 === (null === yU || void 0 === yU ? void 0 : yU.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === oU && !0 === (null === yU || void 0 === yU ? void 0 : yU.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === oU && !0 === (null === yU || void 0 === yU ? void 0 : yU.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : EV(oU, yU) ? "buildAFactory2Game:machineStatus_noInputShort" : function(UU, oU) {
        const yU = ao[UU];
        if ("noFuel" === oU && void 0 !== yU.fuels) return Wo(yU) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (yU.mobFarm && ("noInput" === oU || "badInput" === oU)) return `buildAFactory2Game:machineStatus_${oU}MobFarm`;
        if ("outputFull" === oU && (void 0 !== yU.table || yU.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === oU && vo(yU)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== yU.cryoMade && ("noInput" === oU || "noOutlet" === oU || "fluidFull" === oU)) return `buildAFactory2Game:machineStatus_${oU}Mixer`;
        return `buildAFactory2Game:machineStatus_${oU}`
      }(UU, oU)
    }

    function EV(UU, oU) {
      return "noInput" === UU && null !== oU && void 0 !== oU && oU.input && oU.inputShort ? {
        input: oU.input,
        short: oU.inputShort
      } : null
    }

    function WV(UU) {
      return nR(UU) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== UU.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function cV(UU) {
      const oU = (0, BU.Pe)(UU);
      return `Baf2Pane Baf2Pane${oU.charAt(0).toUpperCase()}${oU.slice(1)}`
    }

    function iV(UU, oU) {
      const [yU, RU] = (0, qU.useState)((() => UU.get(oU)));
      return (0, qU.useEffect)((() => {
        RU(UU.get(oU));
        const yU = UU.subscribe((() => {
          RU(UU.get(oU))
        }));
        return () => {
          yU(), UU.forget(oU)
        }
      }), [UU, ...oU]), yU
    }

    function fV(UU, oU, yU, qU) {
      const RU = ao[UU],
        DU = oU && RU.couplable ? bo(RU, yU) : RU,
        VU = null !== qU && uo(DU) ? function(UU, oU) {
          var yU;
          return null !== (yU = null !== oU && uo(UU) ? fo[oU] : void 0) && void 0 !== yU ? yU : UU.opMs
        }(DU, Uy(qU)) : DU.opMs;
      return VU === DU.opMs ? DU : {
        ...DU,
        opMs: VU
      }
    }

    function Uk(UU) {
      let {
        running: oU,
        opMs: yU,
        opLeftMs: qU,
        updateCount: RU
      } = UU;
      return (0, kD.jsx)("div", {
        className: ZR()("Baf2MachineProgress", {
          Running: oU
        }),
        children: (0, kD.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: yU / 1e3 + "s",
            animationDelay: null === qU ? void 0 : (qU - yU) / 1e3 + "s"
          }
        }, RU)
      })
    }

    function yk(UU) {
      let {
        running: oU,
        leftMs: yU,
        periodMs: qU,
        updateCount: RU
      } = UU;
      const {
        t: DU
      } = (0, PR.J)(), VU = Math.min(Math.max(null !== yU && void 0 !== yU ? yU : 0, 0), qU), kU = oU && VU > 0, MU = DU("buildAFactory2Game:machineBarFuel");
      return (0, kD.jsx)("div", {
        className: ZR()("Baf2FuelBurn", {
          Draining: kU
        }),
        role: "img",
        title: MU,
        "aria-label": MU,
        children: (0, kD.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: kU ? {
            animationDuration: qU / 1e3 + "s",
            animationDelay: (VU - qU) / 1e3 + "s"
          } : {
            transform: `scaleY(${VU/qU})`
          }
        }, RU)
      })
    }

    function qk(UU, oU, yU) {
      let [qU, RU] = yU;
      const DU = 1 !== qU ? hR(oU) : null;
      return {
        amount: qU,
        have: RU,
        item: UU(DU || (0, IR.b)(oU))
      }
    }

    function Rk(UU) {
      return uo(UU) ? "buildAFactory2Game:machineBarMining" : Xo(UU) ? "buildAFactory2Game:machineBarCutting" : void 0 !== UU.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Dk(UU) {
      var oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU, wU, KU, FU;
      let {
        kind: eU,
        LD: lU,
        store: sU,
        power: rU,
        renderSlot: aU
      } = UU;
      const {
        t: OU
      } = (0, PR.J)(), JU = iV(sU, lU), GU = ao[eU], YU = null !== (oU = null === JU || void 0 === JU ? void 0 : JU.coupled) && void 0 !== oU && oU, QU = null !== (yU = null === JU || void 0 === JU ? void 0 : JU.couplerLevel) && void 0 !== yU ? yU : 1, AU = fV(eU, YU, QU, null !== (qU = null === JU || void 0 === JU || null === (RU = JU.dug) || void 0 === RU ? void 0 : RU.item) && void 0 !== qU ? qU : null), HU = null !== (DU = null === JU || void 0 === JU ? void 0 : JU.status) && void 0 !== DU ? DU : null, bU = null !== (VU = null === JU || void 0 === JU ? void 0 : JU.power) && void 0 !== VU ? VU : null, xU = null !== (kU = null === JU || void 0 === JU ? void 0 : JU.opLeftMs) && void 0 !== kU ? kU : null, NU = null !== (MU = null === JU || void 0 === JU ? void 0 : JU.dug) && void 0 !== MU ? MU : null, zU = null !== NU && uo(GU) ? fo[null !== (ZU = Uy(NU.item)) && void 0 !== ZU ? ZU : ""] : void 0, vU = void 0 === zU ? null : 6e4 / zU, tU = null !== (nU = null === JU || void 0 === JU ? void 0 : JU.powerCap) && void 0 !== nU ? nU : 4e3, gU = null !== (TU = null === JU || void 0 === JU ? void 0 : JU.tier) && void 0 !== TU ? TU : null, LU = void 0 !== AU.powerMade, IU = null !== GU.fuelSlot ? aU(GU.fuelSlot) : null, BU = Ho(GU), jU = !YU && !0 === (null === JU || void 0 === JU ? void 0 : JU.fuelFed), SU = !YU && !0 === (null === JU || void 0 === JU ? void 0 : JU.fuelFeeds), dU = null !== GU.fuelSlot && !YU, uU = null !== (hU = null === JU || void 0 === JU ? void 0 : JU.fuelLeftMs) && void 0 !== hU ? hU : null, XU = function(UU, oU, yU) {
        var qU;
        const RU = null === oU ? void 0 : co[oU];
        return Math.max(null !== (qU = null !== RU && void 0 !== RU ? RU : yU) && void 0 !== qU ? qU : 0, UU.opMs)
      }(AU, null !== (PU = null === JU || void 0 === JU ? void 0 : JU.burning) && void 0 !== PU ? PU : null, uU), EU = null !== (pU = null === JU || void 0 === JU ? void 0 : JU.fuelKeep) && void 0 !== pU ? pU : null, WU = null === HU ? null : XV(eU, HU, JU, jU), cU = null === HU ? null : EV(HU, JU);
      return (0, kD.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, kD.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, kD.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: OU((0, IR.b)(eU))
          }), NU && (0, kD.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [OU("Tree Cutter" === eU ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, kD.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, kD.jsx)(mR.d, {
                itemName: NU.item,
                amount: 0
              })
            }), (0, kD.jsx)(CR.c, {
              text: NU.name
            })]
          }), null !== vU && (0, kD.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: OU("buildAFactory2Game:machineDigsFixed", {
              perMin: String(vU)
            })
          }), (null === JU || void 0 === JU ? void 0 : JU.field) && (0, kD.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, kD.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, kD.jsx)(mR.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), OU("buildAFactory2Game:machineField", {
              planted: String(JU.field[0]),
              ripe: String(JU.field[1])
            })]
          }), (0, kD.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, kD.jsxs)("div", {
              className: ZR()("Baf2MachineColumn", {
                Baf2Burns: dU
              }),
              children: [null !== AU.inputSlot && (0, kD.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, kD.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: OU(WV(AU))
                }), aU(AU.inputSlot)]
              }), null !== GU.fuelSlot && !YU && (0, kD.jsxs)("div", {
                className: ZR()("Baf2MachineSlot", {
                  Baf2FuelFed: jU
                }),
                children: [(0, kD.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [jU && (0, kD.jsx)(pR.c, {
                    name: "fire"
                  }), OU("buildAFactory2Game:machineFuel")]
                }), (0, kD.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, kD.jsx)(yk, {
                    running: "running" === HU,
                    leftMs: uU,
                    periodMs: XU,
                    updateCount: sU.updateCount
                  }), IU]
                })]
              }), null !== GU.fuelSlot && YU && (0, kD.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, kD.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: OU("buildAFactory2Game:machineFuel")
                }), (0, kD.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: OU("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": OU("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, kD.jsx)(pR.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, kD.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, kD.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: OU(Rk(AU))
              }), (0, kD.jsx)(Uk, {
                running: "running" === HU,
                opMs: AU.opMs,
                opLeftMs: xU,
                updateCount: sU.updateCount
              })]
            }), AU.outputSlots.length > 0 && (0, kD.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, kD.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: OU("buildAFactory2Game:machineOutput")
              }), (0, kD.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: AU.outputSlots.map((UU => (0, kD.jsx)("div", {
                  children: aU(UU)
                }, UU)))
              })]
            }), null !== bU && LU && (0, kD.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, kD.jsx)("div", {
                style: {
                  height: 100 * bU / tU + "%"
                }
              })
            })]
          }), dU && null !== EU && (0, kD.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, kD.jsx)(pR.c, {
              name: "arrows-rotate"
            }), OU(Xo(AU) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(EU)
            })]
          }), (jU || SU) && (0, kD.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, kD.jsx)(pR.c, {
              name: "fire"
            }), OU(jU ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), GU.couplable && (0, kD.jsx)(OV, {
            kind: eU,
            tier: gU,
            coupled: YU,
            level: QU,
            slot: BU === GU.fuelSlot ? IU : null !== BU ? aU(BU) : null
          }), null !== bU && !LU && !0 === (null === JU || void 0 === JU ? void 0 : JU.reactorPowered) && (0, kD.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: OU("buildAFactory2Game:machineReactorPowered")
          }), null !== bU && !LU && !0 !== (null === JU || void 0 === JU ? void 0 : JU.reactorPowered) && (0, kD.jsx)(TV, {
            stored: bU,
            cap: tU,
            rates: null !== (mU = null === JU || void 0 === JU ? void 0 : JU.powerRates) && void 0 !== mU ? mU : null
          }), (null === JU || void 0 === JU ? void 0 : JU.water) && (0, kD.jsx)(vV, {
            water: JU.water,
            at: lU,
            side: JU.cryo ? "waterIn" : null
          }), (null === JU || void 0 === JU ? void 0 : JU.cryo) && (0, kD.jsx)(vV, {
            water: JU.cryo,
            at: lU,
            side: "cryoOut"
          }), null !== JU && void 0 !== JU && JU.inertCoupler ? (0, kD.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: OU("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, IR.f)(OU, JU.inertCoupler)
            })
          }) : null !== WU && (0, kD.jsx)("div", {
            className: ZR()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== HU
            }),
            children: OU(WU, cU ? qk(OU, cU.input, cU.short) : void 0)
          })]
        }), (0, kD.jsxs)("div", {
          className: ZR()("Baf2MachineSide", {
            Baf2SynthSide: vo(GU)
          }),
          children: [vo(GU) && (0, kD.jsx)(rV, {
            LD: lU,
            taught: null !== (CU = null === JU || void 0 === JU ? void 0 : JU.taught) && void 0 !== CU ? CU : null
          }, lU.join(",")), LU && (0, kD.jsx)(PV, {
            kind: eU,
            def: AU,
            LD: lU,
            power: rU,
            stored: null !== bU && void 0 !== bU ? bU : 0,
            cap: tU
          }), iU(GU) && (0, kD.jsx)(eV, {
            LD: lU,
            input: null !== (wU = null === JU || void 0 === JU ? void 0 : JU.input) && void 0 !== wU ? wU : null,
            drops: null !== (KU = null === JU || void 0 === JU ? void 0 : JU.farm) && void 0 !== KU ? KU : null,
            seconds: String(AU.opMs / 1e3)
          }), !LU && !iU(GU) && !vo(GU) && (0, kD.jsx)(tD, {
            kind: eU,
            def: AU,
            input: null !== (FU = null === JU || void 0 === JU ? void 0 : JU.input) && void 0 !== FU ? FU : null,
            tier: null !== gU && void 0 !== gU ? gU : 1,
            noSeeds: !0 === (null === JU || void 0 === JU ? void 0 : JU.noSeeds)
          })]
        })]
      })
    }

    function Vk(UU, oU, yU, qU) {
      var RU;
      const DU = ao[UU],
        VU = [DU.inputSlot, DU.fuelSlot, ...null !== (RU = DU.inputSlots) && void 0 !== RU ? RU : []].filter((UU => null !== UU));
      return {
        render: RU => {
          let {
            LD: DU,
            renderSlot: VU
          } = RU;
          return (0, kD.jsx)(dV, {
            requests: qU,
            children: (0, kD.jsx)(Dk, {
              kind: UU,
              LD: DU,
              store: oU,
              power: yU,
              renderSlot: VU
            })
          })
        },
        quickMoveRange: VU.length > 0 ? [Math.min(...VU), Math.max(...VU) + 1] : [0, 0],
        className: cV(UU)
      }
    }
    const kk = "Assembler";

    function Mk(UU) {
      var oU, yU, qU, RU, DU, VU, kU, MU, ZU;
      let {
        LD: nU,
        store: TU,
        renderSlot: hU
      } = UU;
      const {
        t: PU
      } = (0, PR.J)(), pU = iV(TU, nU), mU = null !== (oU = null === pU || void 0 === pU ? void 0 : pU.tier) && void 0 !== oU ? oU : 1, CU = null !== (yU = null === pU || void 0 === pU ? void 0 : pU.taught) && void 0 !== yU ? yU : null, wU = Io(kk, {
        coupled: !1,
        taught: CU
      }), KU = null !== (qU = wU.bench) && void 0 !== qU ? qU : null, FU = null !== (RU = null === pU || void 0 === pU ? void 0 : pU.status) && void 0 !== RU ? RU : null, eU = null !== (DU = null === pU || void 0 === pU ? void 0 : pU.power) && void 0 !== DU ? DU : null, lU = null !== (VU = null === pU || void 0 === pU ? void 0 : pU.powerCap) && void 0 !== VU ? VU : 4e3;
      return (0, kD.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, kD.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, kD.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: PU((0, IR.b)(kk))
          }), KU && (0, kD.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [PU("buildAFactory2Game:benchMakes"), (0, kD.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, kD.jsx)(mR.d, {
                itemName: KU.output,
                amount: 0
              })
            }), (null === pU || void 0 === pU ? void 0 : pU.taughtName) && (0, kD.jsx)(CR.c, {
              text: pU.taughtName
            }), KU.outputAmount > 1 && (0, kD.jsxs)("span", {
              children: ["\xd7", KU.outputAmount]
            })]
          }), !KU && (0, kD.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: PU("buildAFactory2Game:benchTeachHint")
          }), (0, kD.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, kD.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (kU = wU.inputSlots) && void 0 !== kU ? kU : []).map(((UU, oU) => {
                const yU = null === KU || void 0 === KU ? void 0 : KU.inputs[oU];
                return (0, kD.jsxs)("div", {
                  className: ZR()("Baf2BenchInput", {
                    Spare: !yU
                  }),
                  children: [(0, kD.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [hU(UU), yU && (0, kD.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, kD.jsx)(mR.d, {
                        itemName: yU.item,
                        amount: 0
                      })
                    })]
                  }), (0, kD.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: yU ? `\xd7${yU.amount}` : "\xa0"
                  })]
                }, UU)
              }))
            }), (0, kD.jsx)(Uk, {
              running: "running" === FU,
              opMs: wU.opMs,
              opLeftMs: null !== (MU = null === pU || void 0 === pU ? void 0 : pU.opLeftMs) && void 0 !== MU ? MU : null,
              updateCount: TU.updateCount
            }), (0, kD.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, kD.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: PU("buildAFactory2Game:machineOutput")
              }), (0, kD.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: wU.outputSlots.map((UU => (0, kD.jsx)("div", {
                  children: hU(UU)
                }, UU)))
              })]
            })]
          }), null !== eU && (0, kD.jsx)(TV, {
            stored: eU,
            cap: lU,
            rates: null !== (ZU = null === pU || void 0 === pU ? void 0 : pU.powerRates) && void 0 !== ZU ? ZU : null
          }), null !== FU && (0, kD.jsx)("div", {
            className: ZR()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== FU
            }),
            children: PU(XV(kk, FU, pU, !1))
          }), KU && KU.inputs.length > 1 && (0, kD.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: PU("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, kD.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, kD.jsx)(LD, {
            taught: CU,
            tier: mU
          }), KU && (0, kD.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: PU("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Zk(UU) {
      var oU;
      const yU = null !== (oU = ao[kk].inputSlots) && void 0 !== oU ? oU : [];
      return {
        render: oU => {
          let {
            LD: yU,
            renderSlot: qU
          } = oU;
          return (0, kD.jsx)(Mk, {
            LD: yU,
            store: UU,
            renderSlot: qU
          })
        },
        quickMoveRange: [Math.min(...yU), Math.max(...yU) + 1],
        className: cV(kk)
      }
    }
    var nk = yU(99),
      Tk = yU(1369),
      hk = yU(3363);
    const Pk = 600,
      pk = .5,
      mk = 4,
      Ck = 1200,
      wk = 140,
      Kk = 100,
      Fk = 32,
      ek = 16,
      lk = 100.5,
      sk = 90,
      rk = 1.5,
      ak = 50;

    function Ok(UU) {
      switch (sy(UU)) {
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
    const Jk = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Gk(UU) {
      const oU = Math.ceil(60 * UU / Kk);
      return {
        fuel: Math.max(Fk, oU),
        waste: Math.max(ek, oU)
      }
    }

    function Yk(UU, oU, yU) {
      const [qU, RU, DU] = [UU - 2, oU - 2, yU - 2];
      return 2 * (qU * RU + RU * DU + DU * qU) * wk
    }

    function Qk(UU, oU, yU) {
      return Math.max(0, UU - 2) * Math.max(0, oU - 2) * Math.max(0, yU - 2)
    }

    function Ak(UU, oU) {
      const [yU, qU, RU] = UU, DU = yU * qU * RU, VU = new Float32Array(DU);
      let kU = 0,
        MU = 0,
        ZU = 0,
        nU = 0,
        TU = 0;
      const hU = (UU, DU, VU) => UU < 0 || UU >= yU || DU < 0 || DU >= qU || VU < 0 || VU >= RU ? 0 : oU[(DU * RU + VU) * yU + UU];
      for (let CU = 0; CU < qU; CU++)
        for (let UU = 0; UU < RU; UU++)
          for (let qU = 0; qU < yU; qU++) {
            const DU = (CU * RU + UU) * yU + qU,
              PU = oU[DU];
            if (1 === PU) {
              kU++;
              let oU = 0;
              for (const [yU, RU, DU] of Jk) {
                const VU = hU(qU + yU, CU + RU, UU + DU);
                1 !== VU && 2 !== VU || oU++
              }
              VU[DU] = Pk * (1 + pk * Math.min(oU, mk)), nU += VU[DU]
            } else if (2 === PU) MU++;
            else if (3 === PU) {
              ZU++;
              Jk.some((oU => {
                let [yU, RU, DU] = oU;
                return 1 === hU(qU + yU, CU + RU, UU + DU)
              })) && (TU += Ck)
            }
          }
      const PU = Yk(yU + 2, qU + 2, RU + 2),
        pU = Math.min(nU, TU, PU),
        mU = kU > 0 ? nU * Kk / kU : 0;
      return {
        rods: kU,
        graphite: MU,
        channels: ZU,
        fuelHeat: nU,
        cooling: TU,
        size: PU,
        max: pU,
        vol: DU,
        powerPerUnit: mU,
        pelletsPerMin: mU > 0 ? pU / mU * 60 : 0,
        waterPerS: pU * Do.p,
        rodHeat: VU
      }
    }
    const Hk = 0,
      bk = 1,
      xk = 6,
      Nk = 7,
      zk = 8;

    function vk(UU, oU) {
      const [yU, qU, RU] = UU, DU = new Uint8Array(yU * qU * RU), VU = (UU, DU, VU) => UU < 0 || UU >= yU || DU < 0 || DU >= qU || VU < 0 || VU >= RU ? 0 : oU[(DU * RU + VU) * yU + UU];
      for (let kU = 0; kU < qU; kU++)
        for (let UU = 0; UU < RU; UU++)
          for (let qU = 0; qU < yU; qU++) {
            const MU = (kU * RU + UU) * yU + qU,
              ZU = oU[MU];
            if (1 === ZU) {
              let oU = 0;
              for (const [yU, RU, DU] of Jk) {
                const MU = VU(qU + yU, kU + RU, UU + DU);
                oU += 1 === MU || 2 === MU ? 1 : 0
              }
              DU[MU] = bk + Math.min(oU, mk)
            } else if (3 === ZU) {
              const oU = Jk.some((oU => {
                let [yU, RU, DU] = oU;
                return 1 === VU(qU + yU, kU + RU, UU + DU)
              }));
              DU[MU] = oU ? xk : Nk
            } else 2 === ZU && (DU[MU] = zk)
          }
      return DU
    }

    function tk(UU) {
      return UU.fuelHeat <= UU.cooling && UU.fuelHeat <= UU.size ? "fuel" : UU.cooling <= UU.size ? "cooling" : "size"
    }
    const gk = sk;

    function Lk(UU, oU, yU) {
      return Math.round(UU * oU * yU * 25e3 * (1 + .25 * (Math.min(UU, oU, yU) - 2)))
    }

    function Ik(UU) {
      return Math.max(0, Math.min(Do.g, UU))
    }

    function Bk(UU, oU, yU) {
      const qU = oU * Ik(yU);
      return UU <= 0 ? 0 : qU > 0 ? Math.min(200, 100 * UU / qU) : 200
    }

    function jk(UU, oU) {
      const yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? rk : 1;
      return Math.min(UU.fuelHeat * yU, UU.cooling * Ik(oU), UU.size * yU)
    }

    function Sk(UU) {
      return 2 + UU / 10
    }
    const dk = "buildAFactory2Game:";

    function uk(UU) {
      var oU;
      return null !== (oU = UU.baf2RxMood) && void 0 !== oU ? oU : function(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const yU = [
          ["calm", 50],
          ["warm", gk],
          ["hot", lk]
        ];
        for (const [qU, RU] of yU)
          if (UU < RU + (qU === oU ? 3 : 0)) return qU;
        return "alarm"
      }(UU.baf2RxHeat)
    }
    const Xk = 120;

    function Ek(UU) {
      const oU = UU.baf2RxState;
      if ("running" === oU && UU.baf2RxHeat > lk) return {
        label: `${dk}rxState_tooHot`,
        tone: "bad",
        fix: `${dk}rxFix_tooHot`
      };
      switch (oU) {
        case "running":
          return {
            label: `${dk}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${dk}rxState_idle`, tone: "off", fix: `${dk}rxFix_idle`
          };
        case "scram":
          return {
            label: `${dk}rxState_scram`, tone: "off", fix: UU.baf2RxHeat < ak ? `${dk}rxFix_scramCool` : `${dk}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${dk}rxState_${oU}`, tone: "off", fix: `${dk}rxFix_${oU}`
          };
        case "melted":
          return {
            label: `${dk}rxState_melted`, tone: "bad", fix: `${dk}rxFix_melted`
          };
        default:
          return {
            label: `${dk}rxState_${oU}`, tone: "warn", fix: `${dk}rxFix_${oU}`
          }
      }
    }

    function Wk(UU) {
      const [oU, yU, qU] = UU.baf2RxStats;
      return {
        fuelHeat: oU,
        cooling: yU * (UU.baf2RxCryo ? Math.max(1, Ik(UU.baf2RxWater / 100)) : 1),
        size: qU
      }
    }

    function ck(UU) {
      var oU;
      const yU = "idle" === UU.baf2RxState || "running" === UU.baf2RxState && UU.baf2RxHeat <= lk || "scram" === UU.baf2RxState && UU.baf2RxHeat < ak;
      if (0 === (UU.baf2RxFlags & IU) || !UU.baf2RxFormed || !yU) return null;
      const {
        fuelHeat: qU,
        cooling: RU,
        size: DU
      } = Wk(UU), VU = Math.min(qU, RU, DU), kU = tk({
        fuelHeat: qU,
        cooling: RU,
        size: DU
      }), MU = "cooling" === kU && !0 === UU.baf2RxCryoOpen && !UU.baf2RxCryo, ZU = null !== (oU = UU.baf2RxCells) && void 0 !== oU ? oU : "", nU = ("fuel" === kU || "cooling" === kU && !0 === UU.baf2RxCryo) && ZU.length > 0 && !ZU.includes(String(0)), TU = MU ? "Cryo" : "scram" === UU.baf2RxState ? "Off" : "";
      return VU < 12e3 ? {
        key: `${dk}rxGrow_${nU?"full":kU}${TU}`,
        amount: VU
      } : null
    }

    function ik(UU, oU) {
      return UU[0] === oU[0] && UU[1] === oU[1] && UU[2] === oU[2]
    }

    function fk(UU) {
      return [...UU].sort(((UU, oU) => Number(oU[2] < oU[1]) - Number(UU[2] < UU[1])))
    }

    function UM(UU, oU) {
      return oU.some((oU => {
        let [yU, qU] = oU;
        return !(qU <= 0) && ["edge", "cap", "wall", "inside"].some((oU => yU === cy(UU, oU)))
      }))
    }

    function oM(UU, oU, yU) {
      const qU = UU.baf2RxFuel - UU.baf2RxPu > 0 ? yU : 0;
      return {
        full: UU.baf2RxWaste > oU - 3,
        fullInS: qU > 0 ? Math.max(0, oU - UU.baf2RxWaste) / qU : null
      }
    }
    const yM = {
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

    function qM(UU) {
      return RM[UU]
    }
    const RM = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function DM(UU) {
      let [oU, yU, qU] = UU;
      return Math.ceil(Yk(oU, yU, qU) * Do.p)
    }

    function VM(UU, oU) {
      return "battery" === UU ? oU[0] * oU[1] * oU[2] : function(UU) {
        let [oU, yU, qU] = UU;
        return oU * yU * qU - Math.max(0, oU - 2) * Math.max(0, yU - 2) * Math.max(0, qU - 2)
      }(oU) - 1
    }

    function kM(UU) {
      const oU = Math.max(0, UU);
      if (oU < 10) return String(Math.round(10 * oU) / 10);
      if (oU < 1e4) return Math.round(oU).toLocaleString("en-US");
      if (oU < 1e6) return `${oU<1e5?(Math.floor(oU/100)/10).toFixed(1):Math.floor(oU/1e3)}k`;
      const yU = oU / 1e6;
      return `${yU<10?(Math.floor(100*yU)/100).toFixed(2):yU<100?(Math.floor(10*yU)/10).toFixed(1):Math.floor(yU)}M`
    }

    function MM(UU) {
      return UU <= 0 ? "0" : UU >= 10 ? String(Math.round(UU)) : UU.toFixed(UU >= 1 ? 1 : 2)
    }

    function ZM(UU) {
      const oU = jy(UU, 0),
        yU = jy(UU, gy(UU) - 1);
      return {
        lo: [Math.min(oU[0], yU[0]), Math.min(oU[1], yU[1]), Math.min(oU[2], yU[2])],
        hi: [Math.max(oU[0], yU[0]) + 1, Math.max(oU[1], yU[1]) + 1, Math.max(oU[2], yU[2]) + 1]
      }
    }
    const nM = "buildAFactory2Game:",
      TM = [`${nM}colNorth`, `${nM}colEast`, `${nM}colSouth`, `${nM}colWest`];

    function hM(UU) {
      return function(UU) {
        if (!Number.isFinite(UU)) return "";
        const oU = Math.max(1, Math.round(UU));
        if (oU < 60) return `${oU}s`;
        const yU = oU % 60;
        return 0 === yU ? oU / 60 + "m" : `${Math.floor(oU/60)}m ${yU}s`
      }(function(UU) {
        const oU = iy.FOCUS_BY_LASERS[Math.max(0, Math.min(4, UU))];
        return oU > 0 ? iy.NOVA_FOCUS / oU : 1 / 0
      }(UU))
    }

    function PM(UU) {
      const oU = Math.abs(Math.round(UU));
      return oU < 1e3 ? Math.round(UU).toLocaleString("en-US") : oU < 1e6 ? `${oU<1e5?(UU/1e3).toFixed(1).replace(/\.0$/,""):Math.round(UU/1e3)}k` : `${(UU/1e6).toFixed(oU<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function pM(UU, oU, yU) {
      if (Rq(oU) >= 0) {
        const oU = function(UU, oU) {
          return UU.find((UU => {
            let {
              focus: yU
            } = UU;
            return yU[0] === oU[0] && yU[2] === oU[2] && (oU[1] === yU[1] || oU[1] === yU[1] - 1)
          }))
        }(UU, yU);
        if (!oU) return null;
        const RU = function(UU) {
          let oU = 0,
            yU = 0;
          for (let qU = 0; qU < 4; qU++) oU += UU.laser[qU] ? 1 : 0, yU += UU.live[qU] ? 1 : 0;
          return {
            lasers: oU,
            live: yU,
            focusPerS: iy.FOCUS_BY_LASERS[yU],
            drawPerS: iy.LASER_DRAW * yU
          }
        }({
          laser: oU.lasers,
          live: oU.live
        });
        if (0 === RU.lasers || "noLasers" === oU.state) return {
          key: `${nM}lookColNoLasers`
        };
        if (0 === RU.live) return {
          key: `${nM}lookColOff_blocked`
        };
        if (!(oU.on && RU.live > 0) && ("running" !== (qU = oU.state) && "slowed" !== qU)) return {
          key: `${nM}lookColOff_${oU.state}`
        };
        if (RU.live < RU.lasers) return {
          key: `${nM}lookColLasersSome`,
          params: {
            lasers: String(RU.lasers),
            live: String(RU.live)
          }
        };
        const DU = oU.open.filter(Boolean).length;
        return DU < 4 ? {
          key: `${nM}lookColLasersSpots`,
          params: {
            live: String(RU.live),
            spots: String(DU),
            time: hM(RU.live)
          }
        } : {
          key: `${nM}lookColLasers`,
          params: {
            live: String(RU.live),
            time: hM(RU.live)
          }
        }
      }
      var qU;
      if (!Dq(oU)) return null;
      const RU = function(UU, oU) {
        for (const yU of UU) {
          const UU = Zq(yU.focus, [oU[0], oU[1], oU[2]]);
          if (UU && UU.SV === iy.LASER_D && yU.lasers[UU.dir]) return {
            entry: yU,
            dir: UU.dir
          }
        }
        return null
      }(UU, yU);
      if (!RU) return {
        key: `${nM}lookLaserNoCollider`
      };
      const {
        entry: DU,
        dir: VU
      } = RU;
      return DU.open[VU] ? DU.live[VU] ? {
        key: DU.on ? `${nM}lookLaserFiring` : `${nM}lookLaserReady`
      } : {
        key: `${nM}lookLaserBlocked`
      } : {
        key: `${nM}lookLaserClosed`
      }
    }

    function mM(UU, oU) {
      const yU = [];
      for (let qU = 1; qU < iy.LASER_D; qU++) UU & 1 << oU * (iy.LASER_D - 1) + qU - 1 && yU.push(qU);
      return yU
    }
    const CM = {
      firing: `${nM}colSlotFiring`,
      ready: `${nM}colSlotReady`,
      blocked: `${nM}colSlotBlocked`,
      empty: `${nM}colSlotEmpty`,
      closed: `${nM}colSlotClosed`
    };

    function wM(UU, oU, yU, qU) {
      let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const DU = Zo(UU),
        VU = Zo(oU),
        kU = Zo(yU),
        MU = kU.filter(Boolean).length,
        ZU = DU.filter(Boolean).length,
        nU = [0, 1, 2, 3].map((UU => VU[UU] ? DU[UU] ? kU[UU] ? qU ? "firing" : "ready" : "blocked" : (UU => mM(RU, UU).length > 0)(UU) ? "blocked" : "empty" : "closed")),
        TU = nU.indexOf("blocked"),
        hU = TU < 0 && ZU > 0 ? nU.indexOf("empty") : -1;
      return nU.map(((UU, oU) => {
        const yU = oU === TU ? {
          key: `${nM}colSlotClear`
        } : oU === hU ? {
          key: `${nM}colSlotAdd`,
          params: {
            time: hM(Math.min(4, MU + 1))
          }
        } : null;
        return {
          dir: oU,
          tone: UU,
          title: {
            key: "blocked" !== UU || DU[oU] ? CM[UU] : `${nM}colSlotGap`,
            keys: {
              dir: TM[oU]
            }
          },
          hint: yU
        }
      }))
    }

    function KM(UU) {
      var oU;
      return "noPower" === UU.baf2ColState && UU.baf2ColRxState ? Ek({
        baf2RxState: UU.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (oU = UU.baf2ColRxHeat) && void 0 !== oU ? oU : 0
      }) : null
    }

    function FM(UU) {
      const oU = Zo(UU.baf2ColSpots).filter(Boolean).length,
        yU = Zo(UU.baf2ColLive);
      let qU = 0,
        RU = 0;
      return Zo(UU.baf2ColLasers).forEach(((UU, oU) => {
        UU && (qU++, RU += yU[oU] ? 0 : 1)
      })), RU > 0 ? {
        key: `${nM}colSubSome`,
        params: {
          blocked: String(RU),
          lasers: String(qU)
        }
      } : oU < 4 ? {
        key: `${nM}colSubSpots`,
        params: {
          lasers: String(qU),
          spots: String(oU)
        }
      } : {
        key: `${nM}colSub`,
        params: {
          lasers: String(qU)
        }
      }
    }

    function eM(UU) {
      const oU = KM(UU);
      if ("idle" === UU.baf2ColRxState && oU) return {
        key: `${nM}colState_noPowerIdle`
      };
      if (oU) return {
        key: `${nM}colState_noPowerReactor`,
        keys: {
          state: oU.label
        }
      };
      if ("noInput" !== UU.baf2ColState) return {
        key: `${nM}colState_${UU.baf2ColState}`
      };
      const yU = String(Math.max(0, iy.NOVA_SA - UU.baf2ColSa)),
        qU = String(Math.max(0, iy.NOVA_GD - UU.baf2ColGd));
      return "0" !== yU && "0" !== qU ? {
        key: `${nM}colState_noInput`,
        params: {
          sa: yU,
          gd: qU
        }
      } : "0" !== yU ? {
        key: `${nM}colState_noStarAlloy`,
        params: {
          sa: yU
        }
      } : "0" !== qU ? {
        key: `${nM}colState_noGlowDust`,
        params: {
          gd: qU
        }
      } : {
        key: `${nM}colState_running`
      }
    }

    function lM(UU) {
      return UU.baf2ColP < 0 ? `${nM}colNext` : function(UU) {
        const oU = UU.baf2ColState;
        return UU.baf2ColP >= 0 && ("blocked" === oU || "noLasers" === oU || "noPower" === oU)
      }(UU) ? `${nM}colStalled` : null === sM(UU) ? `${nM}colMaking` : `${nM}colNovaIn`
    }

    function sM(UU) {
      if (UU.baf2ColP < 0 || UU.baf2ColWant <= 0) return null;
      const oU = UU.baf2ColFocusPerS * Math.min(1, UU.baf2ColDraw / UU.baf2ColWant);
      return oU > 0 ? Math.max(0, iy.NOVA_FOCUS - UU.baf2ColP) / oU : null
    }

    function rM(UU, oU) {
      const yU = [];
      for (let qU = 1; qU <= 3; qU++) {
        const RU = [UU[0], UU[1] - qU, UU[2]];
        if (!oU(RU)) return yU;
        yU.push(RU)
      }
      return []
    }

    function aM(UU, oU) {
      const yU = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let qU = 0; qU < 4; qU++) {
        const RU = qU,
          DU = Mq(UU.focus, RU, iy.LASER_D);
        if (UU.lasers[qU] || !UU.open[qU] || !oU(DU)) continue;
        const VU = [];
        for (let yU = 1; yU < iy.LASER_D; yU++) {
          const qU = Mq(UU.focus, RU, yU);
          oU(qU) || VU.push(qU)
        }
        yU.supports.push(...rM(DU, oU)), 0 === VU.length ? yU.free.push(DU) : (yU.blocked.push(DU), yU.gaps.push(...VU))
      }
      return yU
    }
    const OM = iy.LASER_D - .25,
      JM = 4,
      GM = 2,
      YM = 16;
    const QM = {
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
        blendMode: hk.f.Standard,
        soft: !0
      },
      AM = {
        green: QM,
        pink: {
          ...QM,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function HM(UU, oU) {
      const yU = {
        ...oU.params
      };
      for (const [RU, DU] of Object.entries(null !== (qU = oU.keys) && void 0 !== qU ? qU : {})) {
        var qU;
        yU[RU] = UU(DU)
      }
      return yU
    }
    const bM = "buildAFactory2Game:",
      xM = 2 * iy.LASER_D + 1,
      NM = iy.LASER_D;

    function zM(UU) {
      return UU(`${bM}colFocusTip`, {
        need: PM(iy.NOVA_FOCUS)
      })
    }

    function vM(UU, oU) {
      return UU(oU.key, HM(UU, oU))
    }

    function tM(UU) {
      const oU = UU.getStatus();
      return {
        status: oU,
        entry: oU ? UU.entryAtRoot(oU.baf2ColAt) : void 0
      }
    }

    function gM(UU, oU) {
      return {
        left: 100 * (NM + UU) / xM + "%",
        top: 100 * (NM + oU) / xM + "%"
      }
    }

    function LM(UU) {
      let {
        status: oU,
        entry: yU
      } = UU;
      const qU = Zo(oU.baf2ColLasers),
        RU = Zo(oU.baf2ColSpots),
        DU = Zo(oU.baf2ColLive),
        VU = !0 === (null === yU || void 0 === yU ? void 0 : yU.on),
        kU = iy.LASER_D,
        MU = [];
      for (let PU = 0; PU < 4; PU++) {
        const [UU, , oU] = kq[PU];
        if (DU[PU]) {
          const yU = 100 * (kU - 1) / xM,
            qU = UU + oU > 0 ? 100 * (NM + 1) / xM : 100 * (NM - (kU - 1)) / xM,
            RU = 100 * (NM + .35) / xM,
            DU = 30 / xM,
            ZU = 0 !== UU ? {
              left: `${qU}%`,
              width: `${yU}%`,
              top: `${RU}%`,
              height: `${DU}%`
            } : {
              top: `${qU}%`,
              height: `${yU}%`,
              left: `${RU}%`,
              width: `${DU}%`
            };
          MU.push((0, kD.jsx)("i", {
            className: ZR()("Baf2ColDiagramBeam", {
              Off: !VU
            }),
            style: ZU
          }, `beam${PU}`))
        }
        const yU = qU[PU] ? "Baf2ColDiagramLaser" : RU[PU] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        MU.push((0, kD.jsx)("i", {
          className: yU,
          style: gM(UU * kU, oU * kU)
        }, `spot${PU}`))
      }
      for (let PU = 0; PU < 4; PU++) {
        if (qU[PU] || !RU[PU]) continue;
        const [UU, , yU] = kq[PU];
        for (const qU of mM(null !== (ZU = oU.baf2ColGaps) && void 0 !== ZU ? ZU : 0, PU)) {
          var ZU;
          MU.push((0, kD.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: gM(UU * qU, yU * qU)
          }, `gap${PU},${qU}`))
        }
      }
      for (const [PU, , pU] of null !== (nU = null === yU || void 0 === yU ? void 0 : yU.blockers) && void 0 !== nU ? nU : []) {
        var nU, TU, hU;
        const UU = PU - (null !== (TU = null === yU || void 0 === yU ? void 0 : yU.focus[0]) && void 0 !== TU ? TU : 0),
          oU = pU - (null !== (hU = null === yU || void 0 === yU ? void 0 : yU.focus[2]) && void 0 !== hU ? hU : 0);
        MU.push((0, kD.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: gM(UU, oU)
        }, `block${UU},${oU}`))
      }
      return (0, kD.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [MU, (0, kD.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function IM(UU) {
      let {
        status: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)(), qU = Zo(oU.baf2ColLive).filter(Boolean).length;
      return (0, kD.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, kD.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: zM(yU),
          children: yU(`${bM}colLadder`)
        }), (0, kD.jsx)("ul", {
          children: [1, 2, 3, 4].map((UU => (0, kD.jsx)("li", {
            className: ZR()({
              On: UU === qU
            }),
            children: yU(`${bM}colLadderChip`, {
              lasers: String(UU),
              time: hM(UU)
            })
          }, UU)))
        })]
      })
    }

    function BM(UU) {
      let {
        item: oU,
        AZ: yU,
        need: qU,
        cap: RU
      } = UU;
      const {
        t: DU
      } = (0, PR.J)(), VU = Math.min(yU, qU);
      return (0, kD.jsxs)("li", {
        className: ZR()("Baf2ColTile", {
          Short: yU < qU
        }),
        children: [(0, kD.jsx)(jM, {
          item: oU
        }), (0, kD.jsx)("b", {
          className: "Baf2ColTileValue",
          children: DU(`${bM}colOutOf`, {
            amount: String(VU),
            cap: String(qU)
          })
        }), (0, kD.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, kD.jsx)("i", {
            style: {
              width: 100 * VU / qU + "%"
            }
          })
        }), yU > qU && (0, kD.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: DU(`${bM}colIntakeHeld`, {
            amount: String(yU),
            cap: String(RU)
          })
        })]
      })
    }

    function jM(UU) {
      let {
        item: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)();
      return (0, kD.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, kD.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, kD.jsx)(mR.d, {
            itemName: oU,
            amount: 0
          })
        }), (0, kD.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, IR.f)(yU, oU)
        })]
      })
    }

    function SM(UU) {
      switch (UU.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function dM(UU) {
      var oU, yU, RU;
      let {
        store: DU,
        close: VU
      } = UU;
      const {
        t: kU
      } = (0, PR.J)(), MU = CV(), {
        status: ZU,
        entry: nU
      } = function(UU) {
        const [oU, yU] = (0, qU.useState)((() => tM(UU)));
        return (0, qU.useEffect)((() => (yU(tM(UU)), UU.subscribe((() => {
          yU(tM(UU))
        })))), [UU]), oU
      }(DU), [TU, hU] = (0, qU.useState)(null), PU = null === ZU || void 0 === ZU ? void 0 : ZU.baf2ColHold;
      (0, qU.useEffect)((() => {
        hU(null)
      }), [PU]);
      const pU = (0, qU.useRef)({
          p: -1,
          n: 0
        }),
        mU = null !== (oU = null === ZU || void 0 === ZU ? void 0 : ZU.baf2ColP) && void 0 !== oU ? oU : -1;
      mU < pU.current.p && pU.current.n++, pU.current.p = mU;
      const CU = (0, qU.useRef)(null),
        [wU] = (0, qU.useState)((() => {
          return (UU = DU.heldAtOpen()) === oq || UU === yq ? {
            key: `${nM}colBeltItIn`,
            item: UU
          } : null;
          var UU
        }));
      if (!ZU) return null;
      const KU = ZU.baf2ColMember,
        FU = ZU.baf2ColP >= 0,
        eU = function(UU, oU) {
          if (UU.baf2ColP >= 0 && UU.baf2ColDraw > 0) {
            const oU = UU.baf2ColWant > 0 ? Math.min(1, UU.baf2ColDraw / UU.baf2ColWant) : 0;
            return {
              focus: UU.baf2ColFocusPerS * oU,
              draw: UU.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === UU.baf2ColState && oU && oU.draw > 0 ? {
            ...oU,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(ZU, CU.current);
      CU.current = eU.draw > 0 ? eU : null;
      const lU = "slowed" === ZU.baf2ColState || "noPower" === ZU.baf2ColState,
        sU = sM(ZU),
        rU = null !== TU && void 0 !== TU ? TU : ZU.baf2ColHold,
        aU = function(UU) {
          var oU, yU;
          return "idle" === UU.baf2ColRxState ? null : null !== (oU = null === (yU = KM(UU)) || void 0 === yU ? void 0 : yU.fix) && void 0 !== oU ? oU : null
        }(ZU),
        OU = null === aU && null === wU ? function(UU) {
          var oU;
          const yU = UU.baf2ColSentTo;
          if (!yU) return null;
          const qU = null !== (oU = UU.baf2ColSentHeld) && void 0 !== oU ? oU : null;
          return {
            key: null === qU ? `${nM}colNovaSentToMachine` : `${nM}colNovaSentTo`,
            target: yU,
            AZ: qU
          }
        }(ZU) : null,
        JU = FU ? kU(`${bM}colFocusOf`, {
          focus: PM(ZU.baf2ColP),
          need: PM(iy.NOVA_FOCUS)
        }) : null;
      return (0, kD.jsx)(qV.e, {
        close: VU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, kD.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, kD.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, kD.jsx)(mR.d, {
                  itemName: fy,
                  amount: 0
                })
              }), (0, kD.jsxs)("div", {
                children: [(0, kD.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, IR.f)(kU, fy)
                }), (0, kD.jsx)("p", {
                  children: vM(kU, FM(ZU))
                })]
              })]
            }), (0, kD.jsx)(RV.i, {
              onClick: VU
            })]
          }), (0, kD.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, kD.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, kD.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, kD.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: kU(lM(ZU), {
                    time: null === sU ? "" : DD(kU, sU)
                  })
                }), (0, kD.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, kD.jsx)("i", {
                    style: {
                      width: (FU ? 100 * ZU.baf2ColP / iy.NOVA_FOCUS : 0) + "%"
                    }
                  }, pU.current.n)
                }), (0, kD.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, kD.jsxs)("span", {
                    title: zM(kU),
                    children: [(0, kD.jsx)("b", {
                      children: PM(eU.focus)
                    }), " ", kU(`${bM}colFocusPerS`)]
                  }), (0, kD.jsxs)("span", {
                    className: ZR()("Baf2ColDraw", {
                      Short: lU
                    }),
                    children: [(0, kD.jsx)(pR.c, {
                      name: "bolt"
                    }), lU ? kU(`${bM}colDrawOf`, {
                      draw: PM(ZU.baf2ColDraw),
                      want: PM(ZU.baf2ColWant)
                    }) : kU(`${bM}colPowerPerS`, {
                      rate: PM(eU.draw)
                    })]
                  }), null !== JU && (0, kD.jsx)("span", {
                    className: "Soft",
                    children: JU
                  })]
                })]
              }), (0, kD.jsx)("p", {
                className: ZR()("Baf2ColState", SM(ZU)),
                children: vM(kU, eM(ZU))
              }), null !== aU && (0, kD.jsx)("p", {
                className: "Baf2ColStateFix",
                children: kU(aU)
              }), null === aU && null !== wU && (0, kD.jsx)("p", {
                className: "Baf2ColStateFix",
                children: kU(wU.key, {
                  item: (0, IR.f)(kU, wU.item)
                })
              }), OU && (0, kD.jsx)("p", {
                className: "Baf2ColStateFix",
                children: kU(OU.key, {
                  target: (0, IR.f)(kU, OU.target),
                  amount: String(null !== (yU = OU.AZ) && void 0 !== yU ? yU : 0)
                })
              }), (0, kD.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, kD.jsx)(BM, {
                  item: oq,
                  AZ: ZU.baf2ColSa,
                  need: iy.NOVA_SA,
                  cap: iy.SA_CAP
                }), (0, kD.jsx)(BM, {
                  item: yq,
                  AZ: ZU.baf2ColGd,
                  need: iy.NOVA_GD,
                  cap: iy.GD_CAP
                }), (0, kD.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, kD.jsx)(jM, {
                    item: "Nova Matter"
                  }), (0, kD.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: kU(`${bM}colNovaHeld`, {
                      amount: String(ZU.baf2ColOut),
                      cap: String(iy.OUT_CAP)
                    })
                  }), KU && (0, kD.jsx)(RV.l, {
                    className: "Baf2ColTake",
                    disabled: 0 === ZU.baf2ColOut,
                    onClick: () => {
                      MU.send(To, {
                        baf2ColAt: ZU.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: kU(`${bM}colTake`)
                  })]
                })]
              }), KU && (0, kD.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": rU,
                className: ZR()("Baf2ColHold", {
                  On: rU
                }),
                onClick: UU => {
                  UU.detail > 0 && UU.currentTarget.blur(), hU(!rU), MU.send(To, {
                    baf2ColAt: ZU.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !rU
                  })
                },
                children: [(0, kD.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, kD.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, kD.jsx)("b", {
                    children: kU(`${bM}colHold`)
                  }), (0, kD.jsx)("span", {
                    children: kU(`${bM}colHoldNote`)
                  })]
                })]
              })]
            }), (0, kD.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, kD.jsx)(LM, {
                status: ZU,
                entry: nU
              }), (0, kD.jsx)("ul", {
                className: "Baf2ColSlots",
                children: wM(ZU.baf2ColLasers, ZU.baf2ColSpots, ZU.baf2ColLive, eU.beamsOn, null !== (RU = ZU.baf2ColGaps) && void 0 !== RU ? RU : 0).map((UU => (0, kD.jsxs)("li", {
                  className: UU.tone,
                  children: [(0, kD.jsx)("b", {
                    children: vM(kU, UU.title)
                  }), null !== UU.hint && (0, kD.jsx)("span", {
                    children: vM(kU, UU.hint)
                  })]
                }, UU.dir)))
              }), (0, kD.jsx)(IM, {
                status: ZU
              })]
            })]
          })]
        })
      })
    }
    const uM = "buildAFactory2Game:",
      XM = 36e5,
      EM = 864e5;

    function WM(UU, oU, yU) {
      return Math.max(0, Math.ceil((UU + oU - Math.max(yU, UU)) / 1e3))
    }

    function cM(UU) {
      return UU.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function iM(UU) {
      return "Homestead" === UU
    }

    function fM(UU) {
      return function(UU) {
        let oU = 0;
        for (const yU of UU) {
          const UU = /^Island ([1-9]\d{0,5})$/.exec(yU);
          UU && (oU = Math.max(oU, Number(UU[1])))
        }
        return `Island ${oU+1}`
      }(UU.map((UU => UU.baf2IslandName)))
    }

    function UZ(UU, oU) {
      return function(UU) {
        return `${uM}islandsBlocked${UU[0].toUpperCase()}${UU.slice(1)}`
      }("degraded" === UU && 0 === oU ? "stuck" : UU)
    }

    function oZ(UU) {
      return UU.filter((UU => {
        var oU;
        return !UU.baf2IslandActive && void 0 === UU.baf2IslandUnreadable && void 0 === (null === (oU = UU.baf2IslandCoop) || void 0 === oU ? void 0 : oU.baf2CoopState)
      })).length
    }

    function yZ(UU) {
      return "coopMoving" === UU || "coopUnreachable" === UU
    }

    function qZ(UU, oU) {
      const yU = oU > 0;
      return {
        change: null === UU && !yU,
        switch: (null === UU || "degraded" === UU || yZ(UU)) && !yU,
        rename: "loading" !== UU && "degraded" !== UU && "stuck" !== UU
      }
    }

    function RZ(UU, oU) {
      return void 0 === UU || "corrupt" === UU && oU
    }
    const DZ = lR.b + 15e3;

    function VZ(UU, oU, yU) {
      if (null !== UU && void 0 !== UU && UU.untilGone) {
        var qU;
        return !("dismiss" === UU.untilGone && void 0 === (null === (qU = oU.baf2IslandCoop) || void 0 === qU ? void 0 : qU.baf2CoopState)) && yU - UU.atMs < DZ
      }
      return void 0 !== UU && yU - UU.atMs < lR.b && oU.baf2IslandName === UU.from
    }

    function kZ(UU) {
      return "core" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.core : "islands" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.backToCore : void 0
    }

    function MZ(UU) {
      return `\0${UU}\0`
    }

    function ZZ(UU, oU) {
      let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const qU = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const DU of Object.keys(yU)) qU[DU] = MZ(DU);
      let RU = Object.keys(qU).length > 0 ? UU(oU, qU) : UU(oU);
      for (const [DU, VU] of Object.entries(yU)) RU = RU.split(MZ(DU)).join(VU);
      return RU
    }

    function nZ(UU, oU) {
      return UU ? oU ? "enabled" : "disabled" : "hidden"
    }
    const TZ = {
      removed: `${uM}islandsCoopRemoved`,
      deleted: `${uM}islandsCoopDeleted`,
      notReady: `${uM}islandsCoopNotReady`,
      gone: `${uM}islandsCoopGone`
    };

    function hZ(UU) {
      var oU;
      return "member" !== (null === (oU = UU.baf2IslandCoop) || void 0 === oU ? void 0 : oU.baf2CoopRole) && "newer" !== UU.baf2IslandUnreadable
    }

    function PZ(UU, oU, yU, qU, RU, DU) {
      const VU = UU.baf2IslandActive,
        kU = UU.baf2IslandUnreadable,
        MU = UU.baf2IslandCoop,
        ZU = function(UU, oU, yU) {
          return {
            switch: UU.switch && void 0 === oU,
            delete: UU.change && RZ(oU, yU)
          }
        }(oU, kU, qU),
        nU = VU && void 0 !== MU && void 0 === MU.baf2CoopState && "coopUnreachable" === DU,
        TU = {
          switch: nZ((!VU || nU) && void 0 === kU, nU || ZU.switch),
          switchLabel: nU ? "tryAgain" : "switch",
          rename: nZ(!0, oU.rename),
          delete: nZ(!VU, ZU.delete),
          deleteWaits: !VU && RZ(kU, qU),
          people: nZ(void 0 !== UU.baf2IslandInvitable || RU && VU && void 0 === kU && void 0 === MU, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        hU = !VU && ZU.delete;
      if (void 0 === MU) return yU ? {
        ...TU,
        delete: nZ(!VU, !1),
        deleteWaits: !1,
        note: hU ? {
          key: `${uM}islandsCoopKeepOwn`
        } : null
      } : TU;
      const PU = MU.baf2CoopState,
        pU = MU.baf2CoopMembers.length > 1,
        mU = {
          ...TU,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== PU && "member" === MU.baf2CoopRole) return {
        ...mU,
        dismiss: nZ(!0, oU.rename),
        note: {
          key: TZ[PU],
          names: {
            owner: MU.baf2CoopOwner
          }
        }
      };
      if (void 0 !== PU) {
        let UU = {
          key: `${uM}islandsCoopOwnLost`
        };
        return hU && pU ? UU = {
          key: `${uM}islandsCoopDeleteMembers`
        } : hU && yU && (UU = {
          key: `${uM}islandsCoopKeepOwn`
        }), {
          ...mU,
          delete: nZ(!VU, ZU.delete && !pU && !yU),
          deleteWaits: TU.deleteWaits && !pU && !yU,
          note: UU
        }
      }
      if ("member" === MU.baf2CoopRole) return {
        ...TU,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: nZ(!0, VU ? oU.switch : oU.rename)
      };
      const CU = MU.baf2CoopManageHere;
      let wU = null;
      var KU;
      CU || VU ? hU && pU ? wU = {
        key: `${uM}islandsCoopDeleteMembers`
      } : hU && yU && (wU = {
        key: `${uM}islandsCoopKeepOwn`
      }) : wU = {
        key: null !== (KU = MU.baf2CoopLeft) && void 0 !== KU && KU.length ? `${uM}islandsCoopManageThereClaim` : `${uM}islandsCoopManageThere`
      };
      return {
        ...TU,
        rename: nZ(!0, oU.rename && CU),
        delete: nZ(!VU, ZU.delete && !pU && !yU),
        deleteWaits: TU.deleteWaits && !pU && !yU,
        people: "enabled",
        peopleLabel: "players",
        unshare: nZ(CU && VU && !pU, oU.change),
        remove: CU,
        note: wU
      }
    }

    function pZ(UU) {
      var oU;
      const yU = UU.baf2IslandCoop;
      if ("owner" !== (null === yU || void 0 === yU ? void 0 : yU.baf2CoopRole) || void 0 !== yU.baf2CoopState || null === (oU = yU.baf2CoopLeft) || void 0 === oU || !oU.length) return null;
      const qU = UU.baf2IslandActive && yU.baf2CoopManageHere;
      return {
        left: yU.baf2CoopLeft,
        claim: qU,
        goThere: !qU && yU.baf2CoopManageHere
      }
    }

    function mZ(UU) {
      return UU.baf2CoopMembers.length >= UU.baf2CoopMax
    }

    function CZ(UU, oU, yU) {
      return void 0 !== UU && oU < UU.answer && yU - UU.atMs < lR.b
    }
    const wZ = "buildAFactory2Game:";

    function KZ(UU, oU) {
      return {
        onKeyDown: yU => {
          yU.stopPropagation(), yU.nativeEvent.isComposing || 229 === yU.nativeEvent.keyCode || ("Enter" === yU.key ? (yU.preventDefault(), UU()) : "Escape" === yU.key && (yU.preventDefault(), oU()))
        }
      }
    }

    function FZ(UU) {
      return {
        onKeyDown: oU => {
          "Escape" !== oU.key || oU.nativeEvent.isComposing || (oU.preventDefault(), oU.stopPropagation(), UU())
        }
      }
    }

    function eZ(UU) {
      UU.currentTarget.select()
    }

    function lZ(UU, oU) {
      (0, qU.useEffect)((() => {
        var yU;
        UU && (null === (yU = oU.current) || void 0 === yU || yU.scrollIntoView({
          block: "nearest"
        }))
      }), [UU, oU])
    }

    function sZ(UU) {
      const [oU, yU] = (0, qU.useState)(null);
      return (0, qU.useEffect)((() => {
        const oU = document.querySelector(".UiRequests"),
          qU = UU.current;
        if (!oU || !qU || "undefined" === typeof ResizeObserver) return;
        const RU = () => {
          const UU = oU.getBoundingClientRect(),
            RU = qU.getBoundingClientRect(),
            DU = qU.parentElement,
            VU = DU && parseFloat(getComputedStyle(DU).paddingTop) || 0,
            kU = function(UU, oU, yU, qU) {
              if (!UU || UU.height <= 0 || UU.right <= oU.left || UU.left >= oU.right) return null;
              const RU = Math.max(qU, UU.bottom + 8);
              return {
                marginTop: Math.round(RU - qU),
                maxHeight: Math.max(0, Math.floor(yU - RU - qU))
              }
            }(UU, RU, window.innerHeight, VU);
          yU((UU => (null === UU || void 0 === UU ? void 0 : UU.marginTop) === (null === kU || void 0 === kU ? void 0 : kU.marginTop) && (null === UU || void 0 === UU ? void 0 : UU.maxHeight) === (null === kU || void 0 === kU ? void 0 : kU.maxHeight) ? UU : kU))
        };
        RU();
        const DU = new ResizeObserver(RU);
        return DU.observe(oU), window.addEventListener("resize", RU), () => {
          DU.disconnect(), window.removeEventListener("resize", RU)
        }
      }), [UU]), oU
    }

    function rZ() {
      (0, qU.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function aZ(UU) {
      (0, qU.useEffect)((() => {
        var oU;
        null === (oU = UU.current) || void 0 === oU || oU.focus()
      }), [UU])
    }

    function OZ(UU) {
      const [oU, yU] = (0, qU.useState)(Date.now);
      return (0, qU.useEffect)((() => {
        const oU = window.setInterval((() => {
          yU(Date.now())
        }), UU);
        return () => {
          window.clearInterval(oU)
        }
      }), [UU]), oU
    }

    function JZ(UU) {
      let {
        tier: oU,
        t: yU
      } = UU;
      const {
        kind: qU,
        short: RU
      } = CU(oU), DU = PU(oU, pU), VU = yU(`${wZ}${DU.key}`, {
        ...DU.params,
        name: yU(`${wZ}${wU(oU).nameKey}`)
      });
      return (0, kD.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, kD.jsx)("span", {
          className: ZR()("Baf2IslandTierPip", {
            Stage: "tier" !== qU
          }),
          "aria-hidden": "true",
          children: RU
        }), VU]
      })
    }

    function GZ(UU) {
      let {
        note: oU,
        className: yU,
        t: qU
      } = UU;
      return (0, kD.jsx)("p", {
        className: ZR()("Baf2IslandNote", yU),
        children: ZZ(qU, oU.key, oU.names, oU.params)
      })
    }
    const YZ = "buildAFactory2Game:";

    function QZ(UU) {
      let {
        message: oU,
        arrivedAtMs: yU,
        close: RU,
        leave: DU
      } = UU;
      const VU = CV(),
        {
          t: kU
        } = (0, PR.J)(),
        MU = OZ(1e3),
        ZU = (0, qU.useRef)(null);
      rZ(), (0, qU.useEffect)((() => {
        var UU;
        null === (UU = ZU.current) || void 0 === UU || UU.focus()
      }), []);
      const nU = WM(yU, oU.baf2TransferInMs, MU),
        TU = yU + oU.baf2TransferInMs - 1e3,
        [hU, PU] = (0, qU.useState)(null);
      (0, qU.useEffect)((() => {
        const UU = window.setTimeout((() => {
          PU(TU)
        }), Math.max(0, TU - Date.now()));
        return () => {
          window.clearTimeout(UU)
        }
      }), [TU]);
      const pU = hU === TU || MU >= TU,
        mU = oU.baf2TransferIsland,
        CU = oU.baf2TransferOwner;
      return (0, kD.jsx)(qV.e, {
        close: RU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, kD.jsxs)("section", {
          ref: ZU,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              children: [(0, kD.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === CU ? ZZ(kU, `${YZ}islandsTransferOwn`, {
                  island: mU
                }) : ZZ(kU, `${YZ}islandsTransfer`, {
                  island: mU,
                  owner: CU
                })
              }), (0, kD.jsx)("p", {
                children: pU ? kU(`${YZ}islandsTransferNow`) : kU(`${YZ}islandsTransferIn`, {
                  time: DD(kU, nU)
                })
              })]
            }), (0, kD.jsx)(RV.i, {
              ariaLabel: kU(`${YZ}islandsClose`),
              onClick: RU
            })]
          }), !pU && (0, kD.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, kD.jsx)("p", {
              className: "Baf2TransferNote",
              children: kU(`${YZ}islandsTransferNote`)
            }), (0, kD.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, kD.jsx)(RV.e, {
                onClick: () => {
                  VU.send(yo, {
                    baf2CoopAction: "stay"
                  }), DU()
                },
                children: kU(`${YZ}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var AZ = yU(1793),
      HZ = yU(1379),
      bZ = yU.n(HZ);
    const xZ = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const NZ = "buildAFactory2Game:",
      zZ = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function vZ(UU, oU, yU) {
      return void 0 === oU ? yU : "string" === typeof oU ? oU : Array.isArray(oU) ? oU.map((oU => "string" === typeof oU ? oU : "translationKey" in oU ? UU(oU.translationKey) : "")).join("") : UU(oU.translationKey)
    }

    function tZ(UU) {
      const oU = {};
      for (const [yU, qU] of Object.entries(null !== UU && void 0 !== UU ? UU : {})) oU[yU] = qU < 0 ? RD(qU) : qU.toLocaleString("en-US");
      return oU
    }

    function gZ(UU, oU) {
      const yU = oU ? "touch" : "mouse";
      return {
        use: UU(`${NZ}lookUse_${yU}`),
        Use: UU(`${NZ}lookUseStart_${yU}`)
      }
    }
    const LZ = (0, qU.memo)((function(UU) {
      let {
        item: oU
      } = UU;
      return (0, kD.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, kD.jsx)(mR.d, {
          itemName: oU,
          amount: 0
        })
      })
    }));

    function IZ(UU) {
      let {
        label: oU,
        percent: yU,
        progress: qU
      } = UU;
      return (0, kD.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, kD.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${oU}: ${qU}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": yU,
          children: (0, kD.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${yU}%`
            }
          })
        }), (0, kD.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: qU
        })]
      })
    }

    function BZ(UU) {
      let {
        chips: oU
      } = UU;
      return (0, kD.jsx)("span", {
        className: "Baf2QuestChips",
        children: oU.map((UU => {
          let [oU, yU, qU] = UU;
          const RU = yU >= qU;
          return (0, kD.jsxs)("span", {
            className: ZR()("Baf2QuestChip", {
              Met: RU
            }),
            children: [(0, kD.jsx)(LZ, {
              item: oU
            }), (0, kD.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: RU ? `\u2713${qU}` : `${yU}/${qU}`
            })]
          }, oU)
        }))
      })
    }

    function jZ(UU, oU) {
      const {
        key: yU,
        params: qU
      } = PU(oU, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return UU(`${NZ}${yU}`, {
        ...qU,
        name: UU(`${NZ}${wU(oU).nameKey}`)
      })
    }

    function SZ(UU) {
      let {
        core: oU,
        t: yU
      } = UU;
      const [qU, RU] = oU, DU = RU > 0 ? Math.floor(100 * qU / RU) : 100;
      return (0, kD.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": yU(`${NZ}questCoreLabel`, {
          have: String(qU),
          need: String(RU)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": DU,
        children: [(0, kD.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: yU(`${NZ}questCore`, {
            percent: String(DU)
          })
        }), (0, kD.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, kD.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${DU}%`
            }
          })
        })]
      })
    }

    function dZ(UU) {
      let {
        rows: oU,
        t: yU
      } = UU;
      const qU = oU.filter((UU => UU.done)).length;
      return (0, kD.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": yU(`${NZ}questStepsProgress`, {
          done: String(qU),
          total: String(oU.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": oU.length,
        "aria-valuenow": qU,
        children: oU.map((UU => (0, kD.jsx)("span", {
          className: ZR()("Baf2QuestSegment", {
            Done: UU.done,
            Current: UU.current
          })
        }, UU.id)))
      })
    }
    const uZ = (0, qU.memo)(EZ, XZ);

    function XZ(UU, oU) {
      const yU = yU => UU.view.itemNames[yU] === oU.view.itemNames[yU];
      return UU.t === oU.t && UU.extra === oU.extra && (null === UU.row.item || yU(UU.row.item)) && UU.row.madeFor.every(yU) && UU.row.also.every(yU) && bZ()(UU.row, oU.row)
    }

    function EZ(UU) {
      let {
        row: oU,
        view: yU,
        t: qU,
        extra: RU
      } = UU;
      const {
        isTouchScreen: DU
      } = (0, VR.q)(["isTouchScreen"]), VU = oU.item ? function(UU, oU, yU) {
        return 1 !== yU && xZ.has(UU) ? hR(oU) : null
      }(oU.key, oU.item, oU.total) : null, kU = VU ? qU(VU) : oU.item ? vZ(qU, yU.itemNames[oU.item], oU.item) : "", MU = oU.also.map((UU => vZ(qU, yU.itemNames[UU], UU))), ZU = MU.join(", "), nU = function(UU, oU) {
        var yU;
        return oU.length < 2 ? null !== (yU = oU[0]) && void 0 !== yU ? yU : "" : UU(`${NZ}listAnd`, {
          rest: oU.slice(0, -1).join(UU(`${NZ}listComma`)),
          last: oU[oU.length - 1]
        })
      }(qU, [kU, ...MU]), TU = qU(`${NZ}${oU.key}`, {
        ...gZ(qU, DU),
        ...tZ(oU.params),
        item: kU,
        also: ZU,
        itemList: nU,
        total: String(oU.total)
      }), [hU, ...PU] = TU.split("\n"), pU = oU.total > 1 && !oU.done && !oU.away;
      return (0, kD.jsxs)("li", {
        className: ZR()("Baf2QuestStep", {
          Done: oU.done,
          Current: oU.current,
          JustFinished: oU.justFinished,
          Away: oU.away
        }),
        children: [!oU.done && null !== oU.item && (0, kD.jsx)(LZ, {
          item: oU.item
        }), (oU.done || null === oU.item) && (0, kD.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: oU.done ? "\u2713" : "\u25cb"
        }), (0, kD.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, kD.jsx)("strong", {
            children: hU
          }), PU.length > 0 && (0, kD.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: PU.join(" ")
          }), !oU.done && oU.madeFor.length > 0 && (0, kD.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: qU("buildAFactory2Game:questRowFor", {
              items: oU.madeFor.map((UU => vZ(qU, yU.itemNames[UU], UU))).join(" \u2192 ")
            })
          }), pU && (0, kD.jsx)(IZ, {
            label: hU,
            percent: Math.round(100 * oU.amount / oU.total),
            progress: `${oU.amount.toLocaleString("en-US")}/${oU.total.toLocaleString("en-US")}`
          }), !oU.done && !oU.away && oU.chips && oU.chips.length > 0 && (0, kD.jsx)(BZ, {
            chips: oU.chips
          }), RU]
        })]
      })
    }
    const WZ = "buildAFactory2Game:",
      cZ = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      iZ = {
        on: `${WZ}tutorialButtonOn`,
        hud: `${WZ}tutorialButtonHud`,
        off: `${WZ}tutorialButtonOff`
      },
      fZ = {
        on: `${WZ}tutorialPickedOn`,
        hud: `${WZ}tutorialPickedHud`,
        off: `${WZ}tutorialPickedOff`
      };
    class Un {
      constructor(UU, oU, yU) {
        this.requests = UU, this.quests = oU, this.toasts = yU
      }
      next() {
        const UU = function(UU) {
            return YU[(YU.indexOf(UU) + 1) % YU.length]
          }(this.quests.get().tutorial),
          oU = this.quests.setTutorial(UU);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: UU,
          baf2TutorialSeq: oU
        }), this.toasts.show({
          baf2ToastText: [(0, BU.te)({
            translationKey: fZ[UU]
          }, BU.O.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function yn(UU, oU) {
      let [yU, qU] = oU;
      return UU(`${NZ}${yU}`, tZ(qU))
    }

    function qn(UU) {
      let [oU, yU] = UU;
      return oU + JSON.stringify(yU)
    }

    function Rn(UU) {
      let {
        goal: oU,
        t: yU
      } = UU;
      return oU ? (0, kD.jsx)("span", {
        className: "Baf2BookGoal",
        children: yU(`${NZ}${oU}`)
      }) : null
    }

    function Dn(UU) {
      let {
        view: oU,
        t: yU
      } = UU;
      if (!oU.name) return null;
      const qU = QR(oU.rows);
      return (0, kD.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, kD.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: yU(`${NZ}currentQuest`)
        }), (0, kD.jsx)("strong", {
          className: "Baf2BookTitle",
          children: yn(yU, oU.name)
        }), (0, kD.jsx)(Rn, {
          goal: oU.goal,
          t: yU
        }), qU.length > 1 && (0, kD.jsx)(dZ, {
          rows: qU,
          t: yU
        }), (0, kD.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: oU.rows.map((UU => (0, kD.jsx)(uZ, {
            row: UU,
            view: oU,
            t: yU
          }, UU.id)))
        }), oU.reward && (0, kD.jsxs)("span", {
          className: "Baf2BookReward",
          children: [yU(`${NZ}questReward`), (0, kD.jsx)(LZ, {
            item: oU.reward
          }), vZ(yU, oU.itemNames[oU.reward], oU.reward)]
        })]
      })
    }

    function Vn(UU) {
      let {
        quest: oU,
        upcoming: yU,
        t: qU
      } = UU;
      return (0, kD.jsxs)("li", {
        className: ZR()("Baf2BookQuest", {
          Done: oU[3],
          Upcoming: yU
        }),
        children: [(0, kD.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: oU[3] ? "\u2713" : "\u25cb"
        }), (0, kD.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, kD.jsx)("strong", {
            className: "Baf2BookTitle",
            children: yn(qU, oU)
          }), (0, kD.jsx)(Rn, {
            goal: oU[2],
            t: qU
          })]
        })]
      })
    }

    function kn(UU) {
      let {
        done: oU,
        total: yU,
        t: qU
      } = UU;
      const RU = yU > 0 ? Math.round(100 * oU / yU) : 0,
        DU = qU(`${NZ}questBookChapterProgress`, {
          done: String(oU),
          total: String(yU)
        });
      return (0, kD.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, kD.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": DU,
          "aria-valuemin": 0,
          "aria-valuemax": yU,
          "aria-valuenow": oU,
          children: (0, kD.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${RU}%`
            }
          })
        }), (0, kD.jsx)("span", {
          className: "Baf2BookProgressText",
          children: DU
        })]
      })
    }

    function Mn(UU) {
      let {
        view: oU,
        tier: yU,
        quests: qU,
        t: RU
      } = UU;
      const DU = yU === oU.tier,
        VU = (null !== qU && void 0 !== qU ? qU : []).filter((UU => !UU[4])),
        kU = (null !== qU && void 0 !== qU ? qU : []).filter((UU => UU[4])),
        MU = VU.filter((UU => UU[3])).length,
        ZU = DU && oU.name ? qn(oU.name) : null,
        nU = VU.findIndex((UU => !UU[3] && qn(UU) === ZU));
      return (0, kD.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, kD.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, kD.jsx)("h3", {
            children: jZ(RU, yU)
          }), VU.length > 0 && (0, kD.jsx)(kn, {
            done: MU,
            total: VU.length,
            t: RU
          }), DU && oU.core && (0, kD.jsx)(SZ, {
            core: oU.core,
            t: RU
          })]
        }), (0, kD.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === qU && DU && (0, kD.jsx)(Dn, {
            view: oU,
            t: RU
          }), VU.map(((UU, yU) => yU === nU ? (0, kD.jsx)(Dn, {
            view: oU,
            t: RU
          }, qn(UU)) : (0, kD.jsx)(Vn, {
            quest: UU,
            upcoming: !UU[3],
            t: RU
          }, qn(UU))))]
        }), DU && oU.side && (0, kD.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, kD.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: RU(`${NZ}questSide`)
          }), (0, kD.jsx)("strong", {
            className: "Baf2BookTitle",
            children: yn(RU, oU.side.name)
          }), (0, kD.jsx)(Rn, {
            goal: oU.side.goal,
            t: RU
          }), (0, kD.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, kD.jsx)(uZ, {
              row: oU.side.row,
              view: oU,
              t: RU
            })
          })]
        }), kU.length > 0 && (0, kD.jsxs)(kD.Fragment, {
          children: [(0, kD.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: RU(`${NZ}questBookSidesDone`)
          }), (0, kD.jsx)("ol", {
            className: "Baf2BookQuests",
            children: kU.map((UU => (0, kD.jsx)(Vn, {
              quest: UU,
              upcoming: !1,
              t: RU
            }, qn(UU))))
          })]
        })]
      })
    }

    function Zn(UU) {
      var oU, yU, DU;
      let {
        store: VU,
        tutorial: kU,
        close: MU
      } = UU;
      const {
        t: ZU
      } = (0, PR.J)(), TU = (0, AZ.l)(sR, VU.get()), hU = null !== (oU = TU.tier) && void 0 !== oU ? oU : 1, [PU, pU] = (0, qU.useState)(null), wU = (null === PU || void 0 === PU ? void 0 : PU.at) === hU ? PU.tier : hU, KU = (0, qU.useRef)(null), FU = null !== TU.chapters;
      (0, qU.useEffect)((() => {
        var UU;
        KU.current && (KU.current.scrollTop = 0);
        const oU = null === (UU = KU.current) || void 0 === UU ? void 0 : UU.querySelector(".Baf2BookQuest.Current");
        if (KU.current && oU) {
          const UU = oU.getBoundingClientRect().bottom - KU.current.getBoundingClientRect().bottom;
          UU > 0 && (KU.current.scrollTop += Math.min(UU, oU.getBoundingClientRect().top - KU.current.getBoundingClientRect().top))
        }
      }), [wU, FU]);
      const eU = null === (yU = TU.chapters) || void 0 === yU ? void 0 : yU.find((UU => {
        let [oU] = UU;
        return oU === wU
      }));
      return (0, kD.jsx)(qV.e, {
        close: MU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, kD.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: zZ,
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: ZU(`${NZ}questBookTitle`)
            }), (0, kD.jsx)(RV.l, {
              className: "Baf2BookTutorialButton",
              disabled: !TU.tutorialKnown,
              ariaLabel: ZU(iZ[TU.tutorial]),
              title: ZU(iZ[TU.tutorial]),
              onClick: () => {
                kU.next()
              },
              children: (0, kD.jsx)(pR.c, {
                name: cZ[TU.tutorial]
              })
            }), (0, kD.jsx)(RV.i, {
              onClick: MU
            })]
          }), (0, kD.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": ZU(`${NZ}questBookChapters`),
            "data-pad-initial-area": !0,
            children: RU.slice(0, nU()).map(((UU, oU) => {
              const yU = oU + 1,
                {
                  kind: qU,
                  short: RU
                } = CU(yU),
                DU = mU(yU, hU),
                VU = DU ? ZU(`${NZ}coreAtomicHidden`) : jZ(ZU, yU);
              return (0, kD.jsx)("li", {
                children: (0, kD.jsx)("button", {
                  type: "button",
                  className: ZR()({
                    Stage: "tier" !== qU,
                    Atomic: "atomic" === qU,
                    Current: yU === hU,
                    Selected: yU === wU
                  }),
                  disabled: yU > hU,
                  "aria-pressed": yU === wU,
                  "aria-label": VU,
                  title: DU ? void 0 : VU,
                  onClick: () => {
                    pU({
                      tier: yU,
                      at: hU
                    })
                  },
                  children: DU ? "?" : RU
                })
              }, UU.nameKey)
            }))
          }), (0, kD.jsxs)("div", {
            ref: KU,
            className: "Baf2BookBody",
            children: [GR(TU) && wU === hU && (0, kD.jsx)("p", {
              className: "Baf2BookEmpty",
              children: ZU(`${NZ}questBookAllDone`)
            }), (0, kD.jsx)(Mn, {
              view: TU,
              tier: wU,
              quests: null !== (DU = null === eU || void 0 === eU ? void 0 : eU[1]) && void 0 !== DU ? DU : null,
              t: ZU
            })]
          })]
        })
      })
    }
    const nn = "buildAFactory2Game:";

    function Tn(UU) {
      let {
        tiers: oU,
        from: yU,
        tier: qU,
        shown: RU,
        OP: DU
      } = UU;
      const {
        t: VU
      } = (0, PR.J)(), kU = oU.map(((UU, oU) => {
        const kU = yU + oU,
          {
            kind: MU,
            short: ZU
          } = CU(kU),
          nU = mU(kU, qU);
        return (0, kD.jsx)("li", {
          children: (0, kD.jsx)("button", {
            type: "button",
            className: ZR()({
              Stage: "tier" !== MU,
              Silhouette: nU,
              Reached: kU <= qU,
              Current: kU === qU,
              Next: kU === qU + 1,
              Selected: kU === RU
            }),
            disabled: nU,
            "aria-pressed": kU === RU,
            "aria-label": nU ? VU(`${nn}coreAtomicHidden`) : void 0,
            title: nU ? void 0 : VU(`${nn}${UU.nameKey}`),
            onClick: () => {
              DU(kU)
            },
            children: nU ? "?" : ZU
          })
        }, UU.nameKey)
      }));
      return (0, kD.jsx)(kD.Fragment, {
        children: kU
      })
    }

    function hn(UU) {
      let {
        id: oU,
        label: yU,
        tiers: qU,
        from: RU,
        ...DU
      } = UU;
      return (0, kD.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, kD.jsx)("span", {
          id: oU,
          className: "Baf2CoreLadderLabel",
          children: yU
        }), (0, kD.jsx)("ol", {
          "aria-labelledby": oU,
          children: (0, kD.jsx)(Tn, {
            ...DU,
            tiers: qU,
            from: RU
          })
        })]
      })
    }

    function Pn(UU) {
      const {
        t: oU
      } = (0, PR.J)(), yU = RU.findIndex((UU => void 0 !== UU.stage)), qU = RU.findIndex((UU => void 0 !== UU.reactorTier)), DU = yU < 0 ? RU : RU.slice(0, yU), VU = yU < 0 ? [] : RU.slice(yU, qU < 0 ? void 0 : qU), MU = qU < 0 || !kU() ? [] : RU.slice(qU);
      return (0, kD.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, kD.jsx)(hn, {
          ...UU,
          id: "baf2CoreTiersLabel",
          label: oU(`${nn}coreTiersLabel`),
          tiers: DU,
          from: 1
        }), VU.length > 0 && (0, kD.jsx)(hn, {
          ...UU,
          id: "baf2CoreStagesLabel",
          label: oU(`${nn}coreStagesLabel`),
          tiers: VU,
          from: yU + 1
        }), MU.length > 0 && (0, kD.jsx)(hn, {
          ...UU,
          id: "baf2CoreAtomicLabel",
          label: oU(`${nn}coreAtomicLabel`),
          tiers: MU,
          from: qU + 1
        })]
      })
    }
    const pn = "buildAFactory2Game:";

    function mn(UU) {
      let {
        item: oU,
        itemNames: yU,
        children: qU
      } = UU;
      return (0, kD.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, kD.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, kD.jsx)(mR.d, {
            itemName: oU,
            amount: 0
          })
        }), (0, kD.jsx)(CR.c, {
          text: yU[oU]
        }), qU]
      })
    }

    function Cn(UU) {
      const oU = new Map;
      for (const {
          block: qU
        }
        of UU.newDeposits) {
        var yU;
        oU.set(qU, (null !== (yU = oU.get(qU)) && void 0 !== yU ? yU : 0) + 1)
      }
      return [...oU]
    }

    function wn(UU) {
      let {
        value: oU,
        label: yU,
        more: qU
      } = UU;
      return (0, kD.jsxs)("li", {
        children: [(0, kD.jsx)("strong", {
          children: oU
        }), (0, kD.jsx)("span", {
          children: yU
        }), qU > 0 && (0, kD.jsxs)("em", {
          children: ["+", qU]
        })]
      })
    }

    function Kn(UU) {
      let {
        items: oU,
        itemNames: yU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)(), [DU, VU] = (0, qU.useState)(null), kU = null !== DU && oU.includes(DU) ? DU : null;
      return (0, kD.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, kD.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: RU(`${pn}coreRewardUnlocks`)
        }), (0, kD.jsx)("ul", {
          children: oU.map((UU => (0, kD.jsx)("li", {
            children: (0, kD.jsx)("button", {
              type: "button",
              className: ZR()("Baf2PanelIcon", {
                Picked: UU === kU
              }),
              title: (0, IR.f)(RU, UU),
              "aria-label": (0, IR.f)(RU, UU),
              "aria-pressed": UU === kU,
              onClick: () => {
                VU(UU === kU ? null : UU)
              },
              children: (0, kD.jsx)(mR.d, {
                itemName: UU,
                amount: 0
              })
            })
          }, UU)))
        }), (0, kD.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== kU && (0, kD.jsxs)(kD.Fragment, {
            children: [(0, kD.jsx)(CR.c, {
              text: yU[kU]
            }), " \xb7 ", (0, kD.jsx)(CR.c, {
              text: yU[JU(kU)]
            })]
          }), null === kU && RU(`${pn}coreRecipeTap`)]
        })]
      })
    }

    function Fn(UU) {
      var oU, yU;
      let {
        def: qU,
        tier: RU,
        itemNames: DU
      } = UU;
      const {
        t: VU
      } = (0, PR.J)(), kU = RU > 1 ? wU(RU - 1) : void 0, MU = Math.round(2 * qU.islandRadius), ZU = kU ? Math.round(2 * kU.islandRadius) : MU, nU = RU >= 3 ? Pq(RU) : null;
      return (0, kD.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, kD.jsxs)("ul", {
          className: ZR()("Baf2CoreStats", {
            Four: null !== nU
          }),
          children: [(0, kD.jsx)(wn, {
            value: `${MU}\xd7${MU}`,
            label: VU(`${pn}coreStatIsland`),
            more: MU - ZU
          }), (0, kD.jsx)(wn, {
            value: String(qU.machineAllowance),
            label: VU(`${pn}coreStatMachines`),
            more: qU.machineAllowance - (null !== (oU = null === kU || void 0 === kU ? void 0 : kU.machineAllowance) && void 0 !== oU ? oU : qU.machineAllowance)
          }), (0, kD.jsx)(wn, {
            value: String(qU.beltAllowance),
            label: VU(`${pn}coreStatBelts`),
            more: qU.beltAllowance - (null !== (yU = null === kU || void 0 === kU ? void 0 : kU.beltAllowance) && void 0 !== yU ? yU : qU.beltAllowance)
          }), null !== nU && (0, kD.jsx)(wn, {
            value: String(nU),
            label: VU(`${pn}coreStatStorage`),
            more: nU - (kU ? Pq(RU - 1) : nU)
          })]
        }), qU.reward && (0, kD.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, kD.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: VU(`${pn}coreRewardItem`)
          }), (0, kD.jsx)(mn, {
            item: qU.reward,
            itemNames: DU
          })]
        }), qU.newDeposits.length > 0 && (0, kD.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, kD.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: VU(qU.newDeposits.length > 1 ? `${pn}coreRewardDeposits` : `${pn}coreRewardDeposit`)
          }), Cn(qU).map((UU => {
            let [oU, yU] = UU;
            return (0, kD.jsx)(mn, {
              item: oU,
              itemNames: DU,
              children: yU > 1 && ` \xd7${yU}`
            }, oU)
          }))]
        }), qU.unlocks.length > 0 && (0, kD.jsx)(Kn, {
          items: qU.unlocks,
          itemNames: DU
        }), (0, kD.jsx)(en, {
          tier: RU
        })]
      })
    }

    function en(UU) {
      let {
        tier: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)(), qU = yR[oU];
      if (!qU) return null;
      const RU = oR(oU, 0, 0).barrierMax !== oR(oU - 1, 0, 0).barrierMax;
      return (0, kD.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, kD.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, kD.jsx)(mR.d, {
            itemName: RU ? Eq.Chestplate : Xq,
            amount: 0
          })
        }), yU(`${pn}gearPerkLine`, {
          perk: yU(`${pn}${qU}`)
        })]
      })
    }

    function sn(UU, oU) {
      return null === UU ? oU : UU.value
    }

    function rn(UU, oU, yU, qU) {
      return null === UU || yU - UU.atMs >= qU ? null : Object.is(UU.value, oU) ? UU.armed ? null : UU : UU.armed ? UU : {
        ...UU,
        armed: !0
      }
    }

    function an(UU, oU) {
      const yU = oU.filter((oU => {
        var yU;
        return !1 !== (null === (yU = UU.get(oU)) || void 0 === yU ? void 0 : yU.value)
      }));
      for (const [qU, RU] of UU) RU.value && !oU.includes(qU) && yU.push(qU);
      return yU
    }

    function On(UU, oU) {
      const [yU, RU] = (0, qU.useState)((() => new Map)), DU = () => {
        RU((oU => function(UU, oU, yU, qU) {
          var RU;
          let DU = null;
          for (const [VU, kU] of UU) {
            const RU = rn(kU, oU(VU), yU, qU);
            RU !== kU && (DU ??= new Map(UU), null === RU ? DU.delete(VU) : DU.set(VU, RU))
          }
          return null !== (RU = DU) && void 0 !== RU ? RU : UU
        }(oU, UU, Date.now(), lR.b)))
      };
      (0, qU.useEffect)((() => {
        DU()
      }), [oU]), (0, qU.useEffect)((() => {
        if (0 === yU.size) return;
        const UU = Math.min(...[...yU.values()].map((UU => UU.atMs))),
          oU = setTimeout(DU, Math.max(0, UU + lR.b - Date.now()) + 1);
        return () => {
          clearTimeout(oU)
        }
      }), [yU, oU]);
      return [yU, (oU, yU) => {
        RU((qU => {
          const RU = new Map(qU);
          return RU.set(oU, function(UU, oU, yU) {
            return {
              value: UU,
              atMs: yU,
              armed: !Object.is(UU, oU)
            }
          }(yU, UU(oU), Date.now())), RU
        }))
      }]
    }
    const Jn = "buildAFactory2Game:";

    function Gn(UU) {
      let {
        message: oU,
        itemNames: yU
      } = UU;
      const RU = CV(),
        {
          t: DU
        } = (0, PR.J)(),
        [VU, kU] = (0, qU.useState)(!1),
        [MU, ZU] = function(UU) {
          const [oU, yU] = On((oU => UU.includes(oU)), UU);
          return [an(oU, UU), yU]
        }(oU.baf2CoreBankPaused),
        nU = new Set(MU),
        TU = [...oU.baf2CoreBanked];
      for (const qU of nU) TU.some((UU => {
        let [oU] = UU;
        return oU === qU
      })) || TU.push([qU, 0]);
      return 0 === TU.length ? null : (0, kD.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, kD.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": VU,
          onClick: () => {
            kU(!VU)
          },
          children: [(0, kD.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: DU(`${Jn}coreBankedLater`)
          }), (0, kD.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: TU.map((UU => {
              let [oU, yU] = UU;
              const qU = nU.has(oU);
              return (0, kD.jsxs)("span", {
                className: ZR()({
                  Paused: qU
                }),
                title: qU ? DU(`${Jn}coreBankPausedTag`) : void 0,
                children: [(0, kD.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, kD.jsx)(mR.d, {
                    itemName: oU,
                    amount: 0
                  })
                }), yU, qU && (0, kD.jsx)(pR.c, {
                  name: "pause"
                })]
              }, oU)
            }))
          }), (0, kD.jsx)(pR.c, {
            name: VU ? "angle-up" : "angle-down"
          })]
        }), VU && (0, kD.jsxs)(kD.Fragment, {
          children: [(0, kD.jsx)("ul", {
            children: TU.map((UU => {
              let [oU, qU] = UU;
              const VU = nU.has(oU);
              return (0, kD.jsxs)("li", {
                children: [(0, kD.jsxs)(mn, {
                  item: oU,
                  itemNames: yU,
                  children: [(0, kD.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: qU
                  }), VU && (0, kD.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: DU(`${Jn}coreBankPausedTag`)
                  })]
                }), (0, kD.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, kD.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === qU,
                    onClick: () => {
                      RU.send(FU, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: oU,
                        baf2CoreAmount: qU
                      })
                    },
                    children: DU(`${Jn}coreTake`)
                  }), (0, kD.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      RU.send(FU, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: oU
                      }), ZU(oU, !VU)
                    },
                    children: DU(VU ? `${Jn}coreBankResume` : `${Jn}coreBankStop`)
                  })]
                })]
              }, oU)
            }))
          }), (0, kD.jsx)("p", {
            className: "Baf2CoreHint",
            children: DU(`${Jn}coreBankNote`)
          })]
        })]
      })
    }
    const Yn = "buildAFactory2Game:";

    function Qn(UU) {
      const oU = Math.max(0, Math.floor(UU));
      return `${Math.floor(oU/60)}:${String(oU%60).padStart(2,"0")}`
    }

    function An(UU) {
      let {
        item: oU
      } = UU;
      return (0, kD.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, kD.jsx)(mR.d, {
          itemName: oU,
          amount: 0
        })
      })
    }

    function Hn() {
      return (0, kD.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, kD.jsx)(pR.c, {
          name: "bolt"
        })
      })
    }

    function bn(UU) {
      let {
        charge: oU,
        hint: yU,
        itemNames: qU
      } = UU;
      const RU = CV(),
        {
          t: DU
        } = (0, PR.J)(),
        [VU, kU, MU, ZU, nU, TU, hU] = oU,
        [PU, pU] = function(UU) {
          var oU;
          const [yU, qU] = On((() => UU), UU);
          return [sn(null !== (oU = yU.get("")) && void 0 !== oU ? oU : null, UU), UU => {
            qU("", UU)
          }]
        }(hU),
        mU = PU === hU ? TU : !PU,
        CU = ZU >= nU,
        wU = VU.find((UU => {
          let [, oU, yU] = UU;
          return yU < .9 * oU
        }));
      let KU = `${Yn}coreChargeWaiting`,
        eU = {};
      return CU ? KU = `${Yn}coreChargeDone` : PU ? KU = `${Yn}coreChargeStopped` : mU && yU ? (KU = `${Yn}${yU[0]}`, eU = {
        item: (0, IR.f)(DU, yU[1])
      }) : mU && wU ? (KU = `${Yn}coreChargeShort`, eU = {
        item: (0, IR.f)(DU, wU[0])
      }) : mU && kU > 0 && !MU ? KU = `${Yn}coreChargePower` : mU && (KU = `${Yn}coreChargeRunning`), (0, kD.jsxs)("div", {
        className: ZR()("Baf2CoreCharge", {
          Waiting: !mU && !CU,
          Done: CU
        }),
        children: [(0, kD.jsxs)("h4", {
          children: [DU(`${Yn}coreChargeTitle`), (0, kD.jsx)("span", {
            children: DU(`${Yn}coreChargeProgress`, {
              done: Qn(ZU),
              need: Qn(nU)
            })
          })]
        }), (0, kD.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, kD.jsx)("div", {
            style: {
              width: 100 * Math.min(ZU, nU) / nU + "%"
            }
          })
        }), (0, kD.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [VU.map((UU => {
            var oU;
            let [yU, RU, VU] = UU;
            const kU = VU >= .9 * RU;
            return (0, kD.jsxs)("li", {
              className: ZR()({
                Done: kU,
                Short: mU && !kU
              }),
              children: [(0, kD.jsx)(An, {
                item: yU
              }), (0, kD.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, kD.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, kD.jsx)(CR.c, {
                    text: null !== (oU = qU[yU]) && void 0 !== oU ? oU : yU
                  }), (0, kD.jsx)("span", {
                    children: DU(`${Yn}coreChargeItem`, {
                      now: String(VU),
                      need: String(RU)
                    })
                  })]
                }), (0, kD.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, kD.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*VU/RU)}%`
                    }
                  })
                })]
              })]
            }, yU)
          })), kU > 0 && (0, kD.jsxs)("li", {
            className: ZR()("Baf2CoreChargePower", {
              Short: mU && !MU
            }),
            children: [(0, kD.jsx)(Hn, {}), (0, kD.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, kD.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, kD.jsx)("span", {
                  children: DU(`${Yn}coreChargePowerRow`, {
                    power: Ro(kU)
                  })
                })
              })
            })]
          })]
        }), (0, kD.jsx)("p", {
          className: "Baf2CoreHint",
          children: DU(KU, eU)
        }), !CU && (mU || PU) && (0, kD.jsx)("button", {
          type: "button",
          className: ZR()("Baf2CoreChargeToggle", {
            Stopped: PU
          }),
          onClick: () => {
            RU.send(FU, {
              baf2CoreAction: "chargePause"
            }), pU(!PU)
          },
          children: DU(PU ? `${Yn}coreChargeRestart` : `${Yn}coreChargeStop`)
        })]
      })
    }

    function xn(UU) {
      let {
        charge: oU,
        reached: yU,
        itemNames: qU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)();
      return (0, kD.jsxs)("div", {
        className: ZR()("Baf2CoreCharge", {
          Done: yU
        }),
        children: [(0, kD.jsxs)("h4", {
          children: [RU(`${Yn}coreChargeTitle`), (0, kD.jsx)("span", {
            children: RU(`${Yn}coreChargeSpecTime`, {
              time: Qn(oU.seconds)
            })
          })]
        }), (0, kD.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [oU.items.map((UU => {
            var oU;
            let {
              item: DU,
              amount: VU
            } = UU;
            return (0, kD.jsxs)("li", {
              className: ZR()({
                Done: yU
              }),
              children: [(0, kD.jsx)(An, {
                item: DU
              }), (0, kD.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, kD.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, kD.jsx)(CR.c, {
                    text: null !== (oU = qU[DU]) && void 0 !== oU ? oU : DU
                  }), (0, kD.jsx)("span", {
                    children: RU(`${Yn}coreChargeSpecItem`, {
                      need: String(VU)
                    })
                  })]
                })
              })]
            }, DU)
          })), oU.powerPerS > 0 && (0, kD.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, kD.jsx)(Hn, {}), (0, kD.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, kD.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, kD.jsx)("span", {
                  children: RU(`${Yn}coreChargePowerRow`, {
                    power: Ro(oU.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Nn = "buildAFactory2Game:";

    function zn(UU) {
      let {
        def: oU,
        reached: yU,
        banked: qU,
        itemNames: RU
      } = UU;
      const {
        t: DU
      } = (0, PR.J)();
      return (0, kD.jsx)("ul", {
        className: "Baf2CoreCost",
        children: oU.cost.map((UU => {
          let {
            item: oU,
            amount: VU
          } = UU;
          const kU = yU ? 0 : qU(oU);
          return (0, kD.jsx)("li", {
            children: (0, kD.jsx)(mn, {
              item: oU,
              itemNames: RU,
              children: (0, kD.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: kU > 0 ? DU(`${Nn}coreBankedFor`, {
                  amount: String(kU),
                  total: String(VU)
                }) : `\xd7${VU}`
              })
            })
          }, oU)
        }))
      })
    }

    function vn(UU, oU) {
      if (oU >= nU()) return UU(`${Nn}coreMaxTier`);
      const yU = ZU[oU + 1];
      return yU && !yU.startsWith("upgradeCore") ? UU(`${Nn}coreGateQuest`, {
        quest: UU(`${Nn}quest_${yU}`)
      }) : UU(`${Nn}coreGateClosed`)
    }

    function tn() {
      const {
        t: UU
      } = (0, PR.J)(), oU = CV(), yU = (0, qU.useRef)(null), RU = (0, qU.useRef)(Date.now());
      return lZ(!0, yU), (0, kD.jsx)("div", {
        ref: yU,
        className: "Baf2CoreGrow",
        children: (0, kD.jsx)(RV.l, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - RU.current >= 600 && oU.send(FU, {
              baf2CoreAction: "submit"
            })
          },
          children: UU(`${Nn}coreGrow`)
        })
      })
    }

    function gn(UU) {
      let {
        message: oU,
        itemNames: yU,
        next: qU
      } = UU;
      const RU = CV(),
        {
          t: DU
        } = (0, PR.J)(),
        VU = oU.baf2CoreTier,
        kU = oU.baf2CoreReady,
        MU = oU.baf2CoreNeeds.filter((UU => {
          let [, oU, yU, qU] = UU;
          return qU > 0 && oU < yU
        })),
        ZU = oU.baf2CoreNeeds.every((UU => {
          let [, oU, yU] = UU;
          return oU >= yU
        })),
        nU = oU.baf2CoreKeep;
      return (0, kD.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, kD.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [kU && (0, kD.jsx)(tn, {}), (0, kD.jsx)("h3", {
            children: DU(`${Nn}coreBring`)
          }), (0, kD.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: oU.baf2CoreNeeds.map((UU => {
              let [oU, qU, VU, kU] = UU;
              return (0, kD.jsxs)("li", {
                className: ZR()({
                  Done: qU >= VU
                }),
                children: [(0, kD.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, kD.jsx)(mR.d, {
                    itemName: oU,
                    amount: 0
                  })
                }), (0, kD.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, kD.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, kD.jsx)(CR.c, {
                      text: yU[oU]
                    }), (0, kD.jsxs)("span", {
                      children: [qU, "/", VU]
                    })]
                  }), (0, kD.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, kD.jsx)("div", {
                      style: {
                        width: 100 * qU / VU + "%"
                      }
                    }), kU > 0 && (0, kD.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * kU / VU + "%"
                      }
                    })]
                  })]
                }), kU > 0 && qU < VU && (0, kD.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    RU.send(FU, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: oU
                    })
                  },
                  children: DU(`${Nn}coreDeposit`, {
                    amount: String(kU)
                  })
                })]
              }, oU)
            }))
          }), oU.baf2CoreCharge && (0, kD.jsx)(bn, {
            charge: oU.baf2CoreCharge,
            hint: oU.baf2CoreChargeHint,
            itemNames: yU
          }), !kU && MU.length > 1 && (0, kD.jsx)(RV.l, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              RU.send(FU, {
                baf2CoreAction: "submit"
              })
            },
            children: DU(`${Nn}coreHandOver`)
          }), !kU && void 0 !== nU && (0, kD.jsx)("p", {
            className: "Baf2CoreHint",
            children: DU(`${Nn}coreKeepRest`, {
              item: (0, IR.f)(DU, nU)
            })
          }), !kU && !ZU && 0 === MU.length && void 0 === nU && (0, kD.jsx)("p", {
            className: "Baf2CoreHint",
            children: DU(`${Nn}coreNothingHeld`)
          }), (0, kD.jsx)(Gn, {
            message: oU,
            itemNames: yU
          })]
        }), (0, kD.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, kD.jsx)("h3", {
            children: DU(`${Nn}coreRewards`)
          }), (0, kD.jsx)(Fn, {
            def: qU,
            tier: VU + 1,
            itemNames: yU
          })]
        })]
      })
    }

    function Ln(UU) {
      let {
        message: oU,
        itemNames: yU,
        shown: qU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)(), DU = oU.baf2CoreTier, VU = wU(qU), kU = qU <= DU, MU = new Map(oU.baf2CoreBanked), ZU = !KU(DU, eU(oU)) && qU === DU;
      return (0, kD.jsxs)("div", {
        className: ZR()("Baf2CoreBody", {
          Locked: !kU
        }),
        children: [(0, kD.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, kD.jsx)("h3", {
            children: RU(kU ? `${Nn}coreItTook` : `${Nn}coreItNeeds`)
          }), 0 === VU.cost.length && (0, kD.jsx)("p", {
            className: "Baf2CoreHint",
            children: RU(`${Nn}coreTierStart`)
          }), VU.cost.length > 0 && (0, kD.jsx)(zn, {
            def: VU,
            reached: kU,
            banked: UU => {
              var oU;
              return function(UU, oU, yU, qU) {
                let RU = UU;
                for (let VU = oU + 2; VU <= yU; VU++) {
                  var DU;
                  const UU = wU(VU).cost.find((UU => UU.item === qU)),
                    oU = Math.min(RU, null !== (DU = null === UU || void 0 === UU ? void 0 : UU.amount) && void 0 !== DU ? DU : 0);
                  if (VU === yU) return oU;
                  RU -= oU
                }
                return 0
              }(null !== (oU = MU.get(UU)) && void 0 !== oU ? oU : 0, DU, qU, UU)
            },
            itemNames: yU
          }), VU.charge && (0, kD.jsx)(xn, {
            charge: VU.charge,
            reached: kU,
            itemNames: yU
          }), ZU && (0, kD.jsxs)(kD.Fragment, {
            children: [(0, kD.jsx)("p", {
              className: "Baf2CoreHint",
              children: vn(RU, DU)
            }), (0, kD.jsx)(Gn, {
              message: oU,
              itemNames: yU
            })]
          })]
        }), (0, kD.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, kD.jsx)("h3", {
            children: RU(kU ? `${Nn}coreGave` : `${Nn}coreLockedRewards`)
          }), (0, kD.jsx)(Fn, {
            def: VU,
            tier: qU,
            itemNames: yU
          })]
        })]
      })
    }

    function In(UU, oU) {
      const {
        key: yU,
        params: qU
      } = PU(oU - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return UU(`${Nn}${yU}`, qU)
    }
    const Bn = "buildAFactory2Game:",
      jn = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Sn = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function dn(UU) {
      let {
        view: oU,
        close: yU,
        askIslands: RU
      } = UU;
      const {
        t: DU
      } = (0, PR.J)(), [VU, kU] = (0, qU.useState)(!1);
      (0, qU.useEffect)((() => {
        if (!VU) return;
        const UU = window.setTimeout((() => {
          kU(!1)
        }), lR.b);
        return () => {
          window.clearTimeout(UU)
        }
      }), [VU]);
      const {
        message: MU,
        itemNames: ZU
      } = oU, nU = MU.baf2CoreTier, TU = wU(nU), hU = KU(nU, eU(MU)), [mU, CU] = MU.baf2CoreMachines, [FU, lU] = MU.baf2CoreBelts, sU = MU.baf2CoreStorage, rU = MU.baf2CoreReady, [aU, OU] = (0, qU.useState)(null), JU = (null === aU || void 0 === aU ? void 0 : aU.at) === nU && aU.ready === rU ? aU.tier : hU ? nU + 1 : nU;
      let GU = "coreTierLocked";
      JU <= nU ? GU = "coreTierReached" : JU === nU + 1 && (GU = "coreTierNext");
      const YU = DU(`${Bn}${wU(JU).nameKey}`),
        QU = JU === nU + 1 ? hU : null,
        AU = PU(JU, {
          tier: GU,
          stage: jn[GU],
          atomic: Sn[GU]
        }),
        HU = DU(`${Bn}${AU.key}`, {
          ...AU.params,
          name: YU
        }),
        bU = PU(nU, pU),
        xU = DU(`${Bn}${bU.key}`, {
          ...bU.params,
          name: DU(`${Bn}${TU.nameKey}`)
        });
      return (0, kD.jsx)(qV.e, {
        close: yU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, kD.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              children: [(0, kD.jsx)("h2", {
                id: "baf2CoreTitle",
                children: DU(`${Bn}coreTitle`)
              }), void 0 !== MU.baf2CoreIslandName && (0, kD.jsx)("p", {
                className: "Baf2CoreIsland",
                children: MU.baf2CoreIslandName
              }), (0, kD.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, kD.jsx)("span", {
                  children: xU
                }), (0, kD.jsx)("span", {
                  className: ZR()({
                    Full: mU >= CU
                  }),
                  children: DU(`${Bn}coreMachineCount`, {
                    amount: String(mU),
                    total: String(CU)
                  })
                }), (0, kD.jsx)("span", {
                  className: ZR()({
                    Full: FU >= lU
                  }),
                  children: DU(`${Bn}coreBeltCount`, {
                    amount: String(FU),
                    total: String(lU)
                  })
                }), void 0 !== sU && (0, kD.jsx)("span", {
                  className: ZR()({
                    Full: sU[0] >= sU[1]
                  }),
                  children: DU(`${Bn}coreStorageCount`, {
                    amount: String(sU[0]),
                    total: String(sU[1])
                  })
                })]
              })]
            }), (0, kD.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [MU.baf2CoreIslands && (0, kD.jsx)(RV.e, {
                className: "Baf2CoreIslandsButton",
                disabled: VU,
                onClick: () => {
                  kU(!0), RU()
                },
                children: DU(`${Bn}islandsOpenButton`)
              }), (0, kD.jsx)(RV.i, {
                onClick: yU
              })]
            })]
          }), (0, kD.jsx)(Pn, {
            tier: nU,
            shown: JU,
            OP: UU => {
              OU({
                tier: UU,
                at: nU,
                ready: rU
              })
            }
          }), (0, kD.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [HU, JU > nU + 1 && (0, kD.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: In(DU, JU)
            })]
          }), 6 === JU && JU > nU && (0, kD.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: DU(`${Bn}coreStagesNote`)
          }), 11 === JU && JU > nU && (0, kD.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: DU(`${Bn}coreAtomicNote`)
          }), QU && (0, kD.jsx)(gn, {
            message: MU,
            itemNames: ZU,
            next: QU
          }), !QU && (0, kD.jsx)(Ln, {
            message: MU,
            itemNames: ZU,
            shown: JU
          })]
        })
      })
    }
    const un = {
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
    const Xn = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: dR,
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

    function En(UU) {
      return UU.baf2DropCometOreOnly ? "dropCometOre" : UU.baf2DropCometIsotope ? "seed" === UU.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Wn(UU) {
      let {
        message: oU,
        quests: yU,
        close: RU,
        leave: DU
      } = UU;
      const VU = CV(),
        {
          t: kU
        } = (0, PR.J)(),
        MU = (0, AZ.l)(sR, yU.get()),
        ZU = function(UU) {
          var oU;
          if (!QU(UU.tutorial)) return null;
          const yU = UU.rows.find((UU => UU.current)),
            qU = yU ? un[yU.key] : void 0;
          return null !== (oU = null !== qU && void 0 !== qU ? qU : UU.side ? un[UU.side.row.key] : void 0) && void 0 !== oU ? oU : null
        }(MU),
        nU = null === MU.tier || ER(MU.tier),
        TU = nU ? Xn : Xn.filter((UU => {
          let {
            item: oU
          } = UU;
          return oU !== dR
        })),
        [hU, PU] = (0, qU.useState)(null),
        pU = null !== hU && void 0 !== hU ? hU : !oU.baf2DropFoundSalvage && nU,
        mU = oU.baf2DropRuinDistance,
        CU = oU.baf2DropComet,
        wU = oU.baf2DropOldWorks,
        KU = oU.baf2DropGrove,
        FU = function(UU) {
          return 2 + Number(void 0 !== UU.baf2DropComet) + Number(!!UU.baf2DropOwedComet || void 0 !== UU.baf2DropOwedWaitMinutes) + Number(void 0 !== UU.baf2DropDigDistance) + Number(void 0 !== UU.baf2DropOldWorks) + Number(void 0 !== UU.baf2DropGrove)
        }(oU),
        eU = UU => {
          VU.send("baf2Drop", {
            baf2DropTo: UU
          }), DU()
        };
      let lU = kU("buildAFactory2Game:dropRuinNone");
      if (null !== mU) {
        let UU = oU.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        oU.baf2DropRuinOldWorks && (UU = "dropRuinOldWorks");
        const yU = void 0 === oU.baf2DropRuinCluster ? kU("buildAFactory2Game:dropRuinOpen") : kU("buildAFactory2Game:dropRuinCluster", {
          count: String(oU.baf2DropRuinCluster)
        });
        lU = `${kU(`buildAFactory2Game:${UU}`,{distance:String(mU)})} ${yU}`
      }
      let sU = kU("buildAFactory2Game:dropBelowDescription");
      void 0 !== oU.baf2DropBelowLook && (sU = kU("buildAFactory2Game:dropBelowLook", {
        look: kU(oU.baf2DropBelowLook)
      }));
      const rU = "buildAFactory2Game:wildsRegion_survivorGrove" === oU.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        aU = DD(kU, 60 * function(UU) {
          const [oU, yU] = (0, qU.useState)((() => Date.now())), [RU, DU] = (0, qU.useState)(oU);
          return (0, qU.useEffect)((() => {
            const UU = Date.now();
            yU(UU), DU(UU)
          }), [UU]), (0, qU.useEffect)((() => {
            const UU = window.setInterval((() => {
              DU(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(UU)
            }
          }), []), Math.max(1, UU.baf2DropRenewMinutes - Math.floor((RU - oU) / 6e4))
        }(oU)),
        OU = function(UU, oU, yU) {
          return "ruin" === UU && !yU || "owed" === UU && !oU.baf2DropOwedComet ? null : UU
        }(ZU, oU, null !== mU),
        JU = function(UU) {
          for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
          return ZR()("Baf2DropTile", ...yU, {
            Wanted: OU === UU
          })
        };
      return (0, kD.jsx)(qV.e, {
        close: RU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, kD.jsxs)("section", {
          className: ZR()("Baf2Panel Baf2DropMap", {
            Many: FU >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              children: [(0, kD.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: kU("buildAFactory2Game:dropMapTitle")
              }), (0, kD.jsx)("p", {
                children: kU("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, kD.jsx)(RV.i, {
              onClick: RU
            })]
          }), (0, kD.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== CU && (0, kD.jsxs)(RV.y, {
              className: JU("comet", "Baf2DropComet"),
              onClick: () => {
                eU("comet")
              },
              children: [(0, kD.jsx)("strong", {
                children: kU("buildAFactory2Game:dropComet")
              }), (0, kD.jsx)("span", {
                children: kU(`buildAFactory2Game:${En(oU)}`, {
                  distance: String(CU)
                })
              })]
            }), oU.baf2DropOwedComet && (0, kD.jsxs)(RV.y, {
              className: JU("owed", "Baf2DropComet"),
              onClick: () => {
                eU("owed")
              },
              children: [(0, kD.jsx)("strong", {
                children: kU("buildAFactory2Game:dropOwedComet")
              }), (0, kD.jsx)("span", {
                children: oU.baf2DropOwedIsotope ? kU("buildAFactory2Game:dropOwedIsotopeDescription") : kU("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== oU.baf2DropOwedWaitMinutes && (0, kD.jsxs)(RV.y, {
              className: JU("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, kD.jsx)("strong", {
                children: kU("buildAFactory2Game:dropOwedComet")
              }), (0, kD.jsx)("span", {
                children: kU("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(oU.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, kD.jsxs)(RV.e, {
              className: JU("below"),
              onClick: () => {
                eU("below")
              },
              children: [(0, kD.jsx)("strong", {
                children: kU("buildAFactory2Game:dropBelow")
              }), (0, kD.jsx)("span", {
                children: sU
              })]
            }), void 0 !== oU.baf2DropDigDistance && (0, kD.jsxs)(RV.q, {
              className: JU("dig"),
              onClick: () => {
                eU("dig")
              },
              children: [(0, kD.jsx)("strong", {
                children: kU("buildAFactory2Game:dropDig")
              }), (0, kD.jsx)("span", {
                children: kU("buildAFactory2Game:dropDigDescription", {
                  distance: String(oU.baf2DropDigDistance),
                  y: RD(oU.baf2DropDigY)
                })
              })]
            }), void 0 !== KU && (0, kD.jsxs)(RV.q, {
              className: JU("grove", "Baf2DropGrove"),
              onClick: () => {
                eU("grove")
              },
              children: [(0, kD.jsx)("strong", {
                children: kU("buildAFactory2Game:dropGrove")
              }), (0, kD.jsx)("span", {
                children: kU(`buildAFactory2Game:${rU}`, {
                  distance: String(KU)
                })
              })]
            }), (0, kD.jsxs)(RV.l, {
              className: JU("ruin"),
              disabled: null === mU,
              onClick: () => {
                eU("ruin")
              },
              children: [(0, kD.jsx)("strong", {
                children: kU("buildAFactory2Game:dropRuin")
              }), (0, kD.jsx)("span", {
                children: lU
              })]
            }), void 0 !== wU && (0, kD.jsxs)(RV.L, {
              className: JU("works"),
              onClick: () => {
                eU("works")
              },
              children: [(0, kD.jsx)("strong", {
                children: kU("buildAFactory2Game:dropOldWorks")
              }), (0, kD.jsx)("span", {
                children: kU("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(wU)
                })
              })]
            })]
          }), (0, kD.jsx)("p", {
            className: "Baf2DropRenew",
            children: kU("buildAFactory2Game:dropRenew", {
              time: aU
            })
          }), (0, kD.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: pU,
            onToggle: UU => {
              UU.currentTarget.open !== pU && PU(UU.currentTarget.open)
            },
            children: [(0, kD.jsx)("summary", {
              children: kU("buildAFactory2Game:dropSalvageWhat")
            }), (0, kD.jsx)("p", {
              children: kU("buildAFactory2Game:dropSalvageIntro")
            }), (0, kD.jsx)("ul", {
              children: TU.map((UU => {
                let {
                  item: oU,
                  nameKey: yU,
                  useKey: qU,
                  params: RU
                } = UU;
                return (0, kD.jsxs)("li", {
                  children: [(0, kD.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, kD.jsx)(mR.d, {
                      itemName: oU,
                      amount: 0
                    })
                  }), (0, kD.jsxs)("span", {
                    children: [(0, kD.jsx)("strong", {
                      children: kU(yU)
                    }), ": ", kU(qU, RU)]
                  })]
                }, oU)
              }))
            })]
          })]
        })
      })
    }
    const cn = "buildAFactory2Game:";

    function fn(UU, oU) {
      return UU.sendIslandEdit(yo, {
        baf2CoopAction: "leave",
        baf2IslandId: oU.baf2IslandId
      })
    }

    function UT(UU) {
      let {
        card: oU,
        canRename: yU,
        done: RU,
        t: DU
      } = UU;
      const VU = CV(),
        [kU, MU] = (0, qU.useState)(oU.baf2IslandName),
        ZU = cM(kU),
        nU = "" === ZU || iM(ZU),
        TU = () => {
          !nU && yU && (ZU !== oU.baf2IslandName ? RU(VU.sendIslandEdit(oo, {
            baf2IslandsAction: "rename",
            baf2IslandId: oU.baf2IslandId,
            baf2IslandName: ZU
          })) : RU(null))
        },
        hU = () => {
          RU(null)
        };
      return (0, kD.jsxs)("div", {
        className: "Baf2IslandForm",
        ...FZ(hU),
        children: [(0, kD.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [DU(`${cn}islandsRenameLabel`), (0, kD.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: kU,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: eZ,
            onChange: UU => {
              MU(UU.target.value)
            },
            ...KZ(TU, hU)
          })]
        }), "" === ZU && (0, kD.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: DU(`${cn}islandsRenameEmpty`)
        }), iM(ZU) && (0, kD.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: DU(`${cn}islandsNameReserved`)
        }), (0, kD.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, kD.jsx)(RV.q, {
            disabled: nU || !yU,
            onClick: TU,
            children: DU(`${cn}islandsRenameSave`)
          }), (0, kD.jsx)(RV.e, {
            onClick: hU,
            children: DU(`${cn}islandsCancel`)
          })]
        })]
      })
    }

    function oT(UU) {
      let {
        card: oU,
        canDelete: yU,
        done: RU,
        t: DU
      } = UU;
      const VU = CV(),
        [kU, MU] = (0, qU.useState)(""),
        ZU = function(UU, oU) {
          return cM(UU).toLowerCase() === cM(oU).toLowerCase()
        }(kU, oU.baf2IslandName),
        nU = () => {
          ZU && yU && RU(VU.sendIslandEdit(oo, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: oU.baf2IslandId
          }))
        },
        TU = () => {
          RU(null)
        },
        hU = MZ("name"),
        [PU, pU = ""] = DU(`${cn}islandsDeleteConfirm`, {
          name: hU
        }).split(hU);
      return (0, kD.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...FZ(TU),
        children: [(0, kD.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, kD.jsxs)("span", {
            children: [PU, (0, kD.jsx)("strong", {
              children: oU.baf2IslandName
            }), pU]
          }), (0, kD.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: kU,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: eZ,
            onChange: UU => {
              MU(UU.target.value)
            },
            ...KZ(nU, TU)
          })]
        }), pZ(oU) && (0, kD.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: DU(`${cn}islandsDeleteLeftBack`)
        }), (0, kD.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, kD.jsx)(RV.L, {
            disabled: !ZU || !yU,
            onClick: nU,
            children: DU(`${cn}islandsDeleteForGood`)
          }), (0, kD.jsx)(RV.e, {
            onClick: TU,
            children: DU(`${cn}islandsCancel`)
          })]
        })]
      })
    }

    function yT(UU) {
      let {
        members: oU,
        t: yU
      } = UU;
      const qU = oU.length;
      return (0, kD.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, kD.jsxs)("span", {
          children: [1 === qU ? yU(`${cn}islandsPlayersOne`) : yU(`${cn}islandsPlayers`, {
            count: String(qU)
          }), " "]
        }), oU.map(((UU, oU) => (0, kD.jsxs)("span", {
          className: ZR()("Baf2IslandMember", {
            Here: UU.baf2MemberHere
          }),
          title: UU.baf2MemberHere ? yU(`${cn}islandsPlayerHere`) : void 0,
          children: [UU.baf2MemberName, oU < qU - 1 ? ", " : ""]
        }, UU.baf2MemberKey)))]
      })
    }

    function qT(UU) {
      let {
        card: oU,
        answered: yU,
        nowMs: RU,
        t: DU
      } = UU;
      const VU = CV(),
        [kU, MU] = (0, qU.useState)(new Map),
        ZU = pZ(oU);
      if (!ZU) return null;
      return (0, kD.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, kD.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: DU(`${cn}islandsLeftTitle`)
        }), (0, kD.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: ZU.left.map((UU => {
            const qU = UU.baf2LeftKey,
              nU = CZ(kU.get(qU), yU, RU),
              TU = function(UU) {
                return 1 === UU ? [`${uM}islandsLeftItemsOne`] : [`${uM}islandsLeftItems`, {
                  count: String(UU)
                }]
              }(UU.baf2LeftItems);
            return (0, kD.jsx)("li", {
              className: ZR()("Baf2IslandPerson", {
                Pending: nU
              }),
              children: (0, kD.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, kD.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: UU.baf2LeftName
                }), (0, kD.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: DU(TU[0], TU[1])
                }), ZU.claim && (0, kD.jsx)(RV.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: nU,
                  onClick: () => {
                    (UU => {
                      const yU = VU.sendIslandEdit(yo, {
                        baf2CoopAction: "claim",
                        baf2IslandId: oU.baf2IslandId,
                        baf2LeftKey: UU
                      });
                      MU((oU => new Map(oU).set(UU, {
                        atMs: Date.now(),
                        answer: yU
                      })))
                    })(qU)
                  },
                  children: DU(`${cn}islandsClaim`)
                })]
              })
            }, qU)
          }))
        }), ZU.goThere && (0, kD.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: DU(`${cn}islandsClaimGoThere`)
        })]
      })
    }

    function RT(UU) {
      let {
        card: oU,
        view: yU,
        blocked: RU,
        maxIslands: DU,
        answered: VU,
        nowMs: kU,
        done: MU,
        openSocial: ZU,
        t: nU
      } = UU;
      const TU = CV(),
        [hU, PU] = (0, qU.useState)(new Map),
        [pU, mU] = (0, qU.useState)(new Map),
        [CU, wU] = (0, qU.useState)(null),
        KU = (0, qU.useRef)(null);
      aZ(KU);
      const FU = oU.baf2IslandId,
        eU = oU.baf2IslandCoop,
        lU = null !== eU && void 0 !== eU && eU.baf2CoopMembers.some((UU => UU.baf2MemberKey === CU)) ? CU : null,
        sU = function(UU, oU) {
          const yU = UU.baf2IslandCoop;
          return yU && mZ(yU) || null !== oU ? void 0 : UU.baf2IslandInvitable
        }(oU, RU),
        rU = function(UU, oU) {
          const yU = UU.baf2IslandCoop;
          return yU && mZ(yU) ? {
            key: `${uM}islandsCoopFull`,
            params: {
              max: String(yU.baf2CoopMax)
            }
          } : void 0 !== UU.baf2IslandInvitable && null === oU || yU && !yU.baf2CoopManageHere ? null : "degraded" === oU || "stuck" === oU ? {
            key: `${uM}islandsInviteNotLoaded`
          } : null === oU || function(UU) {
            return "notHome" === UU || "wilds" === UU || "visiting" === UU
          }(oU) || yZ(oU) ? {
            key: `${uM}islandsInviteGoThere`
          } : {
            key: `${uM}islandsInviteBusy`
          }
        }(oU, RU),
        aU = () => {
          var UU;
          wU(null), null === (UU = KU.current) || void 0 === UU || UU.focus()
        };
      return (0, kD.jsxs)("div", {
        ref: KU,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...FZ(null === lU ? MU : aU),
        children: [eU && (0, kD.jsxs)(kD.Fragment, {
          children: [(0, kD.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: nU(`${cn}islandsPlayersTitle`, {
              count: String(eU.baf2CoopMembers.length),
              max: String(eU.baf2CoopMax)
            })
          }), (0, kD.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: eU.baf2CoopMembers.map(((UU, oU) => {
              const qU = UU.baf2MemberKey,
                RU = CZ(hU.get(qU), VU, kU);
              return (0, kD.jsxs)("li", {
                className: ZR()("Baf2IslandPerson", {
                  Pending: RU
                }),
                children: [(0, kD.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, kD.jsx)("span", {
                    className: ZR()("Baf2IslandPersonName", {
                      Here: UU.baf2MemberHere
                    }),
                    children: UU.baf2MemberName
                  }), UU.baf2MemberHere && (0, kD.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: nU(`${cn}islandsPlayerHere`)
                  }), 0 === oU && (0, kD.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: nU(`${cn}islandsPlayerOwner`)
                  }), yU.remove && oU > 0 && !RU && lU !== qU && (0, kD.jsx)(RV.N, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var UU;
                      wU(qU), null === (UU = KU.current) || void 0 === UU || UU.focus()
                    },
                    children: nU(`${cn}islandsRemove`)
                  })]
                }), lU === qU && (0, kD.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, kD.jsx)("p", {
                    children: ZZ(nU, `${cn}islandsRemoveConfirm`, {
                      player: UU.baf2MemberName
                    })
                  }), (0, kD.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, kD.jsx)(RV.L, {
                      onClick: () => {
                        (UU => {
                          const oU = TU.sendIslandEdit(yo, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: FU,
                            baf2MemberKey: UU.baf2MemberKey
                          });
                          PU((yU => new Map(yU).set(UU.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: oU
                          }))), aU()
                        })(UU)
                      },
                      children: nU(`${cn}islandsRemoveYes`)
                    }), (0, kD.jsx)(RV.e, {
                      onClick: aU,
                      children: nU(`${cn}islandsCancel`)
                    })]
                  })]
                })]
              }, qU)
            }))
          })]
        }), (void 0 !== sU || null !== rU) && (0, kD.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: nU(`${cn}islandsInviteTitle`)
        }), !eU && (void 0 !== sU || null !== rU) && (0, kD.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: nU(`${cn}islandsInviteShareNote`)
        }), 0 === (null === sU || void 0 === sU ? void 0 : sU.length) && (0, kD.jsx)(DT, {
          openSocial: ZU,
          t: nU
        }), void 0 !== sU && sU.length > 0 && (0, kD.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: sU.map((UU => {
            const oU = !0 === UU.baf2InvitableSent || CZ(pU.get(UU.baf2InvitableId), VU, kU);
            return (0, kD.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, kD.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, kD.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: UU.baf2InvitableName
                }), UU.baf2InvitableFull && !oU && (0, kD.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: nU(`${cn}islandsInviteTheirFull`, {
                    max: String(DU)
                  })
                }), (oU || !UU.baf2InvitableFull) && (0, kD.jsx)(RV.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: oU,
                  onClick: () => {
                    (UU => {
                      const oU = TU.sendIslandEdit(yo, {
                        baf2CoopAction: "invite",
                        baf2IslandId: FU,
                        baf2InvitableId: UU
                      });
                      mU((yU => new Map(yU).set(UU, {
                        atMs: Date.now(),
                        answer: oU
                      })))
                    })(UU.baf2InvitableId)
                  },
                  children: nU(oU ? `${cn}islandsInvited` : `${cn}islandsInvite`)
                })]
              })
            }, UU.baf2InvitableId)
          }))
        }), rU && (0, kD.jsx)(GZ, {
          note: rU,
          t: nU
        }), (0, kD.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, kD.jsx)(RV.e, {
            onClick: MU,
            children: nU(`${cn}islandsDone`)
          })
        })]
      })
    }

    function DT(UU) {
      let {
        openSocial: oU,
        t: yU
      } = UU;
      return (0, kD.jsxs)(kD.Fragment, {
        children: [(0, kD.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: yU(oU ? `${cn}islandsInviteNobody` : `${cn}islandsInviteNobodyGuest`)
        }), oU && (0, kD.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, kD.jsx)(RV.e, {
            onClick: oU,
            children: yU("socialBar:social")
          })
        })]
      })
    }

    function VT(UU) {
      let {
        className: oU,
        text: yU,
        ConfirmButton: RU,
        confirmLabel: DU,
        canConfirm: VU,
        send: kU,
        done: MU,
        t: ZU
      } = UU;
      const nU = (0, qU.useRef)(null);
      aZ(nU);
      const TU = () => {
        MU(null)
      };
      return (0, kD.jsxs)("div", {
        ref: nU,
        tabIndex: -1,
        className: ZR()("Baf2IslandForm", oU),
        ...FZ(TU),
        children: [(0, kD.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: yU
        }), (0, kD.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, kD.jsx)(RU, {
            disabled: !VU,
            onClick: () => {
              VU && MU(kU())
            },
            children: DU
          }), (0, kD.jsx)(RV.e, {
            onClick: TU,
            children: ZU(`${cn}islandsCancel`)
          })]
        })]
      })
    }

    function kT(UU) {
      return "hidden" !== UU
    }

    function MT(UU) {
      var oU, yU;
      let {
        card: RU,
        keepOwn: DU,
        blocked: VU,
        maxIslands: kU,
        serverNowMs: MU,
        nowMs: ZU,
        actions: nU,
        full: TU,
        waits: hU,
        answered: PU,
        mode: pU,
        setMode: mU,
        pending: CU,
        onSent: wU,
        switchTo: KU,
        leave: FU,
        coopOn: eU,
        openSocial: lU,
        t: sU
      } = UU;
      const rU = CV(),
        aU = RU.baf2IslandActive,
        OU = aU ? null : function(UU, oU) {
          if (UU <= 0) return null;
          const yU = oU - UU;
          if (yU < UD) return [`${uM}islandsPlayedJustNow`];
          if (yU < XM) return [`${uM}islandsPlayedMinutes`, {
            minutes: String(Math.floor(yU / UD))
          }];
          if (yU < EM) return [`${uM}islandsPlayedHours`, {
            hours: String(Math.floor(yU / XM))
          }];
          const qU = Math.floor(yU / EM);
          return 1 === qU ? [`${uM}islandsPlayedDay`] : [`${uM}islandsPlayedDays`, {
            days: String(qU)
          }]
        }(RU.baf2IslandLastPlayedMs, MU),
        JU = void 0 === (GU = RU.baf2IslandItems) ? null : 0 === GU ? [`${uM}islandsItemsNone`] : 1 === GU ? [`${uM}islandsItemsOne`] : [`${uM}islandsItems`, {
          count: String(GU)
        }];
      var GU;
      const YU = function(UU) {
          return UU ? 1 === UU ? [`${uM}islandsWaitingOne`] : [`${uM}islandsWaiting`, {
            count: String(UU)
          }] : null
        }(RU.baf2IslandWaiting),
        QU = RU.baf2IslandUnreadable,
        AU = RU.baf2IslandCoop,
        HU = PZ(RU, nU, DU, TU, eU, VU),
        bU = (0, qU.useRef)(null);
      lZ(null !== pU, bU);
      const xU = () => {
          var UU;
          mU(null), null === (UU = bU.current) || void 0 === UU || UU.focus()
        },
        NU = (UU, oU) => {
          xU(), null !== UU && wU(UU, oU)
        },
        zU = (UU, oU) => sU(`${cn}${UU}`, {
          time: DD(sU, oU)
        });
      return (0, kD.jsxs)("li", {
        ref: bU,
        tabIndex: -1,
        className: ZR()("Baf2IslandCard", {
          Active: aU,
          Pending: CU,
          Shared: void 0 !== AU
        }),
        children: [(0, kD.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, kD.jsx)("strong", {
            className: "Baf2IslandName",
            children: RU.baf2IslandName
          }), aU && (0, kD.jsx)("span", {
            className: "Baf2IslandBadge",
            children: sU(`${cn}islandsOnThis`)
          }), AU && (0, kD.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: sU(`${cn}islandsShared`)
          })]
        }), "member" === (null === AU || void 0 === AU ? void 0 : AU.baf2CoopRole) && (0, kD.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ZZ(sU, `${cn}islandsSharedBy`, {
            owner: AU.baf2CoopOwner
          })
        }), void 0 !== QU && (0, kD.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: sU("newer" === QU ? `${cn}islandsUnreadable` : `${cn}islandsDamaged`)
        }), "corrupt" === QU && TU && (0, kD.jsx)("p", {
          className: "Baf2IslandStats",
          children: sU(`${cn}islandsDamagedFull`)
        }), void 0 === QU && (0, kD.jsxs)(kD.Fragment, {
          children: [(0, kD.jsx)(JZ, {
            tier: RU.baf2IslandTier,
            t: sU
          }), (0, kD.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, kD.jsx)("span", {
              children: 1 === RU.baf2IslandQuestsDone ? sU(`${cn}islandsQuestsDoneOne`) : sU(`${cn}islandsQuestsDone`, {
                count: String(RU.baf2IslandQuestsDone)
              })
            }), (0, kD.jsx)("span", {
              children: 1 === RU.baf2IslandMachines ? sU(`${cn}islandsMachinesOne`) : sU(`${cn}islandsMachines`, {
                count: String(RU.baf2IslandMachines)
              })
            }), JU && (0, kD.jsx)("span", {
              children: sU(JU[0], JU[1])
            }), YU && (0, kD.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: sU(YU[0], YU[1])
            }), OU && (0, kD.jsx)("span", {
              children: sU(OU[0], OU[1])
            })]
          })]
        }), AU && void 0 === AU.baf2CoopState && "people" !== pU && (0, kD.jsx)(yT, {
          members: AU.baf2CoopMembers,
          t: sU
        }), null === pU && (0, kD.jsx)(qT, {
          card: RU,
          answered: PU,
          nowMs: ZU,
          t: sU
        }), HU.note && (0, kD.jsx)(GZ, {
          note: HU.note,
          className: ZR()({
            Unreachable: void 0 !== (null === AU || void 0 === AU ? void 0 : AU.baf2CoopState)
          }),
          t: sU
        }), "rename" === pU && (0, kD.jsx)(UT, {
          card: RU,
          canRename: "enabled" === HU.rename,
          done: NU,
          t: sU
        }), "delete" === pU && (0, kD.jsx)(oT, {
          card: RU,
          canDelete: "enabled" === HU.delete,
          done: UU => {
            NU(UU, AU ? "delete" : void 0)
          },
          t: sU
        }), "people" === pU && (0, kD.jsx)(RT, {
          card: RU,
          view: HU,
          blocked: VU,
          maxIslands: kU,
          answered: PU,
          nowMs: ZU,
          done: xU,
          openSocial: lU,
          t: sU
        }), "leave" === pU && (0, kD.jsx)(VT, {
          className: "Leave",
          text: ZZ(sU, `${cn}islandsLeaveConfirm`, {
            island: RU.baf2IslandName,
            owner: null !== (oU = null === (yU = RU.baf2IslandCoop) || void 0 === yU ? void 0 : yU.baf2CoopOwner) && void 0 !== oU ? oU : ""
          }),
          ConfirmButton: RV.L,
          confirmLabel: sU(`${cn}islandsLeaveYes`),
          canConfirm: "enabled" === HU.leave,
          send: () => fn(rU, RU),
          done: UU => {
            NU(UU, "leave"), null !== UU && aU && FU()
          },
          t: sU
        }), "unshare" === pU && (0, kD.jsx)(VT, {
          className: "Unshare",
          text: ZZ(sU, `${cn}islandsStopSharingConfirm`, {
            island: RU.baf2IslandName
          }),
          ConfirmButton: RV.q,
          confirmLabel: sU(`${cn}islandsStopSharing`),
          canConfirm: "enabled" === HU.unshare,
          send: () => rU.sendIslandEdit(yo, {
            baf2CoopAction: "unshare",
            baf2IslandId: RU.baf2IslandId
          }),
          done: UU => {
            NU(UU), null !== UU && FU()
          },
          t: sU
        }), null === pU && !CU && (0, kD.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": RU.baf2IslandName,
          children: [kT(HU.switch) && (0, kD.jsx)(RV.q, {
            disabled: "enabled" !== HU.switch,
            onClick: KU,
            children: "tryAgain" === HU.switchLabel ? sU(`${cn}islandsTryAgain`) : hU.switch > 0 ? zU("islandsSwitchIn", hU.switch) : sU(`${cn}islandsSwitch`)
          }), kT(HU.rename) && (0, kD.jsx)(RV.e, {
            disabled: "enabled" !== HU.rename,
            onClick: () => {
              mU("rename")
            },
            children: sU(`${cn}islandsRename`)
          }), kT(HU.people) && (0, kD.jsx)(RV.e, {
            disabled: "enabled" !== HU.people,
            onClick: () => {
              mU("people")
            },
            children: sU("players" === HU.peopleLabel ? `${cn}islandsPlayersButton` : `${cn}islandsInviteButton`)
          }), kT(HU.unshare) && (0, kD.jsx)(RV.e, {
            disabled: "enabled" !== HU.unshare,
            onClick: () => {
              mU("unshare")
            },
            children: sU(`${cn}islandsStopSharing`)
          }), kT(HU.dismiss) && (0, kD.jsx)(RV.e, {
            disabled: "enabled" !== HU.dismiss,
            onClick: () => {
              wU(fn(rU, RU), "dismiss"), aU && FU()
            },
            children: sU(`${cn}islandsDismiss`)
          }), kT(HU.leave) && (0, kD.jsx)(RV.N, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== HU.leave,
            onClick: () => {
              mU("leave")
            },
            children: aU && hU.switch > 0 ? zU("islandsLeaveIn", hU.switch) : sU(`${cn}islandsLeave`)
          }), kT(HU.delete) && (0, kD.jsx)(RV.N, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== HU.delete,
            onClick: () => {
              mU("delete")
            },
            children: hU.change > 0 && HU.deleteWaits ? zU("islandsDeleteIn", hU.change) : sU(`${cn}islandsDelete`)
          })]
        })]
      })
    }
    const ZT = "buildAFactory2Game:";

    function nT(UU) {
      let {
        invite: oU,
        actions: yU,
        full: RU,
        maxIslands: DU,
        waitSeconds: VU,
        focus: kU,
        focused: MU,
        join: ZU,
        decline: nU,
        t: TU
      } = UU;
      const [hU, PU] = (0, qU.useState)(!1), pU = (0, qU.useRef)(null);
      lZ(hU, pU), (0, qU.useEffect)((() => {
        var UU;
        kU && (PU(!0), null === (UU = pU.current) || void 0 === UU || UU.focus(), MU())
      }), [kU, MU]);
      const mU = function(UU, oU, yU, qU, RU) {
          return yU ? {
            join: !1,
            note: {
              key: `${uM}islandsJoinTooMany`,
              params: {
                max: String(qU)
              }
            }
          } : UU.baf2InvitePlayers >= RU ? {
            join: !1,
            note: {
              key: `${uM}islandsJoinFull`
            }
          } : {
            join: oU.switch,
            note: null
          }
        }(oU, yU, RU, DU, 10),
        CU = oU.baf2InviteIsland,
        wU = oU.baf2InvitePlayers,
        KU = () => {
          var UU;
          PU(!1), null === (UU = pU.current) || void 0 === UU || UU.focus()
        },
        FU = VU > 0 && null === mU.note ? TU(`${ZT}islandsJoinIn`, {
          time: DD(TU, VU)
        }) : TU(`${ZT}islandsJoin`);
      return (0, kD.jsxs)("li", {
        ref: pU,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...hU ? FZ(KU) : {},
        children: [(0, kD.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, kD.jsx)("strong", {
            className: "Baf2IslandName",
            children: CU
          })
        }), (0, kD.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ZZ(TU, `${ZT}islandsInvitedBy`, {
            owner: oU.baf2InviteOwner
          })
        }), (0, kD.jsx)(JZ, {
          tier: oU.baf2InviteTier,
          t: TU
        }), (0, kD.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, kD.jsx)("span", {
            children: 1 === wU ? TU(`${ZT}islandsPlayersCountOne`) : TU(`${ZT}islandsPlayersCount`, {
              count: String(wU)
            })
          })
        }), mU.note && (0, kD.jsx)(GZ, {
          note: mU.note,
          t: TU
        }), hU && (0, kD.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: ZZ(TU, `${ZT}islandsJoinConfirm`, {
            island: CU
          })
        }), !hU && (0, kD.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": CU,
          children: [(0, kD.jsx)(RV.q, {
            disabled: !mU.join,
            onClick: () => {
              var UU;
              PU(!0), null === (UU = pU.current) || void 0 === UU || UU.focus()
            },
            children: FU
          }), (0, kD.jsx)(RV.e, {
            onClick: nU,
            children: TU(`${ZT}islandsDecline`)
          })]
        }), hU && (0, kD.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, kD.jsx)(RV.q, {
            disabled: !mU.join,
            onClick: ZU,
            children: TU(`${ZT}islandsJoinYes`)
          }), (0, kD.jsx)(RV.e, {
            onClick: KU,
            children: TU(`${ZT}islandsCancel`)
          })]
        })]
      })
    }

    function TT(UU) {
      let {
        invites: oU,
        actions: yU,
        full: qU,
        maxIslands: RU,
        waitSeconds: DU,
        focus: VU,
        focused: kU,
        leave: MU,
        declined: ZU,
        t: nU
      } = UU;
      const TU = CV();
      return (0, kD.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, kD.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: nU(`${ZT}islandsInvitesTitle`)
        }), (0, kD.jsx)("ul", {
          className: "Baf2IslandCards",
          children: oU.map((UU => {
            const oU = UU.baf2InviteId;
            return (0, kD.jsx)(nT, {
              invite: UU,
              actions: yU,
              full: qU,
              maxIslands: RU,
              waitSeconds: DU,
              focus: VU === oU,
              focused: kU,
              join: () => {
                TU.send(yo, {
                  baf2CoopAction: "accept",
                  baf2InviteId: oU
                }), MU()
              },
              decline: () => {
                TU.send(yo, {
                  baf2CoopAction: "decline",
                  baf2InviteId: oU
                }), ZU(oU)
              },
              t: nU
            }, oU)
          }))
        })]
      })
    }
    const hT = "buildAFactory2Game:";

    function PT(UU) {
      let {
        cards: oU,
        activeName: yU,
        canStart: RU,
        waitSeconds: DU,
        leave: VU,
        t: kU
      } = UU;
      const MU = CV(),
        [ZU, nU] = (0, qU.useState)(!1),
        [TU, hU] = (0, qU.useState)(""),
        PU = (0, qU.useRef)(null);
      lZ(ZU, PU), (0, qU.useEffect)((() => {
        var UU;
        ZU && (null === (UU = PU.current) || void 0 === UU || UU.focus())
      }), [ZU]);
      const pU = fM(oU),
        mU = cM(TU),
        CU = iM(mU),
        wU = () => {
          RU && !CU && (MU.send(oo, {
            baf2IslandsAction: "new",
            baf2IslandName: mU === pU ? "" : mU
          }), VU())
        },
        KU = () => {
          var UU;
          nU(!1), null === (UU = PU.current) || void 0 === UU || UU.focus()
        };
      return (0, kD.jsxs)("li", {
        ref: PU,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...ZU ? FZ(KU) : {},
        children: [(0, kD.jsx)("strong", {
          className: "Baf2IslandName",
          children: kU(`${hT}islandsNewTitle`)
        }), !ZU && (0, kD.jsx)("p", {
          className: "Baf2IslandStats",
          children: kU(`${hT}islandsNewNote`)
        }), ZU && (0, kD.jsxs)(kD.Fragment, {
          children: [(0, kD.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: ZZ(kU, `${hT}islandsNewConfirm`, {
              name: yU
            })
          }), (0, kD.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [kU(`${hT}islandsNewNameLabel`), (0, kD.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: TU,
              placeholder: pU,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: eZ,
              onChange: UU => {
                hU(UU.target.value)
              },
              ...KZ(wU, KU)
            })]
          }), CU && (0, kD.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: kU(`${hT}islandsNameReserved`)
          })]
        }), (0, kD.jsxs)("div", {
          className: ZR()("Baf2IslandButtons", {
            Stacked: ZU
          }),
          children: [(0, kD.jsx)(RV.q, {
            disabled: !RU || ZU && CU,
            onClick: () => {
              if (!ZU) return hU(pU), void nU(!0);
              wU()
            },
            children: DU > 0 ? kU(`${hT}islandsNewIn`, {
              time: DD(kU, DU)
            }) : kU(ZU ? `${hT}islandsNewConfirmButton` : `${hT}islandsNew`)
          }), ZU && (0, kD.jsx)(RV.e, {
            onClick: KU,
            children: kU(`${hT}islandsCancel`)
          })]
        })]
      })
    }

    function pT(UU) {
      var oU, yU;
      let {
        message: RU,
        arrivedAtMs: DU,
        close: VU,
        leave: kU,
        openSocial: MU
      } = UU;
      const ZU = CV(),
        {
          t: nU
        } = (0, PR.J)(),
        TU = OZ(1e3),
        [hU, PU] = (0, qU.useState)(null),
        [pU, mU] = (0, qU.useState)(new Map),
        [CU, wU] = (0, qU.useState)(new Set),
        KU = RU.baf2IslandCards,
        FU = function(UU, oU, yU, qU) {
          return (null !== UU && void 0 !== UU ? UU : []).filter((UU => oU + UU.baf2InviteLeftMs > yU && !qU.has(UU.baf2InviteId)))
        }(RU.baf2IslandsInvites, DU, TU, CU),
        eU = FU.map((UU => UU.baf2InviteId)).join(" "),
        lU = (0, qU.useRef)(null),
        sU = sZ(lU);
      rZ(), (0, qU.useEffect)((() => {
        var UU, oU;
        null !== (UU = lU.current) && void 0 !== UU && UU.contains(document.activeElement) || (null === (oU = lU.current) || void 0 === oU || oU.focus())
      }), [RU, eU]), (0, qU.useEffect)((() => {
        mU((UU => function(UU, oU, yU, qU) {
          const RU = new Map;
          for (const DU of oU) {
            const oU = UU.get(DU.baf2IslandId);
            oU && (void 0 !== oU.untilGone || qU < oU.answer) && VZ(oU, DU, yU) && RU.set(DU.baf2IslandId, oU)
          }
          return RU.size === UU.size ? UU : RU
        }(UU, RU.baf2IslandCards, Date.now(), RU.baf2IslandsAnswered)))
      }), [RU]);
      const rU = WM(DU, RU.baf2IslandsWaitMs, TU),
        aU = RU.baf2IslandsBlocked,
        OU = qZ(aU, rU),
        JU = function(UU, oU) {
          const yU = qZ(UU, 0);
          return {
            switch: yU.switch ? oU : 0,
            change: yU.change ? oU : 0
          }
        }(aU, rU),
        GU = KU.length >= RU.baf2IslandsMax,
        YU = KU.length > 0,
        QU = function(UU, oU, yU) {
          return UU + Math.max(0, yU - oU)
        }(RU.baf2IslandsNowMs, DU, TU),
        AU = null !== (oU = null === (yU = KU.find((UU => UU.baf2IslandActive))) || void 0 === yU ? void 0 : yU.baf2IslandName) && void 0 !== oU ? oU : "",
        HU = function(UU) {
          const oU = UU.filter(hZ).length;
          return oU <= 1 && oU < UU.length
        }(KU),
        bU = !0 === RU.baf2IslandsCoop,
        xU = function(UU, oU) {
          const yU = UU.find((UU => UU.baf2IslandActive)),
            qU = null === yU || void 0 === yU ? void 0 : yU.baf2IslandCoop;
          return yU && "member" === (null === qU || void 0 === qU ? void 0 : qU.baf2CoopRole) ? {
            key: `${uM}islandsKeepOwnMember`,
            names: {
              owner: qU.baf2CoopOwner,
              island: yU.baf2IslandName
            }
          } : {
            key: oU ? `${uM}islandsKeepOwn` : `${uM}islandsKeepOwnSolo`
          }
        }(KU, bU),
        [NU, zU] = (0, qU.useState)(null);
      (0, qU.useEffect)((() => {
        void 0 !== RU.baf2IslandsFocusInvite && zU(RU.baf2IslandsFocusInvite)
      }), [RU]);
      const vU = (0, qU.useCallback)((() => {
          zU(null)
        }), []),
        tU = hU ? KU.find((UU => UU.baf2IslandId === hU.id)) : void 0,
        gU = hU && tU && "hidden" !== PZ(tU, OU, HU, GU, bU, aU)[hU.mode] ? hU : null;
      return (0, kD.jsx)(qV.e, {
        close: VU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, kD.jsxs)("section", {
          ref: lU,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: sU ? {
            marginTop: `${sU.marginTop}px`,
            maxHeight: `${sU.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              children: [(0, kD.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: nU(`${hT}islandsTitle`)
              }), YU && (0, kD.jsx)("p", {
                children: nU(`${hT}islandsSubtitle`, {
                  count: String(KU.length),
                  max: String(RU.baf2IslandsMax)
                })
              })]
            }), (0, kD.jsx)(RV.i, {
              ariaLabel: nU(`${hT}islandsClose`),
              onClick: VU
            })]
          }), (0, kD.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== aU && (0, kD.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: ZZ(nU, UZ(aU, oZ(KU)), {
                island: AU
              })
            }), YU && FU.length > 0 && (0, kD.jsx)(TT, {
              invites: FU,
              actions: OU,
              full: GU,
              maxIslands: RU.baf2IslandsMax,
              waitSeconds: JU.switch,
              focus: NU,
              focused: vU,
              leave: kU,
              declined: UU => {
                wU((oU => new Set(oU).add(UU)))
              },
              t: nU
            }), YU && (0, kD.jsxs)(kD.Fragment, {
              children: [GU && (0, kD.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: nU(`${hT}islandsFull`, {
                  max: String(RU.baf2IslandsMax)
                })
              }), (0, kD.jsx)("p", {
                className: "Baf2IslandsNote",
                children: ZZ(nU, xU.key, xU.names)
              }), (0, kD.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [KU.map((UU => {
                  const oU = UU.baf2IslandId;
                  return (0, kD.jsx)(MT, {
                    card: UU,
                    keepOwn: HU,
                    coopOn: bU,
                    openSocial: MU,
                    blocked: aU,
                    maxIslands: RU.baf2IslandsMax,
                    serverNowMs: QU,
                    nowMs: TU,
                    actions: OU,
                    full: GU,
                    waits: JU,
                    answered: RU.baf2IslandsAnswered,
                    mode: (null === gU || void 0 === gU ? void 0 : gU.id) === oU ? gU.mode : null,
                    setMode: UU => {
                      PU(null === UU ? null : {
                        id: oU,
                        mode: UU
                      })
                    },
                    pending: VZ(pU.get(oU), UU, TU),
                    onSent: (yU, qU) => {
                      mU((RU => {
                        const DU = {
                          atMs: Date.now(),
                          from: UU.baf2IslandName,
                          answer: yU
                        };
                        return new Map(RU).set(oU, qU ? {
                          ...DU,
                          untilGone: qU
                        } : DU)
                      }))
                    },
                    leave: kU,
                    switchTo: () => {
                      ZU.send(oo, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: oU
                      }), kU()
                    },
                    t: nU
                  }, oU)
                })), !GU && (0, kD.jsx)(PT, {
                  cards: KU,
                  activeName: AU,
                  canStart: OU.change,
                  waitSeconds: JU.change,
                  leave: kU,
                  t: nU
                })]
              })]
            })]
          })]
        })
      })
    }
    var mT = yU(4802);
    const CT = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Vy: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      wT = Object.keys(CT),
      KT = new Set([...Object.keys(go), ...[...ao.Press.recipes, ...ao["Wire Mill"].recipes].map((UU => UU.output))]),
      FT = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      eT = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      lT = / Bar$|Alloy$/,
      sT = /Porkchop|Beef|Mutton|Venison|Steak/,
      rT = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const aT = (0, qU.memo)((function(UU) {
      let {
        item: oU,
        name: yU,
        amount: qU,
        selected: RU,
        small: DU,
        onPick: VU
      } = UU;
      return (0, kD.jsxs)("button", {
        type: "button",
        className: ZR()("Baf2TermTile", {
          On: RU,
          Small: DU
        }),
        "aria-label": `${yU}: ${qU}`,
        "aria-pressed": RU,
        onClick: () => {
          VU(oU)
        },
        children: [(0, kD.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, kD.jsx)(mR.d, {
            itemName: oU,
            amount: 0
          })
        }), (0, kD.jsx)("span", {
          className: "Baf2TermCount",
          children: qD(qU, 1e4)
        }), !DU && (0, kD.jsx)("span", {
          className: "Baf2TermName",
          children: yU
        })]
      })
    }));

    function OT(UU) {
      let {
        store: oU,
        close: yU,
        send: RU
      } = UU;
      const {
        t: DU
      } = (0, PR.J)(), {
        isTouchScreen: VU
      } = (0, VR.q)(["isTouchScreen"]);
      ! function(UU) {
        const [oU, yU] = (0, qU.useState)(UU.version);
        (0, qU.useEffect)((() => (yU(UU.version), UU.subscribe((() => {
          yU(UU.version)
        })))), [UU])
      }(oU);
      const [kU, MU] = (0, qU.useState)("all"), [ZU, nU] = (0, qU.useState)(!1), [TU, hU] = (0, qU.useState)(""), [PU, pU] = (0, qU.useState)(""), [mU, CU] = (0, qU.useState)(null), [wU, KU] = (0, qU.useState)(!1), [FU, eU, lU] = function() {
        const UU = (0, qU.useRef)(null),
          [oU, yU] = (0, qU.useState)(!1),
          RU = () => {
            const oU = UU.current;
            yU(null !== oU && oU.scrollLeft + oU.clientWidth < oU.scrollWidth - 1)
          };
        return (0, qU.useEffect)(RU), (0, qU.useEffect)((() => {
          const oU = UU.current;
          if (!oU) return;
          const yU = new ResizeObserver(RU);
          return yU.observe(oU), () => {
            yU.disconnect()
          }
        }), []), [UU, oU, RU]
      }(), sU = (0, qU.useMemo)((() => new Map), [DU]), rU = UU => {
        let oU = sU.get(UU);
        return void 0 === oU && (oU = function(UU, oU) {
          const yU = /^(.+) \((.+)\)$/.exec(UU);
          return yU ? oU(yU[2], yU[1]) : UU
        }((0, IR.f)(DU, UU), ((UU, oU) => DU("buildAFactory2Game:terminalTileKind", {
          kind: UU,
          base: oU
        }))), sU.set(UU, oU)), oU
      }, aU = oU.isReadOnly(), OU = wU && !aU, JU = oU.recent(), GU = oU.items(), YU = PU.trim().toLowerCase(), QU = OU ? oU.heldItems(mU) : ("recent" === kU ? JU : GU).filter((UU => {
        const oU = rU(UU);
        return ("all" === kU || "recent" === kU || function(UU) {
          return WR(UU) ? "farm" : FT.test(UU) ? "nuclear" : lT.test(UU) ? "bars" : sT.test(UU) ? "farm" : eT.test(UU) ? "Vy" : KT.has(UU) ? "parts" : rT.test(UU) ? "farm" : "other"
        }(UU) === kU) && ("" === YU || oU.toLowerCase().includes(YU)) && ("" === TU || oU.toUpperCase().startsWith(TU))
      })), AU = new Set(GU.map((UU => rU(UU).charAt(0).toUpperCase()))), HU = UU => OU ? oU.heldAmount(UU) : oU.amount(UU), bU = !OU && "recent" !== kU && JU.length > 0, xU = function(UU, oU) {
        return null !== UU && oU.includes(UU) ? UU : null
      }(mU, bU ? [...QU, ...JU] : QU), NU = null === xU ? 0 : oU.amount(xU), zU = null === xU ? 0 : HU(xU), vU = (0, qU.useCallback)((UU => {
        CU((oU => oU === UU ? null : UU))
      }), []), tU = UU => zU > 0 || OU && null === xU && "fill" === UU && QU.length > 0, gU = OU ? [
        ["one", DU("buildAFactory2Game:terminalStoreOne")],
        ["stack", DU("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", DU(null === xU ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", DU("buildAFactory2Game:terminalTakeOne")],
        ["stack", DU("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", DU("buildAFactory2Game:terminalFill")]
      ], LU = OU ? DU("buildAFactory2Game:terminalStoreEmpty") : "" !== TU ? DU("buildAFactory2Game:terminalEmptyLetter", {
        letter: TU
      }) : "" !== YU ? DU("buildAFactory2Game:terminalEmptySearch", {
        query: PU
      }) : DU("buildAFactory2Game:terminalEmpty");
      return (0, kD.jsx)(qV.e, {
        close: yU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, kD.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              children: [(0, kD.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: DU(oU.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, kD.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, kD.jsx)("span", {
                  className: ZR()({
                    Off: OU
                  }),
                  children: DU("buildAFactory2Game:terminalSubtitle", {
                    count: String(oU.siloCount())
                  })
                }), !aU && (0, kD.jsx)("span", {
                  className: ZR()({
                    Off: !OU
                  }),
                  children: DU("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !aU && (0, kD.jsx)(mT.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: DU("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: DU("buildAFactory2Game:terminalModeStore")
              }],
              value: OU ? "store" : "take",
              onChange: UU => {
                KU("store" === UU), CU(null)
              },
              ariaLabel: DU("buildAFactory2Game:terminalModes")
            }), (0, kD.jsx)(RV.i, {
              onClick: yU
            })]
          }), (0, kD.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, kD.jsxs)("div", {
              className: ZR()("Baf2TermTools", {
                Hidden: OU
              }),
              children: [(0, kD.jsx)("div", {
                ref: FU,
                className: ZR()("Baf2TermChips", {
                  MoreRight: eU
                }),
                onScroll: lU,
                children: ZU ? (0, kD.jsxs)(kD.Fragment, {
                  children: [(0, kD.jsx)("button", {
                    type: "button",
                    "aria-label": DU("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      nU(!1), hU("")
                    },
                    children: "\u2190"
                  }), [...AU].sort().map((UU => (0, kD.jsx)("button", {
                    type: "button",
                    className: ZR()({
                      On: TU === UU
                    }),
                    onClick: () => {
                      hU(TU === UU ? "" : UU)
                    },
                    children: UU
                  }, UU)))]
                }) : (0, kD.jsxs)(kD.Fragment, {
                  children: [(0, kD.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      nU(!0)
                    },
                    children: DU("buildAFactory2Game:terminalLetters")
                  }), wT.map((UU => (0, kD.jsx)("button", {
                    type: "button",
                    className: ZR()({
                      On: kU === UU
                    }),
                    onClick: () => {
                      MU(UU)
                    },
                    children: DU(CT[UU])
                  }, UU)))]
                })
              }), !VU && (0, kD.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: PU,
                placeholder: DU("buildAFactory2Game:terminalSearch"),
                "aria-label": DU("buildAFactory2Game:terminalSearch"),
                onChange: UU => {
                  pU(UU.target.value)
                },
                onKeyDown: UU => {
                  UU.stopPropagation()
                }
              }), (0, kD.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": DU("buildAFactory2Game:terminalResort"),
                title: DU("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  oU.resort()
                },
                children: "\u21c5"
              })]
            }), bU && (0, kD.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, kD.jsx)("span", {
                children: DU(CT.recent)
              }), JU.map((UU => (0, kD.jsx)(aT, {
                item: UU,
                name: rU(UU),
                amount: oU.amount(UU),
                selected: xU === UU,
                small: !0,
                onPick: vU
              }, UU)))]
            }), (0, kD.jsx)("div", {
              className: "Baf2TermTiles",
              children: QU.length > 0 ? QU.map((UU => (0, kD.jsx)(aT, {
                item: UU,
                name: rU(UU),
                amount: HU(UU),
                selected: xU === UU,
                onPick: vU
              }, UU))) : (0, kD.jsx)("p", {
                className: "Baf2TermEmpty",
                children: LU
              })
            }), (0, kD.jsxs)("div", {
              className: ZR()("Baf2TermActions", {
                Hidden: OU && 0 === QU.length
              }),
              children: [(0, kD.jsx)("span", {
                className: "Baf2TermPicked",
                children: aU ? (0, kD.jsxs)(kD.Fragment, {
                  children: [null !== xU && NU > 0 ? rU(xU) : DU("buildAFactory2Game:terminalVisiting"), (0, kD.jsx)("small", {
                    children: DU("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== xU ? (0, kD.jsxs)(kD.Fragment, {
                  children: [rU(xU), (0, kD.jsx)("small", {
                    children: DU("buildAFactory2Game:terminalStored", {
                      amount: NU.toLocaleString()
                    })
                  })]
                }) : DU(OU ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !aU && gU.map((UU => {
                let [yU, qU] = UU;
                const DU = "fill" === yU ? RV.l : RV.e;
                return (0, kD.jsx)(DU, {
                  className: "Baf2TermTake",
                  disabled: !tU(yU),
                  onClick: () => {
                    (UU => {
                      tU(UU) && RU(null === xU ? oU.putAll() : OU ? oU.put(UU, xU) : oU.take(UU, xU))
                    })(yU)
                  },
                  children: qU
                }, yU)
              }))]
            })]
          })]
        })
      })
    }

    function JT(UU) {
      let {
        kind: oU,
        icon: yU,
        label: qU,
        number: RU,
        preview: DU,
        note: VU,
        tone: kU = null,
        share: MU,
        onExplain: ZU
      } = UU;
      return (0, kD.jsxs)("button", {
        type: "button",
        className: ZR()("NxLane", oU, {
          Warn: "warn" === kU,
          Danger: "danger" === kU
        }),
        onClick: ZU,
        children: [(0, kD.jsxs)("span", {
          className: "NxLaneHead",
          children: [yU, (0, kD.jsx)("span", {
            className: "NxLaneLabel",
            children: qU
          })]
        }), (0, kD.jsxs)("span", {
          className: "NxLaneNum",
          children: [RU, DU && (0, kD.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", DU]
          })]
        }), (0, kD.jsx)("span", {
          className: "NxLaneNote",
          children: VU
        }), void 0 !== MU && (0, kD.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, MU)) + "%"
          }
        })]
      })
    }

    function GT(UU) {
      let {
        kind: oU,
        step: yU,
        short: qU,
        planned: RU
      } = UU;
      return (0, kD.jsx)("i", {
        className: ZR()("NxPipe", oU, `Step${yU}`, {
          Short: qU,
          Planned: RU
        }),
        "aria-hidden": "true"
      })
    }

    function YT(UU) {
      let {
        max: oU,
        bands: yU,
        ticks: qU,
        now: RU,
        settle: DU,
        settleTone: VU,
        onExplain: kU
      } = UU;
      const MU = UU => Math.max(0, Math.min(oU, UU)) / oU * 100 + "%";
      let ZU = 0;
      return (0, kD.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: kU,
        children: [(0, kD.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [yU.map((UU => {
            const oU = {
              bottom: MU(ZU),
              height: `calc(${MU(UU.upTo)} - ${MU(ZU)})`
            };
            return ZU = UU.upTo, (0, kD.jsx)("i", {
              className: ZR()("NxGaugeBand", UU.kind),
              style: oU
            }, UU.kind)
          })), null !== RU && (0, kD.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: MU(RU)
            }
          }), void 0 !== DU && null !== DU && (0, kD.jsx)("i", {
            className: ZR()("NxGaugeSettle", {
              Bad: "bad" === VU
            }),
            style: {
              bottom: MU(DU)
            }
          })]
        }), (0, kD.jsx)("span", {
          className: "NxGaugeTicks",
          children: qU.map((UU => (0, kD.jsx)("small", {
            style: {
              bottom: MU(UU)
            },
            children: UU
          }, UU)))
        })]
      })
    }

    function QT(UU) {
      const [oU, yU] = (0, qU.useState)(null), [RU, DU] = (0, qU.useState)((() => {
        try {
          return null === window.localStorage.getItem(UU)
        } catch {
          return !1
        }
      })), VU = (0, qU.useRef)(null);
      (0, qU.useEffect)((() => () => {
        null !== VU.current && clearTimeout(VU.current)
      }), []);
      const kU = (0, qU.useCallback)((oU => {
          yU(oU), DU(!1);
          try {
            window.localStorage.setItem(UU, "1")
          } catch {}
          null !== VU.current && clearTimeout(VU.current), VU.current = setTimeout((() => {
            VU.current = null, yU(null)
          }), 5e3)
        }), [UU]),
        MU = (0, qU.useCallback)(((oU, yU) => {
          const qU = `${UU}:${oU}`;
          try {
            if (null !== window.localStorage.getItem(qU)) return;
            window.localStorage.setItem(qU, "1")
          } catch {
            return
          }
          kU(yU)
        }), [kU, UU]);
      return {
        explained: oU,
        hinting: RU,
        explain: kU,
        explainOnce: MU
      }
    }

    function AT(UU) {
      let {
        text: oU,
        tone: yU,
        explained: qU
      } = UU;
      return (0, kD.jsxs)("p", {
        className: ZR()("NxStatus", null === qU ? yU : "Explain"),
        "aria-live": "polite",
        children: [null !== qU && (0, kD.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== qU && void 0 !== qU ? qU : oU]
      })
    }
    const HT = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function bT(UU, oU) {
      const yU = Number(UU[oU]);
      return 1 === yU || 2 === yU || 3 === yU ? yU : 0
    }

    function xT(UU) {
      return !!UM("reactor", UU.baf2RxNeed) || void 0 !== UU.baf2RxLayout && UU.baf2RxNeed.some((UU => {
        let [oU, yU] = UU;
        return yU > 0 && HT.includes(oU)
      }))
    }
    const NT = "buildAFactory2Game:";

    function zT(UU) {
      let {
        status: oU,
        store: yU,
        busy: qU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)();
      return function(UU) {
        return 0 !== (UU.baf2RxFlags & zU) && (!UU.baf2RxFormed || void 0 !== UU.baf2RxLayout)
      }(oU) ? (0, kD.jsx)(RV.l, {
        disabled: !xT(oU) || qU,
        onClick: () => {
          yU.tap("fill", (() => {
            yU.send("fill")
          }))
        },
        children: RU(void 0 !== oU.baf2RxLayout ? `${NT}rxFillLayout` : `${NT}rxFill`)
      }) : null
    }

    function vT(UU) {
      let {
        status: oU,
        store: yU,
        readOnly: RU,
        bare: DU = !1
      } = UU;
      const {
        t: VU
      } = (0, PR.J)(), kU = oU.baf2RxLayout, [MU, ZU, nU] = oU.baf2RxDims, TU = (0, qU.useMemo)((() => {
        if (void 0 === kU) return 0;
        const UU = Uint8Array.from(kU, ((UU, oU) => bT(kU, oU)));
        return Ak([MU - 2, ZU - 2, nU - 2], UU).max
      }), [kU, MU, ZU, nU]);
      return void 0 === kU ? null : (0, kD.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!DU && (0, kD.jsx)("span", {
          className: "Baf2RxHint",
          children: VU(`${NT}rxLayoutLine`, {
            amount: kM(TU)
          })
        }), !RU && (0, kD.jsx)(RV.e, {
          onClick: () => {
            yU.send("layout", 0)
          },
          children: VU(`${NT}rxLayoutHide`)
        })]
      })
    }
    const tT = "buildAFactory2Game:",
      gT = {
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

    function LT(UU) {
      let {
        id: oU,
        title: yU,
        body: qU,
        bodyParams: RU,
        yes: DU,
        cancel: VU,
        confirm: kU
      } = UU;
      const {
        t: MU
      } = (0, PR.J)();
      return (0, kD.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": oU,
        children: [(0, kD.jsx)("h3", {
          id: oU,
          children: MU(yU)
        }), (0, kD.jsx)("p", {
          children: MU(qU, RU)
        }), (0, kD.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, kD.jsx)(RV.g, {
            onClick: VU,
            children: MU(`${tT}rxCancel`)
          }), (0, kD.jsx)(RV.L, {
            onClick: kU,
            children: MU(DU)
          })]
        })]
      })
    }

    function IT(UU) {
      const [oU, yU] = (0, qU.useState)((() => UU.get()));
      return (0, qU.useEffect)((() => (yU(UU.get()), UU.subscribe((() => {
        yU(UU.get())
      })))), [UU]), oU
    }

    function BT(UU) {
      let {
        kind: oU,
        cap: yU,
        busy: RU = !1,
        whyNot: DU = null,
        apart: VU
      } = UU;
      const {
        t: kU
      } = (0, PR.J)(), [MU, ZU] = (0, qU.useState)(!1), nU = null !== DU, TU = (0, qU.useRef)(null);
      if ((0, qU.useEffect)((() => {
          nU && ZU(!1)
        }), [nU]), (0, qU.useLayoutEffect)((() => {
          var UU;
          const oU = null === (UU = TU.current) || void 0 === UU ? void 0 : UU.firstElementChild;
          nU ? null === oU || void 0 === oU || oU.setAttribute("aria-disabled", "true") : RU || null === oU || void 0 === oU || oU.removeAttribute("aria-disabled")
        })), !MU || nU) return (0, kD.jsx)("span", {
        ref: TU,
        className: "Baf2RxApartWrap",
        children: (0, kD.jsx)(RV.g, {
          disabled: RU,
          className: ZR()({
            Baf2RxNotYet: nU
          }),
          onClick: () => {
            DU ? DU() : ZU(!0)
          },
          children: kU(`${tT}rxApart`)
        })
      });
      const hU = "battery" === oU,
        PU = void 0 === yU ? `${tT}batApartConfirmBodyPlan` : `${tT}batApartConfirmBody`;
      return (0, kD.jsx)(LT, {
        id: `baf2ApartTitle_${oU}`,
        title: hU ? `${tT}batApartConfirmTitle` : `${tT}rxApartConfirmTitle`,
        body: hU ? PU : `${tT}rxApartConfirmBody`,
        bodyParams: void 0 === yU ? void 0 : {
          cap: yU
        },
        yes: `${tT}rxApart`,
        cancel: () => {
          ZU(!1)
        },
        confirm: () => {
          ZU(!1), VU()
        }
      })
    }

    function jT(UU) {
      let {
        mood: oU,
        big: yU
      } = UU;
      const qU = gT[oU],
        RU = [];
      return qU.rows.forEach(((UU, oU) => {
        for (let yU = 0; yU < UU.length; yU++) "." !== UU[yU] && RU.push((0, kD.jsx)("rect", {
          x: yU + 1,
          y: oU + 1,
          width: 1,
          height: 1,
          fill: "w" === UU[yU] ? "#8fd3ff" : qU.colour
        }, `${yU},${oU}`))
      })), (0, kD.jsxs)("svg", {
        className: ZR()("Baf2RxFace", {
          Big: yU,
          Alarm: "alarm" === oU
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, kD.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, kD.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), RU]
      })
    }

    function ST(UU) {
      return yD(UU, "+").replace("+", "")
    }

    function dT(UU) {
      let {
        kind: oU,
        dims: yU,
        cap: qU,
        disabled: RU,
        compact: DU,
        resize: VU
      } = UU;
      const {
        t: kU
      } = (0, PR.J)(), {
        min: MU,
        max: ZU
      } = Ay(oU), nU = Math.min(qU, ZU), TU = [`${tT}rxWide`, `${tT}rxTall`, `${tT}rxDeep`], hU = {
        w: String(yU[0]),
        h: String(yU[1]),
        d: String(yU[2]),
        blocks: String(VM(oU, yU))
      };
      return (0, kD.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, kD.jsx)("div", {
          className: "Baf2RxSteppers",
          children: yU.map(((UU, oU) => {
            const DU = qU => {
                const RU = [yU[0], yU[1], yU[2]];
                RU[oU] = UU + qU, VU(RU)
              },
              hU = UU >= nU;
            return (0, kD.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, kD.jsx)("button", {
                type: "button",
                "aria-label": kU(`${tT}rxSmaller`),
                disabled: RU || UU <= MU,
                onClick: () => {
                  DU(-1)
                },
                children: "\u2212"
              }), (0, kD.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [UU, (0, kD.jsx)("small", {
                  children: kU(TU[oU])
                })]
              }), (0, kD.jsx)("button", {
                type: "button",
                "aria-label": kU(`${tT}rxBigger`),
                disabled: RU || hU,
                onClick: () => {
                  DU(1)
                },
                children: hU && qU < ZU ? "\ud83d\udd12" : "+"
              })]
            }, TU[oU])
          }))
        }), !DU && (0, kD.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === oU ? kU(`${tT}rxSizeLine`, {
            ...hU,
            water: String(DM(yU))
          }) : kU(`${tT}batSizeLine`, hU)
        })]
      })
    }

    function uT(UU) {
      let {
        on: oU,
        label: yU,
        disabled: qU,
        locked: RU,
        pending: DU,
        toggle: VU
      } = UU;
      return (0, kD.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": oU,
        disabled: qU,
        "aria-disabled": RU || void 0,
        className: ZR()("Baf2RxSwitch", {
          On: oU,
          Locked: RU,
          Pending: DU
        }),
        onClick: VU,
        children: [(0, kD.jsx)("span", {
          className: "Baf2RxKnob"
        }), yU]
      })
    }
    const XT = "buildAFactory2Game:",
      ET = .95;

    function WT(UU, oU) {
      return 0 !== (UU.baf2RxFlags & oU)
    }

    function cT(UU) {
      return "cryo" === UU ? Do.o : Do.p
    }

    function iT(UU) {
      var oU, yU, qU, RU, DU, VU, kU, MU, ZU;
      return UU.baf2RxCryo ? {
        bP: "cryo",
        usePerS: null !== (RU = UU.baf2RxCryoUse) && void 0 !== RU ? RU : 0,
        needPerS: null !== (DU = UU.baf2RxCryoNeed) && void 0 !== DU ? DU : 0,
        inPerS: null !== (VU = UU.baf2RxCryoIn) && void 0 !== VU ? VU : 0,
        stored: null !== (kU = UU.baf2RxCryoStored) && void 0 !== kU ? kU : 0,
        makersShort: null !== (MU = UU.baf2RxMixersShort) && void 0 !== MU ? MU : 0,
        waterBeside: null !== (ZU = UU.baf2RxWaterUse) && void 0 !== ZU ? ZU : 0,
        pct: UU.baf2RxWater
      } : {
        bP: "water",
        usePerS: null !== (oU = UU.baf2RxWaterUse) && void 0 !== oU ? oU : 0,
        needPerS: null !== (yU = UU.baf2RxWaterNeed) && void 0 !== yU ? yU : 0,
        inPerS: UU.baf2RxWaterIn,
        stored: UU.baf2RxWaterStored,
        makersShort: null !== (qU = UU.baf2RxCondensersShort) && void 0 !== qU ? qU : 0,
        waterBeside: 0,
        pct: UU.baf2RxWater
      }
    }

    function fT(UU) {
      const oU = "running" === UU.baf2RxState || "idle" === UU.baf2RxState;
      return UU.baf2RxFormed && UU.baf2RxTarget !== UU.baf2RxThrottle && oU ? Uh(UU, UU.baf2RxTarget) : null
    }

    function Uh(UU, oU) {
      const [yU, qU, RU, , , , DU, , VU] = UU.baf2RxStats, kU = WT(UU, xU), MU = iT(UU), ZU = MU.pct / 100, {
        gen: nU,
        out: TU,
        load: hU
      } = function(UU, oU, yU, qU) {
        const RU = yU ? rk : 1,
          DU = Math.min(UU.fuelHeat * RU * Math.max(0, Math.min(1, oU)), UU.size * RU);
        return {
          gen: DU,
          out: DU,
          load: Bk(DU, UU.cooling, qU)
        }
      }({
        fuelHeat: yU,
        cooling: qU,
        size: RU
      }, oU / 100, kU, ZU), PU = Sk(DU || Qk(...UU.baf2RxDims)), pU = UU.baf2RxHeat, mU = Math.abs(hU - pU), CU = function(UU, oU, yU, qU) {
        let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Do.p;
        const DU = yU ? rk : 1,
          VU = Math.min(UU.fuelHeat * DU * oU / 100, UU.size * DU),
          kU = VU,
          MU = UU.fuelHeat * DU,
          ZU = UU.cooling * Ik(qU.pct / 100),
          nU = MU > 0 && ZU < UU.size * DU ? Math.floor(100 * ZU / MU) : 100,
          TU = VU * RU - qU.inPerS;
        return {
          out: kU,
          hotAbove: nU >= 100 ? null : Math.max(0, nU),
          waterSecs: qU.pct >= 100 && TU > 1e-6 ? Math.max(0, qU.stored) / TU : null
        }
      }({
        fuelHeat: yU,
        cooling: qU,
        size: RU
      }, oU, kU, {
        pct: MU.pct,
        inPerS: MU.inPerS,
        stored: MU.stored
      }, cT(MU.bP));
      return {
        pct: oU,
        out: TU,
        coolPerS: nU * cT(MU.bP),
        pelletsPerMin: VU > 0 ? TU / VU * 60 : 0,
        settle: hU,
        settleS: mU > 2 ? PU * Math.log(mU / 2) : 0,
        overheatS: hU > 100 && pU < 100 ? PU * Math.log((hU - pU) / (hU - 100)) : null,
        hotAbove: CU.hotAbove,
        coolantSecs: CU.waterSecs
      }
    }

    function oh(UU) {
      return UU.baf2RxThrottle <= 0 && "running" !== UU.baf2RxState ? 0 : Uh(UU, UU.baf2RxTarget).pelletsPerMin / 60
    }

    function yh(UU, oU) {
      if (UU <= 0 || oU <= 0) return 0;
      const yU = UU / oU;
      return yU < .25 ? 1 : yU < .5 ? 2 : yU < .8 ? 3 : 4
    }

    function qh(UU, oU) {
      const yU = {};
      for (const [qU, RU] of Object.entries(oU.params)) yU[qU] = "time" === qU ? DD(UU, RU) : "amount" === qU ? kM(RU) : String(Math.round(RU));
      return UU(oU.key, yU)
    }

    function Rh(UU, oU) {
      return {
        key: `${XT}${UU}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: oU
      }
    }

    function Dh(UU) {
      var oU;
      const yU = WT(UU, xU),
        qU = "running" === UU.baf2RxState,
        RU = Ek(UU),
        DU = UU.baf2RxHeat;
      var VU;
      if (qU && DU > lk) return {
        key: null !== (VU = RU.fix) && void 0 !== VU ? VU : `${XT}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const kU = qU ? Uh(UU, UU.baf2RxTarget).coolantSecs : null,
        MU = "cryo" === iT(UU).bP;
      if (null !== kU && kU >= 1 && kU <= 30) return Rh(MU ? "rxWarnCryo" : "rxWarnWater", "bad");
      const ZU = Gk(Qk(...UU.baf2RxDims)).waste,
        nU = qU ? oM(UU, ZU, oh(UU)).fullInS : null;
      if (null !== nU && nU <= 120 && UU.baf2RxWaste >= .5 * ZU) return Rh("rxWarnWaste", "warn");
      if (null !== kU && kU >= 1) return Rh(MU ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: kU
      });
      const TU = "noWater" === UU.baf2RxState && DU > lk;
      if (UU.baf2RxDamage >= 1 && !TU) return Rh("rxDamagedHeals", "warn", {
        pct: UU.baf2RxDamage
      });
      if (UU.baf2RxCryoCut) return Rh("rxFix_cryoCut", "warn");
      const hU = iT(UU);
      if ("noWater" === UU.baf2RxState && "cryo" === hU.bP) return Rh("noWater" === UU.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const PU = RU.fix === `${XT}rxFix_scramCool` || "idle" === UU.baf2RxState && UU.baf2RxTarget <= 0;
      if (PU && UU.baf2RxFuel <= 0) return Rh("rxFix_noFuel", "warn");
      if (PU && UU.baf2RxWaterIn <= 0 && (null !== (oU = UU.baf2RxCryoIn) && void 0 !== oU ? oU : 0) <= 0) return Rh("rxFix_noWater", "warn");
      const pU = RU.fix === `${XT}rxFix_scramCool` ? ck(UU) : null;
      if (null !== pU) return {
        key: pU.key,
        params: {
          amount: pU.amount
        },
        tone: "info"
      };
      if ("running" !== UU.baf2RxState && "idle" !== UU.baf2RxState && null !== RU.fix) return {
        key: RU.fix,
        params: {},
        tone: "scram" === UU.baf2RxState ? "info" : TU ? "bad" : "warn"
      };
      var mU;
      if ("idle" === UU.baf2RxState && UU.baf2RxTarget <= 0) return {
        key: null !== (mU = RU.fix) && void 0 !== mU ? mU : `${XT}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const CU = UU.baf2RxCryoStarved;
      if ("cryo" === hU.bP && CU && hU.needPerS > 0 && hU.usePerS < ET * hU.needPerS) return Rh("noWater" === CU ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const wU = "cryo" === hU.bP,
        KU = hU.needPerS > 0 && hU.usePerS < ET * hU.needPerS;
      if (wU ? KU || hU.makersShort > 0 && hU.pct < 100 : hU.pct < 100) {
        const oU = wU && KU ? Math.floor(100 * hU.usePerS / hU.needPerS) : Math.min(100, hU.pct);
        if (hU.makersShort > 0) {
          return Rh(`${wU?"rxCryoShortLine":"rxWaterShortLine"}${1===hU.makersShort?"One":""}${!wU&&UU.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: oU,
            count: hU.makersShort
          })
        }
        return Rh(wU ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: oU
        })
      }
      const FU = function(UU) {
        const [oU, yU, qU] = UU.baf2RxStats, RU = iT(UU), DU = jk({
          fuelHeat: oU,
          cooling: yU,
          size: qU
        }, "cryo" === RU.bP ? Do.g : 1, !0);
        return Math.max(0, DU * cT(RU.bP) - RU.inPerS)
      }(UU);
      if (yU && FU > 0) return Rh("cryo" === hU.bP ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(FU)
      });
      if (DU >= gk) return Rh("rxHotLine", "warn");
      const eU = Uh(UU, UU.baf2RxTarget);
      var lU;
      if (null !== eU.overheatS) return Rh("rxWillOverheat", "bad", {
        pct: UU.baf2RxTarget,
        time: eU.overheatS,
        safe: null !== (lU = eU.hotAbove) && void 0 !== lU ? lU : 100
      });
      if (Math.abs(eU.settle - DU) >= 3) return Rh("rxSettling", "info", {
        pct: UU.baf2RxTarget,
        heat: Math.round(eU.settle),
        time: eU.settleS
      });
      const sU = ck(UU);
      if (null !== sU) return {
        key: sU.key,
        params: {
          amount: sU.amount
        },
        tone: "info"
      };
      const rU = function(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== oU && ("running" !== oU || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === UU.rods ? `${dk}rxLimitNoRods` : `${dk}rxLimit_${tk(UU)}`
      }({
        rods: UU.baf2RxStats[3],
        ...Wk(UU)
      }, UU.baf2RxState, UU.baf2RxOut >= ET * UU.baf2RxMaxNow, !1);
      if (rU === `${XT}rxLimit_size`) {
        const [oU, , yU, qU] = UU.baf2RxStats, RU = qU > 0 && oU > 0 ? Math.ceil(yU / (oU / qU) - 1e-9) : qU, DU = UU.baf2RxDims.every((UU => UU >= Ay("reactor").max));
        if (RU < qU) return Rh(DU ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: RU,
          have: qU
        });
        if (DU) return Rh("rxLimit_sizeMax", "info")
      }
      return null !== rU ? {
        key: rU,
        params: {},
        tone: "info"
      } : Rh("rxSteady", "ok", {
        pct: UU.baf2RxTarget
      })
    }

    function Vh(UU) {
      var oU;
      if (UU.melted) return Rh("rxMeltedBody", "bad");
      if (-1 === UU.bad) return Rh("rxFix_noRoom", "warn");
      if (UU.bad > 0) return Rh(1 === UU.bad ? "rxBadOne" : "rxBad", "warn", {
        count: UU.bad
      });
      if (UU.left > 0) {
        const oU = 1 === UU.left ? "One" : "";
        return Rh(UU.canFill ? `rxPlanLeft${oU}` : `rxPlanLeftNoFill${oU}`, "info", {
          count: UU.left
        })
      }
      if (0 === UU.rods) return Rh("rxLimitNoRods", "warn");
      const yU = null !== (oU = UU.idle) && void 0 !== oU ? oU : 0;
      return yU > 0 ? Rh(1 === yU ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: yU
      }) : Rh("rxPlanReady", "ok")
    }

    function kh(UU) {
      return Math.floor(Math.max(0, UU[1] - 1) / 2)
    }

    function Mh(UU) {
      if (UU >= bk && UU < xk) {
        const oU = UU - bk;
        return {
          key: 0 === oU ? `${XT}rxWhy_rodAlone` : 1 === oU ? `${XT}rxWhy_rodOne` : `${XT}rxWhy_rod`,
          params: {
            count: String(oU),
            heat: String(Pk * (1 + pk * oU))
          }
        }
      }
      return UU === xk ? {
        key: `${XT}rxWhy_channel`,
        params: {
          amount: String(Ck)
        }
      } : UU === Nk ? {
        key: `${XT}rxWhy_deadChannel`,
        params: {}
      } : UU === zk ? {
        key: `${XT}rxWhy_graphite`,
        params: {}
      } : {
        key: `${XT}rxWhy_core`,
        params: {}
      }
    }
    const Zh = "buildAFactory2Game:";

    function nh(UU, oU) {
      return 0 !== (UU.baf2RxFlags & oU)
    }

    function Th(UU) {
      let {
        status: oU,
        pending: yU,
        store: qU,
        explain: RU
      } = UU;
      const {
        t: DU
      } = (0, PR.J)(), VU = nh(oU, bU), kU = oU.baf2RxTarget, MU = oU.baf2RxThrottle, ZU = function(UU) {
        return {
          press: () => {
            UU.throttlePress()
          },
          drag: oU => {
            UU.throttleDrag(oU)
          },
          release: () => {
            UU.throttleRelease()
          }
        }
      }(qU), nU = null === (TU = Uh(oU, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, TU - 10),
        red: TU
      };
      var TU;
      return (0, kD.jsxs)("div", {
        className: ZR()("Baf2RxThrottle", {
          Off: VU
        }),
        onClick: () => {
          VU && RU(`${Zh}rxWhy_startFirst`)
        },
        children: [(0, kD.jsx)("span", {
          className: "HideNarrow",
          children: DU(`${Zh}rxThrottle`)
        }), (0, kD.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, kD.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: kU,
            disabled: VU,
            style: VU ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": DU(`${Zh}rxThrottle`),
            onPointerDown: () => {
              ZU.press();
              const UU = () => {
                window.removeEventListener("pointerup", UU), window.removeEventListener("pointercancel", UU), ZU.release()
              };
              window.addEventListener("pointerup", UU), window.addEventListener("pointercancel", UU)
            },
            onKeyUp: ZU.release,
            onChange: UU => {
              ZU.drag(Number(UU.target.value))
            }
          }), (0, kD.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${nU.amber}%, #ffb020 ${nU.amber}% ${nU.red}%, #ff3b30 ${nU.red}%)`
            },
            "aria-hidden": "true"
          }), (0, kD.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${MU}% + ${8*(1-MU/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, kD.jsxs)("b", {
          children: [`${kU}%`, (0, kD.jsx)("i", {
            className: ZR()("Baf2RxPendingDot", {
              On: yU
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function hh(UU) {
      let {
        status: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)(), qU = Uh(oU, oU.baf2RxTarget), RU = iT(oU).bP, DU = yU("cryo" === RU ? `${Zh}rxRateCryo` : `${Zh}rxRateWater`, {
        rate: ST(qU.coolPerS)
      }), VU = yU(`${Zh}rxChain`, {
        pct: String(oU.baf2RxTarget),
        out: kM(qU.out),
        heat: String(Math.round(qU.settle)),
        coolant: DU
      }), kU = null !== qU.coolantSecs ? qU.coolantSecs >= 1 ? yU("cryo" === RU ? `${Zh}rxThrottleCryoOut` : `${Zh}rxThrottleWaterOut`, {
        time: DD(yU, qU.coolantSecs)
      }) : yU("cryo" === RU ? `${Zh}rxThrottleCryoDry` : `${Zh}rxThrottleWaterDry`) : null;
      return (0, kD.jsxs)("p", {
        className: "Baf2RxChain",
        children: [VU, null !== kU ? (0, kD.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", kU]
        }) : (0, kD.jsxs)("span", {
          children: [" \xb7 ", yU(`${Zh}rxChainPellets`, {
            amount: MM(qU.pelletsPerMin)
          })]
        })]
      })
    }

    function Ph(UU) {
      let {
        view: oU,
        store: yU,
        explain: RU,
        explainOnce: DU
      } = UU;
      const {
        t: VU
      } = (0, PR.J)(), {
        status: kU
      } = oU, [MU, ZU] = (0, qU.useState)(!1), nU = nh(kU, bU), hU = nh(kU, xU), PU = !nh(kU, vU), pU = kU.baf2RxHeat > 100;
      return (0, kD.jsxs)(kD.Fragment, {
        children: [(0, kD.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, kD.jsx)(Th, {
            status: kU,
            pending: oU.throttlePending,
            store: yU,
            explain: RU
          }), (0, kD.jsx)(uT, {
            on: hU,
            label: hU ? VU(`${Zh}rxOdLeft`, {
              time: DD(VU, kU.baf2RxOdLeft)
            }) : VU(`${Zh}rxOverdrive`),
            locked: PU,
            pending: 0 !== (oU.pendingFlags & xU),
            toggle: () => {
              PU ? RU(`${Zh}rxOverdriveTier`, {
                amount: String(TU(13))
              }) : hU ? yU.setFlag(xU, !1) : oU.odConfirmed ? yU.setFlag(xU, !0) : ZU(!0)
            }
          }), nU || oU.startGuard ? (0, kD.jsx)(RV.q, {
            disabled: oU.busy.has("start") || oU.startGuard,
            onClick: () => {
              yU.tap("start", (() => {
                yU.setFlag(bU, !1)
              }))
            },
            children: VU(oU.startGuard ? `${Zh}rxStarting` : `${Zh}rxStart`)
          }) : (0, kD.jsx)("span", {
            className: ZR()("Baf2RxScram", {
              Pulse: pU
            }),
            children: (0, kD.jsx)(RV.L, {
              onClick: () => {
                yU.shutDown()
              },
              children: VU(`${Zh}rxScram`)
            })
          })]
        }), (0, kD.jsx)(hh, {
          status: kU
        }), MU && (0, kD.jsx)(LT, {
          id: "baf2RxOdTitle",
          title: `${Zh}rxOdConfirmTitle`,
          body: `${Zh}rxOdConfirmBody`,
          yes: `${Zh}rxOdConfirm`,
          cancel: () => {
            ZU(!1)
          },
          confirm: () => {
            ZU(!1), yU.tap("odConfirm", (() => {
              yU.confirmOverdrive(), yU.setFlag(xU, !0)
            })), DU(`${Zh}rxWhy_overdrive`)
          }
        })]
      })
    }

    function ph(UU) {
      let {
        view: oU,
        store: yU,
        keepSize: qU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)(), {
        status: DU
      } = oU;
      return (0, kD.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, kD.jsx)(dT, {
          kind: "reactor",
          dims: oU.dims,
          cap: DU.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: UU => {
            yU.resize(UU)
          }
        }), qU ? (0, kD.jsx)(RV.g, {
          onClick: qU,
          children: RU(`${Zh}rxKeepSize`)
        }) : (0, kD.jsxs)(kD.Fragment, {
          children: [(0, kD.jsx)(uT, {
            on: oU.guide,
            label: RU(`${Zh}rxGuide`),
            toggle: () => {
              yU.toggleGuide()
            }
          }), nh(DU, gU) && (0, kD.jsx)(uT, {
            on: oU.starter,
            label: RU(`${Zh}rxStarter`),
            toggle: () => {
              yU.toggleStarter()
            }
          }), (0, kD.jsx)(zT, {
            status: DU,
            store: yU,
            busy: oU.busy.has("fill")
          })]
        })]
      })
    }

    function mh(UU) {
      let {
        need: oU,
        kind: yU = "reactor",
        explain: qU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)(), DU = oU.length <= 3, VU = oU.reduce(((UU, oU) => {
        let [, yU] = oU;
        return UU + yU
      }), 0);
      return (0, kD.jsxs)("div", {
        className: ZR()("Baf2RxParts", {
          Compact: !DU
        }),
        onClick: () => {
          qU("battery" === yU ? `${Zh}batWhy_store` : `${Zh}rxShellHint`)
        },
        children: [VU > 0 && (0, kD.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === VU ? RU(`${Zh}rxBlocksOne`) : RU(`${Zh}rxBlocks`, {
            blocks: String(VU)
          })
        }), 0 === oU.length ? (0, kD.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: RU("battery" === yU ? `${Zh}batPartsDone` : `${Zh}rxShellDone`)
        }) : fk(oU).map((UU => {
          let [oU, yU, qU] = UU;
          const VU = function(UU) {
            const oU = RM[UU];
            if (void 0 === oU) return null;
            const [yU, qU, RU] = yM[oU].colour.map((UU => Math.round(255 * UU)));
            return `rgb(${yU}, ${qU}, ${RU})`
          }(oU);
          return (0, kD.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, IR.f)(RU, oU),
            children: [(0, kD.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === VU ? {
                visibility: "hidden"
              } : {
                background: VU
              },
              title: RU(`${Zh}rxShopGhost`)
            }), (0, kD.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, kD.jsx)(mR.d, {
                itemName: oU,
                amount: 0
              })
            }), (0, kD.jsx)("span", {
              className: "Baf2RxChipName",
              children: DU ? `${yU} ${kU=(0,IR.f)(RU,oU),kU.replace(/^(Reactor|Battery) (?=\S)/,"")}` : yU
            }), qU >= yU ? (0, kD.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, kD.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: DU ? RU(`${Zh}rxShopShort`, {
                count: String(yU - qU)
              }) : "\u2212" + (yU - qU)
            })]
          }, oU);
          var kU
        }))]
      })
    }
    const Ch = "buildAFactory2Game:";

    function wh(UU) {
      var oU, yU, RU, DU, VU, kU, MU;
      let {
        store: ZU,
        close: nU
      } = UU;
      const {
        t: TU
      } = (0, PR.J)(), hU = CV(), PU = IT(ZU), {
        explained: pU,
        explain: mU
      } = QT("baf2RxExplained"), CU = (0, qU.useCallback)(((UU, oU) => {
        mU(TU(UU, oU))
      }), [mU, TU]), wU = null === PU || void 0 === PU ? void 0 : PU.status, KU = !0 === (null === wU || void 0 === wU ? void 0 : wU.baf2BatReadOnly), FU = UU => {
        wU && hU.send(AU, HU(wU.baf2BatAt, UU))
      }, [eU, lU, sU] = null !== (oU = null === PU || void 0 === PU ? void 0 : PU.dims) && void 0 !== oU ? oU : [0, 0, 0], rU = kM(null !== (yU = null === PU || void 0 === PU ? void 0 : PU.capacity) && void 0 !== yU ? yU : 0), aU = !0 === (null === wU || void 0 === wU ? void 0 : wU.baf2BatFormed), OU = null !== (RU = null === wU || void 0 === wU ? void 0 : wU.baf2BatStored) && void 0 !== RU ? RU : 0, JU = Math.max(1, null !== (DU = null === wU || void 0 === wU ? void 0 : wU.baf2BatIslandCap) && void 0 !== DU ? DU : 1), GU = Math.min(100, 100 * OU / JU), YU = null === wU || void 0 === wU ? void 0 : wU.baf2BatNetPerS, QU = function(UU, oU, yU) {
        return yU > 0 && oU >= yU ? "full" : void 0 !== UU && UU >= .05 ? "charging" : void 0 !== UU && UU <= -.05 && oU > 0 ? "draining" : "steady"
      }(YU, OU, null !== (VU = null === wU || void 0 === wU ? void 0 : wU.baf2BatIslandCap) && void 0 !== VU ? VU : 0), bU = null !== (kU = null === wU || void 0 === wU ? void 0 : wU.baf2BatMadePerS) && void 0 !== kU ? kU : 0, xU = null !== (MU = null === wU || void 0 === wU ? void 0 : wU.baf2BatUsedPerS) && void 0 !== MU ? MU : 0;
      let NU, zU = {},
        vU = "info";
      if (wU)
        if (aU) "charging" === QU ? (NU = `${Ch}batLine_charging`, zU = {
          time: DD(TU, (JU - OU) / Math.max(.05, null !== YU && void 0 !== YU ? YU : 0))
        }, vU = "ok") : "draining" === QU ? (NU = `${Ch}batLine_draining`, zU = {
          time: DD(TU, OU / Math.max(.05, -(null !== YU && void 0 !== YU ? YU : 0)))
        }, vU = "warn") : NU = "full" === QU ? `${Ch}batLine_full` : OU <= 0 && xU > 0 ? `${Ch}batLine_empty` : `${Ch}batLine_steady`;
        else {
          var tU;
          const UU = Vh({
            left: wU.baf2BatNeed.reduce(((UU, oU) => {
              let [, yU] = oU;
              return UU + yU
            }), 0),
            bad: wU.baf2BatBad,
            rods: 1,
            canFill: !0 === wU.baf2BatCanFill,
            melted: !1
          });
          NU = UU.key, zU = {
            count: String(null !== (tU = UU.params.count) && void 0 !== tU ? tU : 0)
          }, vU = UU.tone
        }
      else NU = `${Ch}batLine_steady`;
      const gU = Math.max(bU, xU, 1);
      return (0, kD.jsx)(qV.e, {
        close: nU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, kD.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, kD.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, kD.jsx)(mR.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, kD.jsxs)("div", {
                children: [(0, kD.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: TU(`${Ch}batTitle`)
                }), wU && (0, kD.jsxs)("p", {
                  className: ZR()("Baf2RxSubtitle", {
                    good: aU && "charging" === QU,
                    warn: aU && "draining" === QU
                  }),
                  children: [eU, "\xd7", lU, "\xd7", sU, " \xb7 ", TU(aU ? `${Ch}batState_${QU}` : `${Ch}rxSubPlanShort`)]
                })]
              })]
            }), (0, kD.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [wU && !KU && (0, kD.jsx)(BT, {
                kind: "battery",
                cap: aU ? rU : void 0,
                busy: null === PU || void 0 === PU ? void 0 : PU.busy.has("apart"),
                apart: () => {
                  ZU.tap("apart", (() => {
                    FU("apart")
                  }))
                }
              }), (0, kD.jsx)(RV.i, {
                onClick: nU
              })]
            })]
          }), PU && wU && (0, kD.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, kD.jsxs)("div", {
              className: ZR()("Baf2RxFlow Baf2BatFlow", {
                Plan: !aU
              }),
              children: [(0, kD.jsx)(JT, {
                kind: "Power",
                label: TU(`${Ch}batMade`),
                number: aU ? `\u26a1 ${kM(bU)}/s` : "\u2014",
                note: TU(`${Ch}batMadeNote`),
                share: aU ? bU / gU : void 0,
                onExplain: () => {
                  CU(`${Ch}batWhy_made`)
                }
              }), (0, kD.jsx)(GT, {
                kind: "Power",
                step: aU ? yh(bU, gU) : 0,
                planned: !aU
              }), (0, kD.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  CU(`${Ch}batWhy_store`)
                },
                children: [(0, kD.jsx)(YT, {
                  max: 100,
                  bands: [{
                    upTo: aU ? GU : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, kD.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, kD.jsx)("b", {
                    className: "Baf2BatStored",
                    children: aU ? TU(`${Ch}batStoredOf`, {
                      amount: kM(OU),
                      cap: kM(wU.baf2BatIslandCap)
                    }) : TU(`${Ch}batWillHold`, {
                      cap: rU
                    })
                  }), (0, kD.jsx)("span", {
                    children: TU(`${Ch}batAdds`, {
                      cap: rU
                    })
                  }), aU && (0, kD.jsx)("small", {
                    children: TU(`${Ch}batBreakNote`, {
                      cap: rU
                    })
                  })]
                })]
              }), (0, kD.jsx)(GT, {
                kind: "Power",
                step: aU ? yh(xU, gU) : 0,
                planned: !aU
              }), (0, kD.jsx)(JT, {
                kind: "Power",
                label: TU(`${Ch}batUsed`),
                number: aU ? `\u26a1 ${kM(xU)}/s` : "\u2014",
                note: TU(`${Ch}batUsedNote`),
                share: aU ? xU / gU : void 0,
                onExplain: () => {
                  CU(`${Ch}batWhy_used`)
                }
              })]
            }), (0, kD.jsx)(AT, {
              text: TU(NU, zU),
              tone: vU,
              explained: pU
            }), KU ? (0, kD.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: TU(`${Ch}rxNotYours`)
            }) : !aU && (0, kD.jsxs)(kD.Fragment, {
              children: [(0, kD.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, kD.jsx)(dT, {
                  kind: "battery",
                  dims: PU.dims,
                  cap: wU.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: UU => {
                    ZU.resize(UU)
                  }
                }), (0, kD.jsx)(uT, {
                  on: PU.guide,
                  label: TU(`${Ch}rxGuide`),
                  toggle: () => {
                    ZU.toggleGuide()
                  }
                }), wU.baf2BatCanFill && (0, kD.jsx)(RV.l, {
                  disabled: !UM("battery", wU.baf2BatNeed) || PU.busy.has("fill"),
                  onClick: () => {
                    ZU.tap("fill", (() => {
                      FU("fill")
                    }))
                  },
                  children: TU(`${Ch}rxFill`)
                })]
              }), (0, kD.jsx)(mh, {
                need: wU.baf2BatNeed,
                kind: "battery",
                explain: CU
              })]
            })]
          })]
        })
      })
    }
    const Kh = "buildAFactory2Game:",
      Fh = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function eh(UU, oU) {
      return UU === Hk ? null : oU ? "#4a4440" : UU < xk ? Fh[UU - bk] : UU === xk ? "#3fd0f0" : UU === Nk ? "#2c3e4c" : "#55585e"
    }

    function lh(UU) {
      let {
        inner: oU,
        looks: yU,
        layer: qU,
        setLayer: RU,
        glow: DU,
        melted: VU,
        explain: kU
      } = UU;
      const {
        t: MU
      } = (0, PR.J)(), [ZU, nU, TU] = oU, hU = Math.max(0, Math.min(nU - 1, qU)), PU = [];
      for (let mU = 0; mU < TU; mU++)
        for (let UU = 0; UU < ZU; UU++) {
          var pU;
          const oU = null !== (pU = yU[(hU * TU + mU) * ZU + UU]) && void 0 !== pU ? pU : Hk,
            qU = eh(oU, VU),
            RU = oU >= bk && oU < xk;
          PU.push(null === qU ? (0, kD.jsx)("circle", {
            cx: UU + .5,
            cy: mU + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${UU},${mU}`) : (0, kD.jsx)("rect", {
            x: UU + .06,
            y: mU + .06,
            width: .88,
            height: .88,
            fill: qU,
            opacity: RU && !VU ? .5 + .5 * DU : 1,
            onClick: UU => {
              UU.stopPropagation();
              const yU = Mh(oU);
              kU(yU.key, yU.params)
            }
          }, `${UU},${mU}`))
        }
      return (0, kD.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, kD.jsx)("svg", {
          className: ZR()("Baf2RxMapGrid", {
            Melted: VU
          }),
          viewBox: `0 0 ${Math.max(1,ZU)} ${Math.max(1,TU)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": MU(`${Kh}rxWhy_core`),
          onClick: () => {
            kU(`${Kh}rxWhy_core`, {})
          },
          children: PU
        }), nU > 1 && (0, kD.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, kD.jsx)("button", {
            type: "button",
            "aria-label": MU(`${Kh}rxLayerDown`),
            disabled: hU <= 0,
            onClick: () => {
              RU(hU - 1)
            },
            children: "\u25bc"
          }), (0, kD.jsxs)("span", {
            children: [(0, kD.jsx)("span", {
              className: "HideNarrow",
              children: MU(`${Kh}rxLayer`, {
                n: String(hU + 1),
                of: String(nU)
              })
            }), (0, kD.jsx)("span", {
              className: "ShowNarrow",
              children: MU(`${Kh}rxLayerShort`, {
                n: String(hU + 1),
                of: String(nU)
              })
            })]
          }), (0, kD.jsx)("button", {
            type: "button",
            "aria-label": MU(`${Kh}rxLayerUp`),
            disabled: hU >= nU - 1,
            onClick: () => {
              RU(hU + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const sh = "buildAFactory2Game:",
      rh = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: sk,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Xk,
        kind: "red"
      }],
      ah = [50, sk, 100];

    function Oh(UU) {
      let {
        stats: oU,
        t: yU,
        explain: qU
      } = UU;
      const RU = tk(oU),
        DU = Math.max(1, oU.fuelHeat, oU.cooling, oU.size),
        VU = [
          ["fuel", `${sh}rxBarRods`, oU.fuelHeat],
          ["cooling", `${sh}rxBarCooling`, oU.cooling],
          ["size", `${sh}rxBarSize`, oU.size]
        ];
      return (0, kD.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          qU(`${sh}rxWhy_bars`)
        },
        children: [(0, kD.jsx)("span", {
          className: "Baf2RxMostLine",
          children: yU(`${sh}rxMost`, {
            amount: kM(Math.min(oU.fuelHeat, oU.cooling, oU.size))
          })
        }), (0, kD.jsx)("span", {
          className: "Baf2RxMostBars",
          children: VU.map((UU => {
            let [oU, qU, VU] = UU;
            return (0, kD.jsxs)("span", {
              className: ZR()("Baf2RxMostBar", oU, {
                Low: oU === RU
              }),
              children: [(0, kD.jsx)("small", {
                children: yU(qU)
              }), (0, kD.jsx)("i", {
                children: (0, kD.jsx)("b", {
                  style: {
                    width: 100 * VU / DU + "%"
                  }
                })
              })]
            }, oU)
          }))
        })]
      })
    }

    function Jh(UU) {
      var oU;
      let {
        view: yU,
        heat: RU,
        settle: DU,
        settleLine: VU,
        settleBad: kU,
        explain: MU
      } = UU;
      const {
        t: ZU
      } = (0, PR.J)(), {
        status: nU
      } = yU, TU = nU.baf2RxAt.join(","), [hU, PU] = (0, qU.useState)((() => kh(yU.inner)));
      (0, qU.useEffect)((() => {
        PU(kh(yU.inner))
      }), [TU, yU.inner[1]]);
      const pU = null !== (oU = yU.plan) && void 0 !== oU ? oU : Wk(nU),
        mU = yU.plan ? yU.plan.powerPerUnit : nU.baf2RxStats[8],
        CU = null === RU ? null : "alarm" === (wU = uk(nU)) ? "red" : "hot" === wU ? "hot" : "warm" === wU ? "warm" : "cold";
      var wU;
      const KU = !nU.baf2RxFormed && function(UU, oU) {
          return 0 !== (UU.baf2RxFlags & oU)
        }(nU, NU),
        FU = nU.baf2RxDamage,
        eU = nU.baf2RxDamageTrend;
      return (0, kD.jsxs)("div", {
        className: ZR()("Baf2RxCore", null !== CU && void 0 !== CU ? CU : "plan"),
        children: [(0, kD.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, kD.jsx)(lh, {
            inner: yU.inner,
            looks: yU.looks,
            layer: hU,
            setLayer: PU,
            glow: nU.baf2RxFormed ? nU.baf2RxThrottle / 100 : 1,
            melted: KU,
            explain: MU
          }), (0, kD.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              MU(`${sh}rxWhy_heat`)
            },
            children: [null !== RU ? (0, kD.jsxs)(kD.Fragment, {
              children: [(0, kD.jsx)("b", {
                children: ZU(`${sh}rxHeatPct`, {
                  pct: String(RU)
                })
              }), (0, kD.jsx)("span", {
                className: ZR()("Baf2RxBand", CU),
                children: ZU(`${sh}rxBand_${CU}`)
              })]
            }) : (0, kD.jsx)("b", {
              children: ZU(`${sh}rxHeat`)
            }), null !== VU && (0, kD.jsx)("span", {
              className: ZR()("Baf2RxSettle", {
                Bad: kU
              }),
              children: VU
            }), FU >= 1 && (0, kD.jsxs)("span", {
              className: ZR()("Baf2RxDamage", eU),
              children: [ZU(`${sh}rxDamageLine`, {
                pct: String(FU)
              }), " \xb7 ", ZU(`${sh}rxDamage_${eU}`), (0, kD.jsx)("i", {
                children: (0, kD.jsx)("b", {
                  style: {
                    width: `${Math.min(100,FU)}%`
                  }
                })
              })]
            })]
          }), (0, kD.jsx)(YT, {
            max: Xk,
            bands: rh,
            ticks: ah,
            now: RU,
            settle: DU,
            settleTone: kU ? "bad" : null,
            onExplain: () => {
              MU(`${sh}rxWhy_heat`)
            }
          })]
        }), (0, kD.jsx)(Oh, {
          stats: pU,
          t: ZU,
          explain: MU
        }), mU > 0 && (0, kD.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            MU(`${sh}rxWhy_perPellet`)
          },
          children: ZU(`${sh}rxPerPellet`, {
            amount: kM(mU)
          })
        })]
      })
    }

    function Gh(UU, oU) {
      var yU;
      if (!UU.baf2RxStore) return {
        note: oU(`${sh}rxUpTo`, {
          amount: kM(UU.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [qU, RU] = UU.baf2RxStore, DU = RU > 0 ? qU / RU : 0, VU = String(Math.floor(100 * DU)), kU = null !== (yU = UU.baf2RxStoreNetPerS) && void 0 !== yU ? yU : 0, MU = function(UU) {
        var oU, yU;
        const [qU, RU] = null !== (oU = UU.baf2RxStore) && void 0 !== oU ? oU : [0, 0], DU = null !== (yU = UU.baf2RxStoreNetPerS) && void 0 !== yU ? yU : 0;
        return RU > 0 && qU >= RU - 1 ? "running" === UU.baf2RxState ? `${XT}rxStoreFull` : `${XT}rxStoreFullOnly` : DU > .05 ? `${XT}rxStoreLine` : DU < -.05 ? "running" === UU.baf2RxState ? `${XT}rxStoreUsesMore` : `${XT}rxStoreDraining` : `${XT}rxStorePct`
      }(UU);
      return {
        note: oU(MU, MU === `${sh}rxStoreLine` ? {
          pct: VU,
          time: DD(oU, (RU - qU) / kU)
        } : {
          pct: VU
        }),
        share: DU
      }
    }

    function Yh(UU) {
      let {
        view: oU,
        explain: yU,
        preview: qU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)(), {
        status: DU
      } = oU, VU = Gk(Qk(...oU.dims)), kU = oh(DU), MU = Math.min(Math.round(DU.baf2RxFuel), VU.fuel), ZU = "running" === DU.baf2RxState, nU = ZU ? yh(DU.baf2RxOut, DU.baf2RxMaxNow) : 0, TU = function(UU, oU, yU) {
        const qU = iT(UU),
          RU = "cryo" === qU.bP,
          DU = yU ? yU.coolantSecs : qU.pct >= 100 && UU.baf2RxOut >= 1 ? Uh(UU, UU.baf2RxThrottle).coolantSecs : null;
        let VU, kU = !1;
        if (qU.pct < 100) {
          const yU = 1 === qU.makersShort,
            DU = !RU && UU.baf2RxCryoOpen ? "OrCryo" : "";
          VU = qU.makersShort > 0 ? oU(RU ? `${sh}rxCryoAddMixer${yU?"":"s"}` : `${sh}rxWaterAddCondenser${yU?"":"s"}${DU}`, {
            count: String(qU.makersShort)
          }) : oU(`${sh}rxWaterNeeds`, {
            rate: ST(qU.needPerS)
          })
        } else if (null !== DU) VU = oU(`${sh}rxWaterRunsOut`, {
          time: DD(oU, DU)
        });
        else if (qU.waterBeside > 0) VU = oU(`${sh}rxCryoPlusWater`, {
          rate: ST(qU.waterBeside)
        });
        else {
          const UU = function(UU) {
            return UU.inPerS <= 0 ? "rxWaterNoSupply" : UU.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(qU);
          kU = "rxWaterNoSupply" === UU, VU = oU(`${sh}${UU}`, {
            amount: kM(qU.stored)
          })
        }
        return {
          kind: RU ? "Cryo" : "Water",
          label: oU(RU ? `${sh}rxCryo` : `${sh}rxWater`),
          number: `${ST(qU.usePerS)}/s`,
          preview: yU ? `${ST(yU.coolPerS)}/s` : null,
          note: VU,
          tone: "noWater" === UU.baf2RxState ? "danger" : kU ? "warn" : (MU = qU.pct, ZU = DU, MU < 100 ? "danger" : null === ZU ? null : ZU < 300 ? "danger" : "warn"),
          share: qU.pct / 100,
          why: RU ? `${sh}rxWhy_cryo` : `${sh}rxWhy_water`,
          short: qU.pct < 100
        };
        var MU, ZU
      }(DU, RU, qU), hU = oM(DU, VU.waste, kU), PU = Gh(DU, RU), pU = Uh(DU, DU.baf2RxTarget), mU = ZU && Math.abs(pU.settle - DU.baf2RxHeat) >= 3, CU = qU ? qU.pelletsPerMin / 60 : null;
      return (0, kD.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, kD.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, kD.jsx)(JT, {
            kind: "Fuel",
            label: RU(`${sh}rxFuel`),
            number: String(MU),
            preview: null !== CU && CU > 0 && DU.baf2RxFuel > 0 ? DD(RU, DU.baf2RxFuel / CU) : null,
            note: DU.baf2RxFuel <= 0 ? RU(`${sh}rxFuelEmpty`) : kU > 0 ? RU(`${sh}rxFuelLeft`, {
              time: DD(RU, DU.baf2RxFuel / kU)
            }) : RU(1 === MU ? `${sh}rxFuelPellet` : `${sh}rxFuelPellets`),
            tone: "noFuel" === DU.baf2RxState ? "danger" : DU.baf2RxFuel < 2 ? "warn" : null,
            share: DU.baf2RxFuel / VU.fuel,
            onExplain: () => {
              yU(`${sh}rxWhy_fuel`)
            }
          }), (0, kD.jsx)(JT, {
            kind: TU.kind,
            label: TU.label,
            number: TU.number,
            preview: TU.preview,
            note: TU.note,
            tone: TU.tone,
            share: TU.share,
            onExplain: () => {
              yU(TU.why)
            }
          })]
        }), (0, kD.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, kD.jsx)(GT, {
            kind: "Fuel",
            step: nU,
            short: "noFuel" === DU.baf2RxState
          }), (0, kD.jsx)(GT, {
            kind: TU.kind,
            step: nU,
            short: TU.short || "noWater" === DU.baf2RxState
          })]
        }), (0, kD.jsx)(Jh, {
          view: oU,
          heat: DU.baf2RxHeat,
          settle: Math.min(Xk, pU.settle),
          settleLine: mU ? RU(`${sh}rxHeatSettles`, {
            pct: String(Math.round(pU.settle)),
            time: DD(RU, pU.settleS)
          }) : null,
          settleBad: pU.settle > 100,
          explain: yU
        }), (0, kD.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, kD.jsx)(GT, {
            kind: "Power",
            step: nU
          }), (0, kD.jsx)(GT, {
            kind: "Waste",
            step: ZU && DU.baf2RxFuel - DU.baf2RxPu > 0 ? nU : 0,
            short: hU.full
          })]
        }), (0, kD.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, kD.jsx)(JT, {
            kind: "Power",
            label: RU(`${sh}rxPowerOut`),
            number: `\u26a1 ${kM(DU.baf2RxOut)}/s`,
            preview: qU ? kM(qU.out) : null,
            note: PU.note,
            share: PU.share,
            onExplain: () => {
              yU(`${sh}rxWhy_power`)
            }
          }), (0, kD.jsx)(JT, {
            kind: "Waste",
            label: RU(`${sh}rxWaste`),
            number: `${Math.floor(DU.baf2RxWaste)}/${VU.waste}`,
            note: hU.full ? RU(`${sh}rxWasteFull`) : null !== hU.fullInS ? RU(`${sh}rxWasteFullIn`, {
              time: DD(RU, hU.fullInS)
            }) : RU(`${sh}rxWasteSpent`),
            tone: "wasteFull" === DU.baf2RxState ? "danger" : hU.full ? "warn" : null,
            share: DU.baf2RxWaste / VU.waste,
            onExplain: () => {
              yU(`${sh}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Qh(UU) {
      let {
        view: oU,
        explain: yU
      } = UU;
      const {
        t: qU
      } = (0, PR.J)(), RU = oU.plan;
      if (!RU) return null;
      const DU = RU.fuelHeat <= 0 ? null : RU.cooling > 0 ? Math.min(Xk, 100 * RU.fuelHeat / RU.cooling) : Xk,
        VU = qU(`${sh}rxPlanAtFull`);
      return (0, kD.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, kD.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, kD.jsx)(JT, {
            kind: "Fuel",
            label: qU(`${sh}rxFuel`),
            number: qU(`${sh}rxPlanPerMin`, {
              amount: MM(RU.pelletsPerMin)
            }),
            note: qU(`${sh}rxPlanPellets`),
            onExplain: () => {
              yU(`${sh}rxWhy_fuel`)
            }
          }), (0, kD.jsx)(JT, {
            kind: "Water",
            label: qU(`${sh}rxWater`),
            number: `${ST(RU.waterPerS)}/s`,
            note: oU.status.baf2RxCryoOpen && RU.waterPerS > 0 ? qU(`${sh}rxPlanOrCryo`, {
              rate: ST(jk(RU, Do.g) * Do.o)
            }) : VU,
            onExplain: () => {
              yU(`${sh}rxWhy_water`)
            }
          })]
        }), (0, kD.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, kD.jsx)(GT, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, kD.jsx)(GT, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, kD.jsx)(Jh, {
          view: oU,
          heat: null,
          settle: DU,
          settleLine: null === DU ? null : qU(`${sh}rxPlanHeat`, {
            pct: String(Math.round(DU))
          }),
          settleBad: null !== DU && DU > 100,
          explain: yU
        }), (0, kD.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, kD.jsx)(GT, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, kD.jsx)(GT, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, kD.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, kD.jsx)(JT, {
            kind: "Power",
            label: qU(`${sh}rxPowerOut`),
            number: `\u26a1 ${kM(RU.max)}/s`,
            note: VU,
            onExplain: () => {
              yU(`${sh}rxWhy_power`)
            }
          }), (0, kD.jsx)(JT, {
            kind: "Waste",
            label: qU(`${sh}rxWaste`),
            number: qU(`${sh}rxPlanPerMin`, {
              amount: MM(RU.pelletsPerMin)
            }),
            note: qU(`${sh}rxWasteSpent`),
            onExplain: () => {
              yU(`${sh}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Ah = "buildAFactory2Game:";

    function Hh(UU, oU) {
      return 0 !== (UU.baf2RxFlags & oU)
    }

    function bh(UU) {
      var oU, yU;
      let {
        store: RU,
        close: DU
      } = UU;
      const {
        t: VU
      } = (0, PR.J)(), kU = IT(RU), {
        explained: MU,
        hinting: ZU,
        explain: nU,
        explainOnce: TU
      } = QT("baf2RxExplained"), hU = (0, qU.useCallback)(((UU, oU) => {
        nU(VU(UU, oU))
      }), [nU, VU]), PU = (0, qU.useCallback)(((UU, oU) => {
        TU(UU, VU(UU, oU))
      }), [TU, VU]), [pU, mU] = (0, qU.useState)(!1), [CU, wU] = (0, qU.useState)(!1), KU = null === kU || void 0 === kU ? void 0 : kU.status, FU = null === KU || void 0 === KU ? void 0 : KU.baf2RxAt.join(","), eU = !0 === (null === KU || void 0 === KU ? void 0 : KU.baf2RxFormed);
      (0, qU.useEffect)((() => {
        wU(!1), mU(!1)
      }), [FU, eU]), (0, qU.useEffect)((() => () => {
        RU.closed()
      }), [RU]);
      const lU = void 0 !== KU && Hh(KU, tU),
        sU = KU ? eU ? uk(KU) : null !== kU && void 0 !== kU && kU.plan ? function(UU, oU) {
          if (UU <= 0) return "off";
          if (oU <= 0) return "alarm";
          const yU = 100 * UU / oU;
          return yU < 50 ? "calm" : yU < gk ? "warm" : yU <= 100 ? "hot" : "alarm"
        }(kU.plan.fuelHeat, kU.plan.cooling) : "off" : "off",
        rU = KU ? Ek(KU) : null,
        aU = kU ? eU ? Dh(kU.status) : function(UU) {
          var oU, yU;
          const {
            status: qU
          } = UU;
          return Vh({
            left: qU.baf2RxNeed.reduce(((UU, oU) => {
              let [, yU] = oU;
              return UU + yU
            }), 0),
            bad: qU.baf2RxBad,
            rods: null !== (oU = null === (yU = UU.plan) || void 0 === yU ? void 0 : yU.rods) && void 0 !== oU ? oU : 0,
            canFill: Hh(qU, zU),
            melted: Hh(qU, NU),
            idle: UU.looks.reduce(((UU, oU) => UU + (oU === Nk ? 1 : 0)), 0)
          })
        }(kU) : null,
        OU = ZU && null !== aU && ("ok" === aU.tone || "info" === aU.tone),
        JU = KU ? function(UU) {
          const oU = 0 !== (UU.baf2RxFlags & bU),
            yU = UU.baf2RxHeat < ak;
          return 0 !== (UU.baf2RxFlags & NU) || yU && (oU || !UU.baf2RxFormed) ? null : UU.baf2RxFormed && !oU ? {
            key: `${dk}rxApartScram`,
            params: {}
          } : {
            key: `${dk}rxApartCooling`,
            params: {
              pct: String(ak)
            }
          }
        }(KU) : null,
        [GU, YU, QU] = null !== (oU = null === kU || void 0 === kU ? void 0 : kU.dims) && void 0 !== oU ? oU : [0, 0, 0],
        AU = `${GU}\xd7${YU}\xd7${QU}`;
      return (0, kD.jsx)(qV.e, {
        close: DU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, kD.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, kD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, kD.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, kD.jsx)(jT, {
                mood: sU
              }), (0, kD.jsxs)("div", {
                children: [(0, kD.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: VU(`${Ah}rxTitle`)
                }), kU && (0, kD.jsxs)("p", {
                  className: ZR()("Baf2RxSubtitle", eU && (null === rU || void 0 === rU ? void 0 : rU.tone)),
                  children: [eU && !lU ? (0, kD.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": VU(`${Ah}rxChangeSize`),
                    onClick: () => {
                      if (!KU) return;
                      const UU = Hh(KU, bU);
                      var oU;
                      (oU = {
                        scram: UU,
                        heat: KU.baf2RxHeat
                      }).scram && oU.heat < ak ? mU(!0) : hU(UU ? `${Ah}rxResizeCooling` : `${Ah}rxResizeHot`, {
                        pct: String(ak)
                      })
                    },
                    children: [AU, " \u270e"]
                  }) : AU, " \xb7 ", VU(eU ? null !== (yU = null === rU || void 0 === rU ? void 0 : rU.label) && void 0 !== yU ? yU : `${Ah}rxState_running` : `${Ah}rxSubPlanShort`)]
                })]
              })]
            }), (0, kD.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [kU && !lU && (0, kD.jsx)(BT, {
                kind: "reactor",
                busy: kU.busy.has("apart"),
                whyNot: JU ? () => {
                  hU(JU.key, JU.params)
                } : null,
                apart: () => {
                  RU.tap("apart", (() => {
                    RU.send("apart")
                  }))
                }
              }), (0, kD.jsx)(RV.i, {
                onClick: DU
              })]
            })]
          }), kU && aU && (0, kD.jsxs)("div", {
            className: "Baf2RxBody",
            children: [eU ? (0, kD.jsx)(Yh, {
              view: kU,
              explain: hU,
              preview: fT(kU.status)
            }) : (0, kD.jsx)(Qh, {
              view: kU,
              explain: hU
            }), (0, kD.jsx)(AT, {
              text: OU ? `${qh(VU,aU)} ${VU(`${Ah}rxTapHint`)}` : qh(VU, aU),
              tone: aU.tone,
              explained: MU
            }), lU ? (0, kD.jsxs)(kD.Fragment, {
              children: [(0, kD.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: VU(`${Ah}rxNotYours`)
              }), (0, kD.jsx)(vT, {
                status: kU.status,
                store: RU,
                readOnly: !0
              })]
            }) : eU && !CU ? (0, kD.jsxs)(kD.Fragment, {
              children: [(0, kD.jsx)(Ph, {
                view: kU,
                store: RU,
                explain: hU,
                explainOnce: PU
              }), void 0 !== kU.status.baf2RxLayout && xT(kU.status) && (0, kD.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, kD.jsx)(vT, {
                  status: kU.status,
                  store: RU,
                  readOnly: !1,
                  bare: !0
                }), (0, kD.jsx)(zT, {
                  status: kU.status,
                  store: RU,
                  busy: kU.busy.has("fill")
                })]
              })]
            }) : (0, kD.jsxs)(kD.Fragment, {
              children: [(0, kD.jsx)(ph, {
                view: kU,
                store: RU,
                keepSize: eU ? () => {
                  wU(!1)
                } : void 0
              }), ik(kU.dims, kU.status.baf2RxDims) && (0, kD.jsx)(mh, {
                need: kU.status.baf2RxNeed,
                explain: hU
              }), (0, kD.jsx)(vT, {
                status: kU.status,
                store: RU,
                readOnly: !1
              })]
            }), pU && (0, kD.jsx)(LT, {
              id: "baf2ResizeTitle",
              title: `${Ah}rxResizeConfirmTitle`,
              body: `${Ah}rxResizeConfirmBody`,
              yes: `${Ah}rxChangeSize`,
              cancel: () => {
                mU(!1)
              },
              confirm: () => {
                mU(!1), wU(!0)
              }
            })]
          })]
        })
      })
    }
    class xh {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(UU) {
        this.view = UU;
        for (const oU of this.listeners) oU()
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

    function Nh(UU) {
      let {
        requests: oU,
        store: yU,
        power: RU,
        water: DU,
        reactor: VU,
        battery: kU,
        collider: MU,
        terminal: ZU,
        quests: nU,
        tutorial: TU,
        close: hU,
        leave: PU,
        askIslands: pU,
        showCore: mU,
        openSocial: CU
      } = UU;
      const {
        userContext: wU
      } = (0, Tk.c)(), KU = nk.featureFlags.useSocialFeatures && wU.isLoggedIn(), [FU, eU] = (0, qU.useState)((() => yU.get()));
      (0, qU.useEffect)((() => yU.subscribe((() => {
        eU(yU.get())
      }))), [yU]);
      const lU = "islands" === (null === FU || void 0 === FU ? void 0 : FU.kind) ? FU.backToCore : void 0;
      return (0, kD.jsxs)(dV, {
        requests: oU,
        children: ["core" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(dn, {
          view: FU.core,
          close: hU,
          askIslands: pU
        }), "dropMap" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(Wn, {
          message: FU.dropMap,
          quests: nU,
          close: hU,
          leave: PU
        }), "islands" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(pT, {
          message: FU.islands,
          arrivedAtMs: FU.arrivedAtMs,
          close: lU ? () => {
            mU(lU)
          } : hU,
          leave: PU,
          openSocial: KU ? CU : null
        }), "quests" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(Zn, {
          store: nU,
          tutorial: TU,
          close: hU
        }), "transfer" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(QZ, {
          message: FU.transfer,
          arrivedAtMs: FU.arrivedAtMs,
          close: hU,
          leave: PU
        }), "power" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(hV, {
          store: RU,
          close: hU
        }), "water" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(SV, {
          store: DU,
          close: hU
        }), "reactor" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(bh, {
          store: VU,
          close: hU
        }), "battery" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(wh, {
          store: kU,
          close: hU
        }), "collider" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(dM, {
          store: MU,
          close: hU
        }), "terminal" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (0, kD.jsx)(OT, {
          store: ZU,
          close: hU,
          send: UU => {
            oU.send(Vo, UU)
          }
        })]
      })
    }
    var zh = yU(41426);

    function vh(UU, oU) {
      return UU.distSq - oU.distSq
    }
    class th {
      constructor() {
        this.list = [], this.pool = []
      }
      add(UU, oU, yU, qU) {
        let RU = this.pool[this.list.length];
        RU || (RU = {
          x: 0,
          y: 0,
          distSq: 0,
          element: oU,
          liftRem: yU,
          dot: qU
        }, this.pool.push(RU)), RU.x = UU.x, RU.y = UU.y, RU.distSq = UU.distSq, RU.element = oU, RU.liftRem = yU, RU.dot = qU, this.list.push(RU)
      }
    }
    class gh {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = UU, this.sizes = new WeakMap, this.observer = new ResizeObserver((UU => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const oU of UU) {
            const UU = oU.borderBoxSize[0];
            "dot" !== oU.target.dataset.crowded && 0 !== UU.inlineSize && 0 !== UU.blockSize && this.sizes.set(oU.target, {
              width: UU.inlineSize,
              height: UU.blockSize
            })
          }
        })), this.remPx = 16, this.TT = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.mF = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.mF)
      }
      observe(UU) {
        this.observer.observe(UU)
      }
      unobserve(UU) {
        this.observer.unobserve(UU)
      }
      run(UU) {
        const oU = UU.list;
        oU.sort(vh);
        const yU = this.pxPerVw,
          qU = this.pxPerVh;
        this.TT.length = 0, this.hud && this.TT.push(...this.hud.boxes(performance.now()));
        for (const DU of oU) {
          var RU;
          const UU = this.sizes.get(DU.element);
          let oU = "no";
          if (UU && UU.width > 0) {
            const RU = DU.x * yU,
              VU = DU.y * qU - DU.liftRem * this.remPx;
            this.fit(RU, VU, UU.width, UU.height) || (oU = DU.dot && this.fit(RU, VU, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (RU = DU.element.dataset.crowded) && void 0 !== RU ? RU : "no") !== oU && ("no" === oU ? delete DU.element.dataset.crowded : DU.element.dataset.crowded = oU), "hidden" !== oU && (0, zh.c)(DU.element, DU.x, DU.y)
        }
        oU.length = 0
      }
      fit(UU, oU, yU, qU) {
        const RU = UU - yU / 2,
          DU = UU + yU / 2,
          VU = oU - qU,
          kU = this.TT;
        for (let MU = 0; MU < kU.length; MU += 4)
          if (RU < kU[MU + 1] - 2 && DU > kU[MU] + 2 && VU < kU[MU + 3] - 2 && oU > kU[MU + 2] + 2) return !1;
        return kU.push(RU, DU, VU, oU), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.mF)
      }
    }
    const Lh = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Ih {
      constructor() {
        this.cards = Lh.map((UU => document.getElementsByClassName(UU))), this.watched = Lh.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(UU) {
        UU - this.refreshedAt > 1e3 && (this.refreshedAt = UU, this.stale = !0);
        for (let yU = 0; yU < this.cards.length; yU++) {
          var oU;
          const UU = null !== (oU = this.cards[yU][0]) && void 0 !== oU ? oU : null;
          UU !== this.watched[yU] && this.watch(yU, UU)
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
        for (const oU of this.watched) {
          if (!oU || oU.closest(".NoRoom")) continue;
          const yU = oU.getBoundingClientRect();
          let qU = yU.top,
            RU = yU.bottom;
          if (oU === this.watched[0] && this.hud) {
            const UU = this.hud.getBoundingClientRect();
            qU = Math.max(qU, UU.top), RU = Math.min(RU, UU.bottom)
          }
          yU.width > 0 && RU > qU && UU.push(yU.left, yU.right, qU, RU)
        }
      }
      watch(UU, oU) {
        const yU = this.watched[UU];
        var qU, RU;
        (yU && this.sizes.unobserve(yU), this.watched[UU] = oU, this.stale = !0, oU && this.sizes.observe(oU), 0 === UU) && (null === (qU = this.hud) || void 0 === qU || qU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (RU = null === oU || void 0 === oU ? void 0 : oU.closest(".Baf2QuestHud")) && void 0 !== RU ? RU : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Bh = yU(41430);
    class jh {
      constructor(UU) {
        this.onElement = UU, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(UU) {
        const oU = [];
        for (let yU = 0; yU + 4 < UU.length; yU += 5) {
          const qU = [UU[yU], UU[yU + 1], UU[yU + 2]];
          oU.push({
            key: qU.join(","),
            pos: qU,
            status: uq[UU[yU + 3]],
            kind: wo[UU[yU + 4]]
          })
        }
        this.markers = oU, this.keys = new Set(oU.map((UU => {
          let {
            key: oU
          } = UU;
          return oU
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
        let oU = this.refs.get(UU);
        return oU || (oU = oU => {
          const yU = this.elements.get(UU);
          var qU, RU;
          yU && (null === (qU = this.onElement) || void 0 === qU || qU.call(this, yU, !1));
          oU ? (this.elements.set(UU, oU), null === (RU = this.onElement) || void 0 === RU || RU.call(this, oU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
        }, this.refs.set(UU, oU)), oU
      }
      onAfterRender(UU, oU, yU) {
        for (const qU of this.markers) {
          const RU = this.elements.get(qU.key);
          if (!RU) continue;
          const DU = (0, Bh.d)(RU, UU, oU, qU.pos, 1.05, 24);
          DU && yU.add(DU, RU, .45, !0)
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }
    const Sh = {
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
    const dh = (0, qU.memo)((function(UU) {
        let {
          status: oU,
          kind: yU,
          bindRef: qU
        } = UU;
        const {
          t: RU
        } = (0, PR.J)(), DU = function(UU, oU) {
          var yU;
          if ("noFuel" === UU) {
            var qU, RU;
            const UU = null === (qU = ao[oU]) || void 0 === qU || null === (RU = qU.fuels) || void 0 === RU ? void 0 : RU.find((UU => Eo.includes(UU)));
            return null !== UU && void 0 !== UU ? UU : Sh.noFuel
          }
          return void 0 !== (null === (yU = ao[oU]) || void 0 === yU ? void 0 : yU.cryoMade) ? "noOutlet" === UU ? "Fluid Pipe" : "noInput" === UU ? "Biomass" : Sh[UU] : Sh[UU]
        }(oU, yU);
        return (0, kD.jsxs)("div", {
          className: ZR()("Baf2StallMarker", oU),
          ref: qU,
          hidden: !0,
          children: [DU && (0, kD.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, kD.jsx)(mR.d, {
              itemName: DU,
              amount: 0
            })
          }), (0, kD.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === oU ? "?" : "!"
          }), (0, kD.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: RU(`buildAFactory2Game:stallTag_${oU}`)
          })]
        })
      })),
      uh = (0, qU.memo)((function(UU) {
        let {
          controller: oU
        } = UU;
        const [yU, RU] = (0, qU.useState)((() => oU.get()));
        return (0, qU.useEffect)((() => (RU(oU.get()), oU.subscribe((() => {
          RU(oU.get())
        })))), [oU]), (0, kD.jsx)("div", {
          className: "Baf2StallMarkers",
          children: yU.map((UU => (0, kD.jsx)(dh, {
            status: UU.status,
            kind: UU.kind,
            bindRef: oU.bind(UU.key)
          }, UU.key)))
        })
      })),
      Xh = ky.j + 150;
    class Eh {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(UU, oU) {
        const yU = oU - UU;
        null === this.offset || yU < this.offset ? this.offset = yU : this.offset = Math.min(yU, this.offset + .02 * (oU - this.sampledAt)), this.sampledAt = oU
      }
      toLocal(UU) {
        var oU;
        return UU + (null !== (oU = this.offset) && void 0 !== oU ? oU : 0) + Xh
      }
    }
    var Wh = yU(41434);
    const ch = 15 * Math.PI / 180,
      ih = Math.SQRT2,
      fh = [4, 2];

    function UP(UU, oU) {
      const yU = [1 / 0, 1 / 0, 1 / 0],
        qU = [-1 / 0, -1 / 0, -1 / 0];
      for (const MU of UU)
        for (let UU = 0; UU < 3; UU++) yU[UU] = Math.min(yU[UU], MU[UU]), qU[UU] = Math.max(qU[UU], MU[UU]);
      const RU = (yU[0] + qU[0]) / 2,
        DU = (yU[1] + qU[1]) / 2,
        VU = (yU[2] + qU[2]) / 2;
      let kU = 0;
      for (const MU of UU) kU = Math.max(kU, Math.hypot(MU[0] - RU, MU[1] - DU, MU[2] - VU));
      return {
        x: RU,
        y: DU,
        z: VU,
        r: kU + oU
      }
    }

    function oP(UU, oU, yU) {
      const qU = oU.x - UU.x,
        RU = oU.y - UU.y,
        DU = oU.z - UU.z,
        VU = Math.sqrt(qU * qU + RU * RU + DU * DU);
      if (VU <= oU.r + 8) return 1;
      const kU = oU.r / VU,
        MU = Math.sqrt(1 - kU * kU),
        ZU = MU < -UU.cosHalf,
        nU = (qU * UU.dx + RU * UU.dy + DU * UU.dz) / VU;
      if (!ZU && nU < UU.cosHalf * MU - UU.sinHalf * kU) return 0;
      const TU = yU * ih * UU.frameMs * UU.pxPerBlock / (VU - oU.r);
      for (let hU = 0; hU < fh.length; hU++)
        if (TU * fh[hU] <= 1) return fh[hU];
      return 1
    }

    function yP(UU, oU) {
      return {
        name: UU,
        at: oU,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const qP = [0, 0, 0];

    function RP(UU, oU, yU) {
      let [, qU, RU, DU, VU, kU] = oU;
      const MU = ky.e * (null !== VU && void 0 !== VU ? VU : 1),
        ZU = [];
      for (let PU = 0; PU < qU.length; PU += 3) ZU.push([qU[PU] + .5, qU[PU + 1] + .65, qU[PU + 2] + .5]);
      const nU = [];
      for (let PU = 0; PU < ZU.length - 1; PU++) {
        const [UU, oU] = [ZU[PU], ZU[PU + 1]];
        nU.push([(UU[0] + oU[0]) / 2, (UU[1] + oU[1]) / 2, (UU[2] + oU[2]) / 2])
      }
      const TU = ZU.slice(1, -1),
        hU = new Uint8Array(TU.length);
      for (const PU of null !== kU && void 0 !== kU ? kU : []) hU[PU >> 1] |= 1 & PU ? 2 : 1;
      return {
        island: UU,
        length: TU.length,
        loop: DU,
        cellsPerMs: MU,
        edges: nU,
        eC: TU,
        bounds: UP([...nU, ...TU], .3),
        changed: !0,
        culled: !1,
        hide: hU,
        items: RU.map((UU => {
          let [oU, qU] = UU;
          return yP(oU, (0, ky.D)(oU, qU, yU, MU).at)
        }))
      }
    }

    function DP(UU, oU) {
      const {
        items: yU
      } = UU;
      if (0 === yU.length) return;
      const qU = UU.length / UU.cellsPerMs,
        RU = Math.floor((oU - yU[0].at) / qU) - 1;
      if (RU > 0)
        for (const DU of yU) DU.at += RU * qU
    }

    function VP(UU, oU) {
      const yU = Math.min(Math.floor(oU), UU.length - 1),
        qU = UU.hide[yU];
      return 0 !== qU && 0 !== (qU & (oU - yU < .5 ? 1 : 2))
    }

    function kP(UU, oU) {
      const yU = Math.min(Math.floor(oU), UU.length - 1),
        qU = oU - yU,
        RU = qU < .5,
        DU = RU ? UU.edges[yU] : UU.eC[yU],
        VU = RU ? UU.eC[yU] : UU.edges[yU + 1],
        kU = RU ? 2 * qU : 2 * qU - 1;
      qP[0] = DU[0] + (VU[0] - DU[0]) * kU, qP[1] = DU[1] + (VU[1] - DU[1]) * kU, qP[2] = DU[2] + (VU[2] - DU[2]) * kU
    }
    const MP = Math.PI / 4;
    class ZP {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Eh, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.mF = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(UU) {
        const oU = performance.now();
        this.clock.sample(UU.baf2BeltLinesAt, oU), this.queue(UU.baf2BeltLinesAt, UU, 0, null, null, 0), this.applyDue(oU)
      }
      onMoves(UU) {
        const oU = performance.now(),
          yU = UU.baf2BeltMovesAt;
        this.clock.sample(yU, oU);
        for (const [qU, RU, DU, VU] of UU.baf2BeltMoveList) null === RU ? this.queue(yU - DU, null, qU, null, null, null !== VU && void 0 !== VU ? VU : 0) : this.queue(yU - DU, null, qU, RU, null !== VU && void 0 !== VU ? VU : null, 0);
        this.applyDue(oU)
      }
      start(UU) {
        this.pool = new Wh.d(UU, {
          scale: .3,
          yaw: MP
        }, 64), this.mF(), window.addEventListener("resize", this.mF)
      }
      onAfterRender(UU) {
        const {
          pool: oU
        } = this;
        if (!oU) return;
        const yU = performance.now(),
          qU = yU - this.lastRenderAt;
        this.lastRenderAt = yU, qU < 100 && (this.frameMs += .1 * (qU - this.frameMs));
        const RU = yU + this.frameMs;
        this.applyDue(RU);
        const DU = UU.cameraPosition,
          VU = oU.follow(DU);
        this.setView(UU, DU);
        const kU = this.frame++;
        for (let MU = 0; MU < this.shown.length; MU++) {
          const UU = this.shown[MU],
            yU = oP(this.view, UU.bounds, UU.cellsPerMs),
            qU = UU.culled && 0 !== yU;
          if (UU.culled = 0 === yU, !VU && !UU.changed && !qU && (0 === yU || (kU + MU) % yU !== 0)) continue;
          UU.changed = !1, UU.loop && (DP(UU, RU), (0, ky.x)(UU.items, UU.length, RU, UU.cellsPerMs));
          let DU = UU.length;
          for (let kU = 0; kU < UU.items.length; kU++) {
            const yU = UU.items[kU],
              qU = (0, ky.F)(yU.at, DU, RU, UU.cellsPerMs);
            if (DU = qU - ky.p, VP(UU, qU)) {
              null === yU.kind || yU.hidden || (yU.kind.hide(yU.slot), yU.hidden = !0);
              continue
            }
            let MU = yU.kind;
            if (null === MU) {
              if (MU = oU.kindOf(yU.name), null === MU) continue;
              yU.kind = MU, yU.slot = MU.take(), yU.hidden = !0, yU.drawn = NaN
            } else if (qU === yU.drawn && !yU.hidden && !VU) continue;
            kP(UU, qU), MU.write(yU.slot, qP[0], qP[1], qP[2]), yU.hidden = !1, yU.drawn = qU
          }
        }
        oU.commit()
      }
      dispose() {
        var UU;
        window.removeEventListener("resize", this.mF), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (UU = this.pool) || void 0 === UU || UU.dispose(), this.pool = null
      }
      setView(UU, oU) {
        const {
          cameraDir: yU,
          lastDir: qU
        } = this, RU = UU.cameraDirection;
        for (let nU = 0; nU < 3; nU++) qU[nU] = yU[nU], yU[nU] = RU[nU];
        const DU = yU[0] * qU[0] + yU[1] * qU[1] + yU[2] * qU[2],
          VU = Number.isNaN(DU) ? 0 : Math.acos(Math.min(1, Math.max(-1, DU))),
          {
            width: kU,
            height: MU
          } = this,
          ZU = UU.tanHalfFovX;
        ! function(UU, oU, yU, qU, RU, DU, VU) {
          let kU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          UU.x = oU[0], UU.y = oU[1], UU.z = oU[2], UU.dx = yU[0], UU.dy = yU[1], UU.dz = yU[2];
          const MU = Math.min(Math.PI, Math.atan(Math.sqrt(qU * qU + RU * RU)) + ch + kU);
          UU.cosHalf = Math.cos(MU), UU.sinHalf = Math.sin(MU), UU.pxPerBlock = DU / (2 * RU), UU.frameMs = VU
        }(this.view, oU, yU, ZU, ZU * MU / kU, MU * window.devicePixelRatio, this.frameMs, VU)
      }
      queue(UU, oU, yU, qU, RU, DU) {
        const VU = Math.max(this.clock.toLocal(UU), this.lastPendingAt);
        this.lastPendingAt = VU, this.pending.push({
          at: VU,
          lines: oU,
          line: yU,
          name: qU,
          pos: RU,
          idx: DU
        })
      }
      applyDue(UU) {
        const {
          pending: oU
        } = this;
        for (; this.pendingHead < oU.length && oU[this.pendingHead].at <= UU;) {
          const UU = oU[this.pendingHead++];
          if (UU.lines) this.applyLines(UU.lines, UU.at), UU.lines = null;
          else {
            const oU = this.lines.get(UU.line);
            oU && this.applyMove(oU, UU, UU.at)
          }
        }
        this.pendingHead === oU.length ? (oU.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > oU.length && (oU.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(UU, oU) {
        this.clearIsland(UU.baf2BeltIsland);
        for (const yU of UU.baf2BeltLineList) this.lines.set(yU[0], RP(UU.baf2BeltIsland, yU, oU));
        this.shown = [...this.lines.values()]
      }
      applyMove(UU, oU, yU) {
        let {
          name: qU,
          pos: RU,
          idx: DU
        } = oU;
        UU.changed = !0, UU.loop && (DP(UU, yU), (0, ky.x)(UU.items, UU.length, yU, UU.cellsPerMs)), null !== qU && null !== RU ? (0, ky.B)(UU.items, UU.length, yP(qU, yU), RU, yU, UU.cellsPerMs) : null !== qU ? UU.items.push(yP(qU, yU)) : UU.items.length > DU && this.release((0, ky.I)(UU.items, UU.length, yU, UU.cellsPerMs, DU))
      }
      clearIsland(UU) {
        for (const [oU, yU] of this.lines)
          if (yU.island === UU) {
            for (const UU of yU.items) this.release(UU);
            this.lines.delete(oU)
          }
      }
      release(UU) {
        null !== UU.kind && (UU.kind.release(UU.slot), UU.kind = null, UU.slot = -1, UU.hidden = !0, UU.drawn = NaN)
      }
    }
    var nP = yU(39550),
      TP = yU(41445);

    function hP(UU) {
      let {
        depth: oU,
        store: yU,
        t: RU
      } = UU;
      const DU = function(UU) {
        const [oU, yU] = (0, qU.useState)(UU.lastPlayerY());
        return (0, AZ.i)(rR, yU), (0, qU.useEffect)((() => {
          yU(UU.lastPlayerY())
        }), [UU]), oU
      }(yU);
      if (null === DU) return null;
      const [VU, kU] = oU, MU = DU > VU ? VU : null !== kU && DU < kU ? kU : null, ZU = {
        y: RD(DU),
        target: null === MU ? "" : RD(MU)
      };
      return (0, kD.jsx)("span", {
        className: ZR()("Baf2QuestDepth", {
          Reached: null === MU
        }),
        children: RU(`${NZ}${null===MU?"questDepthReached":"questDepth"}`, ZU)
      })
    }

    function PP(UU) {
      let {
        also: oU,
        view: yU,
        t: qU
      } = UU;
      return (0, kD.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, kD.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, kD.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, kD.jsx)("strong", {
            children: qU(`${NZ}questAlsoDownHere`)
          }), (0, kD.jsx)("span", {
            className: "Baf2QuestChips",
            children: oU.map((UU => {
              let [oU, RU, DU, VU] = UU;
              return (0, kD.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": qU(`${NZ}questAlsoItem`, {
                  item: vZ(qU, yU.itemNames[oU], oU),
                  have: String(RU),
                  need: String(DU)
                }),
                children: [(0, kD.jsx)(LZ, {
                  item: oU
                }), (0, kD.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${RU}/${DU}`
                }), null !== VU && (0, kD.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: qU(`${NZ}questAlsoDepth`, {
                    y: RD(VU)
                  })
                })]
              }, oU)
            }))
          })]
        })]
      })
    }
    var pP = yU(5261);

    function mP(UU) {
      let {
        expanded: oU,
        inventoryOpen: yU,
        children: RU
      } = UU;
      const DU = (0, qU.useRef)(null);
      return (0, qU.useEffect)((() => {
        const UU = DU.current,
          oU = null === UU || void 0 === UU ? void 0 : UU.closest(".RightElements"),
          qU = null === UU || void 0 === UU ? void 0 : UU.firstElementChild;
        if (!UU || !oU || !qU) return;
        return (0, TP.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [oU, qU], (() => {
          const RU = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === RU.length) return;
          const DU = Math.max(...RU.map((UU => UU.getBoundingClientRect().bottom))),
            VU = oU.getBoundingClientRect(),
            kU = yU ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (kU) {
            const oU = parseFloat(getComputedStyle(qU).marginLeft) + parseFloat(getComputedStyle(qU).marginRight),
              yU = VU.right - kU.getBoundingClientRect().right - 8 - oU;
            UU.style.setProperty("--baf2-quest-room", `${yU}px`), UU.classList.toggle("NoRoom", yU < 150)
          } else UU.style.removeProperty("--baf2-quest-room"), UU.classList.remove("NoRoom");
          const MU = DU - VU.top + 8,
            ZU = function(UU, oU, yU) {
              const qU = oU.getBoundingClientRect(),
                RU = UU.getBoundingClientRect(),
                DU = (0, pP.i)(RU.left, RU.right, qU.top + yU);
              if (null !== DU && DU < qU.bottom) return DU - qU.top;
              return qU.height - (parseFloat(getComputedStyle(oU).paddingBottom) || 0)
            }(UU, oU, MU) - 8,
            nU = window.innerHeight / 2 - VU.top,
            {
              top: TU,
              maxHeight: hU
            } = function(UU, oU, yU, qU, RU) {
              const DU = Math.min(yU, Math.max(0, oU - UU)),
                VU = RU ? UU : Math.max(UU, Math.min(qU - DU / 2, oU - DU));
              return {
                top: VU,
                maxHeight: Math.max(0, oU - VU)
              }
            }(MU, ZU, function(UU) {
              const oU = UU.firstElementChild,
                yU = oU ? oU.scrollHeight - oU.clientHeight : 0;
              return UU.getBoundingClientRect().height + Math.max(0, yU)
            }(qU), nU, (0, VD.b)());
          UU.style.top = `${TU}px`, UU.style.maxHeight = `${hU}px`
        }))
      }), [yU]), (0, kD.jsx)("div", {
        ref: DU,
        className: ZR()("Baf2QuestHud", {
          Expanded: oU
        }),
        children: RU
      })
    }

    function CP(UU) {
      let {
        amount: oU,
        t: yU
      } = UU;
      return (0, kD.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, kD.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, kD.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: yU(`${NZ}questStepsDone`, {
            amount: String(oU)
          })
        })]
      })
    }

    function wP(UU) {
      let {
        pulse: oU
      } = UU;
      return 0 === oU ? null : (0, kD.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, oU)
    }

    function KP(UU) {
      var oU;
      let {
        store: yU
      } = UU;
      const RU = (0, AZ.l)(sR, yU.get()),
        [DU, VU] = (0, qU.useState)(!1),
        {
          t: kU
        } = (0, PR.J)(),
        MU = (0, VD.d)(),
        {
          openInGameMenuName: ZU,
          openEverythingMenuName: nU
        } = (0, VR.q)(["openInGameMenuName", "openEverythingMenuName"]),
        TU = "inventory" === ZU && null === nU,
        hU = null !== ZU && !TU || null !== nU;
      if (! function(UU) {
          return null !== UU.name || null !== UU.side
        }(RU) || hU || "off" === RU.tutorial) return null;
      const PU = QR(RU.rows),
        pU = PU.filter((UU => UU.done)).length,
        mU = function(UU, oU) {
          const yU = bR(UU);
          let qU = 0;
          return UU.filter(((UU, RU) => !!UU.justFinished || !(UU.done || RU < yU || qU > oU) && (qU++, !0)))
        }(RU.rows, MU ? 0 : 2),
        CU = MU ? mU : function(UU, oU) {
          const yU = oU.filter((UU => !UU.justFinished));
          if (yU.length < 2) return [...oU];
          const qU = UU.indexOf(yU[0]),
            RU = UU.indexOf(yU[yU.length - 1]),
            DU = new Set(QR(UU));
          return UU.filter(((UU, yU) => oU.includes(UU) || UU.done && DU.has(UU) && yU > qU && yU < RU))
        }(RU.rows, mU),
        wU = DU ? RU.rows : CU,
        KU = DU || MU ? [] : function(UU, oU) {
          const yU = new Array(oU.length + 1).fill(0),
            qU = new Set(QR(UU));
          let RU = 0;
          for (const DU of UU) RU < oU.length && DU === oU[RU] ? RU++ : DU.done && qU.has(DU) && yU[RU]++;
          return yU
        }(RU.rows, CU),
        FU = DU || CU.length < RU.rows.length || null !== RU.reward,
        eU = YR(RU),
        lU = eU ? kU(`${NZ}questLineComplete`) : RU.tier ? jZ(kU, RU.tier) : kU(`${NZ}currentQuest`),
        sU = function(UU) {
          var oU, yU;
          if (YR(UU)) return null;
          const qU = null === (oU = UU.chapters) || void 0 === oU ? void 0 : oU.find((oU => {
            let [yU] = oU;
            return yU === UU.tier
          }));
          if (!qU) return null;
          const RU = qU[1].filter((UU => !UU[4]));
          if (0 === RU.length) return null;
          const DU = null === (yU = UU.name) || void 0 === yU ? void 0 : yU[0],
            VU = UU => RU.findIndex((oU => oU[0] === DU && (!UU || !oU[3]))),
            kU = VU(!0),
            MU = kU >= 0 ? kU : VU(!1);
          if (MU >= 0) return [MU + 1, RU.length];
          const ZU = RU.filter((UU => UU[3])).length;
          return [Math.min(ZU + 1, RU.length), RU.length]
        }(RU);
      return (0, kD.jsx)(nP.d, {
        placement: "topRight",
        children: (0, kD.jsx)(mP, {
          expanded: DU,
          inventoryOpen: TU,
          children: (0, kD.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: zZ,
            children: [null !== RU.name && (0, kD.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, kD.jsx)(wP, {
                pulse: RU.pulse
              }), (0, kD.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, kD.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [lU, sU && (0, kD.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": kU(`${NZ}questPlaceLabel`, {
                      n: String(sU[0]),
                      total: String(sU[1])
                    }),
                    children: kU(`${NZ}questPlace`, {
                      n: String(sU[0]),
                      total: String(sU[1])
                    })
                  }), RU.tier && RU.core && !eU && (0, kD.jsx)(SZ, {
                    core: RU.core,
                    t: kU
                  })]
                })
              }), (0, kD.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: kU(`${NZ}${RU.name[0]}`, tZ(RU.name[1]))
              }), (PU.length > 1 || FU) && (0, kD.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [PU.length > 1 && (0, kD.jsx)(dZ, {
                  rows: PU,
                  t: kU
                }), FU && (0, kD.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": DU,
                  onClick: () => {
                    VU(!DU)
                  },
                  children: [(0, kD.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: kU(`${NZ}questStepsToggle`, {
                      done: String(pU),
                      total: String(PU.length)
                    })
                  }), (0, kD.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: DU ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, kD.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [wU.map(((UU, oU) => {
                  var DU;
                  const VU = UU.current && RU.depth;
                  return (0, kD.jsxs)(qU.Fragment, {
                    children: [(null !== (DU = KU[oU]) && void 0 !== DU ? DU : 0) > 0 && (0, kD.jsx)(CP, {
                      amount: KU[oU],
                      t: kU
                    }), (0, kD.jsx)(uZ, {
                      row: UU,
                      view: RU,
                      t: kU,
                      extra: VU && (0, kD.jsx)(hP, {
                        depth: VU,
                        store: yU,
                        t: kU
                      })
                    })]
                  }, UU.id)
                })), (null !== (oU = KU[wU.length]) && void 0 !== oU ? oU : 0) > 0 && (0, kD.jsx)(CP, {
                  amount: KU[wU.length],
                  t: kU
                }), RU.also.length > 0 && (0, kD.jsx)(PP, {
                  also: RU.also,
                  view: RU,
                  t: kU
                })]
              }), DU && RU.reward && (0, kD.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [kU(`${NZ}questReward`), (0, kD.jsx)(LZ, {
                  item: RU.reward
                }), vZ(kU, RU.itemNames[RU.reward], RU.reward)]
              })]
            }), RU.side && (0, kD.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [JR(RU, Date.now()) && (0, kD.jsx)(wP, {
                pulse: RU.sideCameUpAt
              }), (0, kD.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: kU(`${NZ}questSide`)
              }), (0, kD.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: kU(`${NZ}${RU.side.name[0]}`, tZ(RU.side.name[1]))
              }), (0, kD.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, kD.jsx)(uZ, {
                  row: RU.side.row,
                  view: RU,
                  t: kU
                })
              })]
            })]
          })
        })
      })
    }
    const FP = "baf2ToastView";
    class eP {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = UU, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: UU,
          holdMs: oU
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const UU = this.dropCovered();
          UU && this.show(UU.message, UU.holdMs)
        }), 250));
        const yU = this.dropCovered();
        null !== yU && (yU.holdMs > 0 || "baf2ToastCelebrate" === yU.message.baf2ToastStyle) && "baf2ToastCelebrate" !== UU.baf2ToastStyle && this.show(yU.message, yU.holdMs);
        const qU = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== UU.baf2ToastStyle && qU > 0) return this.pending = {
          message: UU,
          holdMs: oU
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const UU = this.pending;
          this.pending = null, UU && this.present(UU.message, UU.holdMs)
        }), qU));
        this.present(UU, oU)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(UU, oU) {
        this.clearTimers(), this.pending = null;
        const yU = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: UU.baf2ToastText,
          style: UU.baf2ToastStyle,
          swapped: yU,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === UU.baf2ToastStyle ? 1500 : oU), this.MT();
        const qU = Math.min(8e3, Math.max(1e3, UU.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), qU)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.MT(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.MT()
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
      MT() {
        FR.m.MT(FP, this.view, !0)
      }
    }
    var lP = yU(76);
    const sP = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function rP(UU) {
      let {
        store: oU
      } = UU;
      const yU = (0, AZ.l)(FP, oU.get()),
        {
          openInGameMenuName: qU,
          openEverythingMenuName: RU
        } = (0, VR.q)(["openInGameMenuName", "openEverythingMenuName"]),
        DU = yU && (0, kD.jsxs)("div", {
          className: ZR()("Baf2Toast", sP[yU.style], {
            Swapped: yU.swapped,
            Leaving: yU.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === yU.style && (0, kD.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, kD.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, kD.jsx)(CR.c, {
              text: yU.text
            })
          })]
        }, yU.id);
      return null !== qU && null === RU ? (0, lP.createPortal)((0, kD.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: DU
      }), document.body) : (0, kD.jsx)(nP.d, {
        children: DU
      })
    }
    const aP = "baf2AreaView";
    class OP {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.AZ = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.AZ = null
      }
      arrive(UU, oU) {
        oU && function(UU) {
          return "home" === UU.baf2AreaPlace && void 0 !== UU.baf2AreaNameText
        }(UU) ? this.AZ = UU : this.show(UU)
      }
      release() {
        const UU = this.AZ;
        null !== UU && this.show(UU)
      }
      show(UU) {
        this.clearTimer(), this.AZ = null;
        const oU = void 0 === UU.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: UU,
          ms: oU
        }, this.MT(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.MT()
        }), oU)
      }
      dispose() {
        this.clearTimer(), this.AZ = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      MT() {
        FR.m.MT(aP, this.view, !0)
      }
    }

    function JP(UU) {
      var oU;
      let {
        store: yU
      } = UU;
      const {
        t: qU
      } = (0, PR.J)(), RU = (0, AZ.l)(aP, yU.get());
      if (!RU) return null;
      const {
        area: DU
      } = RU, VU = DU.baf2AreaResetMinutes;
      return (0, kD.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": DU.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${RU.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, kD.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), DU.baf2AreaHeading && (0, kD.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: qU(DU.baf2AreaHeading)
        }), (0, kD.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (oU = DU.baf2AreaNameText) && void 0 !== oU ? oU : qU(DU.baf2AreaName)
        }), DU.baf2AreaNote && (0, kD.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: qU(DU.baf2AreaNote)
        }), void 0 !== VU && (0, kD.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: qU("buildAFactory2Game:areaWildsReset", {
            time: DD(qU, 60 * VU)
          })
        })]
      }, RU.id)
    }
    const GP = "baf2GearGauge";
    class YP {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      iC(UU) {
        var oU;
        if (this.clearLinger(), null === UU.gearPowerKind) return void this.set(null);
        const yU = "jetpack" === UU.gearPowerKind && (qU = UU.gearChargeState, RU = UU.gearCharge, "flying" === qU || "charging" === qU || "outOfCharge" === qU || "ceiling" === qU || "offPlot" === qU || "noPower" === qU && RU <= 0);
        var qU, RU;
        const DU = !0 === (null === (oU = this.view) || void 0 === oU ? void 0 : oU.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          VU = yU || "jetpack" === UU.gearPowerKind && DU;
        this.set({
          gauge: UU,
          jetShown: VU
        }), VU && !yU && (this.lingerTimer = setTimeout((() => {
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
        this.view = UU, FR.m.MT(GP, UU, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const QP = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function AP(UU) {
      let {
        store: oU
      } = UU;
      const yU = (0, AZ.l)(GP, oU.get());
      return yU ? "jetpack" === yU.gauge.gearPowerKind ? (0, kD.jsx)(HP, {
        view: yU
      }) : (0, kD.jsx)(bP, {
        gauge: yU.gauge
      }) : null
    }

    function HP(UU) {
      let {
        view: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)(), {
        gauge: qU
      } = oU, RU = qU.gearChargeMax > 0 ? Math.max(0, Math.min(1, qU.gearCharge / qU.gearChargeMax)) : 0, DU = QP[qU.gearChargeState], VU = DU ? yU(DU) : null;
      return (0, kD.jsxs)("div", {
        className: ZR()("Baf2JetArc", {
          Shown: oU.jetShown,
          Low: RU < .2,
          Warm: RU >= .2 && RU < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - RU)
        },
        "aria-hidden": !oU.jetShown,
        children: [(0, kD.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, kD.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: xP,
            pathLength: 100
          }), (0, kD.jsx)("path", {
            className: "Baf2JetArcFill",
            d: xP,
            pathLength: 100
          })]
        }), (0, kD.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * RU), "%"]
        }), VU && (0, kD.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: VU
        })]
      })
    }

    function bP(UU) {
      let {
        gauge: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)(), qU = function(UU, oU) {
        switch (oU.gearPowerKind) {
          case "skyPack":
            return UU("buildAFactory2Game:gearSkyPack", {
              charge: oU.gearCharge,
              max: oU.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return UU("buildAFactory2Game:gearIslandDraw", {
              power: Ro(oU.gearIslandPower),
              cost: Ro(oU.gearCostPerUse)
            });
          case "barrier":
            return UU("buildAFactory2Game:gearBarrier", {
              shield: Math.round(oU.gearCharge),
              max: oU.gearChargeMax,
              power: Ro(oU.gearIslandPower)
            });
          default:
            return null
        }
      }(yU, oU);
      return null === qU ? null : (0, kD.jsx)(nP.d, {
        children: (0, kD.jsx)("div", {
          className: ZR()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === oU.gearChargeState || "outOfCharge" === oU.gearChargeState
          }),
          role: "status",
          children: qU
        })
      })
    }
    const xP = (() => {
      const UU = UU => {
        const oU = UU * Math.PI / 180;
        return `${(40*Math.cos(oU)).toFixed(2)} ${(40*Math.sin(oU)).toFixed(2)}`
      };
      return `M ${UU(160)} A 40 40 0 1 1 ${UU(380)}`
    })();
    class NP {
      constructor(UU) {
        this.onElement = UU, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      iC(UU) {
        let oU = UU.baf2LabelsReset || UU.baf2LabelsIsland !== this.island;
        oU && (this.labels.clear(), this.island = UU.baf2LabelsIsland);
        for (const [yU, qU, RU, DU, VU] of UU.baf2LabelsList) {
          const UU = `${yU},${qU},${RU}`,
            kU = this.labels.get(UU);
          null === DU ? oU = this.labels.delete(UU) || oU : kU && kU.item === DU && (kU.count === VU || kU.count >= 0 && VU >= 0) ? kU.count !== VU && (kU.count = VU, this.writeCount(UU, VU)) : (this.labels.set(UU, {
            key: UU,
            pos: [yU, qU, RU],
            item: DU,
            count: VU
          }), this.writeCount(UU, VU), oU = !0)
        }
        if (this.changes++, oU) {
          this.snapshot = [...this.labels.values()];
          for (const UU of this.listeners) UU()
        }
      }
      bindCount(UU) {
        const oU = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${UU}`;
        let yU = this.countRefs.get(oU);
        return yU || (yU = yU => {
          var qU, RU;
          yU ? (this.countElements.set(oU, yU), this.writeCount(UU, null !== (qU = null === (RU = this.labels.get(UU)) || void 0 === RU ? void 0 : RU.count) && void 0 !== qU ? qU : -1)) : (this.countElements.delete(oU), this.countRefs.delete(oU))
        }, this.countRefs.set(oU, yU)), yU
      }
      setCountWords(UU) {
        this.countWords = UU;
        for (const [oU, yU] of this.labels) this.writePart(`words|${oU}`, UU(yU.count), yU.count)
      }
      writeCount(UU, oU) {
        this.writePart(`bare|${UU}`, qD(oU), oU), this.countElements.has(`words|${UU}`) && this.writePart(`words|${UU}`, this.countWords(oU), oU)
      }
      writePart(UU, oU, yU) {
        const qU = this.countElements.get(UU);
        if (!qU || yU < 0) return;
        const RU = qU.firstChild;
        RU && 3 === RU.nodeType && !RU.nextSibling ? RU.nodeValue !== oU && (RU.nodeValue = oU) : qU.textContent !== oU && (qU.textContent = oU)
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
        let oU = this.refs.get(UU);
        return oU || (oU = oU => {
          const yU = this.elements.get(UU);
          var qU, RU;
          yU && (null === (qU = this.onElement) || void 0 === qU || qU.call(this, yU, !1));
          oU ? (this.elements.set(UU, oU), null === (RU = this.onElement) || void 0 === RU || RU.call(this, oU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
        }, this.refs.set(UU, oU)), oU
      }
      onAfterRender(UU, oU, yU, qU) {
        for (const RU of this.snapshot) {
          const DU = this.elements.get(RU.key);
          if (!DU) continue;
          if (qU(RU.key)) {
            (0, zh.d)(DU, !0);
            continue
          }
          const VU = (0, Bh.d)(DU, UU, oU, RU.pos, 1.1, 24);
          VU && yU.add(VU, DU, 0, !1)
        }
      }
    }
    const zP = (0, qU.memo)((function(UU) {
        let {
          item: oU
        } = UU;
        return (0, kD.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, kD.jsx)(mR.d, {
            itemName: oU,
            amount: 0
          })
        })
      })),
      vP = (0, qU.memo)((function(UU) {
        let {
          label: oU,
          bindRef: yU,
          countRef: qU,
          wordsRef: RU
        } = UU;
        return (0, kD.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: yU,
          hidden: !0,
          children: [(0, kD.jsx)(zP, {
            item: oU.item
          }), oU.count >= 0 && (0, kD.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, kD.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: RU
            }), (0, kD.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: qU
            })]
          })]
        })
      })),
      tP = (0, qU.memo)((function(UU) {
        let {
          store: oU
        } = UU;
        const {
          t: yU
        } = (0, PR.J)(), [RU, DU] = (0, qU.useState)((() => oU.list()));
        return (0, qU.useEffect)((() => (DU(oU.list()), oU.subscribe((() => {
          DU(oU.list())
        })))), [oU]), (0, qU.useEffect)((() => {
          oU.setCountWords((UU => yU("buildAFactory2Game:labelSiloCount", {
            count: qD(UU)
          })))
        }), [oU, yU]), (0, kD.jsx)("div", {
          className: "Baf2IslandLabels",
          children: RU.map((UU => -2 === UU.count ? null : (0, kD.jsx)(vP, {
            label: UU,
            bindRef: oU.bind(UU.key),
            countRef: oU.bindCount(UU.key),
            wordsRef: oU.bindCount(UU.key, "words")
          }, UU.key)))
        })
      })),
      gP = {
        read: () => !0,
        write: () => {}
      };

    function LP(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }

    function IP(UU) {
      let [oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU] = UU;
      const PU = void 0 === TU || void 0 === hU ? function(UU) {
        return [Math.floor((UU - 1) / 2), 0]
      }(DU) : [TU, hU];
      return {
        kind: 0 === MU ? "reactor" : "battery",
        box: xy([oU, yU, qU], RU, DU, VU, kU, PU),
        formed: 1 === ZU,
        level: nU
      }
    }
    class BP {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gP;
        this.guideSetting = UU, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = UU.read()
      }
      iC(UU) {
        var oU;
        const yU = new Map;
        for (const qU of UU.baf2RxPlanList) {
          const UU = IP(qU);
          yU.set(LP(UU.box.ctrl), UU)
        }
        this.plans = yU, this.layouts = new Map((null !== (oU = UU.baf2RxLayouts) && void 0 !== oU ? oU : []).map((UU => {
          let [oU, yU, qU, RU] = UU;
          return [LP([oU, yU, qU]), RU]
        }))), this.predicted.clear(), UU.baf2RxFormedAt && (this.formed = {
          ctrl: UU.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const qU of [...this.startersOff]) {
          const UU = yU.get(qU);
          UU && !UU.formed || this.startersOff.delete(qU)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((UU => this.planByKey(UU)))
      }
      planAt(UU) {
        return this.planByKey(LP(UU))
      }
      predictSize(UU, oU) {
        this.predicted.set(LP(UU), oU), this.changed()
      }
      unpredict(UU) {
        this.predicted.delete(LP(UU)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(UU) {
        var oU;
        const yU = LP(UU);
        return this.predicted.has(yU) ? null : null !== (oU = this.layouts.get(yU)) && void 0 !== oU ? oU : null
      }
      showsStarter(UU) {
        return !this.startersOff.has(LP(UU))
      }
      setStarter(UU, oU) {
        const yU = LP(UU);
        oU ? this.startersOff.delete(yU) : this.startersOff.add(yU), this.changed()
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
        const oU = this.plans.get(UU);
        if (!oU) return null;
        const yU = this.predicted.get(UU);
        return yU ? {
          ...oU,
          box: zy(oU.box, oU.kind, yU[0], yU[1], yU[2])
        } : oU
      }
      changed() {
        this.version++;
        for (const UU of this.listeners) UU()
      }
    }
    var jP = yU(224),
      SP = yU(41451);

    function dP(UU, oU) {
      const yU = UU.w - 2,
        qU = UU.d - 2;
      return 1 === function(UU, oU, yU, qU) {
        const [RU, DU, VU] = UU;
        if (Number(RU <= 2) + Number(DU <= 2) + Number(VU <= 2) >= 2) return function(UU, oU, yU) {
          return (UU + oU + yU) % 2 === 0 ? 1 : 3
        }(oU, yU, qU);
        const [kU, MU] = RU >= DU && RU >= VU ? [yU, qU] : DU >= VU ? [oU, qU] : [oU, yU];
        return kU % 2 === 0 && MU % 2 === 0 ? 1 : 3
      }([yU, UU.h - 2, qU], oU % yU, Math.floor(oU / (yU * qU)), Math.floor(oU / yU) % qU) ? "rod" : "channel"
    }

    function uP(UU, oU, yU) {
      if ("reactor" !== UU.kind || UU.formed || !oU) return !1;
      const qU = gy(UU.box);
      for (let RU = 0; RU < qU; RU++) {
        const UU = yU(RU);
        if (null !== UU && ly(UU)) return !1
      }
      return !0
    }

    function XP(UU, oU, yU, qU, RU) {
      var DU;
      let VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const kU = dy(UU.box, oU),
        MU = Wy(UU.kind, kU, yU);
      if ("wrong" === MU || "blocked" === MU) return "wrong";
      if (!RU) return null;
      if ("inside" === kU && "reactor" === UU.kind && "Air" === sy(yU)) {
        if (null !== VU) {
          var ZU;
          const yU = HT[bT(VU, uy(UU.box, oU))];
          return yU && null !== (ZU = qM(yU)) && void 0 !== ZU ? ZU : null
        }
        if (qU) return dP(UU.box, uy(UU.box, oU))
      }
      if ("missing" !== MU) return null;
      const nU = cy(UU.kind, kU);
      return null === nU ? null : null !== (DU = qM(nU)) && void 0 !== DU ? DU : null
    }
    const EP = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function WP(UU, oU, yU) {
      const qU = yU => {
        const qU = oU(jy(UU.box, yU));
        return null !== qU && function(UU, oU) {
          return "reactor" !== UU.kind || oU !== Iy(UU.box) && "inside" !== dy(UU.box, oU)
        }(UU, yU) && "ok" !== Wy(UU.kind, dy(UU.box, yU), qU)
      };
      if (yU) {
        const DU = Sy(UU.box, [Math.floor(yU[0]), Math.floor(yU[1]), Math.floor(yU[2])]);
        if (DU >= 0 && (qU(DU) || (RU = DU, "reactor" === UU.kind && "inside" === dy(UU.box, RU) && "Air" === oU(jy(UU.box, RU))))) return DU
      }
      var RU;
      const DU = gy(UU.box);
      for (let VU = 0; VU < DU; VU++)
        if (qU(VU)) return VU;
      return -1
    }

    function cP(UU, oU) {
      return Math.floor(oU / (UU.w * UU.d))
    }

    function iP(UU, oU, yU) {
      return yU >= 0 && cP(UU, oU) > cP(UU, yU)
    }

    function fP(UU, oU) {
      return oU >= 0 && UU.h >= 3 && cP(UU, oU) === UU.h - 1
    }

    function Up(UU) {
      const oU = sy(UU);
      return oU === ny || "Collider" === oU || "Laser" === oU || oU.startsWith("_Collider ")
    }

    function op(UU, oU, yU, qU) {
      if (qU(UU)) return null;
      if (!EP.every((oU => {
          let [qU, RU, DU] = oU;
          const VU = yU([UU[0] + qU, UU[1] + RU, UU[2] + DU]);
          return null !== VU && !Qy("reactor", VU) && "reactor" !== ry(VU)
        }))) return null;
      const RU = Ay("reactor").min,
        DU = xy([UU[0], UU[1], UU[2]], function(UU, oU) {
          const yU = oU[0] - (UU[0] + .5),
            qU = oU[2] - (UU[2] + .5);
          return Math.abs(yU) >= Math.abs(qU) ? yU >= 0 ? 2 : 4 : qU >= 0 ? 1 : 3
        }(UU, oU), RU, RU, RU, Ny("reactor", RU)),
        VU = Iy(DU);
      let kU = !0;
      for (let MU = 0; MU < gy(DU) && kU; MU++) {
        if (MU === VU) continue;
        const UU = jy(DU, MU),
          oU = yU(UU);
        kU = !qU(UU) && (null === oU || !Up(oU))
      }
      return {
        box: DU,
        fits: kU
      }
    }
    const yp = yM,
      qp = "baf2Goal",
      Rp = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Dp = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Vp = .4;

    function kp(UU, oU) {
      let [yU, qU, RU] = UU;
      const DU = (0, SP.n)([yU - .02, qU - .02, RU - .02], [yU + 1.02, qU + 1.02, RU + 1.02], .07);
      return oU && (DU.push([
        [yU + .5, qU + 1 + .7, RU + .5],
        [.08, 1.4, .08]
      ]), DU.push([
        [yU + .5, qU + 1 + 1.4 + .2, RU + .5],
        [Vp, Vp, Vp]
      ])), DU
    }

    function Mp(UU, oU) {
      let [yU, qU, RU] = oU;
      return UU.isBlockInLoadedChunk(yU, qU, RU) ? UU.blockIdToBlockName(UU.getBlockId(yU, qU, RU)) : null
    }
    let Zp = null;
    const np = new Set;
    let Tp = null;

    function hp(UU) {
      Zp = UU;
      for (const oU of np) oU(UU)
    }
    class Pp {
      constructor(UU) {
        var oU;
        this.plans = UU, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (oU = UU => {
          var oU, yU;
          this.setGoal(null !== (oU = null === UU || void 0 === UU ? void 0 : UU.goal) && void 0 !== oU ? oU : null, null !== (yU = null === UU || void 0 === UU ? void 0 : UU.startsBattery) && void 0 !== yU && yU)
        }, Tp ??= [FR.m.subscribe("setDirectionArrow", (UU => {
          let {
            id: oU,
            position: yU,
            text: qU
          } = UU;
          oU === qp && hp({
            goal: [Math.floor(yU[0]), Math.floor(yU[1]), Math.floor(yU[2])],
            startsBattery: JSON.stringify(null !== qU && void 0 !== qU ? qU : null).includes("arrowStartBattery")
          })
        })), FR.m.subscribe("clearDirectionArrow", (UU => {
          let {
            id: oU
          } = UU;
          null !== oU && oU !== qp || hp(null)
        }))], np.add(oU), oU(Zp), () => {
          np.delete(oU)
        })
      }
      onAfterRender(UU, oU) {
        const yU = performance.now();
        if (this.cues.length > 0) {
          const oU = .55 + .45 * Math.sin(yU / 1100 * Math.PI * 2);
          for (const yU of this.cues) UU.setGameMesh(yU, {
            visibility: oU
          })
        }
        if (yU - this.lastCheckMs < 150) return;
        this.lastCheckMs = yU;
        const qU = this.plans.all().filter((UU => {
            const [yU, qU, RU] = UU.box.ctrl;
            return (!UU.formed || null !== this.plans.layoutOf(UU.box.ctrl)) && (yU - oU[0]) ** 2 + (qU - oU[1]) ** 2 + (RU - oU[2]) ** 2 <= 2304
          })),
          RU = function(UU, oU) {
            const yU = jP.f.rT,
              qU = new Map;
            for (const DU of oU) {
              const oU = jy(DU.box, 0),
                VU = jy(DU.box, gy(DU.box) - 1),
                kU = [Math.min(oU[0], VU[0]), Math.min(oU[1], VU[1]), Math.min(oU[2], VU[2])].map((UU => Math.floor(UU / yU))),
                MU = [Math.max(oU[0], VU[0]), Math.max(oU[1], VU[1]), Math.max(oU[2], VU[2])].map((UU => Math.floor(UU / yU)));
              for (let yU = kU[0]; yU <= MU[0]; yU++)
                for (let oU = kU[1]; oU <= MU[1]; oU++)
                  for (let DU = kU[2]; DU <= MU[2]; DU++) {
                    var RU;
                    qU.set(`${yU},${oU},${DU}`, null !== (RU = UU.getChunkVersion(yU, oU, DU)) && void 0 !== RU ? RU : -1)
                  }
            }
            return qU
          }(UU, qU);
        this.plans.getVersion() === this.storeVersion && (function(UU, oU) {
          if (UU.size !== oU.size) return !1;
          for (const [yU, qU] of UU)
            if (oU.get(yU) !== qU) return !1;
          return !0
        }(RU, this.chunkVersions) || yU - this.lastRescanMs < 600) || (this.lastRescanMs = yU, this.storeVersion = this.plans.getVersion(), this.chunkVersions = RU, this.redraw(UU, qU))
      }
      dispose(UU) {
        this.unwatch(), Zp = null, this.clearMeshes(UU), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(UU, oU) {
        var yU;
        (null === UU || void 0 === UU ? void 0 : UU.join()) === (null === (yU = this.goal) || void 0 === yU ? void 0 : yU.join()) && oU === this.startsBattery || (this.goal = UU, this.startsBattery = oU, this.storeVersion = -1)
      }
      redraw(UU, oU) {
        const yU = oU => Mp(UU, oU),
          qU = new Map,
          RU = [],
          DU = this.plans.guideOn();
        for (const ZU of oU) {
          const UU = DU && uP(ZU, this.plans.showsStarter(ZU.box.ctrl), (UU => yU(jy(ZU.box, UU)))),
            oU = "reactor" === ZU.kind ? this.plans.layoutOf(ZU.box.ctrl) : null,
            VU = DU && !ZU.formed ? WP(ZU, yU, this.goal) : -1;
          VU >= 0 && RU.push([jy(ZU.box, VU), fP(ZU.box, VU)]);
          const kU = gy(ZU.box);
          for (let RU = 0; RU < kU; RU++) {
            const kU = jy(ZU.box, RU),
              MU = yU(kU),
              nU = null === MU ? null : XP(ZU, RU, MU, UU, DU, oU);
            if (null !== nU) {
              const UU = "wrong" !== nU && iP(ZU.box, RU, VU),
                oU = UU ? `${nU}Dim` : nU;
              let yU = qU.get(oU);
              yU || (yU = {
                draw: {
                  ghost: nU,
                  dim: UU
                },
                list: []
              }, qU.set(oU, yU)), yU.list.push(kU)
            }
          }
        }
        if (DU && this.startsBattery && this.goal) {
          const [UU, oU, RU] = this.goal, DU = [];
          for (const [qU, VU, kU] of Rp) {
            const MU = [UU + qU, oU + VU, RU + kU];
            "Air" === yU(MU) && DU.push(MU)
          }
          if (DU.length > 0) {
            var VU;
            const UU = null !== (VU = qU.get("cell")) && void 0 !== VU ? VU : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            UU.list.push(...DU), qU.set("cell", UU)
          }
        }
        const kU = [...qU.keys()].sort(),
          MU = [...kU.map((UU => `${UU}:${qU.get(UU).list.join(";")}`)), `cue:${RU.join(";")}`].join("|");
        if (MU !== this.shownKey) {
          this.shownKey = MU, this.clearMeshes(UU);
          for (const oU of kU) {
            const {
              draw: yU,
              list: RU
            } = qU.get(oU);
            this.meshes.push(this.build(UU, yU, RU))
          }
          for (const [oU, yU] of RU) this.cues.push((0, SP.i)(UU, kp(oU, yU), Dp))
        }
      }
      build(UU, oU, yU) {
        let {
          ghost: qU,
          dim: RU
        } = oU;
        const {
          size: DU,
          colour: VU,
          alpha: kU
        } = yp[qU], MU = yU[0], ZU = [], nU = [];
        for (const [TU, hU, PU] of yU)(0, SP.e)(ZU, nU, [TU - MU[0] + .5, hU - MU[1] + .5, PU - MU[2] + .5], [DU, DU, DU]);
        return UU.createGameMesh({
          positions: ZU,
          indices: nU
        }, {
          rgb: VU,
          alpha: kU * (RU ? .3 : 1)
        }, MU)
      }
      clearMeshes(UU) {
        for (const oU of [...this.meshes, ...this.cues]) UU.disposeGameMesh(oU);
        this.meshes = [], this.cues = []
      }
    }
    const pp = [.56, .83, 1],
      mp = [1, .3, .25];
    class Cp {
      constructor(UU) {
        this.plans = UU, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(UU, oU, yU) {
        var qU;
        const RU = performance.now();
        if (RU - this.lastCheckMs < 150) return;
        this.lastCheckMs = RU;
        const DU = oU => Mp(UU, oU),
          VU = null === (qU = UU.PDU(oU)) || void 0 === qU ? void 0 : qU.name,
          kU = VU && "Reactor Frame" === sy(VU) ? UU.getTargetedBlock() : null,
          MU = kU ? [kU.OC[0], kU.OC[1], kU.OC[2]] : null,
          ZU = null !== MU && "Air" === DU(MU) && MU.every(((UU, oU) => Math.abs(UU + .5 - yU[oU]) <= 8)) ? op(MU, yU, DU, (UU => this.inPlan(UU))) : null,
          nU = ZU ? `${ZU.box.ctrl.join()}|${ZU.box.rot}|${ZU.fits}` : "";
        nU !== this.shownKey && this.show(UU, nU, ZU)
      }
      dispose(UU) {
        this.clear(UU), this.shownKey = ""
      }
      inPlan(UU) {
        return this.plans.all().some((oU => Sy(oU.box, UU) >= 0))
      }
      show(UU, oU, yU) {
        if (this.clear(UU), this.shownKey = oU, !yU) return;
        const {
          box: qU,
          fits: RU
        } = yU, DU = RU ? pp : mp, {
          lo: VU,
          hi: kU
        } = ZM(qU);
        this.meshes.push((0, SP.i)(UU, (0, SP.n)(VU, kU, .05), {
          rgb: DU,
          alpha: 1
        }));
        const MU = [],
          ZU = jy(qU, 0)[1];
        for (let nU = 0; nU < qU.w * qU.d; nU++) {
          const [UU, , oU] = jy(qU, nU);
          MU.push([
            [UU + .5, ZU + .02 + .01, oU + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, SP.i)(UU, MU, {
          rgb: DU,
          alpha: .25
        }))
      }
      clear(UU) {
        for (const oU of this.meshes) UU.disposeGameMesh(oU);
        this.meshes = []
      }
    }
    const wp = "buildAFactory2Game:";

    function Kp(UU, oU, yU) {
      const qU = UU => {
          const [yU, qU, RU] = UU.box.ctrl;
          return yU === oU[0] && qU === oU[1] && RU === oU[2]
        },
        RU = UU.find((UU => qU(UU) || Sy(UU.box, oU) >= 0));
      if (!RU) return null;
      const DU = function(UU, oU, yU) {
        const {
          w: qU,
          h: RU,
          d: DU
        } = UU.box, VU = "reactor" === UU.kind ? `${wp}rxTitle` : `${wp}batTitle`;
        if (UU.formed) return {
          key: `${wp}lookPlanFormed`,
          kindKey: VU,
          w: qU,
          h: RU,
          d: DU,
          count: 0
        };
        let kU = 0,
          MU = 0;
        for (let nU = 0; nU < gy(UU.box); nU++) {
          const oU = yU(jy(UU.box, nU)),
            qU = null === oU ? "ok" : Wy(UU.kind, dy(UU.box, nU), oU);
          kU += "missing" === qU ? 1 : 0, MU += "wrong" === qU || "blocked" === qU ? 1 : 0
        }
        const ZU = function(UU, oU, yU) {
          if (oU < 0 || null === yU) return;
          const qU = dy(UU.box, oU),
            RU = Wy(UU.kind, qU, yU);
          return "blocked" === RU ? `${wp}lookWhy_blocked` : "wrong" === RU ? "ctrl" === qU ? `${wp}lookWhy_ctrl` : `${wp}lookWhy_reactor_${qU}` : void 0
        }(UU, Sy(UU.box, oU), yU([oU[0], oU[1], oU[2]]));
        if (kU > 0) return {
          key: `${wp}lookPlanToBuild`,
          kindKey: VU,
          w: qU,
          h: RU,
          d: DU,
          count: kU,
          why: ZU
        };
        if (MU > 0) return {
          key: `${wp}lookPlanTakeOut`,
          kindKey: VU,
          w: qU,
          h: RU,
          d: DU,
          count: MU,
          why: ZU
        };
        return {
          key: "reactor" === UU.kind ? `${wp}lookPlanNoRods` : `${wp}lookPlanDone`,
          kindKey: VU,
          w: qU,
          h: RU,
          d: DU,
          count: 0
        }
      }(RU, oU, yU);
      return "reactor" === RU.kind && qU(RU) ? {
        ...DU,
        ctrl: !0
      } : DU
    }

    function Fp(UU, oU) {
      return UU === oU || null !== UU && null !== oU && UU.key === oU.key && UU.kindKey === oU.kindKey && UU.w === oU.w && UU.h === oU.h && UU.d === oU.d && UU.count === oU.count && UU.why === oU.why && UU.ctrl === oU.ctrl
    }

    function ep() {
      return performance.now()
    }
    class lp {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ep;
        this.now = UU, this.sentAt = void 0, this.sentAt = UU()
      }
      answered() {
        return this.age() > lR.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class sp {
      constructor() {
        this.echoes = []
      }
      add(UU) {
        this.echoes = this.echoes.filter((UU => !UU.answered())), this.echoes.push(UU)
      }
      answered() {
        var UU, oU;
        return null === (UU = null === (oU = this.echoes.at(-1)) || void 0 === oU ? void 0 : oU.answered()) || void 0 === UU || UU
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((UU => UU.answered()))
      }
      age() {
        var UU, oU;
        return null !== (UU = null === (oU = this.echoes.at(-1)) || void 0 === oU ? void 0 : oU.age()) && void 0 !== UU ? UU : null
      }
      clear() {
        this.echoes = []
      }
    }
    class rp {
      constructor(UU) {
        this.send = UU, this.value = null, this.sent = null, this.echoes = new sp, this.down = !1, this.timer = null
      }
      shown(UU) {
        return null === this.value ? UU : this.down || this.value !== this.sent ? this.value : UU === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), UU) : this.value
      }
      pendingFor(UU) {
        return null !== this.value && this.value === this.sent && UU !== this.value ? this.echoes.age() : null
      }
      assume(UU, oU) {
        this.disarm(), this.down = !1, this.value = UU, this.sent = UU, this.echoes.clear(), this.echoes.add(oU)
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
    class ap {
      constructor() {
        this.pending = new Map
      }
      set(UU, oU, yU) {
        var qU;
        const RU = null !== (qU = this.pending.get(UU)) && void 0 !== qU ? qU : {
          on: oU,
          echoes: new sp
        };
        RU.on = oU, RU.echoes.add(yU), this.pending.set(UU, RU)
      }
      shown(UU) {
        let oU = UU;
        for (const [yU, {
            on: qU,
            echoes: RU
          }] of this.pending) 0 !== (UU & yU) === qU && RU.agreeCounts() || RU.answered() ? this.pending.delete(yU) : oU = qU ? oU | yU : oU & ~yU;
        return oU
      }
      pendingMask() {
        let UU = 0;
        for (const oU of this.pending.keys()) UU |= oU;
        return UU
      }
      pendingFor(UU) {
        let oU = null;
        for (const [qU, {
            on: RU,
            echoes: DU
          }] of this.pending) {
          if (void 0 !== UU && 0 !== (UU & qU) === RU) continue;
          const VU = DU.age();
          var yU;
          if (null !== VU) oU = Math.max(null !== (yU = oU) && void 0 !== yU ? yU : 0, VU)
        }
        return oU
      }
      clear() {
        this.pending.clear()
      }
    }
    class Op {
      constructor() {
        this.dims = null, this.echoes = new sp, this.unmet = null
      }
      shown(UU) {
        var oU;
        return this.dims && (Jp(this.dims, UU) && this.echoes.agreeCounts() || this.echoes.answered()) && (Jp(this.dims, UU) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (oU = this.dims) && void 0 !== oU ? oU : UU
      }
      takeUnmet() {
        const UU = this.unmet;
        return this.unmet = null, UU
      }
      set(UU, oU) {
        this.dims = UU, this.echoes.add(oU)
      }
      pendingFor(UU) {
        return null === this.dims || UU && Jp(this.dims, UU) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Jp(UU, oU) {
      return UU[0] === oU[0] && UU[1] === oU[1] && UU[2] === oU[2]
    }
    class Gp {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ep;
        this.now = UU, this.taps = new Map
      }
      tap(UU, oU, yU) {
        return !this.busy(UU) && (this.taps.set(UU, {
          at: this.now(),
          done: oU
        }), yU(), !0)
      }
      settle(UU) {
        for (const [oU, yU] of [...this.taps]) yU.done(UU) && this.taps.delete(oU)
      }
      busy(UU) {
        const oU = this.taps.get(UU);
        return !!oU && (!(this.now() - oU.at >= lR.b) || (this.taps.delete(UU), !1))
      }
      busyIds() {
        const UU = new Set;
        for (const oU of [...this.taps.keys()]) this.busy(oU) && UU.add(oU);
        return UU
      }
      clear() {
        this.taps.clear()
      }
    }

    function Yp() {
      return performance.now()
    }

    function Qp(UU) {
      const oU = UU.baf2RxNeed.map((UU => {
        let [oU, yU] = UU;
        return [oU, yU]
      }));
      return JSON.stringify([UU.baf2RxFormed, oU, UU.baf2RxBad, UU.baf2RxCells])
    }

    function Ap(UU, oU) {
      const yU = 0 !== (oU & bU),
        qU = 0 !== (UU.baf2RxFlags & bU);
      return !yU || qU || "running" !== UU.baf2RxState && "idle" !== UU.baf2RxState ? !yU && qU && "scram" === UU.baf2RxState && UU.baf2RxFuel > 0 ? "idle" : UU.baf2RxState : "scram"
    }

    function Hp(UU) {
      return JSON.stringify([UU.baf2BatFormed, UU.baf2BatNeed, UU.baf2BatBad])
    }

    function bp(UU) {
      return UU.join(",")
    }
    class xp {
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
    class Np {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(UU, oU) {
        this.lastAt = UU, this.lastUntil = UU + oU
      }
      answered(UU) {
        return this.lastAt >= UU || UU < this.lastUntil
      }
    }
    class zp {
      constructor(UU, oU) {
        this.send = UU, this.now = oU, this.hold = new Op, this.picked = null, this.notTaken = null
      }
      shown(UU) {
        const oU = this.hold.shown(UU);
        if (this.hold.takeUnmet() && this.picked) {
          var yU;
          const {
            plans: oU,
            ctrl: qU,
            at: RU
          } = this.picked;
          this.picked = null, oU.unpredict(qU), null === (yU = this.notTaken) || void 0 === yU || yU.call(this, UU, RU)
        }
        return oU
      }
      pendingFor(UU) {
        return this.hold.pendingFor(UU)
      }
      OP(UU, oU, yU) {
        UU.predictSize(oU, yU), this.picked = {
          plans: UU,
          ctrl: oU,
          at: this.now()
        }, this.send(HU(oU, "plan", ...yU)), this.hold.set(yU, new lp(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class vp {
      constructor(UU, oU, yU) {
        let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yp;
        this.plans = UU, this.readInterior = oU, this.sendRequest = yU, this.now = qU, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new ap, this.throttle = void 0, this.oneShots = void 0, this.listeners = new xp, this.redraw = null, this.size = new zp(yU, qU), this.oneShots = new Gp(qU), this.throttle = new rp((UU => this.sendEchoed("throttle", UU)))
      }
      set(UU) {
        !UU.baf2RxOpen && this.raw && bp(this.raw.baf2RxAt) === bp(UU.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(UU), this.MT(UU)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(UU) {
        this.size.notTaken = UU
      }
      resize(UU) {
        this.raw && (this.size.OP(this.plans, this.raw.baf2RxAt, UU), this.MT(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const UU = this.raw.baf2RxAt;
        this.plans.setStarter(UU, !this.plans.showsStarter(UU)), this.MT(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.MT(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.MT(this.raw)
      }
      send(UU) {
        if (this.raw) {
          for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
          this.sendRequest(HU(this.raw.baf2RxAt, UU, ...yU))
        }
      }
      tap(UU, oU) {
        this.raw && this.oneShots.tap(UU, function(UU, oU) {
          if ("start" === UU) return UU => 0 === (UU.baf2RxFlags & bU);
          if ("odConfirm" === UU) return UU => 0 !== (UU.baf2RxFlags & xU);
          const yU = Qp(oU);
          return UU => Qp(UU) !== yU
        }(UU, this.raw), oU) && ("start" === UU && (this.startedAt = this.now()), this.MT(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(bU, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(UU, oU) {
        if (!this.raw) return;
        const yU = UU === bU ? this.sendEchoed(oU ? "scram" : "start") : this.sendEchoed("od", oU ? 1 : 0);
        this.flags.set(UU, oU, yU), oU && UU === bU && this.throttle.assume(0, yU), this.MT(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(UU) {
        this.throttle.drag(UU), this.raw && this.MT(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.MT(this.raw)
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
        for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
        return this.sendRequest(HU(this.raw.baf2RxAt, UU, ...yU)), new lp(this.now)
      }
      MT(UU) {
        var oU;
        this.raw = UU;
        const yU = this.flags.shown(UU.baf2RxFlags),
          qU = {
            ...UU,
            baf2RxFlags: yU,
            baf2RxTarget: this.throttle.shown(UU.baf2RxTarget),
            baf2RxState: Ap(UU, yU)
          },
          RU = this.size.shown(qU.baf2RxDims),
          DU = this.throttle.pendingFor(),
          VU = [this.throttle.pendingFor(UU.baf2RxTarget), this.flags.pendingFor(UU.baf2RxFlags), this.size.pendingFor(UU.baf2RxDims)].some((UU => null !== UU)),
          kU = this.oneShots.busyIds(),
          MU = qU.baf2RxAt;
        let ZU, nU, TU = null,
          hU = [Math.max(0, RU[0] - 2), Math.max(0, RU[1] - 2), Math.max(0, RU[2] - 2)];
        if (qU.baf2RxFormed) {
          const [UU, oU, yU] = qU.baf2RxDims;
          hU = [Math.max(0, UU - 2), Math.max(0, oU - 2), Math.max(0, yU - 2)], ZU = Array.from(qU.baf2RxCells, Number), nU = `${hU.join(",")}:${qU.baf2RxCells}`
        } else {
          var PU;
          const UU = null === (PU = this.plans.planAt(MU)) || void 0 === PU ? void 0 : PU.box,
            oU = UU ? zy(UU, "reactor", ...RU) : xy(MU, 1, ...RU, Ny("reactor", RU[0])),
            yU = this.readInterior(oU);
          TU = Ak(hU, yU), ZU = yU, nU = `${hU.join(",")}:${yU.join("")}`
        }(null === (oU = this.looksOf) || void 0 === oU ? void 0 : oU.key) !== nU && (this.looksOf = {
          key: nU,
          looks: vk(hU, ZU)
        }), this.view = {
          status: qU,
          dims: RU,
          plan: TU,
          inner: hU,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(MU),
          odConfirmed: this.odConfirmed || 0 !== (qU.baf2RxFlags & LU),
          guide: this.plans.guideOn(),
          throttlePending: null !== DU,
          pendingFlags: this.flags.pendingMask(),
          busy: kU,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (VU || kU.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.MT(this.raw)
        }), 250))
      }
    }
    class tp {
      constructor(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yp;
        this.plans = UU, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new xp, this.redraw = null, this.size = new zp(oU, yU), this.oneShots = new Gp(yU)
      }
      set(UU) {
        !UU.baf2BatOpen && this.view && bp(this.view.status.baf2BatAt) === bp(UU.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(UU), this.MT(UU)
      }
      tap(UU, oU) {
        if (!this.view) return;
        const yU = Hp(this.view.status);
        this.oneShots.tap(UU, (UU => Hp(UU) !== yU), oU) && this.MT(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(UU) {
        this.size.notTaken = UU
      }
      resize(UU) {
        this.view && (this.size.OP(this.plans, this.view.status.baf2BatAt, UU), this.MT(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.MT(this.view.status)
      }
      subscribe(UU) {
        return this.listeners.subscribe(UU)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      MT(UU) {
        const oU = this.size.shown(UU.baf2BatDims),
          yU = this.oneShots.busyIds();
        this.view = {
          status: UU,
          dims: oU,
          capacity: ik(oU, UU.baf2BatDims) ? UU.baf2BatCapacity : Lk(...oU),
          guide: this.plans.guideOn(),
          busy: yU
        }, this.listeners.notify(), yU.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.MT(this.view.status)
        }), 250))
      }
    }
    const gp = "buildAFactory2Game:";

    function Lp() {
      var UU;
      const oU = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!oU) return null;
      const yU = oU.querySelector(".ExitButton");
      return function(UU, oU) {
        const yU = oU ? oU.left - 8 : UU.right;
        return {
          left: UU.left,
          top: UU.top,
          width: Math.max(0, yU - UU.left),
          height: UU.height
        }
      }(oU.getBoundingClientRect(), null !== (UU = null === yU || void 0 === yU ? void 0 : yU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
    }
    const Ip = (0, qU.memo)((function(UU) {
      let {
        store: oU
      } = UU;
      const {
        t: yU
      } = (0, PR.J)(), [RU, DU] = (0, qU.useState)((() => oU.get())), [VU, kU] = (0, qU.useState)((() => performance.now()));
      (0, qU.useEffect)((() => (DU(oU.get()), oU.subscribe((() => {
        DU(oU.get()), kU(performance.now())
      })))), [oU]);
      const {
        alarm: MU,
        boomAt: ZU
      } = RU, nU = null !== MU && null !== MU.secs, [TU, hU] = (0, qU.useState)(null);
      (0, qU.useEffect)((() => {
        if (!nU) return;
        hU(Lp());
        const UU = setInterval((() => {
          kU(performance.now()), hU(Lp())
        }), 250);
        return () => {
          clearInterval(UU)
        }
      }), [nU]);
      const [PU, pU] = (0, qU.useState)(!1);
      return (0, qU.useEffect)((() => {
        if (ZU === -1 / 0) return;
        pU(!0);
        const UU = setTimeout((() => {
          pU(!1)
        }), 1300);
        return () => {
          clearTimeout(UU)
        }
      }), [ZU]), (0, kD.jsxs)(kD.Fragment, {
        children: [null !== MU && (0, kD.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: yU(MU.hot ? `${gp}rxAlarmSiren` : `${gp}rxAlarmDamaged`, {
            amount: String(MU.damage)
          })
        }), null !== MU && null !== MU.secs && (0, kD.jsx)("div", {
          className: TU ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== TU && void 0 !== TU ? TU : void 0,
          "aria-live": "assertive",
          children: yU(`${gp}rxAlarmCountdown`, {
            amount: String((mU = MU.secs, CU = VU - MU.receivedAt, Math.max(1, Math.ceil(mU - CU / 1e3))))
          })
        }), PU && (0, kD.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var mU, CU
    }));
    class Bp {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      iC(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const yU = UU.baf2RxAlarmAt.join(",");
        let qU = this.snapshot.boomAt;
        if (UU.baf2RxAlarmBoom) this.byReactor.delete(yU), qU = oU;
        else if (UU.baf2RxAlarmDamage <= 0) this.byReactor.delete(yU);
        else {
          var RU;
          this.byReactor.set(yU, {
            damage: UU.baf2RxAlarmDamage,
            secs: null !== (RU = UU.baf2RxAlarmSecs) && void 0 !== RU ? RU : null,
            hot: !0 === UU.baf2RxAlarmHot,
            receivedAt: oU
          })
        }
        this.MT(qU)
      }
      retain(UU) {
        let oU = !1;
        for (const yU of [...this.byReactor.keys()]) UU.has(yU) || (this.byReactor.delete(yU), oU = !0);
        oU && this.MT(this.snapshot.boomAt)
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
      MT(UU) {
        let oU = null;
        for (const yU of this.byReactor.values())(!oU || yU.damage > oU.damage) && (oU = yU);
        this.snapshot = {
          alarm: oU,
          boomAt: UU
        };
        for (const yU of this.listeners) yU()
      }
    }
    const jp = {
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

    function Sp(UU) {
      return [UU[0], UU[1], UU[2]]
    }

    function dp(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }
    class Xp {
      constructor(UU) {
        if (this.plans = UU, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var UU;
            return {
              active: this.glows.flatMap((UU => {
                let {
                  record: oU
                } = UU;
                return oU ? [oU] : []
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
      check(UU, oU, yU) {
        const qU = new Set(oU.map((UU => dp(UU.box.ctrl))));
        for (const VU of function(UU, oU) {
            const yU = [],
              qU = new Map(UU);
            UU.clear();
            for (const RU of oU) {
              const oU = LP(RU.box.ctrl),
                DU = RU.formed ? RU.level : 0;
              UU.set(oU, DU), DU > 0 && 0 === qU.get(oU) && yU.push(RU)
            }
            return yU
          }(this.levels, this.plans.all())) qU.has(dp(VU.box.ctrl)) && this.show(UU, VU, "on", yU);
        const RU = this.plans.lastFormed();
        if (null === RU || RU.receivedAt <= this.flashedAt) return null;
        this.flashedAt = RU.receivedAt;
        const DU = function(UU, oU) {
          var yU;
          const qU = LP(UU);
          return null !== (yU = oU.find((UU => LP(UU.box.ctrl) === qU))) && void 0 !== yU ? yU : null
        }(RU.ctrl, oU);
        return DU && this.show(UU, DU, "formed", yU), DU
      }
      fade(UU, oU) {
        0 !== this.glows.length && (this.glows = this.glows.filter((yU => {
          let {
            mesh: qU,
            glow: RU,
            startMs: DU,
            record: VU
          } = yU;
          const kU = (oU - DU) / jp[RU].ms;
          return kU >= 1 ? (UU.disposeGameMesh(qU), VU && (VU.endMs = oU), !1) : (UU.setGameMesh(qU, {
            visibility: "formed" === RU ? 1 - kU : Math.sin(Math.PI * kU)
          }), !0)
        })))
      }
      dispose(UU) {
        for (const {
            mesh: yU
          }
          of this.glows) UU.disposeGameMesh(yU);
        this.glows = [], this.levels.clear();
        const oU = "undefined" !== typeof window ? window : null;
        (null === oU || void 0 === oU ? void 0 : oU.baf2Glows) === this.devAccessor && delete oU.baf2Glows
      }
      show(UU, oU, yU, qU) {
        const {
          lo: RU,
          hi: DU
        } = ZM(oU.box);
        let VU = null;
        this.devLog && (VU = {
          glow: yU,
          ctrl: Sp(oU.box.ctrl),
          lo: Sp(RU),
          hi: Sp(DU),
          startMs: qU,
          endMs: null
        }, this.devLog.push(VU), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(UU, yU, (0, SP.n)(RU, DU, jp[yU].thick)),
          glow: yU,
          startMs: qU,
          record: VU
        })
      }
      build(UU, oU, yU) {
        const qU = (0, SP.i)(UU, yU, {
          rgb: jp[oU].colour,
          alpha: 1
        });
        return UU.setGameMesh(qU, {
          visibility: 0
        }), qU
      }
    }
    const Ep = 1 / .6,
      Wp = {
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
        blendMode: hk.f.Standard,
        soft: !0
      },
      cp = {
        ...Wp,
        size: [.25, .4],
        count: 2
      };

    function ip(UU) {
      return {
        colours: [UU, UU],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: hk.f.Add,
        soft: !1
      }
    }
    const fp = ip([150, 225, 255]),
      Um = ip([185, 145, 255]),
      om = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function ym(UU) {
      const oU = ao[UU];
      return null === oU.fuelSlot || Wo(oU) ? om.includes(UU) ? Um : fp : Wp
    }
    const qm = {
        kind: "smokePuff"
      },
      Rm = [.2, .025, .2];

    function Dm(UU, oU) {
      const [
        [yU, qU, RU],
        [DU, VU, kU]
      ] = UU.colours;
      return {
        texture: UU.soft ? qm : "square_particle",
        capacity: oU,
        minLifeTime: UU.life[0] / Ep,
        maxLifeTime: UU.life[1] / Ep,
        minEmitPower: UU.power[0] * Ep,
        maxEmitPower: UU.power[1] * Ep,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        emitRate: 0,
        gravity: [0, UU.lift * Ep * Ep, 0],
        dir1: [-UU.spread, 1, -UU.spread],
        dir2: [UU.spread, 1, UU.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [yU, qU, RU, UU.alpha],
          maxColor: [DU, VU, kU, UU.alpha]
        }, {
          timeFraction: 1,
          minColor: [yU, qU, RU, 0],
          maxColor: [DU, VU, kU, 0]
        }],
        blendMode: UU.blendMode
      }
    }
    class Vm {
      constructor(UU) {
        this.fixed = UU, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(UU, oU, yU) {
        var qU;
        if (yU === this.lastFrame) return !1;
        this.lastFrame = yU;
        const RU = this.at;
        RU[0] = oU[0] + .5, RU[1] = oU[1] + 1.025, RU[2] = oU[2] + .5;
        const DU = null !== (qU = this.fixed) && void 0 !== qU ? qU : kU() ? cp : Wp;
        let VU = this.particles.get(DU);
        return VU || (VU = UU.createParticles(function(UU) {
          return Dm(UU, Math.ceil(12 * UU.count * UU.life[1]) + UU.count)
        }(DU), {
          pos: RU,
          half: Rm
        }), this.particles.set(DU, VU)), VU.moveTo(RU), VU.emit(DU.count), !0
      }
      dispose() {
        for (const UU of this.particles.values()) UU.stop();
        this.particles.clear()
      }
    }
    class km {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(UU) {
        this.indexed = !0;
        for (const oU of wo) {
          const yU = ym(oU);
          for (let qU = 1; qU <= 4; qU++) {
            const RU = UU.blockNameToBlockId(`${oU}|meta|rot${qU}|Running`, !0);
            if (null === RU) continue;
            let DU = this.pufferIndexByStyle.get(yU);
            void 0 === DU && (DU = this.pufferList.push(new Vm(yU === Wp ? null : yU)) - 1, this.pufferIndexByStyle.set(yU, DU)), this.pufferIndexById[RU] = DU + 1
          }
        }
      }
      onAfterRender(UU, oU) {
        this.indexed || this.index(UU);
        const yU = performance.now(),
          qU = 0 === this.lastMs ? 0 : Math.min(yU - this.lastMs, 250) / 1e3;
        this.lastMs = yU, this.frame++, UU.particlesEnabled() ? (this.scan(UU, oU), this.puff(UU, qU)) : this.sources = []
      }
      dispose() {
        for (const UU of this.pufferList) UU.dispose();
        this.sources = [], this.found = []
      }
      scan(UU, oU) {
        0 === this.scanRow && (this.origin = [Math.floor(oU[0]) - 12, Math.floor(oU[1]) - 6, Math.floor(oU[2]) - 12]);
        const yU = Math.min(this.scanRow + 16, 325),
          [qU, RU, DU] = this.origin,
          VU = this.hits;
        VU.length = 0;
        for (let kU = this.scanRow; kU < yU; kU++) {
          const oU = qU + kU % 25,
            yU = RU + Math.floor(kU / 25);
          UU.scanBlocks(oU, yU, DU, oU + 1, yU + 1, DU + 25, this.pufferIndexById, VU)
        }
        for (let kU = 0; kU < VU.length; kU += 4) {
          const UU = VU[kU + 3];
          this.found.push({
            pos: [VU[kU], VU[kU + 1], VU[kU + 2]],
            Wn: UU,
            puffer: this.pufferList[this.pufferIndexById[UU] - 1]
          })
        }
        this.scanRow = yU, 325 === yU && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(UU, oU) {
        const yU = this.sources.length;
        if (0 !== yU) {
          this.budget = Math.min(this.budget + Math.min(yU / 1.2, 12) * oU, 2);
          for (let oU = 0; oU < yU && this.budget >= 1; oU++) {
            const oU = this.sources[this.cursor % yU];
            this.cursor = (this.cursor + 1) % yU, UU.getBlockId(oU.pos[0], oU.pos[1], oU.pos[2]) === oU.Wn && (oU.puffer.puff(UU, oU.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Mm = {
        ...ip([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Zm = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function nm(UU) {
      return 0 === UU.spots.length ? 0 : Math.min(1 * UU.level, 4)
    }

    function Tm(UU) {
      return 0 === UU.glass.length ? 0 : Math.min(.75 * UU.level, 3)
    }

    function hm(UU) {
      return `${UU.ctrl.join(",")}:${UU.rot}:${UU.cu},${UU.cv}:${UU.w},${UU.h},${UU.d}`
    }

    function Pm(UU, oU) {
      const yU = oU.w - 2,
        qU = oU.h - 2,
        RU = oU.d - 2,
        DU = [];
      for (let VU = 0; VU < yU * qU * RU; VU++) {
        const kU = VU % yU,
          MU = Math.floor(VU / yU) % RU,
          ZU = Math.floor(VU / (yU * RU));
        if (kU > 0 && kU < yU - 1 && MU > 0 && MU < RU - 1 && ZU > 0 && ZU < qU - 1) continue;
        const nU = jy(oU, Xy(oU, VU)),
          TU = Mp(UU, nU);
        if (null !== TU && "Fuel Rod" === sy(TU))
          for (const oU of Zm) {
            const yU = [nU[0] + oU[0], nU[1] + oU[1], nU[2] + oU[2]];
            mm(UU, yU) && DU.push(Cm(yU, oU))
          }
      }
      return DU
    }

    function pm(UU, oU) {
      const {
        lo: yU,
        hi: qU
      } = ZM(oU), RU = [];
      for (let DU = yU[0]; DU < qU[0]; DU++)
        for (let oU = yU[1]; oU < qU[1]; oU++) {
          const VU = DU === yU[0] || DU === qU[0] - 1 || oU === yU[1] || oU === qU[1] - 1 ? 1 : Math.max(1, qU[2] - 1 - yU[2]);
          for (let kU = yU[2]; kU < qU[2]; kU += VU) {
            const VU = [DU, oU, kU];
            if (!mm(UU, VU)) continue;
            const MU = DU === yU[0] ? Zm[1] : DU === qU[0] - 1 ? Zm[0] : kU === yU[2] ? Zm[5] : kU === qU[2] - 1 ? Zm[4] : oU === yU[1] ? Zm[3] : Zm[2];
            RU.push(Cm(VU, MU))
          }
        }
      return RU
    }

    function mm(UU, oU) {
      const yU = Mp(UU, oU);
      return null !== yU && "Reactor Glass" === sy(yU)
    }

    function Cm(UU, oU) {
      return [
        [UU[0] + .5 + .55 * oU[0], UU[1] + .5 + .55 * oU[1], UU[2] + .5 + .55 * oU[2]],
        [0 === oU[0] ? .4 : .02, 0 === oU[1] ? .4 : .02, 0 === oU[2] ? .4 : .02]
      ]
    }
    class wm {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(UU, oU, yU, qU) {
        const RU = [],
          DU = new Set;
        for (const ZU of oU) {
          var VU, kU, MU;
          const {
            box: oU
          } = ZU;
          if ("reactor" !== ZU.kind || ZU.level <= 0 || (oU.ctrl[0] - yU[0]) ** 2 + (oU.ctrl[1] - yU[1]) ** 2 + (oU.ctrl[2] - yU[2]) ** 2 > 576) continue;
          const nU = hm(oU);
          DU.add(nU);
          let TU = this.spots.get(nU);
          if ((!TU || qU - TU.at > 3e3) && (TU = {
              at: qU,
              spots: Pm(UU, oU),
              glass: pm(UU, oU)
            }, this.spots.set(nU, TU)), 0 === TU.spots.length && 0 === TU.glass.length) continue;
          const hU = this.sparking.find((UU => UU.key === nU));
          RU.push({
            key: nU,
            level: ZU.level,
            spots: TU.spots,
            glass: TU.glass,
            budget: null !== (VU = null === hU || void 0 === hU ? void 0 : hU.budget) && void 0 !== VU ? VU : 0,
            cursor: null !== (kU = null === hU || void 0 === hU ? void 0 : hU.cursor) && void 0 !== kU ? kU : 0,
            glassBudget: null !== (MU = null === hU || void 0 === hU ? void 0 : hU.glassBudget) && void 0 !== MU ? MU : 0
          })
        }
        for (const ZU of this.spots.keys()) DU.has(ZU) || this.spots.delete(ZU);
        this.sparking = RU
      }
      emit(UU, oU, yU) {
        var qU;
        if (0 === this.sparking.length || !UU.particlesEnabled() || yU === this.lastFrame) return;
        this.lastFrame = yU;
        let RU = 0,
          DU = 0;
        for (const pU of this.sparking) RU += nm(pU), DU += Tm(pU);
        const VU = RU > 8 ? 8 / RU : 1,
          kU = DU > 6 ? 6 / DU : 1;
        let MU, ZU = null,
          nU = null;
        for (const pU of this.sparking) pU.budget = Math.min(pU.budget + nm(pU) * VU * oU, 2), pU.budget >= 1 && (!ZU || pU.budget > ZU.budget) && (ZU = pU), pU.glassBudget = Math.min(pU.glassBudget + Tm(pU) * kU * oU, 2), pU.glassBudget >= 1 && (!nU || pU.glassBudget > nU.glassBudget) && (nU = pU);
        if (ZU) ZU.budget--, MU = ZU.spots[ZU.cursor++ % ZU.spots.length];
        else {
          if (!nU) return;
          nU.glassBudget--, MU = nU.glass[Math.floor(Math.random() * nU.glass.length)]
        }
        const [TU, hU] = MU, PU = null !== (qU = this.emitter) && void 0 !== qU ? qU : this.create(UU, TU, hU);
        PU.moveTo(TU, hU), PU.emit(Mm.count)
      }
      dispose() {
        var UU;
        null === (UU = this.emitter) || void 0 === UU || UU.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(UU, oU, yU) {
        const qU = Math.ceil(14 * Mm.count * Mm.life[1]) + Mm.count;
        return this.emitter = UU.createParticles(Dm(Mm, qU), {
          pos: oU,
          half: yU
        }), this.emitter
      }
    }
    const Km = [2, 3.2],
      Fm = 1 / 3,
      em = 1 / .6,
      lm = {
        texture: qm,
        capacity: Math.ceil(18 * Km[1]) + 4,
        minLifeTime: Km[0] / em,
        maxLifeTime: Km[1] / em,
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
        blendMode: hk.f.Standard
      };
    class sm {
      constructor(UU) {
        this.plans = UU, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new wm, this.frame = 0, this.outline = new Xp(UU)
      }
      onAfterRender(UU, oU, yU) {
        const qU = performance.now(),
          RU = 0 === this.lastMs ? 0 : Math.min(qU - this.lastMs, 250) / 1e3;
        if (this.lastMs = qU, this.outline.fade(UU, qU), this.puff(UU, RU, yU), this.sparks.emit(UU, RU, this.frame++), qU - this.lastCheckMs < 150) return;
        this.lastCheckMs = qU;
        const DU = this.plans.all().filter((UU => UU.formed && rm(UU.box.ctrl, yU) <= 4096));
        this.plumes = DU.filter((UU => "reactor" === UU.kind && UU.level > 0)).map((UU => ({
          box: UU.box,
          level: UU.level
        }))), this.updateHums(UU, oU, DU, yU), this.sparks.update(UU, DU, yU, qU), this.chimeFormed(UU, oU, DU, qU)
      }
      dispose(UU) {
        var oU;
        this.outline.dispose(UU), null === (oU = this.steam) || void 0 === oU || oU.dispose(), this.steam = null, this.sparks.dispose();
        for (const yU of this.hums.values()) yU.stop();
        this.hums.clear()
      }
      chimeFormed(UU, oU, yU, qU) {
        const RU = this.outline.check(UU, yU, qU);
        RU && UU.playSound(oU, "exp_levelup", .6, 1, {
          PU: [RU.box.ctrl[0] + .5, RU.box.ctrl[1], RU.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(UU, oU, yU) {
        const qU = this.plumes;
        if (0 === qU.length || !UU.particlesEnabled()) return void(this.plumeBudget = 0);
        const RU = qU.reduce(((UU, oU) => UU + 3 * oU.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + RU * oU, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let DU = this.plumeCursor % (RU / 3);
        this.plumeCursor++;
        let VU = qU[0];
        for (const TU of qU) {
          if (DU < TU.level) {
            VU = TU;
            break
          }
          DU -= TU.level
        }
        const {
          lo: kU,
          hi: MU
        } = ZM(VU.box);
        if (function(UU, oU, yU) {
            const qU = Math.max(UU[0] - yU[0], 0, yU[0] - oU[0]),
              RU = Math.max(UU[2] - yU[2], 0, yU[2] - oU[2]);
            return Math.hypot(qU, yU[1] - oU[1], RU)
          }(kU, MU, yU) < 6 && Math.random() > Fm) return;
        const ZU = [(kU[0] + MU[0]) / 2, MU[1] + .05, (kU[2] + MU[2]) / 2],
          nU = [(MU[0] - kU[0]) / 2 - .5, .05, (MU[2] - kU[2]) / 2 - .5];
        this.steam ??= UU.createParticles(lm, {
          pos: ZU,
          half: nU
        }), this.steam.moveTo(ZU, nU), this.steam.emit(1)
      }
      updateHums(UU, oU, yU, qU) {
        const RU = new Map;
        for (const VU of yU) "reactor" === VU.kind && VU.level > 0 && rm(VU.box.ctrl, qU) <= 576 && RU.set(`${DU=VU.box.ctrl,`${DU[0]},${DU[1]},${DU[2]}`}:${VU.level}`, VU);
        var DU;
        for (const [VU, kU] of this.hums) RU.has(VU) || (kU.stop(), this.hums.delete(VU));
        for (const [VU, kU] of RU) {
          if (this.hums.has(VU)) continue;
          const {
            lo: yU,
            hi: qU
          } = ZM(kU.box), RU = [(yU[0] + qU[0]) / 2, yU[1], (yU[2] + qU[2]) / 2], DU = UU.playSound(oU, "rocketEngineLoop", .08 + .06 * kU.level, .55, {
            PU: RU,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          DU && this.hums.set(VU, DU)
        }
      }
    }

    function rm(UU, oU) {
      return (UU[0] - oU[0]) ** 2 + (UU[1] - oU[1]) ** 2 + (UU[2] - oU[2]) ** 2
    }
    class am {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      iC(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const qU = [UU.baf2BombAt[0], UU.baf2BombAt[1], UU.baf2BombAt[2]],
          RU = UU.baf2BombR;
        if (UU.baf2BombBoom) {
          const UU = Math.hypot(oU[0] - qU[0], oU[1] - qU[1], oU[2] - qU[2]);
          this.MT({
            fuse: null,
            blast: {
              at: qU,
              r: RU,
              receivedAt: yU,
              distance: UU,
              flash: UU <= 3 * RU
            }
          })
        } else this.MT({
          ...this.snapshot,
          fuse: UU.baf2BombMs > 0 ? {
            at: qU,
            r: RU,
            endsAt: yU + UU.baf2BombMs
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
      MT(UU) {
        this.snapshot = UU;
        for (const oU of this.listeners) oU()
      }
    }
    const Om = (0, qU.memo)((function(UU) {
      var oU;
      let {
        store: yU
      } = UU;
      const {
        t: RU
      } = (0, PR.J)(), [DU, VU] = (0, qU.useState)((() => yU.get())), [kU, MU] = (0, qU.useState)((() => performance.now()));
      (0, qU.useEffect)((() => (VU(yU.get()), yU.subscribe((() => {
        VU(yU.get()), MU(performance.now())
      })))), [yU]);
      const {
        fuse: ZU,
        blast: nU
      } = DU;
      (0, qU.useEffect)((() => {
        if (!ZU) return;
        const UU = setInterval((() => {
          MU(performance.now())
        }), 250);
        return () => {
          clearInterval(UU)
        }
      }), [ZU]);
      const [TU, hU] = (0, qU.useState)(!1);
      (0, qU.useEffect)((() => {
        if (null === nU || void 0 === nU || !nU.flash) return;
        hU(!0);
        const UU = setTimeout((() => {
          hU(!1)
        }), 2500);
        return () => {
          clearTimeout(UU)
        }
      }), [nU]);
      const PU = ZU ? function(UU, oU) {
        return UU.endsAt <= oU ? 0 : Math.ceil((UU.endsAt - oU) / 1e3)
      }(ZU, kU) : 0;
      return (0, kD.jsxs)(kD.Fragment, {
        children: [PU > 0 && (0, kD.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: RU("buildAFactory2Game:bombCountdown", {
            amount: String(PU),
            radius: String(null !== (oU = null === ZU || void 0 === ZU ? void 0 : ZU.r) && void 0 !== oU ? oU : 0)
          })
        }), TU && (0, kD.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Jm(UU) {
      const oU = Math.min(4, Math.max(1, UU / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * UU / 4)),
        capSpread: Math.min(5 * UU / 8, 24 * oU),
        capThick: 6 * oU,
        stemHalfWidth: 3 * oU,
        puffScale: oU
      }
    }
    class Gm {
      constructor() {
        this.AZ = !1
      }
      hold(UU) {
        UU.getCameraFar() < 1e3 && (UU.setCameraFar(1e3), this.AZ = !0)
      }
      release(UU) {
        this.AZ && (this.AZ = !1, UU.setCameraFar(null))
      }
    }
    const Ym = 1 / .6,
      Qm = [.2, .1, .2],
      Am = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Hm = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: hk.f.Standard,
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
      bm = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: hk.f.Standard,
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
      xm = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: hk.f.Standard,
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
      Nm = {
        texture: qm,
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
        blendMode: hk.f.Add
      };
    class zm {
      constructor(UU) {
        this.store = UU, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Gm, this.timers = []
      }
      onAfterRender(UU, oU) {
        const yU = performance.now(),
          qU = 0 === this.lastMs ? 0 : Math.min(yU - this.lastMs, 250) / 1e3;
        this.lastMs = yU;
        const {
          fuse: RU,
          blast: DU
        } = this.store.get();
        null !== DU && DU !== this.shownBlast && (this.shownBlast = DU, this.startBlast(UU, oU, DU, yU));
        const VU = UU.particlesEnabled();
        null !== RU && RU.endsAt > yU && VU ? this.emitBeacon(UU, RU, qU, yU) : this.beaconBudget = 0, null !== this.cloud && (yU - this.cloud.startMs > 33e3 ? this.disposeCloud(UU) : (this.far.hold(UU), VU && this.emitCloud(UU, qU, yU)))
      }
      dispose(UU) {
        var oU;
        null === (oU = this.beacon) || void 0 === oU || oU.dispose(), this.beacon = null, this.disposeCloud(UU);
        for (const yU of this.timers) clearTimeout(yU);
        this.timers.length = 0
      }
      emitBeacon(UU, oU, yU, qU) {
        const RU = oU.endsAt - qU < 5e3 ? 350 : 1e3,
          DU = .5 + .5 * Math.sin(2 * Math.PI * qU / RU);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * DU * yU, 4), this.beaconBudget < 1) return;
        const VU = Math.floor(this.beaconBudget);
        this.beaconBudget -= VU;
        const [kU, MU, ZU] = oU.at, nU = [kU + .5, MU + 1.1, ZU + .5];
        this.beacon ??= UU.createParticles(Nm, {
          pos: nU,
          half: Qm
        }), this.beacon.moveTo(nU), this.beacon.emit(VU)
      }
      startBlast(UU, oU, yU, qU) {
        var RU;
        null === (RU = this.beacon) || void 0 === RU || RU.dispose(), this.beacon = null, this.disposeCloud(UU);
        const DU = (0, nk.isMobile)() ? .5 : 1;
        this.streams = [Hm, bm, xm].map((UU => {
          const oU = Math.round(UU.count * DU);
          return {
            spec: UU,
            particles: null,
            rate: oU / ((UU.toMs - UU.fromMs) / 1e3),
            budget: 0,
            left: oU
          }
        })), this.cloud = {
          blast: yU,
          startMs: qU
        };
        const VU = Math.max(.25, 1 - yU.distance / (6 * yU.r)),
          kU = yU.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [yU, qU, RU] of Am) gm(UU, oU, yU, VU * qU, RU)
        }), kU))
      }
      emitCloud(UU, oU, yU) {
        const {
          blast: qU,
          startMs: RU
        } = this.cloud, DU = yU - RU, [VU, kU, MU] = qU.at, ZU = Jm(qU.r);
        for (const nU of this.streams) {
          const {
            spec: yU
          } = nU;
          if (nU.left <= 0 || DU < yU.fromMs) continue;
          nU.budget += nU.rate * oU;
          const RU = Math.min(Math.floor(nU.budget), nU.left);
          if (RU < 1) continue;
          nU.budget -= RU, nU.left -= RU;
          const TU = nU.particles ??= this.createStream(UU, yU, qU);
          if (yU === Hm) {
            const UU = ZU.stemHalfWidth;
            TU.moveTo([VU, kU + 1, MU], [UU, 1, UU])
          } else if (yU === bm) {
            const UU = ZU.capSpread * Math.min(1, (DU - yU.fromMs) / 3e3),
              oU = Math.sqrt(Math.random()),
              qU = 2 * Math.random() * Math.PI,
              RU = Math.cos(qU) * oU,
              nU = Math.sin(qU) * oU,
              hU = VU + RU * UU,
              PU = MU + nU * UU,
              pU = ZU.capThick,
              mU = kU + ZU.capHeight + pU * (1 - oU * oU) * 2;
            TU.setDirections([.7 * RU, .05, .7 * nU], [RU, .2, nU]), TU.moveTo([hU, mU, PU], [pU, pU, pU])
          } else {
            this.ringAngle += 2.39996;
            const UU = Math.cos(this.ringAngle),
              oU = Math.sin(this.ringAngle);
            TU.setDirections([UU, .05, oU], [UU, .1, oU]), TU.moveTo([VU + 2 * UU, kU + .5, MU + 2 * oU], [0, .5, 0])
          }
          TU.emit(RU)
        }
      }
      createStream(UU, oU, yU) {
        const {
          r: qU
        } = yU, RU = Math.max(oU.life[0], qU / 25), DU = oU === xm ? [.9 * RU, RU] : oU.life, VU = Jm(qU), kU = oU === xm ? 1 : VU.puffScale, MU = {
          texture: qm,
          capacity: oU.count + 4,
          minLifeTime: DU[0] / Ym,
          maxLifeTime: DU[1] / Ym,
          minSize: oU.size[0] * kU,
          maxSize: oU.size[1] * kU,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, oU.gravity * Ym * Ym, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: oU.from[0],
            maxColor: oU.from[1]
          }, {
            timeFraction: .6,
            minColor: tm(oU.from[0], oU.to[0]),
            maxColor: tm(oU.from[1], oU.to[1])
          }, {
            timeFraction: 1,
            minColor: oU.to[0],
            maxColor: oU.to[1]
          }],
          blendMode: oU.blend
        };
        if (oU === Hm) {
          const UU = VU.capHeight / ((DU[0] + DU[1]) / 2);
          MU.minEmitPower = .9 * UU * Ym, MU.maxEmitPower = 1.05 * UU * Ym, MU.dir1 = [-.1, 1, -.1], MU.dir2 = [.1, 1, .1]
        } else oU === bm ? (MU.minEmitPower = 1.2, MU.maxEmitPower = 2, MU.dir1 = [-1, .05, -1], MU.dir2 = [1, .2, 1]) : (MU.minEmitPower = 39.583333333333336, MU.maxEmitPower = 41.66666666666667, MU.dir1 = [1, 0, 0], MU.dir2 = [1, 0, 0]);
        return UU.createParticles(MU, {
          pos: yU.at
        })
      }
      disposeCloud(UU) {
        for (const yU of this.streams) {
          var oU;
          null === (oU = yU.particles) || void 0 === oU || oU.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(UU)
      }
    }

    function tm(UU, oU) {
      return [(UU[0] + oU[0]) / 2, (UU[1] + oU[1]) / 2, (UU[2] + oU[2]) / 2, .75 * UU[3]]
    }

    function gm(UU, oU, yU, qU, RU) {
      try {
        UU.playSound(oU, yU, qU, RU)
      } catch (DU) {
        console.error(DU)
      }
    }
    const Lm = {
        capacity: 720,
        perS: 100
      },
      Im = {
        capacity: 320,
        perS: 44
      };
    class Bm {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(UU, oU) {
        this.zone = {
          centre: [...UU.centre],
          r: UU.r,
          band: UU.band ? [UU.band[0], UU.band[1]] : void 0
        }, this.endsAt = oU
      }
      stop() {
        this.zone = null
      }
      iC(UU, oU) {
        const {
          baf2FalloutMs: yU,
          baf2FalloutAt: qU,
          baf2FalloutR: RU,
          baf2FalloutY: DU
        } = UU;
        yU > 0 && qU && void 0 !== RU ? this.start({
          centre: qU,
          r: RU,
          band: DU
        }, oU + yU) : this.stop()
      }
      perS(UU, oU, yU) {
        const qU = this.zone;
        if (!qU) return 0;
        const RU = this.endsAt - UU;
        return RU <= 0 ? (this.zone = null, 0) : qU.band && (oU[1] < qU.band[0] || oU[1] > qU.band[1]) || Math.hypot(oU[0] - qU.centre[0], oU[2] - qU.centre[2]) > qU.r ? 0 : yU.perS * Math.min(1, RU / 5e3)
      }
    }
    const jm = [5, 7],
      Sm = [24, 8, 24],
      dm = .5,
      um = 1 / .6,
      Xm = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Em {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nk.isMobile)();
        this.state = new Bm, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(UU) {
          return UU ? Im : Lm
        }(UU)
      }
      startFallout(UU, oU) {
        this.state.start(UU, oU)
      }
      stopFallout() {
        this.state.stop()
      }
      iC(UU) {
        this.state.iC(UU, performance.now())
      }
      onAfterRender(UU, oU) {
        var yU;
        const qU = performance.now(),
          RU = 0 === this.lastMs ? 0 : Math.min(qU - this.lastMs, 250) / 1e3;
        this.lastMs = qU;
        const DU = this.state.perS(qU, oU, this.tier);
        if (DU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + DU * RU, DU / 4);
        const VU = Math.floor(this.budget);
        if (VU < 1) return;
        this.budget -= VU;
        const kU = this.at;
        kU[0] = oU[0], kU[1] = oU[1] + 12, kU[2] = oU[2];
        const MU = null !== (yU = this.systems) && void 0 !== yU ? yU : this.create(UU, kU),
          ZU = this.amounts;
        ZU[0] = 0, ZU[1] = 0;
        for (let nU = 0; nU < VU; nU++) ZU[Math.random() < .3 ? 1 : 0]++;
        for (let nU = 0; nU < MU.length; nU++) ZU[nU] > 0 && (MU[nU].moveTo(kU, Sm), MU[nU].emit(ZU[nU]))
      }
      dispose() {
        for (const oU of null !== (UU = this.systems) && void 0 !== UU ? UU : []) {
          var UU;
          oU.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(UU, oU) {
        return this.systems = Xm.map((yU => {
          let {
            rgba: [qU, RU, DU, VU],
            share: kU
          } = yU;
          const MU = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * kU),
            minLifeTime: jm[0] / um,
            maxLifeTime: jm[1] / um,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [dm, -1, dm],
            colorGradients: [{
              timeFraction: 0,
              minColor: [qU, RU, DU, 0]
            }, {
              timeFraction: .15,
              minColor: [qU, RU, DU, VU]
            }, {
              timeFraction: .8,
              minColor: [qU, RU, DU, VU]
            }, {
              timeFraction: 1,
              minColor: [qU, RU, DU, 0]
            }],
            blendMode: hk.f.Standard
          };
          return UU.createParticles(MU, {
            pos: oU,
            half: Sm
          })
        })), this.systems
      }
    }
    const Wm = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function cm(UU) {
      const oU = /\|rot(\d)/.exec(UU);
      return Wm[oU ? Number(oU[1]) : 1]
    }
    var im = yU(730),
      fm = yU(41396);
    const UC = new Set(im.k);

    function oC(UU) {
      if (-2 !== UU.count) return null;
      const oU = cU(UU.item);
      return null !== oU && UC.has(oU) ? oU : null
    }

    function yC(UU) {
      const {
        width: oU,
        height: yU
      } = (0, fm.c)(UU).hitBoxDimensions;
      return .55 / Math.max(oU, yU)
    }

    function qC(UU, oU, yU) {
      if (!yU) return !1;
      const qU = UU[0] + .5 - oU[0],
        RU = UU[1] + .5 - oU[1],
        DU = UU[2] + .5 - oU[2];
      return qU * qU + RU * RU + DU * DU <= 576
    }

    function RC(UU, oU) {
      return Math.atan2(UU[0], UU[2]) + Math.PI + oU
    }

    function DC(UU, oU) {
      const yU = 2 * Math.PI;
      return (UU + yU * oU / 1e4) % yU
    }
    class VC {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = UU, this.now = oU, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = UU.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(UU, oU) {
        if (0 === this.farms.size) return;
        const yU = this.now(),
          qU = Number.isNaN(this.frameMs) ? 0 : Math.min(yU - this.frameMs, 100);
        this.frameMs = yU, yU - this.checkedMs >= 1e3 && (this.checkedMs = yU, this.check(UU, oU));
        for (const RU of this.farms.values()) RU.shown && RU.running && null !== RU.model && qU > 0 && (RU.spin = DC(RU.spin, qU), RU.model.setPose(RU.feet, RC(RU.front, RU.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const UU of this.farms.values()) this.drop(UU);
        this.farms.clear()
      }
      sync() {
        const UU = new Set;
        for (const oU of this.labels.list()) {
          const yU = oC(oU);
          if (null === yU) continue;
          UU.add(oU.key);
          const qU = this.farms.get(oU.key);
          if ((null === qU || void 0 === qU ? void 0 : qU.mob) === yU) continue;
          qU && this.drop(qU);
          const [RU, DU, VU] = oU.pos;
          this.farms.set(oU.key, {
            pos: oU.pos,
            feet: [RU + .5, DU + 1, VU + .5],
            mob: yU,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [oU, yU] of this.farms) UU.has(oU) || (this.drop(yU), this.farms.delete(oU));
        this.checkedMs = -1 / 0
      }
      check(UU, oU) {
        for (const yU of this.farms.values()) {
          const [qU, RU, DU] = yU.pos, VU = Mp(UU, yU.pos);
          null !== VU && sy(VU) === jU && qC(yU.pos, oU, "Air" === Mp(UU, [qU, RU + 1, DU])) ? (yU.running = VU.endsWith("|Running"), yU.front = cm(VU), null === yU.model && (yU.model = UU.createMobModel(yU.mob, yC(yU.mob)), null === yU.model) || (yU.model.setPose(yU.feet, RC(yU.front, yU.spin)), yU.shown || (yU.model.setVisible(!0), yU.shown = !0))) : (yU.shown && null !== yU.model && yU.model.setVisible(!1), yU.shown = !1)
        }
      }
      drop(UU) {
        var oU;
        null === (oU = UU.model) || void 0 === oU || oU.dispose(), UU.model = null, UU.shown = !1
      }
    }
    class kC {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(UU) {
        var oU;
        this.island = UU.baf2ColIsland, this.islandSite = (oU = UU.baf2ColSite) && 8 === oU.length ? {
          spawnXZ: [oU[0], oU[1]],
          coreXZ: [oU[2], oU[3]],
          minXZ: [oU[4], oU[5]],
          maxXZ: [oU[6], oU[7]]
        } : null, this.views = UU.baf2ColList.map((UU => ({
          entry: no(UU)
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
        var oU;
        return null === (oU = this.views.find((oU => {
          let {
            entry: yU
          } = oU;
          return yU.focus[0] === UU[0] && yU.focus[1] === UU[1] + 1 && yU.focus[2] === UU[2]
        }))) || void 0 === oU ? void 0 : oU.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(UU, oU) {
        return pM(this.entries(), UU, oU)
      }
      lookSource() {
        return {
          handles: UU => Rq(UU) >= 0 || Dq(UU),
          line: (UU, oU) => this.lookLine(UU, oU),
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
    const MC = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((UU => UU / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((UU => [UU, UU + 1, UU + 2, UU, UU + 2, UU + 3]))
    };

    function ZC(UU, oU, yU, qU, RU, DU, VU) {
      let kU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const MU = Math.cos(kU),
        ZU = Math.sin(kU),
        nU = UU.positions.length / 3,
        {
          positions: TU,
          indices: hU
        } = MC;
      for (let PU = 0; PU < TU.length; PU += 3) {
        const kU = TU[PU] * RU,
          nU = TU[PU + 2] * VU;
        UU.positions.push(oU + kU * MU + nU * ZU, yU + TU[PU + 1] * DU, qU - kU * ZU + nU * MU)
      }
      for (const PU of hU) UU.indices.push(nU + PU)
    }

    function nC(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return oU < 1 ? {
        rgb: UU,
        alpha: oU
      } : {
        rgb: UU,
        alpha: 1,
        opaque: !0
      }
    }
    class TC {
      constructor(UU, oU) {
        this.style = UU, this.perSource = oU, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(UU) {
        this.sources = UU, 0 === UU.length && (this.budget = 0)
      }
      NT(UU, oU, yU) {
        const qU = this.sources.length;
        if (0 !== qU) {
          var RU, DU;
          this.budget = Math.min(this.budget + (RU = qU, DU = this.perSource, Math.min(RU * DU, YM) * oU), 2);
          for (let oU = 0; oU < qU && this.budget >= 1; oU++) {
            const oU = this.sources[this.cursor % qU];
            this.cursor = (this.cursor + 1) % qU;
            if (!(Math.max(Math.abs(oU.x - yU[0]), Math.abs(oU.y - yU[1]), Math.abs(oU.z - yU[2])) > 32)) return this.puff(UU, oU), void this.budget--
          }
        }
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.dispose(), this.particles = null, this.sources = []
      }
      puff(UU, oU) {
        let {
          x: yU,
          y: qU,
          z: RU,
          h: DU,
          faces: VU
        } = oU;
        const kU = function(UU, oU, yU, qU, RU) {
            const [DU, VU, kU] = RU[Math.floor(Math.random() * RU.length)], MU = .04, ZU = (UU, oU, yU) => UU > 0 ? oU + yU + MU : UU < 0 ? oU - MU : oU + .1, nU = (UU, oU, yU) => UU > 0 ? oU + yU + MU : UU < 0 ? oU - MU : oU + yU - .1, TU = [ZU(DU, UU, 1), ZU(VU, oU, qU), ZU(kU, yU, 1)], hU = [nU(DU, UU, 1), nU(VU, oU, qU), nU(kU, yU, 1)];
            return {
              pos: [(TU[0] + hU[0]) / 2, (TU[1] + hU[1]) / 2, (TU[2] + hU[2]) / 2],
              half: [(hU[0] - TU[0]) / 2, (hU[1] - TU[1]) / 2, (hU[2] - TU[2]) / 2],
              out: [DU, VU, kU]
            }
          }(yU, qU, RU, DU, VU),
          {
            style: MU
          } = this,
          ZU = this.particles ??= UU.createParticles(Dm(MU, Math.ceil(MU.count * YM * MU.life[1]) + 4), kU);
        ZU.moveTo(kU.pos, kU.half);
        const [nU, TU, hU] = kU.out, PU = MU.spread;
        ZU.setDirections([nU - PU, .6 + TU, hU - PU], [nU + PU, 1 + TU, hU + PU]), ZU.emit(MU.count)
      }
    }
    const hC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class PC {
      constructor() {
        this.green = new TC(AM.green, JM), this.pink = new TC(AM.pink, GM), this.colliders = [], this.lastMs = 0
      }
      setSources(UU) {
        this.colliders = UU;
        const oU = [],
          yU = [];
        for (const qU of UU) {
          const [UU, RU, DU] = qU.focus;
          oU.push({
            x: UU,
            y: RU - 1,
            z: DU,
            h: 2,
            faces: hC
          });
          for (let oU = 0; oU < 4; oU++) {
            if (!qU.live[oU]) continue;
            const [UU, RU, DU] = Mq(qU.focus, oU, iy.LASER_D), [VU, , kU] = kq[oU], MU = hC.filter((UU => UU[0] !== VU || UU[2] !== kU || 0 !== UU[1]));
            yU.push({
              x: UU,
              y: RU,
              z: DU,
              h: 1,
              faces: MU
            })
          }
        }
        this.green.setSources(oU), this.pink.setSources(yU)
      }
      onAfterRender(UU) {
        const oU = performance.now(),
          yU = 0 === this.lastMs ? 0 : Math.min(oU - this.lastMs, 250) / 1e3;
        if (this.lastMs = oU, 0 === this.colliders.length || !UU.particlesEnabled()) return;
        const qU = UU.getCameraPosition();
        this.green.NT(UU, yU, qU), this.pink.NT(UU, yU, qU)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const pC = 1.04,
      mC = nC([1, 120 / 255, 220 / 255]),
      CC = nC([1, .25, .25], .35);
    class wC {
      constructor(UU) {
        this.store = UU, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new PC
      }
      onAfterRender(UU) {
        this.store.version() !== this.builtVersion && this.rebuild(UU);
        const oU = performance.now();
        for (const yU of this.beams) {
          const qU = 1 + .35 * Math.sin(oU / 700 * Math.PI * 2 + yU.phase);
          UU.setGameMesh(yU.mesh, {
            scale: [yU.alongX ? 1 : qU, qU, yU.alongX ? qU : 1]
          })
        }
        this.glow.onAfterRender(UU)
      }
      dispose(UU) {
        this.clear(UU), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(UU) {
        this.clear(UU), this.builtVersion = this.store.version();
        const oU = [];
        for (const {
            entry: yU
          }
          of this.store.colliders()) yU.on && yU.live.some(Boolean) && (this.addBeams(UU, yU), oU.push(yU)), yU.blockers.length > 0 && this.addMarkers(UU, yU);
        this.glow.setSources(oU)
      }
      addBeams(UU, oU) {
        const [yU, qU, RU] = oU.focus, DU = OM - .25, VU = (.25 + OM) / 2;
        for (let kU = 0; kU < 4; kU++) {
          if (!oU.live[kU]) continue;
          const [MU, , ZU] = kq[kU], nU = 0 !== MU, TU = {
            positions: [],
            indices: []
          };
          ZC(TU, 0, 0, 0, nU ? DU : .2, .2, nU ? .2 : DU);
          const hU = [yU + .5 + MU * VU, qU + .5, RU + .5 + ZU * VU],
            PU = UU.createGameMesh(TU, mC, hU);
          this.meshes.push(PU), this.beams.push({
            mesh: PU,
            alongX: nU,
            phase: kU * Math.PI / 2
          })
        }
      }
      addMarkers(UU, oU) {
        const yU = oU.blockers[0],
          qU = {
            positions: [],
            indices: []
          };
        for (const [RU, DU, VU] of oU.blockers) ZC(qU, RU - yU[0] + .5, DU - yU[1] + .5, VU - yU[2] + .5, pC, pC, pC);
        this.meshes.push(UU.createGameMesh(qU, CC, yU))
      }
      clear(UU) {
        for (const oU of this.meshes) UU.disposeGameMesh(oU);
        this.meshes = [], this.beams = []
      }
    }
    const KC = [.56, .83, 1],
      FC = [1, .73, .08],
      eC = [1, .25, .25],
      lC = [.85, .85, .85],
      sC = [.3, .45, .6];

    function rC(UU, oU, yU, qU) {
      let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const VU = RU / 2,
        kU = RU + DU;
      for (const MU of [-VU, VU])
        for (const RU of [-VU, VU]) ZC(UU, oU, yU + MU, qU + RU, kU, DU, DU), ZC(UU, oU + MU, yU, qU + RU, DU, kU, DU), ZC(UU, oU + MU, yU + RU, qU, DU, DU, kU)
    }

    function aC(UU) {
      return oU => UU.isBlockInLoadedChunk(oU[0], oU[1], oU[2]) && 0 === UU.getBlockId(oU[0], oU[1], oU[2])
    }

    function OC(UU) {
      return UU.map((UU => {
        let {
          free: oU,
          blocked: yU,
          gaps: qU,
          supports: RU
        } = UU;
        return `${oU.join(";")}|${yU.join(";")}|${qU.join(";")}|${RU.join(";")}`
      })).join("/")
    }

    function JC(UU, oU, yU) {
      let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const DU = oU[0],
        VU = {
          positions: [],
          indices: []
        };
      for (const [kU, MU, ZU] of oU) rC(VU, kU - DU[0] + .5, MU - DU[1] + .5, ZU - DU[2] + .5, qU, RU);
      return UU.createGameMesh(VU, yU, DU)
    }
    class GC {
      constructor(UU) {
        this.store = UU, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(UU, oU, yU) {
        var qU;
        const RU = null === (qU = UU.PDU(oU)) || void 0 === qU ? void 0 : qU.name;
        if (RU !== Uq && RU !== fy) return void("" !== this.shownKey && this.show(UU, "", []));
        const DU = performance.now();
        if (DU - this.lastCheckMs >= 200 && (this.lastCheckMs = DU, RU === Uq ? this.check(UU, yU) : this.preview(UU, yU)), this.pulses.length > 0) {
          const oU = 1 + .12 * Math.sin(DU / 1e3 * 1.25 * Math.PI * 2),
            yU = [oU, oU, oU];
          for (const qU of this.pulses) UU.setGameMesh(qU, {
            scale: yU
          })
        }
      }
      dispose(UU) {
        this.clear(UU), this.shownKey = ""
      }
      check(UU, oU) {
        const yU = aC(UU),
          qU = [];
        for (const {
            entry: DU
          }
          of this.store.colliders()) {
          DU.focus.every(((UU, yU) => Math.abs(UU + .5 - oU[yU]) <= iy.GHOST_REACH)) && qU.push(aM(DU, yU))
        }
        const RU = OC(qU);
        RU !== this.shownKey && this.show(UU, RU, qU)
      }
      preview(UU, oU) {
        const yU = UU.getTargetedBlock(),
          qU = yU ? [yU.OC[0], yU.OC[1], yU.OC[2]] : null,
          RU = null !== qU && qU.every(((UU, yU) => Math.abs(UU + .5 - oU[yU]) <= 8)),
          DU = this.store.site(),
          VU = RU && DU ? function(UU, oU, yU) {
            const qU = Vq(UU);
            if (!qU.every(oU)) return null;
            const RU = Tq(UU, yU);
            return {
              column: qU,
              spots: aM({
                focus: qU[1],
                lasers: [!1, !1, !1, !1],
                open: RU,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, oU),
              fits: RU.filter(Boolean).length >= iy.MIN_SPOTS
            }
          }(qU, aC(UU), DU) : null,
          kU = VU ? [VU.spots] : [],
          MU = VU ? `preview ${qU.join(",")}|${VU.fits}|${OC(kU)}` : "";
        var ZU, nU;
        MU !== this.shownKey && this.show(UU, MU, kU, null !== (ZU = null === VU || void 0 === VU ? void 0 : VU.column) && void 0 !== ZU ? ZU : [], null === (nU = null === VU || void 0 === VU ? void 0 : VU.fits) || void 0 === nU || nU)
      }
      show(UU, oU, yU) {
        let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          RU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(UU), this.shownKey = oU, qU.length > 0 && this.meshes.push(JC(UU, qU, nC(RU ? lC : eC)));
        for (const {
            free: DU,
            blocked: VU,
            gaps: kU,
            supports: MU
          }
          of yU) {
          for (const [oU, yU, qU] of DU) {
            const RU = {
              positions: [],
              indices: []
            };
            rC(RU, 0, 0, 0);
            const DU = UU.createGameMesh(RU, nC(KC), [oU + .5, yU + .5, qU + .5]);
            this.meshes.push(DU), this.pulses.push(DU)
          }
          VU.length > 0 && this.meshes.push(JC(UU, VU, nC(FC))), kU.length > 0 && this.meshes.push(JC(UU, kU, nC(eC), 1.06, .07)), MU.length > 0 && this.meshes.push(JC(UU, MU, nC(sC)))
        }
      }
      clear(UU) {
        for (const oU of this.meshes) UU.disposeGameMesh(oU);
        this.meshes = [], this.pulses = []
      }
    }
    class YC {
      constructor() {
        this.stored = new Map, this.AZ = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(UU) {
        if (!UU.baf2TermOpen) return !1;
        UU.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [oU, yU] of UU.baf2TermItems) yU > 0 ? this.stored.set(oU, yU) : this.stored.delete(oU);
        if (UU.baf2TermHeld && (this.AZ = new Map(UU.baf2TermHeld)), this.pending = this.pending.filter((oU => oU.seq > UU.baf2TermAcked)), this.silos = UU.baf2TermSilos, this.readOnly = UU.baf2TermReadOnly, this.pocket = !0 === UU.baf2TermPocket, UU.baf2TermReset) this.resort();
        else {
          const UU = new Set(this.order);
          for (const oU of this.stored.keys()) UU.has(oU) || this.order.push(oU)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((UU, oU) => this.amount(oU) - this.amount(UU) || UU.localeCompare(oU))), this.changed()
      }
      take(UU, oU) {
        const yU = ko(UU, this.amount(oU));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: oU,
          amount: yU,
          put: !1
        }), this.recents = [oU, ...this.recents.filter((UU => UU !== oU))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: UU,
          baf2TerminalItem: oU
        }
      }
      put(UU, oU) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: oU,
          amount: ko(UU, this.heldAmount(oU)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: UU,
          baf2TerminalItem: oU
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
        var oU;
        let yU = null !== (oU = this.stored.get(UU)) && void 0 !== oU ? oU : 0;
        for (const qU of this.pending) qU.item === UU && (yU += qU.put ? qU.amount : -qU.amount);
        return Math.max(0, yU)
      }
      heldAmount(UU) {
        var oU;
        let yU = null !== (oU = this.AZ.get(UU)) && void 0 !== oU ? oU : 0;
        for (const qU of this.pending) qU.put && qU.item === UU && (yU -= qU.amount);
        return Math.max(0, yU)
      }
      heldItems() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((oU => oU === UU || this.heldAmount(oU) > 0))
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
    var QC = yU(41357);
    const AC = {
      isBlock: UU => void 0 !== GU.i[UU],
      harvestType: UU => {
        var oU;
        return null === (oU = GU.i[UU]) || void 0 === oU ? void 0 : oU.harvestType
      },
      harvestLevel: UU => {
        var oU;
        return null === (oU = GU.i[UU]) || void 0 === oU ? void 0 : oU.harvestLevel
      },
      dropsNothing: UU => {
        var oU;
        return null === (null === (oU = GU.i[UU]) || void 0 === oU ? void 0 : oU.drops)
      },
      displayName: UU => {
        var oU;
        return null === (oU = GV.p[UU]) || void 0 === oU ? void 0 : oU.displayName
      },
      description: UU => {
        var oU;
        return null === (oU = GV.p[UU]) || void 0 === oU ? void 0 : oU.description
      },
      harvests: UU => {
        var oU;
        return null === (oU = GV.p[UU]) || void 0 === oU ? void 0 : oU.harvests
      },
      level: UU => {
        var oU;
        return null === (oU = GV.p[UU]) || void 0 === oU ? void 0 : oU.level
      }
    };

    function HC(UU, oU, yU) {
      return function(UU, oU, yU, qU) {
        var RU, DU;
        const VU = oU.split("|")[0],
          kU = UU.isBlock(oU) ? oU : UU.isBlock(VU) ? VU : null;
        if (null === kU || "rock" !== UU.harvestType(kU) || UU.dropsNothing(kU) && !Gq.has(VU)) return null;
        const MU = yU && "rock" === UU.harvests(yU) ? null !== (RU = UU.level(yU)) && void 0 !== RU ? RU : 0 : null,
          ZU = null !== (DU = null !== qU && void 0 !== qU ? qU : UU.harvestLevel(kU)) && void 0 !== DU ? DU : 0;
        return (null !== MU ? ZU <= MU : 0 === UU.harvestLevel(kU)) ? null : Kq(UU, ZU)
      }(AC, UU, oU, yU)
    }

    function bC(UU, oU) {
      return function(UU, oU, yU) {
        if (oU === wq[0]) return [(0, BU.te)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, BU.O.whiteUiText)];
        const qU = yU.split("|")[0],
          RU = UU.isBlock(qU) ? UU.displayName(qU) : void 0,
          DU = "string" === typeof RU ? RU : RU && "translationKey" in RU ? `$t(${RU.translationKey})` : qU;
        return [(0, BU.te)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: DU
          }
        }, BU.O.whiteUiText), (0, BU.te)({
          translationKey: `item:${(0,BU.Pe)(oU)}`
        }, BU.O.yellowUiText)]
      }(AC, UU, oU)
    }
    const xC = "buildAFactory2Game:";
    const NC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function zC(UU) {
      return UU.endsWith(" Ore")
    }
    const vC = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      tC = [],
      gC = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: vC,
        plan: null,
        atomic: tC
      },
      LC = "buildAFactory2Game:",
      IC = new Set(["Splitter", "Sorting Gate"]),
      BC = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class jC {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = UU, this.planAt = oU, this.tierOf = yU, this.Wn = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.AZ = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = gC, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(UU, oU, yU) {
        var qU, RU, DU;
        let VU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const kU = null !== (qU = null === (RU = UU.PDU(oU)) || void 0 === RU ? void 0 : RU.name) && void 0 !== qU ? qU : null,
          MU = UU.isPlayerCrouching(oU),
          ZU = 0 === yU ? null : this.resolve(UU, yU),
          nU = null !== ZU && null !== VU && IC.has(ZU.rootName) && function(UU, oU) {
            return BC.some((yU => {
              let [qU, RU] = yU;
              const DU = UU.getBlockId(oU[0] + qU, oU[1], oU[2] + RU);
              return 0 !== DU && "Express Belt" === UU.getMetaInfo(DU).rootName
            }))
          }(UU, VU),
          TU = this.updatePlan(0 === yU ? null : VU),
          hU = this.tierOf(),
          PU = null === VU ? null : (0, QC.e)(yU),
          pU = null !== PU && null !== VU && (0, QC.h)(function(UU) {
            return (oU, yU, qU) => UU.getBlockId(oU, yU, qU)
          }(UU), VU[0], VU[1], VU[2], PU),
          mU = this.readAfloat(UU, yU, VU);
        if (yU === this.Wn && pU === this.missesMaker && mU === this.afloat && kU === this.AZ && MU === this.crouching && nU === this.express && hU === this.tier && !TU && (!this.targetsLive || !this.liveMoved(VU))) return;
        this.Wn = yU, this.missesMaker = pU, this.afloat = mU, this.AZ = kU, this.crouching = MU, this.express = nU;
        const CU = nU && ZU ? function(UU) {
          if (null === UU.info) return null;
          return UU.express ??= {
            ...UU.info,
            detail: `${LC}lookKeepsUpExpress`,
            detailItem: null
          }, UU.express
        }(ZU) : null !== ZU && pU && null !== PU ? this.besideMaker(ZU, yU, PU) : null !== ZU && mU ? this.hanging(ZU) : null !== (DU = null === ZU || void 0 === ZU ? void 0 : ZU.info) && void 0 !== DU ? DU : null;
        this.tier = hU;
        const wU = ZU && CU ? function(UU, oU) {
          var yU, qU;
          const RU = GU.i[UU];
          if (!UU.endsWith(" Ore") || "rock" !== (null === RU || void 0 === RU ? void 0 : RU.harvestType) || 0 === RU.harvestLevel) return null;
          const DU = null !== (yU = RU.harvestLevel) && void 0 !== yU ? yU : 0,
            VU = oU ? GV.p[oU] : void 0;
          if ("rock" === (null === VU || void 0 === VU ? void 0 : VU.harvests) && (null !== (qU = VU.level) && void 0 !== qU ? qU : 0) >= DU) return null;
          const kU = (MU = DU, Kq(AC, MU));
          var MU;
          if (null === kU) return null;
          const ZU = (0, IR.b)(kU),
            nU = /^[AEIOU]/.test(kU) ? "An" : "";
          if ("rock" === (null === VU || void 0 === VU ? void 0 : VU.harvests) && oU) return {
            key: `${LC}lookToolTooWeak${nU}`,
            AZ: (0, IR.b)(oU),
            needed: ZU
          };
          return {
            key: kU === wq[0] ? `${LC}lookNeedAnyPickaxe` : `${LC}lookNeedPickaxe${nU}`,
            AZ: null,
            needed: ZU
          }
        }(ZU.rootName, kU) : null;
        this.targetsLive = !0 === (null === ZU || void 0 === ZU ? void 0 : ZU.live) && null !== VU;
        let KU = null;
        this.targetsLive && ZU && VU && this.live && (this.livePos[0] = VU[0], this.livePos[1] = VU[1], this.livePos[2] = VU[2], this.liveVersion = this.live.version(), KU = this.live.line(ZU.rootName, VU));
        const FU = null === CU ? vC : function(UU, oU, yU) {
            const qU = function(UU, oU, yU) {
              const qU = ay(UU);
              if (null === qU) return null;
              const RU = `${xC}lookPortMode_${qU}`,
                DU = Aq(oU);
              if (DU && yU) return {
                mode: null,
                detail: RU,
                next: `${xC}lookWrenchPickUp`,
                nextState: null
              };
              const VU = Oy(UU),
                kU = null === VU ? null : ay(VU);
              return null === kU ? {
                mode: null,
                detail: RU,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: RU,
                next: DU ? `${xC}lookWrenchNext` : `${xC}lookPortWrench`,
                nextState: `${xC}lookPortState_${kU}`
              }
            }(UU, oU, yU);
            if (null !== qU) return qU;
            const RU = dq(UU, oU, yU);
            return null === RU.mode && null === RU.next ? vC : RU
          }(UU.blockIdToBlockName(yU), kU, MU),
          eU = this.plan,
          lU = ZU && CU ? this.rowsOf(ZU.rootName, hU) : tC,
          sU = this.snapshot;
        if (!(null === CU ? !sU.visible : sU.visible && CU === sU.info && (rU = wU, aU = sU.tool, rU === aU || null !== rU && null !== aU && rU.key === aU.key && rU.AZ === aU.AZ && rU.needed === aU.needed) && function(UU, oU) {
            return UU === oU || null !== UU && null !== oU && UU.key === oU.key && JSON.stringify([UU.params, UU.keys]) === JSON.stringify([oU.params, oU.keys])
          }(KU, sU.live) && function(UU, oU) {
            return UU.mode === oU.mode && UU.detail === oU.detail && UU.next === oU.next && UU.nextState === oU.nextState
          }(FU, sU.wrench) && Fp(eU, sU.plan) && lU === sU.atomic)) {
          var rU, aU;
          this.snapshot = null === CU ? {
            ...sU,
            visible: !1
          } : {
            info: CU,
            visible: !0,
            tool: wU,
            live: KU,
            wrench: FU,
            plan: eU,
            atomic: lU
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = gC, this.Wn = 0, this.AZ = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(UU, oU, yU) {
        if (null === yU || 0 === oU || !kU() || !zC(this.resolve(UU, oU).rootName)) return !1;
        const qU = `${yU[0]},${yU[1]},${yU[2]},${oU}`,
          RU = performance.now();
        return qU === this.afloatKey && RU - this.afloatAt < SC ? this.afloat : (this.afloatKey = qU, this.afloatAt = RU, function(UU, oU) {
          for (const [yU, qU, RU] of NC) {
            const DU = oU(UU[0] + yU, UU[1] + qU, UU[2] + RU);
            if (void 0 === DU || null !== DU && !zC(DU)) return !1
          }
          return !0
        }(yU, ((oU, yU, qU) => function(UU, oU, yU, qU) {
          if (!UU.isBlockInLoadedChunk(oU, yU, qU)) return;
          const RU = UU.getBlockId(oU, yU, qU);
          return 0 === RU ? null : UU.getMetaInfo(RU).rootName
        }(UU, oU, yU, qU))))
      }
      liveMoved(UU) {
        var oU;
        const {
          livePos: yU
        } = this;
        return null === UU || UU[0] !== yU[0] || UU[1] !== yU[1] || UU[2] !== yU[2] || (null === (oU = this.live) || void 0 === oU ? void 0 : oU.version()) !== this.liveVersion
      }
      updatePlan(UU) {
        const oU = null === UU ? "" : UU.join(","),
          yU = performance.now();
        if (oU === this.planPos && yU - this.planMs < 250) return !1;
        this.planPos = oU, this.planMs = yU;
        const qU = null === UU ? null : this.planAt([UU[0], UU[1], UU[2]]),
          RU = !Fp(qU, this.plan);
        return this.plan = qU, RU
      }
      besideMaker(UU, oU, yU) {
        let {
          info: qU
        } = UU;
        if (null === qU) return null;
        let RU = this.besideMakerById.get(oU);
        if (void 0 === RU) {
          const UU = "cryo" === yU ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          RU = {
            ...qU,
            detail: `${LC}${UU}`,
            detailItem: null
          }, this.besideMakerById.set(oU, RU)
        }
        return RU
      }
      hanging(UU) {
        let {
          info: oU,
          rootName: yU
        } = UU;
        if (null === oU) return null;
        let qU = this.afloatByRoot.get(yU);
        return void 0 === qU && (qU = {
          ...oU,
          detail: `${LC}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(yU, qU)), qU
      }
      rowsOf(UU, oU) {
        if (null === oU) return tC;
        const yU = `${UU}|${oU}`;
        let qU = this.rowsByKey.get(yU);
        if (void 0 === qU) {
          const RU = function(UU, oU) {
            var yU;
            if (!(UU in ao)) return [];
            const qU = null !== (yU = Oo[UU]) && void 0 !== yU ? yU : [],
              RU = new Map;
            for (const VU of rD(UU, oU))
              if ((qU.includes(VU) || sD(VU.output) && eD(VU.output) > qo(UU)) && eD(VU.output) <= oU) {
                var DU;
                const UU = null !== (DU = RU.get(VU.output)) && void 0 !== DU ? DU : [];
                UU.push(VU.input), RU.set(VU.output, UU)
              } return OD([...RU], (UU => {
              let [oU] = UU;
              return -eD(oU)
            })).map((UU => {
              let [oU, yU] = UU;
              return {
                output: oU,
                inputs: yU
              }
            }))
          }(UU, oU);
          qU = RU.length > 0 ? RU : tC, this.rowsByKey.set(yU, qU)
        }
        return qU
      }
      resolve(UU, oU) {
        const {
          rootId: yU,
          rootName: qU
        } = UU.getMetaInfo(oU), RU = (0, Vy.k)(qU) ? oU : yU;
        let DU = this.byRootId.get(RU);
        const VU = kU();
        if (void 0 === DU || DU.nuclear !== VU) {
          var MU;
          const yU = function(UU) {
            return Oq(AC, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU)
          }(qU, UU.blockIdToBlockName(oU));
          DU = {
            info: yU,
            rootName: qU,
            live: null !== yU && !0 === (null === (MU = this.live) || void 0 === MU ? void 0 : MU.handles(qU)),
            nuclear: VU
          }, this.byRootId.set(RU, DU)
        }
        return DU
      }
    }
    const SC = 500;
    const dC = (0, qU.memo)((function(UU) {
        var oU, yU;
        let {
          store: RU
        } = UU;
        const {
          t: DU
        } = (0, PR.J)(), [VU, kU] = (0, qU.useState)((() => RU.get()));
        (0, qU.useEffect)((() => (kU(RU.get()), RU.subscribe((() => {
          kU(RU.get())
        })))), [RU]);
        const {
          openInGameMenuName: MU,
          openEverythingMenuName: ZU,
          isTouchScreen: nU
        } = (0, VR.q)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: TU,
          tool: hU,
          live: PU,
          wrench: pU,
          atomic: mU
        } = VU, CU = VU.visible && null === MU && null === ZU;
        if (null === TU) return null;
        const wU = null !== pU.detail ? DU(pU.detail) : null !== (oU = VU.plan) && void 0 !== oU && oU.ctrl ? DU("buildAFactory2Game:lookPlanCtrl") : null !== TU.detail ? DU(TU.detail, null === TU.detailItem ? void 0 : {
          item: DU(TU.detailItem)
        }) : null;
        return (0, kD.jsxs)("div", {
          className: ZR()("Baf2LookTarget", {
            Visible: CU
          }),
          "aria-hidden": !CU,
          children: [(0, kD.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: DU(TU.name)
          }), null !== VU.plan && (0, kD.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: DU(VU.plan.key, {
              kind: DU(VU.plan.kindKey),
              w: String(VU.plan.w),
              h: String(VU.plan.h),
              d: String(VU.plan.d),
              count: String(VU.plan.count)
            })
          }), void 0 !== (null === (yU = VU.plan) || void 0 === yU ? void 0 : yU.why) && (0, kD.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: DU(VU.plan.why)
          }), null !== pU.mode && (0, kD.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: DU(pU.mode)
          }), null !== hU ? (0, kD.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: DU(hU.key, {
              item: DU(hU.needed),
              AZ: null === hU.AZ ? "" : DU(hU.AZ)
            })
          }) : null !== PU ? (0, kD.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: DU(PU.key, HM(DU, PU))
          }) : null !== wU && (0, kD.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: wU
          }), mU.length > 0 && (0, kD.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: DU("buildAFactory2Game:lookAtomicRecipes", {
              list: mU.map((UU => {
                let {
                  output: oU,
                  inputs: yU
                } = UU;
                const qU = yU.length > 1 ? ` ${DU("buildAFactory2Game:recipeMore",{count:String(yU.length-1)})}` : "";
                return `${DU((0,IR.b)(yU[0]))}${qU} \u2192 ${DU((0,IR.b)(oU))}`
              })).join(", ")
            })
          }), null !== pU.next && (0, kD.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: DU(pU.next, {
              state: null === pU.nextState ? "" : DU(pU.nextState),
              use: DU(nU ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      uC = [],
      XC = [
        [0, -1, 0]
      ];

    function EC(UU) {
      const oU = [UU];
      for (let yU = 1; yU <= 4; yU++) yU > 1 && oU.push(`${UU}|meta|rot${yU}`), oU.push(`${UU}|meta|rot${yU}|Running`);
      return oU
    }

    function WC(UU, oU) {
      return [Math.floor(UU[0] / oU), Math.floor(UU[1] / oU), Math.floor(UU[2] / oU)]
    }

    function cC(UU, oU, yU) {
      return `${UU},${oU},${yU}`
    }

    function iC(UU) {
      const oU = UU.split("|")[0];
      if (!oy(oU)) return uC;
      const yU = ao[oU];
      if (uo(yU)) return XC;
      const qU = cm(UU);
      return Xo(yU) ? [
        [-qU[0], -qU[1], -qU[2]]
      ] : nR(yU) ? function(UU, oU) {
        const yU = UU[0] - 2 * oU[0],
          qU = UU[2] - 2 * oU[2],
          RU = [];
        for (let DU = -1; DU <= 1; DU++)
          for (let oU = -1; oU <= 1; oU++) RU.push([yU + DU, UU[1], qU + oU]);
        return RU
      }([0, 0, 0], qU) : uC
    }
    const fC = [.5, .5, .5],
      Uw = [.2, .8, .3],
      ow = [.45, 1, .5];
    class yw {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(UU) {
        this.indexed = !0;
        for (const oU of wo)
          for (const yU of EC(oU)) {
            const oU = UU.blockNameToBlockId(yU, !0),
              qU = iC(yU);
            null !== oU && qU.length > 0 && (this.offsetsList.push(qU), this.offsetsIndexById[oU] = this.offsetsList.length)
          }
      }
      onAfterRender(UU, oU) {
        this.indexed || this.index(UU);
        const yU = performance.now();
        if (yU - this.lastCheckMs < 100) return;
        this.lastCheckMs = yU, this.checks++;
        const qU = jP.f.rT,
          [RU, DU, VU] = WC(oU, qU);
        let kU = !1;
        const MU = [];
        let ZU = 0;
        for (let nU = RU - 2; nU <= RU + 2; nU++)
          for (let oU = DU - 1; oU <= DU + 1; oU++)
            for (let RU = VU - 2; RU <= VU + 2; RU++) {
              const DU = ZU++,
                VU = cC(nU, oU, RU),
                TU = UU.getChunkVersion(nU, oU, RU);
              let hU = this.chunks.get(VU);
              null !== TU ? (hU || (hU = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(VU, hU)), hU.seenAt = this.checks, hU.checkedVersion !== TU && (hU.checkedVersion = TU, kU = !0), hU.scannedVersion !== TU && yU - hU.scannedAt >= 500 && MU.push({
                slot: DU,
                entry: hU,
                origin: [nU * qU, oU * qU, RU * qU]
              })) : (kU ||= void 0 !== hU, this.chunks.delete(VU))
            }
        this.scanDue(UU, MU) && (kU = !0);
        for (const [nU, TU] of this.chunks) TU.seenAt !== this.checks && (kU ||= TU.machines.length > 0, this.chunks.delete(nU));
        for (const nU of this.chunks.values())
          for (const [oU, yU, qU] of nU.cellChunks)(Math.abs(oU - RU) > 2 || Math.abs(yU - DU) > 1 || Math.abs(qU - VU) > 2) && this.watchCellChunk(UU, oU, yU, qU) && (kU = !0);
        for (const [nU, TU] of this.cellChunks) TU.seenAt !== this.checks && this.cellChunks.delete(nU);
        kU && this.refresh(UU)
      }
      dispose(UU) {
        this.clearMeshes(UU), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(UU, oU) {
        const yU = Math.max(oU.findIndex((UU => {
          let {
            slot: oU
          } = UU;
          return oU >= this.scanFrom
        })), 0);
        let qU = 96;
        for (let RU = 0; RU < oU.length; RU++) {
          const {
            slot: DU,
            entry: VU,
            origin: kU
          } = oU[(yU + RU) % oU.length];
          if (qU -= this.scan(UU, VU, kU), qU <= 0) {
            this.scanFrom = DU + 1;
            break
          }
        }
        return oU.length > 0
      }
      scan(UU, oU, yU) {
        let [qU, RU, DU] = yU;
        const VU = jP.f.rT,
          kU = this.hits;
        kU.length = 0;
        const MU = UU.scanBlocks(qU, RU, DU, qU + VU, RU + VU, DU + VU, this.offsetsIndexById, kU),
          ZU = [];
        for (let nU = 0; nU < kU.length; nU += 4) ZU.push({
          pos: [kU[nU], kU[nU + 1], kU[nU + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[kU[nU + 3]] - 1]
        });
        return oU.machines = ZU, oU.cellChunks = function(UU, oU) {
          const yU = new Set,
            qU = [];
          for (const {
              pos: RU,
              offsets: DU
            }
            of UU)
            for (const [UU, VU, kU] of DU) {
              const DU = WC([RU[0] + UU, RU[1] + VU, RU[2] + kU], oU),
                MU = cC(...DU);
              yU.has(MU) || (yU.add(MU), qU.push(DU))
            }
          return qU
        }(ZU, VU), oU.scannedVersion = oU.checkedVersion, oU.scannedAt = performance.now(), Math.max(MU, 1)
      }
      watchCellChunk(UU, oU, yU, qU) {
        const RU = cC(oU, yU, qU),
          DU = UU.getChunkVersion(oU, yU, qU),
          VU = this.cellChunks.get(RU);
        return null === DU ? this.cellChunks.delete(RU) : (null === VU || void 0 === VU ? void 0 : VU.version) === DU ? (VU.seenAt = this.checks, !1) : (this.cellChunks.set(RU, {
          version: DU,
          seenAt: this.checks
        }), !0)
      }
      refresh(UU) {
        const oU = function(UU, oU) {
            const yU = new Set,
              qU = [];
            for (const {
                pos: RU,
                offsets: DU
              }
              of UU)
              for (const [UU, VU, kU] of DU) {
                const DU = RU[0] + UU,
                  MU = RU[1] + VU,
                  ZU = RU[2] + kU,
                  nU = `${DU},${MU},${ZU}`;
                yU.has(nU) || (yU.add(nU), oU(DU, MU, ZU) && qU.push([DU, MU, ZU]))
              }
            return qU
          }([...this.chunks.values()].flatMap((UU => UU.machines)), ((oU, yU, qU) => UU.isBlockInLoadedChunk(oU, yU, qU) && 0 === UU.getBlockId(oU, yU, qU))),
          yU = oU.join(";");
        yU !== this.shownKey && (this.shownKey = yU, this.clearMeshes(UU), oU.length > 0 && (this.meshes = [this.build(UU, oU, !1), this.build(UU, oU, !0)]))
      }
      build(UU, oU, yU) {
        const qU = oU[0],
          RU = [],
          DU = [];
        for (const [VU, kU, MU] of oU)(0, SP.d)(RU, DU, [VU - qU[0] + .5, kU - qU[1] + .5, MU - qU[2] + .5], fC, yU);
        return UU.createGameMesh({
          positions: RU,
          indices: DU
        }, {
          rgb: yU ? ow : Uw,
          alpha: .4
        }, qU)
      }
      clearMeshes(UU) {
        for (const oU of this.meshes) UU.disposeGameMesh(oU);
        this.meshes = []
      }
    }
    const qw = 1 / .6,
      Rw = 200,
      Dw = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      Vw = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      kw = 2 * Math.PI / 3;
    class Mw {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw;
        this.style = UU, this.particles = null, this.points = new Float32Array(800), this.budget = Rw, this.lastMs = 0
      }
      static blade() {
        return new Mw(Vw)
      }
      iC(UU, oU) {
        const yU = Math.min(oU.arcStruck, oU.arcPoints.length);
        this.draw(UU, [oU.arcFrom, ...oU.arcPoints], oU.arcPoints.slice(0, yU))
      }
      onBlade(UU, oU) {
        const [yU, qU, RU] = oU.bladeCentre, [DU, VU] = oU.bladeFacing, kU = yU - 1.5 * DU, MU = RU - 1.5 * VU, ZU = Math.atan2(VU, DU), nU = [];
        for (let TU = 0; TU <= 8; TU++) {
          const UU = ZU - kw / 2 + kw * TU / 8;
          nU.push([kU + 2.5 * Math.cos(UU), qU, MU + 2.5 * Math.sin(UU)])
        }
        this.draw(UU, nU, oU.bladeStruck)
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
      }
      draw(UU, oU, yU) {
        if (!UU.particlesEnabled() || oU.length < 2) return;
        const qU = performance.now();
        this.budget = Math.min(Rw, this.budget + (qU - this.lastMs) / 1e3 * Rw), this.lastMs = qU;
        const RU = [];
        let DU = 0,
          VU = oU[0];
        for (const wU of oU.slice(1)) {
          const UU = Math.min(48, Math.round(Math.hypot(wU[0] - VU[0], wU[1] - VU[1], wU[2] - VU[2]) * this.style.perBlock));
          RU.push([VU, wU, UU]), DU += UU, VU = wU
        }
        const kU = yU.length;
        DU += 10 * kU;
        const MU = DU > this.budget ? this.budget / DU : 1;
        if (0 === DU || MU * DU < 1) return;
        const ZU = oU[0],
          [nU, TU, hU] = ZU,
          PU = this.points;
        let pU = 0;
        const mU = (UU, oU, yU, qU) => {
          const RU = 4 * pU;
          PU[RU] = UU - nU, PU[RU + 1] = oU - TU, PU[RU + 2] = yU - hU, PU[RU + 3] = qU, pU++
        };
        RU.forEach(((UU, oU) => {
          let [yU, qU, RU] = UU;
          const DU = Math.min(Math.floor(RU * MU), Rw - pU),
            VU = Math.hypot(qU[0] - yU[0], qU[1] - yU[1], qU[2] - yU[2]),
            kU = 0 === oU && VU > 0 ? Math.min(.5, .1 * VU) / VU : 0;
          for (let MU = 0; MU < DU; MU++) {
            const UU = kU + (MU + .5) / DU * (1 - kU);
            mU(yU[0] + (qU[0] - yU[0]) * UU, yU[1] + (qU[1] - yU[1]) * UU, yU[2] + (qU[2] - yU[2]) * UU, .15)
          }
        }));
        const CU = Math.floor(10 * MU);
        for (let wU = 0; wU < kU; wU++) {
          const [UU, oU, qU] = yU[wU];
          for (let yU = 0; yU < CU && pU < Rw; yU++) mU(UU, oU, qU, 2.5)
        }
        this.budget -= pU, this.particles ??= UU.createParticles(function(UU) {
          const [oU, yU] = UU.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: UU.life[0] / qw,
            maxLifeTime: UU.life[1] / qw,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [oU[0], oU[1], oU[2], 1],
              maxColor: [yU[0], yU[1], yU[2], 1]
            }, {
              timeFraction: 1,
              minColor: [oU[0], oU[1], oU[2], 0],
              maxColor: [yU[0], yU[1], yU[2], 0]
            }],
            blendMode: hk.f.Add
          }
        }(this.style), {
          pos: ZU
        }), this.particles.emitPoints(ZU, PU, pU)
      }
    }
    const Zw = new Set(["Sky Spring"]);

    function nw(UU, oU, yU) {
      const qU = UU.split("|")[0];
      return "Air" !== oU || yU || ! function(UU) {
        const oU = UU.split("|")[0];
        return void 0 !== io[oU] || Zw.has(oU)
      }(qU) ? null : UU
    }
    class Tw {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(UU) {
        const oU = UU - this.lastTapAt >= 300;
        return this.lastTapAt = UU, oU
      }
    }
    class hw {
      constructor() {
        this.presses = new Tw, this.predicted = null
      }
      tap(UU, oU) {
        const yU = this.presses.isNewPress(oU);
        return yU && (this.predicted = {
          station: UU,
          at: oU
        }), yU
      }
      consumeServerOpen(UU, oU) {
        const yU = this.predicted;
        return !(null === yU || yU.station !== UU || oU - yU.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Pw {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(UU, oU) {
        return UU && (this.thrustAt = oU), oU - this.thrustAt < 200
      }
    }
    const pw = [.1, .05, .1],
      mw = {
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
        blendMode: hk.f.OneOne
      };
    class Cw {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Pw, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      iC(UU, oU) {
        for (const [yU, qU] of oU.baf2JetFlames) UU.isLocalPlayer(yU) || (qU ? this.lit.add(yU) : this.lit.delete(yU))
      }
      onAfterRender(UU, oU) {
        const yU = performance.now(),
          qU = this.hold.lit(this.selfThrusting(UU, oU), yU);
        for (const [RU, DU] of this.flames)(RU === oU ? qU : this.lit.has(RU)) || this.setEmitting(DU, !1), RU === oU || UU.getPositionView(RU) ? !DU.emitting && yU - DU.offAt >= 1300 && (DU.particles.stop(), this.flames.delete(RU)) : (DU.particles.dispose(), this.flames.delete(RU), this.lit.delete(RU));
        qU && this.draw(UU, oU, oU);
        for (const RU of this.lit) this.draw(UU, oU, RU)
      }
      dispose() {
        for (const UU of this.flames.values()) UU.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(UU, oU) {
        var yU;
        const qU = UU.getLocalPlayerMovement();
        return !!qU && (null !== (RU = {
          option: null !== (yU = UU.getClientOption(oU, "jumpHoldThrust")) && void 0 !== yU ? yU : null,
          jumping: qU.jumpHeld,
          onGround: qU.onGround,
          alive: UU.isAlive(oU)
        }).option && RU.option.maxUpSpeed >= 0 && RU.jumping && !RU.onGround && RU.alive);
        var RU
      }
      draw(UU, oU, yU) {
        var qU, RU;
        const DU = this.pos;
        if (!UU.readDrawnPosition(yU, DU)) return;
        const VU = UU.readDrawnPosition(oU, this.camera) ? this.camera : DU;
        if (!((DU[0] - VU[0]) ** 2 + (DU[1] - VU[1]) ** 2 + (DU[2] - VU[2]) ** 2 < 1600) || !UU.particlesEnabled()) {
          const UU = this.flames.get(yU);
          return void(UU && this.setEmitting(UU, !1))
        }
        const kU = null !== (qU = this.flames.get(yU)) && void 0 !== qU ? qU : this.create(UU, yU, DU),
          MU = null !== (RU = UU.getDrawnHeading(yU)) && void 0 !== RU ? RU : 0,
          ZU = this.at;
        ZU[0] = DU[0] - .35 * Math.sin(MU), ZU[1] = DU[1] + 1.05, ZU[2] = DU[2] - .35 * Math.cos(MU), kU.particles.moveTo(ZU), this.setEmitting(kU, !0)
      }
      setEmitting(UU, oU) {
        UU.emitting !== oU && (UU.emitting = oU, oU || (UU.offAt = performance.now()), UU.particles.setEmitRate(oU ? 60 : 0))
      }
      create(UU, oU, yU) {
        const qU = {
          particles: UU.createParticles(mw, {
            pos: yU,
            half: pw
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(oU, qU), qU
      }
    }

    function ww(UU) {
      return "Reactor Frame" === Ey("reactor", UU)
    }

    function Kw(UU) {
      return Qy("reactor", UU) && !ww(UU) && (UU.startsWith("Reactor Glass") || UU.startsWith("Reactor Port"))
    }
    const Fw = "baf2Goal";
    class ew {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [FR.m.subscribe("setDirectionArrow", (UU => {
          let {
            id: oU,
            position: yU
          } = UU;
          oU === Fw && (this.goal = yU, this.checkedAt = -1 / 0)
        })), FR.m.subscribe("clearDirectionArrow", (UU => {
          let {
            id: oU
          } = UU;
          null !== oU && oU !== Fw || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const UU of this.subs) FR.m.unsubscribe(UU)
      }
      sideOf(UU, oU, yU, qU) {
        const RU = this.goal;
        if (!RU) return 0;
        yU - this.checkedAt > 1e3 && (this.checkedAt = yU, this.open = function(UU, oU) {
          const [yU, qU, RU] = UU.map(Math.floor);
          if (!Kw(oU(yU, qU, RU))) return null;
          for (const [DU, VU] of [
              [1, 0],
              [0, 1]
            ]) {
            const UU = oU(yU + DU, qU, RU + VU),
              kU = oU(yU - DU, qU, RU - VU);
            if (ww(kU) && Kw(UU)) return [DU, 0, VU];
            if (ww(UU) && Kw(kU)) return [0 - DU, 0, 0 - VU]
          }
          return null
        }(RU, ((oU, yU, qU) => UU.blockIdToBlockName(UU.getBlockId(oU, yU, qU)))));
        const DU = this.open;
        if (!DU) return 0;
        const VU = qU(RU);
        if (Math.abs(VU.x - oU.x) > .05 || Math.abs(VU.y - oU.y) > .05) return 0;
        const kU = qU([RU[0] + DU[0], RU[1], RU[2] + DU[2]]).x - VU.x;
        return Math.abs(kU) < .3 ? 0 : kU > 0 ? 1 : -1
      }
    }
    class lw {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new ew, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Np = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.mF = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((UU => {
          for (const oU of UU) oU.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(oU.target, oU.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Np || this.clear()
        }, window.addEventListener("resize", this.mF)
      }
      onAfterRender(UU, oU) {
        var yU;
        this.api = UU, this.project = null !== (yU = null === oU || void 0 === oU ? void 0 : oU.projectWorldPosToScreenPos) && void 0 !== yU ? yU : null, this.queued || this.Np || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Np = !0;
        for (const UU of this.moved.keys()) UU.style.transform = "";
        this.moved.clear();
        for (const UU of this.sideLabels.keys()) UU.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.mF)
      }
      clear() {
        for (const DU of this.moved.keys()) DU.isConnected || this.moved.delete(DU);
        for (const DU of this.sideLabels.keys()) DU.isConnected || this.sideLabels.delete(DU);
        if (0 === this.arrows.length) return;
        const UU = performance.now(),
          oU = UU - this.refreshedAt > 1e3;
        oU && (this.refreshedAt = UU, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const yU = this.trackerBox(),
          qU = this.barsBox(),
          RU = this.toastBox(oU);
        (yU || qU || RU) && oU && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let DU = 0; DU < this.arrows.length; DU++) {
          const oU = this.arrows[DU];
          this.labelOffsets.set(oU, this.runLabelAside(oU, UU));
          const VU = (yU ? this.shiftLeftOf(oU, yU) : 0) || this.shiftOnScreen(oU),
            kU = Math.min(qU ? this.liftAbove(oU, qU, VU) : 0, RU ? this.liftAbove(oU, RU, VU) : 0),
            MU = this.moved.get(oU);
          if (0 !== VU || 0 !== kU) {
            const UU = 0 === kU ? `translateX(${VU}px)` : `translate(${VU}px, ${kU}px)`;
            MU !== UU && (oU.style.transform = UU, this.moved.set(oU, UU))
          } else void 0 !== MU && (oU.style.transform = "", this.moved.delete(oU))
        }
      }
      trackerBox() {
        var UU, oU;
        const yU = null !== (UU = this.tracker) && void 0 !== UU && UU.isConnected ? this.tracker : null !== (oU = this.trackers[0]) && void 0 !== oU ? oU : null;
        if (yU !== this.tracker && this.watch(yU), this.boxStale && yU) {
          var qU, RU, DU;
          this.boxStale = !1;
          const UU = yU.closest(".NoRoom") ? null : yU.getBoundingClientRect(),
            oU = UU && UU.width > 0 ? null === (qU = this.hud) || void 0 === qU ? void 0 : qU.getBoundingClientRect() : void 0,
            VU = UU && oU ? Math.max(UU.top, oU.top) : null !== (RU = null === UU || void 0 === UU ? void 0 : UU.top) && void 0 !== RU ? RU : 0,
            kU = UU && oU ? Math.min(UU.bottom, oU.bottom) : null !== (DU = null === UU || void 0 === UU ? void 0 : UU.bottom) && void 0 !== DU ? DU : 0;
          this.box = UU && UU.width > 0 && kU > VU ? {
            left: UU.left,
            top: VU,
            right: UU.right,
            bottom: kU
          } : null
        }
        return yU ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var UU;
          this.barsStale = !1;
          const oU = null === (UU = this.statBars[0]) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
          this.bars = oU && oU.width > 0 && oU.height > 0 ? {
            left: oU.left,
            top: oU.top,
            right: oU.right,
            bottom: oU.bottom
          } : null
        }
        return this.bars
      }
      toastBox(UU) {
        var oU;
        const yU = null !== (oU = this.toasts[0]) && void 0 !== oU ? oU : null;
        if (yU !== this.toastEl || UU && yU) {
          this.toastEl = yU;
          const UU = null === yU || void 0 === yU ? void 0 : yU.getBoundingClientRect();
          this.toast = UU && UU.width > 0 && UU.height > 0 ? {
            left: UU.left,
            top: UU.top,
            right: UU.right,
            bottom: UU.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(UU, oU, yU) {
        var qU;
        const RU = this.anchorOf(UU);
        if (!RU) return 0;
        const DU = RU.x + yU + (null !== (qU = this.labelOffsets.get(UU)) && void 0 !== qU ? qU : 0),
          {
            halfWidth: VU,
            labelled: kU
          } = this.extentOf(UU),
          MU = RU.y + this.em * (kU ? 6.2 : 3);
        return MU < oU.top - 6 || DU + VU < oU.left - 6 || DU - VU > oU.right + 6 ? 0 : oU.top - 6 - MU
      }
      watch(UU) {
        var oU, yU;
        this.tracker && this.sizes.unobserve(this.tracker), null === (oU = this.hud) || void 0 === oU || oU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = UU, this.hud = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.closest(".Baf2QuestHud")) && void 0 !== yU ? yU : null, this.box = null, this.boxStale = !0, UU && this.sizes.observe(UU), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(UU, oU) {
        var yU;
        const qU = this.anchorOf(UU);
        if (!qU) return 0;
        const {
          y: RU
        } = qU, DU = qU.x + (null !== (yU = this.labelOffsets.get(UU)) && void 0 !== yU ? yU : 0), VU = this.em, {
          halfWidth: kU,
          labelled: MU
        } = this.extentOf(UU), ZU = RU - VU, nU = DU + kU;
        return RU + VU * (MU ? 6.2 : 3) < oU.top || ZU > oU.bottom || nU < oU.left - 6 || DU - kU > oU.right ? 0 : Math.max(oU.left - 6 - nU, 6 - (DU - kU))
      }
      shiftOnScreen(UU) {
        var oU;
        const yU = this.anchorOf(UU);
        if (!yU) return 0;
        const {
          halfWidth: qU
        } = this.extentOf(UU), RU = yU.x + (null !== (oU = this.labelOffsets.get(UU)) && void 0 !== oU ? oU : 0), DU = RU + qU - (this.innerWidth - 6);
        return DU > 0 ? -DU : Math.max(0, 6 - (RU - qU))
      }
      runLabelAside(UU, oU) {
        var yU;
        let qU = null;
        for (let VU = 0; VU < UU.children.length; VU++) UU.children[VU].classList.contains("DirectionArrowLabel") && (qU = UU.children[VU]);
        if (!qU) return 0;
        const RU = UU.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(UU) : null,
          DU = (RU && this.api ? this.side.sideOf(this.api, {
            x: RU.x / this.innerWidth * 100,
            y: RU.y / this.innerHeight * 100
          }, oU, this.project) : 0) * this.halfWidthOf(qU);
        return DU !== (null !== (yU = this.sideLabels.get(qU)) && void 0 !== yU ? yU : 0) && (qU.style.transform = 0 === DU ? "" : `translateX(-50%) translateX(${DU}px)`, 0 === DU ? this.sideLabels.delete(qU) : this.sideLabels.set(qU, DU)), DU
      }
      extentOf(UU) {
        let oU = this.em,
          yU = !1;
        for (let qU = 0; qU < UU.children.length; qU++) {
          const RU = UU.children[qU],
            DU = RU.classList.contains("DirectionArrowLabel");
          yU ||= DU, (DU || RU.classList.contains("DirectionArrowDistance")) && (oU = Math.max(oU, this.halfWidthOf(RU)))
        }
        return {
          halfWidth: oU,
          labelled: yU
        }
      }
      halfWidthOf(UU) {
        let oU = this.halfWidths.get(UU);
        return void 0 === oU && (oU = UU.offsetWidth / 2, this.halfWidths.set(UU, oU), this.sizes.observe(UU), this.labels.add(UU)), oU
      }
      forgetGoneLabels() {
        for (const UU of this.labels) UU.isConnected || (this.sizes.unobserve(UU), this.halfWidths.delete(UU), this.labels.delete(UU))
      }
      anchorOf(UU) {
        const oU = UU.style.translate,
          yU = this.anchors.get(UU);
        if (yU && yU.translate === oU && yU.innerWidth === this.innerWidth && yU.innerHeight === this.innerHeight) return yU;
        const qU = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(oU);
        if (!qU) return null;
        const RU = {
          translate: oU,
          x: parseFloat(qU[1]) / 100 * this.innerWidth,
          y: parseFloat(qU[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(UU, RU), RU
      }
    }
    const sw = "Baf2ArrowText";

    function rw(UU, oU) {
      const yU = UU.rows.find((UU => UU.current));
      return QU(UU.tutorial) && null !== yU && void 0 !== yU && yU.item && AR(yU) && OU(yU.item).includes(oU) ? yU.item : null
    }
    const aw = new class {
      constructor(UU) {
        this.select = UU, this.picks = new Map
      }
      open(UU, oU, yU) {
        const qU = rw(oU, UU);
        null !== qU && this.OP(UU, qU, yU)
      }
      follow(UU, oU) {
        if (kU())
          for (const [yU, {
              item: qU,
              had: RU
            }] of this.picks) {
            const DU = rw(UU, yU);
            DU !== qU && (null !== DU && oU(qU) > RU ? this.OP(yU, DU, oU) : this.picks.delete(yU))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      OP(UU, oU, yU) {
        this.picks.set(UU, {
          item: oU,
          had: yU(oU)
        }), this.select(UU, oU)
      }
    }(eR.r);

    function Ow(UU) {
      return oU => {
        let yU = 0;
        for (const qU of UU.getInventoryItems())(null === qU || void 0 === qU ? void 0 : qU.name) === oU && (yU += null === qU.amount ? 1 : Math.max(qU.amount, 0));
        return yU
      }
    }

    function Jw(UU, oU, yU, qU) {
      UU.getClientOption(oU, "canCraft") && "inventory" !== VR.e.get("openInGameMenuName") && (aw.open(yU, qU.get(), Ow(UU)), FR.m.MT("toggleMenu", `inventory|${yU}`))
    }
    let Gw = null,
      Yw = !1;

    function Qw(UU) {
      const oU = (0, VD.b)();
      UU === Gw && oU === Yw || (Gw = UU, Yw = oU, (0, eR.v)(function(UU, oU) {
        const yU = new Map;
        for (let qU = UU + 1; qU <= RU.length; qU++) {
          const RU = JD(qU, UU, oU);
          if (RU)
            for (const oU of wU(qU).unlocks) yU.set(oU, {
              ...RU,
              stepsAway: qU - UU
            })
        }
        return yU
      }(UU, oU)))
    }

    function Aw() {
      return (0, eR.z)(OD(Object.keys(aU), eD)), () => {
        (0, eR.z)([])
      }
    }

    function Hw(UU, oU, yU) {
      var qU, RU;
      const DU = UU.getTargetedBlock();
      if (!DU || ! function(UU, oU, yU) {
          if ("Chest" !== oU) return !1;
          const qU = UU.split("|")[0];
          if (!oy(qU) || 0 === ao[qU].outputSlots.length) return !1;
          const RU = cm(UU);
          return yU[0] === RU[0] && yU[1] === RU[1] && yU[2] === RU[2]
        }(yU, null === (qU = UU.PDU(oU)) || void 0 === qU ? void 0 : qU.name, DU.normal)) return !1;
      const [VU, kU, MU] = DU.OC, ZU = UU.getBlockId(VU, kU, MU);
      return 0 === ZU || !0 === (null === (RU = GU.i[ZU]) || void 0 === RU ? void 0 : RU.canBePlacedOver)
    }
    var bw = yU(39243);
    const xw = new Set(ky.c);
    class Nw {
      constructor(UU) {
        this.toasts = UU, this.lastAt = -1 / 0
      }
      onAltAction(UU, oU, yU) {
        const qU = UU.getTargetedBlock();
        if (!qU || function(UU) {
            const oU = UU.split("|")[0];
            return oy(oU) || null !== mq(oU) || sU(oU) || ky.c.includes(oU)
          }(yU) && !xw.has(yU.split("|")[0])) return;
        const RU = UU.PDU(oU);
        if (!RU || !xw.has(RU.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const DU = RU.typeObj.id,
          [VU, kU, MU] = qU.OC,
          ZU = UU.getBlockId(VU, kU, MU),
          nU = GU.i[ZU];
        (0 === ZU || null !== nU && void 0 !== nU && nU.bP || null !== nU && void 0 !== nU && nU.canBePlacedOver) && UU.isSolidToPlayerBlockId(DU) && UU.canModifyBlockAt(VU, kU, MU) && UU.bRU(VU, kU, MU, DU) && !UU.bRU(VU, kU, MU, DU, oU) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, BU.te)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, BU.O.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class zw {
      constructor(UU) {
        this.show = UU, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(UU, oU, yU) {
        var qU;
        if (!oU) return this.started = null, void this.gatedThisHold.clear();
        if (!UU) return void(this.started = null);
        const RU = `${UU.x},${UU.y},${UU.z},${UU.AZ}`;
        if (RU === this.started) return;
        this.started = RU;
        const DU = Jq(UU.y) ? HC(UU.block, UU.AZ, UU.level) : null;
        if (null === DU || this.gatedThisHold.has(RU)) return;
        this.gatedThisHold.add(RU);
        const VU = UU.block.split("|")[0];
        yU - (null !== (qU = this.hintedAt.get(VU)) && void 0 !== qU ? qU : -1 / 0) < 5e3 || (this.hintedAt.set(VU, yU), this.show({
          baf2ToastText: bC(DU, UU.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var vw = yU(38);

    function tw(UU, oU) {
      const yU = [...UU.baf2CoreBankPaused];
      for (const [RU] of UU.baf2CoreBanked) yU.push(RU);
      for (const VU of RU) {
        for (const {
            item: UU
          }
          of VU.cost) yU.push(UU);
        for (const UU of VU.newDeposits) yU.push(UU.block);
        for (const UU of VU.unlocks) yU.push(UU, JU(UU));
        VU.reward && yU.push(VU.reward);
        for (const {
            item: UU
          }
          of null !== (qU = null === (DU = VU.charge) || void 0 === DU ? void 0 : DU.items) && void 0 !== qU ? qU : []) {
          var qU, DU;
          yU.push(UU)
        }
      }
      return {
        message: UU,
        itemNames: oU([...new Set(yU)])
      }
    }
    const gw = "baf2MultiblockGuide";
    const Lw = new Map;
    const Iw = function(UU, oU, yU, RU) {
      let {
        localPlayerId: DU
      } = RU;
      const VU = new uV,
        kU = new xh,
        ZU = new Ih,
        nU = new gh(ZU),
        TU = (UU, oU) => {
          oU ? nU.observe(UU) : nU.unobserve(UU)
        },
        hU = new th,
        PU = new jh(TU),
        pU = UU => PU.covers(UU),
        mU = new ZP;
      let CU;
      const wU = new pV(((UU, oU) => {
          CU.sendMessageToServer(UU, oU)
        })),
        KU = () => {
          wU.send("baf2QuestBookRequest", null)
        },
        eU = UU => {
          wU.send(AU, UU)
        },
        lU = UU => function(UU, oU, yU) {
          const qU = {};
          for (const RU of yU) {
            let yU = Lw.get(RU);
            void 0 === yU && (yU = UU.getItemStat(oU, RU, "displayName"), Lw.set(RU, yU)), qU[RU] = yU
          }
          return qU
        }(CU, DU, UU),
        rU = new OR(KU),
        aU = new eP((() => VR.e.get("loadingOverlayVisible"))),
        OU = new Un(wU, rU, aU),
        JU = new OP,
        YU = new Nw(aU),
        QU = new zw((UU => {
          aU.show(UU, UU.baf2ToastMs)
        })),
        bU = new NP(TU),
        xU = new VC(bU),
        NU = new VV,
        zU = new YC,
        vU = new AV,
        tU = new BP({
          read: () => !1 !== vw.k.getItem(gw),
          write: UU => {
            vw.k.setItem(gw, UU)
          }
        }),
        gU = new Pp(tU),
        LU = new Cp(tU),
        IU = new vp(tU, (UU => function(UU, oU) {
          const yU = Qk(oU.w, oU.h, oU.d),
            qU = new Uint8Array(yU);
          for (let RU = 0; RU < yU; RU++) {
            const yU = Mp(UU, jy(oU, Xy(oU, RU)));
            qU[RU] = null === yU ? 0 : Ok(yU)
          }
          return qU
        }(CU, UU)), eU),
        SU = new tp(tU, eU),
        dU = new Np,
        uU = (UU, oU) => {
          let [yU, qU, RU] = UU;
          dU.answered(oU) || aU.show({
            baf2ToastText: [(0, BU.te)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: yU,
                h: qU,
                d: RU
              }
            }, BU.O.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      IU.onSizeNotTaken(uU), SU.onSizeNotTaken(uU);
      const XU = new Bp,
        EU = new sm(tU),
        iU = new am,
        fU = new zm(iU),
        Uo = new Em,
        yo = new kC,
        qo = new wC(yo),
        Ro = new GC(yo),
        ko = yo.lookSource(),
        Mo = new jC({
          handles: UU => ko.handles(UU) || UU === jU,
          line: (UU, oU) => UU === jU ? function(UU, oU, yU) {
            var qU;
            const RU = cU(null === (qU = oU.at(yU)) || void 0 === qU ? void 0 : qU.item);
            return null === RU ? {
              key: `${LC}lookFarmEmpty`
            } : {
              key: UU.blockIdToBlockName(UU.getBlockId(yU[0], yU[1], yU[2])).endsWith("|Running") ? `${LC}lookFarmRunning` : `${LC}lookFarmWaiting`,
              keys: {
                mob: WU(RU)
              }
            }
          }(CU, bU, oU) : ko.line(UU, oU),
          version: () => ko.version() + bU.version()
        }, (UU => Kp(tU.all(), UU, (UU => Mp(CU, UU)))), (() => rU.get().tier)),
        Zo = new km,
        no = new yw,
        ho = new Mw,
        Po = Mw.blade(),
        po = new Cw,
        mo = new YP,
        Co = new lw,
        Ko = new hw,
        Fo = new Tw;
      let eo = -1 / 0,
        so = -1 / 0,
        ro = -1 / 0;
      const Oo = () => {
          wU.send(oo, {
            baf2IslandsAction: "close"
          }), ro = Date.now()
        },
        Jo = [];

      function Go(UU) {
        var oU, yU, qU, RU, DU, VU, MU;
        "core" === (null === (oU = kU.get()) || void 0 === oU ? void 0 : oU.kind) && "core" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && wU.send(FU, {
          baf2CoreAction: "close"
        }), "power" === (null === (yU = kU.get()) || void 0 === yU ? void 0 : yU.kind) && "power" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && wU.send("baf2PowerClose", null), "water" === (null === (qU = kU.get()) || void 0 === qU ? void 0 : qU.kind) && "water" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && wU.send(Do.C, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (RU = kU.get()) || void 0 === RU ? void 0 : RU.kind) && "terminal" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && wU.send(Vo, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (DU = kU.get()) || void 0 === DU ? void 0 : DU.kind) && "islands" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && Oo();
        const ZU = yo.getStatus();
        "collider" === (null === (VU = kU.get()) || void 0 === VU ? void 0 : VU.kind) && "collider" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && ZU && wU.send(To, {
          baf2ColAt: ZU.baf2ColAt,
          baf2ColAction: "close"
        });
        const nU = UU => "reactor" === UU || "battery" === UU;
        if (nU(null === (MU = kU.get()) || void 0 === MU ? void 0 : MU.kind) && !nU(null === UU || void 0 === UU ? void 0 : UU.kind)) {
          var TU, hU, PU;
          const UU = "reactor" === (null === (TU = kU.get()) || void 0 === TU ? void 0 : TU.kind) ? null === (hU = IU.get()) || void 0 === hU ? void 0 : hU.status.baf2RxAt : null === (PU = SU.get()) || void 0 === PU ? void 0 : PU.status.baf2BatAt;
          UU && eU(HU(UU, "close"))
        }
        "quests" === (null === UU || void 0 === UU ? void 0 : UU.kind) && KU(), kU.set(UU), null === UU && JU.release()
      }

      function Yo() {
        (0, DR.n)(), Go(null)
      }
      let Qo = new Set,
        Ao = !1;
      const Ho = {
        onCreate: UU => {
          CU = UU, CU.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const oU of wo) {
            const UU = ao[oU].inputSlots ? Zk(VU) : Vk(oU, VU, NU, wU);
            Jo.push((0, qR.h)(oU, UU))
          }
          Jo.push((0, DR.T)((0, qU.createElement)(qU.Fragment, null, (0, qU.createElement)(uh, {
            controller: PU
          }), (0, qU.createElement)(tP, {
            store: bU
          }), (0, qU.createElement)(dC, {
            store: Mo
          }), (0, qU.createElement)(KP, {
            store: rU
          }), (0, qU.createElement)(rP, {
            store: aU
          }), (0, qU.createElement)(JP, {
            store: JU
          }), (0, qU.createElement)(AP, {
            store: mo
          }), (0, qU.createElement)(Ip, {
            store: XU
          }), (0, qU.createElement)(Om, {
            store: iU
          })), {
            content: (0, qU.createElement)(Nh, {
              requests: wU,
              store: kU,
              power: NU,
              water: vU,
              reactor: IU,
              battery: SU,
              collider: yo,
              terminal: zU,
              quests: rU,
              tutorial: OU,
              close: DR.r,
              leave: () => {
                JU.dropHeld(), (0, DR.n)()
              },
              askIslands: () => {
                ro = -1 / 0, eo = Date.now(), wU.send(oo, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, DR.n)(), VR.e.set({
                  openEverythingMenuName: qy.p.SOCIAL
                })
              },
              showCore: UU => {
                Go({
                  kind: "core",
                  core: UU
                }), wU.send(FU, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Go(null)
            }
          })), Jo.push((0, RR.y)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Go({
                kind: "quests"
              }), (0, DR.E)()
            }
          })), Jo.push(function(UU, oU) {
            let yU = null,
              qU = () => {};
            const RU = oU => {
              var RU;
              let {
                tutorial: DU,
                tutorialKnown: VU
              } = oU;
              (null === (RU = yU) || void 0 === RU ? void 0 : RU.tutorial) === DU && yU.tutorialKnown === VU || (yU = {
                tutorial: DU,
                tutorialKnown: VU
              }, qU = (0, RR.y)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: iZ[DU],
                icon: {
                  kind: "icon",
                  name: cZ[DU]
                },
                iconOnly: !0,
                disabled: !VU,
                className: "Baf2TutorialButton",
                onClick: () => {
                  UU.next()
                }
              }))
            };
            RU(oU.get());
            const DU = FR.m.subscribe(sR, RU);
            return () => {
              FR.m.unsubscribe(DU), qU()
            }
          }(OU, rU)), Ao = !1, Jo.push((0, VD.f)((() => {
            null !== Gw && Qw(Gw)
          }))), Jo.push(Aw()), Jo.push(function() {
            const UU = FR.m.subscribe(sR, gR),
              oU = () => {
                if (tR) {
                  const UU = tR;
                  tR = null, (0, eR.x)(UU)
                }
              },
              yU = FR.m.subscribe("toggleMenu", (UU => {
                "inventory" === (null === UU || void 0 === UU ? void 0 : UU.split("|")[0]) && oU()
              })),
              qU = FR.m.subscribe("appManagerUpdated|openInGameMenuName", (UU => {
                "inventory" === UU && oU()
              }));
            return () => {
              FR.m.unsubscribe(UU), FR.m.unsubscribe(yU), FR.m.unsubscribe(qU)
            }
          }()), Jo.push(function(UU) {
            const oU = Ow(UU),
              yU = FR.m.subscribe(sR, (UU => {
                aw.follow(UU, oU)
              }));
            return () => {
              FR.m.unsubscribe(yU), aw.clear()
            }
          }(CU)), Jo.push(function() {
            const UU = document.documentElement,
              oU = (0, TP.b)(".InvenBodyRight", [], (() => {
                const oU = document.querySelector(".InvenBodyRight");
                oU && UU.style.setProperty("--baf2-backpack-width", `${oU.offsetWidth}px`)
              }));
            return () => {
              oU(), UU.style.removeProperty("--baf2-backpack-width")
            }
          }()), Jo.push(function() {
            const UU = document.documentElement;
            return UU.classList.add(sw), () => {
              UU.classList.remove(sw)
            }
          }()), Jo.push((() => {
            nU.dispose(), ZU.dispose()
          })), mU.start(CU), Jo.push((() => {
            mU.dispose(), po.dispose(), xU.dispose()
          }))
        },
        onClose: () => {
          (0, eR.x)([]), tR = null, vR = new Set, Gw = null, (0, eR.v)(new Map), Lw.clear();
          for (const UU of Jo) UU();
          rU.dispose(), Mo.dispose(), aU.dispose(), JU.dispose(), Zo.dispose(), no.dispose(CU), gU.dispose(CU), LU.dispose(CU), EU.dispose(CU), fU.dispose(CU), iU.dispose(), Uo.dispose(), tU.dispose(), IU.dispose(), SU.dispose(), XU.dispose(), ho.dispose(), Po.dispose(), mo.dispose(), qo.dispose(CU), Ro.dispose(CU), yo.dispose(), Co.dispose()
        },
        onAfterRender: (UU, oU) => {
          var yU, qU, RU;
          try {
            mU.onAfterRender(oU)
          } catch (ZU) {
            console.error("Error drawing BAF2 belt items", ZU)
          }
          try {
            po.onAfterRender(CU, DU)
          } catch (ZU) {
            console.error("Error drawing BAF2 jet flames", ZU)
          }
          Ao || (Ao = !0, wU.send("baf2ClientReady", null));
          const VU = CU.getPositionView(DU);
          PU.onAfterRender(oU, VU, hU), bU.onAfterRender(oU, VU, hU, pU), nU.run(hU), Zo.onAfterRender(CU, VU), no.onAfterRender(CU, VU), xU.onAfterRender(CU, VU), gU.onAfterRender(CU, VU), LU.onAfterRender(CU, DU, VU), EU.onAfterRender(CU, DU, VU), fU.onAfterRender(CU, DU), Uo.onAfterRender(CU, VU), rU.onPlayerY(VU[1]), qo.onAfterRender(CU), Ro.onAfterRender(CU, DU, VU);
          const MU = CU.getTargetedBlock();
          Mo.onAfterRender(CU, DU, null !== (yU = null === MU || void 0 === MU ? void 0 : MU.EoU) && void 0 !== yU ? yU : 0, null !== (qU = null === MU || void 0 === MU ? void 0 : MU.position) && void 0 !== qU ? qU : null), Co.onAfterRender(CU, oU), QU.onMining(function(UU, oU) {
            var yU, qU;
            const RU = UU.getMiningBlock();
            if (!RU) return null;
            const DU = (0, GU.g)(UU.getBlockId(RU[0], RU[1], RU[2])),
              VU = null !== (yU = null === (qU = UU.PDU(oU)) || void 0 === qU ? void 0 : qU.name) && void 0 !== yU ? yU : null,
              kU = UU.getItemStat(oU, DU.split("|")[0], "harvestLevel");
            return {
              block: DU,
              x: RU[0],
              y: RU[1],
              z: RU[2],
              AZ: VU,
              level: kU
            }
          }(CU, DU), CU.isMining(), performance.now()), "dropMap" === (null === (RU = kU.get()) || void 0 === RU ? void 0 : RU.kind) && Jq(VU[1]) && Yo()
        },
        onPlayerChangeBlock: (UU, oU, yU, qU, RU, VU) => {
          UU === DU && function(UU, oU, yU, qU, RU, DU, VU) {
            const kU = nw(DU, VU, UU.isPlayerCrouching(oU));
            if (null === kU) return;
            if (UU.ow(yU, qU, RU, kU), !UU.getClientOption(oU, "canPickUpItems")) return;
            const MU = io[kU.split("|")[0]];
            var ZU, nU, TU;
            void 0 !== MU && (ZU = UU.getInventoryItems(), nU = MU, TU = jP.f.maxItemStackSize, UU.getInventoryFreeSlotCount(oU) > 0 || ZU.some((UU => null !== UU && UU.name === nU && null !== UU.amount && UU.amount < TU))) && UU.playSound(oU, (0, bw.e)("pickUp"), .5, 1)
          }(CU, UU, oU, yU, qU, RU, VU)
        },
        onPlayerAltAction: (UU, oU, yU, qU, RU) => {
          var VU, kU;
          if (!CU.getClientOption(DU, "canPickUpItems")) return;
          const MU = null !== (VU = null === (kU = CU.PDU(DU)) || void 0 === kU ? void 0 : kU.name) && void 0 !== VU ? VU : null,
            ZU = function(UU, oU) {
              const yU = UU.split("|")[0];
              return sU(yU) && oU !== Xq && "Sky Pack" !== oU ? yU : null
            }(RU, MU);
          if (null !== ZU) return void(Ko.tap(ZU, performance.now()) && Jw(CU, DU, ZU, rU));
          if (!Aq(MU)) return;
          const nU = Fo.isNewPress(performance.now()),
            TU = function(UU, oU, yU) {
              return !Aq(oU) || yU ? null : Lq(UU)
            }(RU, MU, CU.isPlayerCrouching(DU));
          null !== TU && nU && CU.ow(oU, yU, qU, TU)
        },
        onPlayerAttemptAltAction: (UU, oU, yU, qU, RU) => {
          if (function(UU, oU, yU, qU, RU) {
              "Workbench" === qU.split("|")[0] && UU.getClientOption(yU, "canCraft") && (aw.open("Workbench", RU.get(), Ow(UU)), oU.send("baf2WorkbenchOpened", null))
            }(CU, wU, DU, RU, rU), Hw(CU, DU, RU)) return "preventAction";
          YU.onAltAction(CU, DU, RU)
        },
        onReceivedMessageFromServer: (UU, oU) => {
          if ("baf2MachineStatus" === UU) {
            var yU, qU, RU, ZU, nU, TU, hU, pU, KU, FU, eU, sU, OU, GU, YU, QU;
            const UU = oU,
              DU = UU.baf2MachineTaught;
            VU.set(UU.baf2MachinePos, {
              status: UU.baf2MachineStatus,
              power: null !== (yU = UU.baf2MachinePower) && void 0 !== yU ? yU : null,
              opLeftMs: null !== (qU = UU.baf2MachineOpLeftMs) && void 0 !== qU ? qU : null,
              dug: UU.baf2MachineYield ? {
                item: UU.baf2MachineYield,
                name: lU([UU.baf2MachineYield])[UU.baf2MachineYield]
              } : null,
              powerCap: null !== (RU = UU.baf2MachinePowerCap) && void 0 !== RU ? RU : null,
              powerRates: null !== (ZU = UU.baf2MachinePowerRates) && void 0 !== ZU ? ZU : null,
              coupled: !0 === UU.baf2MachineCoupled,
              couplerLevel: null !== (nU = UU.baf2MachineCoupler) && void 0 !== nU ? nU : 1,
              taught: DU,
              taughtName: DU ? lU([DU])[DU] : null,
              tier: null !== (TU = UU.baf2MachineTier) && void 0 !== TU ? TU : null,
              input: null !== (hU = UU.baf2MachineInput) && void 0 !== hU ? hU : null,
              inertCoupler: null !== (pU = UU.baf2MachineInertCoupler) && void 0 !== pU ? pU : null,
              inputShort: null !== (KU = UU.baf2MachineInputShort) && void 0 !== KU ? KU : null,
              field: null !== (FU = UU.baf2MachineField) && void 0 !== FU ? FU : null,
              noSeeds: !0 === UU.baf2MachineNoSeeds,
              fuelFed: !0 === UU.baf2MachineFuelFed,
              fuelFeeds: !0 === UU.baf2MachineFuelFeeds,
              coreFull: !0 === UU.baf2MachineCoreFull,
              waterUnpowered: !0 === UU.baf2MachineWaterUnpowered,
              powerShort: !0 === UU.baf2MachinePowerShort,
              powerWait: !0 === UU.baf2MachinePowerWait,
              reactorPowered: !0 === UU.baf2MachineReactorPowered,
              fuelLeftMs: null !== (eU = UU.baf2MachineFuelLeftMs) && void 0 !== eU ? eU : null,
              burning: null !== (sU = UU.baf2MachineBurning) && void 0 !== sU ? sU : null,
              fuelKeep: null !== (OU = UU.baf2MachineFuelKeep) && void 0 !== OU ? OU : null,
              water: null !== (GU = UU.baf2MachineWater) && void 0 !== GU ? GU : null,
              farm: null !== (YU = UU.baf2MachineFarm) && void 0 !== YU ? YU : null,
              cryo: null !== (QU = UU.baf2MachineCryo) && void 0 !== QU ? QU : null
            })
          } else if ("baf2StationOpen" === UU) {
            const UU = oU.baf2Station;
            Ko.consumeServerOpen(UU, performance.now()) || Jw(CU, DU, UU, rU)
          } else if ("baf2Power" === UU) {
            const UU = oU;
            NU.set(UU), UU.baf2PowerOpen && (Go({
              kind: "power"
            }), (0, DR.E)())
          } else if (UU === Do.z) {
            const UU = oU;
            vU.set(UU), UU.baf2WaterOpen && (Go({
              kind: "water"
            }), (0, DR.E)())
          } else if ("baf2RxPlans" === UU) {
            var AU, HU, xU;
            const UU = oU;
            tU.iC(UU);
            const yU = new Set(UU.baf2RxPlanList.map((UU => {
              let [oU, yU, qU] = UU;
              return `${oU},${yU},${qU}`
            })));
            XU.retain(yU);
            const qU = null === (AU = kU.get()) || void 0 === AU ? void 0 : AU.kind,
              RU = "reactor" === qU ? null === (HU = IU.get()) || void 0 === HU ? void 0 : HU.status.baf2RxAt : "battery" === qU ? null === (xU = SU.get()) || void 0 === xU ? void 0 : xU.status.baf2BatAt : void 0;
            RU && Qo.has(RU.join(",")) && !yU.has(RU.join(",")) && Yo(), Qo = yU
          } else if ("baf2RxStatus" === UU) {
            const UU = oU;
            IU.set(UU), UU.baf2RxOpen && (Go({
              kind: "reactor"
            }), (0, DR.E)())
          } else if ("baf2BatStatus" === UU) {
            const UU = oU;
            SU.set(UU), UU.baf2BatOpen && (Go({
              kind: "battery"
            }), (0, DR.E)())
          } else if ("baf2RxAlarm" === UU) XU.iC(oU);
          else if ("baf2Bomb" === UU) iU.iC(oU, CU.getPositionView(DU));
          else if ("baf2Fallout" === UU) Uo.iC(oU);
          else if ("baf2ColBeams" === UU) yo.onBeams(oU);
          else if ("baf2ColStatus" === UU) {
            const UU = oU;
            var gU, LU;
            if (yo.onStatus(UU), UU.baf2ColOpen) yo.onOpen(null !== (gU = null === (LU = CU.PDU(DU)) || void 0 === LU ? void 0 : LU.name) && void 0 !== gU ? gU : null), Go({
              kind: "collider"
            }), (0, DR.E)()
          } else if ("baf2Terminal" === UU) {
            const UU = oU;
            var BU;
            if (zU.apply(UU)) UU.baf2TermReset && (Go({
              kind: "terminal"
            }), (0, DR.E)());
            else "terminal" === (null === (BU = kU.get()) || void 0 === BU ? void 0 : BU.kind) && (kU.set(null), (0, DR.n)())
          } else if ("baf2Core" === UU) {
            var jU;
            const UU = oU;
            if (MU(!0 === UU.baf2CoreNuclear), function(UU, oU) {
                return "core" === (null === UU || void 0 === UU ? void 0 : UU.kind) && oU.baf2CoreTier > UU.core.message.baf2CoreTier
              }(kU.get(), UU)) return void(0, DR.n)();
            if (UU.baf2CoreRefresh && "core" !== (null === (jU = kU.get()) || void 0 === jU ? void 0 : jU.kind)) return;
            Go({
              kind: "core",
              core: tw(UU, lU)
            }), UU.baf2CoreRefresh || (0, DR.E)()
          } else if ("baf2WrenchUndo" === UU) {
            const {
              baf2WrenchPos: UU,
              baf2WrenchBlock: yU
            } = oU;
            CU.ow(UU[0], UU[1], UU[2], yU)
          } else if ("baf2Toast" === UU) {
            const UU = oU;
            dU.heard(performance.now(), UU.baf2ToastMs), aU.show(UU)
          } else if ("baf2Area" === UU) JU.arrive(oU, null !== kU.get());
          else if ("baf2Quest" === UU) {
            const UU = oU;
            MU(!0 === UU.baf2QuestNuclear), rU.set(UU, function(UU, oU) {
              var yU, qU, RU, DU, VU;
              const kU = [];
              for (const [, , nU, , , , , , TU, hU] of UU.baf2QuestSteps) null !== nU && kU.push(nU), kU.push(...null !== TU && void 0 !== TU ? TU : [], ...null !== hU && void 0 !== hU ? hU : []);
              UU.baf2QuestReward && kU.push(UU.baf2QuestReward);
              const MU = null === (yU = UU.baf2QuestSide) || void 0 === yU ? void 0 : yU[2][2];
              MU && kU.push(MU), kU.push(...null !== (qU = null === (RU = UU.baf2QuestSide) || void 0 === RU ? void 0 : RU[2][8]) && void 0 !== qU ? qU : [], ...null !== (DU = null === (VU = UU.baf2QuestSide) || void 0 === VU ? void 0 : VU[2][9]) && void 0 !== DU ? DU : []);
              for (const [nU] of null !== (ZU = UU.baf2QuestAlso) && void 0 !== ZU ? ZU : []) {
                var ZU;
                kU.push(nU)
              }
              return oU(kU)
            }(UU, lU)), Qw(UU.baf2QuestTier)
          } else if ("baf2Route" === UU) ! function(UU, oU) {
            let {
              baf2RouteCells: yU,
              baf2RouteInto: qU
            } = oU;
            0 !== yU.length && qU ? UU.setRouteChevrons({
              cells: yU.map(((UU, oU) => {
                const [RU, , DU] = function(UU, oU, yU) {
                  const qU = yU + 1 < UU.length ? UU[yU + 1] : oU;
                  return [qU[0] - UU[yU][0], 0, qU[2] - UU[yU][2]]
                }(yU, qU, oU);
                return {
                  pos: UU,
                  way: [RU, DU]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : UU.setRouteChevrons(null)
          }(CU, oU);
          else if ("baf2QuestBook" === UU) rU.setBook(oU);
          else if ("baf2Stalls" === UU) PU.set(oU.baf2StallCells);
          else if (UU === ky.m) mU.onMoves(oU);
          else if (UU === ky.g) mU.onLines(oU);
          else if ("baf2Labels" === UU) bU.iC(oU);
          else if ("baf2DropMap" === UU) Go({
            kind: "dropMap",
            dropMap: oU
          }), (0, DR.E)();
          else if ("baf2Islands" === UU) {
            var uU, EU;
            const UU = oU;
            if (wU.syncIslandEdits(UU.baf2IslandsAnswered), !UU.baf2IslandsOpen && "islands" !== (null === (uU = kU.get()) || void 0 === uU ? void 0 : uU.kind)) return;
            if (UU.baf2IslandsOpen) {
              var WU, cU;
              const oU = VR.e.get("openEverythingMenuName"),
                yU = "other" !== (Mo = {
                  askedAtMs: eo,
                  reaskedAtMs: so,
                  nowMs: Date.now(),
                  panel: null !== (WU = null === (cU = kU.get()) || void 0 === cU ? void 0 : cU.kind) && void 0 !== WU ? WU : null,
                  inGameMenu: VR.e.get("openInGameMenuName"),
                  everythingMenu: null === oU ? null : oU === qy.p.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== UU.baf2IslandsFocusInvite
                }).everythingMenu && (!!Mo.focusInvite || "islands" === Mo.panel && "clientGame" === Mo.inGameMenu || !(Mo.nowMs - Mo.reaskedAtMs < lR.b) && (Mo.nowMs - Mo.askedAtMs < lR.b ? "core" === Mo.panel && "clientGame" === Mo.inGameMenu && null === Mo.everythingMenu : "shop" === Mo.everythingMenu || null === Mo.inGameMenu));
              if (eo = -1 / 0, so = -1 / 0, !yU) return void Oo()
            }
            const yU = (qo = UU.baf2IslandsOpen, Ro = "islands" === (null === (EU = kU.get()) || void 0 === EU ? void 0 : EU.kind), Vo = ro, ko = Date.now(), qo && !Ro && ko - Vo < lR.b);
            Go({
              kind: "islands",
              islands: UU,
              arrivedAtMs: Date.now(),
              backToCore: kZ(kU.get())
            }), yU && (ro = -1 / 0, so = Date.now(), wU.send(oo, {
              baf2IslandsAction: "open"
            })), UU.baf2IslandsOpen && ("clientGame" !== VR.e.get("openInGameMenuName") && (0, kR.d)(), (0, DR.E)())
          } else if ("baf2CoopTransfer" === UU) {
            var fU;
            const UU = oU;
            UU.baf2TransferOn ? (Go({
              kind: "transfer",
              transfer: UU,
              arrivedAtMs: Date.now()
            }), (0, DR.E)()) : "transfer" === (null === (fU = kU.get()) || void 0 === fU ? void 0 : fU.kind) && (0, DR.n)()
          } else "baf2IslandLeft" === UU ? (JU.dropHeld(), null !== kU.get() && Yo(), "inventory" === VR.e.get("openInGameMenuName") && (0, kR.d)()) : "baf2Arc" === UU ? ho.iC(CU, oU) : "baf2Blade" === UU ? Po.onBlade(CU, oU) : "baf2JetFlame" === UU ? po.iC(CU, oU) : "baf2GearPower" === UU && mo.iC(oU);
          var qo, Ro, Vo, ko, Mo
        }
      };
      return Ho
    }
  },
  41417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => VU,
      f: () => kU
    });
    var qU = yU(411),
      RU = yU(36456),
      DU = yU(5132);

    function VU(UU) {
      const oU = (0, DU.e)(UU);
      return (0, qU.yc)(UU, void 0 === oU ? void 0 : (0, RU.displayNameOf)(oU))
    }

    function kU(UU, oU) {
      return UU(VU(oU))
    }
  },
  41445: (UU, oU, yU) => {
    function qU(UU, oU, yU) {
      const qU = new Set,
        RU = new ResizeObserver(yU),
        DU = () => {
          const oU = new Set(document.querySelectorAll(UU));
          let DU = !1;
          for (const UU of qU) oU.has(UU) || (RU.unobserve(UU), qU.delete(UU), DU = !0);
          for (const UU of oU) qU.has(UU) || (RU.observe(UU), VU.observe(UU, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), qU.add(UU));
          DU && yU()
        },
        VU = new MutationObserver((oU => {
          oU.some((UU => "attributes" === UU.type)) && yU(), oU.some((oU => function(UU, oU, yU) {
            if ("childList" !== UU.type) return !1;
            for (const qU of UU.addedNodes)
              if (qU instanceof Element && (qU.matches(oU) || qU.querySelector(oU))) return !0;
            for (const qU of UU.removedNodes)
              if (qU instanceof Element)
                for (const UU of yU)
                  if (qU.contains(UU)) return !0;
            return !1
          }(oU, UU, qU))) && DU()
        }));
      VU.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const kU of oU) RU.observe(kU);
      return window.addEventListener("resize", yU), DU(), yU(), () => {
        RU.disconnect(), VU.disconnect(), window.removeEventListener("resize", yU)
      }
    }
    yU.d(oU, {
      b: () => qU
    })
  },
  41430: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU
    });
    var qU = yU(41426);
    const RU = 5,
      DU = [0, 0, 0],
      VU = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function kU(UU, oU, yU, kU, MU, ZU) {
      let [nU, TU, hU] = kU;
      const PU = (nU + .5 - yU[0]) ** 2 + (TU - yU[1]) ** 2 + (hU + .5 - yU[2]) ** 2;
      let pU = null;
      PU <= ZU ** 2 && (DU[0] = nU + .5, DU[1] = TU + MU, DU[2] = hU + .5, pU = oU.projectWorldPosToViewport(DU));
      const mU = null !== pU && pU.x > -RU && pU.x < 100 + RU && pU.y > -RU && pU.y < 100 + RU;
      return (0, qU.d)(UU, !mU), mU ? (VU.x = pU.x, VU.y = pU.y, VU.distSq = PU, VU) : null
    }
  },
  41421: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU,
      d: () => kU,
      f: () => VU
    });
    var qU = yU(928);
    const RU = "(max-height: 420px), (max-width: 650px)";

    function DU() {
      return (0, qU.c)(RU)
    }

    function VU(UU) {
      return (0, qU.h)(RU, UU)
    }

    function kU() {
      return (0, qU.e)(RU)
    }
  },
  41426: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => VU,
      d: () => DU
    });
    const qU = new WeakMap;

    function RU(UU) {
      let oU = qU.get(UU);
      return oU || (oU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, qU.set(UU, oU)), oU
    }

    function DU(UU, oU) {
      const yU = RU(UU);
      yU.hidden !== oU && (yU.hidden = oU, UU.hidden = oU)
    }

    function VU(UU, oU, yU) {
      const qU = RU(UU);
      qU.x === oU && qU.y === yU || (qU.x = oU, qU.y = yU, UU.style.translate = `${oU}vw ${yU}vh`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);