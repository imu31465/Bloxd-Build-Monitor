export const id = 13;
export const ids = [13];
export const modules = {
  39397: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      d: () => OU
    });
    const nU = new Map;

    function FU(UU) {
      var jU;
      return null === UU ? null : null !== (jU = nU.get(UU)) && void 0 !== jU ? jU : null
    }

    function OU(UU, jU) {
      return nU.set(UU, jU), () => {
        nU.get(UU) === jU && nU.delete(UU)
      }
    }
  },
  66592: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(46753);
    const FU = [0, 0, 0];
    class OU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU;
        this.pool = UU, this.origin = jU, this.count = 0, this.free = []
      }
      take() {
        var UU;
        const jU = null !== (UU = this.free.pop()) && void 0 !== UU ? UU : this.count++;
        return jU >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, jU + 1)), this.hide(jU), jU
      }
      release(UU) {
        this.hide(UU), this.free.push(UU)
      }
      write(UU, jU, eU, FU) {
        const {
          records: OU
        } = this.pool, {
          origin: pU
        } = this, KU = UU * nU.e;
        OU[KU] = jU - pU[0], OU[KU + 1] = eU - pU[1], OU[KU + 2] = FU - pU[2], OU[KU + nU.g] = 0, this.pool.markDirty(UU)
      }
      hide(UU) {
        this.pool.records[UU * nU.e + nU.g] = 1, this.pool.markDirty(UU)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class pU {
      constructor(UU, jU, eU) {
        this.api = UU, this.model = jU, this.initialCapacity = eU, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(UU) {
        let jU = this.kinds.get(UU);
        if (void 0 === jU) {
          const eU = this.api.createInstancePool({
            ...this.model,
            item: UU
          }, this.initialCapacity);
          null === eU || void 0 === eU || eU.setOrigin(this.origin[0], this.origin[1], this.origin[2]), jU = eU && new OU(eU, this.origin), this.kinds.set(UU, jU)
        }
        return jU
      }
      follow(UU) {
        const {
          origin: jU
        } = this;
        if (Math.abs(UU[0] - jU[0]) <= 512 && Math.abs(UU[1] - jU[1]) <= 512 && Math.abs(UU[2] - jU[2]) <= 512) return !1;
        jU[0] = Math.floor(UU[0]), jU[1] = Math.floor(UU[1]), jU[2] = Math.floor(UU[2]);
        for (const eU of this.kinds.values()) null === eU || void 0 === eU || eU.pool.setOrigin(jU[0], jU[1], jU[2]);
        return !0
      }
      commit() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.commit()
      }
      dispose() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.dispose();
        this.kinds.clear()
      }
    }
  },
  66555: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => sz
    });
    var nU = eU(70);
    const FU = [{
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
      OU = 10;
    let pU = !0;

    function KU() {
      return pU
    }

    function TU(UU) {
      pU = UU
    }
    const wU = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function qU() {
      return pU ? FU.length : OU
    }

    function uU(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = FU[UU - 1]) || void 0 === eU ? void 0 : eU.reactorTier) && void 0 !== jU ? jU : 0
    }

    function AU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uU(UU) > 0;
      return eU && !pU ? "hidden" : UU <= jU ? "open" : eU ? jU < 5 ? "hidden" : jU < OU ? "teaser" : "locked" : "locked"
    }

    function lU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: nU,
        n: FU
      } = aU(UU);
      return {
        key: jU[nU],
        params: {
          [nU]: eU ? String(FU) : FU
        }
      }
    }
    const JU = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function WU(UU, jU) {
      return uU(UU) > 0 && jU < OU
    }

    function aU(UU) {
      const jU = uU(UU);
      if (jU > 0) return {
        kind: "atomic",
        n: jU,
        short: `A${jU}`
      };
      const eU = function(UU) {
        return UU >= 6 && UU <= 10 ? UU - 6 + 1 : 0
      }(UU);
      return eU > 0 ? {
        kind: "stage",
        n: eU,
        short: `S${eU}`
      } : {
        kind: "tier",
        n: UU,
        short: String(UU)
      }
    }

    function zU(UU) {
      return FU[Math.max(1, Math.min(UU, FU.length)) - 1]
    }

    function fU(UU, jU) {
      return UU < jU ? function(UU) {
        var jU;
        return null !== (jU = FU[UU]) && void 0 !== jU ? jU : null
      }(UU) : null
    }
    const tU = "baf2CoreRequest";

    function HU(UU) {
      var jU;
      return null !== (jU = UU.baf2CoreOpen) && void 0 !== jU ? jU : OU
    }
    const DU = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function RU(UU) {
      return DU.includes(UU)
    }
    const LU = (UU, jU) => jU.map((jU => [jU, [UU]])),
      SU = Object.fromEntries([...LU("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...LU("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...LU("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...LU("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...LU("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...LU("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...LU("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...LU("Parts Bench", ["Focus Lens"]), ...LU("Machine Bench", ["Laser", "Collider"]), ...LU("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...LU("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...LU("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...LU("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...LU("Tool Bench", ["Mob Cage"]), ...LU("Tool Bench", ["Pocket Terminal"]), ...LU("Tool Bench", ["Comet Beacon"]), ...LU("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function cU(UU) {
      var jU;
      return null !== (jU = SU[UU]) && void 0 !== jU ? jU : ["Workbench"]
    }

    function NU(UU) {
      return cU(UU)[0]
    }
    FU.slice(1).map(((UU, jU) => `Core Tier ${jU+2}`));
    var XU = eU(9945);
    const oU = ["on", "hud", "off"];

    function EU(UU) {
      return "on" === UU
    }
    const BU = "baf2RxRequest";

    function ZU(UU, jU) {
      for (var eU = arguments.length, nU = new Array(eU > 2 ? eU - 2 : 0), FU = 2; FU < eU; FU++) nU[FU - 2] = arguments[FU];
      return {
        baf2RxAt: [UU[0], UU[1], UU[2]],
        baf2RxVerb: jU,
        baf2RxArgs: nU
      }
    }
    const rU = 2,
      YU = 4,
      IU = 8,
      GU = 16,
      hU = 32,
      VU = 64,
      yU = 128,
      iU = 256,
      gU = 512;
    var QU = eU(474);
    const CU = "Mob Farm",
      mU = {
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
      kU = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      sU = {
        1: 20,
        2: 60,
        3: 120
      },
      bU = "Caged ",
      MU = " Spawner Block";

    function xU(UU) {
      return `lifeform:${(0,QU.Fd)(UU)}`
    }

    function vU(UU) {
      if (!UU) return null;
      if (UU.startsWith(bU)) {
        const jU = UU.slice(6);
        return kU.includes(jU) ? jU : null
      }
      if (UU.endsWith(MU)) {
        const jU = UU.slice(0, -14);
        return void 0 !== mU[jU] ? jU : null
      }
      return null
    }

    function PU(UU) {
      return !0 === UU.mobFarm
    }

    function dU(UU, jU) {
      return sU[mU[jU]] * UU.opMs / 1e3
    }
    const Uj = new Map;
    const jj = "baf2IslandsRequest",
      ej = "baf2CoopRequest";

    function nj(UU) {
      const jU = FU.findIndex((jU => jU.unlocks.includes(UU)));
      return jU < 0 ? 1 : jU + 1
    }

    function Fj(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    var Oj = eU(45903);
    const pj = "baf2TerminalRequest";

    function Kj(UU, jU) {
      const eU = "number" === typeof UU ? UU : "one" === UU ? 1 : "stack" === UU ? 99 : jU;
      return Math.min(jU, eU)
    }
    const Tj = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function wj(UU) {
      return [0, 1, 2, 3].map((jU => 0 !== (UU & 1 << jU)))
    }

    function qj(UU) {
      const jU = [];
      for (let eU = 8; eU + 2 < UU.length; eU += 3) jU.push([UU[eU], UU[eU + 1], UU[eU + 2]]);
      return {
        focus: [UU[0], UU[1], UU[2]],
        lasers: wj(UU[3]),
        open: wj(UU[4]),
        live: wj(UU[5]),
        on: 1 === UU[6],
        state: Tj[UU[7]],
        blockers: jU
      }
    }
    const uj = "baf2ColRequest",
      Aj = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      lj = [{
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
    const Jj = "Biomass",
      Wj = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function aj(UU) {
      return {
        input: Jj,
        inputAmount: 1,
        output: UU,
        outputAmount: 1
      }
    }
    const zj = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      fj = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      tj = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Hj = function(UU, jU) {
        return {
          input: UU,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: jU,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Dj = function(UU, jU) {
        return {
          ...Hj(UU, jU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Rj = fj.map((UU => Dj(UU, "Biomass", 2))),
      Lj = {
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
          recipes: [Hj("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Hj("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Hj("Raw Gold", "Gold Grit", 2), Hj("Messy Stone", "Sand"), Hj("Gravel", "Sand"), Hj("Raw Voltite", "Voltite Dust", 2), Hj("Moonstone", "Moonstone Dust", 4), Hj("Wheat Seeds", "Fertiliser"), Hj("Raw Uranium", "Uranium Grit", 2), Dj("Mossy Messy Stone", "Sand"), ...Rj],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Hj("Iron Grit", "Iron Bar"), Hj("Copper Grit", "Copper Bar"), Hj("Gold Grit", "Gold Bar"), Hj("Raw Iron", "Iron Bar"), Hj("Raw Copper", "Copper Bar"), Hj("Raw Gold", "Gold Bar"), Hj("Sand", "Glass"), Hj("Messy Stone", "Stone"), ...QU.Qc.map((UU => Hj(UU, "Charcoal", 1, 4))), Hj("Wheat", "Bread", 1, 2), ...fj.map(((UU, jU) => Dj(UU, tj[jU])))],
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
          recipes: [Hj("Iron Bar", "Iron Plate"), Hj("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Hj("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Hj("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Hj("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Hj("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Hj("Raw Gold", "Gold Grit", 3), Hj("Raw Voltite", "Voltite Dust", 3), Hj("Messy Stone", "Sand", 2), Hj("Gravel", "Sand", 2), Hj("Moonstone", "Moonstone Dust", 6), Hj("Raw Uranium", "Uranium Grit", 3), Dj("Mossy Messy Stone", "Sand", 2), ...Rj],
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
          table: Aj
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Hj("Coal", "Diamond", 1, 24), Hj("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Oj.f
      },
      Sj = {
        Crusher: [Hj("Spent Pellet", "Glow Dust"), Hj("Wheat Seeds", "Biomass"), Hj("Wheat", "Biomass"), Hj("Dead Bush", "Biomass"), Hj("Dusk Moss", "Biomass"), Hj("Rotten Flesh", "Biomass"), Hj("Bone", "Biomass", 2)],
        "Shatter Mill": [Hj("Spent Pellet", "Glow Dust"), Hj("Wheat Seeds", "Biomass"), Hj("Wheat", "Biomass"), Hj("Dead Bush", "Biomass"), Hj("Dusk Moss", "Biomass"), Hj("Rotten Flesh", "Biomass"), Hj("Bone", "Biomass", 2), ...QU.Qc.map((UU => Hj(UU, "Biomass")))],
        Smelter: [Hj("Biomass", "Fertiliser", 2)],
        Press: [Hj("Coal", "Graphite", 1, 4)]
      },
      cj = "Power Coupler",
      Nj = "Advanced Coupler",
      Xj = "Nova Coupler",
      oj = [{
        item: cj,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Nj,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Xj,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Ej = new Map;

    function Bj(UU) {
      var jU, eU;
      return null !== (jU = null !== (eU = UU.fuelSlot) && void 0 !== eU ? eU : UU.couplerSlot) && void 0 !== jU ? jU : null
    }

    function Zj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!UU.couplable) throw new Error(`${UU.kind} takes no Power Coupler`);
      let eU = Ej.get(UU);
      eU || (eU = [], Ej.set(UU, eU));
      let nU = eU[jU];
      if (!nU) {
        var FU;
        const {
          divisor: OU,
          powerPerS: pU
        } = oj[jU - 1], KU = UU.opMs / OU, TU = void 0 !== UU.fluidMade || void 0 !== UU.cryoMade ? UU.powerPerOp : pU * KU / 1e3;
        nU = {
          ...UU,
          fuelSlot: null,
          couplerSlot: null !== (FU = Bj(UU)) && void 0 !== FU ? FU : void 0,
          opMs: KU,
          powerPerOp: TU,
          coupled: !0
        }, jU > 1 && (nU = {
          ...nU,
          couplerLevel: jU
        }), eU[jU] = nU
      }
      return nU
    }
    const rj = new Map;
    const Yj = new Map;

    function Ij(UU, jU) {
      if (null === jU || (eU = jU, !Wj.includes(eU))) return UU;
      var eU;
      let nU = Yj.get(jU);
      return nU || (nU = {
        ...UU,
        recipes: [aj(jU)]
      }, Yj.set(jU, nU)), nU
    }

    function Gj(UU) {
      return !0 === UU.synth
    }
    const hj = (UU, jU, eU, nU) => ({
        output: UU,
        outputAmount: jU,
        tier: eU,
        inputs: nU.map((UU => {
          let [jU, eU] = UU;
          return {
            item: jU,
            amount: eU
          }
        }))
      }),
      Vj = Object.fromEntries([hj("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), hj("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), hj("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), hj("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), hj("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), hj("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), hj("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), hj("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), hj("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), hj("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), hj("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), hj("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), hj("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), hj("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), hj("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), hj("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), hj("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), hj("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), hj("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), hj("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), hj("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), hj("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), hj("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), hj("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), hj("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), hj("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), hj("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), hj("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), hj("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), hj("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((UU => [UU.output, UU]))),
      yj = new Map;

    function ij(UU, jU) {
      let eU = Lj[UU];
      if (jU.atomic && (eU = function(UU) {
          const jU = Sj[UU.kind];
          if (!jU) return UU;
          let eU = rj.get(UU.kind);
          if (!eU) {
            const nU = new Set(jU.map((UU => UU.input))),
              FU = UU.recipes.filter((UU => !nU.has(UU.input)));
            eU = {
              ...UU,
              recipes: [...FU, ...jU]
            }, rj.set(UU.kind, eU)
          }
          return eU
        }(eU)), eU.synth) return Ij(eU, jU.taught);
      if (jU.coupled && eU.couplable) return Zj(eU, jU.level);
      const nU = eU.inputSlots && null !== jU.taught ? Vj[jU.taught] : void 0;
      if (!nU) return eU;
      const FU = `${UU}|${nU.output}`;
      let OU = yj.get(FU);
      return OU || (OU = {
        ...eU,
        bench: nU
      }, yj.set(FU, OU)), OU
    }
    const gj = ["Diamond", "Moonstone"];

    function Qj(UU) {
      return new Set(UU.flatMap((UU => UU.bonus ? [UU.output, UU.bonus.item] : [UU.output])).filter((UU => !gj.includes(UU))))
    }
    const Cj = Object.values(Lj).flatMap((UU => UU.recipes));
    Qj(Cj.filter((UU => !0 !== UU.nuclear))), Qj([...Cj.filter((UU => !0 === UU.nuclear)), ...Object.values(Sj).flat()]);

    function mj(UU) {
      return null === UU.inputSlot && void 0 === UU.inputSlots && void 0 === UU.powerMade && void 0 === UU.fluidMade && !UU.treeCutter && void 0 === UU.table
    }

    function kj(UU) {
      return !0 === UU.treeCutter
    }
    const sj = ["Voltite Cell"];

    function bj(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = UU.fuels) || void 0 === eU ? void 0 : eU.some((UU => sj.includes(UU)))) && void 0 !== jU && jU
    }
    const Mj = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(QU.Qc.map((UU => [UU, 8e3]))),
        ...Object.fromEntries(QU.$c.map((UU => [UU, 2e3]))),
        "Voltite Cell": 12e4
      },
      xj = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      vj = {
        "Uranium Deposit": 4e3
      };

    function Pj(UU) {
      var jU;
      return null !== (jU = Object.keys(xj).find((jU => xj[jU] === UU))) && void 0 !== jU ? jU : null
    }

    function dj(UU) {
      return zj.includes(UU)
    }

    function Ue(UU) {
      return !0 !== UU.nuclear || KU()
    }
    var je = eU(460);
    var ee = eU(10016),
      ne = eU(9957),
      Fe = eU(10025),
      Oe = eU(10013);
    const pe = "Reactor Controller",
      Ke = "Reactor Port",
      Te = "Battery Cell",
      we = ["fuel", "water", "waste"],
      qe = {
        fuel: Ke,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      ue = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Ae = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      le = "Reactor Frame",
      Je = "Reactor Glass",
      We = {
        edge: [le],
        cap: [Je, Ke],
        wall: [Je, Ke],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [pe]
      },
      ae = {
        edge: [Te],
        cap: [Te],
        wall: [Te],
        inside: [Te],
        ctrl: [Te]
      },
      ze = ["edge", "cap", "wall", "inside"],
      fe = ["Reactor Slag"];

    function te(UU) {
      return fe.includes(He(UU))
    }

    function He(UU) {
      const jU = UU.indexOf("|");
      return jU < 0 ? UU : UU.slice(0, jU)
    }

    function De(UU) {
      return He(UU) === pe ? "reactor" : null
    }

    function Re(UU) {
      return He(UU) !== Ke ? null : UU.endsWith("|Water") ? "water" : UU.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Le(UU) {
      const jU = Re(UU);
      return null === jU ? null : Ne(qe[we[(we.indexOf(jU) + 1) % we.length]], function(UU) {
        return UU.includes(Se)
      }(UU))
    }
    const Se = "|meta|rot1|Formed",
      ce = new Set([le, Je, Ke]);

    function Ne(UU, jU) {
      var eU;
      const nU = He(UU);
      if (!ce.has(nU)) return UU;
      if (nU !== Ke) return jU ? nU + Se : nU;
      const FU = null !== (eU = Re(UU)) && void 0 !== eU ? eU : "fuel";
      return jU ? "fuel" === FU ? nU + Se : `${nU}${Se}|${"water"===FU?"Water":"Waste"}` : qe[FU]
    }

    function Xe(UU, jU) {
      const eU = se(UU, jU);
      if ("Air" === eU) return !1;
      const nU = "reactor" === UU ? We : ae;
      return ze.some((UU => nU[UU].includes(eU))) || "reactor" === UU && fe.includes(eU)
    }

    function oe(UU) {
      return Ae[UU]
    }

    function Ee(UU) {
      var jU;
      return null !== (jU = ue[UU]) && void 0 !== jU ? jU : ue[1]
    }

    function Be(UU) {
      const [jU, , eU] = Ee(UU);
      return [eU, 0, -jU]
    }

    function Ze(UU, jU, eU, nU, FU, OU) {
      return {
        ctrl: [UU[0], UU[1], UU[2]],
        rot: ue[jU] ? jU : 1,
        w: eU,
        h: nU,
        d: FU,
        cu: OU[0],
        cv: OU[1]
      }
    }

    function re(UU, jU) {
      return "reactor" === UU ? [Math.floor((jU - 1) / 2), 0] : [0, 0]
    }

    function Ye(UU, jU, eU, nU, FU) {
      let OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.rot;
      if (eU === UU.w && nU === UU.h && FU === UU.d && OU === UU.rot) return UU;
      const [pU] = re(jU, UU.w);
      if (UU.cu === pU && UU.cv <= 1) return Ze(UU.ctrl, OU, eU, nU, FU, re(jU, eU));
      const KU = (UU, jU) => Math.max(1, Math.min(jU, UU));
      return Ze(UU.ctrl, OU, eU, nU, FU, [KU(UU.cu, eU - 2), 0 === UU.cv ? 0 : KU(UU.cv, nU - 2)])
    }
    const Ie = 11,
      Ge = 2 * Ie + 1;
    new Uint8Array(Ge * Ge * Ge);

    function he(UU) {
      return UU.w * UU.h * UU.d
    }

    function Ve(UU) {
      const jU = Be(UU.rot);
      return [UU.ctrl[0] - jU[0] * UU.cu, UU.ctrl[1] - UU.cv, UU.ctrl[2] - jU[2] * UU.cu]
    }

    function ye(UU) {
      return UU.cv * UU.d * UU.w + UU.cu
    }

    function ie(UU, jU) {
      const eU = jU % UU.w,
        nU = Math.floor(jU / UU.w) % UU.d;
      return [eU, Math.floor(jU / (UU.w * UU.d)), nU]
    }

    function ge(UU, jU) {
      const [eU, nU, FU] = ie(UU, jU), OU = Ve(UU), pU = Ee(UU.rot), KU = Be(UU.rot);
      return [OU[0] + KU[0] * eU - pU[0] * FU, OU[1] + nU, OU[2] + KU[2] * eU - pU[2] * FU]
    }

    function Qe(UU, jU) {
      const eU = Ve(UU),
        nU = Ee(UU.rot),
        FU = Be(UU.rot),
        OU = jU[0] - eU[0],
        pU = jU[2] - eU[2],
        KU = OU * FU[0] + pU * FU[2],
        TU = -(OU * nU[0] + pU * nU[2]),
        wU = jU[1] - eU[1];
      return KU < 0 || KU >= UU.w || wU < 0 || wU >= UU.h || TU < 0 || TU >= UU.d ? -1 : (wU * UU.d + TU) * UU.w + KU
    }

    function Ce(UU, jU) {
      if (jU === ye(UU)) return "ctrl";
      const [eU, nU, FU] = ie(UU, jU), OU = 0 === nU || nU === UU.h - 1, pU = Number(0 === eU || eU === UU.w - 1) + Number(OU) + Number(0 === FU || FU === UU.d - 1);
      return pU >= 2 ? "edge" : 1 === pU ? OU ? "cap" : "wall" : "inside"
    }

    function me(UU, jU) {
      const [eU, nU, FU] = ie(UU, jU);
      return 0 === eU || eU === UU.w - 1 || 0 === nU || nU === UU.h - 1 || 0 === FU || FU === UU.d - 1 ? -1 : ((nU - 1) * (UU.d - 2) + (FU - 1)) * (UU.w - 2) + (eU - 1)
    }

    function ke(UU, jU) {
      const eU = UU.w - 2,
        nU = UU.d - 2,
        FU = jU % eU + 1,
        OU = Math.floor(jU / eU) % nU + 1;
      return ((Math.floor(jU / (eU * nU)) + 1) * UU.d + OU) * UU.w + FU
    }

    function se(UU, jU) {
      const eU = He(jU);
      return "reactor" === UU && eU === pe ? le : eU
    }

    function be(UU, jU, eU) {
      const nU = "ctrl" === jU ? He(eU) : se(UU, eU);
      return ("reactor" === UU ? We : ae)[jU].includes(nU) ? "ok" : "Air" === nU ? "missing" : Xe(UU, eU) ? "wrong" : "blocked"
    }

    function Me(UU, jU) {
      return "battery" === UU ? Te : "inside" === jU ? null : function(UU, jU) {
        if ("inside" === jU || "ctrl" === jU || "battery" === UU) return null;
        return "edge" === jU ? le : Je
      }(UU, jU)
    }
    const xe = {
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
      ve = "Collider",
      Pe = "Laser",
      de = "Star Alloy",
      Un = "Glow Dust",
      jn = [ve, "_Collider Focus"];

    function en(UU) {
      return jn.indexOf(He(UU))
    }

    function nn(UU) {
      return He(UU) === Pe
    }

    function Fn(UU) {
      return [
        [UU[0], UU[1], UU[2]],
        [UU[0], UU[1] + 1, UU[2]]
      ]
    }
    const On = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function pn(UU, jU, eU) {
      const nU = On[jU];
      return [UU[0] + nU[0] * eU, UU[1], UU[2] + nU[2] * eU]
    }

    function Kn(UU, jU) {
      if (jU[1] !== UU[1]) return null;
      const eU = jU[0] - UU[0],
        nU = jU[2] - UU[2];
      if (0 !== eU === (0 !== nU)) return null;
      const FU = Math.abs(eU + nU);
      if (FU > xe.LASER_D) return null;
      return {
        dir: nU < 0 ? 0 : eU > 0 ? 1 : nU > 0 ? 2 : 3,
        Xq: FU
      }
    }

    function Tn(UU, jU, eU) {
      const nU = jU => Math.abs(UU[0] - jU[0]) <= 1 && Math.abs(UU[1] - jU[1]) <= 1;
      return nU(jU) || nU(eU)
    }

    function wn(UU, jU) {
      return function(UU, jU, eU, nU) {
        return [0, 1, 2, 3].map((FU => {
          for (let OU = 1; OU <= xe.LASER_D; OU++) {
            const pU = pn(UU, FU, OU);
            if (Tn([pU[0], pU[2]], jU, eU) || !nU(pU)) return !1
          }
          return !0
        }))
      }(Fn(UU)[1], jU.spawnXZ, jU.coreXZ, (UU => UU[1] >= ee.k && UU[1] < ee.k + ee.o && UU[0] >= jU.minXZ[0] && UU[0] <= jU.maxXZ[0] && UU[2] >= jU.minXZ[1] && UU[2] <= jU.maxXZ[1]))
    }
    const qn = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function un(UU) {
      return Math.max(48 + 16 * UU, zU(UU).machineAllowance)
    }
    const An = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Jn(UU) {
      const jU = UU.split("|")[0];
      return An.includes(jU) ? "Solar Panel" : jU === Fe.d ? "Fluid Pipe" : en(jU) >= 0 ? "Collider" : (eU = jU, qn.includes(eU) ? jU : null);
      var eU
    }
    const Wn = "buildAFactory2Game:solarPanelDescription";
    const an = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function zn(UU, jU) {
      var eU;
      return null !== (eU = an.find((eU => {
        var nU;
        return (null !== (nU = UU.level(eU)) && void 0 !== nU ? nU : 0) >= jU
      }))) && void 0 !== eU ? eU : null
    }
    const fn = "buildAFactory2Game:";
    let tn = null;
    const Hn = {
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
      Dn = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Rn = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Ln = {
        "Loot Chest": `${fn}lookRuinChestName`
      };

    function Sn(UU, jU) {
      var eU, nU, FU;
      let OU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jU;
      if ("Solar Panel" === Jn(jU)) return {
        name: (0, QU.Jd)(UU.displayName("Solar Panel")),
        detail: Wn,
        detailItem: null
      };
      const pU = jU.endsWith(" Ore"),
        TU = (tn ??= new Set([...Object.keys((0, ne.e)()), ...Object.keys((0, Fe.r)())].map((UU => UU.split("|")[0]))), tn).has(jU),
        wU = pU || TU ? null : function(UU) {
          var jU;
          return UU.endsWith(" Log") && !UU.startsWith("Barkless ") ? "lookLog" : UU.endsWith(" Sapling") ? "lookSapling" : UU.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (jU = Hn[UU]) && void 0 !== jU ? jU : null
        }(jU);
      if (!UU.isBlock(jU) || !pU && !TU && null === wU) return null;
      const qU = null !== (eU = Ln[jU]) && void 0 !== eU ? eU : (0, QU.Qb)(jU, null !== (nU = UU.displayName(OU)) && void 0 !== nU ? nU : UU.displayName(jU));
      if (null !== wU) return {
        name: qU,
        detail: `${fn}${wU}`,
        detailItem: null
      };
      const uU = null !== (FU = Dn[jU]) && void 0 !== FU ? FU : KU() ? Rn[jU] : void 0;
      if (TU && void 0 !== uU) return {
        name: qU,
        detail: `${fn}${uU}`,
        detailItem: null
      };
      const AU = xj[jU];
      if (void 0 !== AU) return {
        name: qU,
        detail: `${fn}lookDeposit`,
        detailItem: (0, QU.Qb)(AU, UU.displayName(AU))
      };
      const lU = UU.harvestLevel(jU);
      if (pU && "rock" === UU.harvestType(jU) && 0 !== lU) {
        const jU = zn(UU, null !== lU && void 0 !== lU ? lU : 0);
        if (jU === an[0]) return {
          name: qU,
          detail: `${fn}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== jU) return {
          name: qU,
          detail: `${fn}lookPickaxe`,
          detailItem: (0, QU.Qb)(jU, UU.displayName(jU))
        }
      }
      return {
        name: qU,
        detail: (0, QU.Jd)(UU.description(jU)),
        detailItem: null
      }
    }

    function cn(UU) {
      return UU < ee.k - 24
    }
    const Nn = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Xn = "Wrench",
      En = "Nova Wrench";

    function Bn(UU) {
      return UU === Xn || UU === En
    }
    const Zn = [...ee.F, "Belt Lift", "Belt Drop"];
    const rn = ["Belt Lift", "Belt Drop"],
      Yn = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function In(UU) {
      return UU.split("|")[0]
    }

    function Gn(UU) {
      const jU = /\|rot(\d)/.exec(UU);
      return jU ? Number(jU[1]) : 1
    }

    function hn(UU) {
      return UU % 4 + 1
    }

    function Vn(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === jU && "" === eU ? UU : `${UU}|meta|rot${jU}${eU}`
    }

    function yn(UU) {
      return In(UU) === ee.v ? (0, ee.P)(UU) ? "gateRight" : "gateLeft" : (0, ee.T)(UU)
    }

    function gn(UU) {
      const jU = In(UU),
        eU = Gn(UU);
      if (ee.F.includes(jU)) return (0, ee.I)(jU, hn(eU), null);
      if (jU === ee.f) return (0, ee.Z)(hn(eU), (0, ee.S)(UU));
      if (jU === ee.w) {
        const nU = Yn[(0, ee.T)(UU)];
        return null === nU ? Vn(jU, hn(eU)) : Vn(jU, eU, ee.z[nU])
      }
      return jU === ee.v ? (0, ee.P)(UU) ? Vn(jU, hn(eU)) : Vn(jU, eU, ee.j) : Oe.e.includes(jU) && !rn.includes(jU) || dj(jU) ? Vn(jU, hn(eU)) : null
    }

    function Qn(UU) {
      return Oe.e.includes(UU) || dj(UU) || null !== Jn(UU)
    }

    function Cn(UU) {
      return "Solar Panel" === Jn(UU)
    }
    const mn = "buildAFactory2Game:",
      kn = {
        leftFront: `${mn}lookSplitDetail_leftFront`,
        frontRight: `${mn}lookSplitDetail_frontRight`,
        gateRight: `${mn}lookGateDetail_gateRight`
      };

    function sn(UU, jU) {
      var eU;
      let nU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const FU = yn(UU),
        OU = null === FU ? null : `${mn}${FU.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${FU}`,
        pU = null === FU ? null : null !== (eU = kn[FU]) && void 0 !== eU ? eU : null;
      if (Bn(jU) && nU) {
        const eU = In(UU);
        return jU === En && KU() && function(UU) {
          return Zn.includes(In(UU))
        }(UU) ? {
          mode: OU,
          detail: pU,
          next: `${mn}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: OU,
          detail: pU,
          next: Qn(eU) && !Cn(eU) ? `${mn}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const TU = Bn(jU) ? gn(UU) : null;
      if (null === TU) return {
        mode: OU,
        detail: pU,
        next: null,
        nextState: null
      };
      const wU = yn(TU);
      return null === wU || Gn(TU) !== Gn(UU) ? {
        mode: OU,
        detail: pU,
        next: `${mn}lookWrenchTurn`,
        nextState: null
      } : {
        mode: OU,
        detail: pU,
        next: `${mn}lookWrenchNext`,
        nextState: `${mn}lookWrenchState_${wU}`
      }
    }
    const bn = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Mn = "Arc Caster",
      xn = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      vn = (Object.values(xn), "Jet Chestplate"),
      Pn = "Nova Jet Chestplate",
      dn = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      UF = Object.values(dn);

    function jF(UU, jU, eU) {
      return Math.min(function(UU) {
        return KU() && uU(UU) >= 5 ? 20 : 10
      }(eU), Math.floor(function(UU, jU) {
        return Math.max(0, UU) + (KU() ? Math.max(0, jU) : 0)
      }(UU, jU) / 5))
    }

    function eF(UU, jU, eU) {
      const nU = jF(jU, eU, UU),
        FU = uU(UU),
        OU = (FU >= 3 ? 55 : FU >= 1 ? 50 : UU >= 8 ? 45 : 30) + nU,
        pU = Math.max(100 + nU, 2 * OU);
      return {
        arcDamage: OU,
        arcPierce: UU >= 7 ? 2 : 1,
        arcChain: UU >= 10,
        barrierMax: (FU >= 4 ? 100 : FU >= 2 ? 90 : UU >= 9 ? 80 : UU >= 6 ? 60 : 40) + 5 * nU,
        barrierRegenPerS: FU >= 5 ? 20 : UU >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * nU,
        novaShieldRegenPerS: 32,
        bladeDamage: pU,
        bladePunch: Math.round(.5 * pU),
        forgeRank: nU
      }
    }
    const nF = {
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
    var FF = eU(39397),
      OF = eU(4383),
      pF = eU(4375),
      KF = eU(15),
      TF = eU(2228),
      wF = eU(1414),
      qF = eU(1424),
      uF = eU(1406),
      AF = eU.n(uF);

    function lF(UU) {
      return !0 === UU.field
    }
    const JF = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function WF(UU) {
      return JF.has(UU) ? `buildAFactory2Game:itemPlural_${(0,QU.Fd)(UU)}` : null
    }
    var aF = eU(1527),
      zF = eU(1899),
      fF = eU(2841),
      tF = eU(2648),
      HF = eU(1911),
      DF = eU(42564),
      RF = eU(22),
      LF = eU(42556),
      SF = eU(46763);
    const cF = "baf2QuestView",
      NF = "baf2PlayerY",
      XF = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class oF {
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
      set(UU, jU) {
        var eU, nU, FU, OU, pU, KU, TU, wU;
        const qU = JSON.stringify(UU.baf2QuestName) === JSON.stringify(this.view.name),
          uU = new Set(this.view.rows.filter((UU => UU.done)).map((UU => UU.id))),
          AU = new Set(this.view.rows.filter((UU => UU.justFinished)).map((UU => UU.id))),
          lU = UU.baf2QuestSide,
          JU = null !== lU && !0 === UU.baf2QuestSideFocus;
        let WU = !1,
          aU = 0;
        const zU = UU.baf2QuestSteps.map((UU => {
            const jU = hF(UU, XF.has(UU[0]) ? UU[0] : "" + aU++),
              eU = qU && jU.done && !uU.has(jU.id);
            return jU.justFinished = eU || qU && jU.done && AU.has(jU.id), WU ||= eU, jU
          })),
          fU = GF(zU);
        fU >= 0 && !JU && (zU[fU].current = !0);
        const tU = !qU && null !== UU.baf2QuestName,
          HU = JSON.stringify(lU && [lU[0], lU[1]]),
          DU = HU === JSON.stringify(null !== (eU = null === (nU = this.view.side) || void 0 === nU ? void 0 : nU.name) && void 0 !== eU ? eU : null),
          RU = null !== lU && !this.sidesSeen.has(HU);
        RU && this.sidesSeen.add(HU), this.serverTutorial = null !== (FU = UU.baf2QuestTutorial) && void 0 !== FU ? FU : "on", (null !== (OU = UU.baf2QuestTutorialSeq) && void 0 !== OU ? OU : 0) >= this.pickSeq && this.endPick();
        const LU = !qU || !DU || UU.baf2QuestTier !== this.view.tier;
        this.view = {
          name: UU.baf2QuestName,
          rows: zU,
          reward: UU.baf2QuestReward,
          goal: UU.baf2QuestGoal,
          pulse: this.view.pulse + (WU || tU ? 1 : 0),
          itemNames: jU,
          side: lU && {
            name: [lU[0], lU[1]],
            row: {
              ...hF(lU[2], "side"),
              current: JU
            },
            goal: null !== (pU = lU[3]) && void 0 !== pU ? pU : null
          },
          sideCameUpAt: RU ? Date.now() : this.view.sideCameUpAt,
          tier: UU.baf2QuestTier,
          core: UU.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (KU = UU.baf2QuestAlso) && void 0 !== KU ? KU : [],
          depth: null !== (TU = UU.baf2QuestDepth) && void 0 !== TU ? TU : null,
          tutorial: null !== (wU = this.pickedTutorial) && void 0 !== wU ? wU : this.serverTutorial,
          tutorialKnown: !0
        }, this.Au(), WU && this.scheduleClear(), LU && this.requestBook()
      }
      setTutorial(UU) {
        return this.endPick(), this.pickedTutorial = UU, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Au()
        }), SF.c), this.view = {
          ...this.view,
          tutorial: UU
        }, this.Au(), this.pickSeq
      }
      onPlayerY(UU) {
        const jU = Math.floor(UU);
        jU !== this.playerY && (this.playerY = jU, this.view.depth && RF.m.Au(NF, jU))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(UU) {
        this.view = {
          ...this.view,
          chapters: UU.baf2BookChapters
        }, this.Au()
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
          }, this.Au()
        }), 2400)
      }
      Au() {
        RF.m.Au(cF, this.view, !0)
      }
    }

    function EF(UU, jU) {
      return UU.sideCameUpAt > 0 && jU - UU.sideCameUpAt < 2400
    }

    function BF(UU) {
      return (null === UU.name || ZF(UU)) && null === UU.side && null !== UU.chapters
    }

    function ZF(UU) {
      var jU;
      return "quest_forgeOngoing" === (null === (jU = UU.name) || void 0 === jU ? void 0 : jU[0])
    }

    function rF(UU) {
      return UU.filter((UU => !XF.has(UU.key)))
    }

    function YF(UU) {
      return UU.key.startsWith("stepCraft")
    }

    function IF(UU, jU) {
      const eU = new Set,
        nU = UU.side ? [...UU.rows, UU.side.row] : UU.rows;
      for (const OU of nU)
        if (!OU.done) {
          !OU.item || jU && !YF(OU) || eU.add(OU.item);
          for (const [UU, jU, nU] of null !== (FU = OU.chips) && void 0 !== FU ? FU : []) {
            var FU;
            jU < nU && eU.add(UU)
          }
        } return eU
    }

    function GF(UU) {
      const jU = UU.findIndex((UU => !UU.done && !UU.away));
      return jU >= 0 ? jU : UU.findIndex((UU => !UU.done))
    }

    function hF(UU, jU) {
      let [eU, nU, FU, OU, pU, KU, TU, wU, qU, uU] = UU;
      return {
        id: jU,
        key: eU,
        params: nU,
        item: FU,
        amount: OU,
        total: pU,
        done: KU,
        chips: null !== TU && void 0 !== TU ? TU : null,
        current: !1,
        away: !0 === wU,
        madeFor: null !== qU && void 0 !== qU ? qU : [],
        also: null !== uU && void 0 !== uU ? uU : [],
        justFinished: !1
      }
    }
    const VF = "baf2QuestItems",
      yF = new Set;
    let iF = new Set,
      gF = null;

    function QF(UU) {
      var jU;
      const eU = EU(UU.tutorial),
        nU = eU ? IF(UU, !0) : yF;
      "inventory" === (null === (jU = wF.d.topDialog()) || void 0 === jU ? void 0 : jU.menu) ? (gF = null, (0, LF.t)(nU)) : gF = nU;
      const FU = eU ? IF(UU, !1) : yF;
      (0, DF.b)(FU, iF) || (iF = FU, RF.m.Au(VF, iF))
    }

    function CF() {
      const UU = RF.m.subscribe(cF, QF),
        jU = RF.m.subscribe("appManagerUpdated|menuStack", (UU => {
          "inventory" === (0, qF.n)(UU) && (() => {
            if (gF) {
              const UU = gF;
              gF = null, (0, LF.t)(UU)
            }
          })()
        }));
      return () => {
        RF.m.unsubscribe(UU), RF.m.unsubscribe(jU)
      }
    }

    function mF() {
      return (0, HF.b)(VF, (() => iF))
    }
    var kF = eU(66560);
    const sF = [{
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

    function bF(UU, jU) {
      return [`Deposit Seed (${UU})`, {
        item: xj[`${UU} Deposit`],
        amount: jU
      }]
    }
    const MF = Object.fromEntries([bF("Coal", 8), bF("Iron", 8), bF("Copper", 8), bF("Gold", 6), bF("Voltite", 4), bF("Uranium", 4)]),
      xF = "Relay Coil",
      vF = new Map;

    function PF(UU) {
      let jU = vF.get(UU);
      if (!jU) {
        const eU = Math.max(1, UU);
        jU = sF.filter((UU => {
          var jU;
          return eU >= UU.fromTier && eU <= (null !== (jU = UU.untilTier) && void 0 !== jU ? jU : 1 / 0)
        })).map((UU => UU.later && eU >= UU.later.tier ? {
          ...UU,
          weight: UU.later.weight
        } : UU)), vF.set(UU, jU)
      }
      return jU
    }

    function dF(UU) {
      return PF(UU).some((UU => {
        let {
          item: jU
        } = UU;
        return jU === xF
      }))
    }

    function UO(UU, jU) {
      var eU, nU;
      const FU = null !== (eU = null === (nU = sF.find((jU => jU.item === UU))) || void 0 === nU ? void 0 : nU.amount) && void 0 !== eU ? eU : 1;
      return jU && UU === xF ? 2 * FU : FU
    }

    function jO(UU) {
      return UU.startsWith("Deposit Seed (")
    }

    function eO(UU, jU) {
      const eU = PF(UU);
      return jU ? eU.filter((UU => jU(UU.item))) : eU
    }

    function nO(UU) {
      return UU.reduce(((UU, jU) => UU + jU.weight), 0)
    }

    function FO(UU, jU) {
      const eU = eO(UU, jU),
        nU = nO(eU);
      return eU.map((UU => ({
        find: UU,
        chance: UU.weight / nU
      })))
    }
    const OO = 6e4,
      pO = new Intl.NumberFormat("en-US");

    function KO(UU, jU) {
      const eU = UU >= 10 ? Math.round(UU) : Math.round(10 * UU) / 10;
      return 0 === eU ? "0" : `${jU}${pO.format(eU)}`
    }

    function TO(UU) {
      return UU < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? pO.format(UU) : UU < 1e6 ? `${UU<1e5?Math.floor(UU/100)/10:Math.floor(UU/1e3)}k` : Math.floor(UU / 1e5) / 10 + "M"
    }

    function wO(UU) {
      return UU < 0 ? "\u2212" + -UU : String(UU)
    }

    function qO(UU, jU) {
      const eU = Math.max(1, Math.round(jU));
      if (eU < 60) return UU("buildAFactory2Game:durationSeconds", {
        seconds: String(eU)
      });
      const nU = Math.round(eU / 60);
      if (nU < 60) return UU("buildAFactory2Game:durationMinutes", {
        minutes: String(nU)
      });
      const FU = String(Math.floor(nU / 60));
      return nU % 60 === 0 ? UU("buildAFactory2Game:durationWholeHours", {
        hours: FU
      }) : UU("buildAFactory2Game:durationHours", {
        hours: FU,
        minutes: String(nU % 60)
      })
    }
    var uO = eU(66567),
      AO = eU(1435);

    function lO(UU, jU) {
      return null !== UU && UU > jU + 1
    }

    function JO(UU) {
      const jU = 100 * UU;
      return String(jU <= 0 || jU >= 1 ? Math.round(jU) : Math.max(.1, Math.round(10 * jU) / 10))
    }

    function WO(UU) {
      let {
        item: jU,
        amount: eU
      } = UU;
      return (0, AO.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, AO.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, AO.jsx)(fF.c, {
            itemName: jU,
            amount: 0
          })
        }), eU > 1 && (0, AO.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", eU]
        })]
      })
    }

    function aO(UU) {
      let {
        label: jU,
        names: eU
      } = UU;
      const [FU, OU] = (0, nU.useState)(!1), pU = eU.join(" / ");
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: pU,
          "aria-expanded": FU,
          onClick: () => {
            OU(!FU)
          },
          children: jU
        }), FU && (0, AO.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: pU
        })]
      })
    }

    function zO(UU) {
      let {
        tier: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)(), {
        key: nU,
        params: FU
      } = lU(jU, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), OU = eU(`buildAFactory2Game:${nU}`, FU);
      return (0, AO.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, AO.jsx)(zF.c, {
          name: "lock"
        }), OU]
      })
    }
    const fO = (0, nU.createContext)(null);

    function tO() {
      const {
        t: UU
      } = (0, aF.P)(), jU = (0, nU.useContext)(fO);
      return (0, nU.useEffect)((() => null === jU || void 0 === jU ? void 0 : jU()), [jU]), (0, AO.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: UU("buildAFactory2Game:recipeForQuest"),
        "aria-label": UU("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function HO(UU) {
      let {
        title: jU,
        count: eU,
        children: FU,
        startOpen: OU = !0
      } = UU;
      const {
        t: pU
      } = (0, aF.P)(), [KU, TU] = (0, nU.useState)((() => OU && !(0, uO.b)())), [wU, qU] = (0, nU.useState)(0), uU = (0, nU.useCallback)((() => (qU((UU => UU + 1)), () => {
        qU((UU => UU - 1))
      })), []);
      return (0, AO.jsxs)("div", {
        className: AF()("Baf2Recipes", {
          Open: KU
        }),
        children: [(0, AO.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            TU(!KU)
          },
          "aria-expanded": KU,
          children: [pU("buildAFactory2Game:recipesToggle", {
            title: jU,
            count: String(eU)
          }), (0, AO.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: KU ? "\u25be" : "\u25b8"
          })]
        }), KU && (0, AO.jsxs)(fO.Provider, {
          value: uU,
          children: [(0, AO.jsx)("ul", {
            className: "Baf2RecipeList",
            children: FU
          }), wU > 0 && (0, AO.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, AO.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), pU("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const DO = "buildAFactory2Game:",
      RO = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const LO = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      SO = {
        "Uranium Grit": OU,
        "Raw Uranium": OU
      };

    function cO(UU) {
      var jU;
      return null !== (jU = SO[UU]) && void 0 !== jU ? jU : Math.max(nj(UU), LO[UU] ? nj(LO[UU]) : 1, function(UU) {
        const jU = FU.findIndex((jU => jU.cost.some((jU => jU.item === UU))));
        return jU > OU ? jU : 1
      }(UU))
    }

    function NO(UU, jU) {
      return XO(jU) ? cO(jU) : function(UU) {
        if (RO.has(UU)) return 1;
        const jU = FU.findIndex((jU => jU.newDeposits.some((jU => {
          let {
            block: eU
          } = jU;
          return eU === UU
        }))));
        return jU < 0 ? 1 : jU + 1
      }(UU)
    }

    function XO(UU) {
      return UU in SO || uU(cO(UU)) > 0
    }

    function oO(UU, jU) {
      return ij(UU, {
        coupled: !1,
        taught: null,
        atomic: KU() && jU >= 11
      }).recipes
    }

    function EO(UU, jU) {
      const eU = AU(UU, jU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uU(UU) > 0);
      return "open" === eU || "locked" === eU
    }

    function BO(UU, jU) {
      return UU.map(((UU, eU) => ({
        value: UU,
        idx: eU,
        tier: jU(UU)
      }))).sort(((UU, jU) => UU.tier - jU.tier || UU.idx - jU.idx)).map((UU => {
        let {
          value: jU
        } = UU;
        return jU
      }))
    }

    function ZO(UU, jU, eU) {
      const nU = AU(UU, jU);
      if ("hidden" === nU || "open" === nU) return null;
      if ("teaser" === nU) return {
        tag: {
          translationKey: `${DO}${eU?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${DO}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const FU = lU(UU, {
          tier: eU ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        OU = lU(UU, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${DO}${FU.key}`,
          params: FU.params
        },
        reason: {
          translationKey: `${DO}${OU.key}`,
          params: OU.params
        }
      }
    }

    function rO(UU) {
      return !jO(UU)
    }

    function YO(UU) {
      let {
        seconds: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)();
      return (0, AO.jsx)(HO, {
        title: eU("buildAFactory2Game:recipesCuts", {
          seconds: jU
        }),
        count: 1,
        children: (0, AO.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, AO.jsx)(WO, {
            item: "Maple Sapling",
            amount: 1
          }), (0, AO.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, AO.jsx)(WO, {
            item: "Maple Log",
            amount: 1
          }), (0, AO.jsx)("span", {
            className: "Baf2RecipeName",
            children: eU("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function IO(UU) {
      let {
        fertilised: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)();
      return (0, AO.jsxs)(HO, {
        title: eU("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, AO.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, AO.jsx)(WO, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, AO.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, AO.jsx)(WO, {
            item: "Wheat",
            amount: 1
          }), (0, AO.jsx)(WO, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, AO.jsx)("span", {
            className: "Baf2RecipeName",
            children: eU("buildAFactory2Game:recipeField")
          })]
        }), (0, AO.jsxs)("li", {
          className: AF()("Baf2Recipe", {
            InUse: jU
          }),
          children: [(0, AO.jsx)(WO, {
            item: "Fertiliser",
            amount: 1
          }), (0, AO.jsx)("span", {
            className: "Baf2RecipeName",
            children: eU("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function GO(UU) {
      let {
        tier: jU,
        seconds: eU
      } = UU;
      const {
        t: nU
      } = (0, aF.P)(), FU = function(UU) {
        return UU >= 5 ? lj : Aj
      }(jU);
      return (0, AO.jsx)(HO, {
        title: nU("buildAFactory2Game:recipesBringsUp", {
          seconds: eU
        }),
        count: FU.length,
        children: FU.map((UU => {
          let {
            item: jU,
            chance: eU
          } = UU;
          return (0, AO.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, AO.jsx)(WO, {
              item: jU,
              amount: 1
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, kF.f)(nU, jU)
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: nU("buildAFactory2Game:recipeChance", {
                percent: JO(eU)
              })
            })]
          }, jU)
        }))
      })
    }

    function hO(UU) {
      let {
        tier: jU,
        seconds: eU,
        noSeeds: nU,
        doubleRelay: FU
      } = UU;
      const {
        t: OU
      } = (0, aF.P)(), pU = mF(), KU = FO(jU, nU ? rO : void 0), TU = nU && FO(jU).length > KU.length, wU = dF(jU);
      return (0, AO.jsxs)(HO, {
        title: OU("buildAFactory2Game:recipesRecycles", {
          seconds: eU
        }),
        count: KU.length,
        children: [KU.map((UU => {
          let {
            find: jU,
            chance: eU
          } = UU;
          return (0, AO.jsxs)("li", {
            className: "Baf2Recipe",
            children: [pU.has(jU.item) && (0, AO.jsx)(tO, {}), (0, AO.jsx)(WO, {
              item: jU.item,
              amount: UO(jU.item, FU)
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, kF.f)(OU, jU.item)
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: OU("buildAFactory2Game:recipeChance", {
                percent: JO(eU)
              })
            })]
          }, jU.item)
        })), TU && (0, AO.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, AO.jsx)("span", {
            className: "Baf2RecipeName",
            children: OU("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), wU && (0, AO.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, AO.jsx)("span", {
            className: "Baf2RecipeName",
            children: OU("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function VO(UU) {
      let {
        tier: jU,
        seconds: eU
      } = UU;
      const {
        t: nU
      } = (0, aF.P)(), FU = Object.entries(MF).filter((UU => {
        let [, {
          item: eU
        }] = UU;
        return EO(cO(eU), jU, XO(eU))
      }));
      return (0, AO.jsx)(HO, {
        title: nU("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: eU
        }),
        count: FU.length,
        children: FU.map((UU => {
          let [jU, {
            item: eU,
            amount: FU
          }] = UU;
          return (0, AO.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, AO.jsx)(WO, {
              item: jU,
              amount: 1
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, AO.jsx)(WO, {
              item: eU,
              amount: FU
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, kF.f)(nU, eU)
            })]
          }, jU)
        }))
      })
    }

    function yO(UU) {
      let {
        tier: jU,
        seconds: eU
      } = UU;
      const {
        t: nU
      } = (0, aF.P)(), FU = mF(), OU = BO(Object.entries(xj).filter((UU => {
        let [eU, nU] = UU;
        return EO(NO(eU, nU), jU, XO(nU))
      })), (UU => {
        let [jU, eU] = UU;
        return NO(jU, eU)
      }));
      return (0, AO.jsx)(HO, {
        title: nU("buildAFactory2Game:recipesDigs", {
          seconds: eU
        }),
        count: OU.length,
        children: OU.map((UU => {
          let [eU, OU] = UU;
          const pU = NO(eU, OU),
            KU = pU > jU ? pU : null,
            TU = vj[eU],
            wU = null === KU && FU.has(OU);
          return (0, AO.jsxs)("li", {
            className: AF()("Baf2Recipe", {
              Locked: null !== KU,
              Far: lO(KU, jU)
            }),
            children: [wU && (0, AO.jsx)(tO, {}), (0, AO.jsx)(WO, {
              item: eU,
              amount: 1
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, AO.jsx)(WO, {
              item: OU,
              amount: 1
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, kF.f)(nU, OU)
            }), void 0 !== TU && (0, AO.jsx)("span", {
              className: "Baf2RecipeMore",
              children: nU("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / TU)
              })
            }), null !== KU && (0, AO.jsx)(zO, {
              tier: KU
            })]
          }, eU)
        }))
      })
    }

    function iO(UU) {
      var jU;
      let {
        def: eU,
        seconds: nU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)();
      return (0, AO.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, AO.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (jU = eU.fuels) && void 0 !== jU ? jU : []).map((UU => (0, AO.jsx)(WO, {
            item: UU,
            amount: 1
          }, UU))), (0, AO.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, AO.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, AO.jsx)(zF.c, {
              name: "bolt"
            }), FU("buildAFactory2Game:recipePower", {
              power: Fj(eU.powerMade),
              seconds: nU
            })]
          })]
        })
      })
    }

    function gO(UU) {
      let {
        def: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)();
      return (0, AO.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, AO.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, AO.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, AO.jsx)(zF.c, {
              name: "bolt"
            }), eU("buildAFactory2Game:recipeMixer", {
              cryo: KO((0, Oj.G)(jU, jU.cryoMade), "")
            })]
          })
        })
      })
    }

    function QO(UU) {
      let {
        def: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)();
      return (0, AO.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, AO.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, AO.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, AO.jsx)(zF.c, {
              name: "bolt"
            }), eU("buildAFactory2Game:recipeCondenser", {
              power: KO((0, Oj.G)(jU, jU.powerPerOp), ""),
              water: KO((0, Oj.G)(jU, jU.fluidMade), "")
            })]
          })
        })
      })
    }

    function CO(UU) {
      let {
        kind: jU,
        def: eU,
        input: nU,
        tier: FU,
        noSeeds: OU = !1,
        doubleRelay: pU = !1
      } = UU;
      const KU = String(eU.opMs / 1e3);
      return kj(eU) ? (0, AO.jsx)(YO, {
        seconds: KU
      }) : eU.field ? (0, AO.jsx)(IO, {
        fertilised: null !== nU
      }) : eU.table ? (0, AO.jsx)(GO, {
        tier: FU,
        seconds: KU
      }) : eU.recycles ? (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)(hO, {
          tier: FU,
          seconds: KU,
          noSeeds: OU,
          doubleRelay: pU
        }), (0, AO.jsx)(VO, {
          tier: FU,
          seconds: KU
        })]
      }) : mj(eU) ? (0, AO.jsx)(yO, {
        tier: FU,
        seconds: KU
      }) : void 0 !== eU.fluidMade ? (0, AO.jsx)(QO, {
        def: eU
      }) : void 0 !== eU.cryoMade ? (0, AO.jsx)(gO, {
        def: eU
      }) : void 0 !== eU.powerMade ? (0, AO.jsx)(iO, {
        def: eU,
        seconds: KU
      }) : (0, AO.jsx)(mO, {
        kind: jU,
        input: nU,
        tier: FU,
        seconds: KU
      })
    }

    function mO(UU) {
      let {
        kind: jU,
        input: eU,
        tier: nU,
        seconds: FU
      } = UU;
      const {
        t: OU
      } = (0, aF.P)(), pU = mF(), KU = BO(function(UU) {
        const jU = new Map;
        for (const FU of UU) {
          var eU, nU;
          const UU = [FU.output, FU.outputAmount, FU.inputAmount, null === (eU = FU.bonus) || void 0 === eU ? void 0 : eU.item, null === (nU = FU.bonus) || void 0 === nU ? void 0 : nU.chance].join("|"),
            OU = jU.get(UU);
          OU ? OU.inputs.push(FU.input) : jU.set(UU, {
            inputs: [FU.input],
            inputAmount: FU.inputAmount,
            output: FU.output,
            outputAmount: FU.outputAmount,
            bonus: FU.bonus
          })
        }
        return [...jU.values()]
      }(oO(jU, nU).filter(Ue)), (UU => cO(UU.output))).filter((UU => EO(cO(UU.output), nU, XO(UU.output))));
      return (0, AO.jsx)(HO, {
        title: OU("buildAFactory2Game:recipesEach", {
          seconds: FU
        }),
        count: KU.length,
        children: KU.map((UU => {
          const jU = null !== eU && UU.inputs.includes(eU),
            FU = UU.inputs.length > 3 ? [jU ? eU : UU.inputs[0]] : UU.inputs,
            KU = cO(UU.output) > nU ? cO(UU.output) : null,
            TU = null === KU && pU.has(UU.output);
          return (0, AO.jsxs)("li", {
            className: AF()("Baf2Recipe", {
              InUse: jU,
              Locked: null !== KU,
              Far: lO(KU, nU)
            }),
            children: [TU && (0, AO.jsx)(tO, {}), FU.map(((jU, eU) => (0, AO.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [eU > 0 && (0, AO.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, AO.jsx)(WO, {
                item: jU,
                amount: UU.inputAmount
              })]
            }, jU))), FU.length < UU.inputs.length && (0, AO.jsx)(aO, {
              label: OU("buildAFactory2Game:recipeMore", {
                count: String(UU.inputs.length - FU.length)
              }),
              names: UU.inputs.filter((UU => !FU.includes(UU))).map((UU => (0, kF.f)(OU, UU)))
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, AO.jsx)(WO, {
              item: UU.output,
              amount: UU.outputAmount
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, kF.f)(OU, UU.output)
            }), UU.bonus && (0, AO.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [OU("buildAFactory2Game:recipeBonus", {
                percent: JO(UU.bonus.chance)
              }), (0, AO.jsx)(WO, {
                item: UU.bonus.item,
                amount: 1
              })]
            }), null !== KU && (0, AO.jsx)(zO, {
              tier: KU
            })]
          }, `${UU.output}|${UU.inputs[0]}`)
        }))
      })
    }

    function kO(UU) {
      let {
        taught: jU,
        tier: eU
      } = UU;
      const {
        t: nU
      } = (0, aF.P)(), FU = mF(), OU = BO(Object.values(Vj), (UU => UU.tier)).filter((UU => EO(UU.tier, eU)));
      return (0, AO.jsx)(HO, {
        title: nU("buildAFactory2Game:benchCanMake"),
        count: OU.length,
        startOpen: !1,
        children: OU.map((UU => {
          const OU = UU.tier > eU,
            pU = !OU && FU.has(UU.output);
          return (0, AO.jsxs)("li", {
            className: AF()("Baf2Recipe", {
              InUse: UU.output === jU,
              Locked: OU,
              Far: lO(OU ? UU.tier : null, eU)
            }),
            children: [pU && (0, AO.jsx)(tO, {}), (0, AO.jsx)(WO, {
              item: UU.output,
              amount: UU.outputAmount
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, kF.f)(nU, UU.output)
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), UU.inputs.map((UU => (0, AO.jsx)(WO, {
              item: UU.item,
              amount: UU.amount
            }, UU.item))), OU && (0, AO.jsx)(zO, {
              tier: UU.tier
            })]
          }, UU.output)
        }))
      })
    }
    var sO, bO, MO, xO, vO;
    const PO = Lj.Generator,
      dO = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Up = 1e3 * (null !== (sO = PO.powerMade) && void 0 !== sO ? sO : 0) / PO.opMs,
      jp = Math.min(...(null !== (bO = PO.fuels) && void 0 !== bO ? bO : []).map((UU => Mj[UU]))) / 1e3,
      ep = Lj["Volt Engine"],
      np = 1e3 * (null !== (MO = ep.powerMade) && void 0 !== MO ? MO : 0) / ep.opMs,
      Fp = Mj[null !== (xO = null === (vO = ep.fuels) || void 0 === vO ? void 0 : vO[0]) && void 0 !== xO ? xO : ""] / 1e3;

    function Op(UU) {
      let {
        item: jU,
        label: eU,
        value: nU,
        note: FU,
        dim: OU
      } = UU;
      return (0, AO.jsxs)("li", {
        className: AF()("Baf2PowerRow", {
          Dim: OU
        }),
        children: [(0, AO.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, AO.jsx)(fF.c, {
            itemName: jU,
            amount: 0
          })
        }), (0, AO.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, AO.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: eU
          }), FU && (0, AO.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: FU
          })]
        }), (0, AO.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: nU
        })]
      })
    }

    function pp(UU, jU, eU, nU) {
      var FU;
      const OU = void 0 === nU ? Lj[UU] : function(UU, jU) {
          if (null === jU) return UU;
          let eU = Uj.get(jU);
          return eU || (eU = {
            ...UU,
            powerPerOp: dU(UU, jU),
            farmMob: jU
          }, Uj.set(jU, eU)), eU
        }(Lj[UU], nU),
        pU = jU && OU.couplable ? Zj(OU, eU) : OU;
      return 1e3 * (null !== (FU = pU.powerPerOp) && void 0 !== FU ? FU : 0) / pU.opMs
    }

    function Kp(UU) {
      var jU, eU, nU, FU, OU, pU, KU, TU;
      let {
        message: wU
      } = UU;
      const {
        t: qU
      } = (0, aF.P)(), uU = (UU, jU) => qU("buildAFactory2Game:powerPerSecond", {
        rate: KO(UU, jU)
      }), [AU, lU] = wU.baf2PowerGenerators, JU = wU.baf2PowerGeneratorFuel, WU = wU.baf2PowerSunPanels, aU = null !== (jU = wU.baf2PowerSunShare) && void 0 !== jU ? jU : 1, zU = wU.baf2PowerVaults, fU = wU.baf2PowerUsers, [tU, HU] = null !== (eU = wU.baf2PowerEngines) && void 0 !== eU ? eU : [0, 0], DU = null !== (nU = wU.baf2PowerEngineCells) && void 0 !== nU ? nU : 0, RU = null !== (FU = wU.baf2PowerPads) && void 0 !== FU ? FU : 0, LU = null !== (OU = wU.baf2PowerCharge) && void 0 !== OU ? OU : 0, [SU, cU] = null !== (pU = wU.baf2PowerReactors) && void 0 !== pU ? pU : [0, 0], [NU, XU] = null !== (KU = wU.baf2PowerBatteries) && void 0 !== KU ? KU : [0, 0];
      let oU = qU("buildAFactory2Game:powerEngineCells", {
        amount: String(DU)
      });
      DU > 0 && HU > 0 && (oU = qU("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(DU),
        time: qO(qU, DU * Fp / HU)
      }));
      let EU = qU("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(JU)
      });
      JU > 0 && lU > 0 && (EU = qU("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(JU),
        time: qO(qU, JU * jp / lU)
      }));
      const BU = AU + tU + WU + SU;
      return (0, AO.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, AO.jsxs)("section", {
          children: [(0, AO.jsxs)("h3", {
            children: [qU("buildAFactory2Game:powerMaking"), (0, AO.jsx)("span", {
              children: uU(wU.baf2PowerMadePerS, "+")
            })]
          }), (0, AO.jsxs)("ul", {
            children: [0 === BU && (0, AO.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: qU("buildAFactory2Game:powerNoMakers")
            }), AU > 0 && (0, AO.jsx)(Op, {
              item: "Generator",
              label: `${(0,kF.f)(qU,"Generator")} \xd7${AU}`,
              note: `${qU("buildAFactory2Game:powerRunning",{amount:String(lU)})} \xb7 ${EU}`,
              value: uU(lU * Up, "+"),
              dim: 0 === lU
            }), tU > 0 && (0, AO.jsx)(Op, {
              item: "Volt Engine",
              label: `${(0,kF.f)(qU,"Volt Engine")} \xd7${tU}`,
              note: `${qU("buildAFactory2Game:powerRunning",{amount:String(HU)})} \xb7 ${oU}`,
              value: uU(HU * np, "+"),
              dim: 0 === HU
            }), WU > 0 && (0, AO.jsx)(Op, {
              item: "Solar Panel",
              label: `${(0,kF.f)(qU,"Solar Panel")} \xd7${WU}`,
              note: qU(aU < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: uU(4 * WU * aU, "+")
            }), SU > 0 && (0, AO.jsx)(Op, {
              item: "Reactor Frame",
              label: `${qU("buildAFactory2Game:powerReactors")} \xd7${SU}`,
              note: qU("buildAFactory2Game:powerRunning", {
                amount: String(cU)
              }),
              value: uU(null !== (TU = wU.baf2PowerReactorPerS) && void 0 !== TU ? TU : 0, "+"),
              dim: 0 === cU
            })]
          })]
        }), (0, AO.jsxs)("section", {
          children: [(0, AO.jsxs)("h3", {
            children: [qU("buildAFactory2Game:powerStorage"), (0, AO.jsx)("span", {
              children: Fj(wU.baf2PowerCap)
            })]
          }), (zU > 0 || NU > 0) && (0, AO.jsxs)("ul", {
            children: [zU > 0 && (0, AO.jsx)(Op, {
              item: "Charge Vault",
              label: `${(0,kF.f)(qU,"Charge Vault")} \xd7${zU}`,
              value: `+${Fj(8e3*zU)}`
            }), NU > 0 && (0, AO.jsx)(Op, {
              item: "Battery Cell",
              label: `${qU("buildAFactory2Game:powerBatteries")} \xd7${NU}`,
              value: `+${Fj(XU)}`
            })]
          })]
        }), (0, AO.jsxs)("section", {
          children: [(0, AO.jsxs)("h3", {
            children: [qU("buildAFactory2Game:powerUsing"), (0, AO.jsx)("span", {
              children: uU(wU.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, AO.jsxs)("ul", {
            children: [0 === fU.length && 0 === RU && 0 === LU && (0, AO.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: qU("buildAFactory2Game:powerNoUsers")
            }), fU.map((UU => {
              let [jU, eU, nU, FU, OU = 1, pU] = UU, KU = eU ? qU(dO[OU - 1], {
                name: (0, kF.f)(qU, jU)
              }) : (0, kF.f)(qU, jU);
              return void 0 !== pU && (KU = qU("buildAFactory2Game:powerFarmName", {
                name: KU,
                mob: qU(xU(pU))
              })), (0, AO.jsx)(Op, {
                item: jU,
                label: `${KU} \xd7${nU}`,
                note: qU("buildAFactory2Game:powerRunning", {
                  amount: String(FU)
                }),
                value: FU > 0 ? uU(FU * pp(jU, eU, OU, pU), "\u2212") : qU("buildAFactory2Game:powerIdle"),
                dim: 0 === FU
              }, `${jU}|${eU}|${OU}|${pU}`)
            })), RU > 0 && (0, AO.jsx)(Op, {
              item: "Charging Pad",
              label: `${(0,kF.f)(qU,"Charging Pad")} \xd7${RU}`,
              value: qU("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), LU > 0 && (0, AO.jsx)(Op, {
              item: "Homestead Core",
              label: qU("buildAFactory2Game:powerCharge"),
              value: uU(LU, "\u2212")
            }), wU.baf2PowerStarved > 0 && (0, AO.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, AO.jsx)(zF.c, {
                name: "triangle-exclamation"
              }), qU("buildAFactory2Game:powerStarved", {
                amount: String(wU.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Tp = eU(7146),
      wp = eU(1979),
      qp = eU(6818);
    class Ap extends qp.d {}

    function lp(UU, jU) {
      const eU = () => {
          const eU = UU.get();
          if (!eU || !jU) return eU;
          const [nU, FU, OU] = eU.baf2PowerAt;
          return nU === jU[0] && FU === jU[1] && OU === jU[2] ? eU : null
        },
        [FU, OU] = (0, nU.useState)(eU);
      return (0, nU.useEffect)((() => (OU(eU()), UU.subscribe((() => {
        OU(eU())
      })))), [UU, ...null !== jU && void 0 !== jU ? jU : []]), FU
    }

    function Jp(UU) {
      return {
        stored: UU.baf2PowerStored,
        cap: UU.baf2PowerCap,
        madePerS: UU.baf2PowerMadePerS,
        usedPerS: UU.baf2PowerUsedPerS
      }
    }

    function Wp(UU) {
      let {
        stored: jU,
        cap: eU
      } = UU;
      return (0, AO.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, AO.jsx)("div", {
          style: {
            width: `${Math.min(100,100*jU/Math.max(1,eU))}%`
          }
        })
      })
    }

    function ap(UU) {
      let {
        figures: jU,
        labelled: eU = !1
      } = UU;
      const {
        t: nU
      } = (0, aF.P)(), FU = jU.madePerS - jU.usedPerS, {
        text: OU,
        draining: pU
      } = function(UU, jU) {
        let {
          stored: eU,
          cap: nU,
          madePerS: FU,
          usedPerS: OU
        } = jU;
        const pU = FU - OU;
        return eU >= nU ? {
          text: UU("buildAFactory2Game:powerFull"),
          draining: !1
        } : pU > .05 ? {
          text: UU("buildAFactory2Game:powerFullIn", {
            time: qO(UU, (nU - eU) / pU)
          }),
          draining: !1
        } : pU < -.05 ? {
          text: UU("buildAFactory2Game:powerEmptyIn", {
            time: qO(UU, eU / -pU)
          }),
          draining: !0
        } : {
          text: UU("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(nU, jU);
      return (0, AO.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, AO.jsx)(Wp, {
          stored: jU.stored,
          cap: jU.cap
        }), (0, AO.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, AO.jsx)("span", {
            children: nU(eU ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Fj(jU.stored),
              cap: Fj(jU.cap)
            })
          }), (0, AO.jsxs)("span", {
            className: AF()("Baf2PowerNet", {
              Draining: pU
            }),
            children: [nU("buildAFactory2Game:powerPerSecond", {
              rate: KO(Math.abs(FU), FU < 0 ? "\u2212" : "+")
            }), " \xb7 ", OU]
          })]
        })]
      })
    }

    function zp(UU) {
      let {
        stored: jU,
        cap: eU,
        rates: nU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)();
      return nU ? (0, AO.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, AO.jsx)(ap, {
          figures: {
            stored: jU,
            cap: eU,
            madePerS: nU[0],
            usedPerS: nU[1]
          },
          labelled: !0
        })
      }) : (0, AO.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, AO.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, AO.jsx)(Wp, {
            stored: jU,
            cap: eU
          }), (0, AO.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, AO.jsx)("span", {
              children: FU("buildAFactory2Game:powerStoredLabelled", {
                stored: Fj(jU),
                cap: Fj(eU)
              })
            })
          })]
        })
      })
    }

    function fp(UU) {
      let {
        store: jU,
        close: eU
      } = UU;
      const {
        t: nU
      } = (0, aF.P)(), FU = lp(jU);
      return (0, AO.jsx)(Tp.d, {
        close: eU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, AO.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              children: [(0, AO.jsx)("h2", {
                id: "baf2PowerTitle",
                children: nU("buildAFactory2Game:powerTitle")
              }), (0, AO.jsx)("p", {
                children: nU("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, AO.jsx)(wp.l, {
              onClick: eU
            })]
          }), FU && (0, AO.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, AO.jsx)(ap, {
              figures: Jp(FU)
            }), (0, AO.jsx)(Kp, {
              message: FU
            })]
          })]
        })
      })
    }

    function tp(UU) {
      var jU;
      let {
        kind: eU,
        def: FU,
        Be: OU,
        power: pU,
        stored: KU,
        cap: TU
      } = UU;
      const {
        t: wU
      } = (0, aF.P)(), qU = lp(pU, OU), [uU, AU] = (0, nU.useState)(!1);
      return (0, AO.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, AO.jsx)(CO, {
          kind: eU,
          def: FU,
          input: null,
          tier: null !== (jU = null === qU || void 0 === qU ? void 0 : qU.baf2PowerTier) && void 0 !== jU ? jU : 1
        }), (0, AO.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: wU("buildAFactory2Game:powerTitle")
        }), qU && (0, AO.jsx)(ap, {
          figures: Jp(qU)
        }), !qU && (0, AO.jsx)(zp, {
          stored: KU,
          cap: TU,
          rates: null
        }), qU && (0, AO.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            AU(!uU)
          },
          "aria-expanded": uU,
          children: wU(uU ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), qU && uU && (0, AO.jsx)(Kp, {
          message: qU
        })]
      })
    }
    class Hp {
      constructor(UU) {
        this.sendMessageToServer = UU, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(UU, jU) {
        this.sendMessageToServer(UU, jU)
      }
      sendIslandEdit(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = eU, this.send(UU, jU), this.islandEdits.count
      }
      syncIslandEdits(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: eU
        } = this, nU = jU - eU.lastAtMs < SF.c;
        eU.count = nU ? Math.max(eU.count, UU) : UU
      }
    }
    const Dp = (0, nU.createContext)(null);

    function Rp() {
      const UU = (0, nU.useContext)(Dp);
      if (!UU) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return UU
    }

    function Lp(UU, jU) {
      return null !== jU && void 0 !== jU ? jU : 1 === UU
    }

    function Sp(UU, jU) {
      return UU.every((UU => {
        var eU;
        let [nU, , FU] = UU;
        return !Lp(FU, null === (eU = jU.get(nU)) || void 0 === eU ? void 0 : eU.Wu)
      }))
    }

    function cp(UU, jU, eU) {
      if (0 === UU.size) return UU;
      const nU = new Map(UU);
      for (const [FU, OU] of UU) {
        const UU = jU.find((UU => {
          let [jU] = UU;
          return jU === FU
        }));
        (!UU || OU.Wu === (1 === UU[2]) || OU.atMs < eU) && nU.delete(FU)
      }
      return nU
    }

    function Np(UU) {
      var jU;
      let {
        Be: eU,
        input: FU,
        drops: OU,
        seconds: pU
      } = UU;
      const {
        t: KU
      } = (0, aF.P)(), TU = Rp(), [wU, qU] = (0, nU.useState)(new Map);
      (0, nU.useEffect)((() => {
        OU && qU((UU => cp(UU, OU, Date.now() - SF.c)))
      }), [OU]), (0, nU.useEffect)((() => {
        const UU = function(UU, jU) {
          let eU = null;
          for (const {
              atMs: nU
            }
            of UU.values()) eU = null === eU ? nU : Math.min(eU, nU);
          return null === eU ? null : eU + jU
        }(wU, SF.c);
        if (null === UU || !OU) return;
        const jU = setTimeout((() => {
          qU((UU => cp(UU, OU, Date.now() - SF.c)))
        }), Math.max(0, UU - Date.now()) + 1);
        return () => {
          clearTimeout(jU)
        }
      }), [wU, OU]);
      const uU = vU(FU),
        AU = null !== uU && null !== OU && Sp(OU, wU),
        lU = function(UU, jU, eU) {
          return null === UU || null === jU || Sp(jU, eU) ? 0 : sU[mU[UU]]
        }(uU, OU, wU);
      return (0, AO.jsxs)(HO, {
        title: KU("buildAFactory2Game:farmDropsTitle", {
          seconds: pU
        }),
        count: null !== (jU = null === OU || void 0 === OU ? void 0 : OU.length) && void 0 !== jU ? jU : 0,
        children: [lU > 0 && (0, AO.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: KU("buildAFactory2Game:farmDropsPower", {
            power: String(lU)
          })
        }), (null === uU || !OU) && (0, AO.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: KU("buildAFactory2Game:farmDropsEmpty")
        }), AU && (0, AO.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: KU("buildAFactory2Game:farmDropsAllVoided")
        }), null !== uU && (null === OU || void 0 === OU ? void 0 : OU.map((UU => {
          var jU;
          let [nU, FU, OU] = UU;
          const pU = FU < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            uU = Lp(OU, null === (jU = wU.get(nU)) || void 0 === jU ? void 0 : jU.Wu);
          return (0, AO.jsxs)("li", {
            className: AF()("Baf2Recipe Baf2FarmDrop", {
              Voided: !uU
            }),
            children: [(0, AO.jsx)(WO, {
              item: nU,
              amount: 1
            }), (0, AO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, kF.f)(KU, nU)
            }), (0, AO.jsx)("span", {
              className: "Baf2FarmRate",
              children: KU(pU, {
                amount: String(FU)
              })
            }), (0, AO.jsx)("button", {
              type: "button",
              className: AF()("Baf2FarmToggle SmallTextBold", {
                Kept: uU
              }),
              "aria-pressed": uU,
              onClick: () => {
                qU(new Map(wU).set(nU, {
                  Wu: !uU,
                  atMs: Date.now()
                })), TU.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [eU[0], eU[1], eU[2]],
                  baf2FarmVoidItem: nU
                })
              },
              children: KU(uU ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, nU)
        })))]
      })
    }
    var Xp;
    const op = String(null !== (Xp = Lj.Synthesizer.waterPerOp) && void 0 !== Xp ? Xp : 0);

    function Ep(UU) {
      let {
        Be: jU,
        taught: eU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)(), OU = Rp(), [pU, KU] = (0, nU.useState)(null);
      (0, nU.useEffect)((() => {
        null !== pU && eU === pU && KU(null)
      }), [pU, eU]);
      const TU = null !== pU && void 0 !== pU ? pU : eU;
      let wU = FU("buildAFactory2Game:synthPick");
      return null !== TU && (wU = FU("buildAFactory2Game:synthGrows", {
        name: (0, kF.f)(FU, TU),
        input: (0, kF.f)(FU, Jj),
        water: op
      })), (0, AO.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, AO.jsx)("div", {
          className: AF()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === TU
          }),
          children: wU
        }), (0, AO.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Wj.map(((UU, eU) => {
            const nU = (0, kF.f)(FU, UU),
              pU = UU === TU;
            return (0, AO.jsx)("li", {
              children: (0, AO.jsx)("button", {
                type: "button",
                className: AF()("Baf2SynthTile", {
                  Selected: pU
                }),
                title: nU,
                "aria-label": nU,
                "aria-pressed": pU,
                onClick: () => {
                  pU || (KU(UU), OU.send("baf2Synth", {
                    baf2SynthAt: [jU[0], jU[1], jU[2]],
                    baf2SynthChoice: eU
                  }))
                },
                children: (0, AO.jsx)(fF.c, {
                  itemName: UU,
                  amount: 0
                })
              })
            }, UU)
          }))
        })]
      })
    }
    const Bp = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Zp(UU) {
      let {
        kind: jU,
        tier: eU,
        coupled: nU,
        level: FU,
        slot: OU
      } = UU;
      const {
        t: pU
      } = (0, aF.P)(), TU = nj(cj);
      if (!nU && null !== eU && eU < TU) return (0, AO.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, AO.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, AO.jsx)(zF.c, {
            name: "lock"
          })
        }), (0, AO.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: pU("buildAFactory2Game:upgradeLocked")
        }), (0, AO.jsx)("span", {
          className: "Baf2TierTag",
          children: pU("buildAFactory2Game:tierTag", {
            tier: String(TU)
          })
        })]
      });
      const wU = function(UU, jU) {
          if (KU() && "Crusher" !== UU && null !== jU) {
            if (rp(Xj, jU)) return {
              item: Xj,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (rp(Nj, jU)) return {
              item: Nj,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: cj,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(jU, eU),
        qU = pU(nU ? Bp[FU - 1] : wU.emptyKey),
        uU = null !== eU ? function(UU, jU, eU, nU) {
          if (!KU() || !eU || "Crusher" === UU || jU < 10) return null;
          const FU = nj(Xj);
          if (nU < 3 && FU > 1 && (2 === nU || jU >= FU)) return {
            tier: FU,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const OU = nj(Nj);
          if (1 === nU && OU > 1) return {
            tier: OU,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(jU, eU, nU, FU) : null;
      return (0, AO.jsxs)("div", {
        className: AF()("Baf2UpgradeSocket", {
          Fitted: nU
        }),
        children: [(0, AO.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [nU && OU, !nU && (0, AO.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, AO.jsx)(fF.c, {
              itemName: wU.item,
              amount: 0
            })
          })]
        }), (0, AO.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, AO.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: pU("buildAFactory2Game:upgradeTitle")
          }), (0, AO.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: qU
          }), nU && FU >= 2 && "Crusher" === jU && (0, AO.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: pU("buildAFactory2Game:couplerCrusherHint")
          }), uU && null !== eU && eU < uU.tier && (0, AO.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, AO.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, AO.jsx)(zF.c, {
                name: "lock"
              })
            }), pU(uU.lockedKey), (0, AO.jsx)("span", {
              className: "Baf2TierTag",
              children: pU("buildAFactory2Game:tierTag", {
                tier: String(uU.tier)
              })
            })]
          }), uU && null !== eU && eU >= uU.tier && (0, AO.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: pU(uU.nextKey)
          })]
        })]
      })
    }

    function rp(UU, jU) {
      const eU = nj(UU);
      return eU > 1 && jU >= eU
    }
    var Yp = eU(9937);
    const Ip = (0, Oj.G)(Lj.Condenser, Lj.Condenser.fluidMade),
      Gp = .05;
    class hp extends qp.d {}

    function Vp(UU) {
      return KO(UU, "")
    }

    function yp(UU, jU, eU) {
      return UU(jU ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: eU
      })
    }

    function ip(UU, jU, eU, nU) {
      return eU <= Gp && nU <= Gp ? null : nU <= Gp || eU <= Gp ? yp(UU, jU, nU <= Gp ? KO(eU, "+") : KO(nU, "\u2212")) : UU(jU ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Vp(eU),
        used: Vp(nU)
      })
    }

    function gp(UU, jU) {
      return Math.min(100, 100 * UU / Math.max(1, jU))
    }

    function Qp(UU) {
      let {
        stored: jU,
        cap: eU,
        netPerS: nU,
        rates: FU,
        cryo: OU
      } = UU;
      const {
        t: pU
      } = (0, aF.P)(), KU = function(UU, jU, eU, nU) {
        return eU <= 0 ? UU("buildAFactory2Game:waterNoStorage") : jU >= eU ? UU("buildAFactory2Game:powerFull") : nU > Gp ? UU("buildAFactory2Game:powerFullIn", {
          time: qO(UU, (eU - jU) / nU)
        }) : nU < -.05 ? jU <= 0 ? UU("buildAFactory2Game:waterEmpty") : UU("buildAFactory2Game:powerEmptyIn", {
          time: qO(UU, jU / -nU)
        }) : UU("buildAFactory2Game:powerSteady")
      }(pU, jU, eU, nU), TU = eU > 0 && jU < eU && Math.abs(nU) <= Gp, wU = pU(OU ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), qU = null !== FU ? `${FU} \xb7 ${KU}` : TU ? wU : `${wU} \xb7 ${KU}`;
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, AO.jsx)("div", {
            style: {
              width: `${gp(jU,eU)}%`
            }
          })
        }), (0, AO.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, AO.jsx)("span", {
            children: eU > 0 && pU("buildAFactory2Game:powerStored", {
              stored: (0, Oj.R)(jU),
              cap: (0, Oj.R)(eU)
            })
          }), (0, AO.jsx)("span", {
            className: AF()("Baf2WaterNet", {
              Draining: nU < -.05
            }),
            children: qU
          })]
        })]
      })
    }

    function Cp(UU) {
      let {
        water: jU,
        at: eU,
        side: nU = null
      } = UU;
      const {
        t: FU
      } = (0, aF.P)(), OU = Rp(), [pU, KU, TU] = jU;
      return (0, AO.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, AO.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, AO.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: FU(null === nU ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${nU}`)
          }), (0, AO.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              OU.send(Oj.C, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [eU[0], eU[1], eU[2]],
                baf2WaterOpenCryo: "cryoOut" === nU
              })
            },
            children: FU("buildAFactory2Game:waterDetails")
          })]
        }), (0, AO.jsx)(Qp, {
          stored: pU,
          cap: KU,
          netPerS: TU,
          rates: yp(FU, "cryoOut" === nU, KO(Math.abs(TU), TU < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === nU
        })]
      })
    }

    function mp(UU, jU) {
      var eU, nU, FU;
      const OU = !0 === jU.baf2WaterCryo,
        pU = null !== (eU = null === (nU = jU.baf2WaterMakers.find((UU => UU[0] === (OU ? Oj.b : "Condenser")))) || void 0 === nU ? void 0 : nU[1]) && void 0 !== eU ? eU : 0,
        KU = [],
        TU = (jU, eU, nU) => {
          jU > 0 && KU.push(UU(1 === jU ? eU : nU, {
            count: String(jU)
          }))
        };
      return OU ? TU(pU, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : TU(pU, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), TU(null !== (FU = jU.baf2WaterPipes) && void 0 !== FU ? FU : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), TU(jU.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), KU.join(" \xb7 ")
    }

    function kp(UU, jU) {
      if (!0 === jU.baf2WaterCryo) return function(UU, jU) {
        const eU = Lj[Oj.b];
        switch (jU.baf2WaterThis) {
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
            var nU;
            const [FU, OU] = null !== (nU = jU.baf2WaterThisRates) && void 0 !== nU ? nU : [(0, Oj.G)(eU, eU.cryoMade), (0, Oj.G)(eU, eU.powerPerOp)];
            return !0 === jU.baf2WaterDriven ? {
              text: UU("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Vp(FU)
              }),
              bad: !1
            } : {
              text: UU("buildAFactory2Game:cryoThisMixer", {
                rate: Vp(FU),
                power: Vp(OU)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: UU("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(UU, jU);
      const eU = !0 === jU.baf2WaterDriven,
        nU = Lj.Condenser;
      switch (jU.baf2WaterThis) {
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
              tank: (0, Oj.R)(Oj.t),
              cap: (0, Oj.R)(jU.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var FU;
          const [OU, pU] = null !== (FU = jU.baf2WaterThisRates) && void 0 !== FU ? FU : [Ip, (0, Oj.G)(nU, nU.powerPerOp)];
          return eU ? {
            text: UU("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Vp(OU)
            }),
            bad: !1
          } : {
            text: UU("buildAFactory2Game:waterThisCondenser", {
              rate: Vp(OU),
              power: Vp(pU)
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

    function sp(UU, jU) {
      const eU = jU.baf2WaterMakers.some((UU => !0 === UU[5]));
      if (!0 === jU.baf2WaterCryo) {
        const nU = jU.baf2WaterUsedPerS - jU.baf2WaterMadePerS,
          FU = eU || nU <= Gp ? 0 : (0, Oj.D)(nU);
        return 0 === FU ? null : FU > 1 ? UU("buildAFactory2Game:cryoNextMixers", {
          mixers: String(FU)
        }) : UU("buildAFactory2Game:cryoNextOne")
      }
      const nU = eU ? null : function(UU, jU) {
        const eU = jU - UU;
        return eU <= Gp ? null : Math.ceil(eU / Ip)
      }(jU.baf2WaterMadePerS, jU.baf2WaterUsedPerS);
      return null === nU ? null : nU > 1 ? UU("buildAFactory2Game:waterNextCondensers", {
        condensers: String(nU)
      }) : UU("buildAFactory2Game:waterNextOne")
    }

    function bp(UU) {
      let {
        item: jU,
        label: eU,
        note: nU,
        value: FU,
        dim: OU,
        bad: pU
      } = UU;
      return (0, AO.jsxs)("li", {
        className: AF()("Baf2WaterRow", {
          Dim: OU,
          Bad: pU
        }),
        children: [(0, AO.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, AO.jsx)(fF.c, {
            itemName: jU,
            amount: 0
          })
        }), (0, AO.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, AO.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: eU
          }), nU && (0, AO.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: nU
          })]
        }), (0, AO.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: FU
        })]
      })
    }

    function Mp(UU) {
      return Yp.q[UU] ? UU : "Reactor Port"
    }

    function xp(UU) {
      let {
        message: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)(), nU = !0 === jU.baf2WaterCryo, FU = (UU, jU) => yp(eU, nU, KO(UU, jU));
      return (0, AO.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, AO.jsxs)("section", {
          children: [(0, AO.jsxs)("h3", {
            children: [eU("buildAFactory2Game:waterMakes"), (0, AO.jsx)("span", {
              children: FU(jU.baf2WaterMadePerS, "+")
            })]
          }), (0, AO.jsxs)("ul", {
            children: [0 === jU.baf2WaterMakers.length && (0, AO.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: eU(nU ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), jU.baf2WaterMakers.map((UU => {
              let [jU, nU, OU, pU, KU, TU] = UU;
              const wU = eU("buildAFactory2Game:powerRunning", {
                amount: String(OU)
              });
              let qU = KU > 0 ? eU("buildAFactory2Game:waterMakerPower", {
                running: wU,
                power: Vp(KU)
              }) : wU;
              return TU && (qU = eU(0 === OU && pU <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, AO.jsx)(bp, {
                item: jU,
                label: `${(0,kF.f)(eU,jU)} \xd7${nU}`,
                note: qU,
                value: OU > 0 || TU && pU > 0 ? FU(pU, "+") : eU("buildAFactory2Game:powerIdle"),
                dim: 0 === OU && !TU,
                bad: TU
              }, jU)
            }))]
          })]
        }), (0, AO.jsxs)("section", {
          children: [(0, AO.jsxs)("h3", {
            children: [eU("buildAFactory2Game:waterUses"), (0, AO.jsx)("span", {
              children: FU(jU.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, AO.jsxs)("ul", {
            children: [0 === jU.baf2WaterUsers.length && (0, AO.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: eU(nU ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), jU.baf2WaterUsers.map((UU => {
              let [jU, nU, OU, pU] = UU;
              const KU = Yp.q[jU] ? (0, kF.f)(eU, jU) : jU;
              return (0, AO.jsx)(bp, {
                item: Mp(jU),
                label: nU > 1 ? `${KU} \xd7${nU}` : KU,
                note: pU ? eU("buildAFactory2Game:waterPortFirst") : void 0,
                value: OU > 0 ? FU(OU, "\u2212") : eU("buildAFactory2Game:powerIdle"),
                dim: 0 === OU
              }, jU)
            }))]
          })]
        })]
      })
    }

    function vp(UU) {
      var jU, eU, nU, FU, OU;
      let {
        store: pU,
        close: KU
      } = UU;
      const {
        t: TU
      } = (0, aF.P)(), wU = (0, qp.f)(pU), qU = null !== (jU = null === wU || void 0 === wU ? void 0 : wU.baf2WaterStored) && void 0 !== jU ? jU : 0, uU = null !== (eU = null === wU || void 0 === wU ? void 0 : wU.baf2WaterCap) && void 0 !== eU ? eU : 0, AU = null !== (nU = null === wU || void 0 === wU ? void 0 : wU.baf2WaterMadePerS) && void 0 !== nU ? nU : 0, lU = null !== (FU = null === wU || void 0 === wU ? void 0 : wU.baf2WaterUsedPerS) && void 0 !== FU ? FU : 0, JU = null !== (OU = null === wU || void 0 === wU ? void 0 : wU.baf2WaterNetPerS) && void 0 !== OU ? OU : AU - lU, WU = wU && kp(TU, wU), aU = wU && sp(TU, wU), zU = !0 === (null === wU || void 0 === wU ? void 0 : wU.baf2WaterCryo);
      return (0, AO.jsx)(Tp.d, {
        close: KU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, AO.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== wU && uU <= 0 ? (0, AO.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, AO.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, AO.jsx)(fF.c, {
                  itemName: zU ? Fe.e : Oj.j,
                  amount: 0
                })
              }), (0, AO.jsxs)("div", {
                children: [(0, AO.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: TU(zU ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), wU && (0, AO.jsx)("p", {
                  children: mp(TU, wU)
                })]
              })]
            }), (0, AO.jsx)(wp.l, {
              onClick: KU
            })]
          }), wU && WU && (0, AO.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, AO.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, AO.jsx)(Qp, {
                stored: qU,
                cap: uU,
                netPerS: JU,
                cryo: zU,
                rates: ip(TU, zU, AU, lU)
              })
            }), (0, AO.jsx)("div", {
              className: AF()("Baf2WaterThis", {
                Bad: WU.bad
              }),
              children: WU.text
            }), wU.baf2WaterDriven && (0, AO.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, AO.jsx)(zF.c, {
                name: "bolt"
              }), TU(zU ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), aU && (0, AO.jsx)("p", {
              className: "Baf2WaterNext",
              children: aU
            }), (0, AO.jsx)(xp, {
              message: wU
            })]
          })]
        })
      })
    }

    function Pp(UU) {
      let {
        requests: jU,
        children: eU
      } = UU;
      return (0, AO.jsx)(Dp.Provider, {
        value: jU,
        children: (0, AO.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: UU => {
            UU.repeat && "Enter" === UU.key && (UU.preventDefault(), UU.stopPropagation())
          },
          children: eU
        })
      })
    }
    class dp {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(UU, jU) {
        const eU = this.get(UU);
        eU && null === jU.opLeftMs && null === jU.fuelLeftMs && jU.status === eU.status ? jU = {
          ...jU,
          opLeftMs: eU.opLeftMs,
          fuelLeftMs: eU.fuelLeftMs,
          burning: eU.burning
        } : this.updates++, this.pos = UU, this.view = jU;
        for (const nU of this.listeners) nU()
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

    function UK(UU, jU, eU, nU) {
      return "noFuel" === jU && nU && !bj(Lj[UU]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === jU && !0 === (null === eU || void 0 === eU ? void 0 : eU.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === jU && !0 === (null === eU || void 0 === eU ? void 0 : eU.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === jU && !0 === (null === eU || void 0 === eU ? void 0 : eU.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === jU && !0 === (null === eU || void 0 === eU ? void 0 : eU.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : jK(jU, eU) ? "buildAFactory2Game:machineStatus_noInputShort" : function(UU, jU) {
        const eU = Lj[UU];
        if ("noFuel" === jU && void 0 !== eU.fuels) return bj(eU) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (eU.mobFarm && ("noInput" === jU || "badInput" === jU)) return `buildAFactory2Game:machineStatus_${jU}MobFarm`;
        if ("outputFull" === jU && (void 0 !== eU.table || eU.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === jU && Gj(eU)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== eU.cryoMade && ("noInput" === jU || "noOutlet" === jU || "fluidFull" === jU)) return `buildAFactory2Game:machineStatus_${jU}Mixer`;
        return `buildAFactory2Game:machineStatus_${jU}`
      }(UU, jU)
    }

    function jK(UU, jU) {
      return "noInput" === UU && null !== jU && void 0 !== jU && jU.input && jU.inputShort ? {
        input: jU.input,
        short: jU.inputShort
      } : null
    }

    function eK(UU) {
      return lF(UU) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== UU.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function nK(UU) {
      const jU = (0, QU.Fd)(UU);
      return `Baf2Pane Baf2Pane${jU.charAt(0).toUpperCase()}${jU.slice(1)}`
    }

    function FK(UU, jU) {
      const [eU, FU] = (0, nU.useState)((() => UU.get(jU)));
      return (0, nU.useEffect)((() => {
        FU(UU.get(jU));
        const eU = UU.subscribe((() => {
          FU(UU.get(jU))
        }));
        return () => {
          eU(), UU.forget(jU)
        }
      }), [UU, ...jU]), eU
    }

    function OK(UU, jU, eU, nU) {
      const FU = Lj[UU],
        OU = jU && FU.couplable ? Zj(FU, eU) : FU,
        pU = null !== nU && mj(OU) ? function(UU, jU) {
          var eU;
          return null !== (eU = null !== jU && mj(UU) ? vj[jU] : void 0) && void 0 !== eU ? eU : UU.opMs
        }(OU, Pj(nU)) : OU.opMs;
      return pU === OU.opMs ? OU : {
        ...OU,
        opMs: pU
      }
    }

    function pK(UU) {
      let {
        running: jU,
        opMs: eU,
        opLeftMs: nU,
        updateCount: FU
      } = UU;
      return (0, AO.jsx)("div", {
        className: AF()("Baf2MachineProgress", {
          Running: jU
        }),
        children: (0, AO.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: eU / 1e3 + "s",
            animationDelay: null === nU ? void 0 : (nU - eU) / 1e3 + "s"
          }
        }, FU)
      })
    }

    function KK(UU) {
      let {
        running: jU,
        leftMs: eU,
        periodMs: nU,
        updateCount: FU
      } = UU;
      const {
        t: OU
      } = (0, aF.P)(), pU = Math.min(Math.max(null !== eU && void 0 !== eU ? eU : 0, 0), nU), KU = jU && pU > 0, TU = OU("buildAFactory2Game:machineBarFuel");
      return (0, AO.jsx)("div", {
        className: AF()("Baf2FuelBurn", {
          Draining: KU
        }),
        role: "img",
        title: TU,
        "aria-label": TU,
        children: (0, AO.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: KU ? {
            animationDuration: nU / 1e3 + "s",
            animationDelay: (pU - nU) / 1e3 + "s"
          } : {
            transform: `scaleY(${pU/nU})`
          }
        }, FU)
      })
    }

    function TK(UU, jU, eU) {
      let [nU, FU] = eU;
      const OU = 1 !== nU ? WF(jU) : null;
      return {
        amount: nU,
        have: FU,
        item: UU(OU || (0, kF.e)(jU))
      }
    }

    function wK(UU) {
      return mj(UU) ? "buildAFactory2Game:machineBarMining" : kj(UU) ? "buildAFactory2Game:machineBarCutting" : void 0 !== UU.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function qK(UU) {
      var jU, eU, nU, FU, OU, pU, KU, TU, wU, qU, uU, AU, lU, JU, WU, aU, zU, fU, tU;
      let {
        kind: HU,
        Be: DU,
        store: RU,
        power: LU,
        renderSlot: SU
      } = UU;
      const {
        t: cU
      } = (0, aF.P)(), NU = FK(RU, DU), XU = Lj[HU], oU = null !== (jU = null === NU || void 0 === NU ? void 0 : NU.coupled) && void 0 !== jU && jU, EU = null !== (eU = null === NU || void 0 === NU ? void 0 : NU.couplerLevel) && void 0 !== eU ? eU : 1, BU = OK(HU, oU, EU, null !== (nU = null === NU || void 0 === NU || null === (FU = NU.dug) || void 0 === FU ? void 0 : FU.item) && void 0 !== nU ? nU : null), ZU = null !== (OU = null === NU || void 0 === NU ? void 0 : NU.status) && void 0 !== OU ? OU : null, rU = null !== (pU = null === NU || void 0 === NU ? void 0 : NU.power) && void 0 !== pU ? pU : null, YU = null !== (KU = null === NU || void 0 === NU ? void 0 : NU.opLeftMs) && void 0 !== KU ? KU : null, IU = null !== (TU = null === NU || void 0 === NU ? void 0 : NU.dug) && void 0 !== TU ? TU : null, GU = null !== IU && mj(XU) ? vj[null !== (wU = Pj(IU.item)) && void 0 !== wU ? wU : ""] : void 0, hU = void 0 === GU ? null : 6e4 / GU, VU = null !== (qU = null === NU || void 0 === NU ? void 0 : NU.powerCap) && void 0 !== qU ? qU : 4e3, yU = null !== (uU = null === NU || void 0 === NU ? void 0 : NU.tier) && void 0 !== uU ? uU : null, iU = void 0 !== BU.powerMade, gU = null !== XU.fuelSlot ? SU(XU.fuelSlot) : null, QU = Bj(XU), CU = !oU && !0 === (null === NU || void 0 === NU ? void 0 : NU.fuelFed), mU = !oU && !0 === (null === NU || void 0 === NU ? void 0 : NU.fuelFeeds), kU = null !== XU.fuelSlot && !oU, sU = null !== (AU = null === NU || void 0 === NU ? void 0 : NU.fuelLeftMs) && void 0 !== AU ? AU : null, bU = function(UU, jU, eU) {
        var nU;
        const FU = null === jU ? void 0 : Mj[jU];
        return Math.max(null !== (nU = null !== FU && void 0 !== FU ? FU : eU) && void 0 !== nU ? nU : 0, UU.opMs)
      }(BU, null !== (lU = null === NU || void 0 === NU ? void 0 : NU.burning) && void 0 !== lU ? lU : null, sU), MU = null !== (JU = null === NU || void 0 === NU ? void 0 : NU.fuelKeep) && void 0 !== JU ? JU : null, xU = null === ZU ? null : UK(HU, ZU, NU, CU), vU = null === ZU ? null : jK(ZU, NU);
      return (0, AO.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, AO.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, AO.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: cU((0, kF.e)(HU))
          }), IU && (0, AO.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [cU("Tree Cutter" === HU ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, AO.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, AO.jsx)(fF.c, {
                itemName: IU.item,
                amount: 0
              })
            }), (0, AO.jsx)(tF.c, {
              text: IU.name
            })]
          }), null !== hU && (0, AO.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: cU("buildAFactory2Game:machineDigsFixed", {
              perMin: String(hU)
            })
          }), (null === NU || void 0 === NU ? void 0 : NU.field) && (0, AO.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, AO.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, AO.jsx)(fF.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), cU("buildAFactory2Game:machineField", {
              planted: String(NU.field[0]),
              ripe: String(NU.field[1])
            })]
          }), (0, AO.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, AO.jsxs)("div", {
              className: AF()("Baf2MachineColumn", {
                Baf2Burns: kU
              }),
              children: [null !== BU.inputSlot && (0, AO.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, AO.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: cU(eK(BU))
                }), SU(BU.inputSlot)]
              }), null !== XU.fuelSlot && !oU && (0, AO.jsxs)("div", {
                className: AF()("Baf2MachineSlot", {
                  Baf2FuelFed: CU
                }),
                children: [(0, AO.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [CU && (0, AO.jsx)(zF.c, {
                    name: "fire"
                  }), cU("buildAFactory2Game:machineFuel")]
                }), (0, AO.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, AO.jsx)(KK, {
                    running: "running" === ZU,
                    leftMs: sU,
                    periodMs: bU,
                    updateCount: RU.updateCount
                  }), gU]
                })]
              }), null !== XU.fuelSlot && oU && (0, AO.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, AO.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: cU("buildAFactory2Game:machineFuel")
                }), (0, AO.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: cU("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": cU("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, AO.jsx)(zF.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, AO.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, AO.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: cU(wK(BU))
              }), (0, AO.jsx)(pK, {
                running: "running" === ZU,
                opMs: BU.opMs,
                opLeftMs: YU,
                updateCount: RU.updateCount
              })]
            }), BU.outputSlots.length > 0 && (0, AO.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, AO.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: cU("buildAFactory2Game:machineOutput")
              }), (0, AO.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: BU.outputSlots.map((UU => (0, AO.jsx)("div", {
                  children: SU(UU)
                }, UU)))
              })]
            }), null !== rU && iU && (0, AO.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, AO.jsx)("div", {
                style: {
                  height: 100 * rU / VU + "%"
                }
              })
            })]
          }), kU && null !== MU && (0, AO.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, AO.jsx)(zF.c, {
              name: "arrows-rotate"
            }), cU(kj(BU) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(MU)
            })]
          }), (CU || mU) && (0, AO.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, AO.jsx)(zF.c, {
              name: "fire"
            }), cU(CU ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), XU.couplable && (0, AO.jsx)(Zp, {
            kind: HU,
            tier: yU,
            coupled: oU,
            level: EU,
            slot: QU === XU.fuelSlot ? gU : null !== QU ? SU(QU) : null
          }), null !== rU && !iU && !0 === (null === NU || void 0 === NU ? void 0 : NU.reactorPowered) && (0, AO.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: cU("buildAFactory2Game:machineReactorPowered")
          }), null !== rU && !iU && !0 !== (null === NU || void 0 === NU ? void 0 : NU.reactorPowered) && (0, AO.jsx)(zp, {
            stored: rU,
            cap: VU,
            rates: null !== (WU = null === NU || void 0 === NU ? void 0 : NU.powerRates) && void 0 !== WU ? WU : null
          }), (null === NU || void 0 === NU ? void 0 : NU.water) && (0, AO.jsx)(Cp, {
            water: NU.water,
            at: DU,
            side: NU.cryo ? "waterIn" : null
          }), (null === NU || void 0 === NU ? void 0 : NU.cryo) && (0, AO.jsx)(Cp, {
            water: NU.cryo,
            at: DU,
            side: "cryoOut"
          }), null !== NU && void 0 !== NU && NU.inertCoupler ? (0, AO.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: cU("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, kF.f)(cU, NU.inertCoupler)
            })
          }) : null !== xU && (0, AO.jsx)("div", {
            className: AF()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== ZU
            }),
            children: cU(xU, vU ? TK(cU, vU.input, vU.short) : void 0)
          })]
        }), (0, AO.jsxs)("div", {
          className: AF()("Baf2MachineSide", {
            Baf2SynthSide: Gj(XU)
          }),
          children: [Gj(XU) && (0, AO.jsx)(Ep, {
            Be: DU,
            taught: null !== (aU = null === NU || void 0 === NU ? void 0 : NU.taught) && void 0 !== aU ? aU : null
          }, DU.join(",")), iU && (0, AO.jsx)(tp, {
            kind: HU,
            def: BU,
            Be: DU,
            power: LU,
            stored: null !== rU && void 0 !== rU ? rU : 0,
            cap: VU
          }), PU(XU) && (0, AO.jsx)(Np, {
            Be: DU,
            input: null !== (zU = null === NU || void 0 === NU ? void 0 : NU.input) && void 0 !== zU ? zU : null,
            drops: null !== (fU = null === NU || void 0 === NU ? void 0 : NU.farm) && void 0 !== fU ? fU : null,
            seconds: String(BU.opMs / 1e3)
          }), !iU && !PU(XU) && !Gj(XU) && (0, AO.jsx)(CO, {
            kind: HU,
            def: BU,
            input: null !== (tU = null === NU || void 0 === NU ? void 0 : NU.input) && void 0 !== tU ? tU : null,
            tier: null !== yU && void 0 !== yU ? yU : 1,
            noSeeds: !0 === (null === NU || void 0 === NU ? void 0 : NU.noSeeds),
            doubleRelay: !0 === (null === NU || void 0 === NU ? void 0 : NU.doubleRelay)
          })]
        })]
      })
    }

    function uK(UU, jU, eU, nU) {
      var FU;
      const OU = Lj[UU],
        pU = [OU.inputSlot, OU.fuelSlot, ...null !== (FU = OU.inputSlots) && void 0 !== FU ? FU : []].filter((UU => null !== UU));
      return {
        render: FU => {
          let {
            Be: OU,
            renderSlot: pU
          } = FU;
          return (0, AO.jsx)(Pp, {
            requests: nU,
            children: (0, AO.jsx)(qK, {
              kind: UU,
              Be: OU,
              store: jU,
              power: eU,
              renderSlot: pU
            })
          })
        },
        quickMoveRange: pU.length > 0 ? [Math.min(...pU), Math.max(...pU) + 1] : [0, 0],
        className: nK(UU)
      }
    }
    const AK = "Assembler";

    function lK(UU) {
      var jU, eU, nU, FU, OU, pU, KU, TU, wU;
      let {
        Be: qU,
        store: uU,
        renderSlot: AU
      } = UU;
      const {
        t: lU
      } = (0, aF.P)(), JU = FK(uU, qU), WU = null !== (jU = null === JU || void 0 === JU ? void 0 : JU.tier) && void 0 !== jU ? jU : 1, aU = null !== (eU = null === JU || void 0 === JU ? void 0 : JU.taught) && void 0 !== eU ? eU : null, zU = ij(AK, {
        coupled: !1,
        taught: aU
      }), fU = null !== (nU = zU.bench) && void 0 !== nU ? nU : null, tU = null !== (FU = null === JU || void 0 === JU ? void 0 : JU.status) && void 0 !== FU ? FU : null, HU = null !== (OU = null === JU || void 0 === JU ? void 0 : JU.power) && void 0 !== OU ? OU : null, DU = null !== (pU = null === JU || void 0 === JU ? void 0 : JU.powerCap) && void 0 !== pU ? pU : 4e3;
      return (0, AO.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, AO.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, AO.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: lU((0, kF.e)(AK))
          }), fU && (0, AO.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [lU("buildAFactory2Game:benchMakes"), (0, AO.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, AO.jsx)(fF.c, {
                itemName: fU.output,
                amount: 0
              })
            }), (null === JU || void 0 === JU ? void 0 : JU.taughtName) && (0, AO.jsx)(tF.c, {
              text: JU.taughtName
            }), fU.outputAmount > 1 && (0, AO.jsxs)("span", {
              children: ["\xd7", fU.outputAmount]
            })]
          }), !fU && (0, AO.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: lU("buildAFactory2Game:benchTeachHint")
          }), (0, AO.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, AO.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (KU = zU.inputSlots) && void 0 !== KU ? KU : []).map(((UU, jU) => {
                const eU = null === fU || void 0 === fU ? void 0 : fU.inputs[jU];
                return (0, AO.jsxs)("div", {
                  className: AF()("Baf2BenchInput", {
                    Spare: !eU
                  }),
                  children: [(0, AO.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [AU(UU), eU && (0, AO.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, AO.jsx)(fF.c, {
                        itemName: eU.item,
                        amount: 0
                      })
                    })]
                  }), (0, AO.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: eU ? `\xd7${eU.amount}` : "\xa0"
                  })]
                }, UU)
              }))
            }), (0, AO.jsx)(pK, {
              running: "running" === tU,
              opMs: zU.opMs,
              opLeftMs: null !== (TU = null === JU || void 0 === JU ? void 0 : JU.opLeftMs) && void 0 !== TU ? TU : null,
              updateCount: uU.updateCount
            }), (0, AO.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, AO.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: lU("buildAFactory2Game:machineOutput")
              }), (0, AO.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: zU.outputSlots.map((UU => (0, AO.jsx)("div", {
                  children: AU(UU)
                }, UU)))
              })]
            })]
          }), null !== HU && (0, AO.jsx)(zp, {
            stored: HU,
            cap: DU,
            rates: null !== (wU = null === JU || void 0 === JU ? void 0 : JU.powerRates) && void 0 !== wU ? wU : null
          }), null !== tU && (0, AO.jsx)("div", {
            className: AF()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== tU
            }),
            children: lU(UK(AK, tU, JU, !1))
          }), fU && fU.inputs.length > 1 && (0, AO.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: lU("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, AO.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, AO.jsx)(kO, {
            taught: aU,
            tier: WU
          }), fU && (0, AO.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: lU("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function JK(UU) {
      var jU;
      const eU = null !== (jU = Lj[AK].inputSlots) && void 0 !== jU ? jU : [];
      return {
        render: jU => {
          let {
            Be: eU,
            renderSlot: nU
          } = jU;
          return (0, AO.jsx)(lK, {
            Be: eU,
            store: UU,
            renderSlot: nU
          })
        },
        quickMoveRange: [Math.min(...eU), Math.max(...eU) + 1],
        className: nK(AK)
      }
    }
    var WK = eU(113),
      aK = eU(1468),
      zK = eU(4005);
    const fK = 600,
      tK = .5,
      HK = 4,
      DK = 1200,
      RK = 140,
      LK = 100,
      SK = 32,
      cK = 16,
      NK = 100.5,
      XK = 90,
      oK = 1.5,
      EK = 50;

    function BK(UU) {
      switch (He(UU)) {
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
    const ZK = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function rK(UU) {
      const jU = Math.ceil(60 * UU / LK);
      return {
        fuel: Math.max(SK, jU),
        waste: Math.max(cK, jU)
      }
    }

    function YK(UU, jU, eU) {
      const [nU, FU, OU] = [UU - 2, jU - 2, eU - 2];
      return 2 * (nU * FU + FU * OU + OU * nU) * RK
    }

    function IK(UU, jU, eU) {
      return Math.max(0, UU - 2) * Math.max(0, jU - 2) * Math.max(0, eU - 2)
    }

    function GK(UU, jU) {
      const [eU, nU, FU] = UU, OU = eU * nU * FU, pU = new Float32Array(OU);
      let KU = 0,
        TU = 0,
        wU = 0,
        qU = 0,
        uU = 0;
      const AU = (UU, OU, pU) => UU < 0 || UU >= eU || OU < 0 || OU >= nU || pU < 0 || pU >= FU ? 0 : jU[(OU * FU + pU) * eU + UU];
      for (let aU = 0; aU < nU; aU++)
        for (let UU = 0; UU < FU; UU++)
          for (let nU = 0; nU < eU; nU++) {
            const OU = (aU * FU + UU) * eU + nU,
              lU = jU[OU];
            if (1 === lU) {
              KU++;
              let jU = 0;
              for (const [eU, FU, OU] of ZK) {
                const pU = AU(nU + eU, aU + FU, UU + OU);
                1 !== pU && 2 !== pU || jU++
              }
              pU[OU] = fK * (1 + tK * Math.min(jU, HK)), qU += pU[OU]
            } else if (2 === lU) TU++;
            else if (3 === lU) {
              wU++;
              ZK.some((jU => {
                let [eU, FU, OU] = jU;
                return 1 === AU(nU + eU, aU + FU, UU + OU)
              })) && (uU += DK)
            }
          }
      const lU = YK(eU + 2, nU + 2, FU + 2),
        JU = Math.min(qU, uU, lU),
        WU = KU > 0 ? qU * LK / KU : 0;
      return {
        rods: KU,
        graphite: TU,
        channels: wU,
        fuelHeat: qU,
        cooling: uU,
        size: lU,
        max: JU,
        vol: OU,
        powerPerUnit: WU,
        pelletsPerMin: WU > 0 ? JU / WU * 60 : 0,
        waterPerS: JU * Oj.p,
        rodHeat: pU
      }
    }
    const hK = 0,
      VK = 1,
      yK = 6,
      iK = 7,
      gK = 8;

    function QK(UU, jU) {
      const [eU, nU, FU] = UU, OU = new Uint8Array(eU * nU * FU), pU = (UU, OU, pU) => UU < 0 || UU >= eU || OU < 0 || OU >= nU || pU < 0 || pU >= FU ? 0 : jU[(OU * FU + pU) * eU + UU];
      for (let KU = 0; KU < nU; KU++)
        for (let UU = 0; UU < FU; UU++)
          for (let nU = 0; nU < eU; nU++) {
            const TU = (KU * FU + UU) * eU + nU,
              wU = jU[TU];
            if (1 === wU) {
              let jU = 0;
              for (const [eU, FU, OU] of ZK) {
                const TU = pU(nU + eU, KU + FU, UU + OU);
                jU += 1 === TU || 2 === TU ? 1 : 0
              }
              OU[TU] = VK + Math.min(jU, HK)
            } else if (3 === wU) {
              const jU = ZK.some((jU => {
                let [eU, FU, OU] = jU;
                return 1 === pU(nU + eU, KU + FU, UU + OU)
              }));
              OU[TU] = jU ? yK : iK
            } else 2 === wU && (OU[TU] = gK)
          }
      return OU
    }

    function CK(UU) {
      return UU.fuelHeat <= UU.cooling && UU.fuelHeat <= UU.size ? "fuel" : UU.cooling <= UU.size ? "cooling" : "size"
    }
    const mK = XK;

    function kK(UU, jU, eU) {
      return Math.round(UU * jU * eU * 25e3 * (1 + .25 * (Math.min(UU, jU, eU) - 2)))
    }

    function sK(UU) {
      return Math.max(0, Math.min(Oj.c, UU))
    }

    function bK(UU, jU, eU) {
      const nU = jU * sK(eU);
      return UU <= 0 ? 0 : nU > 0 ? Math.min(200, 100 * UU / nU) : 200
    }

    function MK(UU, jU) {
      const eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? oK : 1;
      return Math.min(UU.fuelHeat * eU, UU.cooling * sK(jU), UU.size * eU)
    }

    function xK(UU) {
      return 2 + UU / 10
    }
    const vK = "buildAFactory2Game:";

    function PK(UU) {
      var jU;
      return null !== (jU = UU.baf2RxMood) && void 0 !== jU ? jU : function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const eU = [
          ["calm", 50],
          ["warm", mK],
          ["hot", NK]
        ];
        for (const [nU, FU] of eU)
          if (UU < FU + (nU === jU ? 3 : 0)) return nU;
        return "alarm"
      }(UU.baf2RxHeat)
    }
    const dK = 120;

    function UT(UU) {
      const jU = UU.baf2RxState;
      if ("running" === jU && UU.baf2RxHeat > NK) return {
        label: `${vK}rxState_tooHot`,
        tone: "bad",
        fix: `${vK}rxFix_tooHot`
      };
      switch (jU) {
        case "running":
          return {
            label: `${vK}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${vK}rxState_idle`, tone: "off", fix: `${vK}rxFix_idle`
          };
        case "scram":
          return {
            label: `${vK}rxState_scram`, tone: "off", fix: UU.baf2RxHeat < EK ? `${vK}rxFix_scramCool` : `${vK}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${vK}rxState_${jU}`, tone: "off", fix: `${vK}rxFix_${jU}`
          };
        case "melted":
          return {
            label: `${vK}rxState_melted`, tone: "bad", fix: `${vK}rxFix_melted`
          };
        default:
          return {
            label: `${vK}rxState_${jU}`, tone: "warn", fix: `${vK}rxFix_${jU}`
          }
      }
    }

    function jT(UU) {
      const [jU, eU, nU] = UU.baf2RxStats;
      return {
        fuelHeat: jU,
        cooling: eU * (UU.baf2RxCryo ? Math.max(1, sK(UU.baf2RxWater / 100)) : 1),
        size: nU
      }
    }

    function eT(UU) {
      var jU;
      const eU = "idle" === UU.baf2RxState || "running" === UU.baf2RxState && UU.baf2RxHeat <= NK || "scram" === UU.baf2RxState && UU.baf2RxHeat < EK;
      if (0 === (UU.baf2RxFlags & gU) || !UU.baf2RxFormed || !eU) return null;
      const {
        fuelHeat: nU,
        cooling: FU,
        size: OU
      } = jT(UU), pU = Math.min(nU, FU, OU), KU = CK({
        fuelHeat: nU,
        cooling: FU,
        size: OU
      }), TU = "cooling" === KU && !0 === UU.baf2RxCryoOpen && !UU.baf2RxCryo, wU = null !== (jU = UU.baf2RxCells) && void 0 !== jU ? jU : "", qU = ("fuel" === KU || "cooling" === KU && !0 === UU.baf2RxCryo) && wU.length > 0 && !wU.includes(String(0)), uU = TU ? "Cryo" : "scram" === UU.baf2RxState ? "Off" : "";
      return pU < 12e3 ? {
        key: `${vK}rxGrow_${qU?"full":KU}${uU}`,
        amount: pU
      } : null
    }

    function nT(UU, jU) {
      return UU[0] === jU[0] && UU[1] === jU[1] && UU[2] === jU[2]
    }

    function FT(UU) {
      return [...UU].sort(((UU, jU) => Number(jU[2] < jU[1]) - Number(UU[2] < UU[1])))
    }

    function OT(UU, jU) {
      return jU.some((jU => {
        let [eU, nU] = jU;
        return !(nU <= 0) && ["edge", "cap", "wall", "inside"].some((jU => eU === Me(UU, jU)))
      }))
    }

    function pT(UU, jU, eU) {
      const nU = UU.baf2RxFuel - UU.baf2RxPu > 0 ? eU : 0;
      return {
        full: UU.baf2RxWaste > jU - 3,
        fullInS: nU > 0 ? Math.max(0, jU - UU.baf2RxWaste) / nU : null
      }
    }
    const KT = {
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

    function TT(UU) {
      return wT[UU]
    }
    const wT = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function qT(UU) {
      let [jU, eU, nU] = UU;
      return Math.ceil(YK(jU, eU, nU) * Oj.p)
    }

    function uT(UU, jU) {
      return "battery" === UU ? jU[0] * jU[1] * jU[2] : function(UU) {
        let [jU, eU, nU] = UU;
        return jU * eU * nU - Math.max(0, jU - 2) * Math.max(0, eU - 2) * Math.max(0, nU - 2)
      }(jU) - 1
    }

    function AT(UU) {
      const jU = Math.max(0, UU);
      if (jU < 10) return String(Math.round(10 * jU) / 10);
      if (jU < 1e4) return Math.round(jU).toLocaleString("en-US");
      if (jU < 1e6) return `${jU<1e5?(Math.floor(jU/100)/10).toFixed(1):Math.floor(jU/1e3)}k`;
      const eU = jU / 1e6;
      return `${eU<10?(Math.floor(100*eU)/100).toFixed(2):eU<100?(Math.floor(10*eU)/10).toFixed(1):Math.floor(eU)}M`
    }

    function lT(UU) {
      return UU <= 0 ? "0" : UU >= 10 ? String(Math.round(UU)) : UU.toFixed(UU >= 1 ? 1 : 2)
    }

    function JT(UU) {
      const jU = ge(UU, 0),
        eU = ge(UU, he(UU) - 1);
      return {
        lo: [Math.min(jU[0], eU[0]), Math.min(jU[1], eU[1]), Math.min(jU[2], eU[2])],
        hi: [Math.max(jU[0], eU[0]) + 1, Math.max(jU[1], eU[1]) + 1, Math.max(jU[2], eU[2]) + 1]
      }
    }
    const WT = "buildAFactory2Game:",
      aT = [`${WT}colNorth`, `${WT}colEast`, `${WT}colSouth`, `${WT}colWest`];

    function zT(UU) {
      return function(UU) {
        if (!Number.isFinite(UU)) return "";
        const jU = Math.max(1, Math.round(UU));
        if (jU < 60) return `${jU}s`;
        const eU = jU % 60;
        return 0 === eU ? jU / 60 + "m" : `${Math.floor(jU/60)}m ${eU}s`
      }(function(UU) {
        const jU = xe.FOCUS_BY_LASERS[Math.max(0, Math.min(4, UU))];
        return jU > 0 ? xe.NOVA_FOCUS / jU : 1 / 0
      }(UU))
    }

    function fT(UU) {
      const jU = Math.abs(Math.round(UU));
      return jU < 1e3 ? Math.round(UU).toLocaleString("en-US") : jU < 1e6 ? `${jU<1e5?(UU/1e3).toFixed(1).replace(/\.0$/,""):Math.round(UU/1e3)}k` : `${(UU/1e6).toFixed(jU<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function tT(UU, jU, eU) {
      if (en(jU) >= 0) {
        const jU = function(UU, jU) {
          return UU.find((UU => {
            let {
              focus: eU
            } = UU;
            return eU[0] === jU[0] && eU[2] === jU[2] && (jU[1] === eU[1] || jU[1] === eU[1] - 1)
          }))
        }(UU, eU);
        if (!jU) return null;
        const FU = function(UU) {
          let jU = 0,
            eU = 0;
          for (let nU = 0; nU < 4; nU++) jU += UU.laser[nU] ? 1 : 0, eU += UU.live[nU] ? 1 : 0;
          return {
            lasers: jU,
            live: eU,
            focusPerS: xe.FOCUS_BY_LASERS[eU],
            drawPerS: xe.LASER_DRAW * eU
          }
        }({
          laser: jU.lasers,
          live: jU.live
        });
        if (0 === FU.lasers || "noLasers" === jU.state) return {
          key: `${WT}lookColNoLasers`
        };
        if (0 === FU.live) return {
          key: `${WT}lookColOff_blocked`
        };
        if (!(jU.on && FU.live > 0) && ("running" !== (nU = jU.state) && "slowed" !== nU)) return {
          key: `${WT}lookColOff_${jU.state}`
        };
        if (FU.live < FU.lasers) return {
          key: `${WT}lookColLasersSome`,
          params: {
            lasers: String(FU.lasers),
            live: String(FU.live)
          }
        };
        const OU = jU.open.filter(Boolean).length;
        return OU < 4 ? {
          key: `${WT}lookColLasersSpots`,
          params: {
            live: String(FU.live),
            spots: String(OU),
            time: zT(FU.live)
          }
        } : {
          key: `${WT}lookColLasers`,
          params: {
            live: String(FU.live),
            time: zT(FU.live)
          }
        }
      }
      var nU;
      if (!nn(jU)) return null;
      const FU = function(UU, jU) {
        for (const eU of UU) {
          const UU = Kn(eU.focus, [jU[0], jU[1], jU[2]]);
          if (UU && UU.Xq === xe.LASER_D && eU.lasers[UU.dir]) return {
            entry: eU,
            dir: UU.dir
          }
        }
        return null
      }(UU, eU);
      if (!FU) return {
        key: `${WT}lookLaserNoCollider`
      };
      const {
        entry: OU,
        dir: pU
      } = FU;
      return OU.open[pU] ? OU.live[pU] ? {
        key: OU.on ? `${WT}lookLaserFiring` : `${WT}lookLaserReady`
      } : {
        key: `${WT}lookLaserBlocked`
      } : {
        key: `${WT}lookLaserClosed`
      }
    }

    function HT(UU, jU) {
      const eU = [];
      for (let nU = 1; nU < xe.LASER_D; nU++) UU & 1 << jU * (xe.LASER_D - 1) + nU - 1 && eU.push(nU);
      return eU
    }
    const DT = {
      firing: `${WT}colSlotFiring`,
      ready: `${WT}colSlotReady`,
      blocked: `${WT}colSlotBlocked`,
      empty: `${WT}colSlotEmpty`,
      closed: `${WT}colSlotClosed`
    };

    function RT(UU, jU, eU, nU) {
      let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const OU = wj(UU),
        pU = wj(jU),
        KU = wj(eU),
        TU = KU.filter(Boolean).length,
        wU = OU.filter(Boolean).length,
        qU = [0, 1, 2, 3].map((UU => pU[UU] ? OU[UU] ? KU[UU] ? nU ? "firing" : "ready" : "blocked" : (UU => HT(FU, UU).length > 0)(UU) ? "blocked" : "empty" : "closed")),
        uU = qU.indexOf("blocked"),
        AU = uU < 0 && wU > 0 ? qU.indexOf("empty") : -1;
      return qU.map(((UU, jU) => {
        const eU = jU === uU ? {
          key: `${WT}colSlotClear`
        } : jU === AU ? {
          key: `${WT}colSlotAdd`,
          params: {
            time: zT(Math.min(4, TU + 1))
          }
        } : null;
        return {
          dir: jU,
          tone: UU,
          title: {
            key: "blocked" !== UU || OU[jU] ? DT[UU] : `${WT}colSlotGap`,
            keys: {
              dir: aT[jU]
            }
          },
          hint: eU
        }
      }))
    }

    function LT(UU) {
      var jU;
      return "noPower" === UU.baf2ColState && UU.baf2ColRxState ? UT({
        baf2RxState: UU.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (jU = UU.baf2ColRxHeat) && void 0 !== jU ? jU : 0
      }) : null
    }

    function ST(UU) {
      const jU = wj(UU.baf2ColSpots).filter(Boolean).length,
        eU = wj(UU.baf2ColLive);
      let nU = 0,
        FU = 0;
      return wj(UU.baf2ColLasers).forEach(((UU, jU) => {
        UU && (nU++, FU += eU[jU] ? 0 : 1)
      })), FU > 0 ? {
        key: `${WT}colSubSome`,
        params: {
          blocked: String(FU),
          lasers: String(nU)
        }
      } : jU < 4 ? {
        key: `${WT}colSubSpots`,
        params: {
          lasers: String(nU),
          spots: String(jU)
        }
      } : {
        key: `${WT}colSub`,
        params: {
          lasers: String(nU)
        }
      }
    }

    function cT(UU) {
      const jU = LT(UU);
      if ("idle" === UU.baf2ColRxState && jU) return {
        key: `${WT}colState_noPowerIdle`
      };
      if (jU) return {
        key: `${WT}colState_noPowerReactor`,
        keys: {
          state: jU.label
        }
      };
      if ("noInput" !== UU.baf2ColState) return {
        key: `${WT}colState_${UU.baf2ColState}`
      };
      const eU = String(Math.max(0, xe.NOVA_SA - UU.baf2ColSa)),
        nU = String(Math.max(0, xe.NOVA_GD - UU.baf2ColGd));
      return "0" !== eU && "0" !== nU ? {
        key: `${WT}colState_noInput`,
        params: {
          sa: eU,
          gd: nU
        }
      } : "0" !== eU ? {
        key: `${WT}colState_noStarAlloy`,
        params: {
          sa: eU
        }
      } : "0" !== nU ? {
        key: `${WT}colState_noGlowDust`,
        params: {
          gd: nU
        }
      } : {
        key: `${WT}colState_running`
      }
    }

    function NT(UU) {
      return UU.baf2ColP < 0 ? `${WT}colNext` : function(UU) {
        const jU = UU.baf2ColState;
        return UU.baf2ColP >= 0 && ("blocked" === jU || "noLasers" === jU || "noPower" === jU)
      }(UU) ? `${WT}colStalled` : null === XT(UU) ? `${WT}colMaking` : `${WT}colNovaIn`
    }

    function XT(UU) {
      if (UU.baf2ColP < 0 || UU.baf2ColWant <= 0) return null;
      const jU = UU.baf2ColFocusPerS * Math.min(1, UU.baf2ColDraw / UU.baf2ColWant);
      return jU > 0 ? Math.max(0, xe.NOVA_FOCUS - UU.baf2ColP) / jU : null
    }

    function oT(UU, jU) {
      const eU = [];
      for (let nU = 1; nU <= 3; nU++) {
        const FU = [UU[0], UU[1] - nU, UU[2]];
        if (!jU(FU)) return eU;
        eU.push(FU)
      }
      return []
    }

    function ET(UU, jU) {
      const eU = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let nU = 0; nU < 4; nU++) {
        const FU = nU,
          OU = pn(UU.focus, FU, xe.LASER_D);
        if (UU.lasers[nU] || !UU.open[nU] || !jU(OU)) continue;
        const pU = [];
        for (let eU = 1; eU < xe.LASER_D; eU++) {
          const nU = pn(UU.focus, FU, eU);
          jU(nU) || pU.push(nU)
        }
        eU.supports.push(...oT(OU, jU)), 0 === pU.length ? eU.free.push(OU) : (eU.blocked.push(OU), eU.gaps.push(...pU))
      }
      return eU
    }
    const BT = xe.LASER_D - .25,
      ZT = 4,
      rT = 2,
      YT = 16;
    const IT = {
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
        blendMode: zK.h.Standard,
        soft: !0
      },
      GT = {
        green: IT,
        pink: {
          ...IT,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function hT(UU, jU) {
      const eU = {
        ...jU.params
      };
      for (const [FU, OU] of Object.entries(null !== (nU = jU.keys) && void 0 !== nU ? nU : {})) {
        var nU;
        eU[FU] = UU(OU)
      }
      return eU
    }
    const VT = "buildAFactory2Game:",
      yT = 2 * xe.LASER_D + 1,
      iT = xe.LASER_D;

    function gT(UU) {
      return UU(`${VT}colFocusTip`, {
        need: fT(xe.NOVA_FOCUS)
      })
    }

    function QT(UU, jU) {
      return UU(jU.key, hT(UU, jU))
    }

    function CT(UU) {
      const jU = UU.getStatus();
      return {
        status: jU,
        entry: jU ? UU.entryAtRoot(jU.baf2ColAt) : void 0
      }
    }

    function mT(UU, jU) {
      return {
        left: 100 * (iT + UU) / yT + "%",
        top: 100 * (iT + jU) / yT + "%"
      }
    }

    function kT(UU) {
      let {
        status: jU,
        entry: eU
      } = UU;
      const nU = wj(jU.baf2ColLasers),
        FU = wj(jU.baf2ColSpots),
        OU = wj(jU.baf2ColLive),
        pU = !0 === (null === eU || void 0 === eU ? void 0 : eU.on),
        KU = xe.LASER_D,
        TU = [];
      for (let lU = 0; lU < 4; lU++) {
        const [UU, , jU] = On[lU];
        if (OU[lU]) {
          const eU = 100 * (KU - 1) / yT,
            nU = UU + jU > 0 ? 100 * (iT + 1) / yT : 100 * (iT - (KU - 1)) / yT,
            FU = 100 * (iT + .35) / yT,
            OU = 30 / yT,
            wU = 0 !== UU ? {
              left: `${nU}%`,
              width: `${eU}%`,
              top: `${FU}%`,
              height: `${OU}%`
            } : {
              top: `${nU}%`,
              height: `${eU}%`,
              left: `${FU}%`,
              width: `${OU}%`
            };
          TU.push((0, AO.jsx)("i", {
            className: AF()("Baf2ColDiagramBeam", {
              Off: !pU
            }),
            style: wU
          }, `beam${lU}`))
        }
        const eU = nU[lU] ? "Baf2ColDiagramLaser" : FU[lU] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        TU.push((0, AO.jsx)("i", {
          className: eU,
          style: mT(UU * KU, jU * KU)
        }, `spot${lU}`))
      }
      for (let lU = 0; lU < 4; lU++) {
        if (nU[lU] || !FU[lU]) continue;
        const [UU, , eU] = On[lU];
        for (const nU of HT(null !== (wU = jU.baf2ColGaps) && void 0 !== wU ? wU : 0, lU)) {
          var wU;
          TU.push((0, AO.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: mT(UU * nU, eU * nU)
          }, `gap${lU},${nU}`))
        }
      }
      for (const [lU, , JU] of null !== (qU = null === eU || void 0 === eU ? void 0 : eU.blockers) && void 0 !== qU ? qU : []) {
        var qU, uU, AU;
        const UU = lU - (null !== (uU = null === eU || void 0 === eU ? void 0 : eU.focus[0]) && void 0 !== uU ? uU : 0),
          jU = JU - (null !== (AU = null === eU || void 0 === eU ? void 0 : eU.focus[2]) && void 0 !== AU ? AU : 0);
        TU.push((0, AO.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: mT(UU, jU)
        }, `block${UU},${jU}`))
      }
      return (0, AO.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [TU, (0, AO.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function sT(UU) {
      let {
        status: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)(), nU = wj(jU.baf2ColLive).filter(Boolean).length;
      return (0, AO.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, AO.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: gT(eU),
          children: eU(`${VT}colLadder`)
        }), (0, AO.jsx)("ul", {
          children: [1, 2, 3, 4].map((UU => (0, AO.jsx)("li", {
            className: AF()({
              On: UU === nU
            }),
            children: eU(`${VT}colLadderChip`, {
              lasers: String(UU),
              time: zT(UU)
            })
          }, UU)))
        })]
      })
    }

    function bT(UU) {
      let {
        item: jU,
        held: eU,
        need: nU,
        cap: FU
      } = UU;
      const {
        t: OU
      } = (0, aF.P)(), pU = Math.min(eU, nU);
      return (0, AO.jsxs)("li", {
        className: AF()("Baf2ColTile", {
          Short: eU < nU
        }),
        children: [(0, AO.jsx)(MT, {
          item: jU
        }), (0, AO.jsx)("b", {
          className: "Baf2ColTileValue",
          children: OU(`${VT}colOutOf`, {
            amount: String(pU),
            cap: String(nU)
          })
        }), (0, AO.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, AO.jsx)("i", {
            style: {
              width: 100 * pU / nU + "%"
            }
          })
        }), eU > nU && (0, AO.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: OU(`${VT}colIntakeHeld`, {
            amount: String(eU),
            cap: String(FU)
          })
        })]
      })
    }

    function MT(UU) {
      let {
        item: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)();
      return (0, AO.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, AO.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, AO.jsx)(fF.c, {
            itemName: jU,
            amount: 0
          })
        }), (0, AO.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, kF.f)(eU, jU)
        })]
      })
    }

    function xT(UU) {
      switch (UU.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function vT(UU) {
      var jU, eU, FU;
      let {
        store: OU,
        close: pU
      } = UU;
      const {
        t: KU
      } = (0, aF.P)(), TU = Rp(), {
        status: wU,
        entry: qU
      } = function(UU) {
        const [jU, eU] = (0, nU.useState)((() => CT(UU)));
        return (0, nU.useEffect)((() => (eU(CT(UU)), UU.subscribe((() => {
          eU(CT(UU))
        })))), [UU]), jU
      }(OU), [uU, AU] = (0, nU.useState)(null), lU = null === wU || void 0 === wU ? void 0 : wU.baf2ColHold;
      (0, nU.useEffect)((() => {
        AU(null)
      }), [lU]);
      const JU = (0, nU.useRef)({
          p: -1,
          n: 0
        }),
        WU = null !== (jU = null === wU || void 0 === wU ? void 0 : wU.baf2ColP) && void 0 !== jU ? jU : -1;
      WU < JU.current.p && JU.current.n++, JU.current.p = WU;
      const aU = (0, nU.useRef)(null),
        [zU] = (0, nU.useState)((() => {
          return (UU = OU.heldAtOpen()) === de || UU === Un ? {
            key: `${WT}colBeltItIn`,
            item: UU
          } : null;
          var UU
        }));
      if (!wU) return null;
      const fU = wU.baf2ColMember,
        tU = wU.baf2ColP >= 0,
        HU = function(UU, jU) {
          if (UU.baf2ColP >= 0 && UU.baf2ColDraw > 0) {
            const jU = UU.baf2ColWant > 0 ? Math.min(1, UU.baf2ColDraw / UU.baf2ColWant) : 0;
            return {
              focus: UU.baf2ColFocusPerS * jU,
              draw: UU.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === UU.baf2ColState && jU && jU.draw > 0 ? {
            ...jU,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(wU, aU.current);
      aU.current = HU.draw > 0 ? HU : null;
      const DU = "slowed" === wU.baf2ColState || "noPower" === wU.baf2ColState,
        RU = XT(wU),
        LU = null !== uU && void 0 !== uU ? uU : wU.baf2ColHold,
        SU = function(UU) {
          var jU, eU;
          return "idle" === UU.baf2ColRxState ? null : null !== (jU = null === (eU = LT(UU)) || void 0 === eU ? void 0 : eU.fix) && void 0 !== jU ? jU : null
        }(wU),
        cU = null === SU && null === zU ? function(UU) {
          var jU;
          const eU = UU.baf2ColSentTo;
          if (!eU) return null;
          const nU = null !== (jU = UU.baf2ColSentHeld) && void 0 !== jU ? jU : null;
          return {
            key: null === nU ? `${WT}colNovaSentToMachine` : `${WT}colNovaSentTo`,
            target: eU,
            held: nU
          }
        }(wU) : null,
        NU = tU ? KU(`${VT}colFocusOf`, {
          focus: fT(wU.baf2ColP),
          need: fT(xe.NOVA_FOCUS)
        }) : null;
      return (0, AO.jsx)(Tp.d, {
        close: pU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, AO.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, AO.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, AO.jsx)(fF.c, {
                  itemName: ve,
                  amount: 0
                })
              }), (0, AO.jsxs)("div", {
                children: [(0, AO.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, kF.f)(KU, ve)
                }), (0, AO.jsx)("p", {
                  children: QT(KU, ST(wU))
                })]
              })]
            }), (0, AO.jsx)(wp.l, {
              onClick: pU
            })]
          }), (0, AO.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, AO.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, AO.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, AO.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: KU(NT(wU), {
                    time: null === RU ? "" : qO(KU, RU)
                  })
                }), (0, AO.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, AO.jsx)("i", {
                    style: {
                      width: (tU ? 100 * wU.baf2ColP / xe.NOVA_FOCUS : 0) + "%"
                    }
                  }, JU.current.n)
                }), (0, AO.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, AO.jsxs)("span", {
                    title: gT(KU),
                    children: [(0, AO.jsx)("b", {
                      children: fT(HU.focus)
                    }), " ", KU(`${VT}colFocusPerS`)]
                  }), (0, AO.jsxs)("span", {
                    className: AF()("Baf2ColDraw", {
                      Short: DU
                    }),
                    children: [(0, AO.jsx)(zF.c, {
                      name: "bolt"
                    }), DU ? KU(`${VT}colDrawOf`, {
                      draw: fT(wU.baf2ColDraw),
                      want: fT(wU.baf2ColWant)
                    }) : KU(`${VT}colPowerPerS`, {
                      rate: fT(HU.draw)
                    })]
                  }), null !== NU && (0, AO.jsx)("span", {
                    className: "Soft",
                    children: NU
                  })]
                })]
              }), (0, AO.jsx)("p", {
                className: AF()("Baf2ColState", xT(wU)),
                children: QT(KU, cT(wU))
              }), null !== SU && (0, AO.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KU(SU)
              }), null === SU && null !== zU && (0, AO.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KU(zU.key, {
                  item: (0, kF.f)(KU, zU.item)
                })
              }), cU && (0, AO.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KU(cU.key, {
                  target: (0, kF.f)(KU, cU.target),
                  amount: String(null !== (eU = cU.held) && void 0 !== eU ? eU : 0)
                })
              }), (0, AO.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, AO.jsx)(bT, {
                  item: de,
                  held: wU.baf2ColSa,
                  need: xe.NOVA_SA,
                  cap: xe.SA_CAP
                }), (0, AO.jsx)(bT, {
                  item: Un,
                  held: wU.baf2ColGd,
                  need: xe.NOVA_GD,
                  cap: xe.GD_CAP
                }), (0, AO.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, AO.jsx)(MT, {
                    item: "Nova Matter"
                  }), (0, AO.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: KU(`${VT}colNovaHeld`, {
                      amount: String(wU.baf2ColOut),
                      cap: String(xe.OUT_CAP)
                    })
                  }), fU && (0, AO.jsx)(wp.o, {
                    className: "Baf2ColTake",
                    disabled: 0 === wU.baf2ColOut,
                    onClick: () => {
                      TU.send(uj, {
                        baf2ColAt: wU.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: KU(`${VT}colTake`)
                  })]
                })]
              }), fU && (0, AO.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": LU,
                className: AF()("Baf2ColHold", {
                  On: LU
                }),
                onClick: UU => {
                  UU.detail > 0 && UU.currentTarget.blur(), AU(!LU), TU.send(uj, {
                    baf2ColAt: wU.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !LU
                  })
                },
                children: [(0, AO.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, AO.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, AO.jsx)("b", {
                    children: KU(`${VT}colHold`)
                  }), (0, AO.jsx)("span", {
                    children: KU(`${VT}colHoldNote`)
                  })]
                })]
              })]
            }), (0, AO.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, AO.jsx)(kT, {
                status: wU,
                entry: qU
              }), (0, AO.jsx)("ul", {
                className: "Baf2ColSlots",
                children: RT(wU.baf2ColLasers, wU.baf2ColSpots, wU.baf2ColLive, HU.beamsOn, null !== (FU = wU.baf2ColGaps) && void 0 !== FU ? FU : 0).map((UU => (0, AO.jsxs)("li", {
                  className: UU.tone,
                  children: [(0, AO.jsx)("b", {
                    children: QT(KU, UU.title)
                  }), null !== UU.hint && (0, AO.jsx)("span", {
                    children: QT(KU, UU.hint)
                  })]
                }, UU.dir)))
              }), (0, AO.jsx)(sT, {
                status: wU
              })]
            })]
          })]
        })
      })
    }
    const PT = "buildAFactory2Game:",
      dT = 36e5,
      Uw = 864e5;

    function jw(UU, jU, eU) {
      return Math.max(0, Math.ceil((UU + jU - Math.max(eU, UU)) / 1e3))
    }

    function ew(UU) {
      return UU.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function nw(UU) {
      return "Homestead" === UU
    }

    function Fw(UU) {
      return function(UU) {
        let jU = 0;
        for (const eU of UU) {
          const UU = /^Island ([1-9]\d{0,5})$/.exec(eU);
          UU && (jU = Math.max(jU, Number(UU[1])))
        }
        return `Island ${jU+1}`
      }(UU.map((UU => UU.baf2IslandName)))
    }

    function Ow(UU, jU) {
      return function(UU) {
        return `${PT}islandsBlocked${UU[0].toUpperCase()}${UU.slice(1)}`
      }("degraded" === UU && 0 === jU ? "stuck" : UU)
    }

    function pw(UU) {
      return UU.filter((UU => {
        var jU;
        return !UU.baf2IslandActive && void 0 === UU.baf2IslandUnreadable && void 0 === (null === (jU = UU.baf2IslandCoop) || void 0 === jU ? void 0 : jU.baf2CoopState)
      })).length
    }

    function Kw(UU) {
      return "coopMoving" === UU || "coopUnreachable" === UU
    }

    function Tw(UU, jU) {
      const eU = jU > 0;
      return {
        change: null === UU && !eU,
        switch: (null === UU || "degraded" === UU || Kw(UU)) && !eU,
        rename: "loading" !== UU && "degraded" !== UU && "stuck" !== UU
      }
    }

    function ww(UU, jU) {
      return void 0 === UU || "corrupt" === UU && jU
    }
    const qw = SF.c + 15e3;

    function uw(UU, jU, eU) {
      if (null !== UU && void 0 !== UU && UU.untilGone) {
        var nU;
        return !("dismiss" === UU.untilGone && void 0 === (null === (nU = jU.baf2IslandCoop) || void 0 === nU ? void 0 : nU.baf2CoopState)) && eU - UU.atMs < qw
      }
      return void 0 !== UU && eU - UU.atMs < SF.c && jU.baf2IslandName === UU.from
    }

    function Aw(UU) {
      return "core" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.core : "islands" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.backToCore : void 0
    }

    function lw(UU) {
      return `\0${UU}\0`
    }

    function Jw(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const nU = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const OU of Object.keys(eU)) nU[OU] = lw(OU);
      let FU = Object.keys(nU).length > 0 ? UU(jU, nU) : UU(jU);
      for (const [OU, pU] of Object.entries(eU)) FU = FU.split(lw(OU)).join(pU);
      return FU
    }

    function Ww(UU, jU) {
      return UU ? jU ? "enabled" : "disabled" : "hidden"
    }
    const aw = {
      removed: `${PT}islandsCoopRemoved`,
      deleted: `${PT}islandsCoopDeleted`,
      notReady: `${PT}islandsCoopNotReady`,
      gone: `${PT}islandsCoopGone`
    };

    function zw(UU) {
      var jU;
      return "member" !== (null === (jU = UU.baf2IslandCoop) || void 0 === jU ? void 0 : jU.baf2CoopRole) && "newer" !== UU.baf2IslandUnreadable
    }

    function fw(UU, jU, eU, nU, FU, OU) {
      const pU = UU.baf2IslandActive,
        KU = UU.baf2IslandUnreadable,
        TU = UU.baf2IslandCoop,
        wU = function(UU, jU, eU) {
          return {
            switch: UU.switch && void 0 === jU,
            delete: UU.change && ww(jU, eU)
          }
        }(jU, KU, nU),
        qU = pU && void 0 !== TU && void 0 === TU.baf2CoopState && "coopUnreachable" === OU,
        uU = {
          switch: Ww((!pU || qU) && void 0 === KU, qU || wU.switch),
          switchLabel: qU ? "tryAgain" : "switch",
          rename: Ww(!0, jU.rename),
          delete: Ww(!pU, wU.delete),
          deleteWaits: !pU && ww(KU, nU),
          people: Ww(void 0 !== UU.baf2IslandInvitable || FU && pU && void 0 === KU && void 0 === TU, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        AU = !pU && wU.delete;
      if (void 0 === TU) return eU ? {
        ...uU,
        delete: Ww(!pU, !1),
        deleteWaits: !1,
        note: AU ? {
          key: `${PT}islandsCoopKeepOwn`
        } : null
      } : uU;
      const lU = TU.baf2CoopState,
        JU = TU.baf2CoopMembers.length > 1,
        WU = {
          ...uU,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== lU && "member" === TU.baf2CoopRole) return {
        ...WU,
        dismiss: Ww(!0, jU.rename),
        note: {
          key: aw[lU],
          names: {
            owner: TU.baf2CoopOwner
          }
        }
      };
      if (void 0 !== lU) {
        let UU = {
          key: `${PT}islandsCoopOwnLost`
        };
        return AU && JU ? UU = {
          key: `${PT}islandsCoopDeleteMembers`
        } : AU && eU && (UU = {
          key: `${PT}islandsCoopKeepOwn`
        }), {
          ...WU,
          delete: Ww(!pU, wU.delete && !JU && !eU),
          deleteWaits: uU.deleteWaits && !JU && !eU,
          note: UU
        }
      }
      if ("member" === TU.baf2CoopRole) return {
        ...uU,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Ww(!0, pU ? jU.switch : jU.rename)
      };
      const aU = TU.baf2CoopManageHere;
      let zU = null;
      var fU;
      aU || pU ? AU && JU ? zU = {
        key: `${PT}islandsCoopDeleteMembers`
      } : AU && eU && (zU = {
        key: `${PT}islandsCoopKeepOwn`
      }) : zU = {
        key: null !== (fU = TU.baf2CoopLeft) && void 0 !== fU && fU.length ? `${PT}islandsCoopManageThereClaim` : `${PT}islandsCoopManageThere`
      };
      return {
        ...uU,
        rename: Ww(!0, jU.rename && aU),
        delete: Ww(!pU, wU.delete && !JU && !eU),
        deleteWaits: uU.deleteWaits && !JU && !eU,
        people: "enabled",
        peopleLabel: "players",
        unshare: Ww(aU && pU && !JU, jU.change),
        remove: aU,
        note: zU
      }
    }

    function tw(UU) {
      var jU;
      const eU = UU.baf2IslandCoop;
      if ("owner" !== (null === eU || void 0 === eU ? void 0 : eU.baf2CoopRole) || void 0 !== eU.baf2CoopState || null === (jU = eU.baf2CoopLeft) || void 0 === jU || !jU.length) return null;
      const nU = UU.baf2IslandActive && eU.baf2CoopManageHere;
      return {
        left: eU.baf2CoopLeft,
        claim: nU,
        goThere: !nU && eU.baf2CoopManageHere
      }
    }

    function Hw(UU) {
      return UU.baf2CoopMembers.length >= UU.baf2CoopMax
    }

    function Dw(UU, jU, eU) {
      return void 0 !== UU && jU < UU.answer && eU - UU.atMs < SF.c
    }
    const Rw = "buildAFactory2Game:";

    function Lw(UU, jU) {
      return {
        onKeyDown: eU => {
          eU.stopPropagation(), eU.nativeEvent.isComposing || 229 === eU.nativeEvent.keyCode || ("Enter" === eU.key ? (eU.preventDefault(), UU()) : "Escape" === eU.key && (eU.preventDefault(), jU()))
        }
      }
    }

    function Sw(UU) {
      return {
        onKeyDown: jU => {
          "Escape" !== jU.key || jU.nativeEvent.isComposing || (jU.preventDefault(), jU.stopPropagation(), UU())
        }
      }
    }

    function Nw(UU) {
      UU.currentTarget.select()
    }

    function Xw(UU, jU) {
      (0, nU.useEffect)((() => {
        var eU;
        UU && (null === (eU = jU.current) || void 0 === eU || eU.scrollIntoView({
          block: "nearest"
        }))
      }), [UU, jU])
    }

    function ow(UU) {
      const [jU, eU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        const jU = document.querySelector(".UiRequests"),
          nU = UU.current;
        if (!jU || !nU || "undefined" === typeof ResizeObserver) return;
        const FU = () => {
          const UU = jU.getBoundingClientRect(),
            FU = nU.getBoundingClientRect(),
            OU = nU.parentElement,
            pU = OU && parseFloat(getComputedStyle(OU).paddingTop) || 0,
            KU = function(UU, jU, eU, nU) {
              if (!UU || UU.height <= 0 || UU.right <= jU.left || UU.left >= jU.right) return null;
              const FU = Math.max(nU, UU.bottom + 8);
              return {
                marginTop: Math.round(FU - nU),
                maxHeight: Math.max(0, Math.floor(eU - FU - nU))
              }
            }(UU, FU, window.innerHeight, pU);
          eU((UU => (null === UU || void 0 === UU ? void 0 : UU.marginTop) === (null === KU || void 0 === KU ? void 0 : KU.marginTop) && (null === UU || void 0 === UU ? void 0 : UU.maxHeight) === (null === KU || void 0 === KU ? void 0 : KU.maxHeight) ? UU : KU))
        };
        FU();
        const OU = new ResizeObserver(FU);
        return OU.observe(jU), window.addEventListener("resize", FU), () => {
          OU.disconnect(), window.removeEventListener("resize", FU)
        }
      }), [UU]), jU
    }

    function Ew() {
      (0, nU.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Bw(UU) {
      (0, nU.useEffect)((() => {
        var jU;
        null === (jU = UU.current) || void 0 === jU || jU.focus()
      }), [UU])
    }

    function Zw(UU) {
      const [jU, eU] = (0, nU.useState)(Date.now);
      return (0, nU.useEffect)((() => {
        const jU = window.setInterval((() => {
          eU(Date.now())
        }), UU);
        return () => {
          window.clearInterval(jU)
        }
      }), [UU]), jU
    }

    function rw(UU) {
      let {
        tier: jU,
        t: eU
      } = UU;
      const {
        kind: nU,
        short: FU
      } = aU(jU), OU = lU(jU, JU), pU = eU(`${Rw}${OU.key}`, {
        ...OU.params,
        name: eU(`${Rw}${zU(jU).nameKey}`)
      });
      return (0, AO.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, AO.jsx)("span", {
          className: AF()("Baf2IslandTierPip", {
            Stage: "tier" !== nU
          }),
          "aria-hidden": "true",
          children: FU
        }), pU]
      })
    }

    function Yw(UU) {
      let {
        note: jU,
        className: eU,
        t: nU
      } = UU;
      return (0, AO.jsx)("p", {
        className: AF()("Baf2IslandNote", eU),
        children: Jw(nU, jU.key, jU.names, jU.params)
      })
    }
    const Iw = "buildAFactory2Game:";

    function Gw(UU) {
      let {
        message: jU,
        arrivedAtMs: eU,
        close: FU,
        leave: OU
      } = UU;
      const pU = Rp(),
        {
          t: KU
        } = (0, aF.P)(),
        TU = Zw(1e3),
        wU = (0, nU.useRef)(null);
      Ew(), (0, nU.useEffect)((() => {
        var UU;
        null === (UU = wU.current) || void 0 === UU || UU.focus()
      }), []);
      const qU = jw(eU, jU.baf2TransferInMs, TU),
        uU = eU + jU.baf2TransferInMs - 1e3,
        [AU, lU] = (0, nU.useState)(null);
      (0, nU.useEffect)((() => {
        const UU = window.setTimeout((() => {
          lU(uU)
        }), Math.max(0, uU - Date.now()));
        return () => {
          window.clearTimeout(UU)
        }
      }), [uU]);
      const JU = AU === uU || TU >= uU,
        WU = jU.baf2TransferIsland,
        aU = jU.baf2TransferOwner;
      return (0, AO.jsx)(Tp.d, {
        close: FU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, AO.jsxs)("section", {
          ref: wU,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              children: [(0, AO.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === aU ? Jw(KU, `${Iw}islandsTransferOwn`, {
                  island: WU
                }) : Jw(KU, `${Iw}islandsTransfer`, {
                  island: WU,
                  owner: aU
                })
              }), (0, AO.jsx)("p", {
                children: JU ? KU(`${Iw}islandsTransferNow`) : KU(`${Iw}islandsTransferIn`, {
                  time: qO(KU, qU)
                })
              })]
            }), (0, AO.jsx)(wp.l, {
              ariaLabel: KU(`${Iw}islandsClose`),
              onClick: FU
            })]
          }), !JU && (0, AO.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, AO.jsx)("p", {
              className: "Baf2TransferNote",
              children: KU(`${Iw}islandsTransferNote`)
            }), (0, AO.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, AO.jsx)(wp.f, {
                onClick: () => {
                  pU.send(ej, {
                    baf2CoopAction: "stay"
                  }), OU()
                },
                children: KU(`${Iw}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var hw = eU(1970),
      Vw = eU(1478),
      yw = eU.n(Vw);
    const iw = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const gw = "buildAFactory2Game:",
      Qw = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Cw(UU, jU, eU) {
      return void 0 === jU ? eU : "string" === typeof jU ? jU : Array.isArray(jU) ? jU.map((jU => "string" === typeof jU ? jU : "translationKey" in jU ? UU(jU.translationKey) : "")).join("") : UU(jU.translationKey)
    }

    function mw(UU) {
      const jU = {};
      for (const [eU, nU] of Object.entries(null !== UU && void 0 !== UU ? UU : {})) jU[eU] = nU < 0 ? wO(nU) : nU.toLocaleString("en-US");
      return jU
    }

    function kw(UU, jU) {
      const eU = jU ? "touch" : "mouse";
      return {
        use: UU(`${gw}lookUse_${eU}`),
        Use: UU(`${gw}lookUseStart_${eU}`)
      }
    }
    const sw = (0, nU.memo)((function(UU) {
      let {
        item: jU
      } = UU;
      return (0, AO.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, AO.jsx)(fF.c, {
          itemName: jU,
          amount: 0
        })
      })
    }));

    function bw(UU) {
      let {
        label: jU,
        percent: eU,
        progress: nU
      } = UU;
      return (0, AO.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, AO.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${jU}: ${nU}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": eU,
          children: (0, AO.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${eU}%`
            }
          })
        }), (0, AO.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: nU
        })]
      })
    }

    function Mw(UU) {
      let {
        chips: jU
      } = UU;
      return (0, AO.jsx)("span", {
        className: "Baf2QuestChips",
        children: jU.map((UU => {
          let [jU, eU, nU] = UU;
          const FU = eU >= nU;
          return (0, AO.jsxs)("span", {
            className: AF()("Baf2QuestChip", {
              Met: FU
            }),
            children: [(0, AO.jsx)(sw, {
              item: jU
            }), (0, AO.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: FU ? `\u2713${nU}` : `${eU}/${nU}`
            })]
          }, jU)
        }))
      })
    }

    function xw(UU, jU) {
      const {
        key: eU,
        params: nU
      } = lU(jU, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return UU(`${gw}${eU}`, {
        ...nU,
        name: UU(`${gw}${zU(jU).nameKey}`)
      })
    }

    function vw(UU) {
      let {
        core: jU,
        t: eU
      } = UU;
      const [nU, FU] = jU, OU = FU > 0 ? Math.floor(100 * nU / FU) : 100;
      return (0, AO.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": eU(`${gw}questCoreLabel`, {
          have: String(nU),
          need: String(FU)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": OU,
        children: [(0, AO.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: eU(`${gw}questCore`, {
            percent: String(OU)
          })
        }), (0, AO.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, AO.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${OU}%`
            }
          })
        })]
      })
    }

    function Pw(UU) {
      let {
        rows: jU,
        t: eU
      } = UU;
      const nU = jU.filter((UU => UU.done)).length;
      return (0, AO.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": eU(`${gw}questStepsProgress`, {
          done: String(nU),
          total: String(jU.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": jU.length,
        "aria-valuenow": nU,
        children: jU.map((UU => (0, AO.jsx)("span", {
          className: AF()("Baf2QuestSegment", {
            Done: UU.done,
            Current: UU.current
          })
        }, UU.id)))
      })
    }
    const dw = (0, nU.memo)(jq, Uq);

    function Uq(UU, jU) {
      const eU = eU => UU.view.itemNames[eU] === jU.view.itemNames[eU];
      return UU.t === jU.t && UU.extra === jU.extra && (null === UU.row.item || eU(UU.row.item)) && UU.row.madeFor.every(eU) && UU.row.also.every(eU) && yw()(UU.row, jU.row)
    }

    function jq(UU) {
      let {
        row: jU,
        view: eU,
        t: nU,
        extra: FU
      } = UU;
      const {
        isTouchScreen: OU
      } = (0, KF.p)(["isTouchScreen"]), pU = jU.item ? function(UU, jU, eU) {
        return 1 !== eU && iw.has(UU) ? WF(jU) : null
      }(jU.key, jU.item, jU.total) : null, KU = pU ? nU(pU) : jU.item ? Cw(nU, eU.itemNames[jU.item], jU.item) : "", TU = jU.also.map((UU => Cw(nU, eU.itemNames[UU], UU))), wU = TU.join(", "), qU = function(UU, jU) {
        var eU;
        return jU.length < 2 ? null !== (eU = jU[0]) && void 0 !== eU ? eU : "" : UU(`${gw}listAnd`, {
          rest: jU.slice(0, -1).join(UU(`${gw}listComma`)),
          last: jU[jU.length - 1]
        })
      }(nU, [KU, ...TU]), uU = nU(`${gw}${jU.key}`, {
        ...kw(nU, OU),
        ...mw(jU.params),
        item: KU,
        also: wU,
        itemList: qU,
        total: String(jU.total)
      }), [AU, ...lU] = uU.split("\n"), JU = jU.total > 1 && !jU.done && !jU.away;
      return (0, AO.jsxs)("li", {
        className: AF()("Baf2QuestStep", {
          Done: jU.done,
          Current: jU.current,
          JustFinished: jU.justFinished,
          Away: jU.away
        }),
        children: [!jU.done && null !== jU.item && (0, AO.jsx)(sw, {
          item: jU.item
        }), (jU.done || null === jU.item) && (0, AO.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: jU.done ? "\u2713" : "\u25cb"
        }), (0, AO.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, AO.jsx)("strong", {
            children: AU
          }), lU.length > 0 && (0, AO.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: lU.join(" ")
          }), !jU.done && jU.madeFor.length > 0 && (0, AO.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: nU("buildAFactory2Game:questRowFor", {
              items: jU.madeFor.map((UU => Cw(nU, eU.itemNames[UU], UU))).join(" \u2192 ")
            })
          }), JU && (0, AO.jsx)(bw, {
            label: AU,
            percent: Math.round(100 * jU.amount / jU.total),
            progress: `${jU.amount.toLocaleString("en-US")}/${jU.total.toLocaleString("en-US")}`
          }), !jU.done && !jU.away && jU.chips && jU.chips.length > 0 && (0, AO.jsx)(Mw, {
            chips: jU.chips
          }), FU]
        })]
      })
    }
    const eq = "buildAFactory2Game:",
      nq = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Fq = {
        on: `${eq}tutorialButtonOn`,
        hud: `${eq}tutorialButtonHud`,
        off: `${eq}tutorialButtonOff`
      },
      Oq = {
        on: `${eq}tutorialPickedOn`,
        hud: `${eq}tutorialPickedHud`,
        off: `${eq}tutorialPickedOff`
      };
    class pq {
      constructor(UU, jU, eU) {
        this.requests = UU, this.quests = jU, this.toasts = eU
      }
      next() {
        const UU = function(UU) {
            return oU[(oU.indexOf(UU) + 1) % oU.length]
          }(this.quests.get().tutorial),
          jU = this.quests.setTutorial(UU);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: UU,
          baf2TutorialSeq: jU
        }), this.toasts.show({
          baf2ToastText: [(0, QU.kd)({
            translationKey: Oq[UU]
          }, QU.B.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Kq(UU, jU) {
      let [eU, nU] = jU;
      return UU(`${gw}${eU}`, mw(nU))
    }

    function Tq(UU) {
      let [jU, eU] = UU;
      return jU + JSON.stringify(eU)
    }

    function wq(UU) {
      let {
        goal: jU,
        t: eU
      } = UU;
      return jU ? (0, AO.jsx)("span", {
        className: "Baf2BookGoal",
        children: eU(`${gw}${jU}`)
      }) : null
    }

    function qq(UU) {
      let {
        view: jU,
        t: eU
      } = UU;
      if (!jU.name) return null;
      const nU = rF(jU.rows);
      return (0, AO.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, AO.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: eU(`${gw}currentQuest`)
        }), (0, AO.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Kq(eU, jU.name)
        }), (0, AO.jsx)(wq, {
          goal: jU.goal,
          t: eU
        }), nU.length > 1 && (0, AO.jsx)(Pw, {
          rows: nU,
          t: eU
        }), (0, AO.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: jU.rows.map((UU => (0, AO.jsx)(dw, {
            row: UU,
            view: jU,
            t: eU
          }, UU.id)))
        }), jU.reward && (0, AO.jsxs)("span", {
          className: "Baf2BookReward",
          children: [eU(`${gw}questReward`), (0, AO.jsx)(sw, {
            item: jU.reward
          }), Cw(eU, jU.itemNames[jU.reward], jU.reward)]
        })]
      })
    }

    function uq(UU) {
      let {
        quest: jU,
        upcoming: eU,
        t: nU
      } = UU;
      return (0, AO.jsxs)("li", {
        className: AF()("Baf2BookQuest", {
          Done: jU[3],
          Upcoming: eU
        }),
        children: [(0, AO.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: jU[3] ? "\u2713" : "\u25cb"
        }), (0, AO.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, AO.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Kq(nU, jU)
          }), (0, AO.jsx)(wq, {
            goal: jU[2],
            t: nU
          })]
        })]
      })
    }

    function Aq(UU) {
      let {
        done: jU,
        total: eU,
        t: nU
      } = UU;
      const FU = eU > 0 ? Math.round(100 * jU / eU) : 0,
        OU = nU(`${gw}questBookChapterProgress`, {
          done: String(jU),
          total: String(eU)
        });
      return (0, AO.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, AO.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": OU,
          "aria-valuemin": 0,
          "aria-valuemax": eU,
          "aria-valuenow": jU,
          children: (0, AO.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${FU}%`
            }
          })
        }), (0, AO.jsx)("span", {
          className: "Baf2BookProgressText",
          children: OU
        })]
      })
    }

    function lq(UU) {
      let {
        view: jU,
        tier: eU,
        quests: nU,
        t: FU
      } = UU;
      const OU = eU === jU.tier,
        pU = (null !== nU && void 0 !== nU ? nU : []).filter((UU => !UU[4])),
        KU = (null !== nU && void 0 !== nU ? nU : []).filter((UU => UU[4])),
        TU = pU.filter((UU => UU[3])).length,
        wU = OU && jU.name ? Tq(jU.name) : null,
        qU = pU.findIndex((UU => !UU[3] && Tq(UU) === wU));
      return (0, AO.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, AO.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, AO.jsx)("h3", {
            children: xw(FU, eU)
          }), pU.length > 0 && (0, AO.jsx)(Aq, {
            done: TU,
            total: pU.length,
            t: FU
          }), OU && jU.core && (0, AO.jsx)(vw, {
            core: jU.core,
            t: FU
          })]
        }), (0, AO.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === nU && OU && (0, AO.jsx)(qq, {
            view: jU,
            t: FU
          }), pU.map(((UU, eU) => eU === qU ? (0, AO.jsx)(qq, {
            view: jU,
            t: FU
          }, Tq(UU)) : (0, AO.jsx)(uq, {
            quest: UU,
            upcoming: !UU[3],
            t: FU
          }, Tq(UU))))]
        }), OU && jU.side && (0, AO.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, AO.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: FU(`${gw}questSide`)
          }), (0, AO.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Kq(FU, jU.side.name)
          }), (0, AO.jsx)(wq, {
            goal: jU.side.goal,
            t: FU
          }), (0, AO.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, AO.jsx)(dw, {
              row: jU.side.row,
              view: jU,
              t: FU
            })
          })]
        }), KU.length > 0 && (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: FU(`${gw}questBookSidesDone`)
          }), (0, AO.jsx)("ol", {
            className: "Baf2BookQuests",
            children: KU.map((UU => (0, AO.jsx)(uq, {
              quest: UU,
              upcoming: !1,
              t: FU
            }, Tq(UU))))
          })]
        })]
      })
    }

    function Jq(UU) {
      var jU, eU, OU;
      let {
        store: pU,
        tutorial: KU,
        close: TU
      } = UU;
      const {
        t: wU
      } = (0, aF.P)(), uU = (0, hw.i)(cF, pU.get()), AU = null !== (jU = uU.tier) && void 0 !== jU ? jU : 1, [lU, JU] = (0, nU.useState)(null), zU = (null === lU || void 0 === lU ? void 0 : lU.at) === AU ? lU.tier : AU, fU = (0, nU.useRef)(null), tU = null !== uU.chapters;
      (0, nU.useEffect)((() => {
        var UU;
        fU.current && (fU.current.scrollTop = 0);
        const jU = null === (UU = fU.current) || void 0 === UU ? void 0 : UU.querySelector(".Baf2BookQuest.Current");
        if (fU.current && jU) {
          const UU = jU.getBoundingClientRect().bottom - fU.current.getBoundingClientRect().bottom;
          UU > 0 && (fU.current.scrollTop += Math.min(UU, jU.getBoundingClientRect().top - fU.current.getBoundingClientRect().top))
        }
      }), [zU, tU]);
      const HU = null === (eU = uU.chapters) || void 0 === eU ? void 0 : eU.find((UU => {
        let [jU] = UU;
        return jU === zU
      }));
      return (0, AO.jsx)(Tp.d, {
        close: TU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, AO.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Qw,
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: wU(`${gw}questBookTitle`)
            }), (0, AO.jsx)(wp.o, {
              className: "Baf2BookTutorialButton",
              disabled: !uU.tutorialKnown,
              ariaLabel: wU(Fq[uU.tutorial]),
              title: wU(Fq[uU.tutorial]),
              onClick: () => {
                KU.next()
              },
              children: (0, AO.jsx)(zF.c, {
                name: nq[uU.tutorial]
              })
            }), (0, AO.jsx)(wp.l, {
              onClick: TU
            })]
          }), (0, AO.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": wU(`${gw}questBookChapters`),
            "data-pad-initial-area": !0,
            children: FU.slice(0, qU()).map(((UU, jU) => {
              const eU = jU + 1,
                {
                  kind: nU,
                  short: FU
                } = aU(eU),
                OU = WU(eU, AU),
                pU = OU ? wU(`${gw}coreAtomicHidden`) : xw(wU, eU);
              return (0, AO.jsx)("li", {
                children: (0, AO.jsx)("button", {
                  type: "button",
                  className: AF()({
                    Stage: "tier" !== nU,
                    Atomic: "atomic" === nU,
                    Current: eU === AU,
                    Selected: eU === zU
                  }),
                  disabled: eU > AU,
                  "aria-pressed": eU === zU,
                  "aria-label": pU,
                  title: OU ? void 0 : pU,
                  onClick: () => {
                    JU({
                      tier: eU,
                      at: AU
                    })
                  },
                  children: OU ? "?" : FU
                })
              }, UU.nameKey)
            }))
          }), (0, AO.jsxs)("div", {
            ref: fU,
            className: "Baf2BookBody",
            children: [BF(uU) && zU === AU && (0, AO.jsx)("p", {
              className: "Baf2BookEmpty",
              children: wU(`${gw}questBookAllDone`)
            }), (0, AO.jsx)(lq, {
              view: uU,
              tier: zU,
              quests: null !== (OU = null === HU || void 0 === HU ? void 0 : HU[1]) && void 0 !== OU ? OU : null,
              t: wU
            })]
          })]
        })
      })
    }
    const Wq = "buildAFactory2Game:";

    function aq(UU) {
      let {
        tiers: jU,
        from: eU,
        tier: nU,
        shown: FU,
        Jl: OU
      } = UU;
      const {
        t: pU
      } = (0, aF.P)(), KU = jU.map(((UU, jU) => {
        const KU = eU + jU,
          {
            kind: TU,
            short: wU
          } = aU(KU),
          qU = WU(KU, nU);
        return (0, AO.jsx)("li", {
          children: (0, AO.jsx)("button", {
            type: "button",
            className: AF()({
              Stage: "tier" !== TU,
              Silhouette: qU,
              Reached: KU <= nU,
              Current: KU === nU,
              Next: KU === nU + 1,
              Selected: KU === FU
            }),
            disabled: qU,
            "aria-pressed": KU === FU,
            "aria-label": qU ? pU(`${Wq}coreAtomicHidden`) : void 0,
            title: qU ? void 0 : pU(`${Wq}${UU.nameKey}`),
            onClick: () => {
              OU(KU)
            },
            children: qU ? "?" : wU
          })
        }, UU.nameKey)
      }));
      return (0, AO.jsx)(AO.Fragment, {
        children: KU
      })
    }

    function zq(UU) {
      let {
        id: jU,
        label: eU,
        tiers: nU,
        from: FU,
        ...OU
      } = UU;
      return (0, AO.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, AO.jsx)("span", {
          id: jU,
          className: "Baf2CoreLadderLabel",
          children: eU
        }), (0, AO.jsx)("ol", {
          "aria-labelledby": jU,
          children: (0, AO.jsx)(aq, {
            ...OU,
            tiers: nU,
            from: FU
          })
        })]
      })
    }

    function fq(UU) {
      const {
        t: jU
      } = (0, aF.P)(), eU = FU.findIndex((UU => void 0 !== UU.stage)), nU = FU.findIndex((UU => void 0 !== UU.reactorTier)), OU = eU < 0 ? FU : FU.slice(0, eU), pU = eU < 0 ? [] : FU.slice(eU, nU < 0 ? void 0 : nU), TU = nU < 0 || !KU() ? [] : FU.slice(nU);
      return (0, AO.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, AO.jsx)(zq, {
          ...UU,
          id: "baf2CoreTiersLabel",
          label: jU(`${Wq}coreTiersLabel`),
          tiers: OU,
          from: 1
        }), pU.length > 0 && (0, AO.jsx)(zq, {
          ...UU,
          id: "baf2CoreStagesLabel",
          label: jU(`${Wq}coreStagesLabel`),
          tiers: pU,
          from: eU + 1
        }), TU.length > 0 && (0, AO.jsx)(zq, {
          ...UU,
          id: "baf2CoreAtomicLabel",
          label: jU(`${Wq}coreAtomicLabel`),
          tiers: TU,
          from: nU + 1
        })]
      })
    }
    const tq = "buildAFactory2Game:";

    function Hq(UU) {
      let {
        item: jU,
        itemNames: eU,
        children: nU
      } = UU;
      return (0, AO.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, AO.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, AO.jsx)(fF.c, {
            itemName: jU,
            amount: 0
          })
        }), (0, AO.jsx)(tF.c, {
          text: eU[jU]
        }), nU]
      })
    }

    function Dq(UU) {
      const jU = new Map;
      for (const {
          block: nU
        }
        of UU.newDeposits) {
        var eU;
        jU.set(nU, (null !== (eU = jU.get(nU)) && void 0 !== eU ? eU : 0) + 1)
      }
      return [...jU]
    }

    function Rq(UU) {
      let {
        value: jU,
        label: eU,
        more: nU
      } = UU;
      return (0, AO.jsxs)("li", {
        children: [(0, AO.jsx)("strong", {
          children: jU
        }), (0, AO.jsx)("span", {
          children: eU
        }), nU > 0 && (0, AO.jsxs)("em", {
          children: ["+", nU]
        })]
      })
    }

    function Lq(UU) {
      let {
        items: jU,
        itemNames: eU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)(), [OU, pU] = (0, nU.useState)(null), KU = null !== OU && jU.includes(OU) ? OU : null;
      return (0, AO.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, AO.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: FU(`${tq}coreRewardUnlocks`)
        }), (0, AO.jsx)("ul", {
          children: jU.map((UU => (0, AO.jsx)("li", {
            children: (0, AO.jsx)("button", {
              type: "button",
              className: AF()("Baf2PanelIcon", {
                Picked: UU === KU
              }),
              title: (0, kF.f)(FU, UU),
              "aria-label": (0, kF.f)(FU, UU),
              "aria-pressed": UU === KU,
              onClick: () => {
                pU(UU === KU ? null : UU)
              },
              children: (0, AO.jsx)(fF.c, {
                itemName: UU,
                amount: 0
              })
            })
          }, UU)))
        }), (0, AO.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== KU && (0, AO.jsxs)(AO.Fragment, {
            children: [(0, AO.jsx)(tF.c, {
              text: eU[KU]
            }), " \xb7 ", (0, AO.jsx)(tF.c, {
              text: eU[NU(KU)]
            })]
          }), null === KU && FU(`${tq}coreRecipeTap`)]
        })]
      })
    }

    function Sq(UU) {
      var jU, eU;
      let {
        def: nU,
        tier: FU,
        itemNames: OU
      } = UU;
      const {
        t: pU
      } = (0, aF.P)(), KU = FU > 1 ? zU(FU - 1) : void 0, TU = Math.round(2 * nU.islandRadius), wU = KU ? Math.round(2 * KU.islandRadius) : TU, qU = FU >= 3 ? un(FU) : null;
      return (0, AO.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, AO.jsxs)("ul", {
          className: AF()("Baf2CoreStats", {
            Four: null !== qU
          }),
          children: [(0, AO.jsx)(Rq, {
            value: `${TU}\xd7${TU}`,
            label: pU(`${tq}coreStatIsland`),
            more: TU - wU
          }), (0, AO.jsx)(Rq, {
            value: String(nU.machineAllowance),
            label: pU(`${tq}coreStatMachines`),
            more: nU.machineAllowance - (null !== (jU = null === KU || void 0 === KU ? void 0 : KU.machineAllowance) && void 0 !== jU ? jU : nU.machineAllowance)
          }), (0, AO.jsx)(Rq, {
            value: String(nU.beltAllowance),
            label: pU(`${tq}coreStatBelts`),
            more: nU.beltAllowance - (null !== (eU = null === KU || void 0 === KU ? void 0 : KU.beltAllowance) && void 0 !== eU ? eU : nU.beltAllowance)
          }), null !== qU && (0, AO.jsx)(Rq, {
            value: String(qU),
            label: pU(`${tq}coreStatStorage`),
            more: qU - (KU ? un(FU - 1) : qU)
          })]
        }), nU.reward && (0, AO.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, AO.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: pU(`${tq}coreRewardItem`)
          }), (0, AO.jsx)(Hq, {
            item: nU.reward,
            itemNames: OU
          })]
        }), nU.newDeposits.length > 0 && (0, AO.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, AO.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: pU(nU.newDeposits.length > 1 ? `${tq}coreRewardDeposits` : `${tq}coreRewardDeposit`)
          }), Dq(nU).map((UU => {
            let [jU, eU] = UU;
            return (0, AO.jsx)(Hq, {
              item: jU,
              itemNames: OU,
              children: eU > 1 && ` \xd7${eU}`
            }, jU)
          }))]
        }), nU.unlocks.length > 0 && (0, AO.jsx)(Lq, {
          items: nU.unlocks,
          itemNames: OU
        }), (0, AO.jsx)(cq, {
          tier: FU
        })]
      })
    }

    function cq(UU) {
      let {
        tier: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)(), nU = nF[jU];
      if (!nU) return null;
      const FU = eF(jU, 0, 0).barrierMax !== eF(jU - 1, 0, 0).barrierMax;
      return (0, AO.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, AO.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, AO.jsx)(fF.c, {
            itemName: FU ? xn.Chestplate : Mn,
            amount: 0
          })
        }), eU(`${tq}gearPerkLine`, {
          perk: eU(`${tq}${nU}`)
        })]
      })
    }

    function Nq(UU, jU) {
      return null === UU ? jU : UU.value
    }

    function Xq(UU, jU, eU, nU) {
      return null === UU || eU - UU.atMs >= nU ? null : Object.is(UU.value, jU) ? UU.armed ? null : UU : UU.armed ? UU : {
        ...UU,
        armed: !0
      }
    }

    function oq(UU, jU) {
      const eU = jU.filter((jU => {
        var eU;
        return !1 !== (null === (eU = UU.get(jU)) || void 0 === eU ? void 0 : eU.value)
      }));
      for (const [nU, FU] of UU) FU.value && !jU.includes(nU) && eU.push(nU);
      return eU
    }

    function Eq(UU, jU) {
      const [eU, FU] = (0, nU.useState)((() => new Map)), OU = () => {
        FU((jU => function(UU, jU, eU, nU) {
          var FU;
          let OU = null;
          for (const [pU, KU] of UU) {
            const FU = Xq(KU, jU(pU), eU, nU);
            FU !== KU && (OU ??= new Map(UU), null === FU ? OU.delete(pU) : OU.set(pU, FU))
          }
          return null !== (FU = OU) && void 0 !== FU ? FU : UU
        }(jU, UU, Date.now(), SF.c)))
      };
      (0, nU.useEffect)((() => {
        OU()
      }), [jU]), (0, nU.useEffect)((() => {
        if (0 === eU.size) return;
        const UU = Math.min(...[...eU.values()].map((UU => UU.atMs))),
          jU = setTimeout(OU, Math.max(0, UU + SF.c - Date.now()) + 1);
        return () => {
          clearTimeout(jU)
        }
      }), [eU, jU]);
      return [eU, (jU, eU) => {
        FU((nU => {
          const FU = new Map(nU);
          return FU.set(jU, function(UU, jU, eU) {
            return {
              value: UU,
              atMs: eU,
              armed: !Object.is(UU, jU)
            }
          }(eU, UU(jU), Date.now())), FU
        }))
      }]
    }
    const Bq = "buildAFactory2Game:";

    function Zq(UU) {
      let {
        message: jU,
        itemNames: eU
      } = UU;
      const FU = Rp(),
        {
          t: OU
        } = (0, aF.P)(),
        [pU, KU] = (0, nU.useState)(!1),
        [TU, wU] = function(UU) {
          const [jU, eU] = Eq((jU => UU.includes(jU)), UU);
          return [oq(jU, UU), eU]
        }(jU.baf2CoreBankPaused),
        qU = new Set(TU),
        uU = [...jU.baf2CoreBanked];
      for (const nU of qU) uU.some((UU => {
        let [jU] = UU;
        return jU === nU
      })) || uU.push([nU, 0]);
      return 0 === uU.length ? null : (0, AO.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, AO.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": pU,
          onClick: () => {
            KU(!pU)
          },
          children: [(0, AO.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: OU(`${Bq}coreBankedLater`)
          }), (0, AO.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: uU.map((UU => {
              let [jU, eU] = UU;
              const nU = qU.has(jU);
              return (0, AO.jsxs)("span", {
                className: AF()({
                  Paused: nU
                }),
                title: nU ? OU(`${Bq}coreBankPausedTag`) : void 0,
                children: [(0, AO.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, AO.jsx)(fF.c, {
                    itemName: jU,
                    amount: 0
                  })
                }), eU, nU && (0, AO.jsx)(zF.c, {
                  name: "pause"
                })]
              }, jU)
            }))
          }), (0, AO.jsx)(zF.c, {
            name: pU ? "angle-up" : "angle-down"
          })]
        }), pU && (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)("ul", {
            children: uU.map((UU => {
              let [jU, nU] = UU;
              const pU = qU.has(jU);
              return (0, AO.jsxs)("li", {
                children: [(0, AO.jsxs)(Hq, {
                  item: jU,
                  itemNames: eU,
                  children: [(0, AO.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: nU
                  }), pU && (0, AO.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: OU(`${Bq}coreBankPausedTag`)
                  })]
                }), (0, AO.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, AO.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === nU,
                    onClick: () => {
                      FU.send(tU, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: jU,
                        baf2CoreAmount: nU
                      })
                    },
                    children: OU(`${Bq}coreTake`)
                  }), (0, AO.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      FU.send(tU, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: jU
                      }), wU(jU, !pU)
                    },
                    children: OU(pU ? `${Bq}coreBankResume` : `${Bq}coreBankStop`)
                  })]
                })]
              }, jU)
            }))
          }), (0, AO.jsx)("p", {
            className: "Baf2CoreHint",
            children: OU(`${Bq}coreBankNote`)
          })]
        })]
      })
    }
    const rq = "buildAFactory2Game:";

    function Yq(UU) {
      const jU = Math.max(0, Math.floor(UU));
      return `${Math.floor(jU/60)}:${String(jU%60).padStart(2,"0")}`
    }

    function Iq(UU) {
      let {
        item: jU
      } = UU;
      return (0, AO.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, AO.jsx)(fF.c, {
          itemName: jU,
          amount: 0
        })
      })
    }

    function Gq() {
      return (0, AO.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, AO.jsx)(zF.c, {
          name: "bolt"
        })
      })
    }

    function hq(UU) {
      let {
        charge: jU,
        hint: eU,
        itemNames: nU
      } = UU;
      const FU = Rp(),
        {
          t: OU
        } = (0, aF.P)(),
        [pU, KU, TU, wU, qU, uU, AU] = jU,
        [lU, JU] = function(UU) {
          var jU;
          const [eU, nU] = Eq((() => UU), UU);
          return [Nq(null !== (jU = eU.get("")) && void 0 !== jU ? jU : null, UU), UU => {
            nU("", UU)
          }]
        }(AU),
        WU = lU === AU ? uU : !lU,
        aU = wU >= qU,
        zU = pU.find((UU => {
          let [, jU, eU] = UU;
          return eU < .9 * jU
        }));
      let fU = `${rq}coreChargeWaiting`,
        HU = {};
      return aU ? fU = `${rq}coreChargeDone` : lU ? fU = `${rq}coreChargeStopped` : WU && eU ? (fU = `${rq}${eU[0]}`, HU = {
        item: (0, kF.f)(OU, eU[1])
      }) : WU && zU ? (fU = `${rq}coreChargeShort`, HU = {
        item: (0, kF.f)(OU, zU[0])
      }) : WU && KU > 0 && !TU ? fU = `${rq}coreChargePower` : WU && (fU = `${rq}coreChargeRunning`), (0, AO.jsxs)("div", {
        className: AF()("Baf2CoreCharge", {
          Waiting: !WU && !aU,
          Done: aU
        }),
        children: [(0, AO.jsxs)("h4", {
          children: [OU(`${rq}coreChargeTitle`), (0, AO.jsx)("span", {
            children: OU(`${rq}coreChargeProgress`, {
              done: Yq(wU),
              need: Yq(qU)
            })
          })]
        }), (0, AO.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, AO.jsx)("div", {
            style: {
              width: 100 * Math.min(wU, qU) / qU + "%"
            }
          })
        }), (0, AO.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [pU.map((UU => {
            var jU;
            let [eU, FU, pU] = UU;
            const KU = pU >= .9 * FU;
            return (0, AO.jsxs)("li", {
              className: AF()({
                Done: KU,
                Short: WU && !KU
              }),
              children: [(0, AO.jsx)(Iq, {
                item: eU
              }), (0, AO.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, AO.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, AO.jsx)(tF.c, {
                    text: null !== (jU = nU[eU]) && void 0 !== jU ? jU : eU
                  }), (0, AO.jsx)("span", {
                    children: OU(`${rq}coreChargeItem`, {
                      now: String(pU),
                      need: String(FU)
                    })
                  })]
                }), (0, AO.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, AO.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*pU/FU)}%`
                    }
                  })
                })]
              })]
            }, eU)
          })), KU > 0 && (0, AO.jsxs)("li", {
            className: AF()("Baf2CoreChargePower", {
              Short: WU && !TU
            }),
            children: [(0, AO.jsx)(Gq, {}), (0, AO.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, AO.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, AO.jsx)("span", {
                  children: OU(`${rq}coreChargePowerRow`, {
                    power: Fj(KU)
                  })
                })
              })
            })]
          })]
        }), (0, AO.jsx)("p", {
          className: "Baf2CoreHint",
          children: OU(fU, HU)
        }), !aU && (WU || lU) && (0, AO.jsx)("button", {
          type: "button",
          className: AF()("Baf2CoreChargeToggle", {
            Stopped: lU
          }),
          onClick: () => {
            FU.send(tU, {
              baf2CoreAction: "chargePause"
            }), JU(!lU)
          },
          children: OU(lU ? `${rq}coreChargeRestart` : `${rq}coreChargeStop`)
        })]
      })
    }

    function Vq(UU) {
      let {
        charge: jU,
        reached: eU,
        itemNames: nU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)();
      return (0, AO.jsxs)("div", {
        className: AF()("Baf2CoreCharge", {
          Done: eU
        }),
        children: [(0, AO.jsxs)("h4", {
          children: [FU(`${rq}coreChargeTitle`), (0, AO.jsx)("span", {
            children: FU(`${rq}coreChargeSpecTime`, {
              time: Yq(jU.seconds)
            })
          })]
        }), (0, AO.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [jU.items.map((UU => {
            var jU;
            let {
              item: OU,
              amount: pU
            } = UU;
            return (0, AO.jsxs)("li", {
              className: AF()({
                Done: eU
              }),
              children: [(0, AO.jsx)(Iq, {
                item: OU
              }), (0, AO.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, AO.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, AO.jsx)(tF.c, {
                    text: null !== (jU = nU[OU]) && void 0 !== jU ? jU : OU
                  }), (0, AO.jsx)("span", {
                    children: FU(`${rq}coreChargeSpecItem`, {
                      need: String(pU)
                    })
                  })]
                })
              })]
            }, OU)
          })), jU.powerPerS > 0 && (0, AO.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, AO.jsx)(Gq, {}), (0, AO.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, AO.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, AO.jsx)("span", {
                  children: FU(`${rq}coreChargePowerRow`, {
                    power: Fj(jU.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const yq = "buildAFactory2Game:";

    function iq(UU) {
      let {
        def: jU,
        reached: eU,
        banked: nU,
        itemNames: FU
      } = UU;
      const {
        t: OU
      } = (0, aF.P)();
      return (0, AO.jsx)("ul", {
        className: "Baf2CoreCost",
        children: jU.cost.map((UU => {
          let {
            item: jU,
            amount: pU
          } = UU;
          const KU = eU ? 0 : nU(jU);
          return (0, AO.jsx)("li", {
            children: (0, AO.jsx)(Hq, {
              item: jU,
              itemNames: FU,
              children: (0, AO.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: KU > 0 ? OU(`${yq}coreBankedFor`, {
                  amount: String(KU),
                  total: String(pU)
                }) : `\xd7${pU}`
              })
            })
          }, jU)
        }))
      })
    }

    function gq(UU, jU) {
      if (jU >= qU()) return UU(`${yq}coreMaxTier`);
      const eU = wU[jU + 1];
      return eU && !eU.startsWith("upgradeCore") ? UU(`${yq}coreGateQuest`, {
        quest: UU(`${yq}quest_${eU}`)
      }) : UU(`${yq}coreGateClosed`)
    }

    function Qq() {
      const {
        t: UU
      } = (0, aF.P)(), jU = Rp(), eU = (0, nU.useRef)(null), FU = (0, nU.useRef)(Date.now());
      return Xw(!0, eU), (0, AO.jsx)("div", {
        ref: eU,
        className: "Baf2CoreGrow",
        children: (0, AO.jsx)(wp.o, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - FU.current >= 600 && jU.send(tU, {
              baf2CoreAction: "submit"
            })
          },
          children: UU(`${yq}coreGrow`)
        })
      })
    }

    function Cq(UU) {
      let {
        message: jU,
        itemNames: eU,
        next: nU
      } = UU;
      const FU = Rp(),
        {
          t: OU
        } = (0, aF.P)(),
        pU = jU.baf2CoreTier,
        KU = jU.baf2CoreReady,
        TU = jU.baf2CoreNeeds.filter((UU => {
          let [, jU, eU, nU] = UU;
          return nU > 0 && jU < eU
        })),
        wU = jU.baf2CoreNeeds.every((UU => {
          let [, jU, eU] = UU;
          return jU >= eU
        })),
        qU = jU.baf2CoreKeep;
      return (0, AO.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, AO.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [KU && (0, AO.jsx)(Qq, {}), (0, AO.jsx)("h3", {
            children: OU(`${yq}coreBring`)
          }), (0, AO.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: jU.baf2CoreNeeds.map((UU => {
              let [jU, nU, pU, KU] = UU;
              return (0, AO.jsxs)("li", {
                className: AF()({
                  Done: nU >= pU
                }),
                children: [(0, AO.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, AO.jsx)(fF.c, {
                    itemName: jU,
                    amount: 0
                  })
                }), (0, AO.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, AO.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, AO.jsx)(tF.c, {
                      text: eU[jU]
                    }), (0, AO.jsxs)("span", {
                      children: [nU, "/", pU]
                    })]
                  }), (0, AO.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, AO.jsx)("div", {
                      style: {
                        width: 100 * nU / pU + "%"
                      }
                    }), KU > 0 && (0, AO.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * KU / pU + "%"
                      }
                    })]
                  })]
                }), KU > 0 && nU < pU && (0, AO.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    FU.send(tU, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: jU
                    })
                  },
                  children: OU(`${yq}coreDeposit`, {
                    amount: String(KU)
                  })
                })]
              }, jU)
            }))
          }), jU.baf2CoreCharge && (0, AO.jsx)(hq, {
            charge: jU.baf2CoreCharge,
            hint: jU.baf2CoreChargeHint,
            itemNames: eU
          }), !KU && TU.length > 1 && (0, AO.jsx)(wp.o, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              FU.send(tU, {
                baf2CoreAction: "submit"
              })
            },
            children: OU(`${yq}coreHandOver`)
          }), !KU && void 0 !== qU && (0, AO.jsx)("p", {
            className: "Baf2CoreHint",
            children: OU(`${yq}coreKeepRest`, {
              item: (0, kF.f)(OU, qU)
            })
          }), !KU && !wU && 0 === TU.length && void 0 === qU && (0, AO.jsx)("p", {
            className: "Baf2CoreHint",
            children: OU(`${yq}coreNothingHeld`)
          }), (0, AO.jsx)(Zq, {
            message: jU,
            itemNames: eU
          })]
        }), (0, AO.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, AO.jsx)("h3", {
            children: OU(`${yq}coreRewards`)
          }), (0, AO.jsx)(Sq, {
            def: nU,
            tier: pU + 1,
            itemNames: eU
          })]
        })]
      })
    }

    function mq(UU) {
      let {
        message: jU,
        itemNames: eU,
        shown: nU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)(), OU = jU.baf2CoreTier, pU = zU(nU), KU = nU <= OU, TU = new Map(jU.baf2CoreBanked), wU = !fU(OU, HU(jU)) && nU === OU;
      return (0, AO.jsxs)("div", {
        className: AF()("Baf2CoreBody", {
          Locked: !KU
        }),
        children: [(0, AO.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, AO.jsx)("h3", {
            children: FU(KU ? `${yq}coreItTook` : `${yq}coreItNeeds`)
          }), 0 === pU.cost.length && (0, AO.jsx)("p", {
            className: "Baf2CoreHint",
            children: FU(`${yq}coreTierStart`)
          }), pU.cost.length > 0 && (0, AO.jsx)(iq, {
            def: pU,
            reached: KU,
            banked: UU => {
              var jU;
              return function(UU, jU, eU, nU) {
                let FU = UU;
                for (let pU = jU + 2; pU <= eU; pU++) {
                  var OU;
                  const UU = zU(pU).cost.find((UU => UU.item === nU)),
                    jU = Math.min(FU, null !== (OU = null === UU || void 0 === UU ? void 0 : UU.amount) && void 0 !== OU ? OU : 0);
                  if (pU === eU) return jU;
                  FU -= jU
                }
                return 0
              }(null !== (jU = TU.get(UU)) && void 0 !== jU ? jU : 0, OU, nU, UU)
            },
            itemNames: eU
          }), pU.charge && (0, AO.jsx)(Vq, {
            charge: pU.charge,
            reached: KU,
            itemNames: eU
          }), wU && (0, AO.jsxs)(AO.Fragment, {
            children: [(0, AO.jsx)("p", {
              className: "Baf2CoreHint",
              children: gq(FU, OU)
            }), (0, AO.jsx)(Zq, {
              message: jU,
              itemNames: eU
            })]
          })]
        }), (0, AO.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, AO.jsx)("h3", {
            children: FU(KU ? `${yq}coreGave` : `${yq}coreLockedRewards`)
          }), (0, AO.jsx)(Sq, {
            def: pU,
            tier: nU,
            itemNames: eU
          })]
        })]
      })
    }

    function kq(UU, jU) {
      const {
        key: eU,
        params: nU
      } = lU(jU - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return UU(`${yq}${eU}`, nU)
    }
    const sq = "buildAFactory2Game:",
      bq = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Mq = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function xq(UU) {
      let {
        view: jU,
        close: eU,
        askIslands: FU
      } = UU;
      const {
        t: OU
      } = (0, aF.P)(), [pU, KU] = (0, nU.useState)(!1);
      (0, nU.useEffect)((() => {
        if (!pU) return;
        const UU = window.setTimeout((() => {
          KU(!1)
        }), SF.c);
        return () => {
          window.clearTimeout(UU)
        }
      }), [pU]);
      const {
        message: TU,
        itemNames: wU
      } = jU, qU = TU.baf2CoreTier, uU = zU(qU), AU = fU(qU, HU(TU)), [WU, aU] = TU.baf2CoreMachines, [tU, DU] = TU.baf2CoreBelts, RU = TU.baf2CoreStorage, LU = TU.baf2CoreReady, [SU, cU] = (0, nU.useState)(null), NU = (null === SU || void 0 === SU ? void 0 : SU.at) === qU && SU.ready === LU ? SU.tier : AU ? qU + 1 : qU;
      let XU = "coreTierLocked";
      NU <= qU ? XU = "coreTierReached" : NU === qU + 1 && (XU = "coreTierNext");
      const oU = OU(`${sq}${zU(NU).nameKey}`),
        EU = NU === qU + 1 ? AU : null,
        BU = lU(NU, {
          tier: XU,
          stage: bq[XU],
          atomic: Mq[XU]
        }),
        ZU = OU(`${sq}${BU.key}`, {
          ...BU.params,
          name: oU
        }),
        rU = lU(qU, JU),
        YU = OU(`${sq}${rU.key}`, {
          ...rU.params,
          name: OU(`${sq}${uU.nameKey}`)
        });
      return (0, AO.jsx)(Tp.d, {
        close: eU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, AO.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              children: [(0, AO.jsx)("h2", {
                id: "baf2CoreTitle",
                children: OU(`${sq}coreTitle`)
              }), void 0 !== TU.baf2CoreIslandName && (0, AO.jsx)("p", {
                className: "Baf2CoreIsland",
                children: TU.baf2CoreIslandName
              }), (0, AO.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, AO.jsx)("span", {
                  children: YU
                }), (0, AO.jsx)("span", {
                  className: AF()({
                    Full: WU >= aU
                  }),
                  children: OU(`${sq}coreMachineCount`, {
                    amount: String(WU),
                    total: String(aU)
                  })
                }), (0, AO.jsx)("span", {
                  className: AF()({
                    Full: tU >= DU
                  }),
                  children: OU(`${sq}coreBeltCount`, {
                    amount: String(tU),
                    total: String(DU)
                  })
                }), void 0 !== RU && (0, AO.jsx)("span", {
                  className: AF()({
                    Full: RU[0] >= RU[1]
                  }),
                  children: OU(`${sq}coreStorageCount`, {
                    amount: String(RU[0]),
                    total: String(RU[1])
                  })
                })]
              })]
            }), (0, AO.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [TU.baf2CoreIslands && (0, AO.jsx)(wp.f, {
                className: "Baf2CoreIslandsButton",
                disabled: pU,
                onClick: () => {
                  KU(!0), FU()
                },
                children: OU(`${sq}islandsOpenButton`)
              }), (0, AO.jsx)(wp.l, {
                onClick: eU
              })]
            })]
          }), (0, AO.jsx)(fq, {
            tier: qU,
            shown: NU,
            Jl: UU => {
              cU({
                tier: UU,
                at: qU,
                ready: LU
              })
            }
          }), (0, AO.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [ZU, NU > qU + 1 && (0, AO.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: kq(OU, NU)
            })]
          }), 6 === NU && NU > qU && (0, AO.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: OU(`${sq}coreStagesNote`)
          }), 11 === NU && NU > qU && (0, AO.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: OU(`${sq}coreAtomicNote`)
          }), EU && (0, AO.jsx)(Cq, {
            message: TU,
            itemNames: wU,
            next: EU
          }), !EU && (0, AO.jsx)(mq, {
            message: TU,
            itemNames: wU,
            shown: NU
          })]
        })
      })
    }
    const vq = {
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
    const Pq = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: xF,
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

    function dq(UU) {
      return UU.baf2DropCometOreOnly ? "dropCometOre" : UU.baf2DropCometIsotope ? "seed" === UU.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Uu(UU) {
      let {
        message: jU,
        quests: eU,
        close: FU,
        leave: OU
      } = UU;
      const pU = Rp(),
        {
          t: KU
        } = (0, aF.P)(),
        TU = (0, hw.i)(cF, eU.get()),
        wU = function(UU) {
          var jU;
          if (!EU(UU.tutorial)) return null;
          const eU = UU.rows.find((UU => UU.current)),
            nU = eU ? vq[eU.key] : void 0;
          return null !== (jU = null !== nU && void 0 !== nU ? nU : UU.side ? vq[UU.side.row.key] : void 0) && void 0 !== jU ? jU : null
        }(TU),
        qU = null === TU.tier || dF(TU.tier),
        uU = qU ? Pq : Pq.filter((UU => {
          let {
            item: jU
          } = UU;
          return jU !== xF
        })),
        [AU, lU] = (0, nU.useState)(null),
        JU = null !== AU && void 0 !== AU ? AU : !jU.baf2DropFoundSalvage && qU,
        WU = jU.baf2DropRuinDistance,
        aU = jU.baf2DropComet,
        zU = jU.baf2DropOldWorks,
        fU = jU.baf2DropGrove,
        tU = function(UU) {
          return 2 + Number(void 0 !== UU.baf2DropComet) + Number(!!UU.baf2DropOwedComet || void 0 !== UU.baf2DropOwedWaitMinutes) + Number(void 0 !== UU.baf2DropDigDistance) + Number(void 0 !== UU.baf2DropOldWorks) + Number(void 0 !== UU.baf2DropGrove)
        }(jU),
        HU = UU => {
          pU.send("baf2Drop", {
            baf2DropTo: UU
          }), OU()
        };
      let DU = KU("buildAFactory2Game:dropRuinNone");
      if (null !== WU) {
        let UU = jU.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        jU.baf2DropRuinOldWorks && (UU = "dropRuinOldWorks");
        const eU = void 0 === jU.baf2DropRuinCluster ? KU("buildAFactory2Game:dropRuinOpen") : KU("buildAFactory2Game:dropRuinCluster", {
          count: String(jU.baf2DropRuinCluster)
        });
        DU = `${KU(`buildAFactory2Game:${UU}`,{distance:String(WU)})} ${eU}`
      }
      let RU = KU("buildAFactory2Game:dropBelowDescription");
      void 0 !== jU.baf2DropBelowLook && (RU = KU("buildAFactory2Game:dropBelowLook", {
        look: KU(jU.baf2DropBelowLook)
      }));
      const LU = "buildAFactory2Game:wildsRegion_survivorGrove" === jU.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        SU = qO(KU, 60 * function(UU) {
          const [jU, eU] = (0, nU.useState)((() => Date.now())), [FU, OU] = (0, nU.useState)(jU);
          return (0, nU.useEffect)((() => {
            const UU = Date.now();
            eU(UU), OU(UU)
          }), [UU]), (0, nU.useEffect)((() => {
            const UU = window.setInterval((() => {
              OU(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(UU)
            }
          }), []), Math.max(1, UU.baf2DropRenewMinutes - Math.floor((FU - jU) / 6e4))
        }(jU)),
        cU = function(UU, jU, eU) {
          return "ruin" === UU && !eU || "owed" === UU && !jU.baf2DropOwedComet ? null : UU
        }(wU, jU, null !== WU),
        NU = function(UU) {
          for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
          return AF()("Baf2DropTile", ...eU, {
            Wanted: cU === UU
          })
        };
      return (0, AO.jsx)(Tp.d, {
        close: FU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, AO.jsxs)("section", {
          className: AF()("Baf2Panel Baf2DropMap", {
            Many: tU >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              children: [(0, AO.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: KU("buildAFactory2Game:dropMapTitle")
              }), (0, AO.jsx)("p", {
                children: KU("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, AO.jsx)(wp.l, {
              onClick: FU
            })]
          }), (0, AO.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== aU && (0, AO.jsxs)(wp.I, {
              className: NU("comet", "Baf2DropComet"),
              onClick: () => {
                HU("comet")
              },
              children: [(0, AO.jsx)("strong", {
                children: KU("buildAFactory2Game:dropComet")
              }), (0, AO.jsx)("span", {
                children: KU(`buildAFactory2Game:${dq(jU)}`, {
                  distance: String(aU)
                })
              })]
            }), jU.baf2DropOwedComet && (0, AO.jsxs)(wp.I, {
              className: NU("owed", "Baf2DropComet"),
              onClick: () => {
                HU("owed")
              },
              children: [(0, AO.jsx)("strong", {
                children: KU("buildAFactory2Game:dropOwedComet")
              }), (0, AO.jsx)("span", {
                children: jU.baf2DropOwedIsotope ? KU("buildAFactory2Game:dropOwedIsotopeDescription") : KU("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== jU.baf2DropOwedWaitMinutes && (0, AO.jsxs)(wp.I, {
              className: NU("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, AO.jsx)("strong", {
                children: KU("buildAFactory2Game:dropOwedComet")
              }), (0, AO.jsx)("span", {
                children: KU("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(jU.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, AO.jsxs)(wp.f, {
              className: NU("below"),
              onClick: () => {
                HU("below")
              },
              children: [(0, AO.jsx)("strong", {
                children: KU("buildAFactory2Game:dropBelow")
              }), (0, AO.jsx)("span", {
                children: RU
              })]
            }), void 0 !== jU.baf2DropDigDistance && (0, AO.jsxs)(wp.r, {
              className: NU("dig"),
              onClick: () => {
                HU("dig")
              },
              children: [(0, AO.jsx)("strong", {
                children: KU("buildAFactory2Game:dropDig")
              }), (0, AO.jsx)("span", {
                children: KU("buildAFactory2Game:dropDigDescription", {
                  distance: String(jU.baf2DropDigDistance),
                  y: wO(jU.baf2DropDigY)
                })
              })]
            }), void 0 !== fU && (0, AO.jsxs)(wp.r, {
              className: NU("grove", "Baf2DropGrove"),
              onClick: () => {
                HU("grove")
              },
              children: [(0, AO.jsx)("strong", {
                children: KU("buildAFactory2Game:dropGrove")
              }), (0, AO.jsx)("span", {
                children: KU(`buildAFactory2Game:${LU}`, {
                  distance: String(fU)
                })
              })]
            }), (0, AO.jsxs)(wp.o, {
              className: NU("ruin"),
              disabled: null === WU,
              onClick: () => {
                HU("ruin")
              },
              children: [(0, AO.jsx)("strong", {
                children: KU("buildAFactory2Game:dropRuin")
              }), (0, AO.jsx)("span", {
                children: DU
              })]
            }), void 0 !== zU && (0, AO.jsxs)(wp.T, {
              className: NU("works"),
              onClick: () => {
                HU("works")
              },
              children: [(0, AO.jsx)("strong", {
                children: KU("buildAFactory2Game:dropOldWorks")
              }), (0, AO.jsx)("span", {
                children: KU("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(zU)
                })
              })]
            })]
          }), (0, AO.jsx)("p", {
            className: "Baf2DropRenew",
            children: KU("buildAFactory2Game:dropRenew", {
              time: SU
            })
          }), (0, AO.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: JU,
            onToggle: UU => {
              UU.currentTarget.open !== JU && lU(UU.currentTarget.open)
            },
            children: [(0, AO.jsx)("summary", {
              children: KU("buildAFactory2Game:dropSalvageWhat")
            }), (0, AO.jsx)("p", {
              children: KU("buildAFactory2Game:dropSalvageIntro")
            }), (0, AO.jsx)("ul", {
              children: uU.map((UU => {
                let {
                  item: jU,
                  nameKey: eU,
                  useKey: nU,
                  params: FU
                } = UU;
                return (0, AO.jsxs)("li", {
                  children: [(0, AO.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, AO.jsx)(fF.c, {
                      itemName: jU,
                      amount: 0
                    })
                  }), (0, AO.jsxs)("span", {
                    children: [(0, AO.jsx)("strong", {
                      children: KU(eU)
                    }), ": ", KU(nU, FU)]
                  })]
                }, jU)
              }))
            })]
          })]
        })
      })
    }
    const ju = "buildAFactory2Game:";

    function eu(UU, jU) {
      return UU.sendIslandEdit(ej, {
        baf2CoopAction: "leave",
        baf2IslandId: jU.baf2IslandId
      })
    }

    function nu(UU) {
      let {
        card: jU,
        canRename: eU,
        done: FU,
        t: OU
      } = UU;
      const pU = Rp(),
        [KU, TU] = (0, nU.useState)(jU.baf2IslandName),
        wU = ew(KU),
        qU = "" === wU || nw(wU),
        uU = () => {
          !qU && eU && (wU !== jU.baf2IslandName ? FU(pU.sendIslandEdit(jj, {
            baf2IslandsAction: "rename",
            baf2IslandId: jU.baf2IslandId,
            baf2IslandName: wU
          })) : FU(null))
        },
        AU = () => {
          FU(null)
        };
      return (0, AO.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Sw(AU),
        children: [(0, AO.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [OU(`${ju}islandsRenameLabel`), (0, AO.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: KU,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Nw,
            onChange: UU => {
              TU(UU.target.value)
            },
            ...Lw(uU, AU)
          })]
        }), "" === wU && (0, AO.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: OU(`${ju}islandsRenameEmpty`)
        }), nw(wU) && (0, AO.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: OU(`${ju}islandsNameReserved`)
        }), (0, AO.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, AO.jsx)(wp.r, {
            disabled: qU || !eU,
            onClick: uU,
            children: OU(`${ju}islandsRenameSave`)
          }), (0, AO.jsx)(wp.f, {
            onClick: AU,
            children: OU(`${ju}islandsCancel`)
          })]
        })]
      })
    }

    function Fu(UU) {
      let {
        card: jU,
        canDelete: eU,
        done: FU,
        t: OU
      } = UU;
      const pU = Rp(),
        [KU, TU] = (0, nU.useState)(""),
        wU = function(UU, jU) {
          return ew(UU).toLowerCase() === ew(jU).toLowerCase()
        }(KU, jU.baf2IslandName),
        qU = () => {
          wU && eU && FU(pU.sendIslandEdit(jj, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: jU.baf2IslandId
          }))
        },
        uU = () => {
          FU(null)
        },
        AU = lw("name"),
        [lU, JU = ""] = OU(`${ju}islandsDeleteConfirm`, {
          name: AU
        }).split(AU);
      return (0, AO.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Sw(uU),
        children: [(0, AO.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, AO.jsxs)("span", {
            children: [lU, (0, AO.jsx)("strong", {
              children: jU.baf2IslandName
            }), JU]
          }), (0, AO.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: KU,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Nw,
            onChange: UU => {
              TU(UU.target.value)
            },
            ...Lw(qU, uU)
          })]
        }), tw(jU) && (0, AO.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: OU(`${ju}islandsDeleteLeftBack`)
        }), (0, AO.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, AO.jsx)(wp.T, {
            disabled: !wU || !eU,
            onClick: qU,
            children: OU(`${ju}islandsDeleteForGood`)
          }), (0, AO.jsx)(wp.f, {
            onClick: uU,
            children: OU(`${ju}islandsCancel`)
          })]
        })]
      })
    }

    function Ou(UU) {
      let {
        members: jU,
        t: eU
      } = UU;
      const nU = jU.length;
      return (0, AO.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, AO.jsxs)("span", {
          children: [1 === nU ? eU(`${ju}islandsPlayersOne`) : eU(`${ju}islandsPlayers`, {
            count: String(nU)
          }), " "]
        }), jU.map(((UU, jU) => (0, AO.jsxs)("span", {
          className: AF()("Baf2IslandMember", {
            Here: UU.baf2MemberHere
          }),
          title: UU.baf2MemberHere ? eU(`${ju}islandsPlayerHere`) : void 0,
          children: [UU.baf2MemberName, jU < nU - 1 ? ", " : ""]
        }, UU.baf2MemberKey)))]
      })
    }

    function pu(UU) {
      let {
        card: jU,
        answered: eU,
        nowMs: FU,
        t: OU
      } = UU;
      const pU = Rp(),
        [KU, TU] = (0, nU.useState)(new Map),
        wU = tw(jU);
      if (!wU) return null;
      return (0, AO.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, AO.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: OU(`${ju}islandsLeftTitle`)
        }), (0, AO.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: wU.left.map((UU => {
            const nU = UU.baf2LeftKey,
              qU = Dw(KU.get(nU), eU, FU),
              uU = function(UU) {
                return 1 === UU ? [`${PT}islandsLeftItemsOne`] : [`${PT}islandsLeftItems`, {
                  count: String(UU)
                }]
              }(UU.baf2LeftItems);
            return (0, AO.jsx)("li", {
              className: AF()("Baf2IslandPerson", {
                Pending: qU
              }),
              children: (0, AO.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, AO.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: UU.baf2LeftName
                }), (0, AO.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: OU(uU[0], uU[1])
                }), wU.claim && (0, AO.jsx)(wp.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: qU,
                  onClick: () => {
                    (UU => {
                      const eU = pU.sendIslandEdit(ej, {
                        baf2CoopAction: "claim",
                        baf2IslandId: jU.baf2IslandId,
                        baf2LeftKey: UU
                      });
                      TU((jU => new Map(jU).set(UU, {
                        atMs: Date.now(),
                        answer: eU
                      })))
                    })(nU)
                  },
                  children: OU(`${ju}islandsClaim`)
                })]
              })
            }, nU)
          }))
        }), wU.goThere && (0, AO.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: OU(`${ju}islandsClaimGoThere`)
        })]
      })
    }

    function Ku(UU) {
      let {
        card: jU,
        view: eU,
        blocked: FU,
        maxIslands: OU,
        answered: pU,
        nowMs: KU,
        done: TU,
        openSocial: wU,
        t: qU
      } = UU;
      const uU = Rp(),
        [AU, lU] = (0, nU.useState)(new Map),
        [JU, WU] = (0, nU.useState)(new Map),
        [aU, zU] = (0, nU.useState)(null),
        fU = (0, nU.useRef)(null);
      Bw(fU);
      const tU = jU.baf2IslandId,
        HU = jU.baf2IslandCoop,
        DU = null !== HU && void 0 !== HU && HU.baf2CoopMembers.some((UU => UU.baf2MemberKey === aU)) ? aU : null,
        RU = function(UU, jU) {
          const eU = UU.baf2IslandCoop;
          return eU && Hw(eU) || null !== jU ? void 0 : UU.baf2IslandInvitable
        }(jU, FU),
        LU = function(UU, jU) {
          const eU = UU.baf2IslandCoop;
          return eU && Hw(eU) ? {
            key: `${PT}islandsCoopFull`,
            params: {
              max: String(eU.baf2CoopMax)
            }
          } : void 0 !== UU.baf2IslandInvitable && null === jU || eU && !eU.baf2CoopManageHere ? null : "degraded" === jU || "stuck" === jU ? {
            key: `${PT}islandsInviteNotLoaded`
          } : null === jU || function(UU) {
            return "notHome" === UU || "wilds" === UU || "visiting" === UU
          }(jU) || Kw(jU) ? {
            key: `${PT}islandsInviteGoThere`
          } : {
            key: `${PT}islandsInviteBusy`
          }
        }(jU, FU),
        SU = () => {
          var UU;
          zU(null), null === (UU = fU.current) || void 0 === UU || UU.focus()
        };
      return (0, AO.jsxs)("div", {
        ref: fU,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Sw(null === DU ? TU : SU),
        children: [HU && (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: qU(`${ju}islandsPlayersTitle`, {
              count: String(HU.baf2CoopMembers.length),
              max: String(HU.baf2CoopMax)
            })
          }), (0, AO.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: HU.baf2CoopMembers.map(((UU, jU) => {
              const nU = UU.baf2MemberKey,
                FU = Dw(AU.get(nU), pU, KU);
              return (0, AO.jsxs)("li", {
                className: AF()("Baf2IslandPerson", {
                  Pending: FU
                }),
                children: [(0, AO.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, AO.jsx)("span", {
                    className: AF()("Baf2IslandPersonName", {
                      Here: UU.baf2MemberHere
                    }),
                    children: UU.baf2MemberName
                  }), UU.baf2MemberHere && (0, AO.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: qU(`${ju}islandsPlayerHere`)
                  }), 0 === jU && (0, AO.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: qU(`${ju}islandsPlayerOwner`)
                  }), eU.remove && jU > 0 && !FU && DU !== nU && (0, AO.jsx)(wp.V, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var UU;
                      zU(nU), null === (UU = fU.current) || void 0 === UU || UU.focus()
                    },
                    children: qU(`${ju}islandsRemove`)
                  })]
                }), DU === nU && (0, AO.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, AO.jsx)("p", {
                    children: Jw(qU, `${ju}islandsRemoveConfirm`, {
                      player: UU.baf2MemberName
                    })
                  }), (0, AO.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, AO.jsx)(wp.T, {
                      onClick: () => {
                        (UU => {
                          const jU = uU.sendIslandEdit(ej, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: tU,
                            baf2MemberKey: UU.baf2MemberKey
                          });
                          lU((eU => new Map(eU).set(UU.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: jU
                          }))), SU()
                        })(UU)
                      },
                      children: qU(`${ju}islandsRemoveYes`)
                    }), (0, AO.jsx)(wp.f, {
                      onClick: SU,
                      children: qU(`${ju}islandsCancel`)
                    })]
                  })]
                })]
              }, nU)
            }))
          })]
        }), (void 0 !== RU || null !== LU) && (0, AO.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: qU(`${ju}islandsInviteTitle`)
        }), !HU && (void 0 !== RU || null !== LU) && (0, AO.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: qU(`${ju}islandsInviteShareNote`)
        }), 0 === (null === RU || void 0 === RU ? void 0 : RU.length) && (0, AO.jsx)(Tu, {
          openSocial: wU,
          t: qU
        }), void 0 !== RU && RU.length > 0 && (0, AO.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: RU.map((UU => {
            const jU = !0 === UU.baf2InvitableSent || Dw(JU.get(UU.baf2InvitableId), pU, KU);
            return (0, AO.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, AO.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, AO.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: UU.baf2InvitableName
                }), UU.baf2InvitableFull && !jU && (0, AO.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: qU(`${ju}islandsInviteTheirFull`, {
                    max: String(OU)
                  })
                }), (jU || !UU.baf2InvitableFull) && (0, AO.jsx)(wp.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: jU,
                  onClick: () => {
                    (UU => {
                      const jU = uU.sendIslandEdit(ej, {
                        baf2CoopAction: "invite",
                        baf2IslandId: tU,
                        baf2InvitableId: UU
                      });
                      WU((eU => new Map(eU).set(UU, {
                        atMs: Date.now(),
                        answer: jU
                      })))
                    })(UU.baf2InvitableId)
                  },
                  children: qU(jU ? `${ju}islandsInvited` : `${ju}islandsInvite`)
                })]
              })
            }, UU.baf2InvitableId)
          }))
        }), LU && (0, AO.jsx)(Yw, {
          note: LU,
          t: qU
        }), (0, AO.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, AO.jsx)(wp.f, {
            onClick: TU,
            children: qU(`${ju}islandsDone`)
          })
        })]
      })
    }

    function Tu(UU) {
      let {
        openSocial: jU,
        t: eU
      } = UU;
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: eU(jU ? `${ju}islandsInviteNobody` : `${ju}islandsInviteNobodyGuest`)
        }), jU && (0, AO.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, AO.jsx)(wp.f, {
            onClick: jU,
            children: eU("socialBar:social")
          })
        })]
      })
    }

    function wu(UU) {
      let {
        className: jU,
        text: eU,
        ConfirmButton: FU,
        confirmLabel: OU,
        canConfirm: pU,
        send: KU,
        done: TU,
        t: wU
      } = UU;
      const qU = (0, nU.useRef)(null);
      Bw(qU);
      const uU = () => {
        TU(null)
      };
      return (0, AO.jsxs)("div", {
        ref: qU,
        tabIndex: -1,
        className: AF()("Baf2IslandForm", jU),
        ...Sw(uU),
        children: [(0, AO.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: eU
        }), (0, AO.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, AO.jsx)(FU, {
            disabled: !pU,
            onClick: () => {
              pU && TU(KU())
            },
            children: OU
          }), (0, AO.jsx)(wp.f, {
            onClick: uU,
            children: wU(`${ju}islandsCancel`)
          })]
        })]
      })
    }

    function qu(UU) {
      return "hidden" !== UU
    }

    function uu(UU) {
      var jU, eU;
      let {
        card: FU,
        keepOwn: OU,
        blocked: pU,
        maxIslands: KU,
        serverNowMs: TU,
        nowMs: wU,
        actions: qU,
        full: uU,
        waits: AU,
        answered: lU,
        mode: JU,
        setMode: WU,
        pending: aU,
        onSent: zU,
        switchTo: fU,
        leave: tU,
        coopOn: HU,
        openSocial: DU,
        t: RU
      } = UU;
      const LU = Rp(),
        SU = FU.baf2IslandActive,
        cU = SU ? null : function(UU, jU) {
          if (UU <= 0) return null;
          const eU = jU - UU;
          if (eU < OO) return [`${PT}islandsPlayedJustNow`];
          if (eU < dT) return [`${PT}islandsPlayedMinutes`, {
            minutes: String(Math.floor(eU / OO))
          }];
          if (eU < Uw) return [`${PT}islandsPlayedHours`, {
            hours: String(Math.floor(eU / dT))
          }];
          const nU = Math.floor(eU / Uw);
          return 1 === nU ? [`${PT}islandsPlayedDay`] : [`${PT}islandsPlayedDays`, {
            days: String(nU)
          }]
        }(FU.baf2IslandLastPlayedMs, TU),
        NU = void 0 === (XU = FU.baf2IslandItems) ? null : 0 === XU ? [`${PT}islandsItemsNone`] : 1 === XU ? [`${PT}islandsItemsOne`] : [`${PT}islandsItems`, {
          count: String(XU)
        }];
      var XU;
      const oU = function(UU) {
          return UU ? 1 === UU ? [`${PT}islandsWaitingOne`] : [`${PT}islandsWaiting`, {
            count: String(UU)
          }] : null
        }(FU.baf2IslandWaiting),
        EU = FU.baf2IslandUnreadable,
        BU = FU.baf2IslandCoop,
        ZU = fw(FU, qU, OU, uU, HU, pU),
        rU = (0, nU.useRef)(null);
      Xw(null !== JU, rU);
      const YU = () => {
          var UU;
          WU(null), null === (UU = rU.current) || void 0 === UU || UU.focus()
        },
        IU = (UU, jU) => {
          YU(), null !== UU && zU(UU, jU)
        },
        GU = (UU, jU) => RU(`${ju}${UU}`, {
          time: qO(RU, jU)
        });
      return (0, AO.jsxs)("li", {
        ref: rU,
        tabIndex: -1,
        className: AF()("Baf2IslandCard", {
          Active: SU,
          Pending: aU,
          Shared: void 0 !== BU
        }),
        children: [(0, AO.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, AO.jsx)("strong", {
            className: "Baf2IslandName",
            children: FU.baf2IslandName
          }), SU && (0, AO.jsx)("span", {
            className: "Baf2IslandBadge",
            children: RU(`${ju}islandsOnThis`)
          }), BU && (0, AO.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: RU(`${ju}islandsShared`)
          })]
        }), "member" === (null === BU || void 0 === BU ? void 0 : BU.baf2CoopRole) && (0, AO.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Jw(RU, `${ju}islandsSharedBy`, {
            owner: BU.baf2CoopOwner
          })
        }), void 0 !== EU && (0, AO.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: RU("newer" === EU ? `${ju}islandsUnreadable` : `${ju}islandsDamaged`)
        }), "corrupt" === EU && uU && (0, AO.jsx)("p", {
          className: "Baf2IslandStats",
          children: RU(`${ju}islandsDamagedFull`)
        }), void 0 === EU && (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)(rw, {
            tier: FU.baf2IslandTier,
            t: RU
          }), (0, AO.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, AO.jsx)("span", {
              children: 1 === FU.baf2IslandQuestsDone ? RU(`${ju}islandsQuestsDoneOne`) : RU(`${ju}islandsQuestsDone`, {
                count: String(FU.baf2IslandQuestsDone)
              })
            }), (0, AO.jsx)("span", {
              children: 1 === FU.baf2IslandMachines ? RU(`${ju}islandsMachinesOne`) : RU(`${ju}islandsMachines`, {
                count: String(FU.baf2IslandMachines)
              })
            }), NU && (0, AO.jsx)("span", {
              children: RU(NU[0], NU[1])
            }), oU && (0, AO.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: RU(oU[0], oU[1])
            }), cU && (0, AO.jsx)("span", {
              children: RU(cU[0], cU[1])
            })]
          })]
        }), BU && void 0 === BU.baf2CoopState && "people" !== JU && (0, AO.jsx)(Ou, {
          members: BU.baf2CoopMembers,
          t: RU
        }), null === JU && (0, AO.jsx)(pu, {
          card: FU,
          answered: lU,
          nowMs: wU,
          t: RU
        }), ZU.note && (0, AO.jsx)(Yw, {
          note: ZU.note,
          className: AF()({
            Unreachable: void 0 !== (null === BU || void 0 === BU ? void 0 : BU.baf2CoopState)
          }),
          t: RU
        }), "rename" === JU && (0, AO.jsx)(nu, {
          card: FU,
          canRename: "enabled" === ZU.rename,
          done: IU,
          t: RU
        }), "delete" === JU && (0, AO.jsx)(Fu, {
          card: FU,
          canDelete: "enabled" === ZU.delete,
          done: UU => {
            IU(UU, BU ? "delete" : void 0)
          },
          t: RU
        }), "people" === JU && (0, AO.jsx)(Ku, {
          card: FU,
          view: ZU,
          blocked: pU,
          maxIslands: KU,
          answered: lU,
          nowMs: wU,
          done: YU,
          openSocial: DU,
          t: RU
        }), "leave" === JU && (0, AO.jsx)(wu, {
          className: "Leave",
          text: Jw(RU, `${ju}islandsLeaveConfirm`, {
            island: FU.baf2IslandName,
            owner: null !== (jU = null === (eU = FU.baf2IslandCoop) || void 0 === eU ? void 0 : eU.baf2CoopOwner) && void 0 !== jU ? jU : ""
          }),
          ConfirmButton: wp.T,
          confirmLabel: RU(`${ju}islandsLeaveYes`),
          canConfirm: "enabled" === ZU.leave,
          send: () => eu(LU, FU),
          done: UU => {
            IU(UU, "leave"), null !== UU && SU && tU()
          },
          t: RU
        }), "unshare" === JU && (0, AO.jsx)(wu, {
          className: "Unshare",
          text: Jw(RU, `${ju}islandsStopSharingConfirm`, {
            island: FU.baf2IslandName
          }),
          ConfirmButton: wp.r,
          confirmLabel: RU(`${ju}islandsStopSharing`),
          canConfirm: "enabled" === ZU.unshare,
          send: () => LU.sendIslandEdit(ej, {
            baf2CoopAction: "unshare",
            baf2IslandId: FU.baf2IslandId
          }),
          done: UU => {
            IU(UU), null !== UU && tU()
          },
          t: RU
        }), null === JU && !aU && (0, AO.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": FU.baf2IslandName,
          children: [qu(ZU.switch) && (0, AO.jsx)(wp.r, {
            disabled: "enabled" !== ZU.switch,
            onClick: fU,
            children: "tryAgain" === ZU.switchLabel ? RU(`${ju}islandsTryAgain`) : AU.switch > 0 ? GU("islandsSwitchIn", AU.switch) : RU(`${ju}islandsSwitch`)
          }), qu(ZU.rename) && (0, AO.jsx)(wp.f, {
            disabled: "enabled" !== ZU.rename,
            onClick: () => {
              WU("rename")
            },
            children: RU(`${ju}islandsRename`)
          }), qu(ZU.people) && (0, AO.jsx)(wp.f, {
            disabled: "enabled" !== ZU.people,
            onClick: () => {
              WU("people")
            },
            children: RU("players" === ZU.peopleLabel ? `${ju}islandsPlayersButton` : `${ju}islandsInviteButton`)
          }), qu(ZU.unshare) && (0, AO.jsx)(wp.f, {
            disabled: "enabled" !== ZU.unshare,
            onClick: () => {
              WU("unshare")
            },
            children: RU(`${ju}islandsStopSharing`)
          }), qu(ZU.dismiss) && (0, AO.jsx)(wp.f, {
            disabled: "enabled" !== ZU.dismiss,
            onClick: () => {
              zU(eu(LU, FU), "dismiss"), SU && tU()
            },
            children: RU(`${ju}islandsDismiss`)
          }), qu(ZU.leave) && (0, AO.jsx)(wp.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ZU.leave,
            onClick: () => {
              WU("leave")
            },
            children: SU && AU.switch > 0 ? GU("islandsLeaveIn", AU.switch) : RU(`${ju}islandsLeave`)
          }), qu(ZU.delete) && (0, AO.jsx)(wp.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ZU.delete,
            onClick: () => {
              WU("delete")
            },
            children: AU.change > 0 && ZU.deleteWaits ? GU("islandsDeleteIn", AU.change) : RU(`${ju}islandsDelete`)
          })]
        })]
      })
    }
    const Au = "buildAFactory2Game:";

    function lu(UU) {
      let {
        invite: jU,
        actions: eU,
        full: FU,
        maxIslands: OU,
        waitSeconds: pU,
        focus: KU,
        focused: TU,
        join: wU,
        decline: qU,
        t: uU
      } = UU;
      const [AU, lU] = (0, nU.useState)(!1), JU = (0, nU.useRef)(null);
      Xw(AU, JU), (0, nU.useEffect)((() => {
        var UU;
        KU && (lU(!0), null === (UU = JU.current) || void 0 === UU || UU.focus(), TU())
      }), [KU, TU]);
      const WU = function(UU, jU, eU, nU, FU) {
          return eU ? {
            join: !1,
            note: {
              key: `${PT}islandsJoinTooMany`,
              params: {
                max: String(nU)
              }
            }
          } : UU.baf2InvitePlayers >= FU ? {
            join: !1,
            note: {
              key: `${PT}islandsJoinFull`
            }
          } : {
            join: jU.switch,
            note: null
          }
        }(jU, eU, FU, OU, 10),
        aU = jU.baf2InviteIsland,
        zU = jU.baf2InvitePlayers,
        fU = () => {
          var UU;
          lU(!1), null === (UU = JU.current) || void 0 === UU || UU.focus()
        },
        tU = pU > 0 && null === WU.note ? uU(`${Au}islandsJoinIn`, {
          time: qO(uU, pU)
        }) : uU(`${Au}islandsJoin`);
      return (0, AO.jsxs)("li", {
        ref: JU,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...AU ? Sw(fU) : {},
        children: [(0, AO.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, AO.jsx)("strong", {
            className: "Baf2IslandName",
            children: aU
          })
        }), (0, AO.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Jw(uU, `${Au}islandsInvitedBy`, {
            owner: jU.baf2InviteOwner
          })
        }), (0, AO.jsx)(rw, {
          tier: jU.baf2InviteTier,
          t: uU
        }), (0, AO.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, AO.jsx)("span", {
            children: 1 === zU ? uU(`${Au}islandsPlayersCountOne`) : uU(`${Au}islandsPlayersCount`, {
              count: String(zU)
            })
          })
        }), WU.note && (0, AO.jsx)(Yw, {
          note: WU.note,
          t: uU
        }), AU && (0, AO.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Jw(uU, `${Au}islandsJoinConfirm`, {
            island: aU
          })
        }), !AU && (0, AO.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": aU,
          children: [(0, AO.jsx)(wp.r, {
            disabled: !WU.join,
            onClick: () => {
              var UU;
              lU(!0), null === (UU = JU.current) || void 0 === UU || UU.focus()
            },
            children: tU
          }), (0, AO.jsx)(wp.f, {
            onClick: qU,
            children: uU(`${Au}islandsDecline`)
          })]
        }), AU && (0, AO.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, AO.jsx)(wp.r, {
            disabled: !WU.join,
            onClick: wU,
            children: uU(`${Au}islandsJoinYes`)
          }), (0, AO.jsx)(wp.f, {
            onClick: fU,
            children: uU(`${Au}islandsCancel`)
          })]
        })]
      })
    }

    function Ju(UU) {
      let {
        invites: jU,
        actions: eU,
        full: nU,
        maxIslands: FU,
        waitSeconds: OU,
        focus: pU,
        focused: KU,
        leave: TU,
        declined: wU,
        t: qU
      } = UU;
      const uU = Rp();
      return (0, AO.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, AO.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: qU(`${Au}islandsInvitesTitle`)
        }), (0, AO.jsx)("ul", {
          className: "Baf2IslandCards",
          children: jU.map((UU => {
            const jU = UU.baf2InviteId;
            return (0, AO.jsx)(lu, {
              invite: UU,
              actions: eU,
              full: nU,
              maxIslands: FU,
              waitSeconds: OU,
              focus: pU === jU,
              focused: KU,
              join: () => {
                uU.send(ej, {
                  baf2CoopAction: "accept",
                  baf2InviteId: jU
                }), TU()
              },
              decline: () => {
                uU.send(ej, {
                  baf2CoopAction: "decline",
                  baf2InviteId: jU
                }), wU(jU)
              },
              t: qU
            }, jU)
          }))
        })]
      })
    }
    const Wu = "buildAFactory2Game:";

    function au(UU) {
      let {
        cards: jU,
        activeName: eU,
        canStart: FU,
        waitSeconds: OU,
        leave: pU,
        t: KU
      } = UU;
      const TU = Rp(),
        [wU, qU] = (0, nU.useState)(!1),
        [uU, AU] = (0, nU.useState)(""),
        lU = (0, nU.useRef)(null);
      Xw(wU, lU), (0, nU.useEffect)((() => {
        var UU;
        wU && (null === (UU = lU.current) || void 0 === UU || UU.focus())
      }), [wU]);
      const JU = Fw(jU),
        WU = ew(uU),
        aU = nw(WU),
        zU = () => {
          FU && !aU && (TU.send(jj, {
            baf2IslandsAction: "new",
            baf2IslandName: WU === JU ? "" : WU
          }), pU())
        },
        fU = () => {
          var UU;
          qU(!1), null === (UU = lU.current) || void 0 === UU || UU.focus()
        };
      return (0, AO.jsxs)("li", {
        ref: lU,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...wU ? Sw(fU) : {},
        children: [(0, AO.jsx)("strong", {
          className: "Baf2IslandName",
          children: KU(`${Wu}islandsNewTitle`)
        }), !wU && (0, AO.jsx)("p", {
          className: "Baf2IslandStats",
          children: KU(`${Wu}islandsNewNote`)
        }), wU && (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Jw(KU, `${Wu}islandsNewConfirm`, {
              name: eU
            })
          }), (0, AO.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [KU(`${Wu}islandsNewNameLabel`), (0, AO.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: uU,
              placeholder: JU,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Nw,
              onChange: UU => {
                AU(UU.target.value)
              },
              ...Lw(zU, fU)
            })]
          }), aU && (0, AO.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: KU(`${Wu}islandsNameReserved`)
          })]
        }), (0, AO.jsxs)("div", {
          className: AF()("Baf2IslandButtons", {
            Stacked: wU
          }),
          children: [(0, AO.jsx)(wp.r, {
            disabled: !FU || wU && aU,
            onClick: () => {
              if (!wU) return AU(JU), void qU(!0);
              zU()
            },
            children: OU > 0 ? KU(`${Wu}islandsNewIn`, {
              time: qO(KU, OU)
            }) : KU(wU ? `${Wu}islandsNewConfirmButton` : `${Wu}islandsNew`)
          }), wU && (0, AO.jsx)(wp.f, {
            onClick: fU,
            children: KU(`${Wu}islandsCancel`)
          })]
        })]
      })
    }

    function zu(UU) {
      var jU, eU;
      let {
        message: FU,
        arrivedAtMs: OU,
        close: pU,
        leave: KU,
        openSocial: TU
      } = UU;
      const wU = Rp(),
        {
          t: qU
        } = (0, aF.P)(),
        uU = Zw(1e3),
        [AU, lU] = (0, nU.useState)(null),
        [JU, WU] = (0, nU.useState)(new Map),
        [aU, zU] = (0, nU.useState)(new Set),
        fU = FU.baf2IslandCards,
        tU = function(UU, jU, eU, nU) {
          return (null !== UU && void 0 !== UU ? UU : []).filter((UU => jU + UU.baf2InviteLeftMs > eU && !nU.has(UU.baf2InviteId)))
        }(FU.baf2IslandsInvites, OU, uU, aU),
        HU = tU.map((UU => UU.baf2InviteId)).join(" "),
        DU = (0, nU.useRef)(null),
        RU = ow(DU);
      Ew(), (0, nU.useEffect)((() => {
        var UU, jU;
        null !== (UU = DU.current) && void 0 !== UU && UU.contains(document.activeElement) || (null === (jU = DU.current) || void 0 === jU || jU.focus())
      }), [FU, HU]), (0, nU.useEffect)((() => {
        WU((UU => function(UU, jU, eU, nU) {
          const FU = new Map;
          for (const OU of jU) {
            const jU = UU.get(OU.baf2IslandId);
            jU && (void 0 !== jU.untilGone || nU < jU.answer) && uw(jU, OU, eU) && FU.set(OU.baf2IslandId, jU)
          }
          return FU.size === UU.size ? UU : FU
        }(UU, FU.baf2IslandCards, Date.now(), FU.baf2IslandsAnswered)))
      }), [FU]);
      const LU = jw(OU, FU.baf2IslandsWaitMs, uU),
        SU = FU.baf2IslandsBlocked,
        cU = Tw(SU, LU),
        NU = function(UU, jU) {
          const eU = Tw(UU, 0);
          return {
            switch: eU.switch ? jU : 0,
            change: eU.change ? jU : 0
          }
        }(SU, LU),
        XU = fU.length >= FU.baf2IslandsMax,
        oU = fU.length > 0,
        EU = function(UU, jU, eU) {
          return UU + Math.max(0, eU - jU)
        }(FU.baf2IslandsNowMs, OU, uU),
        BU = null !== (jU = null === (eU = fU.find((UU => UU.baf2IslandActive))) || void 0 === eU ? void 0 : eU.baf2IslandName) && void 0 !== jU ? jU : "",
        ZU = function(UU) {
          const jU = UU.filter(zw).length;
          return jU <= 1 && jU < UU.length
        }(fU),
        rU = !0 === FU.baf2IslandsCoop,
        YU = function(UU, jU) {
          const eU = UU.find((UU => UU.baf2IslandActive)),
            nU = null === eU || void 0 === eU ? void 0 : eU.baf2IslandCoop;
          return eU && "member" === (null === nU || void 0 === nU ? void 0 : nU.baf2CoopRole) ? {
            key: `${PT}islandsKeepOwnMember`,
            names: {
              owner: nU.baf2CoopOwner,
              island: eU.baf2IslandName
            }
          } : {
            key: jU ? `${PT}islandsKeepOwn` : `${PT}islandsKeepOwnSolo`
          }
        }(fU, rU),
        [IU, GU] = (0, nU.useState)(null);
      (0, nU.useEffect)((() => {
        void 0 !== FU.baf2IslandsFocusInvite && GU(FU.baf2IslandsFocusInvite)
      }), [FU]);
      const hU = (0, nU.useCallback)((() => {
          GU(null)
        }), []),
        VU = AU ? fU.find((UU => UU.baf2IslandId === AU.id)) : void 0,
        yU = AU && VU && "hidden" !== fw(VU, cU, ZU, XU, rU, SU)[AU.mode] ? AU : null;
      return (0, AO.jsx)(Tp.d, {
        close: pU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, AO.jsxs)("section", {
          ref: DU,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: RU ? {
            marginTop: `${RU.marginTop}px`,
            maxHeight: `${RU.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              children: [(0, AO.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: qU(`${Wu}islandsTitle`)
              }), oU && (0, AO.jsx)("p", {
                children: qU(`${Wu}islandsSubtitle`, {
                  count: String(fU.length),
                  max: String(FU.baf2IslandsMax)
                })
              })]
            }), (0, AO.jsx)(wp.l, {
              ariaLabel: qU(`${Wu}islandsClose`),
              onClick: pU
            })]
          }), (0, AO.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== SU && (0, AO.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Jw(qU, Ow(SU, pw(fU)), {
                island: BU
              })
            }), oU && tU.length > 0 && (0, AO.jsx)(Ju, {
              invites: tU,
              actions: cU,
              full: XU,
              maxIslands: FU.baf2IslandsMax,
              waitSeconds: NU.switch,
              focus: IU,
              focused: hU,
              leave: KU,
              declined: UU => {
                zU((jU => new Set(jU).add(UU)))
              },
              t: qU
            }), oU && (0, AO.jsxs)(AO.Fragment, {
              children: [XU && (0, AO.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: qU(`${Wu}islandsFull`, {
                  max: String(FU.baf2IslandsMax)
                })
              }), (0, AO.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Jw(qU, YU.key, YU.names)
              }), (0, AO.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [fU.map((UU => {
                  const jU = UU.baf2IslandId;
                  return (0, AO.jsx)(uu, {
                    card: UU,
                    keepOwn: ZU,
                    coopOn: rU,
                    openSocial: TU,
                    blocked: SU,
                    maxIslands: FU.baf2IslandsMax,
                    serverNowMs: EU,
                    nowMs: uU,
                    actions: cU,
                    full: XU,
                    waits: NU,
                    answered: FU.baf2IslandsAnswered,
                    mode: (null === yU || void 0 === yU ? void 0 : yU.id) === jU ? yU.mode : null,
                    setMode: UU => {
                      lU(null === UU ? null : {
                        id: jU,
                        mode: UU
                      })
                    },
                    pending: uw(JU.get(jU), UU, uU),
                    onSent: (eU, nU) => {
                      WU((FU => {
                        const OU = {
                          atMs: Date.now(),
                          from: UU.baf2IslandName,
                          answer: eU
                        };
                        return new Map(FU).set(jU, nU ? {
                          ...OU,
                          untilGone: nU
                        } : OU)
                      }))
                    },
                    leave: KU,
                    switchTo: () => {
                      wU.send(jj, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: jU
                      }), KU()
                    },
                    t: qU
                  }, jU)
                })), !XU && (0, AO.jsx)(au, {
                  cards: fU,
                  activeName: BU,
                  canStart: cU.change,
                  waitSeconds: NU.change,
                  leave: KU,
                  t: qU
                })]
              })]
            })]
          })]
        })
      })
    }
    var fu = eU(5158);
    const tu = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        PF: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Hu = Object.keys(tu),
      Du = new Set([...Object.keys(Vj), ...[...Lj.Press.recipes, ...Lj["Wire Mill"].recipes].map((UU => UU.output))]),
      Ru = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Lu = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Su = / Bar$|Alloy$/,
      cu = /Porkchop|Beef|Mutton|Venison|Steak/,
      Nu = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Xu = (0, nU.memo)((function(UU) {
      let {
        item: jU,
        name: eU,
        amount: nU,
        selected: FU,
        small: OU,
        onPick: pU
      } = UU;
      return (0, AO.jsxs)("button", {
        type: "button",
        className: AF()("Baf2TermTile", {
          On: FU,
          Small: OU
        }),
        "aria-label": `${eU}: ${nU}`,
        "aria-pressed": FU,
        onClick: () => {
          pU(jU)
        },
        children: [(0, AO.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, AO.jsx)(fF.c, {
            itemName: jU,
            amount: 0
          })
        }), (0, AO.jsx)("span", {
          className: "Baf2TermCount",
          children: TO(nU, 1e4)
        }), !OU && (0, AO.jsx)("span", {
          className: "Baf2TermName",
          children: eU
        })]
      })
    }));

    function ou(UU) {
      let {
        store: jU,
        close: eU,
        send: FU
      } = UU;
      const {
        t: OU
      } = (0, aF.P)(), {
        isTouchScreen: pU
      } = (0, KF.p)(["isTouchScreen"]);
      ! function(UU) {
        const [jU, eU] = (0, nU.useState)(UU.version);
        (0, nU.useEffect)((() => (eU(UU.version), UU.subscribe((() => {
          eU(UU.version)
        })))), [UU])
      }(jU);
      const [KU, TU] = (0, nU.useState)("all"), [wU, qU] = (0, nU.useState)(!1), [uU, AU] = (0, nU.useState)(""), [lU, JU] = (0, nU.useState)(""), [WU, aU] = (0, nU.useState)(null), [zU, fU] = (0, nU.useState)(!1), [tU, HU, DU] = function() {
        const UU = (0, nU.useRef)(null),
          [jU, eU] = (0, nU.useState)(!1),
          FU = () => {
            const jU = UU.current;
            eU(null !== jU && jU.scrollLeft + jU.clientWidth < jU.scrollWidth - 1)
          };
        return (0, nU.useEffect)(FU), (0, nU.useEffect)((() => {
          const jU = UU.current;
          if (!jU) return;
          const eU = new ResizeObserver(FU);
          return eU.observe(jU), () => {
            eU.disconnect()
          }
        }), []), [UU, jU, FU]
      }(), RU = (0, nU.useMemo)((() => new Map), [OU]), LU = UU => {
        let jU = RU.get(UU);
        return void 0 === jU && (jU = function(UU, jU) {
          const eU = /^(.+) \((.+)\)$/.exec(UU);
          return eU ? jU(eU[2], eU[1]) : UU
        }((0, kF.f)(OU, UU), ((UU, jU) => OU("buildAFactory2Game:terminalTileKind", {
          kind: UU,
          base: jU
        }))), RU.set(UU, jU)), jU
      }, SU = jU.isReadOnly(), cU = zU && !SU, NU = jU.recent(), XU = jU.items(), oU = lU.trim().toLowerCase(), EU = cU ? jU.heldItems(WU) : ("recent" === KU ? NU : XU).filter((UU => {
        const jU = LU(UU);
        return ("all" === KU || "recent" === KU || function(UU) {
          return jO(UU) ? "farm" : Ru.test(UU) ? "nuclear" : Su.test(UU) ? "bars" : cu.test(UU) ? "farm" : Lu.test(UU) ? "PF" : Du.has(UU) ? "parts" : Nu.test(UU) ? "farm" : "other"
        }(UU) === KU) && ("" === oU || jU.toLowerCase().includes(oU)) && ("" === uU || jU.toUpperCase().startsWith(uU))
      })), BU = new Set(XU.map((UU => LU(UU).charAt(0).toUpperCase()))), ZU = UU => cU ? jU.heldAmount(UU) : jU.amount(UU), rU = !cU && "recent" !== KU && NU.length > 0, YU = function(UU, jU) {
        return null !== UU && jU.includes(UU) ? UU : null
      }(WU, rU ? [...EU, ...NU] : EU), IU = null === YU ? 0 : jU.amount(YU), GU = null === YU ? 0 : ZU(YU), hU = (0, nU.useCallback)((UU => {
        aU((jU => jU === UU ? null : UU))
      }), []), VU = UU => GU > 0 || cU && null === YU && "fill" === UU && EU.length > 0, yU = cU ? [
        ["one", OU("buildAFactory2Game:terminalStoreOne")],
        ["stack", OU("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", OU(null === YU ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", OU("buildAFactory2Game:terminalTakeOne")],
        ["stack", OU("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", OU("buildAFactory2Game:terminalFill")]
      ], iU = cU ? OU("buildAFactory2Game:terminalStoreEmpty") : "" !== uU ? OU("buildAFactory2Game:terminalEmptyLetter", {
        letter: uU
      }) : "" !== oU ? OU("buildAFactory2Game:terminalEmptySearch", {
        query: lU
      }) : OU("buildAFactory2Game:terminalEmpty");
      return (0, AO.jsx)(Tp.d, {
        close: eU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, AO.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              children: [(0, AO.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: OU(jU.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, AO.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, AO.jsx)("span", {
                  className: AF()({
                    Off: cU
                  }),
                  children: OU("buildAFactory2Game:terminalSubtitle", {
                    count: String(jU.siloCount())
                  })
                }), !SU && (0, AO.jsx)("span", {
                  className: AF()({
                    Off: !cU
                  }),
                  children: OU("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !SU && (0, AO.jsx)(fu.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: OU("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: OU("buildAFactory2Game:terminalModeStore")
              }],
              value: cU ? "store" : "take",
              onChange: UU => {
                fU("store" === UU), aU(null)
              },
              ariaLabel: OU("buildAFactory2Game:terminalModes")
            }), (0, AO.jsx)(wp.l, {
              onClick: eU
            })]
          }), (0, AO.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, AO.jsxs)("div", {
              className: AF()("Baf2TermTools", {
                Hidden: cU
              }),
              children: [(0, AO.jsx)("div", {
                ref: tU,
                className: AF()("Baf2TermChips", {
                  MoreRight: HU
                }),
                onScroll: DU,
                children: wU ? (0, AO.jsxs)(AO.Fragment, {
                  children: [(0, AO.jsx)("button", {
                    type: "button",
                    "aria-label": OU("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      qU(!1), AU("")
                    },
                    children: "\u2190"
                  }), [...BU].sort().map((UU => (0, AO.jsx)("button", {
                    type: "button",
                    className: AF()({
                      On: uU === UU
                    }),
                    onClick: () => {
                      AU(uU === UU ? "" : UU)
                    },
                    children: UU
                  }, UU)))]
                }) : (0, AO.jsxs)(AO.Fragment, {
                  children: [(0, AO.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      qU(!0)
                    },
                    children: OU("buildAFactory2Game:terminalLetters")
                  }), Hu.map((UU => (0, AO.jsx)("button", {
                    type: "button",
                    className: AF()({
                      On: KU === UU
                    }),
                    onClick: () => {
                      TU(UU)
                    },
                    children: OU(tu[UU])
                  }, UU)))]
                })
              }), !pU && (0, AO.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: lU,
                placeholder: OU("buildAFactory2Game:terminalSearch"),
                "aria-label": OU("buildAFactory2Game:terminalSearch"),
                onChange: UU => {
                  JU(UU.target.value)
                },
                onKeyDown: UU => {
                  UU.stopPropagation()
                }
              }), (0, AO.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": OU("buildAFactory2Game:terminalResort"),
                title: OU("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  jU.resort()
                },
                children: "\u21c5"
              })]
            }), rU && (0, AO.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, AO.jsx)("span", {
                children: OU(tu.recent)
              }), NU.map((UU => (0, AO.jsx)(Xu, {
                item: UU,
                name: LU(UU),
                amount: jU.amount(UU),
                selected: YU === UU,
                small: !0,
                onPick: hU
              }, UU)))]
            }), (0, AO.jsx)("div", {
              className: "Baf2TermTiles",
              children: EU.length > 0 ? EU.map((UU => (0, AO.jsx)(Xu, {
                item: UU,
                name: LU(UU),
                amount: ZU(UU),
                selected: YU === UU,
                onPick: hU
              }, UU))) : (0, AO.jsx)("p", {
                className: "Baf2TermEmpty",
                children: iU
              })
            }), (0, AO.jsxs)("div", {
              className: AF()("Baf2TermActions", {
                Hidden: cU && 0 === EU.length
              }),
              children: [(0, AO.jsx)("span", {
                className: "Baf2TermPicked",
                children: SU ? (0, AO.jsxs)(AO.Fragment, {
                  children: [null !== YU && IU > 0 ? LU(YU) : OU("buildAFactory2Game:terminalVisiting"), (0, AO.jsx)("small", {
                    children: OU("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== YU ? (0, AO.jsxs)(AO.Fragment, {
                  children: [LU(YU), (0, AO.jsx)("small", {
                    children: OU("buildAFactory2Game:terminalStored", {
                      amount: IU.toLocaleString()
                    })
                  })]
                }) : OU(cU ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !SU && yU.map((UU => {
                let [eU, nU] = UU;
                const OU = "fill" === eU ? wp.o : wp.f;
                return (0, AO.jsx)(OU, {
                  className: "Baf2TermTake",
                  disabled: !VU(eU),
                  onClick: () => {
                    (UU => {
                      VU(UU) && FU(null === YU ? jU.putAll() : cU ? jU.put(UU, YU) : jU.take(UU, YU))
                    })(eU)
                  },
                  children: nU
                }, eU)
              }))]
            })]
          })]
        })
      })
    }

    function Eu(UU) {
      let {
        kind: jU,
        icon: eU,
        label: nU,
        number: FU,
        preview: OU,
        note: pU,
        tone: KU = null,
        share: TU,
        onExplain: wU
      } = UU;
      return (0, AO.jsxs)("button", {
        type: "button",
        className: AF()("NxLane", jU, {
          Warn: "warn" === KU,
          Danger: "danger" === KU
        }),
        onClick: wU,
        children: [(0, AO.jsxs)("span", {
          className: "NxLaneHead",
          children: [eU, (0, AO.jsx)("span", {
            className: "NxLaneLabel",
            children: nU
          })]
        }), (0, AO.jsxs)("span", {
          className: "NxLaneNum",
          children: [FU, OU && (0, AO.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", OU]
          })]
        }), (0, AO.jsx)("span", {
          className: "NxLaneNote",
          children: pU
        }), void 0 !== TU && (0, AO.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, TU)) + "%"
          }
        })]
      })
    }

    function Bu(UU) {
      let {
        kind: jU,
        step: eU,
        short: nU,
        planned: FU
      } = UU;
      return (0, AO.jsx)("i", {
        className: AF()("NxPipe", jU, `Step${eU}`, {
          Short: nU,
          Planned: FU
        }),
        "aria-hidden": "true"
      })
    }

    function Zu(UU) {
      let {
        max: jU,
        bands: eU,
        ticks: nU,
        now: FU,
        settle: OU,
        settleTone: pU,
        onExplain: KU
      } = UU;
      const TU = UU => Math.max(0, Math.min(jU, UU)) / jU * 100 + "%";
      let wU = 0;
      return (0, AO.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: KU,
        children: [(0, AO.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [eU.map((UU => {
            const jU = {
              bottom: TU(wU),
              height: `calc(${TU(UU.upTo)} - ${TU(wU)})`
            };
            return wU = UU.upTo, (0, AO.jsx)("i", {
              className: AF()("NxGaugeBand", UU.kind),
              style: jU
            }, UU.kind)
          })), null !== FU && (0, AO.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: TU(FU)
            }
          }), void 0 !== OU && null !== OU && (0, AO.jsx)("i", {
            className: AF()("NxGaugeSettle", {
              Bad: "bad" === pU
            }),
            style: {
              bottom: TU(OU)
            }
          })]
        }), (0, AO.jsx)("span", {
          className: "NxGaugeTicks",
          children: nU.map((UU => (0, AO.jsx)("small", {
            style: {
              bottom: TU(UU)
            },
            children: UU
          }, UU)))
        })]
      })
    }

    function ru(UU) {
      const [jU, eU] = (0, nU.useState)(null), [FU, OU] = (0, nU.useState)((() => {
        try {
          return null === window.localStorage.getItem(UU)
        } catch {
          return !1
        }
      })), pU = (0, nU.useRef)(null);
      (0, nU.useEffect)((() => () => {
        null !== pU.current && clearTimeout(pU.current)
      }), []);
      const KU = (0, nU.useCallback)((jU => {
          eU(jU), OU(!1);
          try {
            window.localStorage.setItem(UU, "1")
          } catch {}
          null !== pU.current && clearTimeout(pU.current), pU.current = setTimeout((() => {
            pU.current = null, eU(null)
          }), 5e3)
        }), [UU]),
        TU = (0, nU.useCallback)(((jU, eU) => {
          const nU = `${UU}:${jU}`;
          try {
            if (null !== window.localStorage.getItem(nU)) return;
            window.localStorage.setItem(nU, "1")
          } catch {
            return
          }
          KU(eU)
        }), [KU, UU]);
      return {
        explained: jU,
        hinting: FU,
        explain: KU,
        explainOnce: TU
      }
    }

    function Yu(UU) {
      let {
        text: jU,
        tone: eU,
        explained: nU
      } = UU;
      return (0, AO.jsxs)("p", {
        className: AF()("NxStatus", null === nU ? eU : "Explain"),
        "aria-live": "polite",
        children: [null !== nU && (0, AO.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== nU && void 0 !== nU ? nU : jU]
      })
    }
    const Iu = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Gu(UU, jU) {
      const eU = Number(UU[jU]);
      return 1 === eU || 2 === eU || 3 === eU ? eU : 0
    }

    function hu(UU) {
      return !!OT("reactor", UU.baf2RxNeed) || void 0 !== UU.baf2RxLayout && UU.baf2RxNeed.some((UU => {
        let [jU, eU] = UU;
        return eU > 0 && Iu.includes(jU)
      }))
    }
    const Vu = "buildAFactory2Game:";

    function yu(UU) {
      let {
        status: jU,
        store: eU,
        busy: nU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)();
      return function(UU) {
        return 0 !== (UU.baf2RxFlags & GU) && (!UU.baf2RxFormed || void 0 !== UU.baf2RxLayout)
      }(jU) ? (0, AO.jsx)(wp.o, {
        disabled: !hu(jU) || nU,
        onClick: () => {
          eU.tap("fill", (() => {
            eU.send("fill")
          }))
        },
        children: FU(void 0 !== jU.baf2RxLayout ? `${Vu}rxFillLayout` : `${Vu}rxFill`)
      }) : null
    }

    function iu(UU) {
      let {
        status: jU,
        store: eU,
        readOnly: FU,
        bare: OU = !1
      } = UU;
      const {
        t: pU
      } = (0, aF.P)(), KU = jU.baf2RxLayout, [TU, wU, qU] = jU.baf2RxDims, uU = (0, nU.useMemo)((() => {
        if (void 0 === KU) return 0;
        const UU = Uint8Array.from(KU, ((UU, jU) => Gu(KU, jU)));
        return GK([TU - 2, wU - 2, qU - 2], UU).max
      }), [KU, TU, wU, qU]);
      return void 0 === KU ? null : (0, AO.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!OU && (0, AO.jsx)("span", {
          className: "Baf2RxHint",
          children: pU(`${Vu}rxLayoutLine`, {
            amount: AT(uU)
          })
        }), !FU && (0, AO.jsx)(wp.f, {
          onClick: () => {
            eU.send("layout", 0)
          },
          children: pU(`${Vu}rxLayoutHide`)
        })]
      })
    }
    const gu = "buildAFactory2Game:",
      Qu = {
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

    function Cu(UU) {
      let {
        id: jU,
        title: eU,
        body: nU,
        bodyParams: FU,
        yes: OU,
        cancel: pU,
        confirm: KU
      } = UU;
      const {
        t: TU
      } = (0, aF.P)();
      return (0, AO.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": jU,
        children: [(0, AO.jsx)("h3", {
          id: jU,
          children: TU(eU)
        }), (0, AO.jsx)("p", {
          children: TU(nU, FU)
        }), (0, AO.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, AO.jsx)(wp.i, {
            onClick: pU,
            children: TU(`${gu}rxCancel`)
          }), (0, AO.jsx)(wp.T, {
            onClick: KU,
            children: TU(OU)
          })]
        })]
      })
    }

    function mu(UU) {
      const [jU, eU] = (0, nU.useState)((() => UU.get()));
      return (0, nU.useEffect)((() => (eU(UU.get()), UU.subscribe((() => {
        eU(UU.get())
      })))), [UU]), jU
    }

    function ku(UU) {
      let {
        kind: jU,
        cap: eU,
        busy: FU = !1,
        whyNot: OU = null,
        apart: pU
      } = UU;
      const {
        t: KU
      } = (0, aF.P)(), [TU, wU] = (0, nU.useState)(!1), qU = null !== OU, uU = (0, nU.useRef)(null);
      if ((0, nU.useEffect)((() => {
          qU && wU(!1)
        }), [qU]), (0, nU.useLayoutEffect)((() => {
          var UU;
          const jU = null === (UU = uU.current) || void 0 === UU ? void 0 : UU.firstElementChild;
          qU ? null === jU || void 0 === jU || jU.setAttribute("aria-disabled", "true") : FU || null === jU || void 0 === jU || jU.removeAttribute("aria-disabled")
        })), !TU || qU) return (0, AO.jsx)("span", {
        ref: uU,
        className: "Baf2RxApartWrap",
        children: (0, AO.jsx)(wp.i, {
          disabled: FU,
          className: AF()({
            Baf2RxNotYet: qU
          }),
          onClick: () => {
            OU ? OU() : wU(!0)
          },
          children: KU(`${gu}rxApart`)
        })
      });
      const AU = "battery" === jU,
        lU = void 0 === eU ? `${gu}batApartConfirmBodyPlan` : `${gu}batApartConfirmBody`;
      return (0, AO.jsx)(Cu, {
        id: `baf2ApartTitle_${jU}`,
        title: AU ? `${gu}batApartConfirmTitle` : `${gu}rxApartConfirmTitle`,
        body: AU ? lU : `${gu}rxApartConfirmBody`,
        bodyParams: void 0 === eU ? void 0 : {
          cap: eU
        },
        yes: `${gu}rxApart`,
        cancel: () => {
          wU(!1)
        },
        confirm: () => {
          wU(!1), pU()
        }
      })
    }

    function su(UU) {
      let {
        mood: jU,
        big: eU
      } = UU;
      const nU = Qu[jU],
        FU = [];
      return nU.rows.forEach(((UU, jU) => {
        for (let eU = 0; eU < UU.length; eU++) "." !== UU[eU] && FU.push((0, AO.jsx)("rect", {
          x: eU + 1,
          y: jU + 1,
          width: 1,
          height: 1,
          fill: "w" === UU[eU] ? "#8fd3ff" : nU.colour
        }, `${eU},${jU}`))
      })), (0, AO.jsxs)("svg", {
        className: AF()("Baf2RxFace", {
          Big: eU,
          Alarm: "alarm" === jU
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, AO.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, AO.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), FU]
      })
    }

    function bu(UU) {
      return KO(UU, "+").replace("+", "")
    }

    function Mu(UU) {
      let {
        kind: jU,
        dims: eU,
        cap: nU,
        disabled: FU,
        compact: OU,
        resize: pU
      } = UU;
      const {
        t: KU
      } = (0, aF.P)(), {
        min: TU,
        max: wU
      } = oe(jU), qU = Math.min(nU, wU), uU = [`${gu}rxWide`, `${gu}rxTall`, `${gu}rxDeep`], AU = {
        w: String(eU[0]),
        h: String(eU[1]),
        d: String(eU[2]),
        blocks: String(uT(jU, eU))
      };
      return (0, AO.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, AO.jsx)("div", {
          className: "Baf2RxSteppers",
          children: eU.map(((UU, jU) => {
            const OU = nU => {
                const FU = [eU[0], eU[1], eU[2]];
                FU[jU] = UU + nU, pU(FU)
              },
              AU = UU >= qU;
            return (0, AO.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, AO.jsx)("button", {
                type: "button",
                "aria-label": KU(`${gu}rxSmaller`),
                disabled: FU || UU <= TU,
                onClick: () => {
                  OU(-1)
                },
                children: "\u2212"
              }), (0, AO.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [UU, (0, AO.jsx)("small", {
                  children: KU(uU[jU])
                })]
              }), (0, AO.jsx)("button", {
                type: "button",
                "aria-label": KU(`${gu}rxBigger`),
                disabled: FU || AU,
                onClick: () => {
                  OU(1)
                },
                children: AU && nU < wU ? "\ud83d\udd12" : "+"
              })]
            }, uU[jU])
          }))
        }), !OU && (0, AO.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === jU ? KU(`${gu}rxSizeLine`, {
            ...AU,
            water: String(qT(eU))
          }) : KU(`${gu}batSizeLine`, AU)
        })]
      })
    }

    function xu(UU) {
      let {
        on: jU,
        label: eU,
        disabled: nU,
        locked: FU,
        pending: OU,
        toggle: pU
      } = UU;
      return (0, AO.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": jU,
        disabled: nU,
        "aria-disabled": FU || void 0,
        className: AF()("Baf2RxSwitch", {
          On: jU,
          Locked: FU,
          Pending: OU
        }),
        onClick: pU,
        children: [(0, AO.jsx)("span", {
          className: "Baf2RxKnob"
        }), eU]
      })
    }
    const vu = "buildAFactory2Game:",
      Pu = .95;

    function du(UU, jU) {
      return 0 !== (UU.baf2RxFlags & jU)
    }

    function UA(UU) {
      return "cryo" === UU ? Oj.l : Oj.p
    }

    function jA(UU) {
      var jU, eU, nU, FU, OU, pU, KU, TU, wU;
      return UU.baf2RxCryo ? {
        FA: "cryo",
        usePerS: null !== (FU = UU.baf2RxCryoUse) && void 0 !== FU ? FU : 0,
        needPerS: null !== (OU = UU.baf2RxCryoNeed) && void 0 !== OU ? OU : 0,
        inPerS: null !== (pU = UU.baf2RxCryoIn) && void 0 !== pU ? pU : 0,
        stored: null !== (KU = UU.baf2RxCryoStored) && void 0 !== KU ? KU : 0,
        makersShort: null !== (TU = UU.baf2RxMixersShort) && void 0 !== TU ? TU : 0,
        waterBeside: null !== (wU = UU.baf2RxWaterUse) && void 0 !== wU ? wU : 0,
        pct: UU.baf2RxWater
      } : {
        FA: "water",
        usePerS: null !== (jU = UU.baf2RxWaterUse) && void 0 !== jU ? jU : 0,
        needPerS: null !== (eU = UU.baf2RxWaterNeed) && void 0 !== eU ? eU : 0,
        inPerS: UU.baf2RxWaterIn,
        stored: UU.baf2RxWaterStored,
        makersShort: null !== (nU = UU.baf2RxCondensersShort) && void 0 !== nU ? nU : 0,
        waterBeside: 0,
        pct: UU.baf2RxWater
      }
    }

    function eA(UU) {
      const jU = "running" === UU.baf2RxState || "idle" === UU.baf2RxState;
      return UU.baf2RxFormed && UU.baf2RxTarget !== UU.baf2RxThrottle && jU ? nA(UU, UU.baf2RxTarget) : null
    }

    function nA(UU, jU) {
      const [eU, nU, FU, , , , OU, , pU] = UU.baf2RxStats, KU = du(UU, YU), TU = jA(UU), wU = TU.pct / 100, {
        gen: qU,
        out: uU,
        load: AU
      } = function(UU, jU, eU, nU) {
        const FU = eU ? oK : 1,
          OU = Math.min(UU.fuelHeat * FU * Math.max(0, Math.min(1, jU)), UU.size * FU);
        return {
          gen: OU,
          out: OU,
          load: bK(OU, UU.cooling, nU)
        }
      }({
        fuelHeat: eU,
        cooling: nU,
        size: FU
      }, jU / 100, KU, wU), lU = xK(OU || IK(...UU.baf2RxDims)), JU = UU.baf2RxHeat, WU = Math.abs(AU - JU), aU = function(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Oj.p;
        const OU = eU ? oK : 1,
          pU = Math.min(UU.fuelHeat * OU * jU / 100, UU.size * OU),
          KU = pU,
          TU = UU.fuelHeat * OU,
          wU = UU.cooling * sK(nU.pct / 100),
          qU = TU > 0 && wU < UU.size * OU ? Math.floor(100 * wU / TU) : 100,
          uU = pU * FU - nU.inPerS;
        return {
          out: KU,
          hotAbove: qU >= 100 ? null : Math.max(0, qU),
          waterSecs: nU.pct >= 100 && uU > 1e-6 ? Math.max(0, nU.stored) / uU : null
        }
      }({
        fuelHeat: eU,
        cooling: nU,
        size: FU
      }, jU, KU, {
        pct: TU.pct,
        inPerS: TU.inPerS,
        stored: TU.stored
      }, UA(TU.FA));
      return {
        pct: jU,
        out: uU,
        coolPerS: qU * UA(TU.FA),
        pelletsPerMin: pU > 0 ? uU / pU * 60 : 0,
        settle: AU,
        settleS: WU > 2 ? lU * Math.log(WU / 2) : 0,
        overheatS: AU > 100 && JU < 100 ? lU * Math.log((AU - JU) / (AU - 100)) : null,
        hotAbove: aU.hotAbove,
        coolantSecs: aU.waterSecs
      }
    }

    function FA(UU) {
      return UU.baf2RxThrottle <= 0 && "running" !== UU.baf2RxState ? 0 : nA(UU, UU.baf2RxTarget).pelletsPerMin / 60
    }

    function OA(UU, jU) {
      if (UU <= 0 || jU <= 0) return 0;
      const eU = UU / jU;
      return eU < .25 ? 1 : eU < .5 ? 2 : eU < .8 ? 3 : 4
    }

    function pA(UU, jU) {
      const eU = {};
      for (const [nU, FU] of Object.entries(jU.params)) eU[nU] = "time" === nU ? qO(UU, FU) : "amount" === nU ? AT(FU) : String(Math.round(FU));
      return UU(jU.key, eU)
    }

    function KA(UU, jU) {
      return {
        key: `${vu}${UU}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: jU
      }
    }

    function TA(UU) {
      var jU;
      const eU = du(UU, YU),
        nU = "running" === UU.baf2RxState,
        FU = UT(UU),
        OU = UU.baf2RxHeat;
      var pU;
      if (nU && OU > NK) return {
        key: null !== (pU = FU.fix) && void 0 !== pU ? pU : `${vu}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const KU = nU ? nA(UU, UU.baf2RxTarget).coolantSecs : null,
        TU = "cryo" === jA(UU).FA;
      if (null !== KU && KU >= 1 && KU <= 30) return KA(TU ? "rxWarnCryo" : "rxWarnWater", "bad");
      const wU = rK(IK(...UU.baf2RxDims)).waste,
        qU = nU ? pT(UU, wU, FA(UU)).fullInS : null;
      if (null !== qU && qU <= 120 && UU.baf2RxWaste >= .5 * wU) return KA("rxWarnWaste", "warn");
      if (null !== KU && KU >= 1) return KA(TU ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: KU
      });
      const uU = "noWater" === UU.baf2RxState && OU > NK;
      if (UU.baf2RxDamage >= 1 && !uU) return KA("rxDamagedHeals", "warn", {
        pct: UU.baf2RxDamage
      });
      if (UU.baf2RxCryoCut) return KA("rxFix_cryoCut", "warn");
      const AU = jA(UU);
      if ("noWater" === UU.baf2RxState && "cryo" === AU.FA) return KA("noWater" === UU.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const lU = FU.fix === `${vu}rxFix_scramCool` || "idle" === UU.baf2RxState && UU.baf2RxTarget <= 0;
      if (lU && UU.baf2RxFuel <= 0) return KA("rxFix_noFuel", "warn");
      if (lU && UU.baf2RxWaterIn <= 0 && (null !== (jU = UU.baf2RxCryoIn) && void 0 !== jU ? jU : 0) <= 0) return KA("rxFix_noWater", "warn");
      const JU = FU.fix === `${vu}rxFix_scramCool` ? eT(UU) : null;
      if (null !== JU) return {
        key: JU.key,
        params: {
          amount: JU.amount
        },
        tone: "info"
      };
      if ("running" !== UU.baf2RxState && "idle" !== UU.baf2RxState && null !== FU.fix) return {
        key: FU.fix,
        params: {},
        tone: "scram" === UU.baf2RxState ? "info" : uU ? "bad" : "warn"
      };
      var WU;
      if ("idle" === UU.baf2RxState && UU.baf2RxTarget <= 0) return {
        key: null !== (WU = FU.fix) && void 0 !== WU ? WU : `${vu}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const aU = UU.baf2RxCryoStarved;
      if ("cryo" === AU.FA && aU && AU.needPerS > 0 && AU.usePerS < Pu * AU.needPerS) return KA("noWater" === aU ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const zU = "cryo" === AU.FA,
        fU = AU.needPerS > 0 && AU.usePerS < Pu * AU.needPerS;
      if (zU ? fU || AU.makersShort > 0 && AU.pct < 100 : AU.pct < 100) {
        const jU = zU && fU ? Math.floor(100 * AU.usePerS / AU.needPerS) : Math.min(100, AU.pct);
        if (AU.makersShort > 0) {
          return KA(`${zU?"rxCryoShortLine":"rxWaterShortLine"}${1===AU.makersShort?"One":""}${!zU&&UU.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: jU,
            count: AU.makersShort
          })
        }
        return KA(zU ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: jU
        })
      }
      const tU = function(UU) {
        const [jU, eU, nU] = UU.baf2RxStats, FU = jA(UU), OU = MK({
          fuelHeat: jU,
          cooling: eU,
          size: nU
        }, "cryo" === FU.FA ? Oj.c : 1, !0);
        return Math.max(0, OU * UA(FU.FA) - FU.inPerS)
      }(UU);
      if (eU && tU > 0) return KA("cryo" === AU.FA ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(tU)
      });
      if (OU >= mK) return KA("rxHotLine", "warn");
      const HU = nA(UU, UU.baf2RxTarget);
      var DU;
      if (null !== HU.overheatS) return KA("rxWillOverheat", "bad", {
        pct: UU.baf2RxTarget,
        time: HU.overheatS,
        safe: null !== (DU = HU.hotAbove) && void 0 !== DU ? DU : 100
      });
      if (Math.abs(HU.settle - OU) >= 3) return KA("rxSettling", "info", {
        pct: UU.baf2RxTarget,
        heat: Math.round(HU.settle),
        time: HU.settleS
      });
      const RU = eT(UU);
      if (null !== RU) return {
        key: RU.key,
        params: {
          amount: RU.amount
        },
        tone: "info"
      };
      const LU = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== jU && ("running" !== jU || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === UU.rods ? `${vK}rxLimitNoRods` : `${vK}rxLimit_${CK(UU)}`
      }({
        rods: UU.baf2RxStats[3],
        ...jT(UU)
      }, UU.baf2RxState, UU.baf2RxOut >= Pu * UU.baf2RxMaxNow, !1);
      if (LU === `${vu}rxLimit_size`) {
        const [jU, , eU, nU] = UU.baf2RxStats, FU = nU > 0 && jU > 0 ? Math.ceil(eU / (jU / nU) - 1e-9) : nU, OU = UU.baf2RxDims.every((UU => UU >= oe("reactor").max));
        if (FU < nU) return KA(OU ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: FU,
          have: nU
        });
        if (OU) return KA("rxLimit_sizeMax", "info")
      }
      return null !== LU ? {
        key: LU,
        params: {},
        tone: "info"
      } : KA("rxSteady", "ok", {
        pct: UU.baf2RxTarget
      })
    }

    function wA(UU) {
      var jU;
      if (UU.melted) return KA("rxMeltedBody", "bad");
      if (-1 === UU.bad) return KA("rxFix_noRoom", "warn");
      if (UU.bad > 0) return KA(1 === UU.bad ? "rxBadOne" : "rxBad", "warn", {
        count: UU.bad
      });
      if (UU.left > 0) {
        const jU = 1 === UU.left ? "One" : "";
        return KA(UU.canFill ? `rxPlanLeft${jU}` : `rxPlanLeftNoFill${jU}`, "info", {
          count: UU.left
        })
      }
      if (0 === UU.rods) return KA("rxLimitNoRods", "warn");
      const eU = null !== (jU = UU.idle) && void 0 !== jU ? jU : 0;
      return eU > 0 ? KA(1 === eU ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: eU
      }) : KA("rxPlanReady", "ok")
    }

    function qA(UU) {
      return Math.floor(Math.max(0, UU[1] - 1) / 2)
    }

    function uA(UU) {
      if (UU >= VK && UU < yK) {
        const jU = UU - VK;
        return {
          key: 0 === jU ? `${vu}rxWhy_rodAlone` : 1 === jU ? `${vu}rxWhy_rodOne` : `${vu}rxWhy_rod`,
          params: {
            count: String(jU),
            heat: String(fK * (1 + tK * jU))
          }
        }
      }
      return UU === yK ? {
        key: `${vu}rxWhy_channel`,
        params: {
          amount: String(DK)
        }
      } : UU === iK ? {
        key: `${vu}rxWhy_deadChannel`,
        params: {}
      } : UU === gK ? {
        key: `${vu}rxWhy_graphite`,
        params: {}
      } : {
        key: `${vu}rxWhy_core`,
        params: {}
      }
    }
    const AA = "buildAFactory2Game:";

    function lA(UU, jU) {
      return 0 !== (UU.baf2RxFlags & jU)
    }

    function JA(UU) {
      let {
        status: jU,
        pending: eU,
        store: nU,
        explain: FU
      } = UU;
      const {
        t: OU
      } = (0, aF.P)(), pU = lA(jU, rU), KU = jU.baf2RxTarget, TU = jU.baf2RxThrottle, wU = function(UU) {
        return {
          press: () => {
            UU.throttlePress()
          },
          drag: jU => {
            UU.throttleDrag(jU)
          },
          release: () => {
            UU.throttleRelease()
          }
        }
      }(nU), qU = null === (uU = nA(jU, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, uU - 10),
        red: uU
      };
      var uU;
      return (0, AO.jsxs)("div", {
        className: AF()("Baf2RxThrottle", {
          Off: pU
        }),
        onClick: () => {
          pU && FU(`${AA}rxWhy_startFirst`)
        },
        children: [(0, AO.jsx)("span", {
          className: "HideNarrow",
          children: OU(`${AA}rxThrottle`)
        }), (0, AO.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, AO.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: KU,
            disabled: pU,
            style: pU ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": OU(`${AA}rxThrottle`),
            onPointerDown: () => {
              wU.press();
              const UU = () => {
                window.removeEventListener("pointerup", UU), window.removeEventListener("pointercancel", UU), wU.release()
              };
              window.addEventListener("pointerup", UU), window.addEventListener("pointercancel", UU)
            },
            onKeyUp: wU.release,
            onChange: UU => {
              wU.drag(Number(UU.target.value))
            }
          }), (0, AO.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${qU.amber}%, #ffb020 ${qU.amber}% ${qU.red}%, #ff3b30 ${qU.red}%)`
            },
            "aria-hidden": "true"
          }), (0, AO.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${TU}% + ${8*(1-TU/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, AO.jsxs)("b", {
          children: [`${KU}%`, (0, AO.jsx)("i", {
            className: AF()("Baf2RxPendingDot", {
              On: eU
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function WA(UU) {
      let {
        status: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)(), nU = nA(jU, jU.baf2RxTarget), FU = jA(jU).FA, OU = eU("cryo" === FU ? `${AA}rxRateCryo` : `${AA}rxRateWater`, {
        rate: bu(nU.coolPerS)
      }), pU = eU(`${AA}rxChain`, {
        pct: String(jU.baf2RxTarget),
        out: AT(nU.out),
        heat: String(Math.round(nU.settle)),
        coolant: OU
      }), KU = null !== nU.coolantSecs ? nU.coolantSecs >= 1 ? eU("cryo" === FU ? `${AA}rxThrottleCryoOut` : `${AA}rxThrottleWaterOut`, {
        time: qO(eU, nU.coolantSecs)
      }) : eU("cryo" === FU ? `${AA}rxThrottleCryoDry` : `${AA}rxThrottleWaterDry`) : null;
      return (0, AO.jsxs)("p", {
        className: "Baf2RxChain",
        children: [pU, null !== KU ? (0, AO.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", KU]
        }) : (0, AO.jsxs)("span", {
          children: [" \xb7 ", eU(`${AA}rxChainPellets`, {
            amount: lT(nU.pelletsPerMin)
          })]
        })]
      })
    }

    function aA(UU) {
      let {
        view: jU,
        store: eU,
        explain: FU,
        explainOnce: OU
      } = UU;
      const {
        t: pU
      } = (0, aF.P)(), {
        status: KU
      } = jU, [TU, wU] = (0, nU.useState)(!1), qU = lA(KU, rU), AU = lA(KU, YU), lU = !lA(KU, hU), JU = KU.baf2RxHeat > 100;
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, AO.jsx)(JA, {
            status: KU,
            pending: jU.throttlePending,
            store: eU,
            explain: FU
          }), (0, AO.jsx)(xu, {
            on: AU,
            label: AU ? pU(`${AA}rxOdLeft`, {
              time: qO(pU, KU.baf2RxOdLeft)
            }) : pU(`${AA}rxOverdrive`),
            locked: lU,
            pending: 0 !== (jU.pendingFlags & YU),
            toggle: () => {
              lU ? FU(`${AA}rxOverdriveTier`, {
                amount: String(uU(13))
              }) : AU ? eU.setFlag(YU, !1) : jU.odConfirmed ? eU.setFlag(YU, !0) : wU(!0)
            }
          }), qU || jU.startGuard ? (0, AO.jsx)(wp.r, {
            disabled: jU.busy.has("start") || jU.startGuard,
            onClick: () => {
              eU.tap("start", (() => {
                eU.setFlag(rU, !1)
              }))
            },
            children: pU(jU.startGuard ? `${AA}rxStarting` : `${AA}rxStart`)
          }) : (0, AO.jsx)("span", {
            className: AF()("Baf2RxScram", {
              Pulse: JU
            }),
            children: (0, AO.jsx)(wp.T, {
              onClick: () => {
                eU.shutDown()
              },
              children: pU(`${AA}rxScram`)
            })
          })]
        }), (0, AO.jsx)(WA, {
          status: KU
        }), TU && (0, AO.jsx)(Cu, {
          id: "baf2RxOdTitle",
          title: `${AA}rxOdConfirmTitle`,
          body: `${AA}rxOdConfirmBody`,
          yes: `${AA}rxOdConfirm`,
          cancel: () => {
            wU(!1)
          },
          confirm: () => {
            wU(!1), eU.tap("odConfirm", (() => {
              eU.confirmOverdrive(), eU.setFlag(YU, !0)
            })), OU(`${AA}rxWhy_overdrive`)
          }
        })]
      })
    }

    function zA(UU) {
      let {
        view: jU,
        store: eU,
        keepSize: nU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)(), {
        status: OU
      } = jU;
      return (0, AO.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, AO.jsx)(Mu, {
          kind: "reactor",
          dims: jU.dims,
          cap: OU.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: UU => {
            eU.resize(UU)
          }
        }), nU ? (0, AO.jsx)(wp.i, {
          onClick: nU,
          children: FU(`${AA}rxKeepSize`)
        }) : (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)(xu, {
            on: jU.guide,
            label: FU(`${AA}rxGuide`),
            toggle: () => {
              eU.toggleGuide()
            }
          }), lA(OU, yU) && (0, AO.jsx)(xu, {
            on: jU.starter,
            label: FU(`${AA}rxStarter`),
            toggle: () => {
              eU.toggleStarter()
            }
          }), (0, AO.jsx)(yu, {
            status: OU,
            store: eU,
            busy: jU.busy.has("fill")
          })]
        })]
      })
    }

    function fA(UU) {
      let {
        need: jU,
        kind: eU = "reactor",
        explain: nU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)(), OU = jU.length <= 3, pU = jU.reduce(((UU, jU) => {
        let [, eU] = jU;
        return UU + eU
      }), 0);
      return (0, AO.jsxs)("div", {
        className: AF()("Baf2RxParts", {
          Compact: !OU
        }),
        onClick: () => {
          nU("battery" === eU ? `${AA}batWhy_store` : `${AA}rxShellHint`)
        },
        children: [pU > 0 && (0, AO.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === pU ? FU(`${AA}rxBlocksOne`) : FU(`${AA}rxBlocks`, {
            blocks: String(pU)
          })
        }), 0 === jU.length ? (0, AO.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: FU("battery" === eU ? `${AA}batPartsDone` : `${AA}rxShellDone`)
        }) : FT(jU).map((UU => {
          let [jU, eU, nU] = UU;
          const pU = function(UU) {
            const jU = wT[UU];
            if (void 0 === jU) return null;
            const [eU, nU, FU] = KT[jU].colour.map((UU => Math.round(255 * UU)));
            return `rgb(${eU}, ${nU}, ${FU})`
          }(jU);
          return (0, AO.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, kF.f)(FU, jU),
            children: [(0, AO.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === pU ? {
                visibility: "hidden"
              } : {
                background: pU
              },
              title: FU(`${AA}rxShopGhost`)
            }), (0, AO.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, AO.jsx)(fF.c, {
                itemName: jU,
                amount: 0
              })
            }), (0, AO.jsx)("span", {
              className: "Baf2RxChipName",
              children: OU ? `${eU} ${KU=(0,kF.f)(FU,jU),KU.replace(/^(Reactor|Battery) (?=\S)/,"")}` : eU
            }), nU >= eU ? (0, AO.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, AO.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: OU ? FU(`${AA}rxShopShort`, {
                count: String(eU - nU)
              }) : "\u2212" + (eU - nU)
            })]
          }, jU);
          var KU
        }))]
      })
    }
    const tA = "buildAFactory2Game:";

    function HA(UU) {
      var jU, eU, FU, OU, pU, KU, TU;
      let {
        store: wU,
        close: qU
      } = UU;
      const {
        t: uU
      } = (0, aF.P)(), AU = Rp(), lU = mu(wU), {
        explained: JU,
        explain: WU
      } = ru("baf2RxExplained"), aU = (0, nU.useCallback)(((UU, jU) => {
        WU(uU(UU, jU))
      }), [WU, uU]), zU = null === lU || void 0 === lU ? void 0 : lU.status, fU = !0 === (null === zU || void 0 === zU ? void 0 : zU.baf2BatReadOnly), tU = UU => {
        zU && AU.send(BU, ZU(zU.baf2BatAt, UU))
      }, [HU, DU, RU] = null !== (jU = null === lU || void 0 === lU ? void 0 : lU.dims) && void 0 !== jU ? jU : [0, 0, 0], LU = AT(null !== (eU = null === lU || void 0 === lU ? void 0 : lU.capacity) && void 0 !== eU ? eU : 0), SU = !0 === (null === zU || void 0 === zU ? void 0 : zU.baf2BatFormed), cU = null !== (FU = null === zU || void 0 === zU ? void 0 : zU.baf2BatStored) && void 0 !== FU ? FU : 0, NU = Math.max(1, null !== (OU = null === zU || void 0 === zU ? void 0 : zU.baf2BatIslandCap) && void 0 !== OU ? OU : 1), XU = Math.min(100, 100 * cU / NU), oU = null === zU || void 0 === zU ? void 0 : zU.baf2BatNetPerS, EU = function(UU, jU, eU) {
        return eU > 0 && jU >= eU ? "full" : void 0 !== UU && UU >= .05 ? "charging" : void 0 !== UU && UU <= -.05 && jU > 0 ? "draining" : "steady"
      }(oU, cU, null !== (pU = null === zU || void 0 === zU ? void 0 : zU.baf2BatIslandCap) && void 0 !== pU ? pU : 0), rU = null !== (KU = null === zU || void 0 === zU ? void 0 : zU.baf2BatMadePerS) && void 0 !== KU ? KU : 0, YU = null !== (TU = null === zU || void 0 === zU ? void 0 : zU.baf2BatUsedPerS) && void 0 !== TU ? TU : 0;
      let IU, GU = {},
        hU = "info";
      if (zU)
        if (SU) "charging" === EU ? (IU = `${tA}batLine_charging`, GU = {
          time: qO(uU, (NU - cU) / Math.max(.05, null !== oU && void 0 !== oU ? oU : 0))
        }, hU = "ok") : "draining" === EU ? (IU = `${tA}batLine_draining`, GU = {
          time: qO(uU, cU / Math.max(.05, -(null !== oU && void 0 !== oU ? oU : 0)))
        }, hU = "warn") : IU = "full" === EU ? `${tA}batLine_full` : cU <= 0 && YU > 0 ? `${tA}batLine_empty` : `${tA}batLine_steady`;
        else {
          var VU;
          const UU = wA({
            left: zU.baf2BatNeed.reduce(((UU, jU) => {
              let [, eU] = jU;
              return UU + eU
            }), 0),
            bad: zU.baf2BatBad,
            rods: 1,
            canFill: !0 === zU.baf2BatCanFill,
            melted: !1
          });
          IU = UU.key, GU = {
            count: String(null !== (VU = UU.params.count) && void 0 !== VU ? VU : 0)
          }, hU = UU.tone
        }
      else IU = `${tA}batLine_steady`;
      const yU = Math.max(rU, YU, 1);
      return (0, AO.jsx)(Tp.d, {
        close: qU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, AO.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, AO.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, AO.jsx)(fF.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, AO.jsxs)("div", {
                children: [(0, AO.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: uU(`${tA}batTitle`)
                }), zU && (0, AO.jsxs)("p", {
                  className: AF()("Baf2RxSubtitle", {
                    good: SU && "charging" === EU,
                    warn: SU && "draining" === EU
                  }),
                  children: [HU, "\xd7", DU, "\xd7", RU, " \xb7 ", uU(SU ? `${tA}batState_${EU}` : `${tA}rxSubPlanShort`)]
                })]
              })]
            }), (0, AO.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [zU && !fU && (0, AO.jsx)(ku, {
                kind: "battery",
                cap: SU ? LU : void 0,
                busy: null === lU || void 0 === lU ? void 0 : lU.busy.has("apart"),
                apart: () => {
                  wU.tap("apart", (() => {
                    tU("apart")
                  }))
                }
              }), (0, AO.jsx)(wp.l, {
                onClick: qU
              })]
            })]
          }), lU && zU && (0, AO.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, AO.jsxs)("div", {
              className: AF()("Baf2RxFlow Baf2BatFlow", {
                Plan: !SU
              }),
              children: [(0, AO.jsx)(Eu, {
                kind: "Power",
                label: uU(`${tA}batMade`),
                number: SU ? `\u26a1 ${AT(rU)}/s` : "\u2014",
                note: uU(`${tA}batMadeNote`),
                share: SU ? rU / yU : void 0,
                onExplain: () => {
                  aU(`${tA}batWhy_made`)
                }
              }), (0, AO.jsx)(Bu, {
                kind: "Power",
                step: SU ? OA(rU, yU) : 0,
                planned: !SU
              }), (0, AO.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  aU(`${tA}batWhy_store`)
                },
                children: [(0, AO.jsx)(Zu, {
                  max: 100,
                  bands: [{
                    upTo: SU ? XU : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, AO.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, AO.jsx)("b", {
                    className: "Baf2BatStored",
                    children: SU ? uU(`${tA}batStoredOf`, {
                      amount: AT(cU),
                      cap: AT(zU.baf2BatIslandCap)
                    }) : uU(`${tA}batWillHold`, {
                      cap: LU
                    })
                  }), (0, AO.jsx)("span", {
                    children: uU(`${tA}batAdds`, {
                      cap: LU
                    })
                  }), SU && (0, AO.jsx)("small", {
                    children: uU(`${tA}batBreakNote`, {
                      cap: LU
                    })
                  })]
                })]
              }), (0, AO.jsx)(Bu, {
                kind: "Power",
                step: SU ? OA(YU, yU) : 0,
                planned: !SU
              }), (0, AO.jsx)(Eu, {
                kind: "Power",
                label: uU(`${tA}batUsed`),
                number: SU ? `\u26a1 ${AT(YU)}/s` : "\u2014",
                note: uU(`${tA}batUsedNote`),
                share: SU ? YU / yU : void 0,
                onExplain: () => {
                  aU(`${tA}batWhy_used`)
                }
              })]
            }), (0, AO.jsx)(Yu, {
              text: uU(IU, GU),
              tone: hU,
              explained: JU
            }), fU ? (0, AO.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: uU(`${tA}rxNotYours`)
            }) : !SU && (0, AO.jsxs)(AO.Fragment, {
              children: [(0, AO.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, AO.jsx)(Mu, {
                  kind: "battery",
                  dims: lU.dims,
                  cap: zU.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: UU => {
                    wU.resize(UU)
                  }
                }), (0, AO.jsx)(xu, {
                  on: lU.guide,
                  label: uU(`${tA}rxGuide`),
                  toggle: () => {
                    wU.toggleGuide()
                  }
                }), zU.baf2BatCanFill && (0, AO.jsx)(wp.o, {
                  disabled: !OT("battery", zU.baf2BatNeed) || lU.busy.has("fill"),
                  onClick: () => {
                    wU.tap("fill", (() => {
                      tU("fill")
                    }))
                  },
                  children: uU(`${tA}rxFill`)
                })]
              }), (0, AO.jsx)(fA, {
                need: zU.baf2BatNeed,
                kind: "battery",
                explain: aU
              })]
            })]
          })]
        })
      })
    }
    const DA = "buildAFactory2Game:",
      RA = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function LA(UU, jU) {
      return UU === hK ? null : jU ? "#4a4440" : UU < yK ? RA[UU - VK] : UU === yK ? "#3fd0f0" : UU === iK ? "#2c3e4c" : "#55585e"
    }

    function SA(UU) {
      let {
        inner: jU,
        looks: eU,
        layer: nU,
        setLayer: FU,
        glow: OU,
        melted: pU,
        explain: KU
      } = UU;
      const {
        t: TU
      } = (0, aF.P)(), [wU, qU, uU] = jU, AU = Math.max(0, Math.min(qU - 1, nU)), lU = [];
      for (let WU = 0; WU < uU; WU++)
        for (let UU = 0; UU < wU; UU++) {
          var JU;
          const jU = null !== (JU = eU[(AU * uU + WU) * wU + UU]) && void 0 !== JU ? JU : hK,
            nU = LA(jU, pU),
            FU = jU >= VK && jU < yK;
          lU.push(null === nU ? (0, AO.jsx)("circle", {
            cx: UU + .5,
            cy: WU + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${UU},${WU}`) : (0, AO.jsx)("rect", {
            x: UU + .06,
            y: WU + .06,
            width: .88,
            height: .88,
            fill: nU,
            opacity: FU && !pU ? .5 + .5 * OU : 1,
            onClick: UU => {
              UU.stopPropagation();
              const eU = uA(jU);
              KU(eU.key, eU.params)
            }
          }, `${UU},${WU}`))
        }
      return (0, AO.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, AO.jsx)("svg", {
          className: AF()("Baf2RxMapGrid", {
            Melted: pU
          }),
          viewBox: `0 0 ${Math.max(1,wU)} ${Math.max(1,uU)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": TU(`${DA}rxWhy_core`),
          onClick: () => {
            KU(`${DA}rxWhy_core`, {})
          },
          children: lU
        }), qU > 1 && (0, AO.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, AO.jsx)("button", {
            type: "button",
            "aria-label": TU(`${DA}rxLayerDown`),
            disabled: AU <= 0,
            onClick: () => {
              FU(AU - 1)
            },
            children: "\u25bc"
          }), (0, AO.jsxs)("span", {
            children: [(0, AO.jsx)("span", {
              className: "HideNarrow",
              children: TU(`${DA}rxLayer`, {
                n: String(AU + 1),
                of: String(qU)
              })
            }), (0, AO.jsx)("span", {
              className: "ShowNarrow",
              children: TU(`${DA}rxLayerShort`, {
                n: String(AU + 1),
                of: String(qU)
              })
            })]
          }), (0, AO.jsx)("button", {
            type: "button",
            "aria-label": TU(`${DA}rxLayerUp`),
            disabled: AU >= qU - 1,
            onClick: () => {
              FU(AU + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const cA = "buildAFactory2Game:",
      NA = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: XK,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: dK,
        kind: "red"
      }],
      XA = [50, XK, 100];

    function oA(UU) {
      let {
        stats: jU,
        t: eU,
        explain: nU
      } = UU;
      const FU = CK(jU),
        OU = Math.max(1, jU.fuelHeat, jU.cooling, jU.size),
        pU = [
          ["fuel", `${cA}rxBarRods`, jU.fuelHeat],
          ["cooling", `${cA}rxBarCooling`, jU.cooling],
          ["size", `${cA}rxBarSize`, jU.size]
        ];
      return (0, AO.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          nU(`${cA}rxWhy_bars`)
        },
        children: [(0, AO.jsx)("span", {
          className: "Baf2RxMostLine",
          children: eU(`${cA}rxMost`, {
            amount: AT(Math.min(jU.fuelHeat, jU.cooling, jU.size))
          })
        }), (0, AO.jsx)("span", {
          className: "Baf2RxMostBars",
          children: pU.map((UU => {
            let [jU, nU, pU] = UU;
            return (0, AO.jsxs)("span", {
              className: AF()("Baf2RxMostBar", jU, {
                Low: jU === FU
              }),
              children: [(0, AO.jsx)("small", {
                children: eU(nU)
              }), (0, AO.jsx)("i", {
                children: (0, AO.jsx)("b", {
                  style: {
                    width: 100 * pU / OU + "%"
                  }
                })
              })]
            }, jU)
          }))
        })]
      })
    }

    function EA(UU) {
      var jU;
      let {
        view: eU,
        heat: FU,
        settle: OU,
        settleLine: pU,
        settleBad: KU,
        explain: TU
      } = UU;
      const {
        t: wU
      } = (0, aF.P)(), {
        status: qU
      } = eU, uU = qU.baf2RxAt.join(","), [AU, lU] = (0, nU.useState)((() => qA(eU.inner)));
      (0, nU.useEffect)((() => {
        lU(qA(eU.inner))
      }), [uU, eU.inner[1]]);
      const JU = null !== (jU = eU.plan) && void 0 !== jU ? jU : jT(qU),
        WU = eU.plan ? eU.plan.powerPerUnit : qU.baf2RxStats[8],
        aU = null === FU ? null : "alarm" === (zU = PK(qU)) ? "red" : "hot" === zU ? "hot" : "warm" === zU ? "warm" : "cold";
      var zU;
      const fU = !qU.baf2RxFormed && function(UU, jU) {
          return 0 !== (UU.baf2RxFlags & jU)
        }(qU, IU),
        tU = qU.baf2RxDamage,
        HU = qU.baf2RxDamageTrend;
      return (0, AO.jsxs)("div", {
        className: AF()("Baf2RxCore", null !== aU && void 0 !== aU ? aU : "plan"),
        children: [(0, AO.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, AO.jsx)(SA, {
            inner: eU.inner,
            looks: eU.looks,
            layer: AU,
            setLayer: lU,
            glow: qU.baf2RxFormed ? qU.baf2RxThrottle / 100 : 1,
            melted: fU,
            explain: TU
          }), (0, AO.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              TU(`${cA}rxWhy_heat`)
            },
            children: [null !== FU ? (0, AO.jsxs)(AO.Fragment, {
              children: [(0, AO.jsx)("b", {
                children: wU(`${cA}rxHeatPct`, {
                  pct: String(FU)
                })
              }), (0, AO.jsx)("span", {
                className: AF()("Baf2RxBand", aU),
                children: wU(`${cA}rxBand_${aU}`)
              })]
            }) : (0, AO.jsx)("b", {
              children: wU(`${cA}rxHeat`)
            }), null !== pU && (0, AO.jsx)("span", {
              className: AF()("Baf2RxSettle", {
                Bad: KU
              }),
              children: pU
            }), tU >= 1 && (0, AO.jsxs)("span", {
              className: AF()("Baf2RxDamage", HU),
              children: [wU(`${cA}rxDamageLine`, {
                pct: String(tU)
              }), " \xb7 ", wU(`${cA}rxDamage_${HU}`), (0, AO.jsx)("i", {
                children: (0, AO.jsx)("b", {
                  style: {
                    width: `${Math.min(100,tU)}%`
                  }
                })
              })]
            })]
          }), (0, AO.jsx)(Zu, {
            max: dK,
            bands: NA,
            ticks: XA,
            now: FU,
            settle: OU,
            settleTone: KU ? "bad" : null,
            onExplain: () => {
              TU(`${cA}rxWhy_heat`)
            }
          })]
        }), (0, AO.jsx)(oA, {
          stats: JU,
          t: wU,
          explain: TU
        }), WU > 0 && (0, AO.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            TU(`${cA}rxWhy_perPellet`)
          },
          children: wU(`${cA}rxPerPellet`, {
            amount: AT(WU)
          })
        })]
      })
    }

    function BA(UU, jU) {
      var eU;
      if (!UU.baf2RxStore) return {
        note: jU(`${cA}rxUpTo`, {
          amount: AT(UU.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [nU, FU] = UU.baf2RxStore, OU = FU > 0 ? nU / FU : 0, pU = String(Math.floor(100 * OU)), KU = null !== (eU = UU.baf2RxStoreNetPerS) && void 0 !== eU ? eU : 0, TU = function(UU) {
        var jU, eU;
        const [nU, FU] = null !== (jU = UU.baf2RxStore) && void 0 !== jU ? jU : [0, 0], OU = null !== (eU = UU.baf2RxStoreNetPerS) && void 0 !== eU ? eU : 0;
        return FU > 0 && nU >= FU - 1 ? "running" === UU.baf2RxState ? `${vu}rxStoreFull` : `${vu}rxStoreFullOnly` : OU > .05 ? `${vu}rxStoreLine` : OU < -.05 ? "running" === UU.baf2RxState ? `${vu}rxStoreUsesMore` : `${vu}rxStoreDraining` : `${vu}rxStorePct`
      }(UU);
      return {
        note: jU(TU, TU === `${cA}rxStoreLine` ? {
          pct: pU,
          time: qO(jU, (FU - nU) / KU)
        } : {
          pct: pU
        }),
        share: OU
      }
    }

    function ZA(UU) {
      let {
        view: jU,
        explain: eU,
        preview: nU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)(), {
        status: OU
      } = jU, pU = rK(IK(...jU.dims)), KU = FA(OU), TU = Math.min(Math.round(OU.baf2RxFuel), pU.fuel), wU = "running" === OU.baf2RxState, qU = wU ? OA(OU.baf2RxOut, OU.baf2RxMaxNow) : 0, uU = function(UU, jU, eU) {
        const nU = jA(UU),
          FU = "cryo" === nU.FA,
          OU = eU ? eU.coolantSecs : nU.pct >= 100 && UU.baf2RxOut >= 1 ? nA(UU, UU.baf2RxThrottle).coolantSecs : null;
        let pU, KU = !1;
        if (nU.pct < 100) {
          const eU = 1 === nU.makersShort,
            OU = !FU && UU.baf2RxCryoOpen ? "OrCryo" : "";
          pU = nU.makersShort > 0 ? jU(FU ? `${cA}rxCryoAddMixer${eU?"":"s"}` : `${cA}rxWaterAddCondenser${eU?"":"s"}${OU}`, {
            count: String(nU.makersShort)
          }) : jU(`${cA}rxWaterNeeds`, {
            rate: bu(nU.needPerS)
          })
        } else if (null !== OU) pU = jU(`${cA}rxWaterRunsOut`, {
          time: qO(jU, OU)
        });
        else if (nU.waterBeside > 0) pU = jU(`${cA}rxCryoPlusWater`, {
          rate: bu(nU.waterBeside)
        });
        else {
          const UU = function(UU) {
            return UU.inPerS <= 0 ? "rxWaterNoSupply" : UU.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(nU);
          KU = "rxWaterNoSupply" === UU, pU = jU(`${cA}${UU}`, {
            amount: AT(nU.stored)
          })
        }
        return {
          kind: FU ? "Cryo" : "Water",
          label: jU(FU ? `${cA}rxCryo` : `${cA}rxWater`),
          number: `${bu(nU.usePerS)}/s`,
          preview: eU ? `${bu(eU.coolPerS)}/s` : null,
          note: pU,
          tone: "noWater" === UU.baf2RxState ? "danger" : KU ? "warn" : (TU = nU.pct, wU = OU, TU < 100 ? "danger" : null === wU ? null : wU < 300 ? "danger" : "warn"),
          share: nU.pct / 100,
          why: FU ? `${cA}rxWhy_cryo` : `${cA}rxWhy_water`,
          short: nU.pct < 100
        };
        var TU, wU
      }(OU, FU, nU), AU = pT(OU, pU.waste, KU), lU = BA(OU, FU), JU = nA(OU, OU.baf2RxTarget), WU = wU && Math.abs(JU.settle - OU.baf2RxHeat) >= 3, aU = nU ? nU.pelletsPerMin / 60 : null;
      return (0, AO.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, AO.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, AO.jsx)(Eu, {
            kind: "Fuel",
            label: FU(`${cA}rxFuel`),
            number: String(TU),
            preview: null !== aU && aU > 0 && OU.baf2RxFuel > 0 ? qO(FU, OU.baf2RxFuel / aU) : null,
            note: OU.baf2RxFuel <= 0 ? FU(`${cA}rxFuelEmpty`) : KU > 0 ? FU(`${cA}rxFuelLeft`, {
              time: qO(FU, OU.baf2RxFuel / KU)
            }) : FU(1 === TU ? `${cA}rxFuelPellet` : `${cA}rxFuelPellets`),
            tone: "noFuel" === OU.baf2RxState ? "danger" : OU.baf2RxFuel < 2 ? "warn" : null,
            share: OU.baf2RxFuel / pU.fuel,
            onExplain: () => {
              eU(`${cA}rxWhy_fuel`)
            }
          }), (0, AO.jsx)(Eu, {
            kind: uU.kind,
            label: uU.label,
            number: uU.number,
            preview: uU.preview,
            note: uU.note,
            tone: uU.tone,
            share: uU.share,
            onExplain: () => {
              eU(uU.why)
            }
          })]
        }), (0, AO.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, AO.jsx)(Bu, {
            kind: "Fuel",
            step: qU,
            short: "noFuel" === OU.baf2RxState
          }), (0, AO.jsx)(Bu, {
            kind: uU.kind,
            step: qU,
            short: uU.short || "noWater" === OU.baf2RxState
          })]
        }), (0, AO.jsx)(EA, {
          view: jU,
          heat: OU.baf2RxHeat,
          settle: Math.min(dK, JU.settle),
          settleLine: WU ? FU(`${cA}rxHeatSettles`, {
            pct: String(Math.round(JU.settle)),
            time: qO(FU, JU.settleS)
          }) : null,
          settleBad: JU.settle > 100,
          explain: eU
        }), (0, AO.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, AO.jsx)(Bu, {
            kind: "Power",
            step: qU
          }), (0, AO.jsx)(Bu, {
            kind: "Waste",
            step: wU && OU.baf2RxFuel - OU.baf2RxPu > 0 ? qU : 0,
            short: AU.full
          })]
        }), (0, AO.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, AO.jsx)(Eu, {
            kind: "Power",
            label: FU(`${cA}rxPowerOut`),
            number: `\u26a1 ${AT(OU.baf2RxOut)}/s`,
            preview: nU ? AT(nU.out) : null,
            note: lU.note,
            share: lU.share,
            onExplain: () => {
              eU(`${cA}rxWhy_power`)
            }
          }), (0, AO.jsx)(Eu, {
            kind: "Waste",
            label: FU(`${cA}rxWaste`),
            number: `${Math.floor(OU.baf2RxWaste)}/${pU.waste}`,
            note: AU.full ? FU(`${cA}rxWasteFull`) : null !== AU.fullInS ? FU(`${cA}rxWasteFullIn`, {
              time: qO(FU, AU.fullInS)
            }) : FU(`${cA}rxWasteSpent`),
            tone: "wasteFull" === OU.baf2RxState ? "danger" : AU.full ? "warn" : null,
            share: OU.baf2RxWaste / pU.waste,
            onExplain: () => {
              eU(`${cA}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function rA(UU) {
      let {
        view: jU,
        explain: eU
      } = UU;
      const {
        t: nU
      } = (0, aF.P)(), FU = jU.plan;
      if (!FU) return null;
      const OU = FU.fuelHeat <= 0 ? null : FU.cooling > 0 ? Math.min(dK, 100 * FU.fuelHeat / FU.cooling) : dK,
        pU = nU(`${cA}rxPlanAtFull`);
      return (0, AO.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, AO.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, AO.jsx)(Eu, {
            kind: "Fuel",
            label: nU(`${cA}rxFuel`),
            number: nU(`${cA}rxPlanPerMin`, {
              amount: lT(FU.pelletsPerMin)
            }),
            note: nU(`${cA}rxPlanPellets`),
            onExplain: () => {
              eU(`${cA}rxWhy_fuel`)
            }
          }), (0, AO.jsx)(Eu, {
            kind: "Water",
            label: nU(`${cA}rxWater`),
            number: `${bu(FU.waterPerS)}/s`,
            note: jU.status.baf2RxCryoOpen && FU.waterPerS > 0 ? nU(`${cA}rxPlanOrCryo`, {
              rate: bu(MK(FU, Oj.c) * Oj.l)
            }) : pU,
            onExplain: () => {
              eU(`${cA}rxWhy_water`)
            }
          })]
        }), (0, AO.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, AO.jsx)(Bu, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, AO.jsx)(Bu, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, AO.jsx)(EA, {
          view: jU,
          heat: null,
          settle: OU,
          settleLine: null === OU ? null : nU(`${cA}rxPlanHeat`, {
            pct: String(Math.round(OU))
          }),
          settleBad: null !== OU && OU > 100,
          explain: eU
        }), (0, AO.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, AO.jsx)(Bu, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, AO.jsx)(Bu, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, AO.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, AO.jsx)(Eu, {
            kind: "Power",
            label: nU(`${cA}rxPowerOut`),
            number: `\u26a1 ${AT(FU.max)}/s`,
            note: pU,
            onExplain: () => {
              eU(`${cA}rxWhy_power`)
            }
          }), (0, AO.jsx)(Eu, {
            kind: "Waste",
            label: nU(`${cA}rxWaste`),
            number: nU(`${cA}rxPlanPerMin`, {
              amount: lT(FU.pelletsPerMin)
            }),
            note: nU(`${cA}rxWasteSpent`),
            onExplain: () => {
              eU(`${cA}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const YA = "buildAFactory2Game:";

    function IA(UU, jU) {
      return 0 !== (UU.baf2RxFlags & jU)
    }

    function GA(UU) {
      var jU, eU;
      let {
        store: FU,
        close: OU
      } = UU;
      const {
        t: pU
      } = (0, aF.P)(), KU = mu(FU), {
        explained: TU,
        hinting: wU,
        explain: qU,
        explainOnce: uU
      } = ru("baf2RxExplained"), AU = (0, nU.useCallback)(((UU, jU) => {
        qU(pU(UU, jU))
      }), [qU, pU]), lU = (0, nU.useCallback)(((UU, jU) => {
        uU(UU, pU(UU, jU))
      }), [uU, pU]), [JU, WU] = (0, nU.useState)(!1), [aU, zU] = (0, nU.useState)(!1), fU = null === KU || void 0 === KU ? void 0 : KU.status, tU = null === fU || void 0 === fU ? void 0 : fU.baf2RxAt.join(","), HU = !0 === (null === fU || void 0 === fU ? void 0 : fU.baf2RxFormed);
      (0, nU.useEffect)((() => {
        zU(!1), WU(!1)
      }), [tU, HU]), (0, nU.useEffect)((() => () => {
        FU.closed()
      }), [FU]);
      const DU = void 0 !== fU && IA(fU, VU),
        RU = fU ? HU ? PK(fU) : null !== KU && void 0 !== KU && KU.plan ? function(UU, jU) {
          if (UU <= 0) return "off";
          if (jU <= 0) return "alarm";
          const eU = 100 * UU / jU;
          return eU < 50 ? "calm" : eU < mK ? "warm" : eU <= 100 ? "hot" : "alarm"
        }(KU.plan.fuelHeat, KU.plan.cooling) : "off" : "off",
        LU = fU ? UT(fU) : null,
        SU = KU ? HU ? TA(KU.status) : function(UU) {
          var jU, eU;
          const {
            status: nU
          } = UU;
          return wA({
            left: nU.baf2RxNeed.reduce(((UU, jU) => {
              let [, eU] = jU;
              return UU + eU
            }), 0),
            bad: nU.baf2RxBad,
            rods: null !== (jU = null === (eU = UU.plan) || void 0 === eU ? void 0 : eU.rods) && void 0 !== jU ? jU : 0,
            canFill: IA(nU, GU),
            melted: IA(nU, IU),
            idle: UU.looks.reduce(((UU, jU) => UU + (jU === iK ? 1 : 0)), 0)
          })
        }(KU) : null,
        cU = wU && null !== SU && ("ok" === SU.tone || "info" === SU.tone),
        NU = fU ? function(UU) {
          const jU = 0 !== (UU.baf2RxFlags & rU),
            eU = UU.baf2RxHeat < EK;
          return 0 !== (UU.baf2RxFlags & IU) || eU && (jU || !UU.baf2RxFormed) ? null : UU.baf2RxFormed && !jU ? {
            key: `${vK}rxApartScram`,
            params: {}
          } : {
            key: `${vK}rxApartCooling`,
            params: {
              pct: String(EK)
            }
          }
        }(fU) : null,
        [XU, oU, EU] = null !== (jU = null === KU || void 0 === KU ? void 0 : KU.dims) && void 0 !== jU ? jU : [0, 0, 0],
        BU = `${XU}\xd7${oU}\xd7${EU}`;
      return (0, AO.jsx)(Tp.d, {
        close: OU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, AO.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, AO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, AO.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, AO.jsx)(su, {
                mood: RU
              }), (0, AO.jsxs)("div", {
                children: [(0, AO.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: pU(`${YA}rxTitle`)
                }), KU && (0, AO.jsxs)("p", {
                  className: AF()("Baf2RxSubtitle", HU && (null === LU || void 0 === LU ? void 0 : LU.tone)),
                  children: [HU && !DU ? (0, AO.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": pU(`${YA}rxChangeSize`),
                    onClick: () => {
                      if (!fU) return;
                      const UU = IA(fU, rU);
                      var jU;
                      (jU = {
                        scram: UU,
                        heat: fU.baf2RxHeat
                      }).scram && jU.heat < EK ? WU(!0) : AU(UU ? `${YA}rxResizeCooling` : `${YA}rxResizeHot`, {
                        pct: String(EK)
                      })
                    },
                    children: [BU, " \u270e"]
                  }) : BU, " \xb7 ", pU(HU ? null !== (eU = null === LU || void 0 === LU ? void 0 : LU.label) && void 0 !== eU ? eU : `${YA}rxState_running` : `${YA}rxSubPlanShort`)]
                })]
              })]
            }), (0, AO.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [KU && !DU && (0, AO.jsx)(ku, {
                kind: "reactor",
                busy: KU.busy.has("apart"),
                whyNot: NU ? () => {
                  AU(NU.key, NU.params)
                } : null,
                apart: () => {
                  FU.tap("apart", (() => {
                    FU.send("apart")
                  }))
                }
              }), (0, AO.jsx)(wp.l, {
                onClick: OU
              })]
            })]
          }), KU && SU && (0, AO.jsxs)("div", {
            className: "Baf2RxBody",
            children: [HU ? (0, AO.jsx)(ZA, {
              view: KU,
              explain: AU,
              preview: eA(KU.status)
            }) : (0, AO.jsx)(rA, {
              view: KU,
              explain: AU
            }), (0, AO.jsx)(Yu, {
              text: cU ? `${pA(pU,SU)} ${pU(`${YA}rxTapHint`)}` : pA(pU, SU),
              tone: SU.tone,
              explained: TU
            }), DU ? (0, AO.jsxs)(AO.Fragment, {
              children: [(0, AO.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: pU(`${YA}rxNotYours`)
              }), (0, AO.jsx)(iu, {
                status: KU.status,
                store: FU,
                readOnly: !0
              })]
            }) : HU && !aU ? (0, AO.jsxs)(AO.Fragment, {
              children: [(0, AO.jsx)(aA, {
                view: KU,
                store: FU,
                explain: AU,
                explainOnce: lU
              }), void 0 !== KU.status.baf2RxLayout && hu(KU.status) && (0, AO.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, AO.jsx)(iu, {
                  status: KU.status,
                  store: FU,
                  readOnly: !1,
                  bare: !0
                }), (0, AO.jsx)(yu, {
                  status: KU.status,
                  store: FU,
                  busy: KU.busy.has("fill")
                })]
              })]
            }) : (0, AO.jsxs)(AO.Fragment, {
              children: [(0, AO.jsx)(zA, {
                view: KU,
                store: FU,
                keepSize: HU ? () => {
                  zU(!1)
                } : void 0
              }), nT(KU.dims, KU.status.baf2RxDims) && (0, AO.jsx)(fA, {
                need: KU.status.baf2RxNeed,
                explain: AU
              }), (0, AO.jsx)(iu, {
                status: KU.status,
                store: FU,
                readOnly: !1
              })]
            }), JU && (0, AO.jsx)(Cu, {
              id: "baf2ResizeTitle",
              title: `${YA}rxResizeConfirmTitle`,
              body: `${YA}rxResizeConfirmBody`,
              yes: `${YA}rxChangeSize`,
              cancel: () => {
                WU(!1)
              },
              confirm: () => {
                WU(!1), zU(!0)
              }
            })]
          })]
        })
      })
    }
    class hA {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(UU) {
        this.view = UU;
        for (const jU of this.listeners) jU()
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

    function VA(UU) {
      let {
        requests: jU,
        store: eU,
        power: FU,
        water: OU,
        reactor: pU,
        battery: KU,
        collider: TU,
        terminal: wU,
        quests: qU,
        tutorial: uU,
        close: AU,
        leave: lU,
        askIslands: JU,
        showCore: WU,
        openSocial: aU
      } = UU;
      const {
        userContext: zU
      } = (0, aK.b)(), fU = WK.featureFlags.useSocialFeatures && zU.isLoggedIn(), [tU, HU] = (0, nU.useState)((() => eU.get()));
      (0, nU.useEffect)((() => eU.subscribe((() => {
        HU(eU.get())
      }))), [eU]);
      const DU = "islands" === (null === tU || void 0 === tU ? void 0 : tU.kind) ? tU.backToCore : void 0;
      return (0, AO.jsxs)(Pp, {
        requests: jU,
        children: ["core" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(xq, {
          view: tU.core,
          close: AU,
          askIslands: JU
        }), "dropMap" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(Uu, {
          message: tU.dropMap,
          quests: qU,
          close: AU,
          leave: lU
        }), "islands" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(zu, {
          message: tU.islands,
          arrivedAtMs: tU.arrivedAtMs,
          close: DU ? () => {
            WU(DU)
          } : AU,
          leave: lU,
          openSocial: fU ? aU : null
        }), "quests" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(Jq, {
          store: qU,
          tutorial: uU,
          close: AU
        }), "transfer" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(Gw, {
          message: tU.transfer,
          arrivedAtMs: tU.arrivedAtMs,
          close: AU,
          leave: lU
        }), "power" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(fp, {
          store: FU,
          close: AU
        }), "water" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(vp, {
          store: OU,
          close: AU
        }), "reactor" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(GA, {
          store: pU,
          close: AU
        }), "battery" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(HA, {
          store: KU,
          close: AU
        }), "collider" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(vT, {
          store: TU,
          close: AU
        }), "terminal" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, AO.jsx)(ou, {
          store: wU,
          close: AU,
          send: UU => {
            jU.send(pj, UU)
          }
        })]
      })
    }
    var yA = eU(66576);

    function iA(UU, jU) {
      return UU.distSq - jU.distSq
    }
    class gA {
      constructor() {
        this.list = [], this.pool = []
      }
      add(UU, jU, eU, nU) {
        let FU = this.pool[this.list.length];
        FU || (FU = {
          x: 0,
          y: 0,
          distSq: 0,
          element: jU,
          liftRem: eU,
          dot: nU
        }, this.pool.push(FU)), FU.x = UU.x, FU.y = UU.y, FU.distSq = UU.distSq, FU.element = jU, FU.liftRem = eU, FU.dot = nU, this.list.push(FU)
      }
    }
    class QA {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = UU, this.sizes = new WeakMap, this.observer = new ResizeObserver((UU => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const jU of UU) {
            const UU = jU.borderBoxSize[0];
            "dot" !== jU.target.dataset.crowded && 0 !== UU.inlineSize && 0 !== UU.blockSize && this.sizes.set(jU.target, {
              width: UU.inlineSize,
              height: UU.blockSize
            })
          }
        })), this.remPx = 16, this.Wu = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.nD = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.nD)
      }
      observe(UU) {
        this.observer.observe(UU)
      }
      unobserve(UU) {
        this.observer.unobserve(UU)
      }
      run(UU) {
        const jU = UU.list;
        jU.sort(iA);
        const eU = this.pxPerVw,
          nU = this.pxPerVh;
        this.Wu.length = 0, this.hud && this.Wu.push(...this.hud.boxes(performance.now()));
        for (const OU of jU) {
          var FU;
          const UU = this.sizes.get(OU.element);
          let jU = "no";
          if (UU && UU.width > 0) {
            const FU = OU.x * eU,
              pU = OU.y * nU - OU.liftRem * this.remPx;
            this.fit(FU, pU, UU.width, UU.height) || (jU = OU.dot && this.fit(FU, pU, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (FU = OU.element.dataset.crowded) && void 0 !== FU ? FU : "no") !== jU && ("no" === jU ? delete OU.element.dataset.crowded : OU.element.dataset.crowded = jU), "hidden" !== jU && (0, yA.d)(OU.element, OU.x, OU.y)
        }
        jU.length = 0
      }
      fit(UU, jU, eU, nU) {
        const FU = UU - eU / 2,
          OU = UU + eU / 2,
          pU = jU - nU,
          KU = this.Wu;
        for (let TU = 0; TU < KU.length; TU += 4)
          if (FU < KU[TU + 1] - 2 && OU > KU[TU] + 2 && pU < KU[TU + 3] - 2 && jU > KU[TU + 2] + 2) return !1;
        return KU.push(FU, OU, pU, jU), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.nD)
      }
    }
    const CA = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class mA {
      constructor() {
        this.cards = CA.map((UU => document.getElementsByClassName(UU))), this.watched = CA.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(UU) {
        UU - this.refreshedAt > 1e3 && (this.refreshedAt = UU, this.stale = !0);
        for (let eU = 0; eU < this.cards.length; eU++) {
          var jU;
          const UU = null !== (jU = this.cards[eU][0]) && void 0 !== jU ? jU : null;
          UU !== this.watched[eU] && this.watch(eU, UU)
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
        for (const jU of this.watched) {
          if (!jU || jU.closest(".NoRoom")) continue;
          const eU = jU.getBoundingClientRect();
          let nU = eU.top,
            FU = eU.bottom;
          if (jU === this.watched[0] && this.hud) {
            const UU = this.hud.getBoundingClientRect();
            nU = Math.max(nU, UU.top), FU = Math.min(FU, UU.bottom)
          }
          eU.width > 0 && FU > nU && UU.push(eU.left, eU.right, nU, FU)
        }
      }
      watch(UU, jU) {
        const eU = this.watched[UU];
        var nU, FU;
        (eU && this.sizes.unobserve(eU), this.watched[UU] = jU, this.stale = !0, jU && this.sizes.observe(jU), 0 === UU) && (null === (nU = this.hud) || void 0 === nU || nU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (FU = null === jU || void 0 === jU ? void 0 : jU.closest(".Baf2QuestHud")) && void 0 !== FU ? FU : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var kA = eU(66585);
    class sA {
      constructor(UU) {
        this.onElement = UU, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(UU) {
        const jU = [];
        for (let eU = 0; eU + 4 < UU.length; eU += 5) {
          const nU = [UU[eU], UU[eU + 1], UU[eU + 2]];
          jU.push({
            key: nU.join(","),
            pos: nU,
            status: bn[UU[eU + 3]],
            kind: zj[UU[eU + 4]]
          })
        }
        this.markers = jU, this.keys = new Set(jU.map((UU => {
          let {
            key: jU
          } = UU;
          return jU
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
        let jU = this.refs.get(UU);
        return jU || (jU = jU => {
          const eU = this.elements.get(UU);
          var nU, FU;
          eU && (null === (nU = this.onElement) || void 0 === nU || nU.call(this, eU, !1));
          jU ? (this.elements.set(UU, jU), null === (FU = this.onElement) || void 0 === FU || FU.call(this, jU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
        }, this.refs.set(UU, jU)), jU
      }
      onAfterRender(UU, jU, eU) {
        for (const nU of this.markers) {
          const FU = this.elements.get(nU.key);
          if (!FU) continue;
          const OU = (0, kA.e)(FU, UU, jU, nU.pos, 1.05, 24);
          OU && eU.add(OU, FU, .45, !0)
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }
    const bA = {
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
    const MA = (0, nU.memo)((function(UU) {
        let {
          status: jU,
          kind: eU,
          bindRef: nU
        } = UU;
        const {
          t: FU
        } = (0, aF.P)(), OU = function(UU, jU) {
          var eU;
          if ("noFuel" === UU) {
            var nU, FU;
            const UU = null === (nU = Lj[jU]) || void 0 === nU || null === (FU = nU.fuels) || void 0 === FU ? void 0 : FU.find((UU => sj.includes(UU)));
            return null !== UU && void 0 !== UU ? UU : bA.noFuel
          }
          return void 0 !== (null === (eU = Lj[jU]) || void 0 === eU ? void 0 : eU.cryoMade) ? "noOutlet" === UU ? "Fluid Pipe" : "noInput" === UU ? "Biomass" : bA[UU] : bA[UU]
        }(jU, eU);
        return (0, AO.jsxs)("div", {
          className: AF()("Baf2StallMarker", jU),
          ref: nU,
          hidden: !0,
          children: [OU && (0, AO.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, AO.jsx)(fF.c, {
              itemName: OU,
              amount: 0
            })
          }), (0, AO.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === jU ? "?" : "!"
          }), (0, AO.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: FU(`buildAFactory2Game:stallTag_${jU}`)
          })]
        })
      })),
      xA = (0, nU.memo)((function(UU) {
        let {
          controller: jU
        } = UU;
        const [eU, FU] = (0, nU.useState)((() => jU.get()));
        return (0, nU.useEffect)((() => (FU(jU.get()), jU.subscribe((() => {
          FU(jU.get())
        })))), [jU]), (0, AO.jsx)("div", {
          className: "Baf2StallMarkers",
          children: eU.map((UU => (0, AO.jsx)(MA, {
            status: UU.status,
            kind: UU.kind,
            bindRef: jU.bind(UU.key)
          }, UU.key)))
        })
      })),
      vA = Oe.j + 150;
    class PA {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(UU, jU) {
        const eU = jU - UU;
        null === this.offset || eU < this.offset ? this.offset = eU : this.offset = Math.min(eU, this.offset + .02 * (jU - this.sampledAt)), this.sampledAt = jU
      }
      toLocal(UU) {
        var jU;
        return UU + (null !== (jU = this.offset) && void 0 !== jU ? jU : 0) + vA
      }
    }
    var dA = eU(66592);
    const Ul = 15 * Math.PI / 180,
      jl = Math.SQRT2,
      el = [4, 2];

    function nl(UU, jU) {
      const eU = [1 / 0, 1 / 0, 1 / 0],
        nU = [-1 / 0, -1 / 0, -1 / 0];
      for (const TU of UU)
        for (let UU = 0; UU < 3; UU++) eU[UU] = Math.min(eU[UU], TU[UU]), nU[UU] = Math.max(nU[UU], TU[UU]);
      const FU = (eU[0] + nU[0]) / 2,
        OU = (eU[1] + nU[1]) / 2,
        pU = (eU[2] + nU[2]) / 2;
      let KU = 0;
      for (const TU of UU) KU = Math.max(KU, Math.hypot(TU[0] - FU, TU[1] - OU, TU[2] - pU));
      return {
        x: FU,
        y: OU,
        z: pU,
        r: KU + jU
      }
    }

    function Fl(UU, jU, eU) {
      const nU = jU.x - UU.x,
        FU = jU.y - UU.y,
        OU = jU.z - UU.z,
        pU = Math.sqrt(nU * nU + FU * FU + OU * OU);
      if (pU <= jU.r + 8) return 1;
      const KU = jU.r / pU,
        TU = Math.sqrt(1 - KU * KU),
        wU = TU < -UU.cosHalf,
        qU = (nU * UU.dx + FU * UU.dy + OU * UU.dz) / pU;
      if (!wU && qU < UU.cosHalf * TU - UU.sinHalf * KU) return 0;
      const uU = eU * jl * UU.frameMs * UU.pxPerBlock / (pU - jU.r);
      for (let AU = 0; AU < el.length; AU++)
        if (uU * el[AU] <= 1) return el[AU];
      return 1
    }

    function Ol(UU, jU) {
      return {
        name: UU,
        at: jU,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const pl = [0, 0, 0];

    function Kl(UU, jU, eU) {
      let [, nU, FU, OU, pU, KU] = jU;
      const TU = Oe.g * (null !== pU && void 0 !== pU ? pU : 1),
        wU = [];
      for (let lU = 0; lU < nU.length; lU += 3) wU.push([nU[lU] + .5, nU[lU + 1] + .65, nU[lU + 2] + .5]);
      const qU = [];
      for (let lU = 0; lU < wU.length - 1; lU++) {
        const [UU, jU] = [wU[lU], wU[lU + 1]];
        qU.push([(UU[0] + jU[0]) / 2, (UU[1] + jU[1]) / 2, (UU[2] + jU[2]) / 2])
      }
      const uU = wU.slice(1, -1),
        AU = new Uint8Array(uU.length);
      for (const lU of null !== KU && void 0 !== KU ? KU : []) AU[lU >> 1] |= 1 & lU ? 2 : 1;
      return {
        island: UU,
        length: uU.length,
        loop: OU,
        cellsPerMs: TU,
        edges: qU,
        QA: uU,
        bounds: nl([...qU, ...uU], .3),
        changed: !0,
        culled: !1,
        hide: AU,
        items: FU.map((UU => {
          let [jU, nU] = UU;
          return Ol(jU, (0, Oe.D)(jU, nU, eU, TU).at)
        }))
      }
    }

    function Tl(UU, jU) {
      const {
        items: eU
      } = UU;
      if (0 === eU.length) return;
      const nU = UU.length / UU.cellsPerMs,
        FU = Math.floor((jU - eU[0].at) / nU) - 1;
      if (FU > 0)
        for (const OU of eU) OU.at += FU * nU
    }

    function wl(UU, jU) {
      const eU = Math.min(Math.floor(jU), UU.length - 1),
        nU = UU.hide[eU];
      return 0 !== nU && 0 !== (nU & (jU - eU < .5 ? 1 : 2))
    }

    function ql(UU, jU) {
      const eU = Math.min(Math.floor(jU), UU.length - 1),
        nU = jU - eU,
        FU = nU < .5,
        OU = FU ? UU.edges[eU] : UU.QA[eU],
        pU = FU ? UU.QA[eU] : UU.edges[eU + 1],
        KU = FU ? 2 * nU : 2 * nU - 1;
      pl[0] = OU[0] + (pU[0] - OU[0]) * KU, pl[1] = OU[1] + (pU[1] - OU[1]) * KU, pl[2] = OU[2] + (pU[2] - OU[2]) * KU
    }
    const ul = Math.PI / 4;
    class Al {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new PA, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.nD = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(UU) {
        const jU = performance.now();
        this.clock.sample(UU.baf2BeltLinesAt, jU), this.queue(UU.baf2BeltLinesAt, UU, 0, null, null, 0), this.applyDue(jU)
      }
      onMoves(UU) {
        const jU = performance.now(),
          eU = UU.baf2BeltMovesAt;
        this.clock.sample(eU, jU);
        for (const [nU, FU, OU, pU] of UU.baf2BeltMoveList) null === FU ? this.queue(eU - OU, null, nU, null, null, null !== pU && void 0 !== pU ? pU : 0) : this.queue(eU - OU, null, nU, FU, null !== pU && void 0 !== pU ? pU : null, 0);
        this.applyDue(jU)
      }
      start(UU) {
        this.pool = new dA.b(UU, {
          scale: .3,
          yaw: ul
        }, 64), this.nD(), window.addEventListener("resize", this.nD)
      }
      onAfterRender(UU) {
        const {
          pool: jU
        } = this;
        if (!jU) return;
        const eU = performance.now(),
          nU = eU - this.lastRenderAt;
        this.lastRenderAt = eU, nU < 100 && (this.frameMs += .1 * (nU - this.frameMs));
        const FU = eU + this.frameMs;
        this.applyDue(FU);
        const OU = UU.cameraPosition,
          pU = jU.follow(OU);
        this.setView(UU, OU);
        const KU = this.frame++;
        for (let TU = 0; TU < this.shown.length; TU++) {
          const UU = this.shown[TU],
            eU = Fl(this.view, UU.bounds, UU.cellsPerMs),
            nU = UU.culled && 0 !== eU;
          if (UU.culled = 0 === eU, !pU && !UU.changed && !nU && (0 === eU || (KU + TU) % eU !== 0)) continue;
          UU.changed = !1, UU.loop && (Tl(UU, FU), (0, Oe.x)(UU.items, UU.length, FU, UU.cellsPerMs));
          let OU = UU.length;
          for (let KU = 0; KU < UU.items.length; KU++) {
            const eU = UU.items[KU],
              nU = (0, Oe.E)(eU.at, OU, FU, UU.cellsPerMs);
            if (OU = nU - Oe.p, wl(UU, nU)) {
              null === eU.kind || eU.hidden || (eU.kind.hide(eU.slot), eU.hidden = !0);
              continue
            }
            let TU = eU.kind;
            if (null === TU) {
              if (TU = jU.kindOf(eU.name), null === TU) continue;
              eU.kind = TU, eU.slot = TU.take(), eU.hidden = !0, eU.drawn = NaN
            } else if (nU === eU.drawn && !eU.hidden && !pU) continue;
            ql(UU, nU), TU.write(eU.slot, pl[0], pl[1], pl[2]), eU.hidden = !1, eU.drawn = nU
          }
        }
        jU.commit()
      }
      dispose() {
        var UU;
        window.removeEventListener("resize", this.nD), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (UU = this.pool) || void 0 === UU || UU.dispose(), this.pool = null
      }
      setView(UU, jU) {
        const {
          cameraDir: eU,
          lastDir: nU
        } = this, FU = UU.cameraDirection;
        for (let qU = 0; qU < 3; qU++) nU[qU] = eU[qU], eU[qU] = FU[qU];
        const OU = eU[0] * nU[0] + eU[1] * nU[1] + eU[2] * nU[2],
          pU = Number.isNaN(OU) ? 0 : Math.acos(Math.min(1, Math.max(-1, OU))),
          {
            width: KU,
            height: TU
          } = this,
          wU = UU.tanHalfFovX;
        ! function(UU, jU, eU, nU, FU, OU, pU) {
          let KU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          UU.x = jU[0], UU.y = jU[1], UU.z = jU[2], UU.dx = eU[0], UU.dy = eU[1], UU.dz = eU[2];
          const TU = Math.min(Math.PI, Math.atan(Math.sqrt(nU * nU + FU * FU)) + Ul + KU);
          UU.cosHalf = Math.cos(TU), UU.sinHalf = Math.sin(TU), UU.pxPerBlock = OU / (2 * FU), UU.frameMs = pU
        }(this.view, jU, eU, wU, wU * TU / KU, TU * window.devicePixelRatio, this.frameMs, pU)
      }
      queue(UU, jU, eU, nU, FU, OU) {
        const pU = Math.max(this.clock.toLocal(UU), this.lastPendingAt);
        this.lastPendingAt = pU, this.pending.push({
          at: pU,
          lines: jU,
          line: eU,
          name: nU,
          pos: FU,
          idx: OU
        })
      }
      applyDue(UU) {
        const {
          pending: jU
        } = this;
        for (; this.pendingHead < jU.length && jU[this.pendingHead].at <= UU;) {
          const UU = jU[this.pendingHead++];
          if (UU.lines) this.applyLines(UU.lines, UU.at), UU.lines = null;
          else {
            const jU = this.lines.get(UU.line);
            jU && this.applyMove(jU, UU, UU.at)
          }
        }
        this.pendingHead === jU.length ? (jU.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > jU.length && (jU.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(UU, jU) {
        this.clearIsland(UU.baf2BeltIsland);
        for (const eU of UU.baf2BeltLineList) this.lines.set(eU[0], Kl(UU.baf2BeltIsland, eU, jU));
        this.shown = [...this.lines.values()]
      }
      applyMove(UU, jU, eU) {
        let {
          name: nU,
          pos: FU,
          idx: OU
        } = jU;
        UU.changed = !0, UU.loop && (Tl(UU, eU), (0, Oe.x)(UU.items, UU.length, eU, UU.cellsPerMs)), null !== nU && null !== FU ? (0, Oe.z)(UU.items, UU.length, Ol(nU, eU), FU, eU, UU.cellsPerMs) : null !== nU ? UU.items.push(Ol(nU, eU)) : UU.items.length > OU && this.release((0, Oe.H)(UU.items, UU.length, eU, UU.cellsPerMs, OU))
      }
      clearIsland(UU) {
        for (const [jU, eU] of this.lines)
          if (eU.island === UU) {
            for (const UU of eU.items) this.release(UU);
            this.lines.delete(jU)
          }
      }
      release(UU) {
        null !== UU.kind && (UU.kind.release(UU.slot), UU.kind = null, UU.slot = -1, UU.hidden = !0, UU.drawn = NaN)
      }
    }
    var ll = eU(42433),
      Jl = eU(66601);

    function Wl(UU) {
      let {
        depth: jU,
        store: eU,
        t: FU
      } = UU;
      const OU = function(UU) {
        const [jU, eU] = (0, nU.useState)(UU.lastPlayerY());
        return (0, hw.f)(NF, eU), (0, nU.useEffect)((() => {
          eU(UU.lastPlayerY())
        }), [UU]), jU
      }(eU);
      if (null === OU) return null;
      const [pU, KU] = jU, TU = OU > pU ? pU : null !== KU && OU < KU ? KU : null, wU = {
        y: wO(OU),
        target: null === TU ? "" : wO(TU)
      };
      return (0, AO.jsx)("span", {
        className: AF()("Baf2QuestDepth", {
          Reached: null === TU
        }),
        children: FU(`${gw}${null===TU?"questDepthReached":"questDepth"}`, wU)
      })
    }

    function al(UU) {
      let {
        also: jU,
        view: eU,
        t: nU
      } = UU;
      return (0, AO.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, AO.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, AO.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, AO.jsx)("strong", {
            children: nU(`${gw}questAlsoDownHere`)
          }), (0, AO.jsx)("span", {
            className: "Baf2QuestChips",
            children: jU.map((UU => {
              let [jU, FU, OU, pU] = UU;
              return (0, AO.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": nU(`${gw}questAlsoItem`, {
                  item: Cw(nU, eU.itemNames[jU], jU),
                  have: String(FU),
                  need: String(OU)
                }),
                children: [(0, AO.jsx)(sw, {
                  item: jU
                }), (0, AO.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${FU}/${OU}`
                }), null !== pU && (0, AO.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: nU(`${gw}questAlsoDepth`, {
                    y: wO(pU)
                  })
                })]
              }, jU)
            }))
          })]
        })]
      })
    }

    function zl(UU) {
      const jU = UU.firstElementChild,
        eU = jU ? jU.scrollHeight - jU.clientHeight : 0;
      return UU.getBoundingClientRect().height + Math.max(0, eU)
    }

    function fl(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (jU.every((jU => jU.bottom <= UU))) return UU;
      let nU = 0;
      for (const {
          bottom: FU
        }
        of jU) {
        if (FU > UU + eU || FU <= nU) continue;
        jU.some((UU => UU.top < FU - .5 && UU.bottom > FU + .5)) || (nU = FU)
      }
      return nU > 0 ? nU : UU
    }

    function tl(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
      const eU = UU.getBoundingClientRect().top,
        nU = [],
        FU = document.createTreeWalker(jU, NodeFilter.SHOW_TEXT),
        OU = document.createRange(),
        pU = UU => {
          UU.height > 0 && nU.push({
            top: UU.top - eU,
            bottom: UU.bottom - eU
          })
        };
      for (let wU = FU.nextNode(); wU; wU = FU.nextNode()) {
        var KU, TU;
        if (null !== (KU = wU.textContent) && void 0 !== KU && KU.trim() && (null === (TU = wU.parentElement) || void 0 === TU || !TU.closest(".Baf2QuestStepMark"))) {
          OU.selectNodeContents(wU);
          for (const UU of OU.getClientRects()) pU(UU)
        }
      }
      for (const wU of jU.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) pU(wU.getBoundingClientRect());
      return nU
    }
    var Hl = eU(6554);

    function Dl(UU) {
      let {
        expanded: jU,
        inventoryOpen: eU,
        children: FU
      } = UU;
      const OU = (0, nU.useRef)(null);
      return (0, nU.useEffect)((() => {
        const UU = OU.current,
          nU = null === UU || void 0 === UU ? void 0 : UU.closest(".RightElements"),
          FU = null === UU || void 0 === UU ? void 0 : UU.firstElementChild;
        if (!UU || !nU || !FU) return;
        return (0, Jl.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [nU, FU], (() => {
          const OU = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === OU.length) return;
          const pU = Math.max(...OU.map((UU => UU.getBoundingClientRect().bottom))),
            KU = nU.getBoundingClientRect(),
            TU = eU ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (TU) {
            const jU = parseFloat(getComputedStyle(FU).marginLeft) + parseFloat(getComputedStyle(FU).marginRight),
              eU = KU.right - TU.getBoundingClientRect().right - 8 - jU;
            UU.style.setProperty("--baf2-quest-room", `${eU}px`), UU.classList.toggle("NoRoom", eU < 150)
          } else UU.style.removeProperty("--baf2-quest-room"), UU.classList.remove("NoRoom");
          const wU = pU - KU.top + 8,
            qU = function(UU, jU, eU) {
              const nU = jU.getBoundingClientRect(),
                FU = UU.getBoundingClientRect(),
                OU = (0, Hl.j)(FU.left, FU.right, nU.top + eU);
              if (null !== OU && OU < nU.bottom) return OU - nU.top;
              return nU.height - (parseFloat(getComputedStyle(jU).paddingBottom) || 0)
            }(UU, nU, wU) - 8,
            uU = window.innerHeight / 2 - KU.top;
          UU.classList.remove("Tight");
          const AU = zl(FU),
            {
              top: lU,
              maxHeight: JU
            } = function(UU, jU, eU, nU, FU) {
              const OU = Math.min(eU, Math.max(0, jU - UU)),
                pU = FU ? UU : Math.max(UU, Math.min(nU - OU / 2, jU - OU));
              return {
                top: pU,
                maxHeight: Math.max(0, jU - pU)
              }
            }(wU, qU, AU, uU, (0, uO.b)());
          let WU = JU;
          if (!jU && AU > JU) {
            WU = AU <= JU + 8 ? AU : fl(JU, tl(FU), 8);
            const jU = FU.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (jU && tl(FU, jU).some((UU => UU.bottom > WU))) {
              UU.classList.add("Tight");
              const jU = zl(FU);
              WU = jU <= JU + 8 ? jU : fl(JU, tl(FU), 8)
            }
          }
          UU.style.top = `${lU}px`, UU.style.maxHeight = `${WU}px`
        }))
      }), [eU, jU]), (0, AO.jsx)("div", {
        ref: OU,
        className: AF()("Baf2QuestHud", {
          Expanded: jU
        }),
        children: FU
      })
    }

    function Rl(UU) {
      let {
        amount: jU,
        t: eU
      } = UU;
      return (0, AO.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, AO.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, AO.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: eU(`${gw}questStepsDone`, {
            amount: String(jU)
          })
        })]
      })
    }

    function Ll(UU) {
      let {
        pulse: jU
      } = UU;
      return 0 === jU ? null : (0, AO.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, jU)
    }

    function Sl(UU) {
      var jU;
      let {
        store: eU
      } = UU;
      const FU = (0, hw.i)(cF, eU.get()),
        [OU, pU] = (0, nU.useState)(!1),
        {
          t: KU
        } = (0, aF.P)(),
        TU = (0, uO.f)(),
        wU = (0, wF.i)(),
        qU = "inventory" === (0, qF.n)(wU),
        uU = wU.length > 0 && !qU;
      if (! function(UU) {
          return null !== UU.name || null !== UU.side
        }(FU) || uU || "off" === FU.tutorial) return null;
      const AU = rF(FU.rows),
        lU = AU.filter((UU => UU.done)).length,
        JU = function(UU, jU) {
          const eU = GF(UU);
          let nU = 0;
          return UU.filter(((UU, FU) => !!UU.justFinished || !(UU.done || FU < eU || nU > jU) && (nU++, !0)))
        }(FU.rows, TU ? 0 : 2),
        WU = TU ? JU : function(UU, jU) {
          const eU = jU.filter((UU => !UU.justFinished));
          if (eU.length < 2) return [...jU];
          const nU = UU.indexOf(eU[0]),
            FU = UU.indexOf(eU[eU.length - 1]),
            OU = new Set(rF(UU));
          return UU.filter(((UU, eU) => jU.includes(UU) || UU.done && OU.has(UU) && eU > nU && eU < FU))
        }(FU.rows, JU),
        aU = OU ? FU.rows : WU,
        zU = OU || TU ? [] : function(UU, jU) {
          const eU = new Array(jU.length + 1).fill(0),
            nU = new Set(rF(UU));
          let FU = 0;
          for (const OU of UU) FU < jU.length && OU === jU[FU] ? FU++ : OU.done && nU.has(OU) && eU[FU]++;
          return eU
        }(FU.rows, WU),
        fU = OU || WU.length < FU.rows.length || null !== FU.reward,
        tU = ZF(FU),
        HU = tU ? KU(`${gw}questLineComplete`) : FU.tier ? xw(KU, FU.tier) : KU(`${gw}currentQuest`),
        DU = function(UU) {
          var jU, eU;
          if (ZF(UU)) return null;
          const nU = null === (jU = UU.chapters) || void 0 === jU ? void 0 : jU.find((jU => {
            let [eU] = jU;
            return eU === UU.tier
          }));
          if (!nU) return null;
          const FU = nU[1].filter((UU => !UU[4]));
          if (0 === FU.length) return null;
          const OU = null === (eU = UU.name) || void 0 === eU ? void 0 : eU[0],
            pU = UU => FU.findIndex((jU => jU[0] === OU && (!UU || !jU[3]))),
            KU = pU(!0),
            TU = KU >= 0 ? KU : pU(!1);
          if (TU >= 0) return [TU + 1, FU.length];
          const wU = FU.filter((UU => UU[3])).length;
          return [Math.min(wU + 1, FU.length), FU.length]
        }(FU);
      return (0, AO.jsx)(ll.g, {
        placement: "topRight",
        children: (0, AO.jsx)(Dl, {
          expanded: OU,
          inventoryOpen: qU,
          children: (0, AO.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Qw,
            children: [null !== FU.name && (0, AO.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, AO.jsx)(Ll, {
                pulse: FU.pulse
              }), (0, AO.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, AO.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [HU, DU && (0, AO.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": KU(`${gw}questPlaceLabel`, {
                      n: String(DU[0]),
                      total: String(DU[1])
                    }),
                    children: KU(`${gw}questPlace`, {
                      n: String(DU[0]),
                      total: String(DU[1])
                    })
                  }), FU.tier && FU.core && !tU && (0, AO.jsx)(vw, {
                    core: FU.core,
                    t: KU
                  })]
                })
              }), (0, AO.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: KU(`${gw}${FU.name[0]}`, mw(FU.name[1]))
              }), (AU.length > 1 || fU) && (0, AO.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [AU.length > 1 && (0, AO.jsx)(Pw, {
                  rows: AU,
                  t: KU
                }), fU && (0, AO.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": OU,
                  onClick: () => {
                    pU(!OU)
                  },
                  children: [(0, AO.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: KU(`${gw}questStepsToggle`, {
                      done: String(lU),
                      total: String(AU.length)
                    })
                  }), (0, AO.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: OU ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, AO.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [aU.map(((UU, jU) => {
                  var OU;
                  const pU = UU.current && FU.depth;
                  return (0, AO.jsxs)(nU.Fragment, {
                    children: [(null !== (OU = zU[jU]) && void 0 !== OU ? OU : 0) > 0 && (0, AO.jsx)(Rl, {
                      amount: zU[jU],
                      t: KU
                    }), (0, AO.jsx)(dw, {
                      row: UU,
                      view: FU,
                      t: KU,
                      extra: pU && (0, AO.jsx)(Wl, {
                        depth: pU,
                        store: eU,
                        t: KU
                      })
                    })]
                  }, UU.id)
                })), (null !== (jU = zU[aU.length]) && void 0 !== jU ? jU : 0) > 0 && (0, AO.jsx)(Rl, {
                  amount: zU[aU.length],
                  t: KU
                }), FU.also.length > 0 && (0, AO.jsx)(al, {
                  also: FU.also,
                  view: FU,
                  t: KU
                })]
              }), OU && FU.reward && (0, AO.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [KU(`${gw}questReward`), (0, AO.jsx)(sw, {
                  item: FU.reward
                }), Cw(KU, FU.itemNames[FU.reward], FU.reward)]
              })]
            }), FU.side && (0, AO.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [EF(FU, Date.now()) && (0, AO.jsx)(Ll, {
                pulse: FU.sideCameUpAt
              }), (0, AO.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: KU(`${gw}questSide`)
              }), (0, AO.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: KU(`${gw}${FU.side.name[0]}`, mw(FU.side.name[1]))
              }), (0, AO.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, AO.jsx)(dw, {
                  row: FU.side.row,
                  view: FU,
                  t: KU
                })
              })]
            })]
          })
        })
      })
    }
    const cl = "baf2ToastView";
    class Nl {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = UU, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: UU,
          holdMs: jU
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const UU = this.dropCovered();
          UU && this.show(UU.message, UU.holdMs)
        }), 250));
        const eU = this.dropCovered();
        null !== eU && (eU.holdMs > 0 || "baf2ToastCelebrate" === eU.message.baf2ToastStyle) && "baf2ToastCelebrate" !== UU.baf2ToastStyle && this.show(eU.message, eU.holdMs);
        const nU = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== UU.baf2ToastStyle && nU > 0) return this.pending = {
          message: UU,
          holdMs: jU
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const UU = this.pending;
          this.pending = null, UU && this.present(UU.message, UU.holdMs)
        }), nU));
        this.present(UU, jU)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(UU, jU) {
        this.clearTimers(), this.pending = null;
        const eU = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: UU.baf2ToastText,
          style: UU.baf2ToastStyle,
          swapped: eU,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === UU.baf2ToastStyle ? 1500 : jU), this.Au();
        const nU = Math.min(8e3, Math.max(1e3, UU.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), nU)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Au(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Au()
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
      Au() {
        RF.m.Au(cl, this.view, !0)
      }
    }
    var Xl = eU(91);
    const ol = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function El(UU) {
      let {
        store: jU
      } = UU;
      const eU = (0, hw.i)(cl, jU.get()),
        nU = null !== (0, wF.p)(),
        FU = eU && (0, AO.jsxs)("div", {
          className: AF()("Baf2Toast", ol[eU.style], {
            Swapped: eU.swapped,
            Leaving: eU.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === eU.style && (0, AO.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, AO.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, AO.jsx)(tF.c, {
              text: eU.text
            })
          })]
        }, eU.id);
      return nU ? (0, Xl.createPortal)((0, AO.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: FU
      }), document.body) : (0, AO.jsx)(ll.g, {
        children: FU
      })
    }
    const Bl = "baf2AreaView";
    class Zl {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(UU, jU) {
        jU && function(UU) {
          return "home" === UU.baf2AreaPlace && void 0 !== UU.baf2AreaNameText
        }(UU) ? this.held = UU : this.show(UU)
      }
      release() {
        const UU = this.held;
        null !== UU && this.show(UU)
      }
      show(UU) {
        this.clearTimer(), this.held = null;
        const jU = void 0 === UU.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: UU,
          ms: jU
        }, this.Au(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Au()
        }), jU)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Au() {
        RF.m.Au(Bl, this.view, !0)
      }
    }

    function rl(UU) {
      var jU;
      let {
        store: eU
      } = UU;
      const {
        t: nU
      } = (0, aF.P)(), FU = (0, hw.i)(Bl, eU.get());
      if (!FU) return null;
      const {
        area: OU
      } = FU, pU = OU.baf2AreaResetMinutes;
      return (0, AO.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": OU.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${FU.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, AO.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), OU.baf2AreaHeading && (0, AO.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: nU(OU.baf2AreaHeading)
        }), (0, AO.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (jU = OU.baf2AreaNameText) && void 0 !== jU ? jU : nU(OU.baf2AreaName)
        }), OU.baf2AreaNote && (0, AO.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: nU(OU.baf2AreaNote)
        }), void 0 !== pU && (0, AO.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: nU("buildAFactory2Game:areaWildsReset", {
            time: qO(nU, 60 * pU)
          })
        })]
      }, FU.id)
    }
    const Yl = "baf2GearGauge";
    class Il {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      OA(UU) {
        var jU;
        if (this.clearLinger(), null === UU.gearPowerKind) return void this.set(null);
        const eU = "jetpack" === UU.gearPowerKind && (nU = UU.gearChargeState, FU = UU.gearCharge, "flying" === nU || "charging" === nU || "outOfCharge" === nU || "ceiling" === nU || "offPlot" === nU || "noPower" === nU && FU <= 0);
        var nU, FU;
        const OU = !0 === (null === (jU = this.view) || void 0 === jU ? void 0 : jU.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          pU = eU || "jetpack" === UU.gearPowerKind && OU;
        this.set({
          gauge: UU,
          jetShown: pU
        }), pU && !eU && (this.lingerTimer = setTimeout((() => {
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
        this.view = UU, RF.m.Au(Yl, UU, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Gl = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function hl(UU) {
      let {
        store: jU
      } = UU;
      const eU = (0, hw.i)(Yl, jU.get());
      return eU ? "jetpack" === eU.gauge.gearPowerKind ? (0, AO.jsx)(Vl, {
        view: eU
      }) : (0, AO.jsx)(yl, {
        gauge: eU.gauge
      }) : null
    }

    function Vl(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)(), {
        gauge: nU
      } = jU, FU = nU.gearChargeMax > 0 ? Math.max(0, Math.min(1, nU.gearCharge / nU.gearChargeMax)) : 0, OU = Gl[nU.gearChargeState], pU = OU ? eU(OU) : null;
      return (0, AO.jsxs)("div", {
        className: AF()("Baf2JetArc", {
          Shown: jU.jetShown,
          Low: FU < .2,
          Warm: FU >= .2 && FU < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - FU)
        },
        "aria-hidden": !jU.jetShown,
        children: [(0, AO.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, AO.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: il,
            pathLength: 100
          }), (0, AO.jsx)("path", {
            className: "Baf2JetArcFill",
            d: il,
            pathLength: 100
          })]
        }), (0, AO.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * FU), "%"]
        }), pU && (0, AO.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: pU
        })]
      })
    }

    function yl(UU) {
      let {
        gauge: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)(), nU = function(UU, jU) {
        switch (jU.gearPowerKind) {
          case "skyPack":
            return UU("buildAFactory2Game:gearSkyPack", {
              charge: jU.gearCharge,
              max: jU.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return UU("buildAFactory2Game:gearIslandDraw", {
              power: Fj(jU.gearIslandPower),
              cost: Fj(jU.gearCostPerUse)
            });
          case "barrier":
            return UU("buildAFactory2Game:gearBarrier", {
              shield: Math.round(jU.gearCharge),
              max: jU.gearChargeMax,
              power: Fj(jU.gearIslandPower)
            });
          default:
            return null
        }
      }(eU, jU);
      return null === nU ? null : (0, AO.jsx)(ll.g, {
        children: (0, AO.jsx)("div", {
          className: AF()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === jU.gearChargeState || "outOfCharge" === jU.gearChargeState
          }),
          role: "status",
          children: nU
        })
      })
    }
    const il = (() => {
      const UU = UU => {
        const jU = UU * Math.PI / 180;
        return `${(40*Math.cos(jU)).toFixed(2)} ${(40*Math.sin(jU)).toFixed(2)}`
      };
      return `M ${UU(160)} A 40 40 0 1 1 ${UU(380)}`
    })();
    class gl {
      constructor(UU) {
        this.onElement = UU, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      OA(UU) {
        let jU = UU.baf2LabelsReset || UU.baf2LabelsIsland !== this.island;
        jU && (this.labels.clear(), this.island = UU.baf2LabelsIsland);
        for (const [eU, nU, FU, OU, pU] of UU.baf2LabelsList) {
          const UU = `${eU},${nU},${FU}`,
            KU = this.labels.get(UU);
          null === OU ? jU = this.labels.delete(UU) || jU : KU && KU.item === OU && (KU.count === pU || KU.count >= 0 && pU >= 0) ? KU.count !== pU && (KU.count = pU, this.writeCount(UU, pU)) : (this.labels.set(UU, {
            key: UU,
            pos: [eU, nU, FU],
            item: OU,
            count: pU
          }), this.writeCount(UU, pU), jU = !0)
        }
        if (this.changes++, jU) {
          this.snapshot = [...this.labels.values()];
          for (const UU of this.listeners) UU()
        }
      }
      bindCount(UU) {
        const jU = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${UU}`;
        let eU = this.countRefs.get(jU);
        return eU || (eU = eU => {
          var nU, FU;
          eU ? (this.countElements.set(jU, eU), this.writeCount(UU, null !== (nU = null === (FU = this.labels.get(UU)) || void 0 === FU ? void 0 : FU.count) && void 0 !== nU ? nU : -1)) : (this.countElements.delete(jU), this.countRefs.delete(jU))
        }, this.countRefs.set(jU, eU)), eU
      }
      setCountWords(UU) {
        this.countWords = UU;
        for (const [jU, eU] of this.labels) this.writePart(`words|${jU}`, UU(eU.count), eU.count)
      }
      writeCount(UU, jU) {
        this.writePart(`bare|${UU}`, TO(jU), jU), this.countElements.has(`words|${UU}`) && this.writePart(`words|${UU}`, this.countWords(jU), jU)
      }
      writePart(UU, jU, eU) {
        const nU = this.countElements.get(UU);
        if (!nU || eU < 0) return;
        const FU = nU.firstChild;
        FU && 3 === FU.nodeType && !FU.nextSibling ? FU.nodeValue !== jU && (FU.nodeValue = jU) : nU.textContent !== jU && (nU.textContent = jU)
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
        let jU = this.refs.get(UU);
        return jU || (jU = jU => {
          const eU = this.elements.get(UU);
          var nU, FU;
          eU && (null === (nU = this.onElement) || void 0 === nU || nU.call(this, eU, !1));
          jU ? (this.elements.set(UU, jU), null === (FU = this.onElement) || void 0 === FU || FU.call(this, jU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
        }, this.refs.set(UU, jU)), jU
      }
      onAfterRender(UU, jU, eU, nU) {
        for (const FU of this.snapshot) {
          const OU = this.elements.get(FU.key);
          if (!OU) continue;
          if (nU(FU.key)) {
            (0, yA.h)(OU, !0);
            continue
          }
          const pU = (0, kA.e)(OU, UU, jU, FU.pos, 1.1, 24);
          pU && eU.add(pU, OU, 0, !1)
        }
      }
    }
    const Ql = (0, nU.memo)((function(UU) {
        let {
          item: jU
        } = UU;
        return (0, AO.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, AO.jsx)(fF.c, {
            itemName: jU,
            amount: 0
          })
        })
      })),
      Cl = (0, nU.memo)((function(UU) {
        let {
          label: jU,
          bindRef: eU,
          countRef: nU,
          wordsRef: FU
        } = UU;
        return (0, AO.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: eU,
          hidden: !0,
          children: [(0, AO.jsx)(Ql, {
            item: jU.item
          }), jU.count >= 0 && (0, AO.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, AO.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: FU
            }), (0, AO.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: nU
            })]
          })]
        })
      })),
      ml = (0, nU.memo)((function(UU) {
        let {
          store: jU
        } = UU;
        const {
          t: eU
        } = (0, aF.P)(), [FU, OU] = (0, nU.useState)((() => jU.list()));
        return (0, nU.useEffect)((() => (OU(jU.list()), jU.subscribe((() => {
          OU(jU.list())
        })))), [jU]), (0, nU.useEffect)((() => {
          jU.setCountWords((UU => eU("buildAFactory2Game:labelSiloCount", {
            count: TO(UU)
          })))
        }), [jU, eU]), (0, AO.jsx)("div", {
          className: "Baf2IslandLabels",
          children: FU.map((UU => -2 === UU.count ? null : (0, AO.jsx)(Cl, {
            label: UU,
            bindRef: jU.bind(UU.key),
            countRef: jU.bindCount(UU.key),
            wordsRef: jU.bindCount(UU.key, "words")
          }, UU.key)))
        })
      })),
      kl = {
        read: () => !0,
        write: () => {}
      };

    function sl(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }

    function bl(UU) {
      let [jU, eU, nU, FU, OU, pU, KU, TU, wU, qU, uU, AU] = UU;
      const lU = void 0 === uU || void 0 === AU ? function(UU) {
        return [Math.floor((UU - 1) / 2), 0]
      }(OU) : [uU, AU];
      return {
        kind: 0 === TU ? "reactor" : "battery",
        box: Ze([jU, eU, nU], FU, OU, pU, KU, lU),
        formed: 1 === wU,
        level: qU
      }
    }
    class Ml {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kl;
        this.guideSetting = UU, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = UU.read()
      }
      OA(UU) {
        var jU;
        const eU = new Map;
        for (const nU of UU.baf2RxPlanList) {
          const UU = bl(nU);
          eU.set(sl(UU.box.ctrl), UU)
        }
        this.plans = eU, this.layouts = new Map((null !== (jU = UU.baf2RxLayouts) && void 0 !== jU ? jU : []).map((UU => {
          let [jU, eU, nU, FU] = UU;
          return [sl([jU, eU, nU]), FU]
        }))), this.predicted.clear(), UU.baf2RxFormedAt && (this.formed = {
          ctrl: UU.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const nU of [...this.startersOff]) {
          const UU = eU.get(nU);
          UU && !UU.formed || this.startersOff.delete(nU)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((UU => this.planByKey(UU)))
      }
      planAt(UU) {
        return this.planByKey(sl(UU))
      }
      predictSize(UU, jU) {
        this.predicted.set(sl(UU), jU), this.changed()
      }
      unpredict(UU) {
        this.predicted.delete(sl(UU)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(UU) {
        var jU;
        const eU = sl(UU);
        return this.predicted.has(eU) ? null : null !== (jU = this.layouts.get(eU)) && void 0 !== jU ? jU : null
      }
      showsStarter(UU) {
        return !this.startersOff.has(sl(UU))
      }
      setStarter(UU, jU) {
        const eU = sl(UU);
        jU ? this.startersOff.delete(eU) : this.startersOff.add(eU), this.changed()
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
        const jU = this.plans.get(UU);
        if (!jU) return null;
        const eU = this.predicted.get(UU);
        return eU ? {
          ...jU,
          box: Ye(jU.box, jU.kind, eU[0], eU[1], eU[2])
        } : jU
      }
      changed() {
        this.version++;
        for (const UU of this.listeners) UU()
      }
    }
    var xl = eU(938),
      vl = eU(66388);

    function Pl(UU, jU) {
      const eU = UU.w - 2,
        nU = UU.d - 2;
      return 1 === function(UU, jU, eU, nU) {
        const [FU, OU, pU] = UU;
        if (Number(FU <= 2) + Number(OU <= 2) + Number(pU <= 2) >= 2) return function(UU, jU, eU) {
          return (UU + jU + eU) % 2 === 0 ? 1 : 3
        }(jU, eU, nU);
        const [KU, TU] = FU >= OU && FU >= pU ? [eU, nU] : OU >= pU ? [jU, nU] : [jU, eU];
        return KU % 2 === 0 && TU % 2 === 0 ? 1 : 3
      }([eU, UU.h - 2, nU], jU % eU, Math.floor(jU / (eU * nU)), Math.floor(jU / eU) % nU) ? "rod" : "channel"
    }

    function dl(UU, jU, eU) {
      if ("reactor" !== UU.kind || UU.formed || !jU) return !1;
      const nU = he(UU.box);
      for (let FU = 0; FU < nU; FU++) {
        const UU = eU(FU);
        if (null !== UU && te(UU)) return !1
      }
      return !0
    }

    function UJ(UU, jU, eU, nU, FU) {
      var OU;
      let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const KU = Ce(UU.box, jU),
        TU = be(UU.kind, KU, eU);
      if ("wrong" === TU || "blocked" === TU) return "wrong";
      if (!FU) return null;
      if ("inside" === KU && "reactor" === UU.kind && "Air" === He(eU)) {
        if (null !== pU) {
          var wU;
          const eU = Iu[Gu(pU, me(UU.box, jU))];
          return eU && null !== (wU = TT(eU)) && void 0 !== wU ? wU : null
        }
        if (nU) return Pl(UU.box, me(UU.box, jU))
      }
      if ("missing" !== TU) return null;
      const qU = Me(UU.kind, KU);
      return null === qU ? null : null !== (OU = TT(qU)) && void 0 !== OU ? OU : null
    }
    const jJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function eJ(UU, jU, eU) {
      const nU = eU => {
        const nU = jU(ge(UU.box, eU));
        return null !== nU && function(UU, jU) {
          return "reactor" !== UU.kind || jU !== ye(UU.box) && "inside" !== Ce(UU.box, jU)
        }(UU, eU) && "ok" !== be(UU.kind, Ce(UU.box, eU), nU)
      };
      if (eU) {
        const OU = Qe(UU.box, [Math.floor(eU[0]), Math.floor(eU[1]), Math.floor(eU[2])]);
        if (OU >= 0 && (nU(OU) || (FU = OU, "reactor" === UU.kind && "inside" === Ce(UU.box, FU) && "Air" === jU(ge(UU.box, FU))))) return OU
      }
      var FU;
      const OU = he(UU.box);
      for (let pU = 0; pU < OU; pU++)
        if (nU(pU)) return pU;
      return -1
    }

    function nJ(UU, jU) {
      return Math.floor(jU / (UU.w * UU.d))
    }

    function FJ(UU, jU, eU) {
      return eU >= 0 && nJ(UU, jU) > nJ(UU, eU)
    }

    function OJ(UU, jU) {
      return jU >= 0 && UU.h >= 3 && nJ(UU, jU) === UU.h - 1
    }

    function pJ(UU) {
      const jU = He(UU);
      return jU === Te || "Collider" === jU || "Laser" === jU || jU.startsWith("_Collider ")
    }

    function KJ(UU, jU, eU, nU) {
      if (nU(UU)) return null;
      if (!jJ.every((jU => {
          let [nU, FU, OU] = jU;
          const pU = eU([UU[0] + nU, UU[1] + FU, UU[2] + OU]);
          return null !== pU && !Xe("reactor", pU) && "reactor" !== De(pU)
        }))) return null;
      const FU = oe("reactor").min,
        OU = Ze([UU[0], UU[1], UU[2]], function(UU, jU) {
          const eU = jU[0] - (UU[0] + .5),
            nU = jU[2] - (UU[2] + .5);
          return Math.abs(eU) >= Math.abs(nU) ? eU >= 0 ? 2 : 4 : nU >= 0 ? 1 : 3
        }(UU, jU), FU, FU, FU, re("reactor", FU)),
        pU = ye(OU);
      let KU = !0;
      for (let TU = 0; TU < he(OU) && KU; TU++) {
        if (TU === pU) continue;
        const UU = ge(OU, TU),
          jU = eU(UU);
        KU = !nU(UU) && (null === jU || !pJ(jU))
      }
      return {
        box: OU,
        fits: KU
      }
    }
    const TJ = KT,
      wJ = "baf2Goal",
      qJ = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      uJ = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      AJ = .4;

    function lJ(UU, jU) {
      let [eU, nU, FU] = UU;
      const OU = (0, vl.n)([eU - .02, nU - .02, FU - .02], [eU + 1.02, nU + 1.02, FU + 1.02], .07);
      return jU && (OU.push([
        [eU + .5, nU + 1 + .7, FU + .5],
        [.08, 1.4, .08]
      ]), OU.push([
        [eU + .5, nU + 1 + 1.4 + .2, FU + .5],
        [AJ, AJ, AJ]
      ])), OU
    }

    function JJ(UU, jU) {
      let [eU, nU, FU] = jU;
      return UU.isBlockInLoadedChunk(eU, nU, FU) ? UU.blockIdToBlockName(UU.getBlockId(eU, nU, FU)) : null
    }
    let WJ = null;
    const aJ = new Set;
    let zJ = null;

    function fJ(UU) {
      WJ = UU;
      for (const jU of aJ) jU(UU)
    }
    class tJ {
      constructor(UU) {
        var jU;
        this.plans = UU, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (jU = UU => {
          var jU, eU;
          this.setGoal(null !== (jU = null === UU || void 0 === UU ? void 0 : UU.goal) && void 0 !== jU ? jU : null, null !== (eU = null === UU || void 0 === UU ? void 0 : UU.startsBattery) && void 0 !== eU && eU)
        }, zJ ??= [RF.m.subscribe("setDirectionArrow", (UU => {
          let {
            id: jU,
            position: eU,
            text: nU
          } = UU;
          jU === wJ && fJ({
            goal: [Math.floor(eU[0]), Math.floor(eU[1]), Math.floor(eU[2])],
            startsBattery: JSON.stringify(null !== nU && void 0 !== nU ? nU : null).includes("arrowStartBattery")
          })
        })), RF.m.subscribe("clearDirectionArrow", (UU => {
          let {
            id: jU
          } = UU;
          null !== jU && jU !== wJ || fJ(null)
        }))], aJ.add(jU), jU(WJ), () => {
          aJ.delete(jU)
        })
      }
      onAfterRender(UU, jU) {
        const eU = performance.now();
        if (this.cues.length > 0) {
          const jU = .55 + .45 * Math.sin(eU / 1100 * Math.PI * 2);
          for (const eU of this.cues) UU.setGameMesh(eU, {
            visibility: jU
          })
        }
        if (eU - this.lastCheckMs < 150) return;
        this.lastCheckMs = eU;
        const nU = this.plans.all().filter((UU => {
            const [eU, nU, FU] = UU.box.ctrl;
            return (!UU.formed || null !== this.plans.layoutOf(UU.box.ctrl)) && (eU - jU[0]) ** 2 + (nU - jU[1]) ** 2 + (FU - jU[2]) ** 2 <= 2304
          })),
          FU = function(UU, jU) {
            const eU = xl.g.ou,
              nU = new Map;
            for (const OU of jU) {
              const jU = ge(OU.box, 0),
                pU = ge(OU.box, he(OU.box) - 1),
                KU = [Math.min(jU[0], pU[0]), Math.min(jU[1], pU[1]), Math.min(jU[2], pU[2])].map((UU => Math.floor(UU / eU))),
                TU = [Math.max(jU[0], pU[0]), Math.max(jU[1], pU[1]), Math.max(jU[2], pU[2])].map((UU => Math.floor(UU / eU)));
              for (let eU = KU[0]; eU <= TU[0]; eU++)
                for (let jU = KU[1]; jU <= TU[1]; jU++)
                  for (let OU = KU[2]; OU <= TU[2]; OU++) {
                    var FU;
                    nU.set(`${eU},${jU},${OU}`, null !== (FU = UU.getChunkVersion(eU, jU, OU)) && void 0 !== FU ? FU : -1)
                  }
            }
            return nU
          }(UU, nU);
        this.plans.getVersion() === this.storeVersion && (function(UU, jU) {
          if (UU.size !== jU.size) return !1;
          for (const [eU, nU] of UU)
            if (jU.get(eU) !== nU) return !1;
          return !0
        }(FU, this.chunkVersions) || eU - this.lastRescanMs < 600) || (this.lastRescanMs = eU, this.storeVersion = this.plans.getVersion(), this.chunkVersions = FU, this.redraw(UU, nU))
      }
      dispose(UU) {
        this.unwatch(), WJ = null, this.clearMeshes(UU), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(UU, jU) {
        var eU;
        (null === UU || void 0 === UU ? void 0 : UU.join()) === (null === (eU = this.goal) || void 0 === eU ? void 0 : eU.join()) && jU === this.startsBattery || (this.goal = UU, this.startsBattery = jU, this.storeVersion = -1)
      }
      redraw(UU, jU) {
        const eU = jU => JJ(UU, jU),
          nU = new Map,
          FU = [],
          OU = this.plans.guideOn();
        for (const wU of jU) {
          const UU = OU && dl(wU, this.plans.showsStarter(wU.box.ctrl), (UU => eU(ge(wU.box, UU)))),
            jU = "reactor" === wU.kind ? this.plans.layoutOf(wU.box.ctrl) : null,
            pU = OU && !wU.formed ? eJ(wU, eU, this.goal) : -1;
          pU >= 0 && FU.push([ge(wU.box, pU), OJ(wU.box, pU)]);
          const KU = he(wU.box);
          for (let FU = 0; FU < KU; FU++) {
            const KU = ge(wU.box, FU),
              TU = eU(KU),
              qU = null === TU ? null : UJ(wU, FU, TU, UU, OU, jU);
            if (null !== qU) {
              const UU = "wrong" !== qU && FJ(wU.box, FU, pU),
                jU = UU ? `${qU}Dim` : qU;
              let eU = nU.get(jU);
              eU || (eU = {
                draw: {
                  ghost: qU,
                  dim: UU
                },
                list: []
              }, nU.set(jU, eU)), eU.list.push(KU)
            }
          }
        }
        if (OU && this.startsBattery && this.goal) {
          const [UU, jU, FU] = this.goal, OU = [];
          for (const [nU, pU, KU] of qJ) {
            const TU = [UU + nU, jU + pU, FU + KU];
            "Air" === eU(TU) && OU.push(TU)
          }
          if (OU.length > 0) {
            var pU;
            const UU = null !== (pU = nU.get("cell")) && void 0 !== pU ? pU : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            UU.list.push(...OU), nU.set("cell", UU)
          }
        }
        const KU = [...nU.keys()].sort(),
          TU = [...KU.map((UU => `${UU}:${nU.get(UU).list.join(";")}`)), `cue:${FU.join(";")}`].join("|");
        if (TU !== this.shownKey) {
          this.shownKey = TU, this.clearMeshes(UU);
          for (const jU of KU) {
            const {
              draw: eU,
              list: FU
            } = nU.get(jU);
            this.meshes.push(this.build(UU, eU, FU))
          }
          for (const [jU, eU] of FU) this.cues.push((0, vl.k)(UU, lJ(jU, eU), uJ))
        }
      }
      build(UU, jU, eU) {
        let {
          ghost: nU,
          dim: FU
        } = jU;
        const {
          size: OU,
          colour: pU,
          alpha: KU
        } = TJ[nU], TU = eU[0], wU = [], qU = [];
        for (const [uU, AU, lU] of eU)(0, vl.h)(wU, qU, [uU - TU[0] + .5, AU - TU[1] + .5, lU - TU[2] + .5], [OU, OU, OU]);
        return UU.createGameMesh({
          positions: wU,
          indices: qU
        }, {
          rgb: pU,
          alpha: KU * (FU ? .3 : 1)
        }, TU)
      }
      clearMeshes(UU) {
        for (const jU of [...this.meshes, ...this.cues]) UU.disposeGameMesh(jU);
        this.meshes = [], this.cues = []
      }
    }
    const HJ = [.56, .83, 1],
      DJ = [1, .3, .25];
    class RJ {
      constructor(UU) {
        this.plans = UU, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(UU, jU, eU) {
        var nU;
        const FU = performance.now();
        if (FU - this.lastCheckMs < 150) return;
        this.lastCheckMs = FU;
        const OU = jU => JJ(UU, jU),
          pU = null === (nU = UU.yV(jU)) || void 0 === nU ? void 0 : nU.name,
          KU = pU && "Reactor Frame" === He(pU) ? UU.getTargetedBlock() : null,
          TU = KU ? [KU.fl[0], KU.fl[1], KU.fl[2]] : null,
          wU = null !== TU && "Air" === OU(TU) && TU.every(((UU, jU) => Math.abs(UU + .5 - eU[jU]) <= 8)) ? KJ(TU, eU, OU, (UU => this.inPlan(UU))) : null,
          qU = wU ? `${wU.box.ctrl.join()}|${wU.box.rot}|${wU.fits}` : "";
        qU !== this.shownKey && this.show(UU, qU, wU)
      }
      dispose(UU) {
        this.clear(UU), this.shownKey = ""
      }
      inPlan(UU) {
        return this.plans.all().some((jU => Qe(jU.box, UU) >= 0))
      }
      show(UU, jU, eU) {
        if (this.clear(UU), this.shownKey = jU, !eU) return;
        const {
          box: nU,
          fits: FU
        } = eU, OU = FU ? HJ : DJ, {
          lo: pU,
          hi: KU
        } = JT(nU);
        this.meshes.push((0, vl.k)(UU, (0, vl.n)(pU, KU, .05), {
          rgb: OU,
          alpha: 1
        }));
        const TU = [],
          wU = ge(nU, 0)[1];
        for (let qU = 0; qU < nU.w * nU.d; qU++) {
          const [UU, , jU] = ge(nU, qU);
          TU.push([
            [UU + .5, wU + .02 + .01, jU + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, vl.k)(UU, TU, {
          rgb: OU,
          alpha: .25
        }))
      }
      clear(UU) {
        for (const jU of this.meshes) UU.disposeGameMesh(jU);
        this.meshes = []
      }
    }
    const LJ = "buildAFactory2Game:";

    function SJ(UU, jU, eU) {
      const nU = UU => {
          const [eU, nU, FU] = UU.box.ctrl;
          return eU === jU[0] && nU === jU[1] && FU === jU[2]
        },
        FU = UU.find((UU => nU(UU) || Qe(UU.box, jU) >= 0));
      if (!FU) return null;
      const OU = function(UU, jU, eU) {
        const {
          w: nU,
          h: FU,
          d: OU
        } = UU.box, pU = "reactor" === UU.kind ? `${LJ}rxTitle` : `${LJ}batTitle`;
        if (UU.formed) return {
          key: `${LJ}lookPlanFormed`,
          kindKey: pU,
          w: nU,
          h: FU,
          d: OU,
          count: 0
        };
        let KU = 0,
          TU = 0;
        for (let qU = 0; qU < he(UU.box); qU++) {
          const jU = eU(ge(UU.box, qU)),
            nU = null === jU ? "ok" : be(UU.kind, Ce(UU.box, qU), jU);
          KU += "missing" === nU ? 1 : 0, TU += "wrong" === nU || "blocked" === nU ? 1 : 0
        }
        const wU = function(UU, jU, eU) {
          if (jU < 0 || null === eU) return;
          const nU = Ce(UU.box, jU),
            FU = be(UU.kind, nU, eU);
          return "blocked" === FU ? `${LJ}lookWhy_blocked` : "wrong" === FU ? "ctrl" === nU ? `${LJ}lookWhy_ctrl` : `${LJ}lookWhy_reactor_${nU}` : void 0
        }(UU, Qe(UU.box, jU), eU([jU[0], jU[1], jU[2]]));
        if (KU > 0) return {
          key: `${LJ}lookPlanToBuild`,
          kindKey: pU,
          w: nU,
          h: FU,
          d: OU,
          count: KU,
          why: wU
        };
        if (TU > 0) return {
          key: `${LJ}lookPlanTakeOut`,
          kindKey: pU,
          w: nU,
          h: FU,
          d: OU,
          count: TU,
          why: wU
        };
        return {
          key: "reactor" === UU.kind ? `${LJ}lookPlanNoRods` : `${LJ}lookPlanDone`,
          kindKey: pU,
          w: nU,
          h: FU,
          d: OU,
          count: 0
        }
      }(FU, jU, eU);
      return "reactor" === FU.kind && nU(FU) ? {
        ...OU,
        ctrl: !0
      } : OU
    }

    function cJ(UU, jU) {
      return UU === jU || null !== UU && null !== jU && UU.key === jU.key && UU.kindKey === jU.kindKey && UU.w === jU.w && UU.h === jU.h && UU.d === jU.d && UU.count === jU.count && UU.why === jU.why && UU.ctrl === jU.ctrl
    }

    function NJ() {
      return performance.now()
    }
    class XJ {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NJ;
        this.now = UU, this.sentAt = void 0, this.sentAt = UU()
      }
      answered() {
        return this.age() > SF.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class oJ {
      constructor() {
        this.echoes = []
      }
      add(UU) {
        this.echoes = this.echoes.filter((UU => !UU.answered())), this.echoes.push(UU)
      }
      answered() {
        var UU, jU;
        return null === (UU = null === (jU = this.echoes.at(-1)) || void 0 === jU ? void 0 : jU.answered()) || void 0 === UU || UU
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((UU => UU.answered()))
      }
      age() {
        var UU, jU;
        return null !== (UU = null === (jU = this.echoes.at(-1)) || void 0 === jU ? void 0 : jU.age()) && void 0 !== UU ? UU : null
      }
      clear() {
        this.echoes = []
      }
    }
    class EJ {
      constructor(UU) {
        this.send = UU, this.value = null, this.sent = null, this.echoes = new oJ, this.down = !1, this.timer = null
      }
      shown(UU) {
        return null === this.value ? UU : this.down || this.value !== this.sent ? this.value : UU === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), UU) : this.value
      }
      pendingFor(UU) {
        return null !== this.value && this.value === this.sent && UU !== this.value ? this.echoes.age() : null
      }
      assume(UU, jU) {
        this.disarm(), this.down = !1, this.value = UU, this.sent = UU, this.echoes.clear(), this.echoes.add(jU)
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
    class BJ {
      constructor() {
        this.pending = new Map
      }
      set(UU, jU, eU) {
        var nU;
        const FU = null !== (nU = this.pending.get(UU)) && void 0 !== nU ? nU : {
          on: jU,
          echoes: new oJ
        };
        FU.on = jU, FU.echoes.add(eU), this.pending.set(UU, FU)
      }
      shown(UU) {
        let jU = UU;
        for (const [eU, {
            on: nU,
            echoes: FU
          }] of this.pending) 0 !== (UU & eU) === nU && FU.agreeCounts() || FU.answered() ? this.pending.delete(eU) : jU = nU ? jU | eU : jU & ~eU;
        return jU
      }
      pendingMask() {
        let UU = 0;
        for (const jU of this.pending.keys()) UU |= jU;
        return UU
      }
      pendingFor(UU) {
        let jU = null;
        for (const [nU, {
            on: FU,
            echoes: OU
          }] of this.pending) {
          if (void 0 !== UU && 0 !== (UU & nU) === FU) continue;
          const pU = OU.age();
          var eU;
          if (null !== pU) jU = Math.max(null !== (eU = jU) && void 0 !== eU ? eU : 0, pU)
        }
        return jU
      }
      clear() {
        this.pending.clear()
      }
    }
    class ZJ {
      constructor() {
        this.dims = null, this.echoes = new oJ, this.unmet = null
      }
      shown(UU) {
        var jU;
        return this.dims && (rJ(this.dims, UU) && this.echoes.agreeCounts() || this.echoes.answered()) && (rJ(this.dims, UU) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (jU = this.dims) && void 0 !== jU ? jU : UU
      }
      takeUnmet() {
        const UU = this.unmet;
        return this.unmet = null, UU
      }
      set(UU, jU) {
        this.dims = UU, this.echoes.add(jU)
      }
      pendingFor(UU) {
        return null === this.dims || UU && rJ(this.dims, UU) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function rJ(UU, jU) {
      return UU[0] === jU[0] && UU[1] === jU[1] && UU[2] === jU[2]
    }
    class YJ {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NJ;
        this.now = UU, this.taps = new Map
      }
      tap(UU, jU, eU) {
        return !this.busy(UU) && (this.taps.set(UU, {
          at: this.now(),
          done: jU
        }), eU(), !0)
      }
      settle(UU) {
        for (const [jU, eU] of [...this.taps]) eU.done(UU) && this.taps.delete(jU)
      }
      busy(UU) {
        const jU = this.taps.get(UU);
        return !!jU && (!(this.now() - jU.at >= SF.c) || (this.taps.delete(UU), !1))
      }
      busyIds() {
        const UU = new Set;
        for (const jU of [...this.taps.keys()]) this.busy(jU) && UU.add(jU);
        return UU
      }
      clear() {
        this.taps.clear()
      }
    }

    function IJ() {
      return performance.now()
    }

    function GJ(UU) {
      const jU = UU.baf2RxNeed.map((UU => {
        let [jU, eU] = UU;
        return [jU, eU]
      }));
      return JSON.stringify([UU.baf2RxFormed, jU, UU.baf2RxBad, UU.baf2RxCells])
    }

    function hJ(UU, jU) {
      const eU = 0 !== (jU & rU),
        nU = 0 !== (UU.baf2RxFlags & rU);
      return !eU || nU || "running" !== UU.baf2RxState && "idle" !== UU.baf2RxState ? !eU && nU && "scram" === UU.baf2RxState && UU.baf2RxFuel > 0 ? "idle" : UU.baf2RxState : "scram"
    }

    function VJ(UU) {
      return JSON.stringify([UU.baf2BatFormed, UU.baf2BatNeed, UU.baf2BatBad])
    }

    function yJ(UU) {
      return UU.join(",")
    }
    class iJ {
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
    class gJ {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(UU, jU) {
        this.lastAt = UU, this.lastUntil = UU + jU
      }
      answered(UU) {
        return this.lastAt >= UU || UU < this.lastUntil
      }
    }
    class QJ {
      constructor(UU, jU) {
        this.send = UU, this.now = jU, this.hold = new ZJ, this.picked = null, this.notTaken = null
      }
      shown(UU) {
        const jU = this.hold.shown(UU);
        if (this.hold.takeUnmet() && this.picked) {
          var eU;
          const {
            plans: jU,
            ctrl: nU,
            at: FU
          } = this.picked;
          this.picked = null, jU.unpredict(nU), null === (eU = this.notTaken) || void 0 === eU || eU.call(this, UU, FU)
        }
        return jU
      }
      pendingFor(UU) {
        return this.hold.pendingFor(UU)
      }
      Jl(UU, jU, eU) {
        UU.predictSize(jU, eU), this.picked = {
          plans: UU,
          ctrl: jU,
          at: this.now()
        }, this.send(ZU(jU, "plan", ...eU)), this.hold.set(eU, new XJ(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class CJ {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : IJ;
        this.plans = UU, this.readInterior = jU, this.sendRequest = eU, this.now = nU, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new BJ, this.throttle = void 0, this.oneShots = void 0, this.listeners = new iJ, this.redraw = null, this.size = new QJ(eU, nU), this.oneShots = new YJ(nU), this.throttle = new EJ((UU => this.sendEchoed("throttle", UU)))
      }
      set(UU) {
        !UU.baf2RxOpen && this.raw && yJ(this.raw.baf2RxAt) === yJ(UU.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(UU), this.Au(UU)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(UU) {
        this.size.notTaken = UU
      }
      resize(UU) {
        this.raw && (this.size.Jl(this.plans, this.raw.baf2RxAt, UU), this.Au(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const UU = this.raw.baf2RxAt;
        this.plans.setStarter(UU, !this.plans.showsStarter(UU)), this.Au(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Au(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Au(this.raw)
      }
      send(UU) {
        if (this.raw) {
          for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
          this.sendRequest(ZU(this.raw.baf2RxAt, UU, ...eU))
        }
      }
      tap(UU, jU) {
        this.raw && this.oneShots.tap(UU, function(UU, jU) {
          if ("start" === UU) return UU => 0 === (UU.baf2RxFlags & rU);
          if ("odConfirm" === UU) return UU => 0 !== (UU.baf2RxFlags & YU);
          const eU = GJ(jU);
          return UU => GJ(UU) !== eU
        }(UU, this.raw), jU) && ("start" === UU && (this.startedAt = this.now()), this.Au(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(rU, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(UU, jU) {
        if (!this.raw) return;
        const eU = UU === rU ? this.sendEchoed(jU ? "scram" : "start") : this.sendEchoed("od", jU ? 1 : 0);
        this.flags.set(UU, jU, eU), jU && UU === rU && this.throttle.assume(0, eU), this.Au(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(UU) {
        this.throttle.drag(UU), this.raw && this.Au(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Au(this.raw)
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
        for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
        return this.sendRequest(ZU(this.raw.baf2RxAt, UU, ...eU)), new XJ(this.now)
      }
      Au(UU) {
        var jU;
        this.raw = UU;
        const eU = this.flags.shown(UU.baf2RxFlags),
          nU = {
            ...UU,
            baf2RxFlags: eU,
            baf2RxTarget: this.throttle.shown(UU.baf2RxTarget),
            baf2RxState: hJ(UU, eU)
          },
          FU = this.size.shown(nU.baf2RxDims),
          OU = this.throttle.pendingFor(),
          pU = [this.throttle.pendingFor(UU.baf2RxTarget), this.flags.pendingFor(UU.baf2RxFlags), this.size.pendingFor(UU.baf2RxDims)].some((UU => null !== UU)),
          KU = this.oneShots.busyIds(),
          TU = nU.baf2RxAt;
        let wU, qU, uU = null,
          AU = [Math.max(0, FU[0] - 2), Math.max(0, FU[1] - 2), Math.max(0, FU[2] - 2)];
        if (nU.baf2RxFormed) {
          const [UU, jU, eU] = nU.baf2RxDims;
          AU = [Math.max(0, UU - 2), Math.max(0, jU - 2), Math.max(0, eU - 2)], wU = Array.from(nU.baf2RxCells, Number), qU = `${AU.join(",")}:${nU.baf2RxCells}`
        } else {
          var lU;
          const UU = null === (lU = this.plans.planAt(TU)) || void 0 === lU ? void 0 : lU.box,
            jU = UU ? Ye(UU, "reactor", ...FU) : Ze(TU, 1, ...FU, re("reactor", FU[0])),
            eU = this.readInterior(jU);
          uU = GK(AU, eU), wU = eU, qU = `${AU.join(",")}:${eU.join("")}`
        }(null === (jU = this.looksOf) || void 0 === jU ? void 0 : jU.key) !== qU && (this.looksOf = {
          key: qU,
          looks: QK(AU, wU)
        }), this.view = {
          status: nU,
          dims: FU,
          plan: uU,
          inner: AU,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(TU),
          odConfirmed: this.odConfirmed || 0 !== (nU.baf2RxFlags & iU),
          guide: this.plans.guideOn(),
          throttlePending: null !== OU,
          pendingFlags: this.flags.pendingMask(),
          busy: KU,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (pU || KU.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Au(this.raw)
        }), 250))
      }
    }
    class mJ {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IJ;
        this.plans = UU, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new iJ, this.redraw = null, this.size = new QJ(jU, eU), this.oneShots = new YJ(eU)
      }
      set(UU) {
        !UU.baf2BatOpen && this.view && yJ(this.view.status.baf2BatAt) === yJ(UU.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(UU), this.Au(UU)
      }
      tap(UU, jU) {
        if (!this.view) return;
        const eU = VJ(this.view.status);
        this.oneShots.tap(UU, (UU => VJ(UU) !== eU), jU) && this.Au(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(UU) {
        this.size.notTaken = UU
      }
      resize(UU) {
        this.view && (this.size.Jl(this.plans, this.view.status.baf2BatAt, UU), this.Au(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Au(this.view.status)
      }
      subscribe(UU) {
        return this.listeners.subscribe(UU)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Au(UU) {
        const jU = this.size.shown(UU.baf2BatDims),
          eU = this.oneShots.busyIds();
        this.view = {
          status: UU,
          dims: jU,
          capacity: nT(jU, UU.baf2BatDims) ? UU.baf2BatCapacity : kK(...jU),
          guide: this.plans.guideOn(),
          busy: eU
        }, this.listeners.notify(), eU.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Au(this.view.status)
        }), 250))
      }
    }
    const kJ = "buildAFactory2Game:";

    function sJ() {
      var UU;
      const jU = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!jU) return null;
      const eU = jU.querySelector(".ExitButton");
      return function(UU, jU) {
        const eU = jU ? jU.left - 8 : UU.right;
        return {
          left: UU.left,
          top: UU.top,
          width: Math.max(0, eU - UU.left),
          height: UU.height
        }
      }(jU.getBoundingClientRect(), null !== (UU = null === eU || void 0 === eU ? void 0 : eU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
    }
    const bJ = (0, nU.memo)((function(UU) {
      let {
        store: jU
      } = UU;
      const {
        t: eU
      } = (0, aF.P)(), [FU, OU] = (0, nU.useState)((() => jU.get())), [pU, KU] = (0, nU.useState)((() => performance.now()));
      (0, nU.useEffect)((() => (OU(jU.get()), jU.subscribe((() => {
        OU(jU.get()), KU(performance.now())
      })))), [jU]);
      const {
        alarm: TU,
        boomAt: wU
      } = FU, qU = null !== TU && null !== TU.secs, [uU, AU] = (0, nU.useState)(null);
      (0, nU.useEffect)((() => {
        if (!qU) return;
        AU(sJ());
        const UU = setInterval((() => {
          KU(performance.now()), AU(sJ())
        }), 250);
        return () => {
          clearInterval(UU)
        }
      }), [qU]);
      const [lU, JU] = (0, nU.useState)(!1);
      return (0, nU.useEffect)((() => {
        if (wU === -1 / 0) return;
        JU(!0);
        const UU = setTimeout((() => {
          JU(!1)
        }), 1300);
        return () => {
          clearTimeout(UU)
        }
      }), [wU]), (0, AO.jsxs)(AO.Fragment, {
        children: [null !== TU && (0, AO.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: eU(TU.hot ? `${kJ}rxAlarmSiren` : `${kJ}rxAlarmDamaged`, {
            amount: String(TU.damage)
          })
        }), null !== TU && null !== TU.secs && (0, AO.jsx)("div", {
          className: uU ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== uU && void 0 !== uU ? uU : void 0,
          "aria-live": "assertive",
          children: eU(`${kJ}rxAlarmCountdown`, {
            amount: String((WU = TU.secs, aU = pU - TU.receivedAt, Math.max(1, Math.ceil(WU - aU / 1e3))))
          })
        }), lU && (0, AO.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var WU, aU
    }));
    class MJ {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      OA(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const eU = UU.baf2RxAlarmAt.join(",");
        let nU = this.snapshot.boomAt;
        if (UU.baf2RxAlarmBoom) this.byReactor.delete(eU), nU = jU;
        else if (UU.baf2RxAlarmDamage <= 0) this.byReactor.delete(eU);
        else {
          var FU;
          this.byReactor.set(eU, {
            damage: UU.baf2RxAlarmDamage,
            secs: null !== (FU = UU.baf2RxAlarmSecs) && void 0 !== FU ? FU : null,
            hot: !0 === UU.baf2RxAlarmHot,
            receivedAt: jU
          })
        }
        this.Au(nU)
      }
      retain(UU) {
        let jU = !1;
        for (const eU of [...this.byReactor.keys()]) UU.has(eU) || (this.byReactor.delete(eU), jU = !0);
        jU && this.Au(this.snapshot.boomAt)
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
      Au(UU) {
        let jU = null;
        for (const eU of this.byReactor.values())(!jU || eU.damage > jU.damage) && (jU = eU);
        this.snapshot = {
          alarm: jU,
          boomAt: UU
        };
        for (const eU of this.listeners) eU()
      }
    }
    const xJ = {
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

    function vJ(UU) {
      return [UU[0], UU[1], UU[2]]
    }

    function PJ(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }
    class dJ {
      constructor(UU) {
        if (this.plans = UU, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var UU;
            return {
              active: this.glows.flatMap((UU => {
                let {
                  record: jU
                } = UU;
                return jU ? [jU] : []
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
      check(UU, jU, eU) {
        const nU = new Set(jU.map((UU => PJ(UU.box.ctrl))));
        for (const pU of function(UU, jU) {
            const eU = [],
              nU = new Map(UU);
            UU.clear();
            for (const FU of jU) {
              const jU = sl(FU.box.ctrl),
                OU = FU.formed ? FU.level : 0;
              UU.set(jU, OU), OU > 0 && 0 === nU.get(jU) && eU.push(FU)
            }
            return eU
          }(this.levels, this.plans.all())) nU.has(PJ(pU.box.ctrl)) && this.show(UU, pU, "on", eU);
        const FU = this.plans.lastFormed();
        if (null === FU || FU.receivedAt <= this.flashedAt) return null;
        this.flashedAt = FU.receivedAt;
        const OU = function(UU, jU) {
          var eU;
          const nU = sl(UU);
          return null !== (eU = jU.find((UU => sl(UU.box.ctrl) === nU))) && void 0 !== eU ? eU : null
        }(FU.ctrl, jU);
        return OU && this.show(UU, OU, "formed", eU), OU
      }
      fade(UU, jU) {
        0 !== this.glows.length && (this.glows = this.glows.filter((eU => {
          let {
            mesh: nU,
            glow: FU,
            startMs: OU,
            record: pU
          } = eU;
          const KU = (jU - OU) / xJ[FU].ms;
          return KU >= 1 ? (UU.disposeGameMesh(nU), pU && (pU.endMs = jU), !1) : (UU.setGameMesh(nU, {
            visibility: "formed" === FU ? 1 - KU : Math.sin(Math.PI * KU)
          }), !0)
        })))
      }
      dispose(UU) {
        for (const {
            mesh: eU
          }
          of this.glows) UU.disposeGameMesh(eU);
        this.glows = [], this.levels.clear();
        const jU = "undefined" !== typeof window ? window : null;
        (null === jU || void 0 === jU ? void 0 : jU.baf2Glows) === this.devAccessor && delete jU.baf2Glows
      }
      show(UU, jU, eU, nU) {
        const {
          lo: FU,
          hi: OU
        } = JT(jU.box);
        let pU = null;
        this.devLog && (pU = {
          glow: eU,
          ctrl: vJ(jU.box.ctrl),
          lo: vJ(FU),
          hi: vJ(OU),
          startMs: nU,
          endMs: null
        }, this.devLog.push(pU), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(UU, eU, (0, vl.n)(FU, OU, xJ[eU].thick)),
          glow: eU,
          startMs: nU,
          record: pU
        })
      }
      build(UU, jU, eU) {
        const nU = (0, vl.k)(UU, eU, {
          rgb: xJ[jU].colour,
          alpha: 1
        });
        return UU.setGameMesh(nU, {
          visibility: 0
        }), nU
      }
    }
    const UW = 1 / .6,
      jW = {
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
        blendMode: zK.h.Standard,
        soft: !0
      },
      eW = {
        ...jW,
        size: [.25, .4],
        count: 2
      };

    function nW(UU) {
      return {
        colours: [UU, UU],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: zK.h.Add,
        soft: !1
      }
    }
    const FW = nW([150, 225, 255]),
      OW = nW([185, 145, 255]),
      pW = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function KW(UU) {
      const jU = Lj[UU];
      return null === jU.fuelSlot || bj(jU) ? pW.includes(UU) ? OW : FW : jW
    }
    const TW = {
        kind: "smokePuff"
      },
      wW = [.2, .025, .2];

    function qW(UU, jU) {
      const [
        [eU, nU, FU],
        [OU, pU, KU]
      ] = UU.colours;
      return {
        texture: UU.soft ? TW : "square_particle",
        capacity: jU,
        minLifeTime: UU.life[0] / UW,
        maxLifeTime: UU.life[1] / UW,
        minEmitPower: UU.power[0] * UW,
        maxEmitPower: UU.power[1] * UW,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        emitRate: 0,
        gravity: [0, UU.lift * UW * UW, 0],
        dir1: [-UU.spread, 1, -UU.spread],
        dir2: [UU.spread, 1, UU.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [eU, nU, FU, UU.alpha],
          maxColor: [OU, pU, KU, UU.alpha]
        }, {
          timeFraction: 1,
          minColor: [eU, nU, FU, 0],
          maxColor: [OU, pU, KU, 0]
        }],
        blendMode: UU.blendMode
      }
    }
    class uW {
      constructor(UU) {
        this.fixed = UU, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(UU, jU, eU) {
        var nU;
        if (eU === this.lastFrame) return !1;
        this.lastFrame = eU;
        const FU = this.at;
        FU[0] = jU[0] + .5, FU[1] = jU[1] + 1.025, FU[2] = jU[2] + .5;
        const OU = null !== (nU = this.fixed) && void 0 !== nU ? nU : KU() ? eW : jW;
        let pU = this.particles.get(OU);
        return pU || (pU = UU.createParticles(function(UU) {
          return qW(UU, Math.ceil(12 * UU.count * UU.life[1]) + UU.count)
        }(OU), {
          pos: FU,
          half: wW
        }), this.particles.set(OU, pU)), pU.moveTo(FU), pU.emit(OU.count), !0
      }
      dispose() {
        for (const UU of this.particles.values()) UU.stop();
        this.particles.clear()
      }
    }
    class AW {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(UU) {
        this.indexed = !0;
        for (const jU of zj) {
          const eU = KW(jU);
          for (let nU = 1; nU <= 4; nU++) {
            const FU = UU.blockNameToBlockId(`${jU}|meta|rot${nU}|Running`, !0);
            if (null === FU) continue;
            let OU = this.pufferIndexByStyle.get(eU);
            void 0 === OU && (OU = this.pufferList.push(new uW(eU === jW ? null : eU)) - 1, this.pufferIndexByStyle.set(eU, OU)), this.pufferIndexById[FU] = OU + 1
          }
        }
      }
      onAfterRender(UU, jU) {
        this.indexed || this.index(UU);
        const eU = performance.now(),
          nU = 0 === this.lastMs ? 0 : Math.min(eU - this.lastMs, 250) / 1e3;
        this.lastMs = eU, this.frame++, UU.particlesEnabled() ? (this.scan(UU, jU), this.puff(UU, nU)) : this.sources = []
      }
      dispose() {
        for (const UU of this.pufferList) UU.dispose();
        this.sources = [], this.found = []
      }
      scan(UU, jU) {
        0 === this.scanRow && (this.origin = [Math.floor(jU[0]) - 12, Math.floor(jU[1]) - 6, Math.floor(jU[2]) - 12]);
        const eU = Math.min(this.scanRow + 16, 325),
          [nU, FU, OU] = this.origin,
          pU = this.hits;
        pU.length = 0;
        for (let KU = this.scanRow; KU < eU; KU++) {
          const jU = nU + KU % 25,
            eU = FU + Math.floor(KU / 25);
          UU.scanBlocks(jU, eU, OU, jU + 1, eU + 1, OU + 25, this.pufferIndexById, pU)
        }
        for (let KU = 0; KU < pU.length; KU += 4) {
          const UU = pU[KU + 3];
          this.found.push({
            pos: [pU[KU], pU[KU + 1], pU[KU + 2]],
            Qq: UU,
            puffer: this.pufferList[this.pufferIndexById[UU] - 1]
          })
        }
        this.scanRow = eU, 325 === eU && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(UU, jU) {
        const eU = this.sources.length;
        if (0 !== eU) {
          this.budget = Math.min(this.budget + Math.min(eU / 1.2, 12) * jU, 2);
          for (let jU = 0; jU < eU && this.budget >= 1; jU++) {
            const jU = this.sources[this.cursor % eU];
            this.cursor = (this.cursor + 1) % eU, UU.getBlockId(jU.pos[0], jU.pos[1], jU.pos[2]) === jU.Qq && (jU.puffer.puff(UU, jU.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const lW = {
        ...nW([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      JW = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function WW(UU) {
      return 0 === UU.spots.length ? 0 : Math.min(1 * UU.level, 4)
    }

    function aW(UU) {
      return 0 === UU.glass.length ? 0 : Math.min(.75 * UU.level, 3)
    }

    function zW(UU) {
      return `${UU.ctrl.join(",")}:${UU.rot}:${UU.cu},${UU.cv}:${UU.w},${UU.h},${UU.d}`
    }

    function fW(UU, jU) {
      const eU = jU.w - 2,
        nU = jU.h - 2,
        FU = jU.d - 2,
        OU = [];
      for (let pU = 0; pU < eU * nU * FU; pU++) {
        const KU = pU % eU,
          TU = Math.floor(pU / eU) % FU,
          wU = Math.floor(pU / (eU * FU));
        if (KU > 0 && KU < eU - 1 && TU > 0 && TU < FU - 1 && wU > 0 && wU < nU - 1) continue;
        const qU = ge(jU, ke(jU, pU)),
          uU = JJ(UU, qU);
        if (null !== uU && "Fuel Rod" === He(uU))
          for (const jU of JW) {
            const eU = [qU[0] + jU[0], qU[1] + jU[1], qU[2] + jU[2]];
            HW(UU, eU) && OU.push(DW(eU, jU))
          }
      }
      return OU
    }

    function tW(UU, jU) {
      const {
        lo: eU,
        hi: nU
      } = JT(jU), FU = [];
      for (let OU = eU[0]; OU < nU[0]; OU++)
        for (let jU = eU[1]; jU < nU[1]; jU++) {
          const pU = OU === eU[0] || OU === nU[0] - 1 || jU === eU[1] || jU === nU[1] - 1 ? 1 : Math.max(1, nU[2] - 1 - eU[2]);
          for (let KU = eU[2]; KU < nU[2]; KU += pU) {
            const pU = [OU, jU, KU];
            if (!HW(UU, pU)) continue;
            const TU = OU === eU[0] ? JW[1] : OU === nU[0] - 1 ? JW[0] : KU === eU[2] ? JW[5] : KU === nU[2] - 1 ? JW[4] : jU === eU[1] ? JW[3] : JW[2];
            FU.push(DW(pU, TU))
          }
        }
      return FU
    }

    function HW(UU, jU) {
      const eU = JJ(UU, jU);
      return null !== eU && "Reactor Glass" === He(eU)
    }

    function DW(UU, jU) {
      return [
        [UU[0] + .5 + .55 * jU[0], UU[1] + .5 + .55 * jU[1], UU[2] + .5 + .55 * jU[2]],
        [0 === jU[0] ? .4 : .02, 0 === jU[1] ? .4 : .02, 0 === jU[2] ? .4 : .02]
      ]
    }
    class RW {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(UU, jU, eU, nU) {
        const FU = [],
          OU = new Set;
        for (const wU of jU) {
          var pU, KU, TU;
          const {
            box: jU
          } = wU;
          if ("reactor" !== wU.kind || wU.level <= 0 || (jU.ctrl[0] - eU[0]) ** 2 + (jU.ctrl[1] - eU[1]) ** 2 + (jU.ctrl[2] - eU[2]) ** 2 > 576) continue;
          const qU = zW(jU);
          OU.add(qU);
          let uU = this.spots.get(qU);
          if ((!uU || nU - uU.at > 3e3) && (uU = {
              at: nU,
              spots: fW(UU, jU),
              glass: tW(UU, jU)
            }, this.spots.set(qU, uU)), 0 === uU.spots.length && 0 === uU.glass.length) continue;
          const AU = this.sparking.find((UU => UU.key === qU));
          FU.push({
            key: qU,
            level: wU.level,
            spots: uU.spots,
            glass: uU.glass,
            budget: null !== (pU = null === AU || void 0 === AU ? void 0 : AU.budget) && void 0 !== pU ? pU : 0,
            cursor: null !== (KU = null === AU || void 0 === AU ? void 0 : AU.cursor) && void 0 !== KU ? KU : 0,
            glassBudget: null !== (TU = null === AU || void 0 === AU ? void 0 : AU.glassBudget) && void 0 !== TU ? TU : 0
          })
        }
        for (const wU of this.spots.keys()) OU.has(wU) || this.spots.delete(wU);
        this.sparking = FU
      }
      emit(UU, jU, eU) {
        var nU;
        if (0 === this.sparking.length || !UU.particlesEnabled() || eU === this.lastFrame) return;
        this.lastFrame = eU;
        let FU = 0,
          OU = 0;
        for (const JU of this.sparking) FU += WW(JU), OU += aW(JU);
        const pU = FU > 8 ? 8 / FU : 1,
          KU = OU > 6 ? 6 / OU : 1;
        let TU, wU = null,
          qU = null;
        for (const JU of this.sparking) JU.budget = Math.min(JU.budget + WW(JU) * pU * jU, 2), JU.budget >= 1 && (!wU || JU.budget > wU.budget) && (wU = JU), JU.glassBudget = Math.min(JU.glassBudget + aW(JU) * KU * jU, 2), JU.glassBudget >= 1 && (!qU || JU.glassBudget > qU.glassBudget) && (qU = JU);
        if (wU) wU.budget--, TU = wU.spots[wU.cursor++ % wU.spots.length];
        else {
          if (!qU) return;
          qU.glassBudget--, TU = qU.glass[Math.floor(Math.random() * qU.glass.length)]
        }
        const [uU, AU] = TU, lU = null !== (nU = this.emitter) && void 0 !== nU ? nU : this.create(UU, uU, AU);
        lU.moveTo(uU, AU), lU.emit(lW.count)
      }
      dispose() {
        var UU;
        null === (UU = this.emitter) || void 0 === UU || UU.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(UU, jU, eU) {
        const nU = Math.ceil(14 * lW.count * lW.life[1]) + lW.count;
        return this.emitter = UU.createParticles(qW(lW, nU), {
          pos: jU,
          half: eU
        }), this.emitter
      }
    }
    const LW = [2, 3.2],
      SW = 1 / 3,
      cW = 1 / .6,
      NW = {
        texture: TW,
        capacity: Math.ceil(18 * LW[1]) + 4,
        minLifeTime: LW[0] / cW,
        maxLifeTime: LW[1] / cW,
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
        blendMode: zK.h.Standard
      };
    class XW {
      constructor(UU) {
        this.plans = UU, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new RW, this.frame = 0, this.outline = new dJ(UU)
      }
      onAfterRender(UU, jU, eU) {
        const nU = performance.now(),
          FU = 0 === this.lastMs ? 0 : Math.min(nU - this.lastMs, 250) / 1e3;
        if (this.lastMs = nU, this.outline.fade(UU, nU), this.puff(UU, FU, eU), this.sparks.emit(UU, FU, this.frame++), nU - this.lastCheckMs < 150) return;
        this.lastCheckMs = nU;
        const OU = this.plans.all().filter((UU => UU.formed && oW(UU.box.ctrl, eU) <= 4096));
        this.plumes = OU.filter((UU => "reactor" === UU.kind && UU.level > 0)).map((UU => ({
          box: UU.box,
          level: UU.level
        }))), this.updateHums(UU, jU, OU, eU), this.sparks.update(UU, OU, eU, nU), this.chimeFormed(UU, jU, OU, nU)
      }
      dispose(UU) {
        var jU;
        this.outline.dispose(UU), null === (jU = this.steam) || void 0 === jU || jU.dispose(), this.steam = null, this.sparks.dispose();
        for (const eU of this.hums.values()) eU.stop();
        this.hums.clear()
      }
      chimeFormed(UU, jU, eU, nU) {
        const FU = this.outline.check(UU, eU, nU);
        FU && UU.playSound(jU, "exp_levelup", .6, 1, {
          ij: [FU.box.ctrl[0] + .5, FU.box.ctrl[1], FU.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(UU, jU, eU) {
        const nU = this.plumes;
        if (0 === nU.length || !UU.particlesEnabled()) return void(this.plumeBudget = 0);
        const FU = nU.reduce(((UU, jU) => UU + 3 * jU.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + FU * jU, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let OU = this.plumeCursor % (FU / 3);
        this.plumeCursor++;
        let pU = nU[0];
        for (const uU of nU) {
          if (OU < uU.level) {
            pU = uU;
            break
          }
          OU -= uU.level
        }
        const {
          lo: KU,
          hi: TU
        } = JT(pU.box);
        if (function(UU, jU, eU) {
            const nU = Math.max(UU[0] - eU[0], 0, eU[0] - jU[0]),
              FU = Math.max(UU[2] - eU[2], 0, eU[2] - jU[2]);
            return Math.hypot(nU, eU[1] - jU[1], FU)
          }(KU, TU, eU) < 6 && Math.random() > SW) return;
        const wU = [(KU[0] + TU[0]) / 2, TU[1] + .05, (KU[2] + TU[2]) / 2],
          qU = [(TU[0] - KU[0]) / 2 - .5, .05, (TU[2] - KU[2]) / 2 - .5];
        this.steam ??= UU.createParticles(NW, {
          pos: wU,
          half: qU
        }), this.steam.moveTo(wU, qU), this.steam.emit(1)
      }
      updateHums(UU, jU, eU, nU) {
        const FU = new Map;
        for (const pU of eU) "reactor" === pU.kind && pU.level > 0 && oW(pU.box.ctrl, nU) <= 576 && FU.set(`${OU=pU.box.ctrl,`${OU[0]},${OU[1]},${OU[2]}`}:${pU.level}`, pU);
        var OU;
        for (const [pU, KU] of this.hums) FU.has(pU) || (KU.stop(), this.hums.delete(pU));
        for (const [pU, KU] of FU) {
          if (this.hums.has(pU)) continue;
          const {
            lo: eU,
            hi: nU
          } = JT(KU.box), FU = [(eU[0] + nU[0]) / 2, eU[1], (eU[2] + nU[2]) / 2], OU = UU.playSound(jU, "rocketEngineLoop", .08 + .06 * KU.level, .55, {
            ij: FU,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          OU && this.hums.set(pU, OU)
        }
      }
    }

    function oW(UU, jU) {
      return (UU[0] - jU[0]) ** 2 + (UU[1] - jU[1]) ** 2 + (UU[2] - jU[2]) ** 2
    }
    class EW {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      OA(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const nU = [UU.baf2BombAt[0], UU.baf2BombAt[1], UU.baf2BombAt[2]],
          FU = UU.baf2BombR;
        if (UU.baf2BombBoom) {
          const UU = Math.hypot(jU[0] - nU[0], jU[1] - nU[1], jU[2] - nU[2]);
          this.Au({
            fuse: null,
            blast: {
              at: nU,
              r: FU,
              receivedAt: eU,
              distance: UU,
              flash: UU <= 3 * FU
            }
          })
        } else this.Au({
          ...this.snapshot,
          fuse: UU.baf2BombMs > 0 ? {
            at: nU,
            r: FU,
            endsAt: eU + UU.baf2BombMs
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
      Au(UU) {
        this.snapshot = UU;
        for (const jU of this.listeners) jU()
      }
    }
    const BW = (0, nU.memo)((function(UU) {
      var jU;
      let {
        store: eU
      } = UU;
      const {
        t: FU
      } = (0, aF.P)(), [OU, pU] = (0, nU.useState)((() => eU.get())), [KU, TU] = (0, nU.useState)((() => performance.now()));
      (0, nU.useEffect)((() => (pU(eU.get()), eU.subscribe((() => {
        pU(eU.get()), TU(performance.now())
      })))), [eU]);
      const {
        fuse: wU,
        blast: qU
      } = OU;
      (0, nU.useEffect)((() => {
        if (!wU) return;
        const UU = setInterval((() => {
          TU(performance.now())
        }), 250);
        return () => {
          clearInterval(UU)
        }
      }), [wU]);
      const [uU, AU] = (0, nU.useState)(!1);
      (0, nU.useEffect)((() => {
        if (null === qU || void 0 === qU || !qU.flash) return;
        AU(!0);
        const UU = setTimeout((() => {
          AU(!1)
        }), 2500);
        return () => {
          clearTimeout(UU)
        }
      }), [qU]);
      const lU = wU ? function(UU, jU) {
        return UU.endsAt <= jU ? 0 : Math.ceil((UU.endsAt - jU) / 1e3)
      }(wU, KU) : 0;
      return (0, AO.jsxs)(AO.Fragment, {
        children: [lU > 0 && (0, AO.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: FU("buildAFactory2Game:bombCountdown", {
            amount: String(lU),
            radius: String(null !== (jU = null === wU || void 0 === wU ? void 0 : wU.r) && void 0 !== jU ? jU : 0)
          })
        }), uU && (0, AO.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function ZW(UU) {
      const jU = Math.min(4, Math.max(1, UU / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * UU / 4)),
        capSpread: Math.min(5 * UU / 8, 24 * jU),
        capThick: 6 * jU,
        stemHalfWidth: 3 * jU,
        puffScale: jU
      }
    }
    class rW {
      constructor() {
        this.held = !1
      }
      hold(UU) {
        UU.getCameraFar() < 1e3 && (UU.setCameraFar(1e3), this.held = !0)
      }
      release(UU) {
        this.held && (this.held = !1, UU.setCameraFar(null))
      }
    }
    const YW = 1 / .6,
      IW = [.2, .1, .2],
      GW = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      hW = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: zK.h.Standard,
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
      VW = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: zK.h.Standard,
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
      yW = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: zK.h.Standard,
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
      iW = {
        texture: TW,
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
        blendMode: zK.h.Add
      };
    class gW {
      constructor(UU) {
        this.store = UU, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new rW, this.timers = []
      }
      onAfterRender(UU, jU) {
        const eU = performance.now(),
          nU = 0 === this.lastMs ? 0 : Math.min(eU - this.lastMs, 250) / 1e3;
        this.lastMs = eU;
        const {
          fuse: FU,
          blast: OU
        } = this.store.get();
        null !== OU && OU !== this.shownBlast && (this.shownBlast = OU, this.startBlast(UU, jU, OU, eU));
        const pU = UU.particlesEnabled();
        null !== FU && FU.endsAt > eU && pU ? this.emitBeacon(UU, FU, nU, eU) : this.beaconBudget = 0, null !== this.cloud && (eU - this.cloud.startMs > 33e3 ? this.disposeCloud(UU) : (this.far.hold(UU), pU && this.emitCloud(UU, nU, eU)))
      }
      dispose(UU) {
        var jU;
        null === (jU = this.beacon) || void 0 === jU || jU.dispose(), this.beacon = null, this.disposeCloud(UU);
        for (const eU of this.timers) clearTimeout(eU);
        this.timers.length = 0
      }
      emitBeacon(UU, jU, eU, nU) {
        const FU = jU.endsAt - nU < 5e3 ? 350 : 1e3,
          OU = .5 + .5 * Math.sin(2 * Math.PI * nU / FU);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * OU * eU, 4), this.beaconBudget < 1) return;
        const pU = Math.floor(this.beaconBudget);
        this.beaconBudget -= pU;
        const [KU, TU, wU] = jU.at, qU = [KU + .5, TU + 1.1, wU + .5];
        this.beacon ??= UU.createParticles(iW, {
          pos: qU,
          half: IW
        }), this.beacon.moveTo(qU), this.beacon.emit(pU)
      }
      startBlast(UU, jU, eU, nU) {
        var FU;
        null === (FU = this.beacon) || void 0 === FU || FU.dispose(), this.beacon = null, this.disposeCloud(UU);
        const OU = (0, WK.isMobile)() ? .5 : 1;
        this.streams = [hW, VW, yW].map((UU => {
          const jU = Math.round(UU.count * OU);
          return {
            spec: UU,
            particles: null,
            rate: jU / ((UU.toMs - UU.fromMs) / 1e3),
            budget: 0,
            left: jU
          }
        })), this.cloud = {
          blast: eU,
          startMs: nU
        };
        const pU = Math.max(.25, 1 - eU.distance / (6 * eU.r)),
          KU = eU.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [eU, nU, FU] of GW) CW(UU, jU, eU, pU * nU, FU)
        }), KU))
      }
      emitCloud(UU, jU, eU) {
        const {
          blast: nU,
          startMs: FU
        } = this.cloud, OU = eU - FU, [pU, KU, TU] = nU.at, wU = ZW(nU.r);
        for (const qU of this.streams) {
          const {
            spec: eU
          } = qU;
          if (qU.left <= 0 || OU < eU.fromMs) continue;
          qU.budget += qU.rate * jU;
          const FU = Math.min(Math.floor(qU.budget), qU.left);
          if (FU < 1) continue;
          qU.budget -= FU, qU.left -= FU;
          const uU = qU.particles ??= this.createStream(UU, eU, nU);
          if (eU === hW) {
            const UU = wU.stemHalfWidth;
            uU.moveTo([pU, KU + 1, TU], [UU, 1, UU])
          } else if (eU === VW) {
            const UU = wU.capSpread * Math.min(1, (OU - eU.fromMs) / 3e3),
              jU = Math.sqrt(Math.random()),
              nU = 2 * Math.random() * Math.PI,
              FU = Math.cos(nU) * jU,
              qU = Math.sin(nU) * jU,
              AU = pU + FU * UU,
              lU = TU + qU * UU,
              JU = wU.capThick,
              WU = KU + wU.capHeight + JU * (1 - jU * jU) * 2;
            uU.setDirections([.7 * FU, .05, .7 * qU], [FU, .2, qU]), uU.moveTo([AU, WU, lU], [JU, JU, JU])
          } else {
            this.ringAngle += 2.39996;
            const UU = Math.cos(this.ringAngle),
              jU = Math.sin(this.ringAngle);
            uU.setDirections([UU, .05, jU], [UU, .1, jU]), uU.moveTo([pU + 2 * UU, KU + .5, TU + 2 * jU], [0, .5, 0])
          }
          uU.emit(FU)
        }
      }
      createStream(UU, jU, eU) {
        const {
          r: nU
        } = eU, FU = Math.max(jU.life[0], nU / 25), OU = jU === yW ? [.9 * FU, FU] : jU.life, pU = ZW(nU), KU = jU === yW ? 1 : pU.puffScale, TU = {
          texture: TW,
          capacity: jU.count + 4,
          minLifeTime: OU[0] / YW,
          maxLifeTime: OU[1] / YW,
          minSize: jU.size[0] * KU,
          maxSize: jU.size[1] * KU,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, jU.gravity * YW * YW, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: jU.from[0],
            maxColor: jU.from[1]
          }, {
            timeFraction: .6,
            minColor: QW(jU.from[0], jU.to[0]),
            maxColor: QW(jU.from[1], jU.to[1])
          }, {
            timeFraction: 1,
            minColor: jU.to[0],
            maxColor: jU.to[1]
          }],
          blendMode: jU.blend
        };
        if (jU === hW) {
          const UU = pU.capHeight / ((OU[0] + OU[1]) / 2);
          TU.minEmitPower = .9 * UU * YW, TU.maxEmitPower = 1.05 * UU * YW, TU.dir1 = [-.1, 1, -.1], TU.dir2 = [.1, 1, .1]
        } else jU === VW ? (TU.minEmitPower = 1.2, TU.maxEmitPower = 2, TU.dir1 = [-1, .05, -1], TU.dir2 = [1, .2, 1]) : (TU.minEmitPower = 39.583333333333336, TU.maxEmitPower = 41.66666666666667, TU.dir1 = [1, 0, 0], TU.dir2 = [1, 0, 0]);
        return UU.createParticles(TU, {
          pos: eU.at
        })
      }
      disposeCloud(UU) {
        for (const eU of this.streams) {
          var jU;
          null === (jU = eU.particles) || void 0 === jU || jU.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(UU)
      }
    }

    function QW(UU, jU) {
      return [(UU[0] + jU[0]) / 2, (UU[1] + jU[1]) / 2, (UU[2] + jU[2]) / 2, .75 * UU[3]]
    }

    function CW(UU, jU, eU, nU, FU) {
      try {
        UU.playSound(jU, eU, nU, FU)
      } catch (OU) {
        console.error(OU)
      }
    }
    const mW = {
        capacity: 720,
        perS: 100
      },
      kW = {
        capacity: 320,
        perS: 44
      };
    class sW {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(UU, jU) {
        this.zone = {
          centre: [...UU.centre],
          r: UU.r,
          band: UU.band ? [UU.band[0], UU.band[1]] : void 0
        }, this.endsAt = jU
      }
      stop() {
        this.zone = null
      }
      OA(UU, jU) {
        const {
          baf2FalloutMs: eU,
          baf2FalloutAt: nU,
          baf2FalloutR: FU,
          baf2FalloutY: OU
        } = UU;
        eU > 0 && nU && void 0 !== FU ? this.start({
          centre: nU,
          r: FU,
          band: OU
        }, jU + eU) : this.stop()
      }
      perS(UU, jU, eU) {
        const nU = this.zone;
        if (!nU) return 0;
        const FU = this.endsAt - UU;
        return FU <= 0 ? (this.zone = null, 0) : nU.band && (jU[1] < nU.band[0] || jU[1] > nU.band[1]) || Math.hypot(jU[0] - nU.centre[0], jU[2] - nU.centre[2]) > nU.r ? 0 : eU.perS * Math.min(1, FU / 5e3)
      }
    }
    const bW = [5, 7],
      MW = [24, 8, 24],
      xW = .5,
      vW = 1 / .6,
      PW = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class dW {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WK.isMobile)();
        this.state = new sW, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(UU) {
          return UU ? kW : mW
        }(UU)
      }
      startFallout(UU, jU) {
        this.state.start(UU, jU)
      }
      stopFallout() {
        this.state.stop()
      }
      OA(UU) {
        this.state.OA(UU, performance.now())
      }
      onAfterRender(UU, jU) {
        var eU;
        const nU = performance.now(),
          FU = 0 === this.lastMs ? 0 : Math.min(nU - this.lastMs, 250) / 1e3;
        this.lastMs = nU;
        const OU = this.state.perS(nU, jU, this.tier);
        if (OU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + OU * FU, OU / 4);
        const pU = Math.floor(this.budget);
        if (pU < 1) return;
        this.budget -= pU;
        const KU = this.at;
        KU[0] = jU[0], KU[1] = jU[1] + 12, KU[2] = jU[2];
        const TU = null !== (eU = this.systems) && void 0 !== eU ? eU : this.create(UU, KU),
          wU = this.amounts;
        wU[0] = 0, wU[1] = 0;
        for (let qU = 0; qU < pU; qU++) wU[Math.random() < .3 ? 1 : 0]++;
        for (let qU = 0; qU < TU.length; qU++) wU[qU] > 0 && (TU[qU].moveTo(KU, MW), TU[qU].emit(wU[qU]))
      }
      dispose() {
        for (const jU of null !== (UU = this.systems) && void 0 !== UU ? UU : []) {
          var UU;
          jU.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(UU, jU) {
        return this.systems = PW.map((eU => {
          let {
            rgba: [nU, FU, OU, pU],
            share: KU
          } = eU;
          const TU = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * KU),
            minLifeTime: bW[0] / vW,
            maxLifeTime: bW[1] / vW,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [xW, -1, xW],
            colorGradients: [{
              timeFraction: 0,
              minColor: [nU, FU, OU, 0]
            }, {
              timeFraction: .15,
              minColor: [nU, FU, OU, pU]
            }, {
              timeFraction: .8,
              minColor: [nU, FU, OU, pU]
            }, {
              timeFraction: 1,
              minColor: [nU, FU, OU, 0]
            }],
            blendMode: zK.h.Standard
          };
          return UU.createParticles(TU, {
            pos: jU,
            half: MW
          })
        })), this.systems
      }
    }
    const Ua = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function ja(UU) {
      const jU = /\|rot(\d)/.exec(UU);
      return Ua[jU ? Number(jU[1]) : 1]
    }
    var ea = eU(778),
      na = eU(45933);
    const Fa = new Set(ea.o);

    function Oa(UU) {
      if (-2 !== UU.count) return null;
      const jU = vU(UU.item);
      return null !== jU && Fa.has(jU) ? jU : null
    }

    function pa(UU) {
      const {
        width: jU,
        height: eU
      } = (0, na.b)(UU).hitBoxDimensions;
      return .55 / Math.max(jU, eU)
    }

    function Ka(UU, jU, eU) {
      if (!eU) return !1;
      const nU = UU[0] + .5 - jU[0],
        FU = UU[1] + .5 - jU[1],
        OU = UU[2] + .5 - jU[2];
      return nU * nU + FU * FU + OU * OU <= 576
    }

    function Ta(UU, jU) {
      return Math.atan2(UU[0], UU[2]) + Math.PI + jU
    }

    function wa(UU, jU) {
      const eU = 2 * Math.PI;
      return (UU + eU * jU / 1e4) % eU
    }
    class qa {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = UU, this.now = jU, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = UU.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(UU, jU) {
        if (0 === this.farms.size) return;
        const eU = this.now(),
          nU = Number.isNaN(this.frameMs) ? 0 : Math.min(eU - this.frameMs, 100);
        this.frameMs = eU, eU - this.checkedMs >= 1e3 && (this.checkedMs = eU, this.check(UU, jU));
        for (const FU of this.farms.values()) FU.shown && FU.running && null !== FU.model && nU > 0 && (FU.spin = wa(FU.spin, nU), FU.model.setPose(FU.feet, Ta(FU.front, FU.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const UU of this.farms.values()) this.drop(UU);
        this.farms.clear()
      }
      sync() {
        const UU = new Set;
        for (const jU of this.labels.list()) {
          const eU = Oa(jU);
          if (null === eU) continue;
          UU.add(jU.key);
          const nU = this.farms.get(jU.key);
          if ((null === nU || void 0 === nU ? void 0 : nU.mob) === eU) continue;
          nU && this.drop(nU);
          const [FU, OU, pU] = jU.pos;
          this.farms.set(jU.key, {
            pos: jU.pos,
            feet: [FU + .5, OU + 1, pU + .5],
            mob: eU,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [jU, eU] of this.farms) UU.has(jU) || (this.drop(eU), this.farms.delete(jU));
        this.checkedMs = -1 / 0
      }
      check(UU, jU) {
        for (const eU of this.farms.values()) {
          const [nU, FU, OU] = eU.pos, pU = JJ(UU, eU.pos);
          null !== pU && He(pU) === CU && Ka(eU.pos, jU, "Air" === JJ(UU, [nU, FU + 1, OU])) ? (eU.running = pU.endsWith("|Running"), eU.front = ja(pU), null === eU.model && (eU.model = UU.createMobModel(eU.mob, pa(eU.mob)), null === eU.model) || (eU.model.setPose(eU.feet, Ta(eU.front, eU.spin)), eU.shown || (eU.model.setVisible(!0), eU.shown = !0))) : (eU.shown && null !== eU.model && eU.model.setVisible(!1), eU.shown = !1)
        }
      }
      drop(UU) {
        var jU;
        null === (jU = UU.model) || void 0 === jU || jU.dispose(), UU.model = null, UU.shown = !1
      }
    }
    class ua {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(UU) {
        var jU;
        this.island = UU.baf2ColIsland, this.islandSite = (jU = UU.baf2ColSite) && 8 === jU.length ? {
          spawnXZ: [jU[0], jU[1]],
          coreXZ: [jU[2], jU[3]],
          minXZ: [jU[4], jU[5]],
          maxXZ: [jU[6], jU[7]]
        } : null, this.views = UU.baf2ColList.map((UU => ({
          entry: qj(UU)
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
        var jU;
        return null === (jU = this.views.find((jU => {
          let {
            entry: eU
          } = jU;
          return eU.focus[0] === UU[0] && eU.focus[1] === UU[1] + 1 && eU.focus[2] === UU[2]
        }))) || void 0 === jU ? void 0 : jU.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(UU, jU) {
        return tT(this.entries(), UU, jU)
      }
      lookSource() {
        return {
          handles: UU => en(UU) >= 0 || nn(UU),
          line: (UU, jU) => this.lookLine(UU, jU),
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
    const Aa = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((UU => UU / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((UU => [UU, UU + 1, UU + 2, UU, UU + 2, UU + 3]))
    };

    function la(UU, jU, eU, nU, FU, OU, pU) {
      let KU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const TU = Math.cos(KU),
        wU = Math.sin(KU),
        qU = UU.positions.length / 3,
        {
          positions: uU,
          indices: AU
        } = Aa;
      for (let lU = 0; lU < uU.length; lU += 3) {
        const KU = uU[lU] * FU,
          qU = uU[lU + 2] * pU;
        UU.positions.push(jU + KU * TU + qU * wU, eU + uU[lU + 1] * OU, nU - KU * wU + qU * TU)
      }
      for (const lU of AU) UU.indices.push(qU + lU)
    }

    function Ja(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return jU < 1 ? {
        rgb: UU,
        alpha: jU
      } : {
        rgb: UU,
        alpha: 1,
        opaque: !0
      }
    }
    class Wa {
      constructor(UU, jU) {
        this.style = UU, this.perSource = jU, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(UU) {
        this.sources = UU, 0 === UU.length && (this.budget = 0)
      }
      yu(UU, jU, eU) {
        const nU = this.sources.length;
        if (0 !== nU) {
          var FU, OU;
          this.budget = Math.min(this.budget + (FU = nU, OU = this.perSource, Math.min(FU * OU, YT) * jU), 2);
          for (let jU = 0; jU < nU && this.budget >= 1; jU++) {
            const jU = this.sources[this.cursor % nU];
            this.cursor = (this.cursor + 1) % nU;
            if (!(Math.max(Math.abs(jU.x - eU[0]), Math.abs(jU.y - eU[1]), Math.abs(jU.z - eU[2])) > 32)) return this.puff(UU, jU), void this.budget--
          }
        }
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.dispose(), this.particles = null, this.sources = []
      }
      puff(UU, jU) {
        let {
          x: eU,
          y: nU,
          z: FU,
          h: OU,
          faces: pU
        } = jU;
        const KU = function(UU, jU, eU, nU, FU) {
            const [OU, pU, KU] = FU[Math.floor(Math.random() * FU.length)], TU = .04, wU = (UU, jU, eU) => UU > 0 ? jU + eU + TU : UU < 0 ? jU - TU : jU + .1, qU = (UU, jU, eU) => UU > 0 ? jU + eU + TU : UU < 0 ? jU - TU : jU + eU - .1, uU = [wU(OU, UU, 1), wU(pU, jU, nU), wU(KU, eU, 1)], AU = [qU(OU, UU, 1), qU(pU, jU, nU), qU(KU, eU, 1)];
            return {
              pos: [(uU[0] + AU[0]) / 2, (uU[1] + AU[1]) / 2, (uU[2] + AU[2]) / 2],
              half: [(AU[0] - uU[0]) / 2, (AU[1] - uU[1]) / 2, (AU[2] - uU[2]) / 2],
              out: [OU, pU, KU]
            }
          }(eU, nU, FU, OU, pU),
          {
            style: TU
          } = this,
          wU = this.particles ??= UU.createParticles(qW(TU, Math.ceil(TU.count * YT * TU.life[1]) + 4), KU);
        wU.moveTo(KU.pos, KU.half);
        const [qU, uU, AU] = KU.out, lU = TU.spread;
        wU.setDirections([qU - lU, .6 + uU, AU - lU], [qU + lU, 1 + uU, AU + lU]), wU.emit(TU.count)
      }
    }
    const aa = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class za {
      constructor() {
        this.green = new Wa(GT.green, ZT), this.pink = new Wa(GT.pink, rT), this.colliders = [], this.lastMs = 0
      }
      setSources(UU) {
        this.colliders = UU;
        const jU = [],
          eU = [];
        for (const nU of UU) {
          const [UU, FU, OU] = nU.focus;
          jU.push({
            x: UU,
            y: FU - 1,
            z: OU,
            h: 2,
            faces: aa
          });
          for (let jU = 0; jU < 4; jU++) {
            if (!nU.live[jU]) continue;
            const [UU, FU, OU] = pn(nU.focus, jU, xe.LASER_D), [pU, , KU] = On[jU], TU = aa.filter((UU => UU[0] !== pU || UU[2] !== KU || 0 !== UU[1]));
            eU.push({
              x: UU,
              y: FU,
              z: OU,
              h: 1,
              faces: TU
            })
          }
        }
        this.green.setSources(jU), this.pink.setSources(eU)
      }
      onAfterRender(UU) {
        const jU = performance.now(),
          eU = 0 === this.lastMs ? 0 : Math.min(jU - this.lastMs, 250) / 1e3;
        if (this.lastMs = jU, 0 === this.colliders.length || !UU.particlesEnabled()) return;
        const nU = UU.getCameraPosition();
        this.green.yu(UU, eU, nU), this.pink.yu(UU, eU, nU)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const fa = 1.04,
      ta = Ja([1, 120 / 255, 220 / 255]),
      Ha = Ja([1, .25, .25], .35);
    class Da {
      constructor(UU) {
        this.store = UU, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new za
      }
      onAfterRender(UU) {
        this.store.version() !== this.builtVersion && this.rebuild(UU);
        const jU = performance.now();
        for (const eU of this.beams) {
          const nU = 1 + .35 * Math.sin(jU / 700 * Math.PI * 2 + eU.phase);
          UU.setGameMesh(eU.mesh, {
            scale: [eU.alongX ? 1 : nU, nU, eU.alongX ? nU : 1]
          })
        }
        this.glow.onAfterRender(UU)
      }
      dispose(UU) {
        this.clear(UU), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(UU) {
        this.clear(UU), this.builtVersion = this.store.version();
        const jU = [];
        for (const {
            entry: eU
          }
          of this.store.colliders()) eU.on && eU.live.some(Boolean) && (this.addBeams(UU, eU), jU.push(eU)), eU.blockers.length > 0 && this.addMarkers(UU, eU);
        this.glow.setSources(jU)
      }
      addBeams(UU, jU) {
        const [eU, nU, FU] = jU.focus, OU = BT - .25, pU = (.25 + BT) / 2;
        for (let KU = 0; KU < 4; KU++) {
          if (!jU.live[KU]) continue;
          const [TU, , wU] = On[KU], qU = 0 !== TU, uU = {
            positions: [],
            indices: []
          };
          la(uU, 0, 0, 0, qU ? OU : .2, .2, qU ? .2 : OU);
          const AU = [eU + .5 + TU * pU, nU + .5, FU + .5 + wU * pU],
            lU = UU.createGameMesh(uU, ta, AU);
          this.meshes.push(lU), this.beams.push({
            mesh: lU,
            alongX: qU,
            phase: KU * Math.PI / 2
          })
        }
      }
      addMarkers(UU, jU) {
        const eU = jU.blockers[0],
          nU = {
            positions: [],
            indices: []
          };
        for (const [FU, OU, pU] of jU.blockers) la(nU, FU - eU[0] + .5, OU - eU[1] + .5, pU - eU[2] + .5, fa, fa, fa);
        this.meshes.push(UU.createGameMesh(nU, Ha, eU))
      }
      clear(UU) {
        for (const jU of this.meshes) UU.disposeGameMesh(jU);
        this.meshes = [], this.beams = []
      }
    }
    const Ra = [.56, .83, 1],
      La = [1, .73, .08],
      Sa = [1, .25, .25],
      ca = [.85, .85, .85],
      Na = [.3, .45, .6];

    function Xa(UU, jU, eU, nU) {
      let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const pU = FU / 2,
        KU = FU + OU;
      for (const TU of [-pU, pU])
        for (const FU of [-pU, pU]) la(UU, jU, eU + TU, nU + FU, KU, OU, OU), la(UU, jU + TU, eU, nU + FU, OU, KU, OU), la(UU, jU + TU, eU + FU, nU, OU, OU, KU)
    }

    function oa(UU) {
      return jU => UU.isBlockInLoadedChunk(jU[0], jU[1], jU[2]) && 0 === UU.getBlockId(jU[0], jU[1], jU[2])
    }

    function Ea(UU) {
      return UU.map((UU => {
        let {
          free: jU,
          blocked: eU,
          gaps: nU,
          supports: FU
        } = UU;
        return `${jU.join(";")}|${eU.join(";")}|${nU.join(";")}|${FU.join(";")}`
      })).join("/")
    }

    function Ba(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const OU = jU[0],
        pU = {
          positions: [],
          indices: []
        };
      for (const [KU, TU, wU] of jU) Xa(pU, KU - OU[0] + .5, TU - OU[1] + .5, wU - OU[2] + .5, nU, FU);
      return UU.createGameMesh(pU, eU, OU)
    }
    class Za {
      constructor(UU) {
        this.store = UU, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(UU, jU, eU) {
        var nU;
        const FU = null === (nU = UU.yV(jU)) || void 0 === nU ? void 0 : nU.name;
        if (FU !== Pe && FU !== ve) return void("" !== this.shownKey && this.show(UU, "", []));
        const OU = performance.now();
        if (OU - this.lastCheckMs >= 200 && (this.lastCheckMs = OU, FU === Pe ? this.check(UU, eU) : this.preview(UU, eU)), this.pulses.length > 0) {
          const jU = 1 + .12 * Math.sin(OU / 1e3 * 1.25 * Math.PI * 2),
            eU = [jU, jU, jU];
          for (const nU of this.pulses) UU.setGameMesh(nU, {
            scale: eU
          })
        }
      }
      dispose(UU) {
        this.clear(UU), this.shownKey = ""
      }
      check(UU, jU) {
        const eU = oa(UU),
          nU = [];
        for (const {
            entry: OU
          }
          of this.store.colliders()) {
          OU.focus.every(((UU, eU) => Math.abs(UU + .5 - jU[eU]) <= xe.GHOST_REACH)) && nU.push(ET(OU, eU))
        }
        const FU = Ea(nU);
        FU !== this.shownKey && this.show(UU, FU, nU)
      }
      preview(UU, jU) {
        const eU = UU.getTargetedBlock(),
          nU = eU ? [eU.fl[0], eU.fl[1], eU.fl[2]] : null,
          FU = null !== nU && nU.every(((UU, eU) => Math.abs(UU + .5 - jU[eU]) <= 8)),
          OU = this.store.site(),
          pU = FU && OU ? function(UU, jU, eU) {
            const nU = Fn(UU);
            if (!nU.every(jU)) return null;
            const FU = wn(UU, eU);
            return {
              column: nU,
              spots: ET({
                focus: nU[1],
                lasers: [!1, !1, !1, !1],
                open: FU,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, jU),
              fits: FU.filter(Boolean).length >= xe.MIN_SPOTS
            }
          }(nU, oa(UU), OU) : null,
          KU = pU ? [pU.spots] : [],
          TU = pU ? `preview ${nU.join(",")}|${pU.fits}|${Ea(KU)}` : "";
        var wU, qU;
        TU !== this.shownKey && this.show(UU, TU, KU, null !== (wU = null === pU || void 0 === pU ? void 0 : pU.column) && void 0 !== wU ? wU : [], null === (qU = null === pU || void 0 === pU ? void 0 : pU.fits) || void 0 === qU || qU)
      }
      show(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          FU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(UU), this.shownKey = jU, nU.length > 0 && this.meshes.push(Ba(UU, nU, Ja(FU ? ca : Sa)));
        for (const {
            free: OU,
            blocked: pU,
            gaps: KU,
            supports: TU
          }
          of eU) {
          for (const [jU, eU, nU] of OU) {
            const FU = {
              positions: [],
              indices: []
            };
            Xa(FU, 0, 0, 0);
            const OU = UU.createGameMesh(FU, Ja(Ra), [jU + .5, eU + .5, nU + .5]);
            this.meshes.push(OU), this.pulses.push(OU)
          }
          pU.length > 0 && this.meshes.push(Ba(UU, pU, Ja(La))), KU.length > 0 && this.meshes.push(Ba(UU, KU, Ja(Sa), 1.06, .07)), TU.length > 0 && this.meshes.push(Ba(UU, TU, Ja(Na)))
        }
      }
      clear(UU) {
        for (const jU of this.meshes) UU.disposeGameMesh(jU);
        this.meshes = [], this.pulses = []
      }
    }
    class ra {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(UU) {
        if (!UU.baf2TermOpen) return !1;
        UU.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [jU, eU] of UU.baf2TermItems) eU > 0 ? this.stored.set(jU, eU) : this.stored.delete(jU);
        if (UU.baf2TermHeld && (this.held = new Map(UU.baf2TermHeld)), this.pending = this.pending.filter((jU => jU.seq > UU.baf2TermAcked)), this.silos = UU.baf2TermSilos, this.readOnly = UU.baf2TermReadOnly, this.pocket = !0 === UU.baf2TermPocket, UU.baf2TermReset) this.resort();
        else {
          const UU = new Set(this.order);
          for (const jU of this.stored.keys()) UU.has(jU) || this.order.push(jU)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((UU, jU) => this.amount(jU) - this.amount(UU) || UU.localeCompare(jU))), this.changed()
      }
      take(UU, jU) {
        const eU = Kj(UU, this.amount(jU));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: jU,
          amount: eU,
          put: !1
        }), this.recents = [jU, ...this.recents.filter((UU => UU !== jU))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: UU,
          baf2TerminalItem: jU
        }
      }
      put(UU, jU) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: jU,
          amount: Kj(UU, this.heldAmount(jU)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: UU,
          baf2TerminalItem: jU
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
        var jU;
        let eU = null !== (jU = this.stored.get(UU)) && void 0 !== jU ? jU : 0;
        for (const nU of this.pending) nU.item === UU && (eU += nU.put ? nU.amount : -nU.amount);
        return Math.max(0, eU)
      }
      heldAmount(UU) {
        var jU;
        let eU = null !== (jU = this.held.get(UU)) && void 0 !== jU ? jU : 0;
        for (const nU of this.pending) nU.put && nU.item === UU && (eU -= nU.amount);
        return Math.max(0, eU)
      }
      heldItems() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((jU => jU === UU || this.heldAmount(jU) > 0))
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
    var Ya = eU(45899);
    const Ia = {
      isBlock: UU => void 0 !== XU.j[UU],
      harvestType: UU => {
        var jU;
        return null === (jU = XU.j[UU]) || void 0 === jU ? void 0 : jU.harvestType
      },
      harvestLevel: UU => {
        var jU;
        return null === (jU = XU.j[UU]) || void 0 === jU ? void 0 : jU.harvestLevel
      },
      dropsNothing: UU => {
        var jU;
        return null === (null === (jU = XU.j[UU]) || void 0 === jU ? void 0 : jU.drops)
      },
      displayName: UU => {
        var jU;
        return null === (jU = Yp.q[UU]) || void 0 === jU ? void 0 : jU.displayName
      },
      description: UU => {
        var jU;
        return null === (jU = Yp.q[UU]) || void 0 === jU ? void 0 : jU.description
      },
      harvests: UU => {
        var jU;
        return null === (jU = Yp.q[UU]) || void 0 === jU ? void 0 : jU.harvests
      },
      level: UU => {
        var jU;
        return null === (jU = Yp.q[UU]) || void 0 === jU ? void 0 : jU.level
      }
    };

    function Ga(UU, jU, eU) {
      return function(UU, jU, eU, nU) {
        var FU, OU;
        const pU = jU.split("|")[0],
          KU = UU.isBlock(jU) ? jU : UU.isBlock(pU) ? pU : null;
        if (null === KU || "rock" !== UU.harvestType(KU) || UU.dropsNothing(KU) && !Nn.has(pU)) return null;
        const TU = eU && "rock" === UU.harvests(eU) ? null !== (FU = UU.level(eU)) && void 0 !== FU ? FU : 0 : null,
          wU = null !== (OU = null !== nU && void 0 !== nU ? nU : UU.harvestLevel(KU)) && void 0 !== OU ? OU : 0;
        return (null !== TU ? wU <= TU : 0 === UU.harvestLevel(KU)) ? null : zn(UU, wU)
      }(Ia, UU, jU, eU)
    }

    function ha(UU, jU) {
      return function(UU, jU, eU) {
        if (jU === an[0]) return [(0, QU.kd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, QU.B.whiteUiText)];
        const nU = eU.split("|")[0],
          FU = UU.isBlock(nU) ? UU.displayName(nU) : void 0,
          OU = "string" === typeof FU ? FU : FU && "translationKey" in FU ? `$t(${FU.translationKey})` : nU;
        return [(0, QU.kd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: OU
          }
        }, QU.B.whiteUiText), (0, QU.kd)({
          translationKey: `item:${(0,QU.Fd)(jU)}`
        }, QU.B.yellowUiText)]
      }(Ia, UU, jU)
    }
    const Va = "buildAFactory2Game:";
    const ya = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ia(UU) {
      return UU.endsWith(" Ore")
    }
    const ga = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Qa = [],
      Ca = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: ga,
        plan: null,
        atomic: Qa
      },
      ma = "buildAFactory2Game:",
      ka = new Set(["Splitter", "Sorting Gate"]),
      sa = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class ba {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = UU, this.planAt = jU, this.tierOf = eU, this.Qq = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Ca, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(UU, jU, eU) {
        var nU, FU, OU;
        let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const KU = null !== (nU = null === (FU = UU.yV(jU)) || void 0 === FU ? void 0 : FU.name) && void 0 !== nU ? nU : null,
          TU = UU.isPlayerCrouching(jU),
          wU = 0 === eU ? null : this.resolve(UU, eU),
          qU = null !== wU && null !== pU && ka.has(wU.rootName) && function(UU, jU) {
            return sa.some((eU => {
              let [nU, FU] = eU;
              const OU = UU.getBlockId(jU[0] + nU, jU[1], jU[2] + FU);
              return 0 !== OU && "Express Belt" === UU.getMetaInfo(OU).rootName
            }))
          }(UU, pU),
          uU = this.updatePlan(0 === eU ? null : pU),
          AU = this.tierOf(),
          lU = null === pU ? null : (0, Ya.g)(eU),
          JU = null !== lU && null !== pU && (0, Ya.j)(function(UU) {
            return (jU, eU, nU) => UU.getBlockId(jU, eU, nU)
          }(UU), pU[0], pU[1], pU[2], lU),
          WU = this.readAfloat(UU, eU, pU);
        if (eU === this.Qq && JU === this.missesMaker && WU === this.afloat && KU === this.held && TU === this.crouching && qU === this.express && AU === this.tier && !uU && (!this.targetsLive || !this.liveMoved(pU))) return;
        this.Qq = eU, this.missesMaker = JU, this.afloat = WU, this.held = KU, this.crouching = TU, this.express = qU;
        const aU = qU && wU ? function(UU) {
          if (null === UU.info) return null;
          return UU.express ??= {
            ...UU.info,
            detail: `${ma}lookKeepsUpExpress`,
            detailItem: null
          }, UU.express
        }(wU) : null !== wU && JU && null !== lU ? this.besideMaker(wU, eU, lU) : null !== wU && WU ? this.hanging(wU) : null !== (OU = null === wU || void 0 === wU ? void 0 : wU.info) && void 0 !== OU ? OU : null;
        this.tier = AU;
        const zU = wU && aU ? function(UU, jU) {
          var eU, nU;
          const FU = XU.j[UU];
          if (!UU.endsWith(" Ore") || "rock" !== (null === FU || void 0 === FU ? void 0 : FU.harvestType) || 0 === FU.harvestLevel) return null;
          const OU = null !== (eU = FU.harvestLevel) && void 0 !== eU ? eU : 0,
            pU = jU ? Yp.q[jU] : void 0;
          if ("rock" === (null === pU || void 0 === pU ? void 0 : pU.harvests) && (null !== (nU = pU.level) && void 0 !== nU ? nU : 0) >= OU) return null;
          const KU = (TU = OU, zn(Ia, TU));
          var TU;
          if (null === KU) return null;
          const wU = (0, kF.e)(KU),
            qU = /^[AEIOU]/.test(KU) ? "An" : "";
          if ("rock" === (null === pU || void 0 === pU ? void 0 : pU.harvests) && jU) return {
            key: `${ma}lookToolTooWeak${qU}`,
            held: (0, kF.e)(jU),
            needed: wU
          };
          return {
            key: KU === an[0] ? `${ma}lookNeedAnyPickaxe` : `${ma}lookNeedPickaxe${qU}`,
            held: null,
            needed: wU
          }
        }(wU.rootName, KU) : null;
        this.targetsLive = !0 === (null === wU || void 0 === wU ? void 0 : wU.live) && null !== pU;
        let fU = null;
        this.targetsLive && wU && pU && this.live && (this.livePos[0] = pU[0], this.livePos[1] = pU[1], this.livePos[2] = pU[2], this.liveVersion = this.live.version(), fU = this.live.line(wU.rootName, pU));
        const tU = null === aU ? ga : function(UU, jU, eU) {
            const nU = function(UU, jU, eU) {
              const nU = Re(UU);
              if (null === nU) return null;
              const FU = `${Va}lookPortMode_${nU}`,
                OU = Bn(jU);
              if (OU && eU) return {
                mode: null,
                detail: FU,
                next: `${Va}lookWrenchPickUp`,
                nextState: null
              };
              const pU = Le(UU),
                KU = null === pU ? null : Re(pU);
              return null === KU ? {
                mode: null,
                detail: FU,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: FU,
                next: OU ? `${Va}lookWrenchNext` : `${Va}lookPortWrench`,
                nextState: `${Va}lookPortState_${KU}`
              }
            }(UU, jU, eU);
            if (null !== nU) return nU;
            const FU = sn(UU, jU, eU);
            return null === FU.mode && null === FU.next ? ga : FU
          }(UU.blockIdToBlockName(eU), KU, TU),
          HU = this.plan,
          DU = wU && aU ? this.rowsOf(wU.rootName, AU) : Qa,
          RU = this.snapshot;
        if (!(null === aU ? !RU.visible : RU.visible && aU === RU.info && (LU = zU, SU = RU.tool, LU === SU || null !== LU && null !== SU && LU.key === SU.key && LU.held === SU.held && LU.needed === SU.needed) && function(UU, jU) {
            return UU === jU || null !== UU && null !== jU && UU.key === jU.key && JSON.stringify([UU.params, UU.keys]) === JSON.stringify([jU.params, jU.keys])
          }(fU, RU.live) && function(UU, jU) {
            return UU.mode === jU.mode && UU.detail === jU.detail && UU.next === jU.next && UU.nextState === jU.nextState
          }(tU, RU.wrench) && cJ(HU, RU.plan) && DU === RU.atomic)) {
          var LU, SU;
          this.snapshot = null === aU ? {
            ...RU,
            visible: !1
          } : {
            info: aU,
            visible: !0,
            tool: zU,
            live: fU,
            wrench: tU,
            plan: HU,
            atomic: DU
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Ca, this.Qq = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(UU, jU, eU) {
        if (null === eU || 0 === jU || !KU() || !ia(this.resolve(UU, jU).rootName)) return !1;
        const nU = `${eU[0]},${eU[1]},${eU[2]},${jU}`,
          FU = performance.now();
        return nU === this.afloatKey && FU - this.afloatAt < Ma ? this.afloat : (this.afloatKey = nU, this.afloatAt = FU, function(UU, jU) {
          for (const [eU, nU, FU] of ya) {
            const OU = jU(UU[0] + eU, UU[1] + nU, UU[2] + FU);
            if (void 0 === OU || null !== OU && !ia(OU)) return !1
          }
          return !0
        }(eU, ((jU, eU, nU) => function(UU, jU, eU, nU) {
          if (!UU.isBlockInLoadedChunk(jU, eU, nU)) return;
          const FU = UU.getBlockId(jU, eU, nU);
          return 0 === FU ? null : UU.getMetaInfo(FU).rootName
        }(UU, jU, eU, nU))))
      }
      liveMoved(UU) {
        var jU;
        const {
          livePos: eU
        } = this;
        return null === UU || UU[0] !== eU[0] || UU[1] !== eU[1] || UU[2] !== eU[2] || (null === (jU = this.live) || void 0 === jU ? void 0 : jU.version()) !== this.liveVersion
      }
      updatePlan(UU) {
        const jU = null === UU ? "" : UU.join(","),
          eU = performance.now();
        if (jU === this.planPos && eU - this.planMs < 250) return !1;
        this.planPos = jU, this.planMs = eU;
        const nU = null === UU ? null : this.planAt([UU[0], UU[1], UU[2]]),
          FU = !cJ(nU, this.plan);
        return this.plan = nU, FU
      }
      besideMaker(UU, jU, eU) {
        let {
          info: nU
        } = UU;
        if (null === nU) return null;
        let FU = this.besideMakerById.get(jU);
        if (void 0 === FU) {
          const UU = "cryo" === eU ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          FU = {
            ...nU,
            detail: `${ma}${UU}`,
            detailItem: null
          }, this.besideMakerById.set(jU, FU)
        }
        return FU
      }
      hanging(UU) {
        let {
          info: jU,
          rootName: eU
        } = UU;
        if (null === jU) return null;
        let nU = this.afloatByRoot.get(eU);
        return void 0 === nU && (nU = {
          ...jU,
          detail: `${ma}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(eU, nU)), nU
      }
      rowsOf(UU, jU) {
        if (null === jU) return Qa;
        const eU = `${UU}|${jU}`;
        let nU = this.rowsByKey.get(eU);
        if (void 0 === nU) {
          const FU = function(UU, jU) {
            var eU;
            if (!(UU in Lj)) return [];
            const nU = null !== (eU = Sj[UU]) && void 0 !== eU ? eU : [],
              FU = new Map;
            for (const pU of oO(UU, jU))
              if ((nU.includes(pU) || XO(pU.output) && cO(pU.output) > nj(UU)) && cO(pU.output) <= jU) {
                var OU;
                const UU = null !== (OU = FU.get(pU.output)) && void 0 !== OU ? OU : [];
                UU.push(pU.input), FU.set(pU.output, UU)
              } return BO([...FU], (UU => {
              let [jU] = UU;
              return -cO(jU)
            })).map((UU => {
              let [jU, eU] = UU;
              return {
                output: jU,
                inputs: eU
              }
            }))
          }(UU, jU);
          nU = FU.length > 0 ? FU : Qa, this.rowsByKey.set(eU, nU)
        }
        return nU
      }
      resolve(UU, jU) {
        const {
          rootId: eU,
          rootName: nU
        } = UU.getMetaInfo(jU), FU = (0, Fe.l)(nU) ? jU : eU;
        let OU = this.byRootId.get(FU);
        const pU = KU();
        if (void 0 === OU || OU.nuclear !== pU) {
          var TU;
          const eU = function(UU) {
            return Sn(Ia, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU)
          }(nU, UU.blockIdToBlockName(jU));
          OU = {
            info: eU,
            rootName: nU,
            live: null !== eU && !0 === (null === (TU = this.live) || void 0 === TU ? void 0 : TU.handles(nU)),
            nuclear: pU
          }, this.byRootId.set(FU, OU)
        }
        return OU
      }
    }
    const Ma = 500;
    var xa = eU(42487);
    const va = (0, nU.memo)((function(UU) {
        var jU, eU;
        let {
          store: FU
        } = UU;
        const {
          t: OU
        } = (0, aF.P)(), [pU, KU] = (0, nU.useState)(null), {
          top: TU
        } = (0, xa.K)(pU), [wU, qU] = (0, nU.useState)((() => FU.get()));
        (0, nU.useEffect)((() => (qU(FU.get()), FU.subscribe((() => {
          qU(FU.get())
        })))), [FU]);
        const uU = null !== wU.info;
        (0, nU.useEffect)((() => {
          if (null === TU || !uU) return;
          const UU = document.documentElement;
          return UU.style.setProperty("--baf2-look-target-top", `${TU}px`), () => {
            UU.style.removeProperty("--baf2-look-target-top")
          }
        }), [TU, uU]);
        const {
          isTouchScreen: AU
        } = (0, KF.p)(["isTouchScreen"]), lU = (0, wF.i)().length > 0, {
          info: JU,
          tool: WU,
          live: aU,
          wrench: zU,
          atomic: fU
        } = wU, tU = wU.visible && !lU;
        if (null === JU) return null;
        const HU = null !== zU.detail ? OU(zU.detail) : null !== (jU = wU.plan) && void 0 !== jU && jU.ctrl ? OU("buildAFactory2Game:lookPlanCtrl") : null !== JU.detail ? OU(JU.detail, null === JU.detailItem ? void 0 : {
          item: OU(JU.detailItem)
        }) : null;
        return (0, AO.jsxs)("div", {
          ref: KU,
          className: AF()("Baf2LookTarget", {
            Visible: tU
          }),
          style: null === TU ? void 0 : {
            top: TU
          },
          "aria-hidden": !tU,
          children: [(0, AO.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: OU(JU.name)
          }), null !== wU.plan && (0, AO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: OU(wU.plan.key, {
              kind: OU(wU.plan.kindKey),
              w: String(wU.plan.w),
              h: String(wU.plan.h),
              d: String(wU.plan.d),
              count: String(wU.plan.count)
            })
          }), void 0 !== (null === (eU = wU.plan) || void 0 === eU ? void 0 : eU.why) && (0, AO.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: OU(wU.plan.why)
          }), null !== zU.mode && (0, AO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: OU(zU.mode)
          }), null !== WU ? (0, AO.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: OU(WU.key, {
              item: OU(WU.needed),
              held: null === WU.held ? "" : OU(WU.held)
            })
          }) : null !== aU ? (0, AO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: OU(aU.key, hT(OU, aU))
          }) : null !== HU && (0, AO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: HU
          }), fU.length > 0 && (0, AO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: OU("buildAFactory2Game:lookAtomicRecipes", {
              list: fU.map((UU => {
                let {
                  output: jU,
                  inputs: eU
                } = UU;
                const nU = eU.length > 1 ? ` ${OU("buildAFactory2Game:recipeMore",{count:String(eU.length-1)})}` : "";
                return `${OU((0,kF.e)(eU[0]))}${nU} \u2192 ${OU((0,kF.e)(jU))}`
              })).join(", ")
            })
          }), null !== zU.next && (0, AO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: OU(zU.next, {
              state: null === zU.nextState ? "" : OU(zU.nextState),
              use: OU(AU ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Pa = [],
      da = [
        [0, -1, 0]
      ];

    function Uz(UU) {
      const jU = [UU];
      for (let eU = 1; eU <= 4; eU++) eU > 1 && jU.push(`${UU}|meta|rot${eU}`), jU.push(`${UU}|meta|rot${eU}|Running`);
      return jU
    }

    function jz(UU, jU) {
      return [Math.floor(UU[0] / jU), Math.floor(UU[1] / jU), Math.floor(UU[2] / jU)]
    }

    function ez(UU, jU, eU) {
      return `${UU},${jU},${eU}`
    }

    function nz(UU) {
      const jU = UU.split("|")[0];
      if (!dj(jU)) return Pa;
      const eU = Lj[jU];
      if (mj(eU)) return da;
      const nU = ja(UU);
      return kj(eU) ? [
        [-nU[0], -nU[1], -nU[2]]
      ] : lF(eU) ? function(UU, jU) {
        const eU = UU[0] - 2 * jU[0],
          nU = UU[2] - 2 * jU[2],
          FU = [];
        for (let OU = -1; OU <= 1; OU++)
          for (let jU = -1; jU <= 1; jU++) FU.push([eU + OU, UU[1], nU + jU]);
        return FU
      }([0, 0, 0], nU) : Pa
    }
    const Fz = [.5, .5, .5],
      Oz = [.2, .8, .3],
      pz = [.45, 1, .5];
    class Kz {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(UU) {
        this.indexed = !0;
        for (const jU of zj)
          for (const eU of Uz(jU)) {
            const jU = UU.blockNameToBlockId(eU, !0),
              nU = nz(eU);
            null !== jU && nU.length > 0 && (this.offsetsList.push(nU), this.offsetsIndexById[jU] = this.offsetsList.length)
          }
      }
      onAfterRender(UU, jU) {
        this.indexed || this.index(UU);
        const eU = performance.now();
        if (eU - this.lastCheckMs < 100) return;
        this.lastCheckMs = eU, this.checks++;
        const nU = xl.g.ou,
          [FU, OU, pU] = jz(jU, nU);
        let KU = !1;
        const TU = [];
        let wU = 0;
        for (let qU = FU - 2; qU <= FU + 2; qU++)
          for (let jU = OU - 1; jU <= OU + 1; jU++)
            for (let FU = pU - 2; FU <= pU + 2; FU++) {
              const OU = wU++,
                pU = ez(qU, jU, FU),
                uU = UU.getChunkVersion(qU, jU, FU);
              let AU = this.chunks.get(pU);
              null !== uU ? (AU || (AU = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(pU, AU)), AU.seenAt = this.checks, AU.checkedVersion !== uU && (AU.checkedVersion = uU, KU = !0), AU.scannedVersion !== uU && eU - AU.scannedAt >= 500 && TU.push({
                slot: OU,
                entry: AU,
                origin: [qU * nU, jU * nU, FU * nU]
              })) : (KU ||= void 0 !== AU, this.chunks.delete(pU))
            }
        this.scanDue(UU, TU) && (KU = !0);
        for (const [qU, uU] of this.chunks) uU.seenAt !== this.checks && (KU ||= uU.machines.length > 0, this.chunks.delete(qU));
        for (const qU of this.chunks.values())
          for (const [jU, eU, nU] of qU.cellChunks)(Math.abs(jU - FU) > 2 || Math.abs(eU - OU) > 1 || Math.abs(nU - pU) > 2) && this.watchCellChunk(UU, jU, eU, nU) && (KU = !0);
        for (const [qU, uU] of this.cellChunks) uU.seenAt !== this.checks && this.cellChunks.delete(qU);
        KU && this.refresh(UU)
      }
      dispose(UU) {
        this.clearMeshes(UU), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(UU, jU) {
        const eU = Math.max(jU.findIndex((UU => {
          let {
            slot: jU
          } = UU;
          return jU >= this.scanFrom
        })), 0);
        let nU = 96;
        for (let FU = 0; FU < jU.length; FU++) {
          const {
            slot: OU,
            entry: pU,
            origin: KU
          } = jU[(eU + FU) % jU.length];
          if (nU -= this.scan(UU, pU, KU), nU <= 0) {
            this.scanFrom = OU + 1;
            break
          }
        }
        return jU.length > 0
      }
      scan(UU, jU, eU) {
        let [nU, FU, OU] = eU;
        const pU = xl.g.ou,
          KU = this.hits;
        KU.length = 0;
        const TU = UU.scanBlocks(nU, FU, OU, nU + pU, FU + pU, OU + pU, this.offsetsIndexById, KU),
          wU = [];
        for (let qU = 0; qU < KU.length; qU += 4) wU.push({
          pos: [KU[qU], KU[qU + 1], KU[qU + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[KU[qU + 3]] - 1]
        });
        return jU.machines = wU, jU.cellChunks = function(UU, jU) {
          const eU = new Set,
            nU = [];
          for (const {
              pos: FU,
              offsets: OU
            }
            of UU)
            for (const [UU, pU, KU] of OU) {
              const OU = jz([FU[0] + UU, FU[1] + pU, FU[2] + KU], jU),
                TU = ez(...OU);
              eU.has(TU) || (eU.add(TU), nU.push(OU))
            }
          return nU
        }(wU, pU), jU.scannedVersion = jU.checkedVersion, jU.scannedAt = performance.now(), Math.max(TU, 1)
      }
      watchCellChunk(UU, jU, eU, nU) {
        const FU = ez(jU, eU, nU),
          OU = UU.getChunkVersion(jU, eU, nU),
          pU = this.cellChunks.get(FU);
        return null === OU ? this.cellChunks.delete(FU) : (null === pU || void 0 === pU ? void 0 : pU.version) === OU ? (pU.seenAt = this.checks, !1) : (this.cellChunks.set(FU, {
          version: OU,
          seenAt: this.checks
        }), !0)
      }
      refresh(UU) {
        const jU = function(UU, jU) {
            const eU = new Set,
              nU = [];
            for (const {
                pos: FU,
                offsets: OU
              }
              of UU)
              for (const [UU, pU, KU] of OU) {
                const OU = FU[0] + UU,
                  TU = FU[1] + pU,
                  wU = FU[2] + KU,
                  qU = `${OU},${TU},${wU}`;
                eU.has(qU) || (eU.add(qU), jU(OU, TU, wU) && nU.push([OU, TU, wU]))
              }
            return nU
          }([...this.chunks.values()].flatMap((UU => UU.machines)), ((jU, eU, nU) => UU.isBlockInLoadedChunk(jU, eU, nU) && 0 === UU.getBlockId(jU, eU, nU))),
          eU = jU.join(";");
        eU !== this.shownKey && (this.shownKey = eU, this.clearMeshes(UU), jU.length > 0 && (this.meshes = [this.build(UU, jU, !1), this.build(UU, jU, !0)]))
      }
      build(UU, jU, eU) {
        const nU = jU[0],
          FU = [],
          OU = [];
        for (const [pU, KU, TU] of jU)(0, vl.e)(FU, OU, [pU - nU[0] + .5, KU - nU[1] + .5, TU - nU[2] + .5], Fz, eU);
        return UU.createGameMesh({
          positions: FU,
          indices: OU
        }, {
          rgb: eU ? pz : Oz,
          alpha: .4
        }, nU)
      }
      clearMeshes(UU) {
        for (const jU of this.meshes) UU.disposeGameMesh(jU);
        this.meshes = []
      }
    }
    const Tz = 1 / .6,
      wz = 200,
      qz = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      uz = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Az = 2 * Math.PI / 3;
    class lz {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qz;
        this.style = UU, this.particles = null, this.points = new Float32Array(800), this.budget = wz, this.lastMs = 0
      }
      static blade() {
        return new lz(uz)
      }
      OA(UU, jU) {
        const eU = Math.min(jU.arcStruck, jU.arcPoints.length);
        this.draw(UU, [jU.arcFrom, ...jU.arcPoints], jU.arcPoints.slice(0, eU))
      }
      onBlade(UU, jU) {
        const [eU, nU, FU] = jU.bladeCentre, [OU, pU] = jU.bladeFacing, KU = eU - 1.5 * OU, TU = FU - 1.5 * pU, wU = Math.atan2(pU, OU), qU = [];
        for (let uU = 0; uU <= 8; uU++) {
          const UU = wU - Az / 2 + Az * uU / 8;
          qU.push([KU + 2.5 * Math.cos(UU), nU, TU + 2.5 * Math.sin(UU)])
        }
        this.draw(UU, qU, jU.bladeStruck)
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
      }
      draw(UU, jU, eU) {
        if (!UU.particlesEnabled() || jU.length < 2) return;
        const nU = performance.now();
        this.budget = Math.min(wz, this.budget + (nU - this.lastMs) / 1e3 * wz), this.lastMs = nU;
        const FU = [];
        let OU = 0,
          pU = jU[0];
        for (const zU of jU.slice(1)) {
          const UU = Math.min(48, Math.round(Math.hypot(zU[0] - pU[0], zU[1] - pU[1], zU[2] - pU[2]) * this.style.perBlock));
          FU.push([pU, zU, UU]), OU += UU, pU = zU
        }
        const KU = eU.length;
        OU += 10 * KU;
        const TU = OU > this.budget ? this.budget / OU : 1;
        if (0 === OU || TU * OU < 1) return;
        const wU = jU[0],
          [qU, uU, AU] = wU,
          lU = this.points;
        let JU = 0;
        const WU = (UU, jU, eU, nU) => {
          const FU = 4 * JU;
          lU[FU] = UU - qU, lU[FU + 1] = jU - uU, lU[FU + 2] = eU - AU, lU[FU + 3] = nU, JU++
        };
        FU.forEach(((UU, jU) => {
          let [eU, nU, FU] = UU;
          const OU = Math.min(Math.floor(FU * TU), wz - JU),
            pU = Math.hypot(nU[0] - eU[0], nU[1] - eU[1], nU[2] - eU[2]),
            KU = 0 === jU && pU > 0 ? Math.min(.5, .1 * pU) / pU : 0;
          for (let TU = 0; TU < OU; TU++) {
            const UU = KU + (TU + .5) / OU * (1 - KU);
            WU(eU[0] + (nU[0] - eU[0]) * UU, eU[1] + (nU[1] - eU[1]) * UU, eU[2] + (nU[2] - eU[2]) * UU, .15)
          }
        }));
        const aU = Math.floor(10 * TU);
        for (let zU = 0; zU < KU; zU++) {
          const [UU, jU, nU] = eU[zU];
          for (let eU = 0; eU < aU && JU < wz; eU++) WU(UU, jU, nU, 2.5)
        }
        this.budget -= JU, this.particles ??= UU.createParticles(function(UU) {
          const [jU, eU] = UU.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: UU.life[0] / Tz,
            maxLifeTime: UU.life[1] / Tz,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [jU[0], jU[1], jU[2], 1],
              maxColor: [eU[0], eU[1], eU[2], 1]
            }, {
              timeFraction: 1,
              minColor: [jU[0], jU[1], jU[2], 0],
              maxColor: [eU[0], eU[1], eU[2], 0]
            }],
            blendMode: zK.h.Add
          }
        }(this.style), {
          pos: wU
        }), this.particles.emitPoints(wU, lU, JU)
      }
    }
    const Jz = new Set(["Sky Spring"]);

    function Wz(UU, jU, eU) {
      const nU = UU.split("|")[0];
      return "Air" !== jU || eU || ! function(UU) {
        const jU = UU.split("|")[0];
        return void 0 !== xj[jU] || Jz.has(jU)
      }(nU) ? null : UU
    }
    class az {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(UU) {
        const jU = UU - this.lastTapAt >= 300;
        return this.lastTapAt = UU, jU
      }
    }
    class zz {
      constructor() {
        this.presses = new az, this.predicted = null
      }
      tap(UU, jU) {
        const eU = this.presses.isNewPress(jU);
        return eU && (this.predicted = {
          station: UU,
          at: jU
        }), eU
      }
      consumeServerOpen(UU, jU) {
        const eU = this.predicted;
        return !(null === eU || eU.station !== UU || jU - eU.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class fz {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(UU, jU) {
        return UU && (this.thrustAt = jU), jU - this.thrustAt < 200
      }
    }
    const tz = [.1, .05, .1],
      Hz = {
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
        blendMode: zK.h.OneOne
      };
    class Dz {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new fz, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      OA(UU, jU) {
        for (const [eU, nU] of jU.baf2JetFlames) UU.isLocalPlayer(eU) || (nU ? this.lit.add(eU) : this.lit.delete(eU))
      }
      onAfterRender(UU, jU) {
        const eU = performance.now(),
          nU = this.hold.lit(this.selfThrusting(UU, jU), eU);
        for (const [FU, OU] of this.flames)(FU === jU ? nU : this.lit.has(FU)) || this.setEmitting(OU, !1), FU === jU || UU.getPositionView(FU) ? !OU.emitting && eU - OU.offAt >= 1300 && (OU.particles.stop(), this.flames.delete(FU)) : (OU.particles.dispose(), this.flames.delete(FU), this.lit.delete(FU));
        nU && this.draw(UU, jU, jU);
        for (const FU of this.lit) this.draw(UU, jU, FU)
      }
      dispose() {
        for (const UU of this.flames.values()) UU.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(UU, jU) {
        var eU;
        const nU = UU.getLocalPlayerMovement();
        return !!nU && (null !== (FU = {
          option: null !== (eU = UU.getClientOption(jU, "jumpHoldThrust")) && void 0 !== eU ? eU : null,
          jumping: nU.jumpHeld,
          onGround: nU.onGround,
          alive: UU.isAlive(jU)
        }).option && FU.option.maxUpSpeed >= 0 && FU.jumping && !FU.onGround && FU.alive);
        var FU
      }
      draw(UU, jU, eU) {
        var nU, FU;
        const OU = this.pos;
        if (!UU.readDrawnPosition(eU, OU)) return;
        const pU = UU.readDrawnPosition(jU, this.camera) ? this.camera : OU;
        if (!((OU[0] - pU[0]) ** 2 + (OU[1] - pU[1]) ** 2 + (OU[2] - pU[2]) ** 2 < 1600) || !UU.particlesEnabled()) {
          const UU = this.flames.get(eU);
          return void(UU && this.setEmitting(UU, !1))
        }
        const KU = null !== (nU = this.flames.get(eU)) && void 0 !== nU ? nU : this.create(UU, eU, OU),
          TU = null !== (FU = UU.getDrawnHeading(eU)) && void 0 !== FU ? FU : 0,
          wU = this.at;
        wU[0] = OU[0] - .35 * Math.sin(TU), wU[1] = OU[1] + 1.05, wU[2] = OU[2] - .35 * Math.cos(TU), KU.particles.moveTo(wU), this.setEmitting(KU, !0)
      }
      setEmitting(UU, jU) {
        UU.emitting !== jU && (UU.emitting = jU, jU || (UU.offAt = performance.now()), UU.particles.setEmitRate(jU ? 60 : 0))
      }
      create(UU, jU, eU) {
        const nU = {
          particles: UU.createParticles(Hz, {
            pos: eU,
            half: tz
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(jU, nU), nU
      }
    }

    function Rz(UU) {
      return "Reactor Frame" === se("reactor", UU)
    }

    function Lz(UU) {
      return Xe("reactor", UU) && !Rz(UU) && (UU.startsWith("Reactor Glass") || UU.startsWith("Reactor Port"))
    }
    const Sz = "baf2Goal";
    class cz {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [RF.m.subscribe("setDirectionArrow", (UU => {
          let {
            id: jU,
            position: eU
          } = UU;
          jU === Sz && (this.goal = eU, this.checkedAt = -1 / 0)
        })), RF.m.subscribe("clearDirectionArrow", (UU => {
          let {
            id: jU
          } = UU;
          null !== jU && jU !== Sz || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const UU of this.subs) RF.m.unsubscribe(UU)
      }
      sideOf(UU, jU, eU, nU) {
        const FU = this.goal;
        if (!FU) return 0;
        eU - this.checkedAt > 1e3 && (this.checkedAt = eU, this.open = function(UU, jU) {
          const [eU, nU, FU] = UU.map(Math.floor);
          if (!Lz(jU(eU, nU, FU))) return null;
          for (const [OU, pU] of [
              [1, 0],
              [0, 1]
            ]) {
            const UU = jU(eU + OU, nU, FU + pU),
              KU = jU(eU - OU, nU, FU - pU);
            if (Rz(KU) && Lz(UU)) return [OU, 0, pU];
            if (Rz(UU) && Lz(KU)) return [0 - OU, 0, 0 - pU]
          }
          return null
        }(FU, ((jU, eU, nU) => UU.blockIdToBlockName(UU.getBlockId(jU, eU, nU)))));
        const OU = this.open;
        if (!OU) return 0;
        const pU = nU(FU);
        if (Math.abs(pU.x - jU.x) > .05 || Math.abs(pU.y - jU.y) > .05) return 0;
        const KU = nU([FU[0] + OU[0], FU[1], FU[2] + OU[2]]).x - pU.x;
        return Math.abs(KU) < .3 ? 0 : KU > 0 ? 1 : -1
      }
    }
    class Nz {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new cz, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.ll = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.nD = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((UU => {
          for (const jU of UU) jU.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(jU.target, jU.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.ll || this.clear()
        }, window.addEventListener("resize", this.nD)
      }
      onAfterRender(UU, jU) {
        var eU;
        this.api = UU, this.project = null !== (eU = null === jU || void 0 === jU ? void 0 : jU.projectWorldPosToScreenPos) && void 0 !== eU ? eU : null, this.queued || this.ll || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.ll = !0;
        for (const UU of this.moved.keys()) UU.style.transform = "";
        this.moved.clear();
        for (const UU of this.sideLabels.keys()) UU.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.nD)
      }
      clear() {
        for (const OU of this.moved.keys()) OU.isConnected || this.moved.delete(OU);
        for (const OU of this.sideLabels.keys()) OU.isConnected || this.sideLabels.delete(OU);
        if (0 === this.arrows.length) return;
        const UU = performance.now(),
          jU = UU - this.refreshedAt > 1e3;
        jU && (this.refreshedAt = UU, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const eU = this.trackerBox(),
          nU = this.barsBox(),
          FU = this.toastBox(jU);
        (eU || nU || FU) && jU && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let OU = 0; OU < this.arrows.length; OU++) {
          const jU = this.arrows[OU];
          this.labelOffsets.set(jU, this.runLabelAside(jU, UU));
          const pU = (eU ? this.shiftLeftOf(jU, eU) : 0) || this.shiftOnScreen(jU),
            KU = Math.min(nU ? this.liftAbove(jU, nU, pU) : 0, FU ? this.liftAbove(jU, FU, pU) : 0),
            TU = this.moved.get(jU);
          if (0 !== pU || 0 !== KU) {
            const UU = 0 === KU ? `translateX(${pU}px)` : `translate(${pU}px, ${KU}px)`;
            TU !== UU && (jU.style.transform = UU, this.moved.set(jU, UU))
          } else void 0 !== TU && (jU.style.transform = "", this.moved.delete(jU))
        }
      }
      trackerBox() {
        var UU, jU;
        const eU = null !== (UU = this.tracker) && void 0 !== UU && UU.isConnected ? this.tracker : null !== (jU = this.trackers[0]) && void 0 !== jU ? jU : null;
        if (eU !== this.tracker && this.watch(eU), this.boxStale && eU) {
          var nU, FU, OU;
          this.boxStale = !1;
          const UU = eU.closest(".NoRoom") ? null : eU.getBoundingClientRect(),
            jU = UU && UU.width > 0 ? null === (nU = this.hud) || void 0 === nU ? void 0 : nU.getBoundingClientRect() : void 0,
            pU = UU && jU ? Math.max(UU.top, jU.top) : null !== (FU = null === UU || void 0 === UU ? void 0 : UU.top) && void 0 !== FU ? FU : 0,
            KU = UU && jU ? Math.min(UU.bottom, jU.bottom) : null !== (OU = null === UU || void 0 === UU ? void 0 : UU.bottom) && void 0 !== OU ? OU : 0;
          this.box = UU && UU.width > 0 && KU > pU ? {
            left: UU.left,
            top: pU,
            right: UU.right,
            bottom: KU
          } : null
        }
        return eU ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var UU;
          this.barsStale = !1;
          const jU = null === (UU = this.statBars[0]) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
          this.bars = jU && jU.width > 0 && jU.height > 0 ? {
            left: jU.left,
            top: jU.top,
            right: jU.right,
            bottom: jU.bottom
          } : null
        }
        return this.bars
      }
      toastBox(UU) {
        var jU;
        const eU = null !== (jU = this.toasts[0]) && void 0 !== jU ? jU : null;
        if (eU !== this.toastEl || UU && eU) {
          this.toastEl = eU;
          const UU = null === eU || void 0 === eU ? void 0 : eU.getBoundingClientRect();
          this.toast = UU && UU.width > 0 && UU.height > 0 ? {
            left: UU.left,
            top: UU.top,
            right: UU.right,
            bottom: UU.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(UU, jU, eU) {
        var nU;
        const FU = this.anchorOf(UU);
        if (!FU) return 0;
        const OU = FU.x + eU + (null !== (nU = this.labelOffsets.get(UU)) && void 0 !== nU ? nU : 0),
          {
            halfWidth: pU,
            labelled: KU
          } = this.extentOf(UU),
          TU = FU.y + this.em * (KU ? 6.2 : 3);
        return TU < jU.top - 6 || OU + pU < jU.left - 6 || OU - pU > jU.right + 6 ? 0 : jU.top - 6 - TU
      }
      watch(UU) {
        var jU, eU;
        this.tracker && this.sizes.unobserve(this.tracker), null === (jU = this.hud) || void 0 === jU || jU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = UU, this.hud = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.closest(".Baf2QuestHud")) && void 0 !== eU ? eU : null, this.box = null, this.boxStale = !0, UU && this.sizes.observe(UU), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(UU, jU) {
        var eU;
        const nU = this.anchorOf(UU);
        if (!nU) return 0;
        const {
          y: FU
        } = nU, OU = nU.x + (null !== (eU = this.labelOffsets.get(UU)) && void 0 !== eU ? eU : 0), pU = this.em, {
          halfWidth: KU,
          labelled: TU
        } = this.extentOf(UU), wU = FU - pU, qU = OU + KU;
        return FU + pU * (TU ? 6.2 : 3) < jU.top || wU > jU.bottom || qU < jU.left - 6 || OU - KU > jU.right ? 0 : Math.max(jU.left - 6 - qU, 6 - (OU - KU))
      }
      shiftOnScreen(UU) {
        var jU;
        const eU = this.anchorOf(UU);
        if (!eU) return 0;
        const {
          halfWidth: nU
        } = this.extentOf(UU), FU = eU.x + (null !== (jU = this.labelOffsets.get(UU)) && void 0 !== jU ? jU : 0), OU = FU + nU - (this.innerWidth - 6);
        return OU > 0 ? -OU : Math.max(0, 6 - (FU - nU))
      }
      runLabelAside(UU, jU) {
        var eU;
        let nU = null;
        for (let pU = 0; pU < UU.children.length; pU++) UU.children[pU].classList.contains("DirectionArrowLabel") && (nU = UU.children[pU]);
        if (!nU) return 0;
        const FU = UU.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(UU) : null,
          OU = (FU && this.api ? this.side.sideOf(this.api, {
            x: FU.x / this.innerWidth * 100,
            y: FU.y / this.innerHeight * 100
          }, jU, this.project) : 0) * this.halfWidthOf(nU);
        return OU !== (null !== (eU = this.sideLabels.get(nU)) && void 0 !== eU ? eU : 0) && (nU.style.transform = 0 === OU ? "" : `translateX(-50%) translateX(${OU}px)`, 0 === OU ? this.sideLabels.delete(nU) : this.sideLabels.set(nU, OU)), OU
      }
      extentOf(UU) {
        let jU = this.em,
          eU = !1;
        for (let nU = 0; nU < UU.children.length; nU++) {
          const FU = UU.children[nU],
            OU = FU.classList.contains("DirectionArrowLabel");
          eU ||= OU, (OU || FU.classList.contains("DirectionArrowDistance")) && (jU = Math.max(jU, this.halfWidthOf(FU)))
        }
        return {
          halfWidth: jU,
          labelled: eU
        }
      }
      halfWidthOf(UU) {
        let jU = this.halfWidths.get(UU);
        return void 0 === jU && (jU = UU.offsetWidth / 2, this.halfWidths.set(UU, jU), this.sizes.observe(UU), this.labels.add(UU)), jU
      }
      forgetGoneLabels() {
        for (const UU of this.labels) UU.isConnected || (this.sizes.unobserve(UU), this.halfWidths.delete(UU), this.labels.delete(UU))
      }
      anchorOf(UU) {
        const jU = UU.style.translate,
          eU = this.anchors.get(UU);
        if (eU && eU.translate === jU && eU.innerWidth === this.innerWidth && eU.innerHeight === this.innerHeight) return eU;
        const nU = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(jU);
        if (!nU) return null;
        const FU = {
          translate: jU,
          x: parseFloat(nU[1]) / 100 * this.innerWidth,
          y: parseFloat(nU[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(UU, FU), FU
      }
    }
    const Xz = "Baf2ArrowText";

    function oz(UU, jU) {
      const eU = UU.rows.find((UU => UU.current));
      return EU(UU.tutorial) && null !== eU && void 0 !== eU && eU.item && YF(eU) && cU(eU.item).includes(jU) ? eU.item : null
    }
    const Ez = new class {
      constructor(UU) {
        this.select = UU, this.picks = new Map
      }
      open(UU, jU, eU) {
        const nU = oz(jU, UU);
        null !== nU && this.Jl(UU, nU, eU)
      }
      follow(UU, jU) {
        if (KU())
          for (const [eU, {
              item: nU,
              had: FU
            }] of this.picks) {
            const OU = oz(UU, eU);
            OU !== nU && (null !== OU && jU(nU) > FU ? this.Jl(eU, OU, jU) : this.picks.delete(eU))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Jl(UU, jU, eU) {
        this.picks.set(UU, {
          item: jU,
          had: eU(jU)
        }), this.select(UU, jU)
      }
    }(LF.p);

    function Bz(UU) {
      return jU => {
        let eU = 0;
        for (const nU of UU.getInventoryItems())(null === nU || void 0 === nU ? void 0 : nU.name) === jU && (eU += null === nU.amount ? 1 : Math.max(nU.amount, 0));
        return eU
      }
    }

    function Zz(UU, jU, eU, nU) {
      var FU;
      UU.getClientOption(jU, "canCraft") && "inventory" !== (null === (FU = wF.d.topDialog()) || void 0 === FU ? void 0 : FU.menu) && (Ez.open(eU, nU.get(), Bz(UU)), wF.d.toggleDialog("inventory", eU))
    }
    let rz = null,
      Yz = !1;

    function Iz(UU) {
      const jU = (0, uO.b)();
      UU === rz && jU === Yz || (rz = UU, Yz = jU, (0, LF.s)(function(UU, jU) {
        const eU = new Map;
        for (let nU = UU + 1; nU <= FU.length; nU++) {
          const FU = ZO(nU, UU, jU);
          if (FU)
            for (const jU of zU(nU).unlocks) eU.set(jU, {
              ...FU,
              stepsAway: nU - UU
            })
        }
        return eU
      }(UU, jU)))
    }

    function Gz() {
      return (0, LF.w)(BO(Object.keys(SU), cO)), () => {
        (0, LF.w)([])
      }
    }

    function hz(UU, jU, eU) {
      var nU, FU;
      const OU = UU.getTargetedBlock();
      if (!OU || ! function(UU, jU, eU) {
          if ("Chest" !== jU) return !1;
          const nU = UU.split("|")[0];
          if (!dj(nU) || 0 === Lj[nU].outputSlots.length) return !1;
          const FU = ja(UU);
          return eU[0] === FU[0] && eU[1] === FU[1] && eU[2] === FU[2]
        }(eU, null === (nU = UU.yV(jU)) || void 0 === nU ? void 0 : nU.name, OU.normal)) return !1;
      const [pU, KU, TU] = OU.fl, wU = UU.getBlockId(pU, KU, TU);
      return 0 === wU || !0 === (null === (FU = XU.j[wU]) || void 0 === FU ? void 0 : FU.canBePlacedOver)
    }
    var Vz = eU(13544);
    const yz = new Set(Oe.e);
    class iz {
      constructor(UU) {
        this.toasts = UU, this.lastAt = -1 / 0
      }
      onAltAction(UU, jU, eU) {
        const nU = UU.getTargetedBlock();
        if (!nU || function(UU) {
            const jU = UU.split("|")[0];
            return dj(jU) || null !== Jn(jU) || RU(jU) || Oe.e.includes(jU)
          }(eU) && !yz.has(eU.split("|")[0])) return;
        const FU = UU.yV(jU);
        if (!FU || !yz.has(FU.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const OU = FU.typeObj.id,
          [pU, KU, TU] = nU.fl,
          wU = UU.getBlockId(pU, KU, TU),
          qU = XU.j[wU];
        (0 === wU || null !== qU && void 0 !== qU && qU.FA || null !== qU && void 0 !== qU && qU.canBePlacedOver) && UU.isSolidToPlayerBlockId(OU) && UU.canModifyBlockAt(pU, KU, TU) && UU.gjU(pU, KU, TU, OU) && !UU.gjU(pU, KU, TU, OU, jU) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, QU.kd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, QU.B.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class gz {
      constructor(UU) {
        this.show = UU, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(UU, jU, eU) {
        var nU;
        if (!jU) return this.started = null, void this.gatedThisHold.clear();
        if (!UU) return void(this.started = null);
        const FU = `${UU.x},${UU.y},${UU.z},${UU.held}`;
        if (FU === this.started) return;
        this.started = FU;
        const OU = cn(UU.y) ? Ga(UU.block, UU.held, UU.level) : null;
        if (null === OU || this.gatedThisHold.has(FU)) return;
        this.gatedThisHold.add(FU);
        const pU = UU.block.split("|")[0];
        eU - (null !== (nU = this.hintedAt.get(pU)) && void 0 !== nU ? nU : -1 / 0) < 5e3 || (this.hintedAt.set(pU, eU), this.show({
          baf2ToastText: ha(OU, UU.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Qz = eU(32);

    function Cz(UU, jU) {
      const eU = [...UU.baf2CoreBankPaused];
      for (const [FU] of UU.baf2CoreBanked) eU.push(FU);
      for (const pU of FU) {
        for (const {
            item: UU
          }
          of pU.cost) eU.push(UU);
        for (const UU of pU.newDeposits) eU.push(UU.block);
        for (const UU of pU.unlocks) eU.push(UU, NU(UU));
        pU.reward && eU.push(pU.reward);
        for (const {
            item: UU
          }
          of null !== (nU = null === (OU = pU.charge) || void 0 === OU ? void 0 : OU.items) && void 0 !== nU ? nU : []) {
          var nU, OU;
          eU.push(UU)
        }
      }
      return {
        message: UU,
        itemNames: jU([...new Set(eU)])
      }
    }
    const mz = "baf2MultiblockGuide";
    const kz = new Map;
    const sz = function(UU, jU, eU, FU) {
      let {
        localPlayerId: OU
      } = FU;
      const pU = new dp,
        KU = new hA,
        wU = new mA,
        qU = new QA(wU),
        uU = (UU, jU) => {
          jU ? qU.observe(UU) : qU.unobserve(UU)
        },
        AU = new gA,
        lU = new sA(uU),
        JU = UU => lU.covers(UU),
        WU = new Al;
      let aU;
      const zU = new Hp(((UU, jU) => {
          aU.sendMessageToServer(UU, jU)
        })),
        fU = () => {
          zU.send("baf2QuestBookRequest", null)
        },
        HU = UU => {
          zU.send(BU, UU)
        },
        DU = UU => function(UU, jU, eU) {
          const nU = {};
          for (const FU of eU) {
            let eU = kz.get(FU);
            void 0 === eU && (eU = UU.getItemStat(jU, FU, "displayName"), kz.set(FU, eU)), nU[FU] = eU
          }
          return nU
        }(aU, OU, UU),
        LU = new oF(fU),
        SU = new Nl((() => KF.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        cU = new pq(zU, LU, SU),
        NU = new Zl,
        oU = new iz(SU),
        EU = new gz((UU => {
          SU.show(UU, UU.baf2ToastMs)
        })),
        rU = new gl(uU),
        YU = new qa(rU),
        IU = new Ap,
        GU = new ra,
        hU = new hp,
        VU = new Ml({
          read: () => !1 !== Qz.g.getItem(mz),
          write: UU => {
            Qz.g.setItem(mz, UU)
          }
        }),
        yU = new tJ(VU),
        iU = new RJ(VU),
        gU = new CJ(VU, (UU => function(UU, jU) {
          const eU = IK(jU.w, jU.h, jU.d),
            nU = new Uint8Array(eU);
          for (let FU = 0; FU < eU; FU++) {
            const eU = JJ(UU, ge(jU, ke(jU, FU)));
            nU[FU] = null === eU ? 0 : BK(eU)
          }
          return nU
        }(aU, UU)), HU),
        mU = new mJ(VU, HU),
        kU = new gJ,
        sU = (UU, jU) => {
          let [eU, nU, FU] = UU;
          kU.answered(jU) || SU.show({
            baf2ToastText: [(0, QU.kd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: eU,
                h: nU,
                d: FU
              }
            }, QU.B.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      gU.onSizeNotTaken(sU), mU.onSizeNotTaken(sU);
      const bU = new MJ,
        MU = new XW(VU),
        PU = new EW,
        dU = new gW(PU),
        Uj = new dW,
        ej = new ua,
        nj = new Da(ej),
        Fj = new Za(ej),
        Kj = ej.lookSource(),
        Tj = new ba({
          handles: UU => Kj.handles(UU) || UU === CU,
          line: (UU, jU) => UU === CU ? function(UU, jU, eU) {
            var nU;
            const FU = vU(null === (nU = jU.at(eU)) || void 0 === nU ? void 0 : nU.item);
            return null === FU ? {
              key: `${ma}lookFarmEmpty`
            } : {
              key: UU.blockIdToBlockName(UU.getBlockId(eU[0], eU[1], eU[2])).endsWith("|Running") ? `${ma}lookFarmRunning` : `${ma}lookFarmWaiting`,
              keys: {
                mob: xU(FU)
              }
            }
          }(aU, rU, jU) : Kj.line(UU, jU),
          version: () => Kj.version() + rU.version()
        }, (UU => SJ(VU.all(), UU, (UU => JJ(aU, UU)))), (() => LU.get().tier)),
        wj = new AW,
        qj = new Kz,
        Aj = new lz,
        lj = lz.blade(),
        Jj = new Dz,
        Wj = new Il,
        aj = new Nz,
        fj = new zz,
        tj = new az;
      let Hj = -1 / 0,
        Dj = -1 / 0,
        Rj = -1 / 0;
      const Sj = () => {
          zU.send(jj, {
            baf2IslandsAction: "close"
          }), Rj = Date.now()
        },
        cj = [];

      function Nj(UU) {
        var jU, eU, nU, FU, OU, pU, TU;
        "core" === (null === (jU = KU.get()) || void 0 === jU ? void 0 : jU.kind) && "core" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && zU.send(tU, {
          baf2CoreAction: "close"
        }), "power" === (null === (eU = KU.get()) || void 0 === eU ? void 0 : eU.kind) && "power" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && zU.send("baf2PowerClose", null), "water" === (null === (nU = KU.get()) || void 0 === nU ? void 0 : nU.kind) && "water" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && zU.send(Oj.C, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (FU = KU.get()) || void 0 === FU ? void 0 : FU.kind) && "terminal" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && zU.send(pj, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (OU = KU.get()) || void 0 === OU ? void 0 : OU.kind) && "islands" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && Sj();
        const wU = ej.getStatus();
        "collider" === (null === (pU = KU.get()) || void 0 === pU ? void 0 : pU.kind) && "collider" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && wU && zU.send(uj, {
          baf2ColAt: wU.baf2ColAt,
          baf2ColAction: "close"
        });
        const qU = UU => "reactor" === UU || "battery" === UU;
        if (qU(null === (TU = KU.get()) || void 0 === TU ? void 0 : TU.kind) && !qU(null === UU || void 0 === UU ? void 0 : UU.kind)) {
          var uU, AU, lU;
          const UU = "reactor" === (null === (uU = KU.get()) || void 0 === uU ? void 0 : uU.kind) ? null === (AU = gU.get()) || void 0 === AU ? void 0 : AU.status.baf2RxAt : null === (lU = mU.get()) || void 0 === lU ? void 0 : lU.status.baf2BatAt;
          UU && HU(ZU(UU, "close"))
        }
        "quests" === (null === UU || void 0 === UU ? void 0 : UU.kind) && fU(), KU.set(UU), null === UU && NU.release()
      }

      function Xj() {
        (0, pF.m)(), Nj(null)
      }
      let oj = new Set,
        Ej = !1;
      const Bj = {
        onCreate: UU => {
          aU = UU, aU.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const jU of zj) {
            const UU = Lj[jU].inputSlots ? JK(pU) : uK(jU, pU, IU, zU);
            cj.push((0, FF.d)(jU, UU))
          }
          cj.push((0, pF.K)((0, nU.createElement)(nU.Fragment, null, (0, nU.createElement)(xA, {
            controller: lU
          }), (0, nU.createElement)(ml, {
            store: rU
          }), (0, nU.createElement)(va, {
            store: Tj
          }), (0, nU.createElement)(Sl, {
            store: LU
          }), (0, nU.createElement)(El, {
            store: SU
          }), (0, nU.createElement)(rl, {
            store: NU
          }), (0, nU.createElement)(hl, {
            store: Wj
          }), (0, nU.createElement)(bJ, {
            store: bU
          }), (0, nU.createElement)(BW, {
            store: PU
          })), {
            content: (0, nU.createElement)(VA, {
              requests: zU,
              store: KU,
              power: IU,
              water: hU,
              reactor: gU,
              battery: mU,
              collider: ej,
              terminal: GU,
              quests: LU,
              tutorial: cU,
              close: pF.n,
              leave: () => {
                NU.dropHeld(), (0, pF.m)()
              },
              askIslands: () => {
                Rj = -1 / 0, Hj = Date.now(), zU.send(jj, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, pF.m)(), wF.d.openPage(je.q.SOCIAL)
              },
              showCore: UU => {
                Nj({
                  kind: "core",
                  core: UU
                }), zU.send(tU, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Nj(null)
            }
          })), cj.push((0, OF.s)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Nj({
                kind: "quests"
              }), (0, pF.A)()
            }
          })), cj.push(function(UU, jU) {
            let eU = null,
              nU = () => {};
            const FU = jU => {
              var FU;
              let {
                tutorial: OU,
                tutorialKnown: pU
              } = jU;
              (null === (FU = eU) || void 0 === FU ? void 0 : FU.tutorial) === OU && eU.tutorialKnown === pU || (eU = {
                tutorial: OU,
                tutorialKnown: pU
              }, nU = (0, OF.s)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Fq[OU],
                icon: {
                  kind: "icon",
                  name: nq[OU]
                },
                iconOnly: !0,
                disabled: !pU,
                className: "Baf2TutorialButton",
                onClick: () => {
                  UU.next()
                }
              }))
            };
            FU(jU.get());
            const OU = RF.m.subscribe(cF, FU);
            return () => {
              RF.m.unsubscribe(OU), nU()
            }
          }(cU, LU)), Ej = !1, cj.push((0, uO.h)((() => {
            null !== rz && Iz(rz)
          }))), cj.push(Gz()), cj.push(CF()), cj.push(function(UU) {
            const jU = Bz(UU),
              eU = RF.m.subscribe(cF, (UU => {
                Ez.follow(UU, jU)
              }));
            return () => {
              RF.m.unsubscribe(eU), Ez.clear()
            }
          }(aU)), cj.push(function() {
            const UU = document.documentElement,
              jU = (0, Jl.e)(".InvenBodyRight", [], (() => {
                const jU = document.querySelector(".InvenBodyRight");
                jU && UU.style.setProperty("--baf2-backpack-width", `${jU.offsetWidth}px`)
              }));
            return () => {
              jU(), UU.style.removeProperty("--baf2-backpack-width")
            }
          }()), cj.push(function() {
            const UU = document.documentElement;
            return UU.classList.add(Xz), () => {
              UU.classList.remove(Xz)
            }
          }()), cj.push((() => {
            qU.dispose(), wU.dispose()
          })), WU.start(aU), cj.push((() => {
            WU.dispose(), Jj.dispose(), YU.dispose()
          }))
        },
        onClose: () => {
          (0, LF.t)([]), gF = null, iF = new Set, rz = null, (0, LF.s)(new Map), kz.clear();
          for (const UU of cj) UU();
          LU.dispose(), Tj.dispose(), SU.dispose(), NU.dispose(), wj.dispose(), qj.dispose(aU), yU.dispose(aU), iU.dispose(aU), MU.dispose(aU), dU.dispose(aU), PU.dispose(), Uj.dispose(), VU.dispose(), gU.dispose(), mU.dispose(), bU.dispose(), Aj.dispose(), lj.dispose(), Wj.dispose(), nj.dispose(aU), Fj.dispose(aU), ej.dispose(), aj.dispose()
        },
        onAfterRender: (UU, jU) => {
          var eU, nU, FU;
          try {
            WU.onAfterRender(jU)
          } catch (wU) {
            console.error("Error drawing BAF2 belt items", wU)
          }
          try {
            Jj.onAfterRender(aU, OU)
          } catch (wU) {
            console.error("Error drawing BAF2 jet flames", wU)
          }
          Ej || (Ej = !0, zU.send("baf2ClientReady", null));
          const pU = aU.getPositionView(OU);
          lU.onAfterRender(jU, pU, AU), rU.onAfterRender(jU, pU, AU, JU), qU.run(AU), wj.onAfterRender(aU, pU), qj.onAfterRender(aU, pU), YU.onAfterRender(aU, pU), yU.onAfterRender(aU, pU), iU.onAfterRender(aU, OU, pU), MU.onAfterRender(aU, OU, pU), dU.onAfterRender(aU, OU), Uj.onAfterRender(aU, pU), LU.onPlayerY(pU[1]), nj.onAfterRender(aU), Fj.onAfterRender(aU, OU, pU);
          const TU = aU.getTargetedBlock();
          Tj.onAfterRender(aU, OU, null !== (eU = null === TU || void 0 === TU ? void 0 : TU.Gy) && void 0 !== eU ? eU : 0, null !== (nU = null === TU || void 0 === TU ? void 0 : TU.position) && void 0 !== nU ? nU : null), aj.onAfterRender(aU, jU), EU.onMining(function(UU, jU) {
            var eU, nU;
            const FU = UU.getMiningBlock();
            if (!FU) return null;
            const OU = (0, XU.f)(UU.getBlockId(FU[0], FU[1], FU[2])),
              pU = null !== (eU = null === (nU = UU.yV(jU)) || void 0 === nU ? void 0 : nU.name) && void 0 !== eU ? eU : null,
              KU = UU.getItemStat(jU, OU.split("|")[0], "harvestLevel");
            return {
              block: OU,
              x: FU[0],
              y: FU[1],
              z: FU[2],
              held: pU,
              level: KU
            }
          }(aU, OU), aU.isMining(), performance.now()), "dropMap" === (null === (FU = KU.get()) || void 0 === FU ? void 0 : FU.kind) && cn(pU[1]) && Xj()
        },
        onPlayerChangeBlock: (UU, jU, eU, nU, FU, pU) => {
          UU === OU && function(UU, jU, eU, nU, FU, OU, pU) {
            const KU = Wz(OU, pU, UU.isPlayerCrouching(jU));
            if (null === KU) return;
            if (UU.qA(eU, nU, FU, KU), !UU.getClientOption(jU, "canPickUpItems")) return;
            const TU = xj[KU.split("|")[0]];
            var wU, qU, uU;
            void 0 !== TU && (wU = UU.getInventoryItems(), qU = TU, uU = xl.g.maxItemStackSize, UU.getInventoryFreeSlotCount(jU) > 0 || wU.some((UU => null !== UU && UU.name === qU && null !== UU.amount && UU.amount < uU))) && UU.playSound(jU, (0, Vz.f)("pickUp"), .5, 1)
          }(aU, UU, jU, eU, nU, FU, pU)
        },
        onPlayerAltAction: (UU, jU, eU, nU, FU) => {
          var pU, KU;
          if (!aU.getClientOption(OU, "canPickUpItems")) return;
          const TU = null !== (pU = null === (KU = aU.yV(OU)) || void 0 === KU ? void 0 : KU.name) && void 0 !== pU ? pU : null,
            wU = function(UU, jU) {
              const eU = UU.split("|")[0];
              return RU(eU) && jU !== Mn && "Sky Pack" !== jU ? eU : null
            }(FU, TU);
          if (null !== wU) return void(fj.tap(wU, performance.now()) && Zz(aU, OU, wU, LU));
          if (!Bn(TU)) return;
          const qU = tj.isNewPress(performance.now()),
            uU = function(UU, jU, eU) {
              return !Bn(jU) || eU ? null : gn(UU)
            }(FU, TU, aU.isPlayerCrouching(OU));
          null !== uU && qU && aU.qA(jU, eU, nU, uU)
        },
        onPlayerAttemptAltAction: (UU, jU, eU, nU, FU) => {
          if (function(UU, jU, eU, nU, FU) {
              "Workbench" === nU.split("|")[0] && UU.getClientOption(eU, "canCraft") && (Ez.open("Workbench", FU.get(), Bz(UU)), jU.send("baf2WorkbenchOpened", null))
            }(aU, zU, OU, FU, LU), hz(aU, OU, FU)) return "preventAction";
          oU.onAltAction(aU, OU, FU)
        },
        onReceivedMessageFromServer: (UU, jU) => {
          if ("baf2MachineStatus" === UU) {
            var eU, nU, FU, wU, qU, uU, AU, JU, fU, tU, HU, RU, cU, XU, oU, EU;
            const UU = jU,
              OU = UU.baf2MachineTaught;
            pU.set(UU.baf2MachinePos, {
              status: UU.baf2MachineStatus,
              power: null !== (eU = UU.baf2MachinePower) && void 0 !== eU ? eU : null,
              opLeftMs: null !== (nU = UU.baf2MachineOpLeftMs) && void 0 !== nU ? nU : null,
              dug: UU.baf2MachineYield ? {
                item: UU.baf2MachineYield,
                name: DU([UU.baf2MachineYield])[UU.baf2MachineYield]
              } : null,
              powerCap: null !== (FU = UU.baf2MachinePowerCap) && void 0 !== FU ? FU : null,
              powerRates: null !== (wU = UU.baf2MachinePowerRates) && void 0 !== wU ? wU : null,
              coupled: !0 === UU.baf2MachineCoupled,
              couplerLevel: null !== (qU = UU.baf2MachineCoupler) && void 0 !== qU ? qU : 1,
              taught: OU,
              taughtName: OU ? DU([OU])[OU] : null,
              tier: null !== (uU = UU.baf2MachineTier) && void 0 !== uU ? uU : null,
              input: null !== (AU = UU.baf2MachineInput) && void 0 !== AU ? AU : null,
              inertCoupler: null !== (JU = UU.baf2MachineInertCoupler) && void 0 !== JU ? JU : null,
              inputShort: null !== (fU = UU.baf2MachineInputShort) && void 0 !== fU ? fU : null,
              field: null !== (tU = UU.baf2MachineField) && void 0 !== tU ? tU : null,
              noSeeds: !0 === UU.baf2MachineNoSeeds,
              doubleRelay: !0 === UU.baf2MachineDoubleRelay,
              fuelFed: !0 === UU.baf2MachineFuelFed,
              fuelFeeds: !0 === UU.baf2MachineFuelFeeds,
              coreFull: !0 === UU.baf2MachineCoreFull,
              waterUnpowered: !0 === UU.baf2MachineWaterUnpowered,
              powerShort: !0 === UU.baf2MachinePowerShort,
              powerWait: !0 === UU.baf2MachinePowerWait,
              reactorPowered: !0 === UU.baf2MachineReactorPowered,
              fuelLeftMs: null !== (HU = UU.baf2MachineFuelLeftMs) && void 0 !== HU ? HU : null,
              burning: null !== (RU = UU.baf2MachineBurning) && void 0 !== RU ? RU : null,
              fuelKeep: null !== (cU = UU.baf2MachineFuelKeep) && void 0 !== cU ? cU : null,
              water: null !== (XU = UU.baf2MachineWater) && void 0 !== XU ? XU : null,
              farm: null !== (oU = UU.baf2MachineFarm) && void 0 !== oU ? oU : null,
              cryo: null !== (EU = UU.baf2MachineCryo) && void 0 !== EU ? EU : null
            })
          } else if ("baf2StationOpen" === UU) {
            const UU = jU.baf2Station;
            fj.consumeServerOpen(UU, performance.now()) || Zz(aU, OU, UU, LU)
          } else if ("baf2Power" === UU) {
            const UU = jU;
            IU.set(UU), UU.baf2PowerOpen && (Nj({
              kind: "power"
            }), (0, pF.A)())
          } else if (UU === Oj.y) {
            const UU = jU;
            hU.set(UU), UU.baf2WaterOpen && (Nj({
              kind: "water"
            }), (0, pF.A)())
          } else if ("baf2RxPlans" === UU) {
            var BU, ZU, YU;
            const UU = jU;
            VU.OA(UU);
            const eU = new Set(UU.baf2RxPlanList.map((UU => {
              let [jU, eU, nU] = UU;
              return `${jU},${eU},${nU}`
            })));
            bU.retain(eU);
            const nU = null === (BU = KU.get()) || void 0 === BU ? void 0 : BU.kind,
              FU = "reactor" === nU ? null === (ZU = gU.get()) || void 0 === ZU ? void 0 : ZU.status.baf2RxAt : "battery" === nU ? null === (YU = mU.get()) || void 0 === YU ? void 0 : YU.status.baf2BatAt : void 0;
            FU && oj.has(FU.join(",")) && !eU.has(FU.join(",")) && Xj(), oj = eU
          } else if ("baf2RxStatus" === UU) {
            const UU = jU;
            gU.set(UU), UU.baf2RxOpen && (Nj({
              kind: "reactor"
            }), (0, pF.A)())
          } else if ("baf2BatStatus" === UU) {
            const UU = jU;
            mU.set(UU), UU.baf2BatOpen && (Nj({
              kind: "battery"
            }), (0, pF.A)())
          } else if ("baf2RxAlarm" === UU) bU.OA(jU);
          else if ("baf2Bomb" === UU) PU.OA(jU, aU.getPositionView(OU));
          else if ("baf2Fallout" === UU) Uj.OA(jU);
          else if ("baf2ColBeams" === UU) ej.onBeams(jU);
          else if ("baf2ColStatus" === UU) {
            const UU = jU;
            var yU, iU;
            if (ej.onStatus(UU), UU.baf2ColOpen) ej.onOpen(null !== (yU = null === (iU = aU.yV(OU)) || void 0 === iU ? void 0 : iU.name) && void 0 !== yU ? yU : null), Nj({
              kind: "collider"
            }), (0, pF.A)()
          } else if ("baf2Terminal" === UU) {
            const UU = jU;
            var QU;
            if (GU.apply(UU)) UU.baf2TermReset && (Nj({
              kind: "terminal"
            }), (0, pF.A)());
            else "terminal" === (null === (QU = KU.get()) || void 0 === QU ? void 0 : QU.kind) && (KU.set(null), (0, pF.m)())
          } else if ("baf2Core" === UU) {
            var CU;
            const UU = jU;
            if (TU(!0 === UU.baf2CoreNuclear), function(UU, jU) {
                return "core" === (null === UU || void 0 === UU ? void 0 : UU.kind) && jU.baf2CoreTier > UU.core.message.baf2CoreTier
              }(KU.get(), UU)) return void(0, pF.m)();
            if (UU.baf2CoreRefresh && "core" !== (null === (CU = KU.get()) || void 0 === CU ? void 0 : CU.kind)) return;
            Nj({
              kind: "core",
              core: Cz(UU, DU)
            }), UU.baf2CoreRefresh || (0, pF.A)()
          } else if ("baf2WrenchUndo" === UU) {
            const {
              baf2WrenchPos: UU,
              baf2WrenchBlock: eU
            } = jU;
            aU.qA(UU[0], UU[1], UU[2], eU)
          } else if ("baf2Toast" === UU) {
            const UU = jU;
            kU.heard(performance.now(), UU.baf2ToastMs), SU.show(UU)
          } else if ("baf2Area" === UU) NU.arrive(jU, null !== KU.get());
          else if ("baf2Quest" === UU) {
            const UU = jU;
            TU(!0 === UU.baf2QuestNuclear), LU.set(UU, function(UU, jU) {
              var eU, nU, FU, OU, pU;
              const KU = [];
              for (const [, , qU, , , , , , uU, AU] of UU.baf2QuestSteps) null !== qU && KU.push(qU), KU.push(...null !== uU && void 0 !== uU ? uU : [], ...null !== AU && void 0 !== AU ? AU : []);
              UU.baf2QuestReward && KU.push(UU.baf2QuestReward);
              const TU = null === (eU = UU.baf2QuestSide) || void 0 === eU ? void 0 : eU[2][2];
              TU && KU.push(TU), KU.push(...null !== (nU = null === (FU = UU.baf2QuestSide) || void 0 === FU ? void 0 : FU[2][8]) && void 0 !== nU ? nU : [], ...null !== (OU = null === (pU = UU.baf2QuestSide) || void 0 === pU ? void 0 : pU[2][9]) && void 0 !== OU ? OU : []);
              for (const [qU] of null !== (wU = UU.baf2QuestAlso) && void 0 !== wU ? wU : []) {
                var wU;
                KU.push(qU)
              }
              return jU(KU)
            }(UU, DU)), Iz(UU.baf2QuestTier)
          } else if ("baf2Route" === UU) ! function(UU, jU) {
            let {
              baf2RouteCells: eU,
              baf2RouteInto: nU
            } = jU;
            0 !== eU.length && nU ? UU.setRouteChevrons({
              cells: eU.map(((UU, jU) => {
                const [FU, , OU] = function(UU, jU, eU) {
                  const nU = eU + 1 < UU.length ? UU[eU + 1] : jU;
                  return [nU[0] - UU[eU][0], 0, nU[2] - UU[eU][2]]
                }(eU, nU, jU);
                return {
                  pos: UU,
                  way: [FU, OU]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : UU.setRouteChevrons(null)
          }(aU, jU);
          else if ("baf2QuestBook" === UU) LU.setBook(jU);
          else if ("baf2Stalls" === UU) lU.set(jU.baf2StallCells);
          else if (UU === Oe.m) WU.onMoves(jU);
          else if (UU === Oe.h) WU.onLines(jU);
          else if ("baf2Labels" === UU) rU.OA(jU);
          else if ("baf2DropMap" === UU) Nj({
            kind: "dropMap",
            dropMap: jU
          }), (0, pF.A)();
          else if ("baf2Islands" === UU) {
            var sU, MU;
            const UU = jU;
            if (zU.syncIslandEdits(UU.baf2IslandsAnswered), !UU.baf2IslandsOpen && "islands" !== (null === (sU = KU.get()) || void 0 === sU ? void 0 : sU.kind)) return;
            if (UU.baf2IslandsOpen) {
              var xU, vU;
              const jU = wF.d.stack(),
                eU = "other" !== (qj = {
                  askedAtMs: Hj,
                  reaskedAtMs: Dj,
                  nowMs: Date.now(),
                  panel: null !== (xU = null === (vU = KU.get()) || void 0 === vU ? void 0 : vU.kind) && void 0 !== xU ? xU : null,
                  inGameMenu: (0, qF.n)(jU),
                  everythingMenu: (0, qF.g)(jU, je.q.SHOP) ? "shop" : (0, qF.e)(jU) ? "other" : null,
                  focusInvite: void 0 !== UU.baf2IslandsFocusInvite
                }).everythingMenu && (!!qj.focusInvite || "islands" === qj.panel && "clientGame" === qj.inGameMenu || !(qj.nowMs - qj.reaskedAtMs < SF.c) && (qj.nowMs - qj.askedAtMs < SF.c ? "core" === qj.panel && "clientGame" === qj.inGameMenu && null === qj.everythingMenu : "shop" === qj.everythingMenu || null === qj.inGameMenu));
              if (Hj = -1 / 0, Dj = -1 / 0, !eU) return void Sj()
            }
            const eU = (pj = UU.baf2IslandsOpen, Kj = "islands" === (null === (MU = KU.get()) || void 0 === MU ? void 0 : MU.kind), Tj = Rj, wj = Date.now(), pj && !Kj && wj - Tj < SF.c);
            var dU;
            if (Nj({
                kind: "islands",
                islands: UU,
                arrivedAtMs: Date.now(),
                backToCore: Aw(KU.get())
              }), eU && (Rj = -1 / 0, Dj = Date.now(), zU.send(jj, {
                baf2IslandsAction: "open"
              })), UU.baf2IslandsOpen) "clientGame" !== (null === (dU = wF.d.topDialog()) || void 0 === dU ? void 0 : dU.menu) && (0, TF.h)(), (0, pF.A)()
          } else if ("baf2CoopTransfer" === UU) {
            var nj;
            const UU = jU;
            UU.baf2TransferOn ? (Nj({
              kind: "transfer",
              transfer: UU,
              arrivedAtMs: Date.now()
            }), (0, pF.A)()) : "transfer" === (null === (nj = KU.get()) || void 0 === nj ? void 0 : nj.kind) && (0, pF.m)()
          } else if ("baf2IslandLeft" === UU) {
            var Fj;
            NU.dropHeld(), null !== KU.get() && Xj(), "inventory" === (null === (Fj = wF.d.topDialog()) || void 0 === Fj ? void 0 : Fj.menu) && (0, TF.h)()
          } else "baf2Arc" === UU ? Aj.OA(aU, jU) : "baf2Blade" === UU ? lj.onBlade(aU, jU) : "baf2JetFlame" === UU ? Jj.OA(aU, jU) : "baf2GearPower" === UU && Wj.OA(jU);
          var pj, Kj, Tj, wj, qj
        }
      };
      return Bj
    }
  },
  66560: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => KU
    });
    var nU = eU(474),
      FU = eU(39407),
      OU = eU(6426);

    function pU(UU) {
      const jU = (0, OU.d)(UU);
      return (0, nU.Qb)(UU, void 0 === jU ? void 0 : (0, FU.displayNameOf)(jU))
    }

    function KU(UU, jU) {
      return UU(pU(jU))
    }
  },
  66601: (UU, jU, eU) => {
    function nU(UU, jU, eU) {
      const nU = new Set,
        FU = new ResizeObserver(eU),
        OU = () => {
          const jU = new Set(document.querySelectorAll(UU));
          let OU = !1;
          for (const UU of nU) jU.has(UU) || (FU.unobserve(UU), nU.delete(UU), OU = !0);
          for (const UU of jU) nU.has(UU) || (FU.observe(UU), pU.observe(UU, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), nU.add(UU));
          OU && eU()
        },
        pU = new MutationObserver((jU => {
          jU.some((UU => "attributes" === UU.type)) && eU(), jU.some((jU => function(UU, jU, eU) {
            if ("childList" !== UU.type) return !1;
            for (const nU of UU.addedNodes)
              if (nU instanceof Element && (nU.matches(jU) || nU.querySelector(jU))) return !0;
            for (const nU of UU.removedNodes)
              if (nU instanceof Element)
                for (const UU of eU)
                  if (nU.contains(UU)) return !0;
            return !1
          }(jU, UU, nU))) && OU()
        }));
      pU.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const KU of jU) FU.observe(KU);
      return window.addEventListener("resize", eU), OU(), eU(), () => {
        FU.disconnect(), pU.disconnect(), window.removeEventListener("resize", eU)
      }
    }
    eU.d(jU, {
      e: () => nU
    })
  },
  66567: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => KU,
      h: () => pU
    });
    var nU = eU(1180);
    const FU = "(max-height: 420px), (max-width: 650px)";

    function OU() {
      return (0, nU.c)(FU)
    }

    function pU(UU) {
      return (0, nU.g)(FU, UU)
    }

    function KU() {
      return (0, nU.f)(FU)
    }
  },
  45933: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => JU
    });
    var nU = eU(938),
      FU = eU(45725);
    const OU = 1.2,
      pU = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        lq: .5,
        GnU: !1
      },
      KU = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        lq: .5,
        GnU: !1
      },
      TU = {
        physicsBodyDimensions: {
          width: nU.g.Kl,
          height: nU.g.Tl
        },
        hitBoxDimensions: {
          width: nU.g.Kl + .4,
          height: nU.g.Tl + .6
        },
        eyeHeight: nU.g.Tl * nU.g.playerEyeToHeightRatio,
        rideHeight: nU.g.Tl - .3,
        lq: .5,
        GnU: !1
      },
      wU = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        lq: .5,
        GnU: !1
      },
      qU = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        lq: .5,
        GnU: !1
      },
      uU = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        lq: .5,
        GnU: !1
      },
      AU = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        lq: .5,
        GnU: !1
      },
      lU = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: nU.g.Kl,
            height: nU.g.Tl
          },
          hitBoxDimensions: {
            width: nU.g.Kl + .4,
            height: nU.g.Tl + .6
          },
          eyeHeight: nU.g.Tl * nU.g.playerEyeToHeightRatio,
          rideHeight: nU.g.Tl - .1,
          lq: FU.e.lq,
          GnU: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          lq: .5,
          GnU: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          lq: .5,
          GnU: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          lq: .5,
          GnU: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          lq: .5,
          GnU: !1
        },
        Camel: {
          modelScale: OU,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          lq: .5,
          GnU: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          lq: .5,
          GnU: !1
        },
        "Cave Golem": pU,
        "Draugr Zombie": {
          ...TU,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": TU,
        "Frost Golem": pU,
        "Frost Zombie": {
          ...TU,
          defaultPose: "zombie"
        },
        "Frost Skeleton": TU,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: nU.g.Kl,
            height: nU.g.Tl
          },
          hitBoxDimensions: {
            width: nU.g.Kl + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          lq: .5,
          GnU: !1
        },
        Wolf: wU,
        Bear: qU,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          lq: .5,
          GnU: !1
        },
        Stag: uU,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          lq: .5,
          GnU: !1
        },
        Gorilla: AU,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          lq: .5,
          GnU: !1
        },
        "Draugr Huntress": TU,
        "Magma Golem": pU,
        "Spirit Golem": pU,
        "Spirit Wolf": wU,
        "Spirit Bear": qU,
        "Spirit Stag": uU,
        "Spirit Gorilla": AU,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          lq: .5,
          GnU: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          lq: .5,
          GnU: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          lq: .5,
          GnU: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: nU.g.Kl,
            height: nU.g.Tl
          },
          hitBoxDimensions: {
            width: nU.g.Kl + .4,
            height: nU.g.Tl + .6
          },
          eyeHeight: nU.g.Tl * nU.g.playerEyeToHeightRatio,
          rideHeight: nU.g.Tl - .1,
          lq: .5,
          GnU: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          lq: .5,
          GnU: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: nU.g.Kl,
            height: nU.g.Tl
          },
          hitBoxDimensions: {
            width: nU.g.Kl + .4,
            height: nU.g.Tl + .6
          },
          eyeHeight: nU.g.Tl * nU.g.playerEyeToHeightRatio,
          rideHeight: nU.g.Tl - .1,
          lq: .5,
          GnU: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          lq: .5,
          GnU: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          lq: .5,
          GnU: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          lq: .5,
          GnU: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          lq: .5,
          GnU: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          lq: .5,
          GnU: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          lq: .5,
          GnU: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          lq: .5,
          GnU: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          lq: .5,
          GnU: !1
        },
        Zombie: {
          ...TU,
          defaultPose: "zombie"
        },
        Skeleton: TU,
        Mummy: {
          ...TU,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          lq: .5,
          GnU: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          lq: .5,
          GnU: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          lq: .5,
          GnU: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          lq: .5,
          GnU: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          lq: .5,
          GnU: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          lq: .5,
          GnU: !1
        },
        "Iron Guardian": KU,
        "Gold Guardian": KU,
        "Diamond Guardian": KU,
        "Moonstone Guardian": KU,
        "Iron Goofy Golem": KU,
        "Gold Goofy Golem": KU,
        "Diamond Goofy Golem": KU,
        "Moonstone Goofy Golem": KU,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          lq: .5,
          GnU: !1
        }
      };

    function JU(UU) {
      return lU[UU]
    }
  },
  45903: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => LU,
      D: () => DU,
      G: () => HU,
      J: () => AU,
      L: () => WU,
      P: () => zU,
      R: () => FU,
      b: () => qU,
      c: () => TU,
      f: () => tU,
      j: () => wU,
      l: () => KU,
      p: () => pU,
      t: () => OU,
      x: () => lU,
      y: () => RU
    });
    var nU = eU(10025);

    function FU(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    const OU = 2e3,
      pU = .005,
      KU = .001,
      TU = 2,
      wU = "Fluid Tank",
      qU = "Coolant Mixer",
      uU = 144;

    function AU(UU) {
      const jU = UU.split("|")[0];
      return (0, nU.l)(jU) ? jU === nU.d ? "cryo" : "water" : null
    }
    const lU = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      JU = 63;

    function WU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const eU = jU ? function(UU, jU, eU) {
        const nU = lU.findIndex((nU => {
          let [FU, OU, pU] = nU;
          return FU === UU && OU === jU && pU === eU
        }));
        return nU < 0 ? 0 : 1 << nU
      }(jU[0], jU[1], jU[2]) : 0;
      return "maker" === UU ? {
        kind: UU,
        faces: eU
      } : "user" === UU ? {
        kind: UU,
        faces: JU & ~eU
      } : {
        kind: UU,
        faces: JU
      }
    }

    function aU(UU) {
      return "pipe" === UU || "tank" === UU || "maker" === UU
    }

    function zU(UU, jU, eU) {
      return 0 !== (UU.faces & 1 << eU) && 0 !== (jU.faces & 1 << (1 ^ eU)) && (aU(UU.kind) || aU(jU.kind))
    }
    const fU = (UU, jU, eU, nU) => ({
        input: UU,
        inputAmount: nU,
        output: jU,
        outputAmount: eU
      }),
      tU = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [fU("Uranium Grit", "Uranium Pellet", 1, 12), fU("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [fU("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: uU,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function HU(UU, jU) {
      return 1e3 * (null !== jU && void 0 !== jU ? jU : 0) / UU.opMs
    }

    function DU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eU = HU(tU["Coolant Mixer"], uU) * jU;
      return UU <= 0 ? 0 : Math.ceil(UU / eU - 1e-9)
    }
    const RU = "baf2Water",
      LU = "baf2WaterRequest"
  },
  10123: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  45899: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => cU,
      g: () => HU,
      j: () => tU
    });
    var nU = eU(9945),
      FU = eU(9967),
      OU = eU(10025),
      pU = eU(45903),
      KU = eU(10016);
    const TU = (0, pU.L)("pipe"),
      wU = (0, pU.L)("tank"),
      qU = (0, pU.L)("port"),
      uU = "Reactor Port";

    function AU(UU, jU, eU) {
      const nU = new Set([OU.e, OU.d, uU, ...jU, ...eU, ...UU ? [pU.j] : []]);
      return {
        makers: new Set(jU),
        roots: nU
      }
    }
    const lU = {
        water: AU(!0, ["Condenser"], ["Centrifuge", "Synthesizer", pU.b]),
        cryo: AU(!1, [pU.b], [])
      },
      JU = new Set([...lU.water.roots, ...lU.cryo.roots]),
      WU = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      aU = FU.d.map((UU => WU[UU])),
      zU = aU.map((UU => {
        let [jU, eU, nU] = UU;
        return pU.x.findIndex((UU => {
          let [FU, OU, pU] = UU;
          return FU === jU && OU === eU && pU === nU
        }))
      }));

    function fU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const eU = nU.j[UU],
        FU = null === eU || void 0 === eU ? void 0 : eU.meta.rootName,
        AU = lU[jU];
      if (!FU || !AU.roots.has(FU)) return null;
      if ((0, OU.l)(FU)) return (0, pU.J)(eU.name) === jU ? TU : null;
      if (FU === pU.j) return wU;
      if (FU === uU) return eU.name.endsWith("|Water") ? qU : null;
      const [JU, WU] = KU.d[(eU.meta.rot || 1) - 1];
      return (0, pU.L)(AU.makers.has(FU) ? "maker" : "user", [-JU, 0, -WU])
    }

    function tU(UU, jU, eU, FU) {
      let OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: KU
      } = lU[OU];
      return aU.some(((wU, qU) => {
        var uU, AU;
        let [lU, JU, WU] = wU;
        const aU = UU(jU + lU, eU + JU, FU + WU),
          tU = fU(aU, OU);
        return null !== tU && KU.has(null !== (uU = null === (AU = nU.j[aU]) || void 0 === AU ? void 0 : AU.meta.rootName) && void 0 !== uU ? uU : "") && !(0, pU.P)(TU, tU, zU[qU])
      }))
    }

    function HU(UU) {
      const jU = nU.j[UU];
      return jU ? (0, pU.J)(jU.name) : null
    }
    let DU = null;

    function RU(UU) {
      if (!DU) {
        DU = new Map;
        for (const UU of ["water", "cryo"])
          for (let jU = 0; jU < 64; jU++)
            for (const eU of [!1, !0]) DU.set((0, OU.m)(UU, jU, eU), {
              FA: UU,
              mask: jU,
              full: eU
            })
      }
      return DU.get(UU)
    }
    const LU = new Map(Array.from({
      length: OU.h + 1
    }, ((UU, jU) => [(0, OU.o)(jU), jU])));

    function SU(UU, jU, eU, FU, OU, pU) {
      return aU.some(((KU, TU) => {
        var wU, qU, uU;
        let [AU, lU, JU] = KU;
        if (0 === (pU >> TU & 1)) return !1;
        const WU = null !== (wU = null === (qU = nU.j[UU(jU + AU, eU + lU, FU + JU)]) || void 0 === qU ? void 0 : qU.name) && void 0 !== wU ? wU : "",
          aU = RU(WU);
        return aU ? aU.FA === OU && aU.full : (null !== (uU = function(UU) {
          var jU;
          return null !== (jU = LU.get(UU)) && void 0 !== jU ? jU : null
        }(WU)) && void 0 !== uU ? uU : 0) > 0
      }))
    }
    class cU {
      constructor() {
        this.reshapeOffsets = aU
      }
      handles(UU) {
        return null !== HU(UU)
      }
      affects(UU) {
        var jU, eU;
        return JU.has(null !== (jU = null === (eU = nU.j[UU]) || void 0 === eU ? void 0 : eU.meta.rootName) && void 0 !== jU ? jU : "")
      }
      placedBy(UU) {
        var jU;
        return (null === (jU = nU.j[UU]) || void 0 === jU ? void 0 : jU.meta.rootName) === OU.d ? OU.e : null
      }
      shape(UU, jU, eU, FU, KU, wU) {
        var qU, uU, AU;
        const lU = null !== (qU = null === (uU = nU.j[KU]) || void 0 === uU ? void 0 : uU.name) && void 0 !== qU ? qU : "",
          JU = wU || lU !== OU.e ? null !== (AU = (0, pU.J)(lU)) && void 0 !== AU ? AU : "water" : function(UU, jU, eU, nU) {
            return aU.some(((FU, OU) => {
              let [KU, wU, qU] = FU;
              const uU = fU(UU(jU + KU, eU + wU, nU + qU), "cryo");
              return null !== uU && "port" !== uU.kind && (0, pU.P)(TU, uU, zU[OU])
            })) ? "cryo" : "water"
          }(UU, jU, eU, FU),
          WU = function(UU, jU, eU, nU) {
            let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              OU = 0;
            return aU.forEach(((KU, wU) => {
              let [qU, uU, AU] = KU;
              const lU = fU(UU(jU + qU, eU + uU, nU + AU), FU);
              lU && (0, pU.P)(TU, lU, zU[wU]) && (OU |= 1 << wU)
            })), OU
          }(UU, jU, eU, FU, JU),
          tU = wU ? function(UU) {
            var jU;
            return !0 === (null === (jU = RU(UU)) || void 0 === jU ? void 0 : jU.full)
          }(lU) : SU(UU, jU, eU, FU, JU, WU);
        return (0, nU.m)((0, OU.m)(JU, WU, tU))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);